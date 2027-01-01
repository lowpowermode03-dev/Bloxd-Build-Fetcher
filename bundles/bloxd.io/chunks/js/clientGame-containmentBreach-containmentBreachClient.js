export const id = 17;
export const ids = [17];
export const modules = {
  66220: (CC, FC, zC) => {
    var IC = {
      "./breach-zero-uncaught.webp": 66225,
      "./breach-zero.webp": 66229,
      "./brood-father-uncaught.webp": 66234,
      "./brood-father.webp": 66238,
      "./carousel-uncaught.webp": 66245,
      "./carousel.webp": 66249,
      "./deadlock-uncaught.webp": 66256,
      "./deadlock.webp": 66259,
      "./doom-warlord-uncaught.webp": 66263,
      "./doom-warlord.webp": 66271,
      "./frost-revenant-uncaught.webp": 66280,
      "./frost-revenant.webp": 66282,
      "./hollow-choir-uncaught.webp": 66284,
      "./hollow-choir.webp": 66291,
      "./magma-warden-uncaught.webp": 66294,
      "./magma-warden.webp": 66301,
      "./patient-zero-uncaught.webp": 66303,
      "./patient-zero.webp": 66305,
      "./siege-engine-uncaught.webp": 66308,
      "./siege-engine.webp": 66317,
      "./warp-stalker-uncaught.webp": 66325,
      "./warp-stalker.webp": 66333
    };

    function wC(CC) {
      var FC = cC(CC);
      return zC(FC)
    }

    function cC(CC) {
      if (!zC.o(IC, CC)) {
        var FC = new Error("Cannot find module '" + CC + "'");
        throw FC.code = "MODULE_NOT_FOUND", FC
      }
      return IC[CC]
    }
    wC.keys = function() {
      return Object.keys(IC)
    }, wC.resolve = cC, CC.exports = wC, wC.id = 66220
  },
  40089: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => gC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(1449);

    function gC(CC) {
      let {
        owned: FC,
        total: zC
      } = CC;
      return zC <= 1 ? null : (0, cC.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: zC
        }, ((CC, zC) => (0, cC.jsx)("span", {
          className: wC()("TierPip", {
            Filled: zC < FC
          })
        }, zC)))
      })
    }
  },
  39776: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => HC,
      f: () => VC,
      h: () => aC,
      l: () => NC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(81),
      gC = zC(98),
      yC = zC(1895),
      kC = zC(1992),
      GC = zC(1889),
      vC = zC(1654),
      pC = zC(1598),
      nC = zC(39784),
      MC = zC(1449);

    function NC(CC) {
      const [FC, zC] = (0, cC.useState)((() => (0, nC.o)(CC)));
      return (0, cC.useEffect)((() => (zC((0, nC.o)(CC)), (0, nC.P)((() => {
        zC((0, nC.o)(CC))
      })))), [CC]), FC
    }

    function iC(CC, FC) {
      "function" === typeof CC ? CC(FC) : CC && (CC.current = FC)
    }

    function tC(CC) {
      let {
        tutorial: FC,
        step: zC,
        enabled: IC = !0
      } = CC;
      const wC = NC(FC);
      return IC && wC === zC
    }

    function JC(CC, FC) {
      const zC = (0, nC.q)(CC),
        IC = zC.indexOf(FC);
      return !zC.slice(IC + 1).some((FC => (0, nC.B)(CC, FC)))
    }

    function fC(CC, FC, zC, IC) {
      let {
        tutorial: wC,
        step: cC,
        waitForClick: gC = !1,
        onPrevious: yC
      } = CC;
      const kC = FC && (0, nC.x)(wC, cC),
        GC = FC && !JC(wC, cC),
        pC = gC ? IC : zC;
      let MC = null;
      kC ? MC = () => {
        null === yC || void 0 === yC || yC(), (0, nC.t)(wC, cC)
      } : GC && (MC = () => {
        (0, nC.k)(wC)
      }), (0, vC.j)("popup", null !== pC && void 0 !== pC ? pC : zC, MC, FC && null !== pC, null, kC ? void 0 : "controller:menusSkipTutorial")
    }

    function UC(CC) {
      let {
        tutorial: FC,
        step: zC,
        text: IC,
        waitForClick: wC = !1,
        onPrevious: cC
      } = CC;
      const {
        t: gC
      } = (0, pC.D)(), yC = JC(FC, zC);
      return (0, MC.jsxs)(MC.Fragment, {
        children: [(0, MC.jsx)("div", {
          className: "TutorialStepText",
          children: IC
        }), (0, MC.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, nC.x)(FC, zC) && (0, MC.jsx)(kC.k, {
            className: "TutorialStepButton",
            onClick: () => {
              null === cC || void 0 === cC || cC(), (0, nC.t)(FC, zC)
            },
            children: gC("tutorial:back")
          }), !wC && (0, MC.jsx)(kC.h, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, nC.d)(zC)
            },
            padDefaultFocus: !0,
            children: gC(yC ? "tutorial:done" : "tutorial:next")
          }), !yC && (0, MC.jsx)(kC.k, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, nC.k)(FC)
            },
            children: gC("tutorial:skip")
          })]
        })]
      })
    }
    const SC = 6;

    function PC(CC, FC) {
      const [zC, IC] = (0, cC.useState)(null);
      return (0, cC.useEffect)((() => {
        if (!FC || !CC) return void IC(null);
        let zC = 0,
          wC = null;
        const cC = () => {
          const FC = CC.getBoundingClientRect();
          wC && FC.left === wC.left && FC.top === wC.top && FC.width === wC.width && FC.height === wC.height || (wC = FC, IC(FC)), zC = requestAnimationFrame(cC)
        };
        return cC(), () => {
          cancelAnimationFrame(zC)
        }
      }), [CC, FC]), zC
    }

    function WC(CC) {
      let {
        rect: FC,
        margin: zC
      } = CC;
      const IC = Math.max(0, FC.top - zC),
        wC = FC.bottom + zC,
        cC = Math.max(0, FC.left - zC),
        gC = FC.right + zC;
      return (0, MC.jsxs)(MC.Fragment, {
        children: [(0, MC.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: IC
          }
        }), (0, MC.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: wC,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, MC.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: IC,
            left: 0,
            width: cC,
            height: wC - IC
          }
        }), (0, MC.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: IC,
            left: gC,
            right: 0,
            height: wC - IC
          }
        })]
      })
    }

    function VC(CC) {
      let {
        target: FC,
        placement: zC,
        boxRef: IC,
        className: kC,
        spotlight: vC = !0,
        spotlightMargin: pC = SC,
        children: nC
      } = CC;
      const {
        getArrowProps: NC,
        getTooltipProps: iC,
        setTooltipRef: tC,
        setTriggerRef: JC,
        update: fC
      } = (0, yC.b)({
        placement: zC,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, pC]
      });
      (0, cC.useLayoutEffect)((() => {
        JC(FC)
      }), [FC, JC]);
      const UC = PC(FC, vC);
      (0, cC.useEffect)((() => {
        null === fC || void 0 === fC || fC()
      }), [UC, fC]), (0, cC.useEffect)((() => {
        if (vC || !FC || !fC) return;
        const CC = new ResizeObserver((() => {
          fC()
        }));
        return CC.observe(FC), FC.parentElement && CC.observe(FC.parentElement), () => {
          CC.disconnect()
        }
      }), [FC, vC, fC]), (0, cC.useEffect)((() => {
        vC && (null === FC || void 0 === FC || FC.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [FC, vC]);
      const VC = (0, cC.useCallback)((CC => {
        tC(CC), IC && (IC.current = CC)
      }), [tC, IC]);
      return (0, gC.createPortal)((0, MC.jsxs)(MC.Fragment, {
        children: [UC && (0, MC.jsx)(WC, {
          rect: UC,
          margin: pC
        }), (0, MC.jsxs)("div", {
          ref: VC,
          ...iC({
            className: wC()("tooltip-container SmallTextLight TutorialStep", kC)
          }),
          children: [nC, (0, MC.jsx)("div", {
            ...NC({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, GC.j)())
    }
    const aC = (0, cC.forwardRef)((function(CC, FC) {
      let {
        placement: zC = "right",
        children: IC,
        ...wC
      } = CC;
      const gC = tC(wC),
        yC = (0, cC.useRef)(null),
        kC = (0, cC.useRef)(null);
      fC(wC, gC, yC, kC);
      const [GC, vC] = (0, cC.useState)(null), pC = IC.ref, nC = (0, cC.useCallback)((CC => {
        kC.current = CC, vC(CC), iC(FC, CC), iC(pC, CC)
      }), [FC, pC]);
      return (0, MC.jsxs)(MC.Fragment, {
        children: [(0, cC.cloneElement)(IC, {
          ref: nC
        }), gC && (0, MC.jsx)(VC, {
          target: GC,
          placement: zC,
          boxRef: yC,
          children: (0, MC.jsx)(UC, {
            ...wC
          })
        })]
      })
    }));

    function HC(CC) {
      const FC = tC(CC),
        zC = (0, cC.useRef)(null);
      return fC(CC, FC, zC, null), FC ? (0, gC.createPortal)((0, MC.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, MC.jsx)("div", {
          ref: zC,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, MC.jsx)(UC, {
            ...CC
          })
        })
      }), (0, GC.j)()) : null
    }
  },
  66338: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => IC
    });
    class IC {
      constructor(CC, FC, zC) {
        this.sp = CC, this.beforeOpen = FC, this.afterClose = zC, this.open = !1, this.zi = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.zi && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(CC) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(CC)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.zi = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.zi || (this.snapshot = this.buildSnapshot(), this.sp(this.snapshot))
      }
    }
  },
  66212: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      default: () => iz
    });
    var IC = zC(81);
    var wC = zC(29),
      cC = zC(2923),
      gC = zC(37),
      yC = zC(5129),
      kC = zC(1420),
      GC = zC.n(kC),
      vC = zC(1981),
      pC = zC(1598),
      nC = zC(7836),
      MC = zC(2014),
      NC = zC(1992),
      iC = zC(2925),
      tC = zC(1889),
      JC = zC(2715),
      fC = zC(2808),
      UC = zC(156);
    const SC = zC(66220),
      PC = Object.fromEntries(SC.keys().map((CC => [CC.replace(/^\.\/(.*)\.webp$/, "$1"), SC(CC)]))),
      WC = new Set;

    function VC(CC, FC) {
      const zC = FC ? CC : `${CC}-uncaught`,
        IC = (0, UC.b)(PC, zC);
      return void 0 !== IC || WC.has(zC) || (WC.add(zC), console.warn(`Containment Breach has no mugshot ${zC}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), IC
    }
    var aC = zC(1449);
    const HC = "containmentBreach",
      RC = "Gold Coin";

    function OC(CC) {
      let {
        open: FC,
        onDismiss: zC,
        title: IC,
        className: wC,
        decor: cC,
        headerExtra: gC,
        status: yC,
        statusRefused: kC = !1,
        children: vC
      } = CC;
      const pC = `${wC}Title`;
      return (0, aC.jsx)(nC.e, {
        show: FC,
        close: zC,
        togglePointerLock: !1,
        className: "ContainmentBoardOverlay",
        children: (0, aC.jsxs)("section", {
          className: GC()("ContainmentBoardPanel", wC),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": pC,
          children: [cC && (0, aC.jsx)("div", {
            className: "BoardDecor",
            "aria-hidden": "true",
            children: cC
          }), (0, aC.jsxs)("header", {
            className: "BoardHeader",
            children: [(0, aC.jsx)("h2", {
              id: pC,
              className: "VisuallyHidden",
              children: IC
            }), gC, (0, aC.jsx)(NC.m, {
              onClick: zC
            })]
          }), (0, aC.jsx)("div", {
            className: "BoardBody",
            children: vC
          }), void 0 !== yC && (0, aC.jsx)("footer", {
            className: GC()("BoardStatus", {
              Refused: kC
            }),
            children: yC
          })]
        })
      })
    }

    function bC(CC) {
      let {
        itemName: FC
      } = CC;
      return (0, aC.jsx)(iC.b, {
        itemName: FC,
        amount: 0
      })
    }

    function xC(CC) {
      let {
        anomalyId: FC,
        caught: zC
      } = CC;
      const wC = (0, IC.useRef)(null);
      return (0, MC.e)(wC, !zC), (0, aC.jsx)("span", {
        ref: wC,
        className: GC()("BoardMugshot", {
          Uncaught: !zC
        }),
        children: (0, aC.jsx)("img", {
          src: VC(FC, zC),
          alt: "",
          draggable: !1
        })
      })
    }

    function ZC(CC) {
      let {
        itemName: FC,
        amount: zC,
        held: IC,
        inTile: wC = !1
      } = CC;
      return (0, aC.jsx)(tC.g, {
        delayShow: 200,
        hoverOnly: wC,
        placement: "top",
        tooltipClassName: "BoardChipTooltipBox",
        tooltipInner: (0, aC.jsx)(DC, {
          itemName: FC,
          amount: zC,
          held: IC
        }),
        children: (0, aC.jsxs)("span", {
          className: GC()("BoardChip", {
            Short: void 0 !== IC && IC < zC
          }),
          children: [(0, aC.jsx)("span", {
            className: "BoardChipIcon",
            children: (0, aC.jsx)(bC, {
              itemName: FC
            })
          }), zC.toLocaleString()]
        })
      })
    }
    const EC = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;

    function QC(CC) {
      if ("string" !== typeof CC) return {
        lore: CC,
        droppedBy: null
      };
      const FC = EC.exec(CC);
      return null === FC ? {
        lore: CC,
        droppedBy: null
      } : {
        lore: "" === FC[1] ? void 0 : FC[1],
        droppedBy: FC[2]
      }
    }

    function DC(CC) {
      var FC;
      let {
        itemName: zC,
        amount: IC,
        held: wC
      } = CC;
      const {
        t: cC
      } = (0, pC.D)(), gC = (0, fC.j)("itemInfo", (CC => CC[zC])), {
        lore: yC,
        droppedBy: kC
      } = QC(null === gC || void 0 === gC ? void 0 : gC.description);
      return (0, aC.jsxs)("div", {
        className: "BoardChipTooltip",
        children: [(0, aC.jsxs)("div", {
          className: "BoardChipTooltipHeader",
          children: [(0, aC.jsx)("span", {
            className: "BoardChipTooltipIcon",
            children: (0, aC.jsx)(bC, {
              itemName: zC
            })
          }), (0, aC.jsx)(JC.d, {
            text: null !== (FC = null === gC || void 0 === gC ? void 0 : gC.displayName) && void 0 !== FC ? FC : zC,
            className: "BoardChipTooltipName"
          })]
        }), (void 0 !== yC || null !== kC) && (0, aC.jsxs)("div", {
          className: "BoardChipTooltipBody",
          children: [void 0 !== yC && (0, aC.jsx)(JC.d, {
            text: yC,
            className: "BoardChipTooltipDescription"
          }), null !== kC && (0, aC.jsxs)("span", {
            className: "BoardChipTooltipSource",
            children: [(0, aC.jsx)("span", {
              className: "BoardChipTooltipLabel",
              children: cC(`${HC}:chipDroppedBy`)
            }), kC]
          })]
        }), void 0 !== wC && (0, aC.jsxs)("div", {
          className: GC()("BoardChipTooltipHeld", {
            Short: wC < IC
          }),
          children: [(0, aC.jsx)("span", {
            className: "BoardChipTooltipLabel",
            children: cC(`${HC}:chipYouHave`)
          }), (0, aC.jsxs)("span", {
            className: "BoardChipTooltipCount",
            children: [(0, aC.jsx)("span", {
              className: "BoardChipTooltipHeldAmount",
              children: wC.toLocaleString()
            }), ` / ${IC.toLocaleString()}`]
          }), (0, aC.jsx)("span", {
            className: "BoardChipTooltipMeter",
            children: (0, aC.jsx)("span", {
              style: {
                width: (IC > 0 ? 100 * Math.min(1, wC / IC) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function uC(CC) {
      let {
        icon: FC,
        name: zC,
        selected: IC,
        locked: wC,
        className: cC,
        buttonRef: gC,
        onSelect: yC,
        children: kC
      } = CC;
      return (0, aC.jsxs)("button", {
        ref: gC,
        type: "button",
        className: GC()("BoardTile", cC, {
          Selected: IC,
          Locked: wC
        }),
        onClick: yC,
        children: [(0, aC.jsx)("span", {
          className: "BoardTileIcon",
          children: FC
        }), (0, aC.jsx)("span", {
          className: "BoardTileName",
          children: zC
        }), kC]
      })
    }

    function qC(CC) {
      let {
        icon: FC,
        name: zC,
        children: IC
      } = CC;
      return (0, aC.jsxs)("header", {
        className: "BoardDetailHeader",
        children: [(0, aC.jsx)("span", {
          className: "BoardDetailIcon",
          children: FC
        }), (0, aC.jsxs)("div", {
          className: "BoardDetailHeading",
          children: [(0, aC.jsx)("h3", {
            children: zC
          }), (0, aC.jsx)("span", {
            className: "BoardDetailStatus",
            children: IC
          })]
        })]
      })
    }

    function dC(CC) {
      let {
        coins: FC,
        children: zC
      } = CC;
      return (0, aC.jsxs)("div", {
        className: "BoardWallet",
        children: [(0, aC.jsx)(ZC, {
          itemName: RC,
          amount: FC
        }), zC]
      })
    }
    var hC = zC(66338);
    const TC = "containmentCodexView";
    class BC extends hC.e {
      constructor() {
        super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = CC => {
          this.selectedId = CC, this.emit()
        }
      }
      Mn(CC) {
        this.entries = CC.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
      }
      buildSnapshot() {
        return {
          open: this.open,
          entries: this.entries,
          selectedId: this.selectedId
        }
      }
    }
    const XC = {
        codexAnyDifficulty: `${HC}:codexNeedsAny`,
        codexNormalOnly: `${HC}:codexNeedsNormal`,
        codexHardOnly: `${HC}:codexNeedsHard`
      },
      mC = {
        codexContained: "Contained",
        codexEncountered: "Sighted",
        codexUnidentified: "Unknown"
      },
      LC = {
        codexContained: `${HC}:codexContainedBadge`,
        codexEncountered: `${HC}:codexEncounteredBadge`,
        codexUnidentified: `${HC}:codexUnidentifiedBadge`
      },
      lC = ["94%", "81%", "88%", "46%", "72%"];

    function eC(CC) {
      let {
        entry: FC
      } = CC;
      const {
        t: zC
      } = (0, pC.D)();
      return (0, aC.jsx)("span", {
        className: GC()("BoardBadge", mC[FC.codexEntryState]),
        children: zC(LC[FC.codexEntryState])
      })
    }

    function sC(CC) {
      const {
        t: FC
      } = (0, pC.D)();
      return "codexUnidentified" === CC.codexEntryState ? FC(`${HC}:codexUnidentifiedName`) : CC.codexEntryName
    }

    function jC(CC) {
      let {
        entry: FC
      } = CC;
      return "codexUnidentified" === FC.codexEntryState ? (0, aC.jsx)(bC, {
        itemName: "Book"
      }) : (0, aC.jsxs)("span", {
        className: "CodexPhoto",
        children: [(0, aC.jsx)(xC, {
          anomalyId: FC.codexEntryId,
          caught: "codexContained" === FC.codexEntryState
        }), (0, aC.jsx)("img", {
          className: "CodexPaperclip",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        })]
      })
    }

    function KC(CC) {
      let {
        entry: FC,
        selected: zC,
        onSelect: IC
      } = CC;
      const wC = "codexUnidentified" === FC.codexEntryState;
      return (0, aC.jsxs)(uC, {
        icon: (0, aC.jsx)(jC, {
          entry: FC
        }),
        name: sC(FC),
        selected: zC,
        locked: wC,
        className: GC()("CodexFolder", mC[FC.codexEntryState]),
        onSelect: () => {
          IC(FC.codexEntryId)
        },
        children: [!wC && (0, aC.jsx)(eC, {
          entry: FC
        }), wC && (0, aC.jsx)("img", {
          className: "CodexSeal",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        })]
      })
    }

    function YC(CC) {
      let {
        count: FC
      } = CC;
      const zC = [];
      for (let IC = Math.min(FC, 25); IC > 0; IC -= 5) zC.push(Math.min(IC, 5));
      return (0, aC.jsx)("span", {
        className: "CodexTallyMarks",
        "aria-hidden": "true",
        children: zC.map(((CC, FC) => (0, aC.jsx)("span", {
          className: GC()("CodexTallyGroup", {
            Gate: 5 === CC
          }),
          children: Array.from({
            length: Math.min(CC, 4)
          }, ((CC, FC) => (0, aC.jsx)("span", {
            className: "CodexTallyMark"
          }, FC)))
        }, FC)))
      })
    }

    function rC(CC) {
      let {
        contained: FC,
        total: zC
      } = CC;
      const {
        t: IC
      } = (0, pC.D)();
      return (0, aC.jsxs)("div", {
        className: "CodexProgress",
        children: [IC(`${HC}:codexProgress`, {
          contained: String(FC),
          total: String(zC)
        }), (0, aC.jsx)("span", {
          className: "CodexProgressMeter",
          children: (0, aC.jsx)("span", {
            style: {
              width: FC / zC * 100 + "%"
            }
          })
        })]
      })
    }

    function AC(CC) {
      let {
        entry: FC,
        fileNumber: zC
      } = CC;
      const {
        t: IC
      } = (0, pC.D)(), wC = "codexContained" === FC.codexEntryState;
      return (0, aC.jsx)("section", {
        className: "BoardDetail",
        children: (0, aC.jsxs)("article", {
          className: GC()("CodexDossier", mC[FC.codexEntryState]),
          children: [(0, aC.jsx)("span", {
            className: "CodexFileNumber",
            children: IC(`${HC}:codexFileNumber`, {
              number: String(zC).padStart(3, "0")
            })
          }), (0, aC.jsx)(qC, {
            icon: (0, aC.jsx)(jC, {
              entry: FC
            }),
            name: sC(FC),
            children: (0, aC.jsx)(eC, {
              entry: FC
            })
          }), wC && (0, aC.jsxs)(aC.Fragment, {
            children: [(0, aC.jsx)("p", {
              className: "BoardDescription",
              children: FC.codexEntryLore
            }), (0, aC.jsxs)("p", {
              className: "CodexTally",
              children: [IC(`${HC}:codexContainments`, {
                count: String(FC.codexEntryContainedCount)
              }), (0, aC.jsx)(YC, {
                count: FC.codexEntryContainedCount
              })]
            }), (0, aC.jsx)("span", {
              className: "CodexClosedStamp",
              "aria-hidden": "true",
              children: IC(`${HC}:codexContainedBadge`)
            })]
          }), !wC && (0, aC.jsxs)(aC.Fragment, {
            children: [(0, aC.jsxs)("div", {
              className: "CodexRedaction",
              children: [lC.map((CC => (0, aC.jsx)("span", {
                className: "CodexRedactedLine",
                style: {
                  width: CC
                }
              }, CC))), (0, aC.jsx)("p", {
                className: "CodexRedacted",
                children: IC(`${HC}:codexRedacted`)
              })]
            }), "" !== FC.codexEntryHint && (0, aC.jsxs)("aside", {
              className: "CodexNote",
              children: [(0, aC.jsx)("h4", {
                children: IC(`${HC}:codexHintLabel`)
              }), (0, aC.jsx)("p", {
                children: FC.codexEntryHint
              })]
            }), (0, aC.jsx)("p", {
              className: "CodexClearance",
              children: IC(XC[FC.codexEntryDifficulty])
            })]
          })]
        })
      })
    }

    function oC(CC) {
      let {
        controller: FC
      } = CC;
      const zC = (0, vC.g)(TC, FC.getSnapshot()),
        {
          t: IC
        } = (0, pC.D)();
      if (0 === zC.entries.length) return null;
      const wC = zC.entries.find((CC => CC.codexEntryId === zC.selectedId)),
        cC = zC.entries.filter((CC => "codexContained" === CC.codexEntryState)).length,
        gC = zC.entries.map((CC => CC.codexEntryId)).sort().indexOf(wC.codexEntryId) + 1;
      return (0, aC.jsxs)(OC, {
        open: zC.open,
        onDismiss: FC.dismiss,
        title: IC(`${HC}:codexTitle`),
        className: "ContainmentCodexPanel",
        headerExtra: (0, aC.jsx)(rC, {
          contained: cC,
          total: zC.entries.length
        }),
        children: [(0, aC.jsx)("div", {
          className: "BoardTiles",
          children: zC.entries.map((CC => (0, aC.jsx)(KC, {
            entry: CC,
            selected: CC === wC,
            onSelect: FC.select
          }, CC.codexEntryId)))
        }), (0, aC.jsx)(AC, {
          entry: wC,
          fileNumber: gC
        })]
      })
    }
    var CF = zC(169),
      FF = zC(40089);
    class zF extends hC.e {
      constructor(CC, FC, zC, IC, wC, cC) {
        super(CC, FC, zC), this.requests = IC, this.toRequest = wC, this.predict = cC, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = CC => {
          this.selectedId = CC, this.emit()
        }, this.act = (CC, FC) => {
          if (!this.open || null === this.board || !this.requests.send(this.toRequest(CC, FC), this.rollBack)) return;
          const zC = this.predict(this.board, CC, FC);
          null !== zC && (this.board = zC.board, this.notice = zC.notice, this.emit())
        }, this.rollBack = () => {
          this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
        }, this.unsubscribeRequests = IC.subscribe((() => {
          this.emit()
        }))
      }
      Mn(CC) {
        const FC = this.messageOpens(CC);
        if (FC && this.open) return this.board === this.confirmed && (this.board = CC), this.confirmed = CC, void this.emit();
        this.board = CC, this.confirmed = CC;
        const zC = this.requests.settle();
        if (FC) return this.notice = null, this.selectedId = this.openingSelection(CC), void this.show();
        const IC = this.messageNotice(CC);
        (null !== IC || zC) && (this.notice = IC), this.emit()
      }
      dispose() {
        this.unsubscribeRequests(), super.dispose()
      }
      onClosed() {
        this.notice = null
      }
    }

    function IF(CC, FC) {
      return CC.loadoutCoins >= FC.loadoutCostCoins && FC.loadoutCostParts.every((FC => cF(CC, FC.loadoutPartCurrency) >= FC.loadoutPartAmount))
    }

    function wF(CC, FC) {
      return CC.loadoutHeldParts.find((CC => CC.loadoutHeldPartCurrency === FC))
    }

    function cF(CC, FC) {
      return wF(CC, FC).loadoutHeldPartAmount
    }

    function gF(CC, FC) {
      return CC.loadoutSlots.find((CC => CC.loadoutSlotKind === FC))
    }

    function yF(CC) {
      return CC.loadoutPerks.filter((CC => CC.loadoutPerkEquipped)).length >= CC.loadoutMaxPerks
    }

    function kF(CC, FC, zC) {
      for (const wC of CC.loadoutSlots) {
        const IC = wC.loadoutSlotOptions.find((CC => CC.loadoutOptionId === zC));
        if (IC) return "loadoutArmour" === wC.loadoutSlotKind ? vF(CC, wC, IC, FC) : GF(CC, wC, IC, FC)
      }
      const IC = CC.loadoutPerks.find((CC => CC.loadoutPerkId === zC));
      return IC ? pF(CC, IC, FC) : null
    }

    function GF(CC, FC, zC, IC) {
      const wC = zC.loadoutOptionOwnedTier,
        cC = zC.loadoutOptionName;
      if ("loadoutEquip" === IC) return 0 === wC ? null : {
        board: nF(CC, FC, zC.loadoutOptionId, null),
        notice: iF("loadoutNoticeEquipped", cC)
      };
      const gC = "loadoutUnlock" === IC;
      if (gC && 0 !== wC || "loadoutUpgrade" === IC && (0 === wC || wC >= zC.loadoutOptionTiers.length) || "loadoutUnequip" === IC) return null;
      const yC = zC.loadoutOptionTiers[wC].loadoutTierCost;
      if (!IF(CC, yC)) return null;
      const kC = {
          ...zC,
          loadoutOptionOwnedTier: wC + 1
        },
        GC = gC ? zC.loadoutOptionId : FC.loadoutSlotEquippedId;
      return {
        board: nF(NF(CC, yC), FC, GC, kC),
        notice: gC ? iF("loadoutNoticeUnlocked", cC) : iF("loadoutNoticeUpgraded", cC, wC + 1)
      }
    }

    function vF(CC, FC, zC, IC) {
      const wC = zC.loadoutOptionOwnedTier > 0,
        cC = zC.loadoutOptionName;
      if ("loadoutEquip" === IC && wC) return {
        board: nF(CC, FC, zC.loadoutOptionId, null),
        notice: iF("loadoutNoticeEquipped", cC)
      };
      const gC = zC.loadoutOptionTiers[0].loadoutTierCost;
      return "loadoutUnlock" !== IC || wC || !IF(CC, gC) ? null : {
        board: nF(NF(CC, gC), FC, zC.loadoutOptionId, {
          ...zC,
          loadoutOptionOwnedTier: 1
        }),
        notice: iF("loadoutNoticeUnlocked", cC)
      }
    }

    function pF(CC, FC, zC) {
      const IC = FC.loadoutPerkOwned,
        wC = FC.loadoutPerkEquipped,
        cC = FC.loadoutPerkName,
        gC = yF(CC);
      if ("loadoutUnlock" === zC) {
        if (IC || !IF(CC, FC.loadoutPerkCost)) return null;
        const zC = {
          ...FC,
          loadoutPerkOwned: !0,
          loadoutPerkEquipped: !gC
        };
        return {
          board: MF(NF(CC, FC.loadoutPerkCost), zC),
          notice: iF(gC ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", cC)
        }
      }
      return "loadoutUpgrade" === zC || !IC || "loadoutEquip" === zC === wC || !wC && gC ? null : {
        board: MF(CC, {
          ...FC,
          loadoutPerkEquipped: !wC
        }),
        notice: iF(wC ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", cC)
      }
    }

    function nF(CC, FC, zC, IC) {
      const wC = {
        ...FC,
        loadoutSlotEquippedId: zC,
        loadoutSlotOptions: FC.loadoutSlotOptions.map((CC => null !== IC && CC.loadoutOptionId === IC.loadoutOptionId ? IC : CC))
      };
      return {
        ...CC,
        loadoutSlots: CC.loadoutSlots.map((CC => CC === FC ? wC : CC))
      }
    }

    function MF(CC, FC) {
      return {
        ...CC,
        loadoutPerks: CC.loadoutPerks.map((CC => CC.loadoutPerkId === FC.loadoutPerkId ? FC : CC))
      }
    }

    function NF(CC, FC) {
      return {
        ...CC,
        loadoutCoins: CC.loadoutCoins - FC.loadoutCostCoins,
        loadoutHeldParts: CC.loadoutHeldParts.map((CC => {
          const zC = FC.loadoutCostParts.find((FC => FC.loadoutPartCurrency === CC.loadoutHeldPartCurrency));
          return zC ? {
            ...CC,
            loadoutHeldPartAmount: CC.loadoutHeldPartAmount - zC.loadoutPartAmount
          } : CC
        }))
      }
    }

    function iF(CC, FC) {
      return {
        loadoutNoticeKey: CC,
        loadoutNoticeRefused: !1,
        loadoutNoticeName: FC,
        loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
      }
    }
    const tF = "containmentLoadoutView";
    class JF extends zF {
      constructor(CC, FC, zC, IC) {
        super(CC, FC, zC, IC, ((CC, FC) => ({
          messageType: "containmentLoadoutAction",
          data: {
            loadoutAction: CC,
            loadoutOptionId: FC
          }
        })), kF), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = CC => {
          this.slot = CC, this.selectedId = fF(this.board, CC), this.emit()
        }
      }
      messageOpens(CC) {
        return CC.loadoutMessageOpens
      }
      messageNotice(CC) {
        return CC.loadoutNotice
      }
      openingSelection(CC) {
        return fF(CC, this.slot)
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

    function fF(CC, FC) {
      if ("loadoutPerks" === FC) {
        var zC;
        const FC = CC.loadoutPerks;
        return (null !== (zC = FC.find((CC => CC.loadoutPerkEquipped))) && void 0 !== zC ? zC : FC[0]).loadoutPerkId
      }
      return gF(CC, FC).loadoutSlotEquippedId
    }
    const UF = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
    var SF = zC(39776),
      PF = zC(1654);
    const WF = {
        loadoutPrimary: `${HC}:loadoutSlotPrimary`,
        loadoutSecondary: `${HC}:loadoutSlotSecondary`,
        loadoutOffensive: `${HC}:loadoutSlotOffensive`,
        loadoutSelfHelp: `${HC}:loadoutSlotSelfHelp`,
        loadoutArmour: `${HC}:loadoutSlotArmour`,
        loadoutPerks: `${HC}:loadoutSlotPerks`
      },
      VF = {
        section: "right",
        Ii: "bottom",
        act: "top"
      },
      aF = (0, IC.createContext)({
        step: null,
        targetRef: () => {}
      });

    function HF() {
      const {
        step: CC,
        targetRef: FC
      } = (0, IC.useContext)(aF);
      return (zC, IC) => (null === CC || void 0 === CC ? void 0 : CC.kind) === zC && CC.id === IC ? FC : void 0
    }

    function RF(CC, FC) {
      const zC = FC.loadoutTargetId;
      if ("loadoutPerks" === FC.loadoutTargetSection) {
        const FC = CC.loadoutPerks.find((CC => CC.loadoutPerkId === zC));
        return {
          name: FC.loadoutPerkName,
          owned: FC.loadoutPerkOwned,
          equipped: FC.loadoutPerkEquipped
        }
      }
      const IC = gF(CC, FC.loadoutTargetSection),
        wC = IC.loadoutSlotOptions.find((CC => CC.loadoutOptionId === zC));
      return {
        name: wC.loadoutOptionName,
        owned: wC.loadoutOptionOwnedTier > 0,
        equipped: IC.loadoutSlotEquippedId === zC
      }
    }

    function OF(CC, FC, zC, IC) {
      const [wC, cC] = CC(`${HC}:${FC}`, {
        [zC]: "\x01"
      }).split("\x01");
      return (0, aC.jsxs)(aC.Fragment, {
        children: [wC, (0, aC.jsx)("span", {
          className: "LoadoutWalkthroughName",
          children: IC
        }), cC]
      })
    }

    function bF(CC) {
      return `${CC.kind}:${CC.id}`
    }

    function xF(CC) {
      let {
        view: FC,
        onDismiss: zC,
        children: wC
      } = CC;
      const {
        t: cC
      } = (0, pC.D)(), gC = FC.loadout, yC = FC.open ? gC.loadoutWalkthrough.map((CC => ({
        target: CC,
        info: RF(gC, CC)
      }))).find((CC => {
        let {
          info: FC
        } = CC;
        return !FC.equipped
      })) : void 0;
      let kC = null,
        GC = null;
      if (void 0 !== yC) {
        const {
          target: CC,
          info: zC
        } = yC;
        FC.slot !== CC.loadoutTargetSection ? (kC = {
          kind: "section",
          id: CC.loadoutTargetSection
        }, GC = OF(cC, "loadoutWalkthroughSection", "section", cC(WF[CC.loadoutTargetSection]))) : FC.selectedId !== CC.loadoutTargetId ? (kC = {
          kind: "Ii",
          id: CC.loadoutTargetId
        }, GC = OF(cC, "loadoutWalkthroughPick", "name", zC.name)) : (kC = {
          kind: "act",
          id: CC.loadoutTargetId
        }, GC = OF(cC, zC.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", zC.name))
      }
      const vC = null === kC ? null : bF(kC),
        [nC, MC] = (0, IC.useState)(null),
        NC = (0, IC.useCallback)((CC => {
          MC((FC => null !== CC ? {
            key: vC,
            node: CC
          } : (null === FC || void 0 === FC ? void 0 : FC.key) === vC ? null : FC))
        }), [vC]),
        iC = null !== vC && (null === nC || void 0 === nC ? void 0 : nC.key) === vC ? nC.node : null;
      return (0, aC.jsxs)(aF.Provider, {
        value: {
          step: kC,
          targetRef: NC
        },
        children: [wC, null !== kC && null !== iC && (0, aC.jsx)(ZF, {
          target: iC,
          placement: VF[kC.kind],
          onDismiss: zC,
          children: GC
        }, vC)]
      })
    }

    function ZF(CC) {
      let {
        target: FC,
        placement: zC,
        onDismiss: wC,
        children: cC
      } = CC;
      const {
        t: gC
      } = (0, pC.D)(), yC = (0, IC.useRef)(FC);
      return yC.current = FC, (0, PF.j)("popup", yC, wC), (0, aC.jsxs)(SF.f, {
        target: FC,
        placement: zC,
        className: "LoadoutWalkthroughStep",
        spotlightMargin: 10,
        children: [(0, aC.jsxs)("div", {
          className: "LoadoutWalkthroughHeader",
          children: [(0, aC.jsx)("img", {
            className: "LoadoutWalkthroughPortrait",
            src: UF,
            alt: "",
            draggable: !1
          }), (0, aC.jsx)("span", {
            className: "LoadoutWalkthroughSpeaker",
            children: gC(`${HC}:operatorName`)
          }), (0, aC.jsx)(NC.m, {
            onClick: wC,
            ariaLabel: gC(`${HC}:loadoutWalkthroughClose`),
            padIgnore: !0
          })]
        }), (0, aC.jsx)("p", {
          className: "LoadoutWalkthroughText",
          children: cC
        })]
      })
    }
    const EF = new Set(["loadoutStatReload", "loadoutStatResupply"]);

    function QF(CC) {
      let {
        cost: FC,
        loadout: zC
      } = CC;
      const {
        t: IC
      } = (0, pC.D)();
      return FC.loadoutCostCoins <= 0 && 0 === FC.loadoutCostParts.length ? (0, aC.jsx)("span", {
        className: "LoadoutCost",
        children: IC(`${HC}:loadoutFree`)
      }) : (0, aC.jsxs)("span", {
        className: "LoadoutCost",
        children: [FC.loadoutCostCoins > 0 && (0, aC.jsx)(ZC, {
          itemName: RC,
          amount: FC.loadoutCostCoins,
          held: zC.loadoutCoins
        }), FC.loadoutCostParts.map((CC => {
          const FC = wF(zC, CC.loadoutPartCurrency);
          return (0, aC.jsx)(ZC, {
            itemName: FC.loadoutHeldPartItem,
            amount: CC.loadoutPartAmount,
            held: FC.loadoutHeldPartAmount
          }, CC.loadoutPartCurrency)
        }))]
      })
    }
    const DF = {
      loadoutStatFireRate: `${HC}:loadoutUnitPerMinute`,
      loadoutStatReload: `${HC}:loadoutUnitSeconds`,
      loadoutStatResupply: `${HC}:loadoutUnitSeconds`
    };

    function uF(CC) {
      return "loadoutStatPotency" === CC.loadoutStatKind ? (0, CF.E)(CC.loadoutStatValue) : String(CC.loadoutStatValue)
    }

    function qF(CC) {
      var FC;
      let {
        option: zC
      } = CC;
      const {
        t: IC
      } = (0, pC.D)(), wC = zC.loadoutOptionTiers, cC = null === (FC = wC[0]) || void 0 === FC ? void 0 : FC.loadoutTierStats.map((CC => CC.loadoutStatKind));
      if (!cC || 0 === cC.length) return null;
      const gC = zC.loadoutOptionOwnedTier,
        yC = (CC, FC) => {
          var zC;
          return null === (zC = wC[CC]) || void 0 === zC ? void 0 : zC.loadoutTierStats.find((CC => CC.loadoutStatKind === FC))
        };
      return (0, aC.jsxs)("table", {
        className: "LoadoutTierTable",
        children: [(0, aC.jsx)("thead", {
          children: (0, aC.jsxs)("tr", {
            children: [(0, aC.jsx)("th", {}), wC.map(((CC, FC) => (0, aC.jsx)("th", {
              className: GC()({
                Current: FC + 1 === gC,
                Next: FC === gC
              }),
              children: IC(`${HC}:loadoutTier`, {
                tier: (0, CF.E)(FC + 1)
              })
            }, FC)))]
          })
        }), (0, aC.jsx)("tbody", {
          children: cC.map((CC => {
            const FC = DF[CC];
            return (0, aC.jsxs)("tr", {
              children: [(0, aC.jsxs)("th", {
                scope: "row",
                children: [IC(`${HC}:${CC}`), FC && (0, aC.jsx)("span", {
                  className: "LoadoutStatUnit",
                  children: IC(FC)
                })]
              }), wC.map(((FC, zC) => {
                const IC = yC(zC, CC),
                  wC = zC > 0 ? yC(zC - 1, CC) : void 0,
                  cC = IC && wC ? IC.loadoutStatValue - wC.loadoutStatValue : 0,
                  kC = EF.has(CC) ? cC < 0 : cC > 0,
                  vC = zC === gC;
                return (0, aC.jsxs)("td", {
                  className: GC()({
                    Current: zC + 1 === gC,
                    Next: vC,
                    Gain: kC,
                    Owned: zC < gC
                  }),
                  children: [vC && kC && (0, aC.jsx)("span", {
                    className: "LoadoutGainArrow",
                    "aria-hidden": "true",
                    children: cC < 0 ? "\u25bc" : "\u25b2"
                  }), IC ? uF(IC) : "-"]
                }, zC)
              }))]
            }, CC)
          }))
        })]
      })
    }

    function dF(CC) {
      let {
        view: FC,
        controller: zC,
        slot: IC,
        option: wC
      } = CC;
      const {
        t: cC
      } = (0, pC.D)(), gC = FC.loadout, yC = wC.loadoutOptionOwnedTier, kC = wC.loadoutOptionTiers.length, GC = IC.loadoutSlotEquippedId === wC.loadoutOptionId, vC = yC < kC ? wC.loadoutOptionTiers[yC].loadoutTierCost : null, nC = null !== vC && IF(gC, vC), MC = wC.loadoutOptionId, iC = HF();
      return (0, aC.jsxs)(aC.Fragment, {
        children: [(0, aC.jsx)(TF, {
          icon: wC.loadoutOptionIcon,
          name: wC.loadoutOptionName,
          status: 0 === yC ? cC(`${HC}:loadoutLocked`) : kC > 1 ? cC(`${HC}:loadoutTier`, {
            tier: (0, CF.E)(yC)
          }) : null,
          locked: 0 === yC,
          equipped: GC
        }), (0, aC.jsx)("p", {
          className: "BoardDescription",
          children: wC.loadoutOptionDescription
        }), (0, aC.jsx)(qF, {
          option: wC
        }), (0, aC.jsxs)("div", {
          ref: iC("act", MC),
          className: "BoardActions",
          children: [null !== vC && (0, aC.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, aC.jsx)(QF, {
              cost: vC,
              loadout: gC
            }), (0, aC.jsx)(NC.q, {
              disabled: !nC || FC.pending,
              onClick: () => {
                zC.act(0 === yC ? "loadoutUnlock" : "loadoutUpgrade", MC)
              },
              children: 0 === yC ? cC(`${HC}:loadoutUnlock`) : cC(`${HC}:loadoutUpgrade`, {
                tier: (0, CF.E)(yC + 1)
              })
            })]
          }), null === vC && kC > 1 && (0, aC.jsx)("span", {
            className: "BoardHint",
            children: cC(`${HC}:loadoutMaxed`)
          }), yC > 0 && !GC && (0, aC.jsx)(NC.h, {
            disabled: FC.pending,
            onClick: () => {
              zC.act("loadoutEquip", MC)
            },
            children: cC(`${HC}:loadoutEquip`)
          })]
        })]
      })
    }

    function hF(CC) {
      let {
        view: FC,
        controller: zC,
        perk: IC
      } = CC;
      const {
        t: wC
      } = (0, pC.D)(), cC = FC.loadout, gC = yF(cC), yC = IC.loadoutPerkId, kC = HF();
      return (0, aC.jsxs)(aC.Fragment, {
        children: [(0, aC.jsx)(TF, {
          icon: IC.loadoutPerkIcon,
          name: IC.loadoutPerkName,
          status: IC.loadoutPerkOwned ? null : wC(`${HC}:loadoutLocked`),
          locked: !IC.loadoutPerkOwned,
          equipped: IC.loadoutPerkEquipped
        }), (0, aC.jsx)("p", {
          className: "BoardDescription",
          children: IC.loadoutPerkDescription
        }), (0, aC.jsxs)("div", {
          ref: kC("act", yC),
          className: "BoardActions",
          children: [!IC.loadoutPerkOwned && (0, aC.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, aC.jsx)(QF, {
              cost: IC.loadoutPerkCost,
              loadout: cC
            }), (0, aC.jsx)(NC.q, {
              disabled: !IF(cC, IC.loadoutPerkCost) || FC.pending,
              onClick: () => {
                zC.act("loadoutUnlock", yC)
              },
              children: wC(`${HC}:loadoutUnlock`)
            })]
          }), IC.loadoutPerkOwned && !IC.loadoutPerkEquipped && (0, aC.jsx)(NC.h, {
            disabled: gC || FC.pending,
            onClick: () => {
              zC.act("loadoutEquip", yC)
            },
            children: wC(`${HC}:loadoutEquip`)
          }), IC.loadoutPerkOwned && !IC.loadoutPerkEquipped && gC && (0, aC.jsx)("span", {
            className: "BoardHint",
            children: wC(`${HC}:loadoutSocketsFullHint`)
          }), IC.loadoutPerkEquipped && (0, aC.jsx)(NC.bb, {
            disabled: FC.pending,
            onClick: () => {
              zC.act("loadoutUnequip", yC)
            },
            children: wC(`${HC}:loadoutUnequip`)
          })]
        })]
      })
    }

    function TF(CC) {
      let {
        icon: FC,
        name: zC,
        status: IC,
        locked: wC,
        equipped: cC
      } = CC;
      const {
        t: gC
      } = (0, pC.D)();
      return (0, aC.jsxs)(qC, {
        icon: (0, aC.jsx)(bC, {
          itemName: FC
        }),
        name: zC,
        children: [null !== IC && (0, aC.jsx)("span", {
          className: GC()("LoadoutStatusText", {
            Locked: wC
          }),
          children: IC
        }), cC && (0, aC.jsx)("span", {
          className: "BoardBadge",
          children: gC(`${HC}:loadoutEquippedBadge`)
        })]
      })
    }

    function BF(CC) {
      let {
        view: FC,
        controller: zC
      } = CC;
      const IC = FC.loadout;
      if ("loadoutPerks" === FC.slot) {
        const CC = IC.loadoutPerks.find((CC => CC.loadoutPerkId === FC.selectedId));
        return (0, aC.jsx)("section", {
          className: "BoardDetail",
          children: CC && (0, aC.jsx)(hF, {
            view: FC,
            controller: zC,
            perk: CC
          })
        })
      }
      const wC = gF(IC, FC.slot),
        cC = wC.loadoutSlotOptions.find((CC => CC.loadoutOptionId === FC.selectedId));
      return (0, aC.jsx)("section", {
        className: "BoardDetail",
        children: cC && (0, aC.jsx)(dF, {
          view: FC,
          controller: zC,
          slot: wC,
          option: cC
        })
      })
    }

    function XF(CC) {
      let {
        view: FC,
        controller: zC
      } = CC;
      const {
        t: IC
      } = (0, pC.D)(), wC = FC.loadout, cC = HF();
      return (0, aC.jsxs)("nav", {
        className: "LoadoutKit",
        "aria-label": IC(`${HC}:loadoutKit`),
        children: [wC.loadoutSlots.map((CC => {
          const wC = CC.loadoutSlotOptions.find((FC => FC.loadoutOptionId === CC.loadoutSlotEquippedId));
          return (0, aC.jsxs)("button", {
            ref: cC("section", CC.loadoutSlotKind),
            type: "button",
            className: GC()("LoadoutKitSlot", {
              Selected: FC.slot === CC.loadoutSlotKind
            }),
            onClick: () => {
              zC.selectSlot(CC.loadoutSlotKind)
            },
            children: [(0, aC.jsx)("span", {
              className: "LoadoutKitIcon",
              children: wC && (0, aC.jsx)(bC, {
                itemName: wC.loadoutOptionIcon
              })
            }), (0, aC.jsxs)("span", {
              className: "LoadoutKitText",
              children: [(0, aC.jsxs)("span", {
                className: "LoadoutKitTop",
                children: [(0, aC.jsx)("span", {
                  className: "LoadoutKitLabel",
                  children: IC(WF[CC.loadoutSlotKind])
                }), wC && (0, aC.jsx)(FF.d, {
                  owned: wC.loadoutOptionOwnedTier,
                  total: wC.loadoutOptionTiers.length
                })]
              }), (0, aC.jsx)("span", {
                className: "LoadoutKitName",
                children: null === wC || void 0 === wC ? void 0 : wC.loadoutOptionName
              })]
            })]
          }, CC.loadoutSlotKind)
        })), (0, aC.jsx)(mF, {
          view: FC,
          controller: zC
        })]
      })
    }

    function mF(CC) {
      let {
        view: FC,
        controller: zC
      } = CC;
      const {
        t: IC
      } = (0, pC.D)(), wC = FC.loadout, cC = wC.loadoutPerks.filter((CC => CC.loadoutPerkEquipped)), gC = HF();
      return (0, aC.jsxs)("button", {
        ref: gC("section", "loadoutPerks"),
        type: "button",
        className: GC()("LoadoutKitSlot", "LoadoutPerks", {
          Selected: "loadoutPerks" === FC.slot
        }),
        onClick: () => {
          zC.selectSlot("loadoutPerks")
        },
        children: [(0, aC.jsxs)("span", {
          className: "LoadoutKitTop",
          children: [(0, aC.jsx)("span", {
            className: "LoadoutKitLabel",
            children: IC(WF.loadoutPerks)
          }), (0, aC.jsx)("span", {
            className: "LoadoutPerkCount",
            children: IC(`${HC}:loadoutPerkCount`, {
              equipped: String(cC.length),
              max: String(wC.loadoutMaxPerks)
            })
          })]
        }), (0, aC.jsx)("span", {
          className: "LoadoutSockets",
          children: Array.from({
            length: wC.loadoutMaxPerks
          }, ((CC, FC) => {
            const zC = cC[FC];
            return (0, aC.jsxs)("span", {
              className: GC()("LoadoutSocket", {
                Filled: zC,
                Empty: !zC
              }),
              children: [(0, aC.jsx)("span", {
                className: "LoadoutSocketWell",
                children: zC && (0, aC.jsx)(bC, {
                  itemName: zC.loadoutPerkIcon
                })
              }), (0, aC.jsx)("span", {
                className: "LoadoutSocketName",
                children: zC ? zC.loadoutPerkName : IC(`${HC}:loadoutPerkSocketEmpty`)
              })]
            }, FC)
          }))
        })]
      })
    }

    function LF(CC) {
      let {
        icon: FC,
        name: zC,
        selected: IC,
        equipped: wC,
        locked: cC,
        ownedTier: gC,
        tiers: yC,
        buttonRef: kC,
        onSelect: GC
      } = CC;
      const {
        t: vC
      } = (0, pC.D)();
      return (0, aC.jsxs)(uC, {
        icon: (0, aC.jsx)(bC, {
          itemName: FC
        }),
        name: zC,
        selected: IC,
        locked: cC,
        buttonRef: kC,
        onSelect: GC,
        children: [wC && (0, aC.jsx)("span", {
          className: "BoardBadge",
          children: vC(`${HC}:loadoutEquippedBadge`)
        }), cC && (0, aC.jsx)("span", {
          className: "BoardBadge Muted",
          children: vC(`${HC}:loadoutLocked`)
        }), !cC && (0, aC.jsx)(FF.d, {
          owned: gC,
          total: yC
        })]
      })
    }

    function lF(CC) {
      let {
        view: FC,
        controller: zC
      } = CC;
      const IC = FC.loadout,
        wC = HF();
      if ("loadoutPerks" === FC.slot) return (0, aC.jsx)("div", {
        className: "BoardTiles",
        children: IC.loadoutPerks.map((CC => (0, aC.jsx)(LF, {
          icon: CC.loadoutPerkIcon,
          name: CC.loadoutPerkName,
          selected: FC.selectedId === CC.loadoutPerkId,
          equipped: CC.loadoutPerkEquipped,
          locked: !CC.loadoutPerkOwned,
          ownedTier: 0,
          tiers: 0,
          buttonRef: wC("Ii", CC.loadoutPerkId),
          onSelect: () => {
            zC.select(CC.loadoutPerkId)
          }
        }, CC.loadoutPerkId)))
      });
      const cC = gF(IC, FC.slot);
      return (0, aC.jsx)("div", {
        className: "BoardTiles",
        children: cC.loadoutSlotOptions.map((CC => (0, aC.jsx)(LF, {
          icon: CC.loadoutOptionIcon,
          name: CC.loadoutOptionName,
          selected: FC.selectedId === CC.loadoutOptionId,
          equipped: cC.loadoutSlotEquippedId === CC.loadoutOptionId,
          locked: 0 === CC.loadoutOptionOwnedTier,
          ownedTier: CC.loadoutOptionOwnedTier,
          tiers: CC.loadoutOptionTiers.length,
          buttonRef: wC("Ii", CC.loadoutOptionId),
          onSelect: () => {
            zC.select(CC.loadoutOptionId)
          }
        }, CC.loadoutOptionId)))
      })
    }

    function eF(CC) {
      let {
        loadout: FC
      } = CC;
      return (0, aC.jsx)(dC, {
        coins: FC.loadoutCoins,
        children: FC.loadoutHeldParts.filter((CC => CC.loadoutHeldPartAmount > 0)).map((CC => (0, aC.jsx)(ZC, {
          itemName: CC.loadoutHeldPartItem,
          amount: CC.loadoutHeldPartAmount
        }, CC.loadoutHeldPartCurrency)))
      })
    }

    function sF(CC) {
      let {
        controller: FC
      } = CC;
      const zC = (0, vC.g)(tF, FC.getSnapshot()),
        {
          t: IC
        } = (0, pC.D)();
      if (null === zC.loadout) return null;
      const wC = zC.notice;
      return (0, aC.jsx)(xF, {
        view: zC,
        onDismiss: FC.dismiss,
        children: (0, aC.jsxs)(OC, {
          open: zC.open,
          onDismiss: FC.dismiss,
          title: IC(`${HC}:loadoutTitle`),
          className: "ContainmentLoadoutPanel",
          headerExtra: (0, aC.jsx)(eF, {
            loadout: zC.loadout
          }),
          statusRefused: null === wC || void 0 === wC ? void 0 : wC.loadoutNoticeRefused,
          status: (0, aC.jsxs)(aC.Fragment, {
            children: [(0, aC.jsx)("span", {
              className: "LoadoutRadioBadge",
              children: IC(`${HC}:loadoutRadioBadge`)
            }), null !== wC && IC(`${HC}:${wC.loadoutNoticeKey}`, {
              name: wC.loadoutNoticeName,
              tier: (0, CF.E)(wC.loadoutNoticeTier),
              max: String(zC.loadout.loadoutMaxPerks)
            })]
          }),
          children: [(0, aC.jsx)(XF, {
            view: zC,
            controller: FC
          }), (0, aC.jsx)(lF, {
            view: zC,
            controller: FC
          }), (0, aC.jsx)(BF, {
            view: zC,
            controller: FC
          })]
        })
      })
    }

    function jF(CC, FC, zC) {
      const IC = CC.locatorEntries.find((CC => CC.locatorEntryId === zC));
      if (!IC) return null;
      const wC = IC.locatorEntryName;
      if ("locatorDisarm" === FC) return IC.locatorEntryArmed ? {
        board: KF(CC, null),
        notice: YF("locatorNoticeDisarmed", wC)
      } : null;
      if ("locatorArm" === FC) return IC.locatorEntryOwned && !IC.locatorEntryArmed ? {
        board: KF(CC, zC),
        notice: YF("locatorNoticeArmed", wC)
      } : null;
      if (IC.locatorEntryOwned || CC.locatorCoins < IC.locatorEntryPrice) return null;
      const cC = KF({
        ...CC,
        locatorCoins: CC.locatorCoins - IC.locatorEntryPrice
      }, zC);
      return {
        board: {
          ...cC,
          locatorEntries: cC.locatorEntries.map((CC => CC.locatorEntryId === zC ? {
            ...CC,
            locatorEntryOwned: !0
          } : CC))
        },
        notice: YF("locatorNoticeBought", wC)
      }
    }

    function KF(CC, FC) {
      return {
        ...CC,
        locatorEntries: CC.locatorEntries.map((CC => {
          const zC = CC.locatorEntryId === FC;
          return CC.locatorEntryArmed === zC ? CC : {
            ...CC,
            locatorEntryArmed: zC
          }
        }))
      }
    }

    function YF(CC, FC) {
      return {
        locatorNoticeKey: CC,
        locatorNoticeRefused: !1,
        locatorNoticeName: FC
      }
    }
    const rF = "containmentLocatorView";
    class AF extends zF {
      constructor(CC, FC, zC, IC) {
        super(CC, FC, zC, IC, ((CC, FC) => ({
          messageType: "containmentLocatorAction",
          data: {
            locatorAction: CC,
            locatorAnomalyId: FC
          }
        })), jF), this.snapshot = this.buildSnapshot()
      }
      messageOpens(CC) {
        return CC.locatorMessageOpens
      }
      messageNotice(CC) {
        return CC.locatorNotice
      }
      openingSelection(CC) {
        var FC;
        const zC = CC.locatorEntries;
        return (null !== (FC = zC.find((CC => CC.locatorEntryArmed))) && void 0 !== FC ? FC : zC[0]).locatorEntryId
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
    const oF = {
        locatorContained: `${HC}:locatorFlavourContained`,
        locatorEncountered: `${HC}:locatorFlavourEncountered`,
        locatorUnseen: `${HC}:locatorFlavourUnseen`
      },
      Cz = {
        codexAnyDifficulty: null,
        codexNormalOnly: `${HC}:locatorAttunedNormal`,
        codexHardOnly: `${HC}:locatorAttunedHard`
      };

    function Fz() {
      return (0, aC.jsx)(aC.Fragment, {
        children: Array.from({
          length: 5
        }, ((CC, FC) => (0, aC.jsx)("span", {
          className: "LocatorFly",
          children: (0, aC.jsx)("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
            alt: "",
            draggable: !1
          })
        }, FC)))
      })
    }

    function zz(CC) {
      let {
        entry: FC
      } = CC;
      const {
        t: zC
      } = (0, pC.D)();
      return FC.locatorEntryArmed ? (0, aC.jsx)("span", {
        className: "BoardBadge Armed",
        children: zC(`${HC}:locatorArmedBadge`)
      }) : FC.locatorEntryOwned ? (0, aC.jsx)("span", {
        className: "BoardBadge",
        children: zC(`${HC}:locatorOwnedBadge`)
      }) : null
    }

    function Iz(CC) {
      let {
        entry: FC,
        coins: zC,
        inTile: IC = !1
      } = CC;
      return (0, aC.jsx)(ZC, {
        itemName: RC,
        amount: FC.locatorEntryPrice,
        held: zC,
        inTile: IC
      })
    }

    function wz(CC) {
      let {
        view: FC,
        controller: zC,
        entry: IC
      } = CC;
      const {
        t: wC
      } = (0, pC.D)(), cC = IC.locatorEntryId, gC = FC.locators.locatorEntries.find((CC => CC.locatorEntryArmed && CC !== IC));
      return (0, aC.jsxs)("div", {
        className: "BoardActions",
        children: [IC.locatorEntryArmed && (0, aC.jsx)(NC.bb, {
          disabled: FC.pending,
          onClick: () => {
            zC.act("locatorDisarm", cC)
          },
          children: wC(`${HC}:locatorDisarm`)
        }), IC.locatorEntryOwned && !IC.locatorEntryArmed && (0, aC.jsx)(NC.h, {
          disabled: FC.pending,
          onClick: () => {
            zC.act("locatorArm", cC)
          },
          children: wC(`${HC}:locatorArm`)
        }), !IC.locatorEntryOwned && (0, aC.jsxs)("div", {
          className: "LocatorBuy",
          children: [(0, aC.jsx)(Iz, {
            entry: IC,
            coins: FC.locators.locatorCoins
          }), (0, aC.jsx)(NC.q, {
            disabled: FC.locators.locatorCoins < IC.locatorEntryPrice || FC.pending,
            onClick: () => {
              zC.act("locatorBuy", cC)
            },
            children: wC(`${HC}:locatorBuy`)
          })]
        }), gC && !IC.locatorEntryArmed && (0, aC.jsx)("span", {
          className: "BoardHint",
          children: wC(`${HC}:locatorReplacesHint`, {
            name: gC.locatorEntryName
          })
        })]
      })
    }

    function cz(CC) {
      let {
        entry: FC
      } = CC;
      return "locatorUnseen" === FC.locatorEntryStanding ? (0, aC.jsx)(bC, {
        itemName: "Compass"
      }) : (0, aC.jsx)(xC, {
        anomalyId: FC.locatorEntryId,
        caught: "locatorContained" === FC.locatorEntryStanding
      })
    }

    function gz(CC) {
      let {
        view: FC,
        controller: zC,
        entry: IC
      } = CC;
      const {
        t: wC
      } = (0, pC.D)(), cC = Cz[IC.locatorEntryDifficulty];
      return (0, aC.jsxs)("section", {
        className: "BoardDetail",
        children: [(0, aC.jsxs)("div", {
          className: GC()("LocatorLabel", {
            Armed: IC.locatorEntryArmed
          }),
          children: [(0, aC.jsx)(qC, {
            icon: (0, aC.jsx)(cz, {
              entry: IC
            }),
            name: wC(`${HC}:locatorName`, {
              name: IC.locatorEntryName
            }),
            children: (0, aC.jsx)(zz, {
              entry: IC
            })
          }), (0, aC.jsx)("p", {
            className: "BoardDescription",
            children: wC(IC.locatorEntryArmed ? `${HC}:locatorFlavourArmed` : oF[IC.locatorEntryStanding])
          }), null !== cC && (0, aC.jsx)("p", {
            className: "LocatorAttuned",
            children: wC(cC)
          }), (0, aC.jsx)("p", {
            className: "BoardDescription LocatorUsage",
            children: wC(`${HC}:locatorUsage`)
          })]
        }), (0, aC.jsx)(wz, {
          view: FC,
          controller: zC,
          entry: IC
        })]
      })
    }

    function yz(CC) {
      let {
        controller: FC
      } = CC;
      const zC = (0, vC.g)(rF, FC.getSnapshot()),
        {
          t: IC
        } = (0, pC.D)(),
        wC = zC.locators;
      if (null === wC) return null;
      const cC = wC.locatorEntries.find((CC => CC.locatorEntryId === zC.selectedId)),
        gC = zC.notice;
      return (0, aC.jsxs)(OC, {
        open: zC.open,
        onDismiss: FC.dismiss,
        title: IC(`${HC}:locatorTitle`),
        className: "ContainmentLocatorPanel",
        decor: (0, aC.jsx)(Fz, {}),
        headerExtra: (0, aC.jsx)(dC, {
          coins: wC.locatorCoins
        }),
        statusRefused: null === gC || void 0 === gC ? void 0 : gC.locatorNoticeRefused,
        status: (0, aC.jsxs)(aC.Fragment, {
          children: [(0, aC.jsx)("span", {
            className: "LocatorKeeperBadge",
            children: IC(`${HC}:locatorKeeperName`)
          }), null !== gC && IC(`${HC}:${gC.locatorNoticeKey}`, {
            name: gC.locatorNoticeName
          })]
        }),
        children: [(0, aC.jsx)("div", {
          className: "BoardTiles",
          children: wC.locatorEntries.map((CC => (0, aC.jsxs)(uC, {
            icon: (0, aC.jsx)(cz, {
              entry: CC
            }),
            name: CC.locatorEntryName,
            selected: CC === cC,
            locked: !1,
            className: GC()("LocatorTag", {
              Armed: CC.locatorEntryArmed
            }),
            onSelect: () => {
              FC.select(CC.locatorEntryId)
            },
            children: [(0, aC.jsx)(zz, {
              entry: CC
            }), !CC.locatorEntryOwned && (0, aC.jsx)(Iz, {
              entry: CC,
              coins: wC.locatorCoins,
              inTile: !0
            })]
          }, CC.locatorEntryId)))
        }), (0, aC.jsx)(gz, {
          view: zC,
          controller: FC,
          entry: cC
        })]
      })
    }

    function kz(CC) {
      let {
        loadout: FC,
        codex: zC,
        locator: IC
      } = CC;
      return (0, aC.jsxs)(aC.Fragment, {
        children: [(0, aC.jsx)(sF, {
          controller: FC
        }), (0, aC.jsx)(oC, {
          controller: zC
        }), (0, aC.jsx)(yz, {
          controller: IC
        })]
      })
    }
    var Gz = zC(46025);
    class vz {
      constructor(CC) {
        this.sendMessageToServer = CC, this.replyTimer = null, this.listeners = new Set
      }
      isPending() {
        return null !== this.replyTimer
      }
      send(CC, FC) {
        return !this.isPending() && (this.replyTimer = setTimeout((() => {
          this.replyTimer = null, FC(), this.notify()
        }), Gz.d), this.sendMessageToServer(CC), this.notify(), !0)
      }
      settle() {
        return null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null, !0)
      }
      subscribe(CC) {
        return this.listeners.add(CC), () => {
          this.listeners.delete(CC)
        }
      }
      dispose() {
        this.settle(), this.listeners.clear()
      }
      notify() {
        for (const CC of this.listeners) CC()
      }
    }
    var pz = zC(66343);
    const nz = new Map([
      ["npc_general", UF],
      ["npc_tentacle_guy", pz]
    ]);

    function Mz(CC) {
      const FC = nz.get(CC);
      if (void 0 === FC) return null;
      const zC = document.createElement("img");
      return zC.src = FC, zC.alt = "", zC.draggable = !1, zC.style.imageRendering = "pixelated", zC
    }
    const Nz = "ContainmentRunOver",
      iz = function() {
        let CC, FC = !1,
          zC = null,
          kC = null;
        const GC = [],
          vC = CC => {
            for (const FC of GC) FC !== CC && FC.close();
            (0, yC.F)()
          },
          pC = CC => {
            CC && (0, yC.o)()
          },
          nC = new vz((FC => {
            CC.sendMessageToServer(FC.messageType, FC.data)
          })),
          MC = new JF((CC => {
            gC.k.sp(tF, CC, !0)
          }), vC, pC, nC),
          NC = new BC((CC => {
            gC.k.sp(TC, CC, !0)
          }), vC, pC),
          iC = new AF((CC => {
            gC.k.sp(rF, CC, !0)
          }), vC, pC, nC);
        GC.push(MC, NC, iC);
        return {
          onCreate: FC => {
            CC = FC, zC = (0, yC.R)(null, {
              content: (0, IC.createElement)(kz, {
                loadout: MC,
                codex: NC,
                locator: iC
              }),
              onClose: () => {
                for (const CC of GC) CC.close()
              }
            }), kC = (0, cC.f)(Mz)
          },
          onReceivedMessageFromServer: (CC, FC) => {
            "containmentLoadout" === CC ? MC.Mn(FC) : "containmentLoadoutClose" === CC ? MC.isOpen() && (MC.close(), (0, yC.l)()) : "containmentCodex" === CC ? NC.Mn(FC) : "containmentLocator" === CC ? iC.Mn(FC) : "containmentRunOver" === CC && document.body.classList.toggle(Nz, FC)
          },
          tn: () => {
            FC || wC.b.get("loadingOverlayVisible") || (FC = !0, CC.sendMessageToServer("containmentEntered", null))
          },
          onClose: () => {
            var CC, FC;
            document.body.classList.remove(Nz), null === (CC = zC) || void 0 === CC || CC(), zC = null, null === (FC = kC) || void 0 === FC || FC(), kC = null;
            for (const zC of GC) zC.dispose();
            nC.dispose()
          }
        }
      }
  },
  39784: (CC, FC, zC) => {
    zC.d(FC, {
      B: () => RC,
      D: () => qC,
      G: () => dC,
      K: () => hC,
      O: () => uC,
      P: () => TC,
      c: () => kC,
      d: () => xC,
      g: () => yC,
      k: () => DC,
      o: () => OC,
      q: () => WC,
      t: () => QC,
      x: () => EC
    });
    var IC = zC(53);
    const wC = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      cC = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      gC = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      yC = cC.filter((CC => "docsButton" !== CC)),
      kC = gC.filter((CC => "aiHelperButton" !== CC)),
      GC = "codeEditorTutorials",
      vC = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      pC = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let nC = null,
      MC = null;
    const NC = new Set,
      iC = new Set;
    let tC = null;
    const JC = new Set,
      fC = new Set;

    function UC() {
      fC.forEach((CC => {
        CC()
      }))
    }

    function SC() {
      if (!nC) {
        const CC = IC.k.getItem(GC);
        nC = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof CC && null !== CC ? CC : {}
        }
      }
      return nC
    }

    function PC(CC) {
      const FC = SC();
      FC[CC] || (nC = {
        ...FC,
        [CC]: !0
      }, IC.k.setItem(GC, nC))
    }

    function WC(CC) {
      return "docsOverview" === CC ? cC : "aiHelperOverview" === CC ? gC : MC ? wC[MC] : []
    }

    function VC(CC) {
      return ("worldCodeButton" !== CC || !SC().worldCodeIntroShown) && !JC.has(CC)
    }

    function aC(CC) {
      return tC ? tC.name === CC : "welcome" === CC
    }

    function HC(CC) {
      var FC;
      return (null === (FC = tC) || void 0 === FC ? void 0 : FC.name) === CC ? tC.stepsDone : NC
    }

    function RC(CC, FC) {
      if (!aC(CC) || !VC(FC) || HC(CC).has(FC)) return !1;
      if (tC) return !0;
      const zC = vC[FC];
      return zC ? !SC()[zC] || iC.has(FC) : !SC()[pC[CC]]
    }

    function OC(CC) {
      var FC;
      return null !== (FC = WC(CC).find((FC => RC(CC, FC)))) && void 0 !== FC ? FC : null
    }

    function bC(CC) {
      var FC;
      PC(pC[CC]), (null === (FC = tC) || void 0 === FC ? void 0 : FC.name) === CC && (tC = null)
    }

    function xC(CC) {
      const FC = (tC ? [tC.name] : ["welcome", "docsOverview"]).find((FC => OC(FC) === CC));
      if (!FC) return;
      HC(FC).add(CC);
      const zC = vC[CC];
      zC && (PC(zC), tC || iC.add(CC)), null === OC(FC) && bC(FC), UC()
    }

    function ZC(CC, FC) {
      const zC = WC(CC),
        IC = HC(CC);
      for (let wC = zC.indexOf(FC) - 1; wC >= 0; wC--)
        if (IC.has(zC[wC]) && VC(zC[wC])) return zC[wC];
      return null
    }

    function EC(CC, FC) {
      return null !== ZC(CC, FC)
    }

    function QC(CC, FC) {
      const zC = ZC(CC, FC);
      zC && (HC(CC).delete(zC), UC())
    }

    function DC(CC) {
      bC(CC), "welcome" === CC && WC("welcome").forEach((CC => {
        const FC = vC[CC];
        FC && PC(FC)
      })), UC()
    }

    function uC(CC) {
      tC = {
        name: CC,
        stepsDone: new Set
      }, UC()
    }

    function qC() {
      (tC || 0 !== NC.size || 0 !== iC.size) && (tC = null, NC.clear(), iC.clear(), UC())
    }

    function dC(CC, FC) {
      const zC = FC ? CC : MC === CC ? null : MC;
      zC !== MC && (MC = zC, UC())
    }

    function hC(CC, FC) {
      JC.has(CC) === FC && (FC ? JC.delete(CC) : JC.add(CC), UC())
    }

    function TC(CC) {
      return fC.add(CC), () => {
        fC.delete(CC)
      }
    }
  },
  66225: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
  },
  66229: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
  },
  66234: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
  },
  66238: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/brood-father.e48391955a574c1155fa.webp"
  },
  66245: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
  },
  66249: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
  },
  66256: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
  },
  66259: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
  },
  66263: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
  },
  66271: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
  },
  66280: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
  },
  66282: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
  },
  66284: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
  },
  66291: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/hollow-choir.05f9c51994aecece852a.webp"
  },
  66294: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/magma-warden-uncaught.5308736fbb8a503cdfc7.webp"
  },
  66301: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/magma-warden.cc4302a49a39ae962a31.webp"
  },
  66303: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/patient-zero-uncaught.1f9ec012a14c4dbdcc8f.webp"
  },
  66305: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/patient-zero.cc76984bb20e9f9ace76.webp"
  },
  66308: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/siege-engine-uncaught.88e0ad7fec37ba2b4a2e.webp"
  },
  66317: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/siege-engine.b2e2382e415f4ae470ac.webp"
  },
  66325: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/warp-stalker-uncaught.c3b1b82ecb18446b71b0.webp"
  },
  66333: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/warp-stalker.851972c629601b668aa7.webp"
  },
  66343: CC => {
    CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);