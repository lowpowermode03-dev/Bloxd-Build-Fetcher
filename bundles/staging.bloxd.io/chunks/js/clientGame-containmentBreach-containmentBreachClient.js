export const id = 17;
export const ids = [17];
export const modules = {
  66266: (ZZ, fZ, QZ) => {
    var aZ = {
      "./breach-zero-uncaught.webp": 66271,
      "./breach-zero.webp": 66278,
      "./brood-father-uncaught.webp": 66284,
      "./brood-father.webp": 66287,
      "./carousel-uncaught.webp": 66295,
      "./carousel.webp": 66301,
      "./deadlock-uncaught.webp": 66308,
      "./deadlock.webp": 66315,
      "./doom-warlord-uncaught.webp": 66318,
      "./doom-warlord.webp": 66326,
      "./frost-revenant-uncaught.webp": 66333,
      "./frost-revenant.webp": 66339,
      "./hollow-choir-uncaught.webp": 66341,
      "./hollow-choir.webp": 66348,
      "./magma-warden-uncaught.webp": 66350,
      "./magma-warden.webp": 66356,
      "./patient-zero-uncaught.webp": 66362,
      "./patient-zero.webp": 66368,
      "./siege-engine-uncaught.webp": 66374,
      "./siege-engine.webp": 66382,
      "./warp-stalker-uncaught.webp": 66391,
      "./warp-stalker.webp": 66393
    };

    function sZ(ZZ) {
      var fZ = GZ(ZZ);
      return QZ(fZ)
    }

    function GZ(ZZ) {
      if (!QZ.o(aZ, ZZ)) {
        var fZ = new Error("Cannot find module '" + ZZ + "'");
        throw fZ.code = "MODULE_NOT_FOUND", fZ
      }
      return aZ[ZZ]
    }
    sZ.keys = function() {
      return Object.keys(aZ)
    }, sZ.resolve = GZ, ZZ.exports = sZ, sZ.id = 66266
  },
  39856: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => pZ
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(1395);

    function pZ(ZZ) {
      let {
        owned: fZ,
        total: QZ
      } = ZZ;
      return QZ <= 1 ? null : (0, GZ.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: QZ
        }, ((ZZ, QZ) => (0, GZ.jsx)("span", {
          className: sZ()("TierPip", {
            Filled: QZ < fZ
          })
        }, QZ)))
      })
    }
  },
  39594: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => AZ,
      d: () => cZ,
      f: () => bZ,
      g: () => vZ
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(74),
      pZ = QZ(92),
      yZ = QZ(1801),
      rZ = QZ(1909),
      NZ = QZ(1794),
      gZ = QZ(1590),
      IZ = QZ(1509),
      CZ = QZ(39598),
      KZ = QZ(1395);

    function vZ(ZZ) {
      const [fZ, QZ] = (0, GZ.useState)((() => (0, CZ.p)(ZZ)));
      return (0, GZ.useEffect)((() => (QZ((0, CZ.p)(ZZ)), (0, CZ.O)((() => {
        QZ((0, CZ.p)(ZZ))
      })))), [ZZ]), fZ
    }

    function uZ(ZZ, fZ) {
      "function" === typeof ZZ ? ZZ(fZ) : ZZ && (ZZ.current = fZ)
    }

    function qZ(ZZ) {
      let {
        tutorial: fZ,
        step: QZ,
        enabled: aZ = !0
      } = ZZ;
      const sZ = vZ(fZ);
      return aZ && sZ === QZ
    }

    function zZ(ZZ, fZ) {
      const QZ = (0, CZ.s)(ZZ),
        aZ = QZ.indexOf(fZ);
      return !QZ.slice(aZ + 1).some((fZ => (0, CZ.C)(ZZ, fZ)))
    }

    function hZ(ZZ, fZ, QZ, aZ) {
      let {
        tutorial: sZ,
        step: GZ,
        waitForClick: pZ = !1,
        onPrevious: yZ
      } = ZZ;
      const rZ = fZ && (0, CZ.z)(sZ, GZ),
        NZ = fZ && !zZ(sZ, GZ),
        IZ = pZ ? aZ : QZ;
      let KZ = null;
      rZ ? KZ = () => {
        null === yZ || void 0 === yZ || yZ(), (0, CZ.v)(sZ, GZ)
      } : NZ && (KZ = () => {
        (0, CZ.o)(sZ)
      }), (0, gZ.p)("popup", null !== IZ && void 0 !== IZ ? IZ : QZ, KZ, fZ && null !== IZ, null, rZ ? void 0 : "controller:menusSkipTutorial")
    }

    function oZ(ZZ) {
      let {
        tutorial: fZ,
        step: QZ,
        text: aZ,
        waitForClick: sZ = !1,
        onPrevious: GZ
      } = ZZ;
      const {
        t: pZ
      } = (0, IZ.J)(), yZ = zZ(fZ, QZ);
      return (0, KZ.jsxs)(KZ.Fragment, {
        children: [(0, KZ.jsx)("div", {
          className: "TutorialStepText",
          children: aZ
        }), (0, KZ.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, CZ.z)(fZ, QZ) && (0, KZ.jsx)(rZ.g, {
            className: "TutorialStepButton",
            onClick: () => {
              null === GZ || void 0 === GZ || GZ(), (0, CZ.v)(fZ, QZ)
            },
            children: pZ("tutorial:back")
          }), !sZ && (0, KZ.jsx)(rZ.d, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, CZ.g)(QZ)
            },
            padDefaultFocus: !0,
            children: pZ(yZ ? "tutorial:done" : "tutorial:next")
          }), !yZ && (0, KZ.jsx)(rZ.g, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, CZ.o)(fZ)
            },
            children: pZ("tutorial:skip")
          })]
        })]
      })
    }
    const nZ = 6;

    function JZ(ZZ) {
      let {
        rect: fZ,
        margin: QZ
      } = ZZ;
      const aZ = Math.max(0, fZ.top - QZ),
        sZ = fZ.bottom + QZ,
        GZ = Math.max(0, fZ.left - QZ),
        pZ = fZ.right + QZ;
      return (0, KZ.jsxs)(KZ.Fragment, {
        children: [(0, KZ.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: aZ
          }
        }), (0, KZ.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: sZ,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, KZ.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: aZ,
            left: 0,
            width: GZ,
            height: sZ - aZ
          }
        }), (0, KZ.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: aZ,
            left: pZ,
            right: 0,
            height: sZ - aZ
          }
        })]
      })
    }

    function cZ(ZZ) {
      let {
        target: fZ,
        placement: QZ,
        boxRef: aZ,
        className: rZ,
        spotlight: gZ = !0,
        spotlightMargin: IZ = nZ,
        children: CZ
      } = ZZ;
      const {
        getArrowProps: vZ,
        getTooltipProps: uZ,
        setTooltipRef: qZ,
        setTriggerRef: zZ,
        update: hZ
      } = (0, yZ.b)({
        placement: QZ,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, IZ]
      });
      (0, GZ.useLayoutEffect)((() => {
        zZ(fZ)
      }), [fZ, zZ]);
      const oZ = function(ZZ, fZ) {
        const [QZ, aZ] = (0, GZ.useState)(null);
        return (0, GZ.useEffect)((() => {
          if (!fZ || !ZZ) return void aZ(null);
          let QZ = 0,
            sZ = null;
          const GZ = () => {
            const fZ = ZZ.getBoundingClientRect();
            sZ && fZ.left === sZ.left && fZ.top === sZ.top && fZ.width === sZ.width && fZ.height === sZ.height || (sZ = fZ, aZ(fZ)), QZ = requestAnimationFrame(GZ)
          };
          return GZ(), () => {
            cancelAnimationFrame(QZ)
          }
        }), [ZZ, fZ]), QZ
      }(fZ, gZ);
      (0, GZ.useEffect)((() => {
        null === hZ || void 0 === hZ || hZ()
      }), [oZ, hZ]), (0, GZ.useEffect)((() => {
        if (gZ || !fZ || !hZ) return;
        const ZZ = new ResizeObserver((() => {
          hZ()
        }));
        return ZZ.observe(fZ), fZ.parentElement && ZZ.observe(fZ.parentElement), () => {
          ZZ.disconnect()
        }
      }), [fZ, gZ, hZ]), (0, GZ.useEffect)((() => {
        gZ && (null === fZ || void 0 === fZ || fZ.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [fZ, gZ]);
      const cZ = (0, GZ.useCallback)((ZZ => {
        qZ(ZZ), aZ && (aZ.current = ZZ)
      }), [qZ, aZ]);
      return (0, pZ.createPortal)((0, KZ.jsxs)(KZ.Fragment, {
        children: [oZ && (0, KZ.jsx)(JZ, {
          rect: oZ,
          margin: IZ
        }), (0, KZ.jsxs)("div", {
          ref: cZ,
          ...uZ({
            className: sZ()("tooltip-container SmallTextLight TutorialStep", rZ)
          }),
          children: [CZ, (0, KZ.jsx)("div", {
            ...vZ({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, NZ.n)())
    }
    const bZ = (0, GZ.forwardRef)((function(ZZ, fZ) {
      let {
        placement: QZ = "right",
        children: aZ,
        ...sZ
      } = ZZ;
      const pZ = qZ(sZ),
        yZ = (0, GZ.useRef)(null),
        rZ = (0, GZ.useRef)(null);
      hZ(sZ, pZ, yZ, rZ);
      const [NZ, gZ] = (0, GZ.useState)(null), IZ = aZ.ref, CZ = (0, GZ.useCallback)((ZZ => {
        rZ.current = ZZ, gZ(ZZ), uZ(fZ, ZZ), uZ(IZ, ZZ)
      }), [fZ, IZ]);
      return (0, KZ.jsxs)(KZ.Fragment, {
        children: [(0, GZ.cloneElement)(aZ, {
          ref: CZ
        }), pZ && (0, KZ.jsx)(cZ, {
          target: NZ,
          placement: QZ,
          boxRef: yZ,
          children: (0, KZ.jsx)(oZ, {
            ...sZ
          })
        })]
      })
    }));

    function AZ(ZZ) {
      const fZ = qZ(ZZ),
        QZ = (0, GZ.useRef)(null);
      return hZ(ZZ, fZ, QZ, null), fZ ? (0, pZ.createPortal)((0, KZ.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, KZ.jsx)("div", {
          ref: QZ,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, KZ.jsx)(oZ, {
            ...ZZ
          })
        })
      }), (0, NZ.n)()) : null
    }
  },
  66402: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => aZ
    });
    class aZ {
      constructor(ZZ, fZ, QZ) {
        this.jI = ZZ, this.beforeOpen = fZ, this.afterClose = QZ, this.open = !1, this.Jv = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.Jv && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(ZZ) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(ZZ)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.Jv = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.Jv || (this.snapshot = this.buildSnapshot(), this.jI(this.snapshot))
      }
    }
  },
  66262: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      default: () => CQ
    });
    var aZ = QZ(74);
    var sZ = QZ(20),
      GZ = QZ(2815),
      pZ = QZ(23),
      yZ = QZ(4607),
      rZ = QZ(1360),
      NZ = QZ.n(rZ),
      gZ = QZ(1900),
      IZ = QZ(1509),
      CZ = QZ(7453),
      KZ = QZ(1932),
      vZ = QZ(1909),
      uZ = QZ(2820),
      qZ = QZ(1794),
      zZ = QZ(2593),
      hZ = QZ(2696),
      oZ = QZ(155);
    const nZ = QZ(66266),
      JZ = Object.fromEntries(nZ.keys().map((ZZ => [ZZ.replace(/^\.\/(.*)\.webp$/, "$1"), nZ(ZZ)]))),
      cZ = new Set;

    function bZ(ZZ, fZ) {
      const QZ = fZ ? ZZ : `${ZZ}-uncaught`,
        aZ = (0, oZ.e)(JZ, QZ);
      return void 0 !== aZ || cZ.has(QZ) || (cZ.add(QZ), console.warn(`Containment Breach has no mugshot ${QZ}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), aZ
    }
    var AZ = QZ(1395);
    const WZ = "containmentBreach",
      SZ = "Gold Coin";

    function LZ(ZZ) {
      let {
        open: fZ,
        onDismiss: QZ,
        title: aZ,
        className: sZ,
        decor: GZ,
        headerExtra: pZ,
        status: yZ,
        statusRefused: rZ = !1,
        children: gZ
      } = ZZ;
      const IZ = `${sZ}Title`;
      return (0, AZ.jsx)(CZ.e, {
        show: fZ,
        close: QZ,
        togglePointerLock: !1,
        className: "ContainmentBoardOverlay",
        children: (0, AZ.jsxs)("section", {
          className: NZ()("ContainmentBoardPanel", sZ),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": IZ,
          children: [GZ && (0, AZ.jsx)("div", {
            className: "BoardDecor",
            "aria-hidden": "true",
            children: GZ
          }), (0, AZ.jsxs)("header", {
            className: "BoardHeader",
            children: [(0, AZ.jsx)("h2", {
              id: IZ,
              className: "VisuallyHidden",
              children: aZ
            }), pZ, (0, AZ.jsx)(vZ.h, {
              onClick: QZ
            })]
          }), (0, AZ.jsx)("div", {
            className: "BoardBody",
            children: gZ
          }), void 0 !== yZ && (0, AZ.jsx)("footer", {
            className: NZ()("BoardStatus", {
              Refused: rZ
            }),
            children: yZ
          })]
        })
      })
    }

    function eZ(ZZ) {
      let {
        itemName: fZ
      } = ZZ;
      return (0, AZ.jsx)(uZ.d, {
        itemName: fZ,
        amount: 0
      })
    }

    function MZ(ZZ) {
      let {
        anomalyId: fZ,
        caught: QZ
      } = ZZ;
      const sZ = (0, aZ.useRef)(null);
      return (0, KZ.e)(sZ, !QZ), (0, AZ.jsx)("span", {
        ref: sZ,
        className: NZ()("BoardMugshot", {
          Uncaught: !QZ
        }),
        children: (0, AZ.jsx)("img", {
          src: bZ(fZ, QZ),
          alt: "",
          draggable: !1
        })
      })
    }

    function XZ(ZZ) {
      let {
        itemName: fZ,
        amount: QZ,
        held: aZ,
        inTile: sZ = !1
      } = ZZ;
      return (0, AZ.jsx)(qZ.h, {
        delayShow: 200,
        hoverOnly: sZ,
        placement: "top",
        tooltipClassName: "BoardChipTooltipBox",
        tooltipInner: (0, AZ.jsx)(EZ, {
          itemName: fZ,
          amount: QZ,
          held: aZ
        }),
        children: (0, AZ.jsxs)("span", {
          className: NZ()("BoardChip", {
            Short: void 0 !== aZ && aZ < QZ
          }),
          children: [(0, AZ.jsx)("span", {
            className: "BoardChipIcon",
            children: (0, AZ.jsx)(eZ, {
              itemName: fZ
            })
          }), QZ.toLocaleString()]
        })
      })
    }
    const dZ = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;

    function EZ(ZZ) {
      var fZ;
      let {
        itemName: QZ,
        amount: aZ,
        held: sZ
      } = ZZ;
      const {
        t: GZ
      } = (0, IZ.J)(), pZ = (0, hZ.f)("itemInfo", (ZZ => ZZ[QZ])), {
        lore: yZ,
        droppedBy: rZ
      } = function(ZZ) {
        if ("string" !== typeof ZZ) return {
          lore: ZZ,
          droppedBy: null
        };
        const fZ = dZ.exec(ZZ);
        return null === fZ ? {
          lore: ZZ,
          droppedBy: null
        } : {
          lore: "" === fZ[1] ? void 0 : fZ[1],
          droppedBy: fZ[2]
        }
      }(null === pZ || void 0 === pZ ? void 0 : pZ.description);
      return (0, AZ.jsxs)("div", {
        className: "BoardChipTooltip",
        children: [(0, AZ.jsxs)("div", {
          className: "BoardChipTooltipHeader",
          children: [(0, AZ.jsx)("span", {
            className: "BoardChipTooltipIcon",
            children: (0, AZ.jsx)(eZ, {
              itemName: QZ
            })
          }), (0, AZ.jsx)(zZ.c, {
            text: null !== (fZ = null === pZ || void 0 === pZ ? void 0 : pZ.displayName) && void 0 !== fZ ? fZ : QZ,
            className: "BoardChipTooltipName"
          })]
        }), (void 0 !== yZ || null !== rZ) && (0, AZ.jsxs)("div", {
          className: "BoardChipTooltipBody",
          children: [void 0 !== yZ && (0, AZ.jsx)(zZ.c, {
            text: yZ,
            className: "BoardChipTooltipDescription"
          }), null !== rZ && (0, AZ.jsxs)("span", {
            className: "BoardChipTooltipSource",
            children: [(0, AZ.jsx)("span", {
              className: "BoardChipTooltipLabel",
              children: GZ(`${WZ}:chipDroppedBy`)
            }), rZ]
          })]
        }), void 0 !== sZ && (0, AZ.jsxs)("div", {
          className: NZ()("BoardChipTooltipHeld", {
            Short: sZ < aZ
          }),
          children: [(0, AZ.jsx)("span", {
            className: "BoardChipTooltipLabel",
            children: GZ(`${WZ}:chipYouHave`)
          }), (0, AZ.jsxs)("span", {
            className: "BoardChipTooltipCount",
            children: [(0, AZ.jsx)("span", {
              className: "BoardChipTooltipHeldAmount",
              children: sZ.toLocaleString()
            }), ` / ${aZ.toLocaleString()}`]
          }), (0, AZ.jsx)("span", {
            className: "BoardChipTooltipMeter",
            children: (0, AZ.jsx)("span", {
              style: {
                width: (aZ > 0 ? 100 * Math.min(1, sZ / aZ) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function tZ(ZZ) {
      let {
        icon: fZ,
        name: QZ,
        selected: aZ,
        locked: sZ,
        className: GZ,
        buttonRef: pZ,
        onSelect: yZ,
        children: rZ
      } = ZZ;
      return (0, AZ.jsxs)("button", {
        ref: pZ,
        type: "button",
        className: NZ()("BoardTile", GZ, {
          Selected: aZ,
          Locked: sZ
        }),
        onClick: yZ,
        children: [(0, AZ.jsx)("span", {
          className: "BoardTileIcon",
          children: fZ
        }), (0, AZ.jsx)("span", {
          className: "BoardTileName",
          children: QZ
        }), rZ]
      })
    }

    function iZ(ZZ) {
      let {
        icon: fZ,
        name: QZ,
        children: aZ
      } = ZZ;
      return (0, AZ.jsxs)("header", {
        className: "BoardDetailHeader",
        children: [(0, AZ.jsx)("span", {
          className: "BoardDetailIcon",
          children: fZ
        }), (0, AZ.jsxs)("div", {
          className: "BoardDetailHeading",
          children: [(0, AZ.jsx)("h3", {
            children: QZ
          }), (0, AZ.jsx)("span", {
            className: "BoardDetailStatus",
            children: aZ
          })]
        })]
      })
    }

    function HZ(ZZ) {
      let {
        coins: fZ,
        children: QZ
      } = ZZ;
      return (0, AZ.jsxs)("div", {
        className: "BoardWallet",
        children: [(0, AZ.jsx)(XZ, {
          itemName: SZ,
          amount: fZ
        }), QZ]
      })
    }
    var PZ = QZ(66402);
    const UZ = "containmentCodexView";
    class kZ extends PZ.b {
      constructor() {
        super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = ZZ => {
          this.selectedId = ZZ, this.emit()
        }
      }
      zC(ZZ) {
        this.entries = ZZ.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
      }
      buildSnapshot() {
        return {
          open: this.open,
          entries: this.entries,
          selectedId: this.selectedId
        }
      }
    }
    const VZ = {
        codexAnyDifficulty: `${WZ}:codexNeedsAny`,
        codexNormalOnly: `${WZ}:codexNeedsNormal`,
        codexHardOnly: `${WZ}:codexNeedsHard`
      },
      DZ = {
        codexContained: "Contained",
        codexEncountered: "Sighted",
        codexUnidentified: "Unknown"
      },
      YZ = {
        codexContained: `${WZ}:codexContainedBadge`,
        codexEncountered: `${WZ}:codexEncounteredBadge`,
        codexUnidentified: `${WZ}:codexUnidentifiedBadge`
      },
      OZ = ["94%", "81%", "88%", "46%", "72%"];

    function FZ(ZZ) {
      let {
        entry: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, IZ.J)();
      return (0, AZ.jsx)("span", {
        className: NZ()("BoardBadge", DZ[fZ.codexEntryState]),
        children: QZ(YZ[fZ.codexEntryState])
      })
    }

    function TZ(ZZ) {
      const {
        t: fZ
      } = (0, IZ.J)();
      return "codexUnidentified" === ZZ.codexEntryState ? fZ(`${WZ}:codexUnidentifiedName`) : ZZ.codexEntryName
    }

    function RZ(ZZ) {
      let {
        entry: fZ
      } = ZZ;
      return "codexUnidentified" === fZ.codexEntryState ? (0, AZ.jsx)(eZ, {
        itemName: "Book"
      }) : (0, AZ.jsxs)("span", {
        className: "CodexPhoto",
        children: [(0, AZ.jsx)(MZ, {
          anomalyId: fZ.codexEntryId,
          caught: "codexContained" === fZ.codexEntryState
        }), (0, AZ.jsx)("img", {
          className: "CodexPaperclip",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        })]
      })
    }

    function mZ(ZZ) {
      let {
        entry: fZ,
        selected: QZ,
        onSelect: aZ
      } = ZZ;
      const sZ = "codexUnidentified" === fZ.codexEntryState;
      return (0, AZ.jsxs)(tZ, {
        icon: (0, AZ.jsx)(RZ, {
          entry: fZ
        }),
        name: TZ(fZ),
        selected: QZ,
        locked: sZ,
        className: NZ()("CodexFolder", DZ[fZ.codexEntryState]),
        onSelect: () => {
          aZ(fZ.codexEntryId)
        },
        children: [!sZ && (0, AZ.jsx)(FZ, {
          entry: fZ
        }), sZ && (0, AZ.jsx)("img", {
          className: "CodexSeal",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        })]
      })
    }

    function lZ(ZZ) {
      let {
        count: fZ
      } = ZZ;
      const QZ = [];
      for (let aZ = Math.min(fZ, 25); aZ > 0; aZ -= 5) QZ.push(Math.min(aZ, 5));
      return (0, AZ.jsx)("span", {
        className: "CodexTallyMarks",
        "aria-hidden": "true",
        children: QZ.map(((ZZ, fZ) => (0, AZ.jsx)("span", {
          className: NZ()("CodexTallyGroup", {
            Gate: 5 === ZZ
          }),
          children: Array.from({
            length: Math.min(ZZ, 4)
          }, ((ZZ, fZ) => (0, AZ.jsx)("span", {
            className: "CodexTallyMark"
          }, fZ)))
        }, fZ)))
      })
    }

    function xZ(ZZ) {
      let {
        contained: fZ,
        total: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, IZ.J)();
      return (0, AZ.jsxs)("div", {
        className: "CodexProgress",
        children: [aZ(`${WZ}:codexProgress`, {
          contained: String(fZ),
          total: String(QZ)
        }), (0, AZ.jsx)("span", {
          className: "CodexProgressMeter",
          children: (0, AZ.jsx)("span", {
            style: {
              width: fZ / QZ * 100 + "%"
            }
          })
        })]
      })
    }

    function wZ(ZZ) {
      let {
        entry: fZ,
        fileNumber: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, IZ.J)(), sZ = "codexContained" === fZ.codexEntryState;
      return (0, AZ.jsx)("section", {
        className: "BoardDetail",
        children: (0, AZ.jsxs)("article", {
          className: NZ()("CodexDossier", DZ[fZ.codexEntryState]),
          children: [(0, AZ.jsx)("span", {
            className: "CodexFileNumber",
            children: aZ(`${WZ}:codexFileNumber`, {
              number: String(QZ).padStart(3, "0")
            })
          }), (0, AZ.jsx)(iZ, {
            icon: (0, AZ.jsx)(RZ, {
              entry: fZ
            }),
            name: TZ(fZ),
            children: (0, AZ.jsx)(FZ, {
              entry: fZ
            })
          }), sZ && (0, AZ.jsxs)(AZ.Fragment, {
            children: [(0, AZ.jsx)("p", {
              className: "BoardDescription",
              children: fZ.codexEntryLore
            }), (0, AZ.jsxs)("p", {
              className: "CodexTally",
              children: [aZ(`${WZ}:codexContainments`, {
                count: String(fZ.codexEntryContainedCount)
              }), (0, AZ.jsx)(lZ, {
                count: fZ.codexEntryContainedCount
              })]
            }), (0, AZ.jsx)("span", {
              className: "CodexClosedStamp",
              "aria-hidden": "true",
              children: aZ(`${WZ}:codexContainedBadge`)
            })]
          }), !sZ && (0, AZ.jsxs)(AZ.Fragment, {
            children: [(0, AZ.jsxs)("div", {
              className: "CodexRedaction",
              children: [OZ.map((ZZ => (0, AZ.jsx)("span", {
                className: "CodexRedactedLine",
                style: {
                  width: ZZ
                }
              }, ZZ))), (0, AZ.jsx)("p", {
                className: "CodexRedacted",
                children: aZ(`${WZ}:codexRedacted`)
              })]
            }), "" !== fZ.codexEntryHint && (0, AZ.jsxs)("aside", {
              className: "CodexNote",
              children: [(0, AZ.jsx)("h4", {
                children: aZ(`${WZ}:codexHintLabel`)
              }), (0, AZ.jsx)("p", {
                children: fZ.codexEntryHint
              })]
            }), (0, AZ.jsx)("p", {
              className: "CodexClearance",
              children: aZ(VZ[fZ.codexEntryDifficulty])
            })]
          })]
        })
      })
    }

    function jZ(ZZ) {
      let {
        controller: fZ
      } = ZZ;
      const QZ = (0, gZ.k)(UZ, fZ.getSnapshot()),
        {
          t: aZ
        } = (0, IZ.J)();
      if (0 === QZ.entries.length) return null;
      const sZ = QZ.entries.find((ZZ => ZZ.codexEntryId === QZ.selectedId)),
        GZ = QZ.entries.filter((ZZ => "codexContained" === ZZ.codexEntryState)).length,
        pZ = QZ.entries.map((ZZ => ZZ.codexEntryId)).sort().indexOf(sZ.codexEntryId) + 1;
      return (0, AZ.jsxs)(LZ, {
        open: QZ.open,
        onDismiss: fZ.dismiss,
        title: aZ(`${WZ}:codexTitle`),
        className: "ContainmentCodexPanel",
        headerExtra: (0, AZ.jsx)(xZ, {
          contained: GZ,
          total: QZ.entries.length
        }),
        children: [(0, AZ.jsx)("div", {
          className: "BoardTiles",
          children: QZ.entries.map((ZZ => (0, AZ.jsx)(mZ, {
            entry: ZZ,
            selected: ZZ === sZ,
            onSelect: fZ.select
          }, ZZ.codexEntryId)))
        }), (0, AZ.jsx)(wZ, {
          entry: sZ,
          fileNumber: pZ
        })]
      })
    }
    var BZ = QZ(167),
      Zf = QZ(39856);
    class ff extends PZ.b {
      constructor(ZZ, fZ, QZ, aZ, sZ, GZ) {
        super(ZZ, fZ, QZ), this.requests = aZ, this.toRequest = sZ, this.predict = GZ, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = ZZ => {
          this.selectedId = ZZ, this.emit()
        }, this.act = (ZZ, fZ) => {
          if (!this.open || null === this.board || !this.requests.send(this.toRequest(ZZ, fZ), this.rollBack)) return;
          const QZ = this.predict(this.board, ZZ, fZ);
          null !== QZ && (this.board = QZ.board, this.notice = QZ.notice, this.emit())
        }, this.rollBack = () => {
          this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
        }, this.unsubscribeRequests = aZ.subscribe((() => {
          this.emit()
        }))
      }
      zC(ZZ) {
        const fZ = this.messageOpens(ZZ);
        if (fZ && this.open) return this.board === this.confirmed && (this.board = ZZ), this.confirmed = ZZ, void this.emit();
        this.board = ZZ, this.confirmed = ZZ;
        const QZ = this.requests.settle();
        if (fZ) return this.notice = null, this.selectedId = this.openingSelection(ZZ), void this.show();
        const aZ = this.messageNotice(ZZ);
        (null !== aZ || QZ) && (this.notice = aZ), this.emit()
      }
      dispose() {
        this.unsubscribeRequests(), super.dispose()
      }
      onClosed() {
        this.notice = null
      }
    }

    function Qf(ZZ, fZ) {
      return ZZ.loadoutCoins >= fZ.loadoutCostCoins && fZ.loadoutCostParts.every((fZ => function(ZZ, fZ) {
        return af(ZZ, fZ).loadoutHeldPartAmount
      }(ZZ, fZ.loadoutPartCurrency) >= fZ.loadoutPartAmount))
    }

    function af(ZZ, fZ) {
      return ZZ.loadoutHeldParts.find((ZZ => ZZ.loadoutHeldPartCurrency === fZ))
    }

    function sf(ZZ, fZ) {
      return ZZ.loadoutSlots.find((ZZ => ZZ.loadoutSlotKind === fZ))
    }

    function Gf(ZZ) {
      return ZZ.loadoutPerks.filter((ZZ => ZZ.loadoutPerkEquipped)).length >= ZZ.loadoutMaxPerks
    }

    function pf(ZZ, fZ, QZ) {
      for (const sZ of ZZ.loadoutSlots) {
        const aZ = sZ.loadoutSlotOptions.find((ZZ => ZZ.loadoutOptionId === QZ));
        if (aZ) return "loadoutArmour" === sZ.loadoutSlotKind ? rf(ZZ, sZ, aZ, fZ) : yf(ZZ, sZ, aZ, fZ)
      }
      const aZ = ZZ.loadoutPerks.find((ZZ => ZZ.loadoutPerkId === QZ));
      return aZ ? function(ZZ, fZ, QZ) {
        const aZ = fZ.loadoutPerkOwned,
          sZ = fZ.loadoutPerkEquipped,
          GZ = fZ.loadoutPerkName,
          pZ = Gf(ZZ);
        if ("loadoutUnlock" === QZ) {
          if (aZ || !Qf(ZZ, fZ.loadoutPerkCost)) return null;
          const QZ = {
            ...fZ,
            loadoutPerkOwned: !0,
            loadoutPerkEquipped: !pZ
          };
          return {
            board: gf(If(ZZ, fZ.loadoutPerkCost), QZ),
            notice: Cf(pZ ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", GZ)
          }
        }
        if ("loadoutUpgrade" === QZ || !aZ || "loadoutEquip" === QZ === sZ || !sZ && pZ) return null;
        return {
          board: gf(ZZ, {
            ...fZ,
            loadoutPerkEquipped: !sZ
          }),
          notice: Cf(sZ ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", GZ)
        }
      }(ZZ, aZ, fZ) : null
    }

    function yf(ZZ, fZ, QZ, aZ) {
      const sZ = QZ.loadoutOptionOwnedTier,
        GZ = QZ.loadoutOptionName;
      if ("loadoutEquip" === aZ) return 0 === sZ ? null : {
        board: Nf(ZZ, fZ, QZ.loadoutOptionId, null),
        notice: Cf("loadoutNoticeEquipped", GZ)
      };
      const pZ = "loadoutUnlock" === aZ;
      if (pZ && 0 !== sZ || "loadoutUpgrade" === aZ && (0 === sZ || sZ >= QZ.loadoutOptionTiers.length) || "loadoutUnequip" === aZ) return null;
      const yZ = QZ.loadoutOptionTiers[sZ].loadoutTierCost;
      if (!Qf(ZZ, yZ)) return null;
      const rZ = {
          ...QZ,
          loadoutOptionOwnedTier: sZ + 1
        },
        NZ = pZ ? QZ.loadoutOptionId : fZ.loadoutSlotEquippedId;
      return {
        board: Nf(If(ZZ, yZ), fZ, NZ, rZ),
        notice: pZ ? Cf("loadoutNoticeUnlocked", GZ) : Cf("loadoutNoticeUpgraded", GZ, sZ + 1)
      }
    }

    function rf(ZZ, fZ, QZ, aZ) {
      const sZ = QZ.loadoutOptionOwnedTier > 0,
        GZ = QZ.loadoutOptionName;
      if ("loadoutEquip" === aZ && sZ) return {
        board: Nf(ZZ, fZ, QZ.loadoutOptionId, null),
        notice: Cf("loadoutNoticeEquipped", GZ)
      };
      const pZ = QZ.loadoutOptionTiers[0].loadoutTierCost;
      return "loadoutUnlock" !== aZ || sZ || !Qf(ZZ, pZ) ? null : {
        board: Nf(If(ZZ, pZ), fZ, QZ.loadoutOptionId, {
          ...QZ,
          loadoutOptionOwnedTier: 1
        }),
        notice: Cf("loadoutNoticeUnlocked", GZ)
      }
    }

    function Nf(ZZ, fZ, QZ, aZ) {
      const sZ = {
        ...fZ,
        loadoutSlotEquippedId: QZ,
        loadoutSlotOptions: fZ.loadoutSlotOptions.map((ZZ => null !== aZ && ZZ.loadoutOptionId === aZ.loadoutOptionId ? aZ : ZZ))
      };
      return {
        ...ZZ,
        loadoutSlots: ZZ.loadoutSlots.map((ZZ => ZZ === fZ ? sZ : ZZ))
      }
    }

    function gf(ZZ, fZ) {
      return {
        ...ZZ,
        loadoutPerks: ZZ.loadoutPerks.map((ZZ => ZZ.loadoutPerkId === fZ.loadoutPerkId ? fZ : ZZ))
      }
    }

    function If(ZZ, fZ) {
      return {
        ...ZZ,
        loadoutCoins: ZZ.loadoutCoins - fZ.loadoutCostCoins,
        loadoutHeldParts: ZZ.loadoutHeldParts.map((ZZ => {
          const QZ = fZ.loadoutCostParts.find((fZ => fZ.loadoutPartCurrency === ZZ.loadoutHeldPartCurrency));
          return QZ ? {
            ...ZZ,
            loadoutHeldPartAmount: ZZ.loadoutHeldPartAmount - QZ.loadoutPartAmount
          } : ZZ
        }))
      }
    }

    function Cf(ZZ, fZ) {
      return {
        loadoutNoticeKey: ZZ,
        loadoutNoticeRefused: !1,
        loadoutNoticeName: fZ,
        loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
      }
    }
    const Kf = "containmentLoadoutView";
    class vf extends ff {
      constructor(ZZ, fZ, QZ, aZ) {
        super(ZZ, fZ, QZ, aZ, ((ZZ, fZ) => ({
          messageType: "containmentLoadoutAction",
          data: {
            loadoutAction: ZZ,
            loadoutOptionId: fZ
          }
        })), pf), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = ZZ => {
          this.slot = ZZ, this.selectedId = uf(this.board, ZZ), this.emit()
        }
      }
      messageOpens(ZZ) {
        return ZZ.loadoutMessageOpens
      }
      messageNotice(ZZ) {
        return ZZ.loadoutNotice
      }
      openingSelection(ZZ) {
        return uf(ZZ, this.slot)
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

    function uf(ZZ, fZ) {
      if ("loadoutPerks" === fZ) {
        var QZ;
        const fZ = ZZ.loadoutPerks;
        return (null !== (QZ = fZ.find((ZZ => ZZ.loadoutPerkEquipped))) && void 0 !== QZ ? QZ : fZ[0]).loadoutPerkId
      }
      return sf(ZZ, fZ).loadoutSlotEquippedId
    }
    const qf = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
    var zf = QZ(39594),
      hf = QZ(1590);
    const of = {
      loadoutPrimary: `${WZ}:loadoutSlotPrimary`,
      loadoutSecondary: `${WZ}:loadoutSlotSecondary`,
      loadoutOffensive: `${WZ}:loadoutSlotOffensive`,
      loadoutSelfHelp: `${WZ}:loadoutSlotSelfHelp`,
      loadoutArmour: `${WZ}:loadoutSlotArmour`,
      loadoutPerks: `${WZ}:loadoutSlotPerks`
    }, nf = {
      section: "right",
      cv: "bottom",
      act: "top"
    }, Jf = (0, aZ.createContext)({
      step: null,
      targetRef: () => {}
    });

    function bf() {
      const {
        step: ZZ,
        targetRef: fZ
      } = (0, aZ.useContext)(Jf);
      return (QZ, aZ) => (null === ZZ || void 0 === ZZ ? void 0 : ZZ.kind) === QZ && ZZ.id === aZ ? fZ : void 0
    }

    function Af(ZZ, fZ) {
      const QZ = fZ.loadoutTargetId;
      if ("loadoutPerks" === fZ.loadoutTargetSection) {
        const fZ = ZZ.loadoutPerks.find((ZZ => ZZ.loadoutPerkId === QZ));
        return {
          name: fZ.loadoutPerkName,
          owned: fZ.loadoutPerkOwned,
          equipped: fZ.loadoutPerkEquipped
        }
      }
      const aZ = sf(ZZ, fZ.loadoutTargetSection),
        sZ = aZ.loadoutSlotOptions.find((ZZ => ZZ.loadoutOptionId === QZ));
      return {
        name: sZ.loadoutOptionName,
        owned: sZ.loadoutOptionOwnedTier > 0,
        equipped: aZ.loadoutSlotEquippedId === QZ
      }
    }

    function Wf(ZZ, fZ, QZ, aZ) {
      const [sZ, GZ] = ZZ(`${WZ}:${fZ}`, {
        [QZ]: "\x01"
      }).split("\x01");
      return (0, AZ.jsxs)(AZ.Fragment, {
        children: [sZ, (0, AZ.jsx)("span", {
          className: "LoadoutWalkthroughName",
          children: aZ
        }), GZ]
      })
    }

    function Sf(ZZ) {
      let {
        view: fZ,
        onDismiss: QZ,
        children: sZ
      } = ZZ;
      const {
        t: GZ
      } = (0, IZ.J)(), pZ = fZ.loadout, yZ = fZ.open ? pZ.loadoutWalkthrough.map((ZZ => ({
        target: ZZ,
        info: Af(pZ, ZZ)
      }))).find((ZZ => {
        let {
          info: fZ
        } = ZZ;
        return !fZ.equipped
      })) : void 0;
      let rZ = null,
        NZ = null;
      if (void 0 !== yZ) {
        const {
          target: ZZ,
          info: QZ
        } = yZ;
        fZ.slot !== ZZ.loadoutTargetSection ? (rZ = {
          kind: "section",
          id: ZZ.loadoutTargetSection
        }, NZ = Wf(GZ, "loadoutWalkthroughSection", "section", GZ(of [ZZ.loadoutTargetSection]))) : fZ.selectedId !== ZZ.loadoutTargetId ? (rZ = {
          kind: "cv",
          id: ZZ.loadoutTargetId
        }, NZ = Wf(GZ, "loadoutWalkthroughPick", "name", QZ.name)) : (rZ = {
          kind: "act",
          id: ZZ.loadoutTargetId
        }, NZ = Wf(GZ, QZ.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", QZ.name))
      }
      const gZ = null === rZ ? null : function(ZZ) {
          return `${ZZ.kind}:${ZZ.id}`
        }(rZ),
        [CZ, KZ] = (0, aZ.useState)(null),
        vZ = (0, aZ.useCallback)((ZZ => {
          KZ((fZ => null !== ZZ ? {
            key: gZ,
            node: ZZ
          } : (null === fZ || void 0 === fZ ? void 0 : fZ.key) === gZ ? null : fZ))
        }), [gZ]),
        uZ = null !== gZ && (null === CZ || void 0 === CZ ? void 0 : CZ.key) === gZ ? CZ.node : null;
      return (0, AZ.jsxs)(Jf.Provider, {
        value: {
          step: rZ,
          targetRef: vZ
        },
        children: [sZ, null !== rZ && null !== uZ && (0, AZ.jsx)(Lf, {
          target: uZ,
          placement: nf[rZ.kind],
          onDismiss: QZ,
          children: NZ
        }, gZ)]
      })
    }

    function Lf(ZZ) {
      let {
        target: fZ,
        placement: QZ,
        onDismiss: sZ,
        children: GZ
      } = ZZ;
      const {
        t: pZ
      } = (0, IZ.J)(), yZ = (0, aZ.useRef)(fZ);
      return yZ.current = fZ, (0, hf.p)("popup", yZ, sZ), (0, AZ.jsxs)(zf.d, {
        target: fZ,
        placement: QZ,
        className: "LoadoutWalkthroughStep",
        spotlightMargin: 10,
        children: [(0, AZ.jsxs)("div", {
          className: "LoadoutWalkthroughHeader",
          children: [(0, AZ.jsx)("img", {
            className: "LoadoutWalkthroughPortrait",
            src: qf,
            alt: "",
            draggable: !1
          }), (0, AZ.jsx)("span", {
            className: "LoadoutWalkthroughSpeaker",
            children: pZ(`${WZ}:operatorName`)
          }), (0, AZ.jsx)(vZ.h, {
            onClick: sZ,
            ariaLabel: pZ(`${WZ}:loadoutWalkthroughClose`),
            padIgnore: !0
          })]
        }), (0, AZ.jsx)("p", {
          className: "LoadoutWalkthroughText",
          children: GZ
        })]
      })
    }
    const ef = new Set(["loadoutStatReload", "loadoutStatResupply"]);

    function Mf(ZZ) {
      let {
        cost: fZ,
        loadout: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, IZ.J)();
      return fZ.loadoutCostCoins <= 0 && 0 === fZ.loadoutCostParts.length ? (0, AZ.jsx)("span", {
        className: "LoadoutCost",
        children: aZ(`${WZ}:loadoutFree`)
      }) : (0, AZ.jsxs)("span", {
        className: "LoadoutCost",
        children: [fZ.loadoutCostCoins > 0 && (0, AZ.jsx)(XZ, {
          itemName: SZ,
          amount: fZ.loadoutCostCoins,
          held: QZ.loadoutCoins
        }), fZ.loadoutCostParts.map((ZZ => {
          const fZ = af(QZ, ZZ.loadoutPartCurrency);
          return (0, AZ.jsx)(XZ, {
            itemName: fZ.loadoutHeldPartItem,
            amount: ZZ.loadoutPartAmount,
            held: fZ.loadoutHeldPartAmount
          }, ZZ.loadoutPartCurrency)
        }))]
      })
    }
    const Xf = {
      loadoutStatFireRate: `${WZ}:loadoutUnitPerMinute`,
      loadoutStatReload: `${WZ}:loadoutUnitSeconds`,
      loadoutStatResupply: `${WZ}:loadoutUnitSeconds`
    };

    function df(ZZ) {
      return "loadoutStatPotency" === ZZ.loadoutStatKind ? (0, BZ.E)(ZZ.loadoutStatValue) : String(ZZ.loadoutStatValue)
    }

    function Ef(ZZ) {
      var fZ;
      let {
        option: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, IZ.J)(), sZ = QZ.loadoutOptionTiers, GZ = null === (fZ = sZ[0]) || void 0 === fZ ? void 0 : fZ.loadoutTierStats.map((ZZ => ZZ.loadoutStatKind));
      if (!GZ || 0 === GZ.length) return null;
      const pZ = QZ.loadoutOptionOwnedTier,
        yZ = (ZZ, fZ) => {
          var QZ;
          return null === (QZ = sZ[ZZ]) || void 0 === QZ ? void 0 : QZ.loadoutTierStats.find((ZZ => ZZ.loadoutStatKind === fZ))
        };
      return (0, AZ.jsxs)("table", {
        className: "LoadoutTierTable",
        children: [(0, AZ.jsx)("thead", {
          children: (0, AZ.jsxs)("tr", {
            children: [(0, AZ.jsx)("th", {}), sZ.map(((ZZ, fZ) => (0, AZ.jsx)("th", {
              className: NZ()({
                Current: fZ + 1 === pZ,
                Next: fZ === pZ
              }),
              children: aZ(`${WZ}:loadoutTier`, {
                tier: (0, BZ.E)(fZ + 1)
              })
            }, fZ)))]
          })
        }), (0, AZ.jsx)("tbody", {
          children: GZ.map((ZZ => {
            const fZ = Xf[ZZ];
            return (0, AZ.jsxs)("tr", {
              children: [(0, AZ.jsxs)("th", {
                scope: "row",
                children: [aZ(`${WZ}:${ZZ}`), fZ && (0, AZ.jsx)("span", {
                  className: "LoadoutStatUnit",
                  children: aZ(fZ)
                })]
              }), sZ.map(((fZ, QZ) => {
                const aZ = yZ(QZ, ZZ),
                  sZ = QZ > 0 ? yZ(QZ - 1, ZZ) : void 0,
                  GZ = aZ && sZ ? aZ.loadoutStatValue - sZ.loadoutStatValue : 0,
                  rZ = ef.has(ZZ) ? GZ < 0 : GZ > 0,
                  gZ = QZ === pZ;
                return (0, AZ.jsxs)("td", {
                  className: NZ()({
                    Current: QZ + 1 === pZ,
                    Next: gZ,
                    Gain: rZ,
                    Owned: QZ < pZ
                  }),
                  children: [gZ && rZ && (0, AZ.jsx)("span", {
                    className: "LoadoutGainArrow",
                    "aria-hidden": "true",
                    children: GZ < 0 ? "\u25bc" : "\u25b2"
                  }), aZ ? df(aZ) : "-"]
                }, QZ)
              }))]
            }, ZZ)
          }))
        })]
      })
    }

    function tf(ZZ) {
      let {
        view: fZ,
        controller: QZ,
        slot: aZ,
        option: sZ
      } = ZZ;
      const {
        t: GZ
      } = (0, IZ.J)(), pZ = fZ.loadout, yZ = sZ.loadoutOptionOwnedTier, rZ = sZ.loadoutOptionTiers.length, NZ = aZ.loadoutSlotEquippedId === sZ.loadoutOptionId, gZ = yZ < rZ ? sZ.loadoutOptionTiers[yZ].loadoutTierCost : null, CZ = null !== gZ && Qf(pZ, gZ), KZ = sZ.loadoutOptionId, uZ = bf();
      return (0, AZ.jsxs)(AZ.Fragment, {
        children: [(0, AZ.jsx)(Pf, {
          icon: sZ.loadoutOptionIcon,
          name: sZ.loadoutOptionName,
          status: 0 === yZ ? GZ(`${WZ}:loadoutLocked`) : rZ > 1 ? GZ(`${WZ}:loadoutTier`, {
            tier: (0, BZ.E)(yZ)
          }) : null,
          locked: 0 === yZ,
          equipped: NZ
        }), (0, AZ.jsx)("p", {
          className: "BoardDescription",
          children: sZ.loadoutOptionDescription
        }), (0, AZ.jsx)(Ef, {
          option: sZ
        }), (0, AZ.jsxs)("div", {
          ref: uZ("act", KZ),
          className: "BoardActions",
          children: [null !== gZ && (0, AZ.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, AZ.jsx)(Mf, {
              cost: gZ,
              loadout: pZ
            }), (0, AZ.jsx)(vZ.k, {
              disabled: !CZ || fZ.pending,
              onClick: () => {
                QZ.act(0 === yZ ? "loadoutUnlock" : "loadoutUpgrade", KZ)
              },
              children: 0 === yZ ? GZ(`${WZ}:loadoutUnlock`) : GZ(`${WZ}:loadoutUpgrade`, {
                tier: (0, BZ.E)(yZ + 1)
              })
            })]
          }), null === gZ && rZ > 1 && (0, AZ.jsx)("span", {
            className: "BoardHint",
            children: GZ(`${WZ}:loadoutMaxed`)
          }), yZ > 0 && !NZ && (0, AZ.jsx)(vZ.d, {
            disabled: fZ.pending,
            onClick: () => {
              QZ.act("loadoutEquip", KZ)
            },
            children: GZ(`${WZ}:loadoutEquip`)
          })]
        })]
      })
    }

    function Hf(ZZ) {
      let {
        view: fZ,
        controller: QZ,
        perk: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, IZ.J)(), GZ = fZ.loadout, pZ = Gf(GZ), yZ = aZ.loadoutPerkId, rZ = bf();
      return (0, AZ.jsxs)(AZ.Fragment, {
        children: [(0, AZ.jsx)(Pf, {
          icon: aZ.loadoutPerkIcon,
          name: aZ.loadoutPerkName,
          status: aZ.loadoutPerkOwned ? null : sZ(`${WZ}:loadoutLocked`),
          locked: !aZ.loadoutPerkOwned,
          equipped: aZ.loadoutPerkEquipped
        }), (0, AZ.jsx)("p", {
          className: "BoardDescription",
          children: aZ.loadoutPerkDescription
        }), (0, AZ.jsxs)("div", {
          ref: rZ("act", yZ),
          className: "BoardActions",
          children: [!aZ.loadoutPerkOwned && (0, AZ.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, AZ.jsx)(Mf, {
              cost: aZ.loadoutPerkCost,
              loadout: GZ
            }), (0, AZ.jsx)(vZ.k, {
              disabled: !Qf(GZ, aZ.loadoutPerkCost) || fZ.pending,
              onClick: () => {
                QZ.act("loadoutUnlock", yZ)
              },
              children: sZ(`${WZ}:loadoutUnlock`)
            })]
          }), aZ.loadoutPerkOwned && !aZ.loadoutPerkEquipped && (0, AZ.jsx)(vZ.d, {
            disabled: pZ || fZ.pending,
            onClick: () => {
              QZ.act("loadoutEquip", yZ)
            },
            children: sZ(`${WZ}:loadoutEquip`)
          }), aZ.loadoutPerkOwned && !aZ.loadoutPerkEquipped && pZ && (0, AZ.jsx)("span", {
            className: "BoardHint",
            children: sZ(`${WZ}:loadoutSocketsFullHint`)
          }), aZ.loadoutPerkEquipped && (0, AZ.jsx)(vZ.U, {
            disabled: fZ.pending,
            onClick: () => {
              QZ.act("loadoutUnequip", yZ)
            },
            children: sZ(`${WZ}:loadoutUnequip`)
          })]
        })]
      })
    }

    function Pf(ZZ) {
      let {
        icon: fZ,
        name: QZ,
        status: aZ,
        locked: sZ,
        equipped: GZ
      } = ZZ;
      const {
        t: pZ
      } = (0, IZ.J)();
      return (0, AZ.jsxs)(iZ, {
        icon: (0, AZ.jsx)(eZ, {
          itemName: fZ
        }),
        name: QZ,
        children: [null !== aZ && (0, AZ.jsx)("span", {
          className: NZ()("LoadoutStatusText", {
            Locked: sZ
          }),
          children: aZ
        }), GZ && (0, AZ.jsx)("span", {
          className: "BoardBadge",
          children: pZ(`${WZ}:loadoutEquippedBadge`)
        })]
      })
    }

    function Uf(ZZ) {
      let {
        view: fZ,
        controller: QZ
      } = ZZ;
      const aZ = fZ.loadout;
      if ("loadoutPerks" === fZ.slot) {
        const ZZ = aZ.loadoutPerks.find((ZZ => ZZ.loadoutPerkId === fZ.selectedId));
        return (0, AZ.jsx)("section", {
          className: "BoardDetail",
          children: ZZ && (0, AZ.jsx)(Hf, {
            view: fZ,
            controller: QZ,
            perk: ZZ
          })
        })
      }
      const sZ = sf(aZ, fZ.slot),
        GZ = sZ.loadoutSlotOptions.find((ZZ => ZZ.loadoutOptionId === fZ.selectedId));
      return (0, AZ.jsx)("section", {
        className: "BoardDetail",
        children: GZ && (0, AZ.jsx)(tf, {
          view: fZ,
          controller: QZ,
          slot: sZ,
          option: GZ
        })
      })
    }

    function kf(ZZ) {
      let {
        view: fZ,
        controller: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, IZ.J)(), sZ = fZ.loadout, GZ = bf();
      return (0, AZ.jsxs)("nav", {
        className: "LoadoutKit",
        "aria-label": aZ(`${WZ}:loadoutKit`),
        children: [sZ.loadoutSlots.map((ZZ => {
          const sZ = ZZ.loadoutSlotOptions.find((fZ => fZ.loadoutOptionId === ZZ.loadoutSlotEquippedId));
          return (0, AZ.jsxs)("button", {
            ref: GZ("section", ZZ.loadoutSlotKind),
            type: "button",
            className: NZ()("LoadoutKitSlot", {
              Selected: fZ.slot === ZZ.loadoutSlotKind
            }),
            onClick: () => {
              QZ.selectSlot(ZZ.loadoutSlotKind)
            },
            children: [(0, AZ.jsx)("span", {
              className: "LoadoutKitIcon",
              children: sZ && (0, AZ.jsx)(eZ, {
                itemName: sZ.loadoutOptionIcon
              })
            }), (0, AZ.jsxs)("span", {
              className: "LoadoutKitText",
              children: [(0, AZ.jsxs)("span", {
                className: "LoadoutKitTop",
                children: [(0, AZ.jsx)("span", {
                  className: "LoadoutKitLabel",
                  children: aZ(of [ZZ.loadoutSlotKind])
                }), sZ && (0, AZ.jsx)(Zf.e, {
                  owned: sZ.loadoutOptionOwnedTier,
                  total: sZ.loadoutOptionTiers.length
                })]
              }), (0, AZ.jsx)("span", {
                className: "LoadoutKitName",
                children: null === sZ || void 0 === sZ ? void 0 : sZ.loadoutOptionName
              })]
            })]
          }, ZZ.loadoutSlotKind)
        })), (0, AZ.jsx)(Vf, {
          view: fZ,
          controller: QZ
        })]
      })
    }

    function Vf(ZZ) {
      let {
        view: fZ,
        controller: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, IZ.J)(), sZ = fZ.loadout, GZ = sZ.loadoutPerks.filter((ZZ => ZZ.loadoutPerkEquipped)), pZ = bf();
      return (0, AZ.jsxs)("button", {
        ref: pZ("section", "loadoutPerks"),
        type: "button",
        className: NZ()("LoadoutKitSlot", "LoadoutPerks", {
          Selected: "loadoutPerks" === fZ.slot
        }),
        onClick: () => {
          QZ.selectSlot("loadoutPerks")
        },
        children: [(0, AZ.jsxs)("span", {
          className: "LoadoutKitTop",
          children: [(0, AZ.jsx)("span", {
            className: "LoadoutKitLabel",
            children: aZ(of.loadoutPerks)
          }), (0, AZ.jsx)("span", {
            className: "LoadoutPerkCount",
            children: aZ(`${WZ}:loadoutPerkCount`, {
              equipped: String(GZ.length),
              max: String(sZ.loadoutMaxPerks)
            })
          })]
        }), (0, AZ.jsx)("span", {
          className: "LoadoutSockets",
          children: Array.from({
            length: sZ.loadoutMaxPerks
          }, ((ZZ, fZ) => {
            const QZ = GZ[fZ];
            return (0, AZ.jsxs)("span", {
              className: NZ()("LoadoutSocket", {
                Filled: QZ,
                Empty: !QZ
              }),
              children: [(0, AZ.jsx)("span", {
                className: "LoadoutSocketWell",
                children: QZ && (0, AZ.jsx)(eZ, {
                  itemName: QZ.loadoutPerkIcon
                })
              }), (0, AZ.jsx)("span", {
                className: "LoadoutSocketName",
                children: QZ ? QZ.loadoutPerkName : aZ(`${WZ}:loadoutPerkSocketEmpty`)
              })]
            }, fZ)
          }))
        })]
      })
    }

    function Df(ZZ) {
      let {
        icon: fZ,
        name: QZ,
        selected: aZ,
        equipped: sZ,
        locked: GZ,
        ownedTier: pZ,
        tiers: yZ,
        buttonRef: rZ,
        onSelect: NZ
      } = ZZ;
      const {
        t: gZ
      } = (0, IZ.J)();
      return (0, AZ.jsxs)(tZ, {
        icon: (0, AZ.jsx)(eZ, {
          itemName: fZ
        }),
        name: QZ,
        selected: aZ,
        locked: GZ,
        buttonRef: rZ,
        onSelect: NZ,
        children: [sZ && (0, AZ.jsx)("span", {
          className: "BoardBadge",
          children: gZ(`${WZ}:loadoutEquippedBadge`)
        }), GZ && (0, AZ.jsx)("span", {
          className: "BoardBadge Muted",
          children: gZ(`${WZ}:loadoutLocked`)
        }), !GZ && (0, AZ.jsx)(Zf.e, {
          owned: pZ,
          total: yZ
        })]
      })
    }

    function Yf(ZZ) {
      let {
        view: fZ,
        controller: QZ
      } = ZZ;
      const aZ = fZ.loadout,
        sZ = bf();
      if ("loadoutPerks" === fZ.slot) return (0, AZ.jsx)("div", {
        className: "BoardTiles",
        children: aZ.loadoutPerks.map((ZZ => (0, AZ.jsx)(Df, {
          icon: ZZ.loadoutPerkIcon,
          name: ZZ.loadoutPerkName,
          selected: fZ.selectedId === ZZ.loadoutPerkId,
          equipped: ZZ.loadoutPerkEquipped,
          locked: !ZZ.loadoutPerkOwned,
          ownedTier: 0,
          tiers: 0,
          buttonRef: sZ("cv", ZZ.loadoutPerkId),
          onSelect: () => {
            QZ.select(ZZ.loadoutPerkId)
          }
        }, ZZ.loadoutPerkId)))
      });
      const GZ = sf(aZ, fZ.slot);
      return (0, AZ.jsx)("div", {
        className: "BoardTiles",
        children: GZ.loadoutSlotOptions.map((ZZ => (0, AZ.jsx)(Df, {
          icon: ZZ.loadoutOptionIcon,
          name: ZZ.loadoutOptionName,
          selected: fZ.selectedId === ZZ.loadoutOptionId,
          equipped: GZ.loadoutSlotEquippedId === ZZ.loadoutOptionId,
          locked: 0 === ZZ.loadoutOptionOwnedTier,
          ownedTier: ZZ.loadoutOptionOwnedTier,
          tiers: ZZ.loadoutOptionTiers.length,
          buttonRef: sZ("cv", ZZ.loadoutOptionId),
          onSelect: () => {
            QZ.select(ZZ.loadoutOptionId)
          }
        }, ZZ.loadoutOptionId)))
      })
    }

    function Of(ZZ) {
      let {
        loadout: fZ
      } = ZZ;
      return (0, AZ.jsx)(HZ, {
        coins: fZ.loadoutCoins,
        children: fZ.loadoutHeldParts.filter((ZZ => ZZ.loadoutHeldPartAmount > 0)).map((ZZ => (0, AZ.jsx)(XZ, {
          itemName: ZZ.loadoutHeldPartItem,
          amount: ZZ.loadoutHeldPartAmount
        }, ZZ.loadoutHeldPartCurrency)))
      })
    }

    function Ff(ZZ) {
      let {
        controller: fZ
      } = ZZ;
      const QZ = (0, gZ.k)(Kf, fZ.getSnapshot()),
        {
          t: aZ
        } = (0, IZ.J)();
      if (null === QZ.loadout) return null;
      const sZ = QZ.notice;
      return (0, AZ.jsx)(Sf, {
        view: QZ,
        onDismiss: fZ.dismiss,
        children: (0, AZ.jsxs)(LZ, {
          open: QZ.open,
          onDismiss: fZ.dismiss,
          title: aZ(`${WZ}:loadoutTitle`),
          className: "ContainmentLoadoutPanel",
          headerExtra: (0, AZ.jsx)(Of, {
            loadout: QZ.loadout
          }),
          statusRefused: null === sZ || void 0 === sZ ? void 0 : sZ.loadoutNoticeRefused,
          status: (0, AZ.jsxs)(AZ.Fragment, {
            children: [(0, AZ.jsx)("span", {
              className: "LoadoutRadioBadge",
              children: aZ(`${WZ}:loadoutRadioBadge`)
            }), null !== sZ && aZ(`${WZ}:${sZ.loadoutNoticeKey}`, {
              name: sZ.loadoutNoticeName,
              tier: (0, BZ.E)(sZ.loadoutNoticeTier),
              max: String(QZ.loadout.loadoutMaxPerks)
            })]
          }),
          children: [(0, AZ.jsx)(kf, {
            view: QZ,
            controller: fZ
          }), (0, AZ.jsx)(Yf, {
            view: QZ,
            controller: fZ
          }), (0, AZ.jsx)(Uf, {
            view: QZ,
            controller: fZ
          })]
        })
      })
    }

    function Tf(ZZ, fZ, QZ) {
      const aZ = ZZ.locatorEntries.find((ZZ => ZZ.locatorEntryId === QZ));
      if (!aZ) return null;
      const sZ = aZ.locatorEntryName;
      if ("locatorDisarm" === fZ) return aZ.locatorEntryArmed ? {
        board: Rf(ZZ, null),
        notice: mf("locatorNoticeDisarmed", sZ)
      } : null;
      if ("locatorArm" === fZ) return aZ.locatorEntryOwned && !aZ.locatorEntryArmed ? {
        board: Rf(ZZ, QZ),
        notice: mf("locatorNoticeArmed", sZ)
      } : null;
      if (aZ.locatorEntryOwned || ZZ.locatorCoins < aZ.locatorEntryPrice) return null;
      const GZ = Rf({
        ...ZZ,
        locatorCoins: ZZ.locatorCoins - aZ.locatorEntryPrice
      }, QZ);
      return {
        board: {
          ...GZ,
          locatorEntries: GZ.locatorEntries.map((ZZ => ZZ.locatorEntryId === QZ ? {
            ...ZZ,
            locatorEntryOwned: !0
          } : ZZ))
        },
        notice: mf("locatorNoticeBought", sZ)
      }
    }

    function Rf(ZZ, fZ) {
      return {
        ...ZZ,
        locatorEntries: ZZ.locatorEntries.map((ZZ => {
          const QZ = ZZ.locatorEntryId === fZ;
          return ZZ.locatorEntryArmed === QZ ? ZZ : {
            ...ZZ,
            locatorEntryArmed: QZ
          }
        }))
      }
    }

    function mf(ZZ, fZ) {
      return {
        locatorNoticeKey: ZZ,
        locatorNoticeRefused: !1,
        locatorNoticeName: fZ
      }
    }
    const lf = "containmentLocatorView";
    class xf extends ff {
      constructor(ZZ, fZ, QZ, aZ) {
        super(ZZ, fZ, QZ, aZ, ((ZZ, fZ) => ({
          messageType: "containmentLocatorAction",
          data: {
            locatorAction: ZZ,
            locatorAnomalyId: fZ
          }
        })), Tf), this.snapshot = this.buildSnapshot()
      }
      messageOpens(ZZ) {
        return ZZ.locatorMessageOpens
      }
      messageNotice(ZZ) {
        return ZZ.locatorNotice
      }
      openingSelection(ZZ) {
        var fZ;
        const QZ = ZZ.locatorEntries;
        return (null !== (fZ = QZ.find((ZZ => ZZ.locatorEntryArmed))) && void 0 !== fZ ? fZ : QZ[0]).locatorEntryId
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
    const wf = {
        locatorContained: `${WZ}:locatorFlavourContained`,
        locatorEncountered: `${WZ}:locatorFlavourEncountered`,
        locatorUnseen: `${WZ}:locatorFlavourUnseen`
      },
      jf = {
        codexAnyDifficulty: null,
        codexNormalOnly: `${WZ}:locatorAttunedNormal`,
        codexHardOnly: `${WZ}:locatorAttunedHard`
      };

    function Bf() {
      return (0, AZ.jsx)(AZ.Fragment, {
        children: Array.from({
          length: 5
        }, ((ZZ, fZ) => (0, AZ.jsx)("span", {
          className: "LocatorFly",
          children: (0, AZ.jsx)("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
            alt: "",
            draggable: !1
          })
        }, fZ)))
      })
    }

    function ZQ(ZZ) {
      let {
        entry: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, IZ.J)();
      return fZ.locatorEntryArmed ? (0, AZ.jsx)("span", {
        className: "BoardBadge Armed",
        children: QZ(`${WZ}:locatorArmedBadge`)
      }) : fZ.locatorEntryOwned ? (0, AZ.jsx)("span", {
        className: "BoardBadge",
        children: QZ(`${WZ}:locatorOwnedBadge`)
      }) : null
    }

    function fQ(ZZ) {
      let {
        entry: fZ,
        coins: QZ,
        inTile: aZ = !1
      } = ZZ;
      return (0, AZ.jsx)(XZ, {
        itemName: SZ,
        amount: fZ.locatorEntryPrice,
        held: QZ,
        inTile: aZ
      })
    }

    function QQ(ZZ) {
      let {
        view: fZ,
        controller: QZ,
        entry: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, IZ.J)(), GZ = aZ.locatorEntryId, pZ = fZ.locators.locatorEntries.find((ZZ => ZZ.locatorEntryArmed && ZZ !== aZ));
      return (0, AZ.jsxs)("div", {
        className: "BoardActions",
        children: [aZ.locatorEntryArmed && (0, AZ.jsx)(vZ.U, {
          disabled: fZ.pending,
          onClick: () => {
            QZ.act("locatorDisarm", GZ)
          },
          children: sZ(`${WZ}:locatorDisarm`)
        }), aZ.locatorEntryOwned && !aZ.locatorEntryArmed && (0, AZ.jsx)(vZ.d, {
          disabled: fZ.pending,
          onClick: () => {
            QZ.act("locatorArm", GZ)
          },
          children: sZ(`${WZ}:locatorArm`)
        }), !aZ.locatorEntryOwned && (0, AZ.jsxs)("div", {
          className: "LocatorBuy",
          children: [(0, AZ.jsx)(fQ, {
            entry: aZ,
            coins: fZ.locators.locatorCoins
          }), (0, AZ.jsx)(vZ.k, {
            disabled: fZ.locators.locatorCoins < aZ.locatorEntryPrice || fZ.pending,
            onClick: () => {
              QZ.act("locatorBuy", GZ)
            },
            children: sZ(`${WZ}:locatorBuy`)
          })]
        }), pZ && !aZ.locatorEntryArmed && (0, AZ.jsx)("span", {
          className: "BoardHint",
          children: sZ(`${WZ}:locatorReplacesHint`, {
            name: pZ.locatorEntryName
          })
        })]
      })
    }

    function aQ(ZZ) {
      let {
        entry: fZ
      } = ZZ;
      return "locatorUnseen" === fZ.locatorEntryStanding ? (0, AZ.jsx)(eZ, {
        itemName: "Compass"
      }) : (0, AZ.jsx)(MZ, {
        anomalyId: fZ.locatorEntryId,
        caught: "locatorContained" === fZ.locatorEntryStanding
      })
    }

    function sQ(ZZ) {
      let {
        view: fZ,
        controller: QZ,
        entry: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, IZ.J)(), GZ = jf[aZ.locatorEntryDifficulty];
      return (0, AZ.jsxs)("section", {
        className: "BoardDetail",
        children: [(0, AZ.jsxs)("div", {
          className: NZ()("LocatorLabel", {
            Armed: aZ.locatorEntryArmed
          }),
          children: [(0, AZ.jsx)(iZ, {
            icon: (0, AZ.jsx)(aQ, {
              entry: aZ
            }),
            name: sZ(`${WZ}:locatorName`, {
              name: aZ.locatorEntryName
            }),
            children: (0, AZ.jsx)(ZQ, {
              entry: aZ
            })
          }), (0, AZ.jsx)("p", {
            className: "BoardDescription",
            children: sZ(aZ.locatorEntryArmed ? `${WZ}:locatorFlavourArmed` : wf[aZ.locatorEntryStanding])
          }), null !== GZ && (0, AZ.jsx)("p", {
            className: "LocatorAttuned",
            children: sZ(GZ)
          }), (0, AZ.jsx)("p", {
            className: "BoardDescription LocatorUsage",
            children: sZ(`${WZ}:locatorUsage`)
          })]
        }), (0, AZ.jsx)(QQ, {
          view: fZ,
          controller: QZ,
          entry: aZ
        })]
      })
    }

    function GQ(ZZ) {
      let {
        controller: fZ
      } = ZZ;
      const QZ = (0, gZ.k)(lf, fZ.getSnapshot()),
        {
          t: aZ
        } = (0, IZ.J)(),
        sZ = QZ.locators;
      if (null === sZ) return null;
      const GZ = sZ.locatorEntries.find((ZZ => ZZ.locatorEntryId === QZ.selectedId)),
        pZ = QZ.notice;
      return (0, AZ.jsxs)(LZ, {
        open: QZ.open,
        onDismiss: fZ.dismiss,
        title: aZ(`${WZ}:locatorTitle`),
        className: "ContainmentLocatorPanel",
        decor: (0, AZ.jsx)(Bf, {}),
        headerExtra: (0, AZ.jsx)(HZ, {
          coins: sZ.locatorCoins
        }),
        statusRefused: null === pZ || void 0 === pZ ? void 0 : pZ.locatorNoticeRefused,
        status: (0, AZ.jsxs)(AZ.Fragment, {
          children: [(0, AZ.jsx)("span", {
            className: "LocatorKeeperBadge",
            children: aZ(`${WZ}:locatorKeeperName`)
          }), null !== pZ && aZ(`${WZ}:${pZ.locatorNoticeKey}`, {
            name: pZ.locatorNoticeName
          })]
        }),
        children: [(0, AZ.jsx)("div", {
          className: "BoardTiles",
          children: sZ.locatorEntries.map((ZZ => (0, AZ.jsxs)(tZ, {
            icon: (0, AZ.jsx)(aQ, {
              entry: ZZ
            }),
            name: ZZ.locatorEntryName,
            selected: ZZ === GZ,
            locked: !1,
            className: NZ()("LocatorTag", {
              Armed: ZZ.locatorEntryArmed
            }),
            onSelect: () => {
              fZ.select(ZZ.locatorEntryId)
            },
            children: [(0, AZ.jsx)(ZQ, {
              entry: ZZ
            }), !ZZ.locatorEntryOwned && (0, AZ.jsx)(fQ, {
              entry: ZZ,
              coins: sZ.locatorCoins,
              inTile: !0
            })]
          }, ZZ.locatorEntryId)))
        }), (0, AZ.jsx)(sQ, {
          view: QZ,
          controller: fZ,
          entry: GZ
        })]
      })
    }

    function pQ(ZZ) {
      let {
        loadout: fZ,
        codex: QZ,
        locator: aZ
      } = ZZ;
      return (0, AZ.jsxs)(AZ.Fragment, {
        children: [(0, AZ.jsx)(Ff, {
          controller: fZ
        }), (0, AZ.jsx)(jZ, {
          controller: QZ
        }), (0, AZ.jsx)(GQ, {
          controller: aZ
        })]
      })
    }
    var yQ = QZ(45866);
    class rQ {
      constructor(ZZ) {
        this.sendMessageToServer = ZZ, this.replyTimer = null, this.listeners = new Set
      }
      isPending() {
        return null !== this.replyTimer
      }
      send(ZZ, fZ) {
        return !this.isPending() && (this.replyTimer = setTimeout((() => {
          this.replyTimer = null, fZ(), this.notify()
        }), yQ.d), this.sendMessageToServer(ZZ), this.notify(), !0)
      }
      settle() {
        return null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null, !0)
      }
      subscribe(ZZ) {
        return this.listeners.add(ZZ), () => {
          this.listeners.delete(ZZ)
        }
      }
      dispose() {
        this.settle(), this.listeners.clear()
      }
      notify() {
        for (const ZZ of this.listeners) ZZ()
      }
    }
    var NQ = QZ(66410);
    const gQ = new Map([
      ["npc_general", qf],
      ["npc_tentacle_guy", NQ]
    ]);

    function IQ(ZZ) {
      const fZ = gQ.get(ZZ);
      if (void 0 === fZ) return null;
      const QZ = document.createElement("img");
      return QZ.src = fZ, QZ.alt = "", QZ.draggable = !1, QZ.style.imageRendering = "pixelated", QZ
    }
    const CQ = function() {
      let ZZ, fZ = !1,
        QZ = null,
        rZ = null;
      const NZ = [],
        gZ = ZZ => {
          for (const fZ of NZ) fZ !== ZZ && fZ.close();
          (0, yZ.v)()
        },
        IZ = ZZ => {
          ZZ && (0, yZ.k)()
        },
        CZ = new rQ((fZ => {
          ZZ.sendMessageToServer(fZ.messageType, fZ.data)
        })),
        KZ = new vf((ZZ => {
          pZ.l.jI(Kf, ZZ, !0)
        }), gZ, IZ, CZ),
        vZ = new kZ((ZZ => {
          pZ.l.jI(UZ, ZZ, !0)
        }), gZ, IZ),
        uZ = new xf((ZZ => {
          pZ.l.jI(lf, ZZ, !0)
        }), gZ, IZ, CZ);
      NZ.push(KZ, vZ, uZ);
      return {
        onCreate: fZ => {
          ZZ = fZ, QZ = (0, yZ.J)(null, {
            content: (0, aZ.createElement)(pQ, {
              loadout: KZ,
              codex: vZ,
              locator: uZ
            }),
            onClose: () => {
              for (const ZZ of NZ) ZZ.close()
            }
          }), rZ = (0, GZ.f)(IQ)
        },
        onReceivedMessageFromServer: (ZZ, fZ) => {
          "containmentLoadout" === ZZ ? KZ.zC(fZ) : "containmentLoadoutClose" === ZZ ? KZ.isOpen() && (KZ.close(), (0, yZ.i)()) : "containmentCodex" === ZZ ? vZ.zC(fZ) : "containmentLocator" === ZZ && uZ.zC(fZ)
        },
        oC: () => {
          fZ || sZ.e.get("loadingOverlayVisible") || (fZ = !0, ZZ.sendMessageToServer("containmentEntered", null))
        },
        onClose: () => {
          var ZZ, fZ;
          null === (ZZ = QZ) || void 0 === ZZ || ZZ(), QZ = null, null === (fZ = rZ) || void 0 === fZ || fZ(), rZ = null;
          for (const QZ of NZ) QZ.dispose();
          CZ.dispose()
        }
      }
    }
  },
  39598: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      C: () => WZ,
      D: () => iZ,
      G: () => HZ,
      J: () => PZ,
      L: () => tZ,
      O: () => UZ,
      c: () => rZ,
      g: () => eZ,
      k: () => yZ,
      o: () => EZ,
      p: () => SZ,
      s: () => cZ,
      v: () => dZ,
      z: () => XZ
    });
    var aZ = QZ(34);
    const sZ = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      GZ = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      pZ = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      yZ = GZ.filter((ZZ => "docsButton" !== ZZ)),
      rZ = pZ.filter((ZZ => "aiHelperButton" !== ZZ)),
      NZ = "codeEditorTutorials",
      gZ = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      IZ = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let CZ = null,
      KZ = null;
    const vZ = new Set,
      uZ = new Set;
    let qZ = null;
    const zZ = new Set,
      hZ = new Set;

    function oZ() {
      hZ.forEach((ZZ => {
        ZZ()
      }))
    }

    function nZ() {
      if (!CZ) {
        const ZZ = aZ.j.getItem(NZ);
        CZ = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof ZZ && null !== ZZ ? ZZ : {}
        }
      }
      return CZ
    }

    function JZ(ZZ) {
      const fZ = nZ();
      fZ[ZZ] || (CZ = {
        ...fZ,
        [ZZ]: !0
      }, aZ.j.setItem(NZ, CZ))
    }

    function cZ(ZZ) {
      return "docsOverview" === ZZ ? GZ : "aiHelperOverview" === ZZ ? pZ : KZ ? sZ[KZ] : []
    }

    function bZ(ZZ) {
      return ("worldCodeButton" !== ZZ || !nZ().worldCodeIntroShown) && !zZ.has(ZZ)
    }

    function AZ(ZZ) {
      var fZ;
      return (null === (fZ = qZ) || void 0 === fZ ? void 0 : fZ.name) === ZZ ? qZ.stepsDone : vZ
    }

    function WZ(ZZ, fZ) {
      if (! function(ZZ) {
          return qZ ? qZ.name === ZZ : "welcome" === ZZ
        }(ZZ) || !bZ(fZ) || AZ(ZZ).has(fZ)) return !1;
      if (qZ) return !0;
      const QZ = gZ[fZ];
      return QZ ? !nZ()[QZ] || uZ.has(fZ) : !nZ()[IZ[ZZ]]
    }

    function SZ(ZZ) {
      var fZ;
      return null !== (fZ = cZ(ZZ).find((fZ => WZ(ZZ, fZ)))) && void 0 !== fZ ? fZ : null
    }

    function LZ(ZZ) {
      var fZ;
      JZ(IZ[ZZ]), (null === (fZ = qZ) || void 0 === fZ ? void 0 : fZ.name) === ZZ && (qZ = null)
    }

    function eZ(ZZ) {
      const fZ = (qZ ? [qZ.name] : ["welcome", "docsOverview"]).find((fZ => SZ(fZ) === ZZ));
      if (!fZ) return;
      AZ(fZ).add(ZZ);
      const QZ = gZ[ZZ];
      QZ && (JZ(QZ), qZ || uZ.add(ZZ)), null === SZ(fZ) && LZ(fZ), oZ()
    }

    function MZ(ZZ, fZ) {
      const QZ = cZ(ZZ),
        aZ = AZ(ZZ);
      for (let sZ = QZ.indexOf(fZ) - 1; sZ >= 0; sZ--)
        if (aZ.has(QZ[sZ]) && bZ(QZ[sZ])) return QZ[sZ];
      return null
    }

    function XZ(ZZ, fZ) {
      return null !== MZ(ZZ, fZ)
    }

    function dZ(ZZ, fZ) {
      const QZ = MZ(ZZ, fZ);
      QZ && (AZ(ZZ).delete(QZ), oZ())
    }

    function EZ(ZZ) {
      LZ(ZZ), "welcome" === ZZ && cZ("welcome").forEach((ZZ => {
        const fZ = gZ[ZZ];
        fZ && JZ(fZ)
      })), oZ()
    }

    function tZ(ZZ) {
      qZ = {
        name: ZZ,
        stepsDone: new Set
      }, oZ()
    }

    function iZ() {
      (qZ || 0 !== vZ.size || 0 !== uZ.size) && (qZ = null, vZ.clear(), uZ.clear(), oZ())
    }

    function HZ(ZZ, fZ) {
      const QZ = fZ ? ZZ : KZ === ZZ ? null : KZ;
      QZ !== KZ && (KZ = QZ, oZ())
    }

    function PZ(ZZ, fZ) {
      zZ.has(ZZ) === fZ && (fZ ? zZ.delete(ZZ) : zZ.add(ZZ), oZ())
    }

    function UZ(ZZ) {
      return hZ.add(ZZ), () => {
        hZ.delete(ZZ)
      }
    }
  },
  66271: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
  },
  66278: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
  },
  66284: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
  },
  66287: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/brood-father.e48391955a574c1155fa.webp"
  },
  66295: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
  },
  66301: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
  },
  66308: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
  },
  66315: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
  },
  66318: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
  },
  66326: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
  },
  66333: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
  },
  66339: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
  },
  66341: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
  },
  66348: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/hollow-choir.05f9c51994aecece852a.webp"
  },
  66350: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/magma-warden-uncaught.5308736fbb8a503cdfc7.webp"
  },
  66356: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/magma-warden.cc4302a49a39ae962a31.webp"
  },
  66362: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/patient-zero-uncaught.1f9ec012a14c4dbdcc8f.webp"
  },
  66368: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/patient-zero.cc76984bb20e9f9ace76.webp"
  },
  66374: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/siege-engine-uncaught.88e0ad7fec37ba2b4a2e.webp"
  },
  66382: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/siege-engine.b2e2382e415f4ae470ac.webp"
  },
  66391: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/warp-stalker-uncaught.c3b1b82ecb18446b71b0.webp"
  },
  66393: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/warp-stalker.851972c629601b668aa7.webp"
  },
  66410: ZZ => {
    ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);