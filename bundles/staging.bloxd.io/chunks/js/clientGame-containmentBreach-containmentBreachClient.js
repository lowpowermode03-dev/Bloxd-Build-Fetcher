export const id = 17;
export const ids = [17];
export const modules = {
  66469: (DD, ED, aD) => {
    var cD = {
      "./breach-zero-uncaught.webp": 66472,
      "./breach-zero.webp": 66477,
      "./brood-father-uncaught.webp": 66484,
      "./brood-father.webp": 66486,
      "./carousel-uncaught.webp": 66489,
      "./carousel.webp": 66497,
      "./deadlock-uncaught.webp": 66501,
      "./deadlock.webp": 66507,
      "./doom-warlord-uncaught.webp": 66512,
      "./doom-warlord.webp": 66515,
      "./frost-revenant-uncaught.webp": 66521,
      "./frost-revenant.webp": 66524,
      "./hollow-choir-uncaught.webp": 66527,
      "./hollow-choir.webp": 66529,
      "./magma-warden-uncaught.webp": 66534,
      "./magma-warden.webp": 66539,
      "./patient-zero-uncaught.webp": 66546,
      "./patient-zero.webp": 66553,
      "./siege-engine-uncaught.webp": 66555,
      "./siege-engine.webp": 66557,
      "./warp-stalker-uncaught.webp": 66565,
      "./warp-stalker.webp": 66569
    };

    function mD(DD) {
      var ED = kD(DD);
      return aD(ED)
    }

    function kD(DD) {
      if (!aD.o(cD, DD)) {
        var ED = new Error("Cannot find module '" + DD + "'");
        throw ED.code = "MODULE_NOT_FOUND", ED
      }
      return cD[DD]
    }
    mD.keys = function() {
      return Object.keys(cD)
    }, mD.resolve = kD, DD.exports = mD, mD.id = 66469
  },
  40125: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => TD
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(1435);

    function TD(DD) {
      let {
        owned: ED,
        total: aD
      } = DD;
      return aD <= 1 ? null : (0, kD.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: aD
        }, ((DD, aD) => (0, kD.jsx)("span", {
          className: mD()("TierPip", {
            Filled: aD < ED
          })
        }, aD)))
      })
    }
  },
  39822: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => PD,
      h: () => MD,
      k: () => AD,
      m: () => CD
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(70),
      TD = aD(85),
      vD = aD(1885),
      nD = aD(2012),
      sD = aD(1883),
      ID = aD(1606),
      uD = aD(1522),
      yD = aD(39829),
      SD = aD(1435);

    function CD(DD) {
      const [ED, aD] = (0, kD.useState)((() => (0, yD.o)(DD)));
      return (0, kD.useEffect)((() => (aD((0, yD.o)(DD)), (0, yD.N)((() => {
        aD((0, yD.o)(DD))
      })))), [DD]), ED
    }

    function FD(DD, ED) {
      "function" === typeof DD ? DD(ED) : DD && (DD.current = ED)
    }

    function jD(DD) {
      let {
        tutorial: ED,
        step: aD,
        enabled: cD = !0
      } = DD;
      const mD = CD(ED);
      return cD && mD === aD
    }

    function VD(DD, ED) {
      const aD = (0, yD.r)(DD),
        cD = aD.indexOf(ED);
      return !aD.slice(cD + 1).some((ED => (0, yD.x)(DD, ED)))
    }

    function eD(DD, ED, aD, cD) {
      let {
        tutorial: mD,
        step: kD,
        waitForClick: TD = !1,
        onPrevious: vD
      } = DD;
      const nD = ED && (0, yD.t)(mD, kD),
        sD = ED && !VD(mD, kD),
        uD = TD ? cD : aD;
      let SD = null;
      nD ? SD = () => {
        null === vD || void 0 === vD || vD(), (0, yD.s)(mD, kD)
      } : sD && (SD = () => {
        (0, yD.k)(mD)
      }), (0, ID.v)("popup", null !== uD && void 0 !== uD ? uD : aD, SD, ED && null !== uD, null, nD ? void 0 : "controller:menusSkipTutorial")
    }

    function bD(DD) {
      let {
        tutorial: ED,
        step: aD,
        text: cD,
        waitForClick: mD = !1,
        onPrevious: kD
      } = DD;
      const {
        t: TD
      } = (0, uD.H)(), vD = VD(ED, aD);
      return (0, SD.jsxs)(SD.Fragment, {
        children: [(0, SD.jsx)("div", {
          className: "TutorialStepText",
          children: cD
        }), (0, SD.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, yD.t)(ED, aD) && (0, SD.jsx)(nD.i, {
            className: "TutorialStepButton",
            onClick: () => {
              null === kD || void 0 === kD || kD(), (0, yD.s)(ED, aD)
            },
            children: TD("tutorial:back")
          }), !mD && (0, SD.jsx)(nD.h, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, yD.f)(aD)
            },
            padDefaultFocus: !0,
            children: TD(vD ? "tutorial:done" : "tutorial:next")
          }), !vD && (0, SD.jsx)(nD.i, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, yD.k)(ED)
            },
            children: TD("tutorial:skip")
          })]
        })]
      })
    }
    const WD = 6;

    function wD(DD) {
      let {
        rect: ED,
        margin: aD
      } = DD;
      const cD = Math.max(0, ED.top - aD),
        mD = ED.bottom + aD,
        kD = Math.max(0, ED.left - aD),
        TD = ED.right + aD;
      return (0, SD.jsxs)(SD.Fragment, {
        children: [(0, SD.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: cD
          }
        }), (0, SD.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: mD,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, SD.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: cD,
            left: 0,
            width: kD,
            height: mD - cD
          }
        }), (0, SD.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: cD,
            left: TD,
            right: 0,
            height: mD - cD
          }
        })]
      })
    }

    function MD(DD) {
      let {
        target: ED,
        placement: aD,
        boxRef: cD,
        className: nD,
        spotlight: ID = !0,
        spotlightMargin: uD = WD,
        children: yD
      } = DD;
      const {
        getArrowProps: CD,
        getTooltipProps: FD,
        setTooltipRef: jD,
        setTriggerRef: VD,
        update: eD
      } = (0, vD.c)({
        placement: aD,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, uD]
      });
      (0, kD.useLayoutEffect)((() => {
        VD(ED)
      }), [ED, VD]);
      const bD = function(DD, ED) {
        const [aD, cD] = (0, kD.useState)(null);
        return (0, kD.useEffect)((() => {
          if (!ED || !DD) return void cD(null);
          let aD = 0,
            mD = null;
          const kD = () => {
            const ED = DD.getBoundingClientRect();
            mD && ED.left === mD.left && ED.top === mD.top && ED.width === mD.width && ED.height === mD.height || (mD = ED, cD(ED)), aD = requestAnimationFrame(kD)
          };
          return kD(), () => {
            cancelAnimationFrame(aD)
          }
        }), [DD, ED]), aD
      }(ED, ID);
      (0, kD.useEffect)((() => {
        null === eD || void 0 === eD || eD()
      }), [bD, eD]), (0, kD.useEffect)((() => {
        if (ID || !ED || !eD) return;
        const DD = new ResizeObserver((() => {
          eD()
        }));
        return DD.observe(ED), ED.parentElement && DD.observe(ED.parentElement), () => {
          DD.disconnect()
        }
      }), [ED, ID, eD]), (0, kD.useEffect)((() => {
        ID && (null === ED || void 0 === ED || ED.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [ED, ID]);
      const MD = (0, kD.useCallback)((DD => {
        jD(DD), cD && (cD.current = DD)
      }), [jD, cD]);
      return (0, TD.createPortal)((0, SD.jsxs)(SD.Fragment, {
        children: [bD && (0, SD.jsx)(wD, {
          rect: bD,
          margin: uD
        }), (0, SD.jsxs)("div", {
          ref: MD,
          ...FD({
            className: mD()("tooltip-container SmallTextLight TutorialStep", nD)
          }),
          children: [yD, (0, SD.jsx)("div", {
            ...CD({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, sD.k)())
    }
    const AD = (0, kD.forwardRef)((function(DD, ED) {
      let {
        placement: aD = "right",
        children: cD,
        ...mD
      } = DD;
      const TD = jD(mD),
        vD = (0, kD.useRef)(null),
        nD = (0, kD.useRef)(null);
      eD(mD, TD, vD, nD);
      const [sD, ID] = (0, kD.useState)(null), uD = cD.ref, yD = (0, kD.useCallback)((DD => {
        nD.current = DD, ID(DD), FD(ED, DD), FD(uD, DD)
      }), [ED, uD]);
      return (0, SD.jsxs)(SD.Fragment, {
        children: [(0, kD.cloneElement)(cD, {
          ref: yD
        }), TD && (0, SD.jsx)(MD, {
          target: sD,
          placement: aD,
          boxRef: vD,
          children: (0, SD.jsx)(bD, {
            ...mD
          })
        })]
      })
    }));

    function PD(DD) {
      const ED = jD(DD),
        aD = (0, kD.useRef)(null);
      return eD(DD, ED, aD, null), ED ? (0, TD.createPortal)((0, SD.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, SD.jsx)("div", {
          ref: aD,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, SD.jsx)(bD, {
            ...DD
          })
        })
      }), (0, sD.k)()) : null
    }
  },
  66577: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => cD
    });
    class cD {
      constructor(DD, ED, aD) {
        this.Ou = DD, this.beforeOpen = ED, this.afterClose = aD, this.open = !1, this.ZC = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.ZC && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(DD) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(DD)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.ZC = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.ZC || (this.snapshot = this.buildSnapshot(), this.Ou(this.snapshot))
      }
    }
  },
  66463: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      default: () => ua
    });
    var cD = aD(70);
    var mD = aD(25),
      kD = aD(2911),
      TD = aD(28),
      vD = aD(4997),
      nD = aD(1399),
      sD = aD.n(nD),
      ID = aD(2e3),
      uD = aD(1522),
      yD = aD(7696),
      SD = aD(2032),
      CD = aD(2012),
      FD = aD(2915),
      jD = aD(1883),
      VD = aD(2729),
      eD = aD(2820),
      bD = aD(140);
    const WD = aD(66469),
      wD = Object.fromEntries(WD.keys().map((DD => [DD.replace(/^\.\/(.*)\.webp$/, "$1"), WD(DD)]))),
      MD = new Set;

    function AD(DD, ED) {
      const aD = ED ? DD : `${DD}-uncaught`,
        cD = (0, bD.b)(wD, aD);
      return void 0 !== cD || MD.has(aD) || (MD.add(aD), console.warn(`Containment Breach has no mugshot ${aD}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), cD
    }
    var PD = aD(1435);
    const ND = "containmentBreach",
      GD = "Gold Coin";

    function tD(DD) {
      let {
        open: ED,
        onDismiss: aD,
        title: cD,
        className: mD,
        decor: kD,
        headerExtra: TD,
        status: vD,
        statusRefused: nD = !1,
        children: ID
      } = DD;
      const uD = `${mD}Title`;
      return (0, PD.jsx)(yD.c, {
        show: ED,
        close: aD,
        togglePointerLock: !1,
        className: "ContainmentBoardOverlay",
        children: (0, PD.jsxs)("section", {
          className: sD()("ContainmentBoardPanel", mD),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": uD,
          children: [kD && (0, PD.jsx)("div", {
            className: "BoardDecor",
            "aria-hidden": "true",
            children: kD
          }), (0, PD.jsxs)("header", {
            className: "BoardHeader",
            children: [(0, PD.jsx)("h2", {
              id: uD,
              className: "VisuallyHidden",
              children: cD
            }), TD, (0, PD.jsx)(CD.l, {
              onClick: aD
            })]
          }), (0, PD.jsx)("div", {
            className: "BoardBody",
            children: ID
          }), void 0 !== vD && (0, PD.jsx)("footer", {
            className: sD()("BoardStatus", {
              Refused: nD
            }),
            children: vD
          })]
        })
      })
    }

    function KD(DD) {
      let {
        itemName: ED
      } = DD;
      return (0, PD.jsx)(FD.e, {
        itemName: ED,
        amount: 0
      })
    }

    function HD(DD) {
      let {
        anomalyId: ED,
        caught: aD
      } = DD;
      const mD = (0, cD.useRef)(null);
      return (0, SD.b)(mD, !aD), (0, PD.jsx)("span", {
        ref: mD,
        className: sD()("BoardMugshot", {
          Uncaught: !aD
        }),
        children: (0, PD.jsx)("img", {
          src: AD(ED, aD),
          alt: "",
          draggable: !1
        })
      })
    }

    function QD(DD) {
      let {
        itemName: ED,
        amount: aD,
        held: cD,
        inTile: mD = !1
      } = DD;
      return (0, PD.jsx)(jD.d, {
        delayShow: 200,
        hoverOnly: mD,
        placement: "top",
        tooltipClassName: "BoardChipTooltipBox",
        tooltipInner: (0, PD.jsx)(qD, {
          itemName: ED,
          amount: aD,
          held: cD
        }),
        children: (0, PD.jsxs)("span", {
          className: sD()("BoardChip", {
            Short: void 0 !== cD && cD < aD
          }),
          children: [(0, PD.jsx)("span", {
            className: "BoardChipIcon",
            children: (0, PD.jsx)(KD, {
              itemName: ED
            })
          }), aD.toLocaleString()]
        })
      })
    }
    const rD = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;

    function qD(DD) {
      var ED;
      let {
        itemName: aD,
        amount: cD,
        held: mD
      } = DD;
      const {
        t: kD
      } = (0, uD.H)(), TD = (0, eD.h)("itemInfo", (DD => DD[aD])), {
        lore: vD,
        droppedBy: nD
      } = function(DD) {
        if ("string" !== typeof DD) return {
          lore: DD,
          droppedBy: null
        };
        const ED = rD.exec(DD);
        return null === ED ? {
          lore: DD,
          droppedBy: null
        } : {
          lore: "" === ED[1] ? void 0 : ED[1],
          droppedBy: ED[2]
        }
      }(null === TD || void 0 === TD ? void 0 : TD.description);
      return (0, PD.jsxs)("div", {
        className: "BoardChipTooltip",
        children: [(0, PD.jsxs)("div", {
          className: "BoardChipTooltipHeader",
          children: [(0, PD.jsx)("span", {
            className: "BoardChipTooltipIcon",
            children: (0, PD.jsx)(KD, {
              itemName: aD
            })
          }), (0, PD.jsx)(VD.c, {
            text: null !== (ED = null === TD || void 0 === TD ? void 0 : TD.displayName) && void 0 !== ED ? ED : aD,
            className: "BoardChipTooltipName"
          })]
        }), (void 0 !== vD || null !== nD) && (0, PD.jsxs)("div", {
          className: "BoardChipTooltipBody",
          children: [void 0 !== vD && (0, PD.jsx)(VD.c, {
            text: vD,
            className: "BoardChipTooltipDescription"
          }), null !== nD && (0, PD.jsxs)("span", {
            className: "BoardChipTooltipSource",
            children: [(0, PD.jsx)("span", {
              className: "BoardChipTooltipLabel",
              children: kD(`${ND}:chipDroppedBy`)
            }), nD]
          })]
        }), void 0 !== mD && (0, PD.jsxs)("div", {
          className: sD()("BoardChipTooltipHeld", {
            Short: mD < cD
          }),
          children: [(0, PD.jsx)("span", {
            className: "BoardChipTooltipLabel",
            children: kD(`${ND}:chipYouHave`)
          }), (0, PD.jsxs)("span", {
            className: "BoardChipTooltipCount",
            children: [(0, PD.jsx)("span", {
              className: "BoardChipTooltipHeldAmount",
              children: mD.toLocaleString()
            }), ` / ${cD.toLocaleString()}`]
          }), (0, PD.jsx)("span", {
            className: "BoardChipTooltipMeter",
            children: (0, PD.jsx)("span", {
              style: {
                width: (cD > 0 ? 100 * Math.min(1, mD / cD) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function BD(DD) {
      let {
        icon: ED,
        name: aD,
        selected: cD,
        locked: mD,
        className: kD,
        buttonRef: TD,
        onSelect: vD,
        children: nD
      } = DD;
      return (0, PD.jsxs)("button", {
        ref: TD,
        type: "button",
        className: sD()("BoardTile", kD, {
          Selected: cD,
          Locked: mD
        }),
        onClick: vD,
        children: [(0, PD.jsx)("span", {
          className: "BoardTileIcon",
          children: ED
        }), (0, PD.jsx)("span", {
          className: "BoardTileName",
          children: aD
        }), nD]
      })
    }

    function JD(DD) {
      let {
        icon: ED,
        name: aD,
        children: cD
      } = DD;
      return (0, PD.jsxs)("header", {
        className: "BoardDetailHeader",
        children: [(0, PD.jsx)("span", {
          className: "BoardDetailIcon",
          children: ED
        }), (0, PD.jsxs)("div", {
          className: "BoardDetailHeading",
          children: [(0, PD.jsx)("h3", {
            children: aD
          }), (0, PD.jsx)("span", {
            className: "BoardDetailStatus",
            children: cD
          })]
        })]
      })
    }

    function RD(DD) {
      let {
        coins: ED,
        children: aD
      } = DD;
      return (0, PD.jsxs)("div", {
        className: "BoardWallet",
        children: [(0, PD.jsx)(QD, {
          itemName: GD,
          amount: ED
        }), aD]
      })
    }
    var XD = aD(66577);
    const oD = "containmentCodexView";
    class LD extends XD.b {
      constructor() {
        super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = DD => {
          this.selectedId = DD, this.emit()
        }
      }
      Wy(DD) {
        this.entries = DD.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
      }
      buildSnapshot() {
        return {
          open: this.open,
          entries: this.entries,
          selectedId: this.selectedId
        }
      }
    }
    const xD = {
        codexAnyDifficulty: `${ND}:codexNeedsAny`,
        codexNormalOnly: `${ND}:codexNeedsNormal`,
        codexHardOnly: `${ND}:codexNeedsHard`
      },
      iD = {
        codexContained: "Contained",
        codexEncountered: "Sighted",
        codexUnidentified: "Unknown"
      },
      zD = {
        codexContained: `${ND}:codexContainedBadge`,
        codexEncountered: `${ND}:codexEncounteredBadge`,
        codexUnidentified: `${ND}:codexUnidentifiedBadge`
      },
      fD = ["94%", "81%", "88%", "46%", "72%"];

    function lD(DD) {
      let {
        entry: ED
      } = DD;
      const {
        t: aD
      } = (0, uD.H)();
      return (0, PD.jsx)("span", {
        className: sD()("BoardBadge", iD[ED.codexEntryState]),
        children: aD(zD[ED.codexEntryState])
      })
    }

    function hD(DD) {
      const {
        t: ED
      } = (0, uD.H)();
      return "codexUnidentified" === DD.codexEntryState ? ED(`${ND}:codexUnidentifiedName`) : DD.codexEntryName
    }

    function YD(DD) {
      let {
        entry: ED
      } = DD;
      return "codexUnidentified" === ED.codexEntryState ? (0, PD.jsx)(KD, {
        itemName: "Book"
      }) : (0, PD.jsxs)("span", {
        className: "CodexPhoto",
        children: [(0, PD.jsx)(HD, {
          anomalyId: ED.codexEntryId,
          caught: "codexContained" === ED.codexEntryState
        }), (0, PD.jsx)("img", {
          className: "CodexPaperclip",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        })]
      })
    }

    function UD(DD) {
      let {
        entry: ED,
        selected: aD,
        onSelect: cD
      } = DD;
      const mD = "codexUnidentified" === ED.codexEntryState;
      return (0, PD.jsxs)(BD, {
        icon: (0, PD.jsx)(YD, {
          entry: ED
        }),
        name: hD(ED),
        selected: aD,
        locked: mD,
        className: sD()("CodexFolder", iD[ED.codexEntryState]),
        onSelect: () => {
          cD(ED.codexEntryId)
        },
        children: [!mD && (0, PD.jsx)(lD, {
          entry: ED
        }), mD && (0, PD.jsx)("img", {
          className: "CodexSeal",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        })]
      })
    }

    function pD(DD) {
      let {
        count: ED
      } = DD;
      const aD = [];
      for (let cD = Math.min(ED, 25); cD > 0; cD -= 5) aD.push(Math.min(cD, 5));
      return (0, PD.jsx)("span", {
        className: "CodexTallyMarks",
        "aria-hidden": "true",
        children: aD.map(((DD, ED) => (0, PD.jsx)("span", {
          className: sD()("CodexTallyGroup", {
            Gate: 5 === DD
          }),
          children: Array.from({
            length: Math.min(DD, 4)
          }, ((DD, ED) => (0, PD.jsx)("span", {
            className: "CodexTallyMark"
          }, ED)))
        }, ED)))
      })
    }

    function gD(DD) {
      let {
        contained: ED,
        total: aD
      } = DD;
      const {
        t: cD
      } = (0, uD.H)();
      return (0, PD.jsxs)("div", {
        className: "CodexProgress",
        children: [cD(`${ND}:codexProgress`, {
          contained: String(ED),
          total: String(aD)
        }), (0, PD.jsx)("span", {
          className: "CodexProgressMeter",
          children: (0, PD.jsx)("span", {
            style: {
              width: ED / aD * 100 + "%"
            }
          })
        })]
      })
    }

    function ZD(DD) {
      let {
        entry: ED,
        fileNumber: aD
      } = DD;
      const {
        t: cD
      } = (0, uD.H)(), mD = "codexContained" === ED.codexEntryState;
      return (0, PD.jsx)("section", {
        className: "BoardDetail",
        children: (0, PD.jsxs)("article", {
          className: sD()("CodexDossier", iD[ED.codexEntryState]),
          children: [(0, PD.jsx)("span", {
            className: "CodexFileNumber",
            children: cD(`${ND}:codexFileNumber`, {
              number: String(aD).padStart(3, "0")
            })
          }), (0, PD.jsx)(JD, {
            icon: (0, PD.jsx)(YD, {
              entry: ED
            }),
            name: hD(ED),
            children: (0, PD.jsx)(lD, {
              entry: ED
            })
          }), mD && (0, PD.jsxs)(PD.Fragment, {
            children: [(0, PD.jsx)("p", {
              className: "BoardDescription",
              children: ED.codexEntryLore
            }), (0, PD.jsxs)("p", {
              className: "CodexTally",
              children: [cD(`${ND}:codexContainments`, {
                count: String(ED.codexEntryContainedCount)
              }), (0, PD.jsx)(pD, {
                count: ED.codexEntryContainedCount
              })]
            }), (0, PD.jsx)("span", {
              className: "CodexClosedStamp",
              "aria-hidden": "true",
              children: cD(`${ND}:codexContainedBadge`)
            })]
          }), !mD && (0, PD.jsxs)(PD.Fragment, {
            children: [(0, PD.jsxs)("div", {
              className: "CodexRedaction",
              children: [fD.map((DD => (0, PD.jsx)("span", {
                className: "CodexRedactedLine",
                style: {
                  width: DD
                }
              }, DD))), (0, PD.jsx)("p", {
                className: "CodexRedacted",
                children: cD(`${ND}:codexRedacted`)
              })]
            }), "" !== ED.codexEntryHint && (0, PD.jsxs)("aside", {
              className: "CodexNote",
              children: [(0, PD.jsx)("h4", {
                children: cD(`${ND}:codexHintLabel`)
              }), (0, PD.jsx)("p", {
                children: ED.codexEntryHint
              })]
            }), (0, PD.jsx)("p", {
              className: "CodexClearance",
              children: cD(xD[ED.codexEntryDifficulty])
            })]
          })]
        })
      })
    }

    function OD(DD) {
      let {
        controller: ED
      } = DD;
      const aD = (0, ID.i)(oD, ED.getSnapshot()),
        {
          t: cD
        } = (0, uD.H)();
      if (0 === aD.entries.length) return null;
      const mD = aD.entries.find((DD => DD.codexEntryId === aD.selectedId)),
        kD = aD.entries.filter((DD => "codexContained" === DD.codexEntryState)).length,
        TD = aD.entries.map((DD => DD.codexEntryId)).sort().indexOf(mD.codexEntryId) + 1;
      return (0, PD.jsxs)(tD, {
        open: aD.open,
        onDismiss: ED.dismiss,
        title: cD(`${ND}:codexTitle`),
        className: "ContainmentCodexPanel",
        headerExtra: (0, PD.jsx)(gD, {
          contained: kD,
          total: aD.entries.length
        }),
        children: [(0, PD.jsx)("div", {
          className: "BoardTiles",
          children: aD.entries.map((DD => (0, PD.jsx)(UD, {
            entry: DD,
            selected: DD === mD,
            onSelect: ED.select
          }, DD.codexEntryId)))
        }), (0, PD.jsx)(ZD, {
          entry: mD,
          fileNumber: TD
        })]
      })
    }
    var dD = aD(148),
      DE = aD(40125);
    class EE extends XD.b {
      constructor(DD, ED, aD, cD, mD, kD) {
        super(DD, ED, aD), this.requests = cD, this.toRequest = mD, this.predict = kD, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = DD => {
          this.selectedId = DD, this.emit()
        }, this.act = (DD, ED) => {
          if (!this.open || null === this.board || !this.requests.send(this.toRequest(DD, ED), this.rollBack)) return;
          const aD = this.predict(this.board, DD, ED);
          null !== aD && (this.board = aD.board, this.notice = aD.notice, this.emit())
        }, this.rollBack = () => {
          this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
        }, this.unsubscribeRequests = cD.subscribe((() => {
          this.emit()
        }))
      }
      Wy(DD) {
        const ED = this.messageOpens(DD);
        if (ED && this.open) return this.board === this.confirmed && (this.board = DD), this.confirmed = DD, void this.emit();
        this.board = DD, this.confirmed = DD;
        const aD = this.requests.settle();
        if (ED) return this.notice = null, this.selectedId = this.openingSelection(DD), void this.show();
        const cD = this.messageNotice(DD);
        (null !== cD || aD) && (this.notice = cD), this.emit()
      }
      dispose() {
        this.unsubscribeRequests(), super.dispose()
      }
      onClosed() {
        this.notice = null
      }
    }

    function aE(DD, ED) {
      return DD.loadoutCoins >= ED.loadoutCostCoins && ED.loadoutCostParts.every((ED => function(DD, ED) {
        return cE(DD, ED).loadoutHeldPartAmount
      }(DD, ED.loadoutPartCurrency) >= ED.loadoutPartAmount))
    }

    function cE(DD, ED) {
      return DD.loadoutHeldParts.find((DD => DD.loadoutHeldPartCurrency === ED))
    }

    function mE(DD, ED) {
      return DD.loadoutSlots.find((DD => DD.loadoutSlotKind === ED))
    }

    function kE(DD) {
      return DD.loadoutPerks.filter((DD => DD.loadoutPerkEquipped)).length >= DD.loadoutMaxPerks
    }

    function TE(DD, ED, aD) {
      for (const mD of DD.loadoutSlots) {
        const cD = mD.loadoutSlotOptions.find((DD => DD.loadoutOptionId === aD));
        if (cD) return "loadoutArmour" === mD.loadoutSlotKind ? nE(DD, mD, cD, ED) : vE(DD, mD, cD, ED)
      }
      const cD = DD.loadoutPerks.find((DD => DD.loadoutPerkId === aD));
      return cD ? function(DD, ED, aD) {
        const cD = ED.loadoutPerkOwned,
          mD = ED.loadoutPerkEquipped,
          kD = ED.loadoutPerkName,
          TD = kE(DD);
        if ("loadoutUnlock" === aD) {
          if (cD || !aE(DD, ED.loadoutPerkCost)) return null;
          const aD = {
            ...ED,
            loadoutPerkOwned: !0,
            loadoutPerkEquipped: !TD
          };
          return {
            board: IE(uE(DD, ED.loadoutPerkCost), aD),
            notice: yE(TD ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", kD)
          }
        }
        if ("loadoutUpgrade" === aD || !cD || "loadoutEquip" === aD === mD || !mD && TD) return null;
        return {
          board: IE(DD, {
            ...ED,
            loadoutPerkEquipped: !mD
          }),
          notice: yE(mD ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", kD)
        }
      }(DD, cD, ED) : null
    }

    function vE(DD, ED, aD, cD) {
      const mD = aD.loadoutOptionOwnedTier,
        kD = aD.loadoutOptionName;
      if ("loadoutEquip" === cD) return 0 === mD ? null : {
        board: sE(DD, ED, aD.loadoutOptionId, null),
        notice: yE("loadoutNoticeEquipped", kD)
      };
      const TD = "loadoutUnlock" === cD;
      if (TD && 0 !== mD || "loadoutUpgrade" === cD && (0 === mD || mD >= aD.loadoutOptionTiers.length) || "loadoutUnequip" === cD) return null;
      const vD = aD.loadoutOptionTiers[mD].loadoutTierCost;
      if (!aE(DD, vD)) return null;
      const nD = {
          ...aD,
          loadoutOptionOwnedTier: mD + 1
        },
        sD = TD ? aD.loadoutOptionId : ED.loadoutSlotEquippedId;
      return {
        board: sE(uE(DD, vD), ED, sD, nD),
        notice: TD ? yE("loadoutNoticeUnlocked", kD) : yE("loadoutNoticeUpgraded", kD, mD + 1)
      }
    }

    function nE(DD, ED, aD, cD) {
      const mD = aD.loadoutOptionOwnedTier > 0,
        kD = aD.loadoutOptionName;
      if ("loadoutEquip" === cD && mD) return {
        board: sE(DD, ED, aD.loadoutOptionId, null),
        notice: yE("loadoutNoticeEquipped", kD)
      };
      const TD = aD.loadoutOptionTiers[0].loadoutTierCost;
      return "loadoutUnlock" !== cD || mD || !aE(DD, TD) ? null : {
        board: sE(uE(DD, TD), ED, aD.loadoutOptionId, {
          ...aD,
          loadoutOptionOwnedTier: 1
        }),
        notice: yE("loadoutNoticeUnlocked", kD)
      }
    }

    function sE(DD, ED, aD, cD) {
      const mD = {
        ...ED,
        loadoutSlotEquippedId: aD,
        loadoutSlotOptions: ED.loadoutSlotOptions.map((DD => null !== cD && DD.loadoutOptionId === cD.loadoutOptionId ? cD : DD))
      };
      return {
        ...DD,
        loadoutSlots: DD.loadoutSlots.map((DD => DD === ED ? mD : DD))
      }
    }

    function IE(DD, ED) {
      return {
        ...DD,
        loadoutPerks: DD.loadoutPerks.map((DD => DD.loadoutPerkId === ED.loadoutPerkId ? ED : DD))
      }
    }

    function uE(DD, ED) {
      return {
        ...DD,
        loadoutCoins: DD.loadoutCoins - ED.loadoutCostCoins,
        loadoutHeldParts: DD.loadoutHeldParts.map((DD => {
          const aD = ED.loadoutCostParts.find((ED => ED.loadoutPartCurrency === DD.loadoutHeldPartCurrency));
          return aD ? {
            ...DD,
            loadoutHeldPartAmount: DD.loadoutHeldPartAmount - aD.loadoutPartAmount
          } : DD
        }))
      }
    }

    function yE(DD, ED) {
      return {
        loadoutNoticeKey: DD,
        loadoutNoticeRefused: !1,
        loadoutNoticeName: ED,
        loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
      }
    }
    const SE = "containmentLoadoutView";
    class CE extends EE {
      constructor(DD, ED, aD, cD) {
        super(DD, ED, aD, cD, ((DD, ED) => ({
          messageType: "containmentLoadoutAction",
          data: {
            loadoutAction: DD,
            loadoutOptionId: ED
          }
        })), TE), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = DD => {
          this.slot = DD, this.selectedId = FE(this.board, DD), this.emit()
        }
      }
      messageOpens(DD) {
        return DD.loadoutMessageOpens
      }
      messageNotice(DD) {
        return DD.loadoutNotice
      }
      openingSelection(DD) {
        return FE(DD, this.slot)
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

    function FE(DD, ED) {
      if ("loadoutPerks" === ED) {
        var aD;
        const ED = DD.loadoutPerks;
        return (null !== (aD = ED.find((DD => DD.loadoutPerkEquipped))) && void 0 !== aD ? aD : ED[0]).loadoutPerkId
      }
      return mE(DD, ED).loadoutSlotEquippedId
    }
    const jE = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
    var VE = aD(39822),
      eE = aD(1606);
    const bE = {
        loadoutPrimary: `${ND}:loadoutSlotPrimary`,
        loadoutSecondary: `${ND}:loadoutSlotSecondary`,
        loadoutOffensive: `${ND}:loadoutSlotOffensive`,
        loadoutSelfHelp: `${ND}:loadoutSlotSelfHelp`,
        loadoutArmour: `${ND}:loadoutSlotArmour`,
        loadoutPerks: `${ND}:loadoutSlotPerks`
      },
      WE = {
        section: "right",
        OC: "bottom",
        act: "top"
      },
      wE = (0, cD.createContext)({
        step: null,
        targetRef: () => {}
      });

    function ME() {
      const {
        step: DD,
        targetRef: ED
      } = (0, cD.useContext)(wE);
      return (aD, cD) => (null === DD || void 0 === DD ? void 0 : DD.kind) === aD && DD.id === cD ? ED : void 0
    }

    function AE(DD, ED) {
      const aD = ED.loadoutTargetId;
      if ("loadoutPerks" === ED.loadoutTargetSection) {
        const ED = DD.loadoutPerks.find((DD => DD.loadoutPerkId === aD));
        return {
          name: ED.loadoutPerkName,
          owned: ED.loadoutPerkOwned,
          equipped: ED.loadoutPerkEquipped
        }
      }
      const cD = mE(DD, ED.loadoutTargetSection),
        mD = cD.loadoutSlotOptions.find((DD => DD.loadoutOptionId === aD));
      return {
        name: mD.loadoutOptionName,
        owned: mD.loadoutOptionOwnedTier > 0,
        equipped: cD.loadoutSlotEquippedId === aD
      }
    }

    function PE(DD, ED, aD, cD) {
      const [mD, kD] = DD(`${ND}:${ED}`, {
        [aD]: "\x01"
      }).split("\x01");
      return (0, PD.jsxs)(PD.Fragment, {
        children: [mD, (0, PD.jsx)("span", {
          className: "LoadoutWalkthroughName",
          children: cD
        }), kD]
      })
    }

    function NE(DD) {
      let {
        view: ED,
        onDismiss: aD,
        children: mD
      } = DD;
      const {
        t: kD
      } = (0, uD.H)(), TD = ED.loadout, vD = ED.open ? TD.loadoutWalkthrough.map((DD => ({
        target: DD,
        info: AE(TD, DD)
      }))).find((DD => {
        let {
          info: ED
        } = DD;
        return !ED.equipped
      })) : void 0;
      let nD = null,
        sD = null;
      if (void 0 !== vD) {
        const {
          target: DD,
          info: aD
        } = vD;
        ED.slot !== DD.loadoutTargetSection ? (nD = {
          kind: "section",
          id: DD.loadoutTargetSection
        }, sD = PE(kD, "loadoutWalkthroughSection", "section", kD(bE[DD.loadoutTargetSection]))) : ED.selectedId !== DD.loadoutTargetId ? (nD = {
          kind: "OC",
          id: DD.loadoutTargetId
        }, sD = PE(kD, "loadoutWalkthroughPick", "name", aD.name)) : (nD = {
          kind: "act",
          id: DD.loadoutTargetId
        }, sD = PE(kD, aD.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", aD.name))
      }
      const ID = null === nD ? null : function(DD) {
          return `${DD.kind}:${DD.id}`
        }(nD),
        [yD, SD] = (0, cD.useState)(null),
        CD = (0, cD.useCallback)((DD => {
          SD((ED => null !== DD ? {
            key: ID,
            node: DD
          } : (null === ED || void 0 === ED ? void 0 : ED.key) === ID ? null : ED))
        }), [ID]),
        FD = null !== ID && (null === yD || void 0 === yD ? void 0 : yD.key) === ID ? yD.node : null;
      return (0, PD.jsxs)(wE.Provider, {
        value: {
          step: nD,
          targetRef: CD
        },
        children: [mD, null !== nD && null !== FD && (0, PD.jsx)(GE, {
          target: FD,
          placement: WE[nD.kind],
          onDismiss: aD,
          children: sD
        }, ID)]
      })
    }

    function GE(DD) {
      let {
        target: ED,
        placement: aD,
        onDismiss: mD,
        children: kD
      } = DD;
      const {
        t: TD
      } = (0, uD.H)(), vD = (0, cD.useRef)(ED);
      return vD.current = ED, (0, eE.v)("popup", vD, mD), (0, PD.jsxs)(VE.h, {
        target: ED,
        placement: aD,
        className: "LoadoutWalkthroughStep",
        spotlightMargin: 10,
        children: [(0, PD.jsxs)("div", {
          className: "LoadoutWalkthroughHeader",
          children: [(0, PD.jsx)("img", {
            className: "LoadoutWalkthroughPortrait",
            src: jE,
            alt: "",
            draggable: !1
          }), (0, PD.jsx)("span", {
            className: "LoadoutWalkthroughSpeaker",
            children: TD(`${ND}:operatorName`)
          }), (0, PD.jsx)(CD.l, {
            onClick: mD,
            ariaLabel: TD(`${ND}:loadoutWalkthroughClose`),
            padIgnore: !0
          })]
        }), (0, PD.jsx)("p", {
          className: "LoadoutWalkthroughText",
          children: kD
        })]
      })
    }
    const tE = new Set(["loadoutStatReload", "loadoutStatResupply"]);

    function KE(DD) {
      let {
        cost: ED,
        loadout: aD
      } = DD;
      const {
        t: cD
      } = (0, uD.H)();
      return ED.loadoutCostCoins <= 0 && 0 === ED.loadoutCostParts.length ? (0, PD.jsx)("span", {
        className: "LoadoutCost",
        children: cD(`${ND}:loadoutFree`)
      }) : (0, PD.jsxs)("span", {
        className: "LoadoutCost",
        children: [ED.loadoutCostCoins > 0 && (0, PD.jsx)(QD, {
          itemName: GD,
          amount: ED.loadoutCostCoins,
          held: aD.loadoutCoins
        }), ED.loadoutCostParts.map((DD => {
          const ED = cE(aD, DD.loadoutPartCurrency);
          return (0, PD.jsx)(QD, {
            itemName: ED.loadoutHeldPartItem,
            amount: DD.loadoutPartAmount,
            held: ED.loadoutHeldPartAmount
          }, DD.loadoutPartCurrency)
        }))]
      })
    }
    const HE = {
      loadoutStatFireRate: `${ND}:loadoutUnitPerMinute`,
      loadoutStatReload: `${ND}:loadoutUnitSeconds`,
      loadoutStatResupply: `${ND}:loadoutUnitSeconds`
    };

    function QE(DD) {
      return "loadoutStatPotency" === DD.loadoutStatKind ? (0, dD.F)(DD.loadoutStatValue) : String(DD.loadoutStatValue)
    }

    function rE(DD) {
      var ED;
      let {
        option: aD
      } = DD;
      const {
        t: cD
      } = (0, uD.H)(), mD = aD.loadoutOptionTiers, kD = null === (ED = mD[0]) || void 0 === ED ? void 0 : ED.loadoutTierStats.map((DD => DD.loadoutStatKind));
      if (!kD || 0 === kD.length) return null;
      const TD = aD.loadoutOptionOwnedTier,
        vD = (DD, ED) => {
          var aD;
          return null === (aD = mD[DD]) || void 0 === aD ? void 0 : aD.loadoutTierStats.find((DD => DD.loadoutStatKind === ED))
        };
      return (0, PD.jsxs)("table", {
        className: "LoadoutTierTable",
        children: [(0, PD.jsx)("thead", {
          children: (0, PD.jsxs)("tr", {
            children: [(0, PD.jsx)("th", {}), mD.map(((DD, ED) => (0, PD.jsx)("th", {
              className: sD()({
                Current: ED + 1 === TD,
                Next: ED === TD
              }),
              children: cD(`${ND}:loadoutTier`, {
                tier: (0, dD.F)(ED + 1)
              })
            }, ED)))]
          })
        }), (0, PD.jsx)("tbody", {
          children: kD.map((DD => {
            const ED = HE[DD];
            return (0, PD.jsxs)("tr", {
              children: [(0, PD.jsxs)("th", {
                scope: "row",
                children: [cD(`${ND}:${DD}`), ED && (0, PD.jsx)("span", {
                  className: "LoadoutStatUnit",
                  children: cD(ED)
                })]
              }), mD.map(((ED, aD) => {
                const cD = vD(aD, DD),
                  mD = aD > 0 ? vD(aD - 1, DD) : void 0,
                  kD = cD && mD ? cD.loadoutStatValue - mD.loadoutStatValue : 0,
                  nD = tE.has(DD) ? kD < 0 : kD > 0,
                  ID = aD === TD;
                return (0, PD.jsxs)("td", {
                  className: sD()({
                    Current: aD + 1 === TD,
                    Next: ID,
                    Gain: nD,
                    Owned: aD < TD
                  }),
                  children: [ID && nD && (0, PD.jsx)("span", {
                    className: "LoadoutGainArrow",
                    "aria-hidden": "true",
                    children: kD < 0 ? "\u25bc" : "\u25b2"
                  }), cD ? QE(cD) : "-"]
                }, aD)
              }))]
            }, DD)
          }))
        })]
      })
    }

    function qE(DD) {
      let {
        view: ED,
        controller: aD,
        slot: cD,
        option: mD
      } = DD;
      const {
        t: kD
      } = (0, uD.H)(), TD = ED.loadout, vD = mD.loadoutOptionOwnedTier, nD = mD.loadoutOptionTiers.length, sD = cD.loadoutSlotEquippedId === mD.loadoutOptionId, ID = vD < nD ? mD.loadoutOptionTiers[vD].loadoutTierCost : null, yD = null !== ID && aE(TD, ID), SD = mD.loadoutOptionId, FD = ME();
      return (0, PD.jsxs)(PD.Fragment, {
        children: [(0, PD.jsx)(JE, {
          icon: mD.loadoutOptionIcon,
          name: mD.loadoutOptionName,
          status: 0 === vD ? kD(`${ND}:loadoutLocked`) : nD > 1 ? kD(`${ND}:loadoutTier`, {
            tier: (0, dD.F)(vD)
          }) : null,
          locked: 0 === vD,
          equipped: sD
        }), (0, PD.jsx)("p", {
          className: "BoardDescription",
          children: mD.loadoutOptionDescription
        }), (0, PD.jsx)(rE, {
          option: mD
        }), (0, PD.jsxs)("div", {
          ref: FD("act", SD),
          className: "BoardActions",
          children: [null !== ID && (0, PD.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, PD.jsx)(KE, {
              cost: ID,
              loadout: TD
            }), (0, PD.jsx)(CD.m, {
              disabled: !yD || ED.pending,
              onClick: () => {
                aD.act(0 === vD ? "loadoutUnlock" : "loadoutUpgrade", SD)
              },
              children: 0 === vD ? kD(`${ND}:loadoutUnlock`) : kD(`${ND}:loadoutUpgrade`, {
                tier: (0, dD.F)(vD + 1)
              })
            })]
          }), null === ID && nD > 1 && (0, PD.jsx)("span", {
            className: "BoardHint",
            children: kD(`${ND}:loadoutMaxed`)
          }), vD > 0 && !sD && (0, PD.jsx)(CD.h, {
            disabled: ED.pending,
            onClick: () => {
              aD.act("loadoutEquip", SD)
            },
            children: kD(`${ND}:loadoutEquip`)
          })]
        })]
      })
    }

    function BE(DD) {
      let {
        view: ED,
        controller: aD,
        perk: cD
      } = DD;
      const {
        t: mD
      } = (0, uD.H)(), kD = ED.loadout, TD = kE(kD), vD = cD.loadoutPerkId, nD = ME();
      return (0, PD.jsxs)(PD.Fragment, {
        children: [(0, PD.jsx)(JE, {
          icon: cD.loadoutPerkIcon,
          name: cD.loadoutPerkName,
          status: cD.loadoutPerkOwned ? null : mD(`${ND}:loadoutLocked`),
          locked: !cD.loadoutPerkOwned,
          equipped: cD.loadoutPerkEquipped
        }), (0, PD.jsx)("p", {
          className: "BoardDescription",
          children: cD.loadoutPerkDescription
        }), (0, PD.jsxs)("div", {
          ref: nD("act", vD),
          className: "BoardActions",
          children: [!cD.loadoutPerkOwned && (0, PD.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, PD.jsx)(KE, {
              cost: cD.loadoutPerkCost,
              loadout: kD
            }), (0, PD.jsx)(CD.m, {
              disabled: !aE(kD, cD.loadoutPerkCost) || ED.pending,
              onClick: () => {
                aD.act("loadoutUnlock", vD)
              },
              children: mD(`${ND}:loadoutUnlock`)
            })]
          }), cD.loadoutPerkOwned && !cD.loadoutPerkEquipped && (0, PD.jsx)(CD.h, {
            disabled: TD || ED.pending,
            onClick: () => {
              aD.act("loadoutEquip", vD)
            },
            children: mD(`${ND}:loadoutEquip`)
          }), cD.loadoutPerkOwned && !cD.loadoutPerkEquipped && TD && (0, PD.jsx)("span", {
            className: "BoardHint",
            children: mD(`${ND}:loadoutSocketsFullHint`)
          }), cD.loadoutPerkEquipped && (0, PD.jsx)(CD.Y, {
            disabled: ED.pending,
            onClick: () => {
              aD.act("loadoutUnequip", vD)
            },
            children: mD(`${ND}:loadoutUnequip`)
          })]
        })]
      })
    }

    function JE(DD) {
      let {
        icon: ED,
        name: aD,
        status: cD,
        locked: mD,
        equipped: kD
      } = DD;
      const {
        t: TD
      } = (0, uD.H)();
      return (0, PD.jsxs)(JD, {
        icon: (0, PD.jsx)(KD, {
          itemName: ED
        }),
        name: aD,
        children: [null !== cD && (0, PD.jsx)("span", {
          className: sD()("LoadoutStatusText", {
            Locked: mD
          }),
          children: cD
        }), kD && (0, PD.jsx)("span", {
          className: "BoardBadge",
          children: TD(`${ND}:loadoutEquippedBadge`)
        })]
      })
    }

    function RE(DD) {
      let {
        view: ED,
        controller: aD
      } = DD;
      const cD = ED.loadout;
      if ("loadoutPerks" === ED.slot) {
        const DD = cD.loadoutPerks.find((DD => DD.loadoutPerkId === ED.selectedId));
        return (0, PD.jsx)("section", {
          className: "BoardDetail",
          children: DD && (0, PD.jsx)(BE, {
            view: ED,
            controller: aD,
            perk: DD
          })
        })
      }
      const mD = mE(cD, ED.slot),
        kD = mD.loadoutSlotOptions.find((DD => DD.loadoutOptionId === ED.selectedId));
      return (0, PD.jsx)("section", {
        className: "BoardDetail",
        children: kD && (0, PD.jsx)(qE, {
          view: ED,
          controller: aD,
          slot: mD,
          option: kD
        })
      })
    }

    function XE(DD) {
      let {
        view: ED,
        controller: aD
      } = DD;
      const {
        t: cD
      } = (0, uD.H)(), mD = ED.loadout, kD = ME();
      return (0, PD.jsxs)("nav", {
        className: "LoadoutKit",
        "aria-label": cD(`${ND}:loadoutKit`),
        children: [mD.loadoutSlots.map((DD => {
          const mD = DD.loadoutSlotOptions.find((ED => ED.loadoutOptionId === DD.loadoutSlotEquippedId));
          return (0, PD.jsxs)("button", {
            ref: kD("section", DD.loadoutSlotKind),
            type: "button",
            className: sD()("LoadoutKitSlot", {
              Selected: ED.slot === DD.loadoutSlotKind
            }),
            onClick: () => {
              aD.selectSlot(DD.loadoutSlotKind)
            },
            children: [(0, PD.jsx)("span", {
              className: "LoadoutKitIcon",
              children: mD && (0, PD.jsx)(KD, {
                itemName: mD.loadoutOptionIcon
              })
            }), (0, PD.jsxs)("span", {
              className: "LoadoutKitText",
              children: [(0, PD.jsxs)("span", {
                className: "LoadoutKitTop",
                children: [(0, PD.jsx)("span", {
                  className: "LoadoutKitLabel",
                  children: cD(bE[DD.loadoutSlotKind])
                }), mD && (0, PD.jsx)(DE.d, {
                  owned: mD.loadoutOptionOwnedTier,
                  total: mD.loadoutOptionTiers.length
                })]
              }), (0, PD.jsx)("span", {
                className: "LoadoutKitName",
                children: null === mD || void 0 === mD ? void 0 : mD.loadoutOptionName
              })]
            })]
          }, DD.loadoutSlotKind)
        })), (0, PD.jsx)(oE, {
          view: ED,
          controller: aD
        })]
      })
    }

    function oE(DD) {
      let {
        view: ED,
        controller: aD
      } = DD;
      const {
        t: cD
      } = (0, uD.H)(), mD = ED.loadout, kD = mD.loadoutPerks.filter((DD => DD.loadoutPerkEquipped)), TD = ME();
      return (0, PD.jsxs)("button", {
        ref: TD("section", "loadoutPerks"),
        type: "button",
        className: sD()("LoadoutKitSlot", "LoadoutPerks", {
          Selected: "loadoutPerks" === ED.slot
        }),
        onClick: () => {
          aD.selectSlot("loadoutPerks")
        },
        children: [(0, PD.jsxs)("span", {
          className: "LoadoutKitTop",
          children: [(0, PD.jsx)("span", {
            className: "LoadoutKitLabel",
            children: cD(bE.loadoutPerks)
          }), (0, PD.jsx)("span", {
            className: "LoadoutPerkCount",
            children: cD(`${ND}:loadoutPerkCount`, {
              equipped: String(kD.length),
              max: String(mD.loadoutMaxPerks)
            })
          })]
        }), (0, PD.jsx)("span", {
          className: "LoadoutSockets",
          children: Array.from({
            length: mD.loadoutMaxPerks
          }, ((DD, ED) => {
            const aD = kD[ED];
            return (0, PD.jsxs)("span", {
              className: sD()("LoadoutSocket", {
                Filled: aD,
                Empty: !aD
              }),
              children: [(0, PD.jsx)("span", {
                className: "LoadoutSocketWell",
                children: aD && (0, PD.jsx)(KD, {
                  itemName: aD.loadoutPerkIcon
                })
              }), (0, PD.jsx)("span", {
                className: "LoadoutSocketName",
                children: aD ? aD.loadoutPerkName : cD(`${ND}:loadoutPerkSocketEmpty`)
              })]
            }, ED)
          }))
        })]
      })
    }

    function LE(DD) {
      let {
        icon: ED,
        name: aD,
        selected: cD,
        equipped: mD,
        locked: kD,
        ownedTier: TD,
        tiers: vD,
        buttonRef: nD,
        onSelect: sD
      } = DD;
      const {
        t: ID
      } = (0, uD.H)();
      return (0, PD.jsxs)(BD, {
        icon: (0, PD.jsx)(KD, {
          itemName: ED
        }),
        name: aD,
        selected: cD,
        locked: kD,
        buttonRef: nD,
        onSelect: sD,
        children: [mD && (0, PD.jsx)("span", {
          className: "BoardBadge",
          children: ID(`${ND}:loadoutEquippedBadge`)
        }), kD && (0, PD.jsx)("span", {
          className: "BoardBadge Muted",
          children: ID(`${ND}:loadoutLocked`)
        }), !kD && (0, PD.jsx)(DE.d, {
          owned: TD,
          total: vD
        })]
      })
    }

    function xE(DD) {
      let {
        view: ED,
        controller: aD
      } = DD;
      const cD = ED.loadout,
        mD = ME();
      if ("loadoutPerks" === ED.slot) return (0, PD.jsx)("div", {
        className: "BoardTiles",
        children: cD.loadoutPerks.map((DD => (0, PD.jsx)(LE, {
          icon: DD.loadoutPerkIcon,
          name: DD.loadoutPerkName,
          selected: ED.selectedId === DD.loadoutPerkId,
          equipped: DD.loadoutPerkEquipped,
          locked: !DD.loadoutPerkOwned,
          ownedTier: 0,
          tiers: 0,
          buttonRef: mD("OC", DD.loadoutPerkId),
          onSelect: () => {
            aD.select(DD.loadoutPerkId)
          }
        }, DD.loadoutPerkId)))
      });
      const kD = mE(cD, ED.slot);
      return (0, PD.jsx)("div", {
        className: "BoardTiles",
        children: kD.loadoutSlotOptions.map((DD => (0, PD.jsx)(LE, {
          icon: DD.loadoutOptionIcon,
          name: DD.loadoutOptionName,
          selected: ED.selectedId === DD.loadoutOptionId,
          equipped: kD.loadoutSlotEquippedId === DD.loadoutOptionId,
          locked: 0 === DD.loadoutOptionOwnedTier,
          ownedTier: DD.loadoutOptionOwnedTier,
          tiers: DD.loadoutOptionTiers.length,
          buttonRef: mD("OC", DD.loadoutOptionId),
          onSelect: () => {
            aD.select(DD.loadoutOptionId)
          }
        }, DD.loadoutOptionId)))
      })
    }

    function iE(DD) {
      let {
        loadout: ED
      } = DD;
      return (0, PD.jsx)(RD, {
        coins: ED.loadoutCoins,
        children: ED.loadoutHeldParts.filter((DD => DD.loadoutHeldPartAmount > 0)).map((DD => (0, PD.jsx)(QD, {
          itemName: DD.loadoutHeldPartItem,
          amount: DD.loadoutHeldPartAmount
        }, DD.loadoutHeldPartCurrency)))
      })
    }

    function zE(DD) {
      let {
        controller: ED
      } = DD;
      const aD = (0, ID.i)(SE, ED.getSnapshot()),
        {
          t: cD
        } = (0, uD.H)();
      if (null === aD.loadout) return null;
      const mD = aD.notice;
      return (0, PD.jsx)(NE, {
        view: aD,
        onDismiss: ED.dismiss,
        children: (0, PD.jsxs)(tD, {
          open: aD.open,
          onDismiss: ED.dismiss,
          title: cD(`${ND}:loadoutTitle`),
          className: "ContainmentLoadoutPanel",
          headerExtra: (0, PD.jsx)(iE, {
            loadout: aD.loadout
          }),
          statusRefused: null === mD || void 0 === mD ? void 0 : mD.loadoutNoticeRefused,
          status: (0, PD.jsxs)(PD.Fragment, {
            children: [(0, PD.jsx)("span", {
              className: "LoadoutRadioBadge",
              children: cD(`${ND}:loadoutRadioBadge`)
            }), null !== mD && cD(`${ND}:${mD.loadoutNoticeKey}`, {
              name: mD.loadoutNoticeName,
              tier: (0, dD.F)(mD.loadoutNoticeTier),
              max: String(aD.loadout.loadoutMaxPerks)
            })]
          }),
          children: [(0, PD.jsx)(XE, {
            view: aD,
            controller: ED
          }), (0, PD.jsx)(xE, {
            view: aD,
            controller: ED
          }), (0, PD.jsx)(RE, {
            view: aD,
            controller: ED
          })]
        })
      })
    }

    function fE(DD, ED, aD) {
      const cD = DD.locatorEntries.find((DD => DD.locatorEntryId === aD));
      if (!cD) return null;
      const mD = cD.locatorEntryName;
      if ("locatorDisarm" === ED) return cD.locatorEntryArmed ? {
        board: lE(DD, null),
        notice: hE("locatorNoticeDisarmed", mD)
      } : null;
      if ("locatorArm" === ED) return cD.locatorEntryOwned && !cD.locatorEntryArmed ? {
        board: lE(DD, aD),
        notice: hE("locatorNoticeArmed", mD)
      } : null;
      if (cD.locatorEntryOwned || DD.locatorCoins < cD.locatorEntryPrice) return null;
      const kD = lE({
        ...DD,
        locatorCoins: DD.locatorCoins - cD.locatorEntryPrice
      }, aD);
      return {
        board: {
          ...kD,
          locatorEntries: kD.locatorEntries.map((DD => DD.locatorEntryId === aD ? {
            ...DD,
            locatorEntryOwned: !0
          } : DD))
        },
        notice: hE("locatorNoticeBought", mD)
      }
    }

    function lE(DD, ED) {
      return {
        ...DD,
        locatorEntries: DD.locatorEntries.map((DD => {
          const aD = DD.locatorEntryId === ED;
          return DD.locatorEntryArmed === aD ? DD : {
            ...DD,
            locatorEntryArmed: aD
          }
        }))
      }
    }

    function hE(DD, ED) {
      return {
        locatorNoticeKey: DD,
        locatorNoticeRefused: !1,
        locatorNoticeName: ED
      }
    }
    const YE = "containmentLocatorView";
    class UE extends EE {
      constructor(DD, ED, aD, cD) {
        super(DD, ED, aD, cD, ((DD, ED) => ({
          messageType: "containmentLocatorAction",
          data: {
            locatorAction: DD,
            locatorAnomalyId: ED
          }
        })), fE), this.snapshot = this.buildSnapshot()
      }
      messageOpens(DD) {
        return DD.locatorMessageOpens
      }
      messageNotice(DD) {
        return DD.locatorNotice
      }
      openingSelection(DD) {
        var ED;
        const aD = DD.locatorEntries;
        return (null !== (ED = aD.find((DD => DD.locatorEntryArmed))) && void 0 !== ED ? ED : aD[0]).locatorEntryId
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
    const pE = {
        locatorContained: `${ND}:locatorFlavourContained`,
        locatorEncountered: `${ND}:locatorFlavourEncountered`,
        locatorUnseen: `${ND}:locatorFlavourUnseen`
      },
      gE = {
        codexAnyDifficulty: null,
        codexNormalOnly: `${ND}:locatorAttunedNormal`,
        codexHardOnly: `${ND}:locatorAttunedHard`
      };

    function ZE() {
      return (0, PD.jsx)(PD.Fragment, {
        children: Array.from({
          length: 5
        }, ((DD, ED) => (0, PD.jsx)("span", {
          className: "LocatorFly",
          children: (0, PD.jsx)("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
            alt: "",
            draggable: !1
          })
        }, ED)))
      })
    }

    function OE(DD) {
      let {
        entry: ED
      } = DD;
      const {
        t: aD
      } = (0, uD.H)();
      return ED.locatorEntryArmed ? (0, PD.jsx)("span", {
        className: "BoardBadge Armed",
        children: aD(`${ND}:locatorArmedBadge`)
      }) : ED.locatorEntryOwned ? (0, PD.jsx)("span", {
        className: "BoardBadge",
        children: aD(`${ND}:locatorOwnedBadge`)
      }) : null
    }

    function dE(DD) {
      let {
        entry: ED,
        coins: aD,
        inTile: cD = !1
      } = DD;
      return (0, PD.jsx)(QD, {
        itemName: GD,
        amount: ED.locatorEntryPrice,
        held: aD,
        inTile: cD
      })
    }

    function Da(DD) {
      let {
        view: ED,
        controller: aD,
        entry: cD
      } = DD;
      const {
        t: mD
      } = (0, uD.H)(), kD = cD.locatorEntryId, TD = ED.locators.locatorEntries.find((DD => DD.locatorEntryArmed && DD !== cD));
      return (0, PD.jsxs)("div", {
        className: "BoardActions",
        children: [cD.locatorEntryArmed && (0, PD.jsx)(CD.Y, {
          disabled: ED.pending,
          onClick: () => {
            aD.act("locatorDisarm", kD)
          },
          children: mD(`${ND}:locatorDisarm`)
        }), cD.locatorEntryOwned && !cD.locatorEntryArmed && (0, PD.jsx)(CD.h, {
          disabled: ED.pending,
          onClick: () => {
            aD.act("locatorArm", kD)
          },
          children: mD(`${ND}:locatorArm`)
        }), !cD.locatorEntryOwned && (0, PD.jsxs)("div", {
          className: "LocatorBuy",
          children: [(0, PD.jsx)(dE, {
            entry: cD,
            coins: ED.locators.locatorCoins
          }), (0, PD.jsx)(CD.m, {
            disabled: ED.locators.locatorCoins < cD.locatorEntryPrice || ED.pending,
            onClick: () => {
              aD.act("locatorBuy", kD)
            },
            children: mD(`${ND}:locatorBuy`)
          })]
        }), TD && !cD.locatorEntryArmed && (0, PD.jsx)("span", {
          className: "BoardHint",
          children: mD(`${ND}:locatorReplacesHint`, {
            name: TD.locatorEntryName
          })
        })]
      })
    }

    function Ea(DD) {
      let {
        entry: ED
      } = DD;
      return "locatorUnseen" === ED.locatorEntryStanding ? (0, PD.jsx)(KD, {
        itemName: "Compass"
      }) : (0, PD.jsx)(HD, {
        anomalyId: ED.locatorEntryId,
        caught: "locatorContained" === ED.locatorEntryStanding
      })
    }

    function aa(DD) {
      let {
        view: ED,
        controller: aD,
        entry: cD
      } = DD;
      const {
        t: mD
      } = (0, uD.H)(), kD = gE[cD.locatorEntryDifficulty];
      return (0, PD.jsxs)("section", {
        className: "BoardDetail",
        children: [(0, PD.jsxs)("div", {
          className: sD()("LocatorLabel", {
            Armed: cD.locatorEntryArmed
          }),
          children: [(0, PD.jsx)(JD, {
            icon: (0, PD.jsx)(Ea, {
              entry: cD
            }),
            name: mD(`${ND}:locatorName`, {
              name: cD.locatorEntryName
            }),
            children: (0, PD.jsx)(OE, {
              entry: cD
            })
          }), (0, PD.jsx)("p", {
            className: "BoardDescription",
            children: mD(cD.locatorEntryArmed ? `${ND}:locatorFlavourArmed` : pE[cD.locatorEntryStanding])
          }), null !== kD && (0, PD.jsx)("p", {
            className: "LocatorAttuned",
            children: mD(kD)
          }), (0, PD.jsx)("p", {
            className: "BoardDescription LocatorUsage",
            children: mD(`${ND}:locatorUsage`)
          })]
        }), (0, PD.jsx)(Da, {
          view: ED,
          controller: aD,
          entry: cD
        })]
      })
    }

    function ca(DD) {
      let {
        controller: ED
      } = DD;
      const aD = (0, ID.i)(YE, ED.getSnapshot()),
        {
          t: cD
        } = (0, uD.H)(),
        mD = aD.locators;
      if (null === mD) return null;
      const kD = mD.locatorEntries.find((DD => DD.locatorEntryId === aD.selectedId)),
        TD = aD.notice;
      return (0, PD.jsxs)(tD, {
        open: aD.open,
        onDismiss: ED.dismiss,
        title: cD(`${ND}:locatorTitle`),
        className: "ContainmentLocatorPanel",
        decor: (0, PD.jsx)(ZE, {}),
        headerExtra: (0, PD.jsx)(RD, {
          coins: mD.locatorCoins
        }),
        statusRefused: null === TD || void 0 === TD ? void 0 : TD.locatorNoticeRefused,
        status: (0, PD.jsxs)(PD.Fragment, {
          children: [(0, PD.jsx)("span", {
            className: "LocatorKeeperBadge",
            children: cD(`${ND}:locatorKeeperName`)
          }), null !== TD && cD(`${ND}:${TD.locatorNoticeKey}`, {
            name: TD.locatorNoticeName
          })]
        }),
        children: [(0, PD.jsx)("div", {
          className: "BoardTiles",
          children: mD.locatorEntries.map((DD => (0, PD.jsxs)(BD, {
            icon: (0, PD.jsx)(Ea, {
              entry: DD
            }),
            name: DD.locatorEntryName,
            selected: DD === kD,
            locked: !1,
            className: sD()("LocatorTag", {
              Armed: DD.locatorEntryArmed
            }),
            onSelect: () => {
              ED.select(DD.locatorEntryId)
            },
            children: [(0, PD.jsx)(OE, {
              entry: DD
            }), !DD.locatorEntryOwned && (0, PD.jsx)(dE, {
              entry: DD,
              coins: mD.locatorCoins,
              inTile: !0
            })]
          }, DD.locatorEntryId)))
        }), (0, PD.jsx)(aa, {
          view: aD,
          controller: ED,
          entry: kD
        })]
      })
    }

    function ma(DD) {
      let {
        loadout: ED,
        codex: aD,
        locator: cD
      } = DD;
      return (0, PD.jsxs)(PD.Fragment, {
        children: [(0, PD.jsx)(zE, {
          controller: ED
        }), (0, PD.jsx)(OD, {
          controller: aD
        }), (0, PD.jsx)(ca, {
          controller: cD
        })]
      })
    }
    var ka = aD(46164);
    class Ta {
      constructor(DD) {
        this.sendMessageToServer = DD, this.replyTimer = null, this.listeners = new Set
      }
      isPending() {
        return null !== this.replyTimer
      }
      send(DD, ED) {
        return !this.isPending() && (this.replyTimer = setTimeout((() => {
          this.replyTimer = null, ED(), this.notify()
        }), ka.b), this.sendMessageToServer(DD), this.notify(), !0)
      }
      settle() {
        return null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null, !0)
      }
      subscribe(DD) {
        return this.listeners.add(DD), () => {
          this.listeners.delete(DD)
        }
      }
      dispose() {
        this.settle(), this.listeners.clear()
      }
      notify() {
        for (const DD of this.listeners) DD()
      }
    }
    var va = aD(66583);
    const na = new Map([
      ["npc_general", jE],
      ["npc_tentacle_guy", va]
    ]);

    function sa(DD) {
      const ED = na.get(DD);
      if (void 0 === ED) return null;
      const aD = document.createElement("img");
      return aD.src = ED, aD.alt = "", aD.draggable = !1, aD.style.imageRendering = "pixelated", aD
    }
    const Ia = "ContainmentRunOver",
      ua = function() {
        let DD, ED = !1,
          aD = null,
          nD = null;
        const sD = [],
          ID = DD => {
            for (const ED of sD) ED !== DD && ED.close();
            (0, vD.F)()
          },
          uD = DD => {
            DD && (0, vD.r)()
          },
          yD = new Ta((ED => {
            DD.sendMessageToServer(ED.messageType, ED.data)
          })),
          SD = new CE((DD => {
            TD.l.Ou(SE, DD, !0)
          }), ID, uD, yD),
          CD = new LD((DD => {
            TD.l.Ou(oD, DD, !0)
          }), ID, uD),
          FD = new UE((DD => {
            TD.l.Ou(YE, DD, !0)
          }), ID, uD, yD);
        sD.push(SD, CD, FD);
        return {
          onCreate: ED => {
            DD = ED, aD = (0, vD.S)(null, {
              content: (0, cD.createElement)(ma, {
                loadout: SD,
                codex: CD,
                locator: FD
              }),
              onClose: () => {
                for (const DD of sD) DD.close()
              }
            }), nD = (0, kD.e)(sa)
          },
          onReceivedMessageFromServer: (DD, ED) => {
            "containmentLoadout" === DD ? SD.Wy(ED) : "containmentLoadoutClose" === DD ? SD.isOpen() && (SD.close(), (0, vD.n)()) : "containmentCodex" === DD ? CD.Wy(ED) : "containmentLocator" === DD ? FD.Wy(ED) : "containmentRunOver" === DD && document.body.classList.toggle(Ia, ED)
          },
          My: () => {
            ED || mD.d.get("loadingOverlayVisible") || (ED = !0, DD.sendMessageToServer("containmentEntered", null))
          },
          onClose: () => {
            var DD, ED;
            document.body.classList.remove(Ia), null === (DD = aD) || void 0 === DD || DD(), aD = null, null === (ED = nD) || void 0 === ED || ED(), nD = null;
            for (const aD of sD) aD.dispose();
            yD.dispose()
          }
        }
      }
  },
  39829: (DD, ED, aD) => {
    aD.d(ED, {
      B: () => JD,
      E: () => RD,
      I: () => XD,
      K: () => BD,
      N: () => oD,
      d: () => nD,
      f: () => KD,
      i: () => vD,
      k: () => qD,
      o: () => GD,
      r: () => MD,
      s: () => rD,
      t: () => QD,
      x: () => ND
    });
    var cD = aD(44);
    const mD = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      kD = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      TD = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      vD = kD.filter((DD => "docsButton" !== DD)),
      nD = TD.filter((DD => "aiHelperButton" !== DD)),
      sD = "codeEditorTutorials",
      ID = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      uD = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let yD = null,
      SD = null;
    const CD = new Set,
      FD = new Set;
    let jD = null;
    const VD = new Set,
      eD = new Set;

    function bD() {
      eD.forEach((DD => {
        DD()
      }))
    }

    function WD() {
      if (!yD) {
        const DD = cD.h.getItem(sD);
        yD = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof DD && null !== DD ? DD : {}
        }
      }
      return yD
    }

    function wD(DD) {
      const ED = WD();
      ED[DD] || (yD = {
        ...ED,
        [DD]: !0
      }, cD.h.setItem(sD, yD))
    }

    function MD(DD) {
      return "docsOverview" === DD ? kD : "aiHelperOverview" === DD ? TD : SD ? mD[SD] : []
    }

    function AD(DD) {
      return ("worldCodeButton" !== DD || !WD().worldCodeIntroShown) && !VD.has(DD)
    }

    function PD(DD) {
      var ED;
      return (null === (ED = jD) || void 0 === ED ? void 0 : ED.name) === DD ? jD.stepsDone : CD
    }

    function ND(DD, ED) {
      if (! function(DD) {
          return jD ? jD.name === DD : "welcome" === DD
        }(DD) || !AD(ED) || PD(DD).has(ED)) return !1;
      if (jD) return !0;
      const aD = ID[ED];
      return aD ? !WD()[aD] || FD.has(ED) : !WD()[uD[DD]]
    }

    function GD(DD) {
      var ED;
      return null !== (ED = MD(DD).find((ED => ND(DD, ED)))) && void 0 !== ED ? ED : null
    }

    function tD(DD) {
      var ED;
      wD(uD[DD]), (null === (ED = jD) || void 0 === ED ? void 0 : ED.name) === DD && (jD = null)
    }

    function KD(DD) {
      const ED = (jD ? [jD.name] : ["welcome", "docsOverview"]).find((ED => GD(ED) === DD));
      if (!ED) return;
      PD(ED).add(DD);
      const aD = ID[DD];
      aD && (wD(aD), jD || FD.add(DD)), null === GD(ED) && tD(ED), bD()
    }

    function HD(DD, ED) {
      const aD = MD(DD),
        cD = PD(DD);
      for (let mD = aD.indexOf(ED) - 1; mD >= 0; mD--)
        if (cD.has(aD[mD]) && AD(aD[mD])) return aD[mD];
      return null
    }

    function QD(DD, ED) {
      return null !== HD(DD, ED)
    }

    function rD(DD, ED) {
      const aD = HD(DD, ED);
      aD && (PD(DD).delete(aD), bD())
    }

    function qD(DD) {
      tD(DD), "welcome" === DD && MD("welcome").forEach((DD => {
        const ED = ID[DD];
        ED && wD(ED)
      })), bD()
    }

    function BD(DD) {
      jD = {
        name: DD,
        stepsDone: new Set
      }, bD()
    }

    function JD() {
      (jD || 0 !== CD.size || 0 !== FD.size) && (jD = null, CD.clear(), FD.clear(), bD())
    }

    function RD(DD, ED) {
      const aD = ED ? DD : SD === DD ? null : SD;
      aD !== SD && (SD = aD, bD())
    }

    function XD(DD, ED) {
      VD.has(DD) === ED && (ED ? VD.delete(DD) : VD.add(DD), bD())
    }

    function oD(DD) {
      return eD.add(DD), () => {
        eD.delete(DD)
      }
    }
  },
  66472: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
  },
  66477: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
  },
  66484: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
  },
  66486: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/brood-father.e48391955a574c1155fa.webp"
  },
  66489: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
  },
  66497: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
  },
  66501: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
  },
  66507: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
  },
  66512: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
  },
  66515: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
  },
  66521: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
  },
  66524: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
  },
  66527: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
  },
  66529: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/hollow-choir.05f9c51994aecece852a.webp"
  },
  66534: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/magma-warden-uncaught.5308736fbb8a503cdfc7.webp"
  },
  66539: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/magma-warden.cc4302a49a39ae962a31.webp"
  },
  66546: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/patient-zero-uncaught.1f9ec012a14c4dbdcc8f.webp"
  },
  66553: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/patient-zero.cc76984bb20e9f9ace76.webp"
  },
  66555: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/siege-engine-uncaught.88e0ad7fec37ba2b4a2e.webp"
  },
  66557: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/siege-engine.b2e2382e415f4ae470ac.webp"
  },
  66565: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/warp-stalker-uncaught.c3b1b82ecb18446b71b0.webp"
  },
  66569: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/warp-stalker.851972c629601b668aa7.webp"
  },
  66583: DD => {
    DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);