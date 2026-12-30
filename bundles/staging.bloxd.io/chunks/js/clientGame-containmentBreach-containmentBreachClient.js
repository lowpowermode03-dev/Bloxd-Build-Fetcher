export const id = 17;
export const ids = [17];
export const modules = {
  39838: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => XK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(1368);

    function XK(KK) {
      let {
        owned: wK,
        total: iK
      } = KK;
      return iK <= 1 ? null : (0, AK.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: iK
        }, ((KK, iK) => (0, AK.jsx)("span", {
          className: aK()("TierPip", {
            Filled: iK < wK
          })
        }, iK)))
      })
    }
  },
  39565: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => LK,
      h: () => gK,
      l: () => IK,
      p: () => jK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(59),
      XK = iK(78),
      VK = iK(1865),
      rK = iK(1974),
      QK = iK(1862),
      WK = iK(1591),
      UK = iK(1496),
      vK = iK(39573),
      sK = iK(1368);

    function jK(KK) {
      const [wK, iK] = (0, AK.useState)((() => (0, vK.r)(KK)));
      return (0, AK.useEffect)((() => (iK((0, vK.r)(KK)), (0, vK.Q)((() => {
        iK((0, vK.r)(KK))
      })))), [KK]), wK
    }

    function tK(KK, wK) {
      "function" === typeof KK ? KK(wK) : KK && (KK.current = wK)
    }

    function RK(KK) {
      let {
        tutorial: wK,
        step: iK,
        enabled: pK = !0
      } = KK;
      const aK = jK(wK);
      return pK && aK === iK
    }

    function cK(KK, wK) {
      const iK = (0, vK.v)(KK),
        pK = iK.indexOf(wK);
      return !iK.slice(pK + 1).some((wK => (0, vK.F)(KK, wK)))
    }

    function PK(KK, wK, iK, pK) {
      let {
        tutorial: aK,
        step: AK,
        waitForClick: XK = !1,
        onPrevious: VK
      } = KK;
      const rK = wK && (0, vK.C)(aK, AK),
        QK = wK && !cK(aK, AK),
        UK = XK ? pK : iK;
      let sK = null;
      rK ? sK = () => {
        null === VK || void 0 === VK || VK(), (0, vK.y)(aK, AK)
      } : QK && (sK = () => {
        (0, vK.n)(aK)
      }), (0, WK.m)("popup", null !== UK && void 0 !== UK ? UK : iK, sK, wK && null !== UK, null, rK ? void 0 : "controller:menusSkipTutorial")
    }

    function uK(KK) {
      let {
        tutorial: wK,
        step: iK,
        text: pK,
        waitForClick: aK = !1,
        onPrevious: AK
      } = KK;
      const {
        t: XK
      } = (0, UK.C)(), VK = cK(wK, iK);
      return (0, sK.jsxs)(sK.Fragment, {
        children: [(0, sK.jsx)("div", {
          className: "TutorialStepText",
          children: pK
        }), (0, sK.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, vK.C)(wK, iK) && (0, sK.jsx)(rK.h, {
            className: "TutorialStepButton",
            onClick: () => {
              null === AK || void 0 === AK || AK(), (0, vK.y)(wK, iK)
            },
            children: XK("tutorial:back")
          }), !aK && (0, sK.jsx)(rK.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, vK.h)(iK)
            },
            padDefaultFocus: !0,
            children: XK(VK ? "tutorial:done" : "tutorial:next")
          }), !VK && (0, sK.jsx)(rK.h, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, vK.n)(wK)
            },
            children: XK("tutorial:skip")
          })]
        })]
      })
    }
    const YK = 6;

    function qK(KK) {
      let {
        rect: wK,
        margin: iK
      } = KK;
      const pK = Math.max(0, wK.top - iK),
        aK = wK.bottom + iK,
        AK = Math.max(0, wK.left - iK),
        XK = wK.right + iK;
      return (0, sK.jsxs)(sK.Fragment, {
        children: [(0, sK.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: pK
          }
        }), (0, sK.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: aK,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, sK.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: pK,
            left: 0,
            width: AK,
            height: aK - pK
          }
        }), (0, sK.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: pK,
            left: XK,
            right: 0,
            height: aK - pK
          }
        })]
      })
    }

    function gK(KK) {
      let {
        target: wK,
        placement: iK,
        boxRef: pK,
        className: rK,
        spotlight: WK = !0,
        spotlightMargin: UK = YK,
        children: vK
      } = KK;
      const {
        getArrowProps: jK,
        getTooltipProps: tK,
        setTooltipRef: RK,
        setTriggerRef: cK,
        update: PK
      } = (0, VK.e)({
        placement: iK,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, UK]
      });
      (0, AK.useLayoutEffect)((() => {
        cK(wK)
      }), [wK, cK]);
      const uK = function(KK, wK) {
        const [iK, pK] = (0, AK.useState)(null);
        return (0, AK.useEffect)((() => {
          if (!wK || !KK) return void pK(null);
          let iK = 0,
            aK = null;
          const AK = () => {
            const wK = KK.getBoundingClientRect();
            aK && wK.left === aK.left && wK.top === aK.top && wK.width === aK.width && wK.height === aK.height || (aK = wK, pK(wK)), iK = requestAnimationFrame(AK)
          };
          return AK(), () => {
            cancelAnimationFrame(iK)
          }
        }), [KK, wK]), iK
      }(wK, WK);
      (0, AK.useEffect)((() => {
        null === PK || void 0 === PK || PK()
      }), [uK, PK]), (0, AK.useEffect)((() => {
        if (WK || !wK || !PK) return;
        const KK = new ResizeObserver((() => {
          PK()
        }));
        return KK.observe(wK), wK.parentElement && KK.observe(wK.parentElement), () => {
          KK.disconnect()
        }
      }), [wK, WK, PK]), (0, AK.useEffect)((() => {
        WK && (null === wK || void 0 === wK || wK.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [wK, WK]);
      const gK = (0, AK.useCallback)((KK => {
        RK(KK), pK && (pK.current = KK)
      }), [RK, pK]);
      return (0, XK.createPortal)((0, sK.jsxs)(sK.Fragment, {
        children: [uK && (0, sK.jsx)(qK, {
          rect: uK,
          margin: UK
        }), (0, sK.jsxs)("div", {
          ref: gK,
          ...tK({
            className: aK()("tooltip-container SmallTextLight TutorialStep", rK)
          }),
          children: [vK, (0, sK.jsx)("div", {
            ...jK({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, QK.i)())
    }
    const IK = (0, AK.forwardRef)((function(KK, wK) {
      let {
        placement: iK = "right",
        children: pK,
        ...aK
      } = KK;
      const XK = RK(aK),
        VK = (0, AK.useRef)(null),
        rK = (0, AK.useRef)(null);
      PK(aK, XK, VK, rK);
      const [QK, WK] = (0, AK.useState)(null), UK = pK.ref, vK = (0, AK.useCallback)((KK => {
        rK.current = KK, WK(KK), tK(wK, KK), tK(UK, KK)
      }), [wK, UK]);
      return (0, sK.jsxs)(sK.Fragment, {
        children: [(0, AK.cloneElement)(pK, {
          ref: vK
        }), XK && (0, sK.jsx)(gK, {
          target: QK,
          placement: iK,
          boxRef: VK,
          children: (0, sK.jsx)(uK, {
            ...aK
          })
        })]
      })
    }));

    function LK(KK) {
      const wK = RK(KK),
        iK = (0, AK.useRef)(null);
      return PK(KK, wK, iK, null), wK ? (0, XK.createPortal)((0, sK.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, sK.jsx)("div", {
          ref: iK,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, sK.jsx)(uK, {
            ...KK
          })
        })
      }), (0, QK.i)()) : null
    }
  },
  66408: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => pK
    });
    class pK {
      constructor(KK, wK, iK) {
        this.OU = KK, this.beforeOpen = wK, this.afterClose = iK, this.open = !1, this.Ij = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.Ij && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(KK) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(KK)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.Ij = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.Ij || (this.snapshot = this.buildSnapshot(), this.OU(this.snapshot))
      }
    }
  },
  66276: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      default: () => vi
    });
    var pK = iK(59);
    var aK = iK(26),
      AK = iK(2904),
      XK = iK(29),
      VK = iK(5036),
      rK = iK(1340),
      QK = iK.n(rK),
      WK = iK(1966),
      UK = iK(1496),
      vK = iK(7700),
      sK = iK(1995),
      jK = iK(1974),
      tK = iK(2908),
      RK = iK(1862),
      cK = iK(2713),
      PK = iK(2796),
      uK = iK(137);
    const YK = iK(66279),
      qK = Object.fromEntries(YK.keys().map((KK => [KK.replace(/^\.\/(.*)\.webp$/, "$1"), YK(KK)]))),
      gK = new Set;

    function IK(KK, wK) {
      const iK = wK ? KK : `${KK}-uncaught`,
        pK = (0, uK.b)(qK, iK);
      return void 0 !== pK || gK.has(iK) || (gK.add(iK), console.warn(`Containment Breach has no mugshot ${iK}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), pK
    }
    var LK = iK(1368);
    const HK = "containmentBreach",
      hK = "Gold Coin";

    function NK(KK) {
      let {
        open: wK,
        onDismiss: iK,
        title: pK,
        className: aK,
        decor: AK,
        headerExtra: XK,
        status: VK,
        statusRefused: rK = !1,
        children: WK
      } = KK;
      const UK = `${aK}Title`;
      return (0, LK.jsx)(vK.b, {
        show: wK,
        close: iK,
        togglePointerLock: !1,
        className: "ContainmentBoardOverlay",
        children: (0, LK.jsxs)("section", {
          className: QK()("ContainmentBoardPanel", aK),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": UK,
          children: [AK && (0, LK.jsx)("div", {
            className: "BoardDecor",
            "aria-hidden": "true",
            children: AK
          }), (0, LK.jsxs)("header", {
            className: "BoardHeader",
            children: [(0, LK.jsx)("h2", {
              id: UK,
              className: "VisuallyHidden",
              children: pK
            }), XK, (0, LK.jsx)(jK.j, {
              onClick: iK
            })]
          }), (0, LK.jsx)("div", {
            className: "BoardBody",
            children: WK
          }), void 0 !== VK && (0, LK.jsx)("footer", {
            className: QK()("BoardStatus", {
              Refused: rK
            }),
            children: VK
          })]
        })
      })
    }

    function bK(KK) {
      let {
        itemName: wK
      } = KK;
      return (0, LK.jsx)(tK.e, {
        itemName: wK,
        amount: 0
      })
    }

    function CK(KK) {
      let {
        anomalyId: wK,
        caught: iK
      } = KK;
      const aK = (0, pK.useRef)(null);
      return (0, sK.b)(aK, !iK), (0, LK.jsx)("span", {
        ref: aK,
        className: QK()("BoardMugshot", {
          Uncaught: !iK
        }),
        children: (0, LK.jsx)("img", {
          src: IK(wK, iK),
          alt: "",
          draggable: !1
        })
      })
    }

    function DK(KK) {
      let {
        itemName: wK,
        amount: iK,
        held: pK,
        inTile: aK = !1
      } = KK;
      return (0, LK.jsx)(RK.d, {
        delayShow: 200,
        hoverOnly: aK,
        placement: "top",
        tooltipClassName: "BoardChipTooltipBox",
        tooltipInner: (0, LK.jsx)(MK, {
          itemName: wK,
          amount: iK,
          held: pK
        }),
        children: (0, LK.jsxs)("span", {
          className: QK()("BoardChip", {
            Short: void 0 !== pK && pK < iK
          }),
          children: [(0, LK.jsx)("span", {
            className: "BoardChipIcon",
            children: (0, LK.jsx)(bK, {
              itemName: wK
            })
          }), iK.toLocaleString()]
        })
      })
    }
    const JK = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;

    function MK(KK) {
      var wK;
      let {
        itemName: iK,
        amount: pK,
        held: aK
      } = KK;
      const {
        t: AK
      } = (0, UK.C)(), XK = (0, PK.h)("itemInfo", (KK => KK[iK])), {
        lore: VK,
        droppedBy: rK
      } = function(KK) {
        if ("string" !== typeof KK) return {
          lore: KK,
          droppedBy: null
        };
        const wK = JK.exec(KK);
        return null === wK ? {
          lore: KK,
          droppedBy: null
        } : {
          lore: "" === wK[1] ? void 0 : wK[1],
          droppedBy: wK[2]
        }
      }(null === XK || void 0 === XK ? void 0 : XK.description);
      return (0, LK.jsxs)("div", {
        className: "BoardChipTooltip",
        children: [(0, LK.jsxs)("div", {
          className: "BoardChipTooltipHeader",
          children: [(0, LK.jsx)("span", {
            className: "BoardChipTooltipIcon",
            children: (0, LK.jsx)(bK, {
              itemName: iK
            })
          }), (0, LK.jsx)(cK.b, {
            text: null !== (wK = null === XK || void 0 === XK ? void 0 : XK.displayName) && void 0 !== wK ? wK : iK,
            className: "BoardChipTooltipName"
          })]
        }), (void 0 !== VK || null !== rK) && (0, LK.jsxs)("div", {
          className: "BoardChipTooltipBody",
          children: [void 0 !== VK && (0, LK.jsx)(cK.b, {
            text: VK,
            className: "BoardChipTooltipDescription"
          }), null !== rK && (0, LK.jsxs)("span", {
            className: "BoardChipTooltipSource",
            children: [(0, LK.jsx)("span", {
              className: "BoardChipTooltipLabel",
              children: AK(`${HK}:chipDroppedBy`)
            }), rK]
          })]
        }), void 0 !== aK && (0, LK.jsxs)("div", {
          className: QK()("BoardChipTooltipHeld", {
            Short: aK < pK
          }),
          children: [(0, LK.jsx)("span", {
            className: "BoardChipTooltipLabel",
            children: AK(`${HK}:chipYouHave`)
          }), (0, LK.jsxs)("span", {
            className: "BoardChipTooltipCount",
            children: [(0, LK.jsx)("span", {
              className: "BoardChipTooltipHeldAmount",
              children: aK.toLocaleString()
            }), ` / ${pK.toLocaleString()}`]
          }), (0, LK.jsx)("span", {
            className: "BoardChipTooltipMeter",
            children: (0, LK.jsx)("span", {
              style: {
                width: (pK > 0 ? 100 * Math.min(1, aK / pK) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function OK(KK) {
      let {
        icon: wK,
        name: iK,
        selected: pK,
        locked: aK,
        className: AK,
        buttonRef: XK,
        onSelect: VK,
        children: rK
      } = KK;
      return (0, LK.jsxs)("button", {
        ref: XK,
        type: "button",
        className: QK()("BoardTile", AK, {
          Selected: pK,
          Locked: aK
        }),
        onClick: VK,
        children: [(0, LK.jsx)("span", {
          className: "BoardTileIcon",
          children: wK
        }), (0, LK.jsx)("span", {
          className: "BoardTileName",
          children: iK
        }), rK]
      })
    }

    function dK(KK) {
      let {
        icon: wK,
        name: iK,
        children: pK
      } = KK;
      return (0, LK.jsxs)("header", {
        className: "BoardDetailHeader",
        children: [(0, LK.jsx)("span", {
          className: "BoardDetailIcon",
          children: wK
        }), (0, LK.jsxs)("div", {
          className: "BoardDetailHeading",
          children: [(0, LK.jsx)("h3", {
            children: iK
          }), (0, LK.jsx)("span", {
            className: "BoardDetailStatus",
            children: pK
          })]
        })]
      })
    }

    function fK(KK) {
      let {
        coins: wK,
        children: iK
      } = KK;
      return (0, LK.jsxs)("div", {
        className: "BoardWallet",
        children: [(0, LK.jsx)(DK, {
          itemName: hK,
          amount: wK
        }), iK]
      })
    }
    var eK = iK(66408);
    const oK = "containmentCodexView";
    class FK extends eK.d {
      constructor() {
        super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = KK => {
          this.selectedId = KK, this.emit()
        }
      }
      BU(KK) {
        this.entries = KK.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
      }
      buildSnapshot() {
        return {
          open: this.open,
          entries: this.entries,
          selectedId: this.selectedId
        }
      }
    }
    const ZK = {
        codexAnyDifficulty: `${HK}:codexNeedsAny`,
        codexNormalOnly: `${HK}:codexNeedsNormal`,
        codexHardOnly: `${HK}:codexNeedsHard`
      },
      xK = {
        codexContained: "Contained",
        codexEncountered: "Sighted",
        codexUnidentified: "Unknown"
      },
      yK = {
        codexContained: `${HK}:codexContainedBadge`,
        codexEncountered: `${HK}:codexEncounteredBadge`,
        codexUnidentified: `${HK}:codexUnidentifiedBadge`
      },
      zK = ["94%", "81%", "88%", "46%", "72%"];

    function SK(KK) {
      let {
        entry: wK
      } = KK;
      const {
        t: iK
      } = (0, UK.C)();
      return (0, LK.jsx)("span", {
        className: QK()("BoardBadge", xK[wK.codexEntryState]),
        children: iK(yK[wK.codexEntryState])
      })
    }

    function mK(KK) {
      const {
        t: wK
      } = (0, UK.C)();
      return "codexUnidentified" === KK.codexEntryState ? wK(`${HK}:codexUnidentifiedName`) : KK.codexEntryName
    }

    function TK(KK) {
      let {
        entry: wK
      } = KK;
      return "codexUnidentified" === wK.codexEntryState ? (0, LK.jsx)(bK, {
        itemName: "Book"
      }) : (0, LK.jsxs)("span", {
        className: "CodexPhoto",
        children: [(0, LK.jsx)(CK, {
          anomalyId: wK.codexEntryId,
          caught: "codexContained" === wK.codexEntryState
        }), (0, LK.jsx)("img", {
          className: "CodexPaperclip",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        })]
      })
    }

    function GK(KK) {
      let {
        entry: wK,
        selected: iK,
        onSelect: pK
      } = KK;
      const aK = "codexUnidentified" === wK.codexEntryState;
      return (0, LK.jsxs)(OK, {
        icon: (0, LK.jsx)(TK, {
          entry: wK
        }),
        name: mK(wK),
        selected: iK,
        locked: aK,
        className: QK()("CodexFolder", xK[wK.codexEntryState]),
        onSelect: () => {
          pK(wK.codexEntryId)
        },
        children: [!aK && (0, LK.jsx)(SK, {
          entry: wK
        }), aK && (0, LK.jsx)("img", {
          className: "CodexSeal",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        })]
      })
    }

    function EK(KK) {
      let {
        count: wK
      } = KK;
      const iK = [];
      for (let pK = Math.min(wK, 25); pK > 0; pK -= 5) iK.push(Math.min(pK, 5));
      return (0, LK.jsx)("span", {
        className: "CodexTallyMarks",
        "aria-hidden": "true",
        children: iK.map(((KK, wK) => (0, LK.jsx)("span", {
          className: QK()("CodexTallyGroup", {
            Gate: 5 === KK
          }),
          children: Array.from({
            length: Math.min(KK, 4)
          }, ((KK, wK) => (0, LK.jsx)("span", {
            className: "CodexTallyMark"
          }, wK)))
        }, wK)))
      })
    }

    function kK(KK) {
      let {
        contained: wK,
        total: iK
      } = KK;
      const {
        t: pK
      } = (0, UK.C)();
      return (0, LK.jsxs)("div", {
        className: "CodexProgress",
        children: [pK(`${HK}:codexProgress`, {
          contained: String(wK),
          total: String(iK)
        }), (0, LK.jsx)("span", {
          className: "CodexProgressMeter",
          children: (0, LK.jsx)("span", {
            style: {
              width: wK / iK * 100 + "%"
            }
          })
        })]
      })
    }

    function lK(KK) {
      let {
        entry: wK,
        fileNumber: iK
      } = KK;
      const {
        t: pK
      } = (0, UK.C)(), aK = "codexContained" === wK.codexEntryState;
      return (0, LK.jsx)("section", {
        className: "BoardDetail",
        children: (0, LK.jsxs)("article", {
          className: QK()("CodexDossier", xK[wK.codexEntryState]),
          children: [(0, LK.jsx)("span", {
            className: "CodexFileNumber",
            children: pK(`${HK}:codexFileNumber`, {
              number: String(iK).padStart(3, "0")
            })
          }), (0, LK.jsx)(dK, {
            icon: (0, LK.jsx)(TK, {
              entry: wK
            }),
            name: mK(wK),
            children: (0, LK.jsx)(SK, {
              entry: wK
            })
          }), aK && (0, LK.jsxs)(LK.Fragment, {
            children: [(0, LK.jsx)("p", {
              className: "BoardDescription",
              children: wK.codexEntryLore
            }), (0, LK.jsxs)("p", {
              className: "CodexTally",
              children: [pK(`${HK}:codexContainments`, {
                count: String(wK.codexEntryContainedCount)
              }), (0, LK.jsx)(EK, {
                count: wK.codexEntryContainedCount
              })]
            }), (0, LK.jsx)("span", {
              className: "CodexClosedStamp",
              "aria-hidden": "true",
              children: pK(`${HK}:codexContainedBadge`)
            })]
          }), !aK && (0, LK.jsxs)(LK.Fragment, {
            children: [(0, LK.jsxs)("div", {
              className: "CodexRedaction",
              children: [zK.map((KK => (0, LK.jsx)("span", {
                className: "CodexRedactedLine",
                style: {
                  width: KK
                }
              }, KK))), (0, LK.jsx)("p", {
                className: "CodexRedacted",
                children: pK(`${HK}:codexRedacted`)
              })]
            }), "" !== wK.codexEntryHint && (0, LK.jsxs)("aside", {
              className: "CodexNote",
              children: [(0, LK.jsx)("h4", {
                children: pK(`${HK}:codexHintLabel`)
              }), (0, LK.jsx)("p", {
                children: wK.codexEntryHint
              })]
            }), (0, LK.jsx)("p", {
              className: "CodexClearance",
              children: pK(ZK[wK.codexEntryDifficulty])
            })]
          })]
        })
      })
    }

    function nK(KK) {
      let {
        controller: wK
      } = KK;
      const iK = (0, WK.i)(oK, wK.getSnapshot()),
        {
          t: pK
        } = (0, UK.C)();
      if (0 === iK.entries.length) return null;
      const aK = iK.entries.find((KK => KK.codexEntryId === iK.selectedId)),
        AK = iK.entries.filter((KK => "codexContained" === KK.codexEntryState)).length,
        XK = iK.entries.map((KK => KK.codexEntryId)).sort().indexOf(aK.codexEntryId) + 1;
      return (0, LK.jsxs)(NK, {
        open: iK.open,
        onDismiss: wK.dismiss,
        title: pK(`${HK}:codexTitle`),
        className: "ContainmentCodexPanel",
        headerExtra: (0, LK.jsx)(kK, {
          contained: AK,
          total: iK.entries.length
        }),
        children: [(0, LK.jsx)("div", {
          className: "BoardTiles",
          children: iK.entries.map((KK => (0, LK.jsx)(GK, {
            entry: KK,
            selected: KK === aK,
            onSelect: wK.select
          }, KK.codexEntryId)))
        }), (0, LK.jsx)(lK, {
          entry: aK,
          fileNumber: XK
        })]
      })
    }
    var BK = iK(146),
      Kw = iK(39838);
    class ww extends eK.d {
      constructor(KK, wK, iK, pK, aK, AK) {
        super(KK, wK, iK), this.requests = pK, this.toRequest = aK, this.predict = AK, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = KK => {
          this.selectedId = KK, this.emit()
        }, this.act = (KK, wK) => {
          if (!this.open || null === this.board || !this.requests.send(this.toRequest(KK, wK), this.rollBack)) return;
          const iK = this.predict(this.board, KK, wK);
          null !== iK && (this.board = iK.board, this.notice = iK.notice, this.emit())
        }, this.rollBack = () => {
          this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
        }, this.unsubscribeRequests = pK.subscribe((() => {
          this.emit()
        }))
      }
      BU(KK) {
        const wK = this.messageOpens(KK);
        if (wK && this.open) return this.board === this.confirmed && (this.board = KK), this.confirmed = KK, void this.emit();
        this.board = KK, this.confirmed = KK;
        const iK = this.requests.settle();
        if (wK) return this.notice = null, this.selectedId = this.openingSelection(KK), void this.show();
        const pK = this.messageNotice(KK);
        (null !== pK || iK) && (this.notice = pK), this.emit()
      }
      dispose() {
        this.unsubscribeRequests(), super.dispose()
      }
      onClosed() {
        this.notice = null
      }
    }

    function iw(KK, wK) {
      return KK.loadoutCoins >= wK.loadoutCostCoins && wK.loadoutCostParts.every((wK => function(KK, wK) {
        return pw(KK, wK).loadoutHeldPartAmount
      }(KK, wK.loadoutPartCurrency) >= wK.loadoutPartAmount))
    }

    function pw(KK, wK) {
      return KK.loadoutHeldParts.find((KK => KK.loadoutHeldPartCurrency === wK))
    }

    function aw(KK, wK) {
      return KK.loadoutSlots.find((KK => KK.loadoutSlotKind === wK))
    }

    function Aw(KK) {
      return KK.loadoutPerks.filter((KK => KK.loadoutPerkEquipped)).length >= KK.loadoutMaxPerks
    }

    function Xw(KK, wK, iK) {
      for (const aK of KK.loadoutSlots) {
        const pK = aK.loadoutSlotOptions.find((KK => KK.loadoutOptionId === iK));
        if (pK) return "loadoutArmour" === aK.loadoutSlotKind ? rw(KK, aK, pK, wK) : Vw(KK, aK, pK, wK)
      }
      const pK = KK.loadoutPerks.find((KK => KK.loadoutPerkId === iK));
      return pK ? function(KK, wK, iK) {
        const pK = wK.loadoutPerkOwned,
          aK = wK.loadoutPerkEquipped,
          AK = wK.loadoutPerkName,
          XK = Aw(KK);
        if ("loadoutUnlock" === iK) {
          if (pK || !iw(KK, wK.loadoutPerkCost)) return null;
          const iK = {
            ...wK,
            loadoutPerkOwned: !0,
            loadoutPerkEquipped: !XK
          };
          return {
            board: Ww(Uw(KK, wK.loadoutPerkCost), iK),
            notice: vw(XK ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", AK)
          }
        }
        if ("loadoutUpgrade" === iK || !pK || "loadoutEquip" === iK === aK || !aK && XK) return null;
        return {
          board: Ww(KK, {
            ...wK,
            loadoutPerkEquipped: !aK
          }),
          notice: vw(aK ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", AK)
        }
      }(KK, pK, wK) : null
    }

    function Vw(KK, wK, iK, pK) {
      const aK = iK.loadoutOptionOwnedTier,
        AK = iK.loadoutOptionName;
      if ("loadoutEquip" === pK) return 0 === aK ? null : {
        board: Qw(KK, wK, iK.loadoutOptionId, null),
        notice: vw("loadoutNoticeEquipped", AK)
      };
      const XK = "loadoutUnlock" === pK;
      if (XK && 0 !== aK || "loadoutUpgrade" === pK && (0 === aK || aK >= iK.loadoutOptionTiers.length) || "loadoutUnequip" === pK) return null;
      const VK = iK.loadoutOptionTiers[aK].loadoutTierCost;
      if (!iw(KK, VK)) return null;
      const rK = {
          ...iK,
          loadoutOptionOwnedTier: aK + 1
        },
        QK = XK ? iK.loadoutOptionId : wK.loadoutSlotEquippedId;
      return {
        board: Qw(Uw(KK, VK), wK, QK, rK),
        notice: XK ? vw("loadoutNoticeUnlocked", AK) : vw("loadoutNoticeUpgraded", AK, aK + 1)
      }
    }

    function rw(KK, wK, iK, pK) {
      const aK = iK.loadoutOptionOwnedTier > 0,
        AK = iK.loadoutOptionName;
      if ("loadoutEquip" === pK && aK) return {
        board: Qw(KK, wK, iK.loadoutOptionId, null),
        notice: vw("loadoutNoticeEquipped", AK)
      };
      const XK = iK.loadoutOptionTiers[0].loadoutTierCost;
      return "loadoutUnlock" !== pK || aK || !iw(KK, XK) ? null : {
        board: Qw(Uw(KK, XK), wK, iK.loadoutOptionId, {
          ...iK,
          loadoutOptionOwnedTier: 1
        }),
        notice: vw("loadoutNoticeUnlocked", AK)
      }
    }

    function Qw(KK, wK, iK, pK) {
      const aK = {
        ...wK,
        loadoutSlotEquippedId: iK,
        loadoutSlotOptions: wK.loadoutSlotOptions.map((KK => null !== pK && KK.loadoutOptionId === pK.loadoutOptionId ? pK : KK))
      };
      return {
        ...KK,
        loadoutSlots: KK.loadoutSlots.map((KK => KK === wK ? aK : KK))
      }
    }

    function Ww(KK, wK) {
      return {
        ...KK,
        loadoutPerks: KK.loadoutPerks.map((KK => KK.loadoutPerkId === wK.loadoutPerkId ? wK : KK))
      }
    }

    function Uw(KK, wK) {
      return {
        ...KK,
        loadoutCoins: KK.loadoutCoins - wK.loadoutCostCoins,
        loadoutHeldParts: KK.loadoutHeldParts.map((KK => {
          const iK = wK.loadoutCostParts.find((wK => wK.loadoutPartCurrency === KK.loadoutHeldPartCurrency));
          return iK ? {
            ...KK,
            loadoutHeldPartAmount: KK.loadoutHeldPartAmount - iK.loadoutPartAmount
          } : KK
        }))
      }
    }

    function vw(KK, wK) {
      return {
        loadoutNoticeKey: KK,
        loadoutNoticeRefused: !1,
        loadoutNoticeName: wK,
        loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
      }
    }
    const sw = "containmentLoadoutView";
    class jw extends ww {
      constructor(KK, wK, iK, pK) {
        super(KK, wK, iK, pK, ((KK, wK) => ({
          messageType: "containmentLoadoutAction",
          data: {
            loadoutAction: KK,
            loadoutOptionId: wK
          }
        })), Xw), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = KK => {
          this.slot = KK, this.selectedId = tw(this.board, KK), this.emit()
        }
      }
      messageOpens(KK) {
        return KK.loadoutMessageOpens
      }
      messageNotice(KK) {
        return KK.loadoutNotice
      }
      openingSelection(KK) {
        return tw(KK, this.slot)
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

    function tw(KK, wK) {
      if ("loadoutPerks" === wK) {
        var iK;
        const wK = KK.loadoutPerks;
        return (null !== (iK = wK.find((KK => KK.loadoutPerkEquipped))) && void 0 !== iK ? iK : wK[0]).loadoutPerkId
      }
      return aw(KK, wK).loadoutSlotEquippedId
    }
    const Rw = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
    var Pw = iK(39565),
      uw = iK(1591);
    const Yw = {
        loadoutPrimary: `${HK}:loadoutSlotPrimary`,
        loadoutSecondary: `${HK}:loadoutSlotSecondary`,
        loadoutOffensive: `${HK}:loadoutSlotOffensive`,
        loadoutSelfHelp: `${HK}:loadoutSlotSelfHelp`,
        loadoutArmour: `${HK}:loadoutSlotArmour`,
        loadoutPerks: `${HK}:loadoutSlotPerks`
      },
      qw = {
        section: "right",
        Lj: "bottom",
        act: "top"
      },
      gw = (0, pK.createContext)({
        step: null,
        targetRef: () => {}
      });

    function Iw() {
      const {
        step: KK,
        targetRef: wK
      } = (0, pK.useContext)(gw);
      return (iK, pK) => (null === KK || void 0 === KK ? void 0 : KK.kind) === iK && KK.id === pK ? wK : void 0
    }

    function Lw(KK, wK) {
      const iK = wK.loadoutTargetId;
      if ("loadoutPerks" === wK.loadoutTargetSection) {
        const wK = KK.loadoutPerks.find((KK => KK.loadoutPerkId === iK));
        return {
          name: wK.loadoutPerkName,
          owned: wK.loadoutPerkOwned,
          equipped: wK.loadoutPerkEquipped
        }
      }
      const pK = aw(KK, wK.loadoutTargetSection),
        aK = pK.loadoutSlotOptions.find((KK => KK.loadoutOptionId === iK));
      return {
        name: aK.loadoutOptionName,
        owned: aK.loadoutOptionOwnedTier > 0,
        equipped: pK.loadoutSlotEquippedId === iK
      }
    }

    function Hw(KK, wK, iK, pK) {
      const [aK, AK] = KK(`${HK}:${wK}`, {
        [iK]: "\x01"
      }).split("\x01");
      return (0, LK.jsxs)(LK.Fragment, {
        children: [aK, (0, LK.jsx)("span", {
          className: "LoadoutWalkthroughName",
          children: pK
        }), AK]
      })
    }

    function hw(KK) {
      let {
        view: wK,
        onDismiss: iK,
        children: aK
      } = KK;
      const {
        t: AK
      } = (0, UK.C)(), XK = wK.loadout, VK = wK.open ? XK.loadoutWalkthrough.map((KK => ({
        target: KK,
        info: Lw(XK, KK)
      }))).find((KK => {
        let {
          info: wK
        } = KK;
        return !wK.equipped
      })) : void 0;
      let rK = null,
        QK = null;
      if (void 0 !== VK) {
        const {
          target: KK,
          info: iK
        } = VK;
        wK.slot !== KK.loadoutTargetSection ? (rK = {
          kind: "section",
          id: KK.loadoutTargetSection
        }, QK = Hw(AK, "loadoutWalkthroughSection", "section", AK(Yw[KK.loadoutTargetSection]))) : wK.selectedId !== KK.loadoutTargetId ? (rK = {
          kind: "Lj",
          id: KK.loadoutTargetId
        }, QK = Hw(AK, "loadoutWalkthroughPick", "name", iK.name)) : (rK = {
          kind: "act",
          id: KK.loadoutTargetId
        }, QK = Hw(AK, iK.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", iK.name))
      }
      const WK = null === rK ? null : function(KK) {
          return `${KK.kind}:${KK.id}`
        }(rK),
        [vK, sK] = (0, pK.useState)(null),
        jK = (0, pK.useCallback)((KK => {
          sK((wK => null !== KK ? {
            key: WK,
            node: KK
          } : (null === wK || void 0 === wK ? void 0 : wK.key) === WK ? null : wK))
        }), [WK]),
        tK = null !== WK && (null === vK || void 0 === vK ? void 0 : vK.key) === WK ? vK.node : null;
      return (0, LK.jsxs)(gw.Provider, {
        value: {
          step: rK,
          targetRef: jK
        },
        children: [aK, null !== rK && null !== tK && (0, LK.jsx)(Nw, {
          target: tK,
          placement: qw[rK.kind],
          onDismiss: iK,
          children: QK
        }, WK)]
      })
    }

    function Nw(KK) {
      let {
        target: wK,
        placement: iK,
        onDismiss: aK,
        children: AK
      } = KK;
      const {
        t: XK
      } = (0, UK.C)(), VK = (0, pK.useRef)(wK);
      return VK.current = wK, (0, uw.m)("popup", VK, aK), (0, LK.jsxs)(Pw.h, {
        target: wK,
        placement: iK,
        className: "LoadoutWalkthroughStep",
        spotlightMargin: 10,
        children: [(0, LK.jsxs)("div", {
          className: "LoadoutWalkthroughHeader",
          children: [(0, LK.jsx)("img", {
            className: "LoadoutWalkthroughPortrait",
            src: Rw,
            alt: "",
            draggable: !1
          }), (0, LK.jsx)("span", {
            className: "LoadoutWalkthroughSpeaker",
            children: XK(`${HK}:operatorName`)
          }), (0, LK.jsx)(jK.j, {
            onClick: aK,
            ariaLabel: XK(`${HK}:loadoutWalkthroughClose`),
            padIgnore: !0
          })]
        }), (0, LK.jsx)("p", {
          className: "LoadoutWalkthroughText",
          children: AK
        })]
      })
    }
    const bw = new Set(["loadoutStatReload", "loadoutStatResupply"]);

    function Cw(KK) {
      let {
        cost: wK,
        loadout: iK
      } = KK;
      const {
        t: pK
      } = (0, UK.C)();
      return wK.loadoutCostCoins <= 0 && 0 === wK.loadoutCostParts.length ? (0, LK.jsx)("span", {
        className: "LoadoutCost",
        children: pK(`${HK}:loadoutFree`)
      }) : (0, LK.jsxs)("span", {
        className: "LoadoutCost",
        children: [wK.loadoutCostCoins > 0 && (0, LK.jsx)(DK, {
          itemName: hK,
          amount: wK.loadoutCostCoins,
          held: iK.loadoutCoins
        }), wK.loadoutCostParts.map((KK => {
          const wK = pw(iK, KK.loadoutPartCurrency);
          return (0, LK.jsx)(DK, {
            itemName: wK.loadoutHeldPartItem,
            amount: KK.loadoutPartAmount,
            held: wK.loadoutHeldPartAmount
          }, KK.loadoutPartCurrency)
        }))]
      })
    }
    const Dw = {
      loadoutStatFireRate: `${HK}:loadoutUnitPerMinute`,
      loadoutStatReload: `${HK}:loadoutUnitSeconds`,
      loadoutStatResupply: `${HK}:loadoutUnitSeconds`
    };

    function Jw(KK) {
      return "loadoutStatPotency" === KK.loadoutStatKind ? (0, BK.A)(KK.loadoutStatValue) : String(KK.loadoutStatValue)
    }

    function Mw(KK) {
      var wK;
      let {
        option: iK
      } = KK;
      const {
        t: pK
      } = (0, UK.C)(), aK = iK.loadoutOptionTiers, AK = null === (wK = aK[0]) || void 0 === wK ? void 0 : wK.loadoutTierStats.map((KK => KK.loadoutStatKind));
      if (!AK || 0 === AK.length) return null;
      const XK = iK.loadoutOptionOwnedTier,
        VK = (KK, wK) => {
          var iK;
          return null === (iK = aK[KK]) || void 0 === iK ? void 0 : iK.loadoutTierStats.find((KK => KK.loadoutStatKind === wK))
        };
      return (0, LK.jsxs)("table", {
        className: "LoadoutTierTable",
        children: [(0, LK.jsx)("thead", {
          children: (0, LK.jsxs)("tr", {
            children: [(0, LK.jsx)("th", {}), aK.map(((KK, wK) => (0, LK.jsx)("th", {
              className: QK()({
                Current: wK + 1 === XK,
                Next: wK === XK
              }),
              children: pK(`${HK}:loadoutTier`, {
                tier: (0, BK.A)(wK + 1)
              })
            }, wK)))]
          })
        }), (0, LK.jsx)("tbody", {
          children: AK.map((KK => {
            const wK = Dw[KK];
            return (0, LK.jsxs)("tr", {
              children: [(0, LK.jsxs)("th", {
                scope: "row",
                children: [pK(`${HK}:${KK}`), wK && (0, LK.jsx)("span", {
                  className: "LoadoutStatUnit",
                  children: pK(wK)
                })]
              }), aK.map(((wK, iK) => {
                const pK = VK(iK, KK),
                  aK = iK > 0 ? VK(iK - 1, KK) : void 0,
                  AK = pK && aK ? pK.loadoutStatValue - aK.loadoutStatValue : 0,
                  rK = bw.has(KK) ? AK < 0 : AK > 0,
                  WK = iK === XK;
                return (0, LK.jsxs)("td", {
                  className: QK()({
                    Current: iK + 1 === XK,
                    Next: WK,
                    Gain: rK,
                    Owned: iK < XK
                  }),
                  children: [WK && rK && (0, LK.jsx)("span", {
                    className: "LoadoutGainArrow",
                    "aria-hidden": "true",
                    children: AK < 0 ? "\u25bc" : "\u25b2"
                  }), pK ? Jw(pK) : "-"]
                }, iK)
              }))]
            }, KK)
          }))
        })]
      })
    }

    function Ow(KK) {
      let {
        view: wK,
        controller: iK,
        slot: pK,
        option: aK
      } = KK;
      const {
        t: AK
      } = (0, UK.C)(), XK = wK.loadout, VK = aK.loadoutOptionOwnedTier, rK = aK.loadoutOptionTiers.length, QK = pK.loadoutSlotEquippedId === aK.loadoutOptionId, WK = VK < rK ? aK.loadoutOptionTiers[VK].loadoutTierCost : null, vK = null !== WK && iw(XK, WK), sK = aK.loadoutOptionId, tK = Iw();
      return (0, LK.jsxs)(LK.Fragment, {
        children: [(0, LK.jsx)(fw, {
          icon: aK.loadoutOptionIcon,
          name: aK.loadoutOptionName,
          status: 0 === VK ? AK(`${HK}:loadoutLocked`) : rK > 1 ? AK(`${HK}:loadoutTier`, {
            tier: (0, BK.A)(VK)
          }) : null,
          locked: 0 === VK,
          equipped: QK
        }), (0, LK.jsx)("p", {
          className: "BoardDescription",
          children: aK.loadoutOptionDescription
        }), (0, LK.jsx)(Mw, {
          option: aK
        }), (0, LK.jsxs)("div", {
          ref: tK("act", sK),
          className: "BoardActions",
          children: [null !== WK && (0, LK.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, LK.jsx)(Cw, {
              cost: WK,
              loadout: XK
            }), (0, LK.jsx)(jK.k, {
              disabled: !vK || wK.pending,
              onClick: () => {
                iK.act(0 === VK ? "loadoutUnlock" : "loadoutUpgrade", sK)
              },
              children: 0 === VK ? AK(`${HK}:loadoutUnlock`) : AK(`${HK}:loadoutUpgrade`, {
                tier: (0, BK.A)(VK + 1)
              })
            })]
          }), null === WK && rK > 1 && (0, LK.jsx)("span", {
            className: "BoardHint",
            children: AK(`${HK}:loadoutMaxed`)
          }), VK > 0 && !QK && (0, LK.jsx)(jK.f, {
            disabled: wK.pending,
            onClick: () => {
              iK.act("loadoutEquip", sK)
            },
            children: AK(`${HK}:loadoutEquip`)
          })]
        })]
      })
    }

    function dw(KK) {
      let {
        view: wK,
        controller: iK,
        perk: pK
      } = KK;
      const {
        t: aK
      } = (0, UK.C)(), AK = wK.loadout, XK = Aw(AK), VK = pK.loadoutPerkId, rK = Iw();
      return (0, LK.jsxs)(LK.Fragment, {
        children: [(0, LK.jsx)(fw, {
          icon: pK.loadoutPerkIcon,
          name: pK.loadoutPerkName,
          status: pK.loadoutPerkOwned ? null : aK(`${HK}:loadoutLocked`),
          locked: !pK.loadoutPerkOwned,
          equipped: pK.loadoutPerkEquipped
        }), (0, LK.jsx)("p", {
          className: "BoardDescription",
          children: pK.loadoutPerkDescription
        }), (0, LK.jsxs)("div", {
          ref: rK("act", VK),
          className: "BoardActions",
          children: [!pK.loadoutPerkOwned && (0, LK.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, LK.jsx)(Cw, {
              cost: pK.loadoutPerkCost,
              loadout: AK
            }), (0, LK.jsx)(jK.k, {
              disabled: !iw(AK, pK.loadoutPerkCost) || wK.pending,
              onClick: () => {
                iK.act("loadoutUnlock", VK)
              },
              children: aK(`${HK}:loadoutUnlock`)
            })]
          }), pK.loadoutPerkOwned && !pK.loadoutPerkEquipped && (0, LK.jsx)(jK.f, {
            disabled: XK || wK.pending,
            onClick: () => {
              iK.act("loadoutEquip", VK)
            },
            children: aK(`${HK}:loadoutEquip`)
          }), pK.loadoutPerkOwned && !pK.loadoutPerkEquipped && XK && (0, LK.jsx)("span", {
            className: "BoardHint",
            children: aK(`${HK}:loadoutSocketsFullHint`)
          }), pK.loadoutPerkEquipped && (0, LK.jsx)(jK._, {
            disabled: wK.pending,
            onClick: () => {
              iK.act("loadoutUnequip", VK)
            },
            children: aK(`${HK}:loadoutUnequip`)
          })]
        })]
      })
    }

    function fw(KK) {
      let {
        icon: wK,
        name: iK,
        status: pK,
        locked: aK,
        equipped: AK
      } = KK;
      const {
        t: XK
      } = (0, UK.C)();
      return (0, LK.jsxs)(dK, {
        icon: (0, LK.jsx)(bK, {
          itemName: wK
        }),
        name: iK,
        children: [null !== pK && (0, LK.jsx)("span", {
          className: QK()("LoadoutStatusText", {
            Locked: aK
          }),
          children: pK
        }), AK && (0, LK.jsx)("span", {
          className: "BoardBadge",
          children: XK(`${HK}:loadoutEquippedBadge`)
        })]
      })
    }

    function ew(KK) {
      let {
        view: wK,
        controller: iK
      } = KK;
      const pK = wK.loadout;
      if ("loadoutPerks" === wK.slot) {
        const KK = pK.loadoutPerks.find((KK => KK.loadoutPerkId === wK.selectedId));
        return (0, LK.jsx)("section", {
          className: "BoardDetail",
          children: KK && (0, LK.jsx)(dw, {
            view: wK,
            controller: iK,
            perk: KK
          })
        })
      }
      const aK = aw(pK, wK.slot),
        AK = aK.loadoutSlotOptions.find((KK => KK.loadoutOptionId === wK.selectedId));
      return (0, LK.jsx)("section", {
        className: "BoardDetail",
        children: AK && (0, LK.jsx)(Ow, {
          view: wK,
          controller: iK,
          slot: aK,
          option: AK
        })
      })
    }

    function ow(KK) {
      let {
        view: wK,
        controller: iK
      } = KK;
      const {
        t: pK
      } = (0, UK.C)(), aK = wK.loadout, AK = Iw();
      return (0, LK.jsxs)("nav", {
        className: "LoadoutKit",
        "aria-label": pK(`${HK}:loadoutKit`),
        children: [aK.loadoutSlots.map((KK => {
          const aK = KK.loadoutSlotOptions.find((wK => wK.loadoutOptionId === KK.loadoutSlotEquippedId));
          return (0, LK.jsxs)("button", {
            ref: AK("section", KK.loadoutSlotKind),
            type: "button",
            className: QK()("LoadoutKitSlot", {
              Selected: wK.slot === KK.loadoutSlotKind
            }),
            onClick: () => {
              iK.selectSlot(KK.loadoutSlotKind)
            },
            children: [(0, LK.jsx)("span", {
              className: "LoadoutKitIcon",
              children: aK && (0, LK.jsx)(bK, {
                itemName: aK.loadoutOptionIcon
              })
            }), (0, LK.jsxs)("span", {
              className: "LoadoutKitText",
              children: [(0, LK.jsxs)("span", {
                className: "LoadoutKitTop",
                children: [(0, LK.jsx)("span", {
                  className: "LoadoutKitLabel",
                  children: pK(Yw[KK.loadoutSlotKind])
                }), aK && (0, LK.jsx)(Kw.e, {
                  owned: aK.loadoutOptionOwnedTier,
                  total: aK.loadoutOptionTiers.length
                })]
              }), (0, LK.jsx)("span", {
                className: "LoadoutKitName",
                children: null === aK || void 0 === aK ? void 0 : aK.loadoutOptionName
              })]
            })]
          }, KK.loadoutSlotKind)
        })), (0, LK.jsx)(Fw, {
          view: wK,
          controller: iK
        })]
      })
    }

    function Fw(KK) {
      let {
        view: wK,
        controller: iK
      } = KK;
      const {
        t: pK
      } = (0, UK.C)(), aK = wK.loadout, AK = aK.loadoutPerks.filter((KK => KK.loadoutPerkEquipped)), XK = Iw();
      return (0, LK.jsxs)("button", {
        ref: XK("section", "loadoutPerks"),
        type: "button",
        className: QK()("LoadoutKitSlot", "LoadoutPerks", {
          Selected: "loadoutPerks" === wK.slot
        }),
        onClick: () => {
          iK.selectSlot("loadoutPerks")
        },
        children: [(0, LK.jsxs)("span", {
          className: "LoadoutKitTop",
          children: [(0, LK.jsx)("span", {
            className: "LoadoutKitLabel",
            children: pK(Yw.loadoutPerks)
          }), (0, LK.jsx)("span", {
            className: "LoadoutPerkCount",
            children: pK(`${HK}:loadoutPerkCount`, {
              equipped: String(AK.length),
              max: String(aK.loadoutMaxPerks)
            })
          })]
        }), (0, LK.jsx)("span", {
          className: "LoadoutSockets",
          children: Array.from({
            length: aK.loadoutMaxPerks
          }, ((KK, wK) => {
            const iK = AK[wK];
            return (0, LK.jsxs)("span", {
              className: QK()("LoadoutSocket", {
                Filled: iK,
                Empty: !iK
              }),
              children: [(0, LK.jsx)("span", {
                className: "LoadoutSocketWell",
                children: iK && (0, LK.jsx)(bK, {
                  itemName: iK.loadoutPerkIcon
                })
              }), (0, LK.jsx)("span", {
                className: "LoadoutSocketName",
                children: iK ? iK.loadoutPerkName : pK(`${HK}:loadoutPerkSocketEmpty`)
              })]
            }, wK)
          }))
        })]
      })
    }

    function Zw(KK) {
      let {
        icon: wK,
        name: iK,
        selected: pK,
        equipped: aK,
        locked: AK,
        ownedTier: XK,
        tiers: VK,
        buttonRef: rK,
        onSelect: QK
      } = KK;
      const {
        t: WK
      } = (0, UK.C)();
      return (0, LK.jsxs)(OK, {
        icon: (0, LK.jsx)(bK, {
          itemName: wK
        }),
        name: iK,
        selected: pK,
        locked: AK,
        buttonRef: rK,
        onSelect: QK,
        children: [aK && (0, LK.jsx)("span", {
          className: "BoardBadge",
          children: WK(`${HK}:loadoutEquippedBadge`)
        }), AK && (0, LK.jsx)("span", {
          className: "BoardBadge Muted",
          children: WK(`${HK}:loadoutLocked`)
        }), !AK && (0, LK.jsx)(Kw.e, {
          owned: XK,
          total: VK
        })]
      })
    }

    function xw(KK) {
      let {
        view: wK,
        controller: iK
      } = KK;
      const pK = wK.loadout,
        aK = Iw();
      if ("loadoutPerks" === wK.slot) return (0, LK.jsx)("div", {
        className: "BoardTiles",
        children: pK.loadoutPerks.map((KK => (0, LK.jsx)(Zw, {
          icon: KK.loadoutPerkIcon,
          name: KK.loadoutPerkName,
          selected: wK.selectedId === KK.loadoutPerkId,
          equipped: KK.loadoutPerkEquipped,
          locked: !KK.loadoutPerkOwned,
          ownedTier: 0,
          tiers: 0,
          buttonRef: aK("Lj", KK.loadoutPerkId),
          onSelect: () => {
            iK.select(KK.loadoutPerkId)
          }
        }, KK.loadoutPerkId)))
      });
      const AK = aw(pK, wK.slot);
      return (0, LK.jsx)("div", {
        className: "BoardTiles",
        children: AK.loadoutSlotOptions.map((KK => (0, LK.jsx)(Zw, {
          icon: KK.loadoutOptionIcon,
          name: KK.loadoutOptionName,
          selected: wK.selectedId === KK.loadoutOptionId,
          equipped: AK.loadoutSlotEquippedId === KK.loadoutOptionId,
          locked: 0 === KK.loadoutOptionOwnedTier,
          ownedTier: KK.loadoutOptionOwnedTier,
          tiers: KK.loadoutOptionTiers.length,
          buttonRef: aK("Lj", KK.loadoutOptionId),
          onSelect: () => {
            iK.select(KK.loadoutOptionId)
          }
        }, KK.loadoutOptionId)))
      })
    }

    function yw(KK) {
      let {
        loadout: wK
      } = KK;
      return (0, LK.jsx)(fK, {
        coins: wK.loadoutCoins,
        children: wK.loadoutHeldParts.filter((KK => KK.loadoutHeldPartAmount > 0)).map((KK => (0, LK.jsx)(DK, {
          itemName: KK.loadoutHeldPartItem,
          amount: KK.loadoutHeldPartAmount
        }, KK.loadoutHeldPartCurrency)))
      })
    }

    function zw(KK) {
      let {
        controller: wK
      } = KK;
      const iK = (0, WK.i)(sw, wK.getSnapshot()),
        {
          t: pK
        } = (0, UK.C)();
      if (null === iK.loadout) return null;
      const aK = iK.notice;
      return (0, LK.jsx)(hw, {
        view: iK,
        onDismiss: wK.dismiss,
        children: (0, LK.jsxs)(NK, {
          open: iK.open,
          onDismiss: wK.dismiss,
          title: pK(`${HK}:loadoutTitle`),
          className: "ContainmentLoadoutPanel",
          headerExtra: (0, LK.jsx)(yw, {
            loadout: iK.loadout
          }),
          statusRefused: null === aK || void 0 === aK ? void 0 : aK.loadoutNoticeRefused,
          status: (0, LK.jsxs)(LK.Fragment, {
            children: [(0, LK.jsx)("span", {
              className: "LoadoutRadioBadge",
              children: pK(`${HK}:loadoutRadioBadge`)
            }), null !== aK && pK(`${HK}:${aK.loadoutNoticeKey}`, {
              name: aK.loadoutNoticeName,
              tier: (0, BK.A)(aK.loadoutNoticeTier),
              max: String(iK.loadout.loadoutMaxPerks)
            })]
          }),
          children: [(0, LK.jsx)(ow, {
            view: iK,
            controller: wK
          }), (0, LK.jsx)(xw, {
            view: iK,
            controller: wK
          }), (0, LK.jsx)(ew, {
            view: iK,
            controller: wK
          })]
        })
      })
    }

    function Sw(KK, wK, iK) {
      const pK = KK.locatorEntries.find((KK => KK.locatorEntryId === iK));
      if (!pK) return null;
      const aK = pK.locatorEntryName;
      if ("locatorDisarm" === wK) return pK.locatorEntryArmed ? {
        board: mw(KK, null),
        notice: Tw("locatorNoticeDisarmed", aK)
      } : null;
      if ("locatorArm" === wK) return pK.locatorEntryOwned && !pK.locatorEntryArmed ? {
        board: mw(KK, iK),
        notice: Tw("locatorNoticeArmed", aK)
      } : null;
      if (pK.locatorEntryOwned || KK.locatorCoins < pK.locatorEntryPrice) return null;
      const AK = mw({
        ...KK,
        locatorCoins: KK.locatorCoins - pK.locatorEntryPrice
      }, iK);
      return {
        board: {
          ...AK,
          locatorEntries: AK.locatorEntries.map((KK => KK.locatorEntryId === iK ? {
            ...KK,
            locatorEntryOwned: !0
          } : KK))
        },
        notice: Tw("locatorNoticeBought", aK)
      }
    }

    function mw(KK, wK) {
      return {
        ...KK,
        locatorEntries: KK.locatorEntries.map((KK => {
          const iK = KK.locatorEntryId === wK;
          return KK.locatorEntryArmed === iK ? KK : {
            ...KK,
            locatorEntryArmed: iK
          }
        }))
      }
    }

    function Tw(KK, wK) {
      return {
        locatorNoticeKey: KK,
        locatorNoticeRefused: !1,
        locatorNoticeName: wK
      }
    }
    const Gw = "containmentLocatorView";
    class Ew extends ww {
      constructor(KK, wK, iK, pK) {
        super(KK, wK, iK, pK, ((KK, wK) => ({
          messageType: "containmentLocatorAction",
          data: {
            locatorAction: KK,
            locatorAnomalyId: wK
          }
        })), Sw), this.snapshot = this.buildSnapshot()
      }
      messageOpens(KK) {
        return KK.locatorMessageOpens
      }
      messageNotice(KK) {
        return KK.locatorNotice
      }
      openingSelection(KK) {
        var wK;
        const iK = KK.locatorEntries;
        return (null !== (wK = iK.find((KK => KK.locatorEntryArmed))) && void 0 !== wK ? wK : iK[0]).locatorEntryId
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
    const kw = {
        locatorContained: `${HK}:locatorFlavourContained`,
        locatorEncountered: `${HK}:locatorFlavourEncountered`,
        locatorUnseen: `${HK}:locatorFlavourUnseen`
      },
      lw = {
        codexAnyDifficulty: null,
        codexNormalOnly: `${HK}:locatorAttunedNormal`,
        codexHardOnly: `${HK}:locatorAttunedHard`
      };

    function nw() {
      return (0, LK.jsx)(LK.Fragment, {
        children: Array.from({
          length: 5
        }, ((KK, wK) => (0, LK.jsx)("span", {
          className: "LocatorFly",
          children: (0, LK.jsx)("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
            alt: "",
            draggable: !1
          })
        }, wK)))
      })
    }

    function Bw(KK) {
      let {
        entry: wK
      } = KK;
      const {
        t: iK
      } = (0, UK.C)();
      return wK.locatorEntryArmed ? (0, LK.jsx)("span", {
        className: "BoardBadge Armed",
        children: iK(`${HK}:locatorArmedBadge`)
      }) : wK.locatorEntryOwned ? (0, LK.jsx)("span", {
        className: "BoardBadge",
        children: iK(`${HK}:locatorOwnedBadge`)
      }) : null
    }

    function Ki(KK) {
      let {
        entry: wK,
        coins: iK,
        inTile: pK = !1
      } = KK;
      return (0, LK.jsx)(DK, {
        itemName: hK,
        amount: wK.locatorEntryPrice,
        held: iK,
        inTile: pK
      })
    }

    function wi(KK) {
      let {
        view: wK,
        controller: iK,
        entry: pK
      } = KK;
      const {
        t: aK
      } = (0, UK.C)(), AK = pK.locatorEntryId, XK = wK.locators.locatorEntries.find((KK => KK.locatorEntryArmed && KK !== pK));
      return (0, LK.jsxs)("div", {
        className: "BoardActions",
        children: [pK.locatorEntryArmed && (0, LK.jsx)(jK._, {
          disabled: wK.pending,
          onClick: () => {
            iK.act("locatorDisarm", AK)
          },
          children: aK(`${HK}:locatorDisarm`)
        }), pK.locatorEntryOwned && !pK.locatorEntryArmed && (0, LK.jsx)(jK.f, {
          disabled: wK.pending,
          onClick: () => {
            iK.act("locatorArm", AK)
          },
          children: aK(`${HK}:locatorArm`)
        }), !pK.locatorEntryOwned && (0, LK.jsxs)("div", {
          className: "LocatorBuy",
          children: [(0, LK.jsx)(Ki, {
            entry: pK,
            coins: wK.locators.locatorCoins
          }), (0, LK.jsx)(jK.k, {
            disabled: wK.locators.locatorCoins < pK.locatorEntryPrice || wK.pending,
            onClick: () => {
              iK.act("locatorBuy", AK)
            },
            children: aK(`${HK}:locatorBuy`)
          })]
        }), XK && !pK.locatorEntryArmed && (0, LK.jsx)("span", {
          className: "BoardHint",
          children: aK(`${HK}:locatorReplacesHint`, {
            name: XK.locatorEntryName
          })
        })]
      })
    }

    function ii(KK) {
      let {
        entry: wK
      } = KK;
      return "locatorUnseen" === wK.locatorEntryStanding ? (0, LK.jsx)(bK, {
        itemName: "Compass"
      }) : (0, LK.jsx)(CK, {
        anomalyId: wK.locatorEntryId,
        caught: "locatorContained" === wK.locatorEntryStanding
      })
    }

    function ai(KK) {
      let {
        view: wK,
        controller: iK,
        entry: pK
      } = KK;
      const {
        t: aK
      } = (0, UK.C)(), AK = lw[pK.locatorEntryDifficulty];
      return (0, LK.jsxs)("section", {
        className: "BoardDetail",
        children: [(0, LK.jsxs)("div", {
          className: QK()("LocatorLabel", {
            Armed: pK.locatorEntryArmed
          }),
          children: [(0, LK.jsx)(dK, {
            icon: (0, LK.jsx)(ii, {
              entry: pK
            }),
            name: aK(`${HK}:locatorName`, {
              name: pK.locatorEntryName
            }),
            children: (0, LK.jsx)(Bw, {
              entry: pK
            })
          }), (0, LK.jsx)("p", {
            className: "BoardDescription",
            children: aK(pK.locatorEntryArmed ? `${HK}:locatorFlavourArmed` : kw[pK.locatorEntryStanding])
          }), null !== AK && (0, LK.jsx)("p", {
            className: "LocatorAttuned",
            children: aK(AK)
          }), (0, LK.jsx)("p", {
            className: "BoardDescription LocatorUsage",
            children: aK(`${HK}:locatorUsage`)
          })]
        }), (0, LK.jsx)(wi, {
          view: wK,
          controller: iK,
          entry: pK
        })]
      })
    }

    function Ai(KK) {
      let {
        controller: wK
      } = KK;
      const iK = (0, WK.i)(Gw, wK.getSnapshot()),
        {
          t: pK
        } = (0, UK.C)(),
        aK = iK.locators;
      if (null === aK) return null;
      const AK = aK.locatorEntries.find((KK => KK.locatorEntryId === iK.selectedId)),
        XK = iK.notice;
      return (0, LK.jsxs)(NK, {
        open: iK.open,
        onDismiss: wK.dismiss,
        title: pK(`${HK}:locatorTitle`),
        className: "ContainmentLocatorPanel",
        decor: (0, LK.jsx)(nw, {}),
        headerExtra: (0, LK.jsx)(fK, {
          coins: aK.locatorCoins
        }),
        statusRefused: null === XK || void 0 === XK ? void 0 : XK.locatorNoticeRefused,
        status: (0, LK.jsxs)(LK.Fragment, {
          children: [(0, LK.jsx)("span", {
            className: "LocatorKeeperBadge",
            children: pK(`${HK}:locatorKeeperName`)
          }), null !== XK && pK(`${HK}:${XK.locatorNoticeKey}`, {
            name: XK.locatorNoticeName
          })]
        }),
        children: [(0, LK.jsx)("div", {
          className: "BoardTiles",
          children: aK.locatorEntries.map((KK => (0, LK.jsxs)(OK, {
            icon: (0, LK.jsx)(ii, {
              entry: KK
            }),
            name: KK.locatorEntryName,
            selected: KK === AK,
            locked: !1,
            className: QK()("LocatorTag", {
              Armed: KK.locatorEntryArmed
            }),
            onSelect: () => {
              wK.select(KK.locatorEntryId)
            },
            children: [(0, LK.jsx)(Bw, {
              entry: KK
            }), !KK.locatorEntryOwned && (0, LK.jsx)(Ki, {
              entry: KK,
              coins: aK.locatorCoins,
              inTile: !0
            })]
          }, KK.locatorEntryId)))
        }), (0, LK.jsx)(ai, {
          view: iK,
          controller: wK,
          entry: AK
        })]
      })
    }

    function Xi(KK) {
      let {
        loadout: wK,
        codex: iK,
        locator: pK
      } = KK;
      return (0, LK.jsxs)(LK.Fragment, {
        children: [(0, LK.jsx)(zw, {
          controller: wK
        }), (0, LK.jsx)(nK, {
          controller: iK
        }), (0, LK.jsx)(Ai, {
          controller: pK
        })]
      })
    }
    var Vi = iK(45804);
    class ri {
      constructor(KK) {
        this.sendMessageToServer = KK, this.replyTimer = null, this.listeners = new Set
      }
      isPending() {
        return null !== this.replyTimer
      }
      send(KK, wK) {
        return !this.isPending() && (this.replyTimer = setTimeout((() => {
          this.replyTimer = null, wK(), this.notify()
        }), Vi.c), this.sendMessageToServer(KK), this.notify(), !0)
      }
      settle() {
        return null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null, !0)
      }
      subscribe(KK) {
        return this.listeners.add(KK), () => {
          this.listeners.delete(KK)
        }
      }
      dispose() {
        this.settle(), this.listeners.clear()
      }
      notify() {
        for (const KK of this.listeners) KK()
      }
    }
    var Qi = iK(66411);
    const Wi = new Map([
      ["npc_general", Rw],
      ["npc_tentacle_guy", Qi]
    ]);

    function Ui(KK) {
      const wK = Wi.get(KK);
      if (void 0 === wK) return null;
      const iK = document.createElement("img");
      return iK.src = wK, iK.alt = "", iK.draggable = !1, iK.style.imageRendering = "pixelated", iK
    }
    const vi = function() {
      let KK, wK = !1,
        iK = null,
        rK = null;
      const QK = [],
        WK = KK => {
          for (const wK of QK) wK !== KK && wK.close();
          (0, VK.B)()
        },
        UK = KK => {
          KK && (0, VK.l)()
        },
        vK = new ri((wK => {
          KK.sendMessageToServer(wK.messageType, wK.data)
        })),
        sK = new jw((KK => {
          XK.m.OU(sw, KK, !0)
        }), WK, UK, vK),
        jK = new FK((KK => {
          XK.m.OU(oK, KK, !0)
        }), WK, UK),
        tK = new Ew((KK => {
          XK.m.OU(Gw, KK, !0)
        }), WK, UK, vK);
      QK.push(sK, jK, tK);
      return {
        onCreate: wK => {
          KK = wK, iK = (0, VK.R)(null, {
            content: (0, pK.createElement)(Xi, {
              loadout: sK,
              codex: jK,
              locator: tK
            }),
            onClose: () => {
              for (const KK of QK) KK.close()
            }
          }), rK = (0, AK.f)(Ui)
        },
        onReceivedMessageFromServer: (KK, wK) => {
          "containmentLoadout" === KK ? sK.BU(wK) : "containmentLoadoutClose" === KK ? sK.isOpen() && (sK.close(), (0, VK.k)()) : "containmentCodex" === KK ? jK.BU(wK) : "containmentLocator" === KK && tK.BU(wK)
        },
        wv: () => {
          wK || aK.e.get("loadingOverlayVisible") || (wK = !0, KK.sendMessageToServer("containmentEntered", null))
        },
        onClose: () => {
          var KK, wK;
          null === (KK = iK) || void 0 === KK || KK(), iK = null, null === (wK = rK) || void 0 === wK || wK(), rK = null;
          for (const iK of QK) iK.dispose();
          vK.dispose()
        }
      }
    }
  },
  39573: (KK, wK, iK) => {
    iK.d(wK, {
      C: () => DK,
      F: () => HK,
      J: () => dK,
      M: () => fK,
      N: () => eK,
      P: () => OK,
      Q: () => oK,
      e: () => rK,
      h: () => bK,
      j: () => VK,
      n: () => MK,
      r: () => hK,
      v: () => gK,
      y: () => JK
    });
    var pK = iK(36);
    const aK = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      AK = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      XK = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      VK = AK.filter((KK => "docsButton" !== KK)),
      rK = XK.filter((KK => "aiHelperButton" !== KK)),
      QK = "codeEditorTutorials",
      WK = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      UK = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let vK = null,
      sK = null;
    const jK = new Set,
      tK = new Set;
    let RK = null;
    const cK = new Set,
      PK = new Set;

    function uK() {
      PK.forEach((KK => {
        KK()
      }))
    }

    function YK() {
      if (!vK) {
        const KK = pK.f.getItem(QK);
        vK = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof KK && null !== KK ? KK : {}
        }
      }
      return vK
    }

    function qK(KK) {
      const wK = YK();
      wK[KK] || (vK = {
        ...wK,
        [KK]: !0
      }, pK.f.setItem(QK, vK))
    }

    function gK(KK) {
      return "docsOverview" === KK ? AK : "aiHelperOverview" === KK ? XK : sK ? aK[sK] : []
    }

    function IK(KK) {
      return ("worldCodeButton" !== KK || !YK().worldCodeIntroShown) && !cK.has(KK)
    }

    function LK(KK) {
      var wK;
      return (null === (wK = RK) || void 0 === wK ? void 0 : wK.name) === KK ? RK.stepsDone : jK
    }

    function HK(KK, wK) {
      if (! function(KK) {
          return RK ? RK.name === KK : "welcome" === KK
        }(KK) || !IK(wK) || LK(KK).has(wK)) return !1;
      if (RK) return !0;
      const iK = WK[wK];
      return iK ? !YK()[iK] || tK.has(wK) : !YK()[UK[KK]]
    }

    function hK(KK) {
      var wK;
      return null !== (wK = gK(KK).find((wK => HK(KK, wK)))) && void 0 !== wK ? wK : null
    }

    function NK(KK) {
      var wK;
      qK(UK[KK]), (null === (wK = RK) || void 0 === wK ? void 0 : wK.name) === KK && (RK = null)
    }

    function bK(KK) {
      const wK = (RK ? [RK.name] : ["welcome", "docsOverview"]).find((wK => hK(wK) === KK));
      if (!wK) return;
      LK(wK).add(KK);
      const iK = WK[KK];
      iK && (qK(iK), RK || tK.add(KK)), null === hK(wK) && NK(wK), uK()
    }

    function CK(KK, wK) {
      const iK = gK(KK),
        pK = LK(KK);
      for (let aK = iK.indexOf(wK) - 1; aK >= 0; aK--)
        if (pK.has(iK[aK]) && IK(iK[aK])) return iK[aK];
      return null
    }

    function DK(KK, wK) {
      return null !== CK(KK, wK)
    }

    function JK(KK, wK) {
      const iK = CK(KK, wK);
      iK && (LK(KK).delete(iK), uK())
    }

    function MK(KK) {
      NK(KK), "welcome" === KK && gK("welcome").forEach((KK => {
        const wK = WK[KK];
        wK && qK(wK)
      })), uK()
    }

    function OK(KK) {
      RK = {
        name: KK,
        stepsDone: new Set
      }, uK()
    }

    function dK() {
      (RK || 0 !== jK.size || 0 !== tK.size) && (RK = null, jK.clear(), tK.clear(), uK())
    }

    function fK(KK, wK) {
      const iK = wK ? KK : sK === KK ? null : sK;
      iK !== sK && (sK = iK, uK())
    }

    function eK(KK, wK) {
      cK.has(KK) === wK && (wK ? cK.delete(KK) : cK.add(KK), uK())
    }

    function oK(KK) {
      return PK.add(KK), () => {
        PK.delete(KK)
      }
    }
  },
  66279: (KK, wK, iK) => {
    var pK = {
      "./breach-zero-uncaught.webp": 66281,
      "./breach-zero.webp": 66288,
      "./brood-father-uncaught.webp": 66292,
      "./brood-father.webp": 66298,
      "./carousel-uncaught.webp": 66306,
      "./carousel.webp": 66311,
      "./deadlock-uncaught.webp": 66315,
      "./deadlock.webp": 66323,
      "./doom-warlord-uncaught.webp": 66326,
      "./doom-warlord.webp": 66335,
      "./frost-revenant-uncaught.webp": 66339,
      "./frost-revenant.webp": 66344,
      "./hollow-choir-uncaught.webp": 66350,
      "./hollow-choir.webp": 66352,
      "./magma-warden-uncaught.webp": 66357,
      "./magma-warden.webp": 66361,
      "./patient-zero-uncaught.webp": 66366,
      "./patient-zero.webp": 66373,
      "./siege-engine-uncaught.webp": 66381,
      "./siege-engine.webp": 66388,
      "./warp-stalker-uncaught.webp": 66396,
      "./warp-stalker.webp": 66404
    };

    function aK(KK) {
      var wK = AK(KK);
      return iK(wK)
    }

    function AK(KK) {
      if (!iK.o(pK, KK)) {
        var wK = new Error("Cannot find module '" + KK + "'");
        throw wK.code = "MODULE_NOT_FOUND", wK
      }
      return pK[KK]
    }
    aK.keys = function() {
      return Object.keys(pK)
    }, aK.resolve = AK, KK.exports = aK, aK.id = 66279
  },
  66281: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
  },
  66288: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
  },
  66292: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
  },
  66298: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/brood-father.e48391955a574c1155fa.webp"
  },
  66306: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
  },
  66311: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
  },
  66315: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
  },
  66323: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
  },
  66326: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
  },
  66335: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
  },
  66339: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
  },
  66344: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
  },
  66350: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
  },
  66352: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/hollow-choir.05f9c51994aecece852a.webp"
  },
  66357: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/magma-warden-uncaught.5308736fbb8a503cdfc7.webp"
  },
  66361: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/magma-warden.cc4302a49a39ae962a31.webp"
  },
  66366: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/patient-zero-uncaught.1f9ec012a14c4dbdcc8f.webp"
  },
  66373: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/patient-zero.cc76984bb20e9f9ace76.webp"
  },
  66381: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/siege-engine-uncaught.88e0ad7fec37ba2b4a2e.webp"
  },
  66388: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/siege-engine.b2e2382e415f4ae470ac.webp"
  },
  66396: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/warp-stalker-uncaught.c3b1b82ecb18446b71b0.webp"
  },
  66404: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/warp-stalker.851972c629601b668aa7.webp"
  },
  66411: KK => {
    KK.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);