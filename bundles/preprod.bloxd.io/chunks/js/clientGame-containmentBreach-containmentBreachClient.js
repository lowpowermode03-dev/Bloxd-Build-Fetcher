export const id = 17;
export const ids = [17];
export const modules = {
  66042: (mm, xm, Qm) => {
    var am = {
      "./breach-zero-uncaught.webp": 66047,
      "./breach-zero.webp": 66053,
      "./brood-father-uncaught.webp": 66060,
      "./brood-father.webp": 66062,
      "./carousel-uncaught.webp": 66066,
      "./carousel.webp": 66075,
      "./deadlock-uncaught.webp": 66079,
      "./deadlock.webp": 66085,
      "./doom-warlord-uncaught.webp": 66088,
      "./doom-warlord.webp": 66091,
      "./frost-revenant-uncaught.webp": 66095,
      "./frost-revenant.webp": 66098,
      "./hollow-choir-uncaught.webp": 66107,
      "./hollow-choir.webp": 66113,
      "./magma-warden-uncaught.webp": 66122,
      "./magma-warden.webp": 66128,
      "./patient-zero-uncaught.webp": 66135,
      "./patient-zero.webp": 66140,
      "./siege-engine-uncaught.webp": 66145,
      "./siege-engine.webp": 66150,
      "./warp-stalker-uncaught.webp": 66157,
      "./warp-stalker.webp": 66159
    };

    function Xm(mm) {
      var xm = Om(mm);
      return Qm(xm)
    }

    function Om(mm) {
      if (!Qm.o(am, mm)) {
        var xm = new Error("Cannot find module '" + mm + "'");
        throw xm.code = "MODULE_NOT_FOUND", xm
      }
      return am[mm]
    }
    Xm.keys = function() {
      return Object.keys(am)
    }, Xm.resolve = Om, mm.exports = Xm, Xm.id = 66042
  },
  39792: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => nm
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(1375);

    function nm(mm) {
      let {
        owned: xm,
        total: Qm
      } = mm;
      return Qm <= 1 ? null : (0, Om.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: Qm
        }, ((mm, Qm) => (0, Om.jsx)("span", {
          className: Xm()("TierPip", {
            Filled: Qm < xm
          })
        }, Qm)))
      })
    }
  },
  39508: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => om,
      f: () => Zm,
      i: () => km,
      m: () => bm
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(54),
      nm = Qm(63),
      gm = Qm(1811),
      Ym = Qm(1934),
      cm = Qm(1809),
      Km = Qm(1541),
      ym = Qm(1469),
      em = Qm(39515),
      Fm = Qm(1375);

    function bm(mm) {
      const [xm, Qm] = (0, Om.useState)((() => (0, em.q)(mm)));
      return (0, Om.useEffect)((() => (Qm((0, em.q)(mm)), (0, em.H)((() => {
        Qm((0, em.q)(mm))
      })))), [mm]), xm
    }

    function Vm(mm, xm) {
      "function" === typeof mm ? mm(xm) : mm && (mm.current = xm)
    }

    function Dm(mm) {
      let {
        tutorial: xm,
        step: Qm,
        enabled: am = !0
      } = mm;
      const Xm = bm(xm);
      return am && Xm === Qm
    }

    function um(mm, xm) {
      const Qm = (0, em.s)(mm),
        am = Qm.indexOf(xm);
      return !Qm.slice(am + 1).some((xm => (0, em.z)(mm, xm)))
    }

    function Pm(mm, xm, Qm, am) {
      let {
        tutorial: Xm,
        step: Om,
        waitForClick: nm = !1,
        onPrevious: gm
      } = mm;
      const Ym = xm && (0, em.y)(Xm, Om),
        cm = xm && !um(Xm, Om),
        ym = nm ? am : Qm;
      let Fm = null;
      Ym ? Fm = () => {
        null === gm || void 0 === gm || gm(), (0, em.w)(Xm, Om)
      } : cm && (Fm = () => {
        (0, em.m)(Xm)
      }), (0, Km.w)("popup", null !== ym && void 0 !== ym ? ym : Qm, Fm, xm && null !== ym, null, Ym ? void 0 : "controller:menusSkipTutorial")
    }

    function tm(mm) {
      let {
        tutorial: xm,
        step: Qm,
        text: am,
        waitForClick: Xm = !1,
        onPrevious: Om
      } = mm;
      const {
        t: nm
      } = (0, ym.A)(), gm = um(xm, Qm);
      return (0, Fm.jsxs)(Fm.Fragment, {
        children: [(0, Fm.jsx)("div", {
          className: "TutorialStepText",
          children: am
        }), (0, Fm.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, em.y)(xm, Qm) && (0, Fm.jsx)(Ym.g, {
            className: "TutorialStepButton",
            onClick: () => {
              null === Om || void 0 === Om || Om(), (0, em.w)(xm, Qm)
            },
            children: nm("tutorial:back")
          }), !Xm && (0, Fm.jsx)(Ym.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, em.f)(Qm)
            },
            padDefaultFocus: !0,
            children: nm(gm ? "tutorial:done" : "tutorial:next")
          }), !gm && (0, Fm.jsx)(Ym.g, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, em.m)(xm)
            },
            children: nm("tutorial:skip")
          })]
        })]
      })
    }
    const Jm = 6;

    function Am(mm) {
      let {
        rect: xm,
        margin: Qm
      } = mm;
      const am = Math.max(0, xm.top - Qm),
        Xm = xm.bottom + Qm,
        Om = Math.max(0, xm.left - Qm),
        nm = xm.right + Qm;
      return (0, Fm.jsxs)(Fm.Fragment, {
        children: [(0, Fm.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: am
          }
        }), (0, Fm.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Xm,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, Fm.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: am,
            left: 0,
            width: Om,
            height: Xm - am
          }
        }), (0, Fm.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: am,
            left: nm,
            right: 0,
            height: Xm - am
          }
        })]
      })
    }

    function Zm(mm) {
      let {
        target: xm,
        placement: Qm,
        boxRef: am,
        className: Ym,
        spotlight: Km = !0,
        spotlightMargin: ym = Jm,
        children: em
      } = mm;
      const {
        getArrowProps: bm,
        getTooltipProps: Vm,
        setTooltipRef: Dm,
        setTriggerRef: um,
        update: Pm
      } = (0, gm.d)({
        placement: Qm,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, ym]
      });
      (0, Om.useLayoutEffect)((() => {
        um(xm)
      }), [xm, um]);
      const tm = function(mm, xm) {
        const [Qm, am] = (0, Om.useState)(null);
        return (0, Om.useEffect)((() => {
          if (!xm || !mm) return void am(null);
          let Qm = 0,
            Xm = null;
          const Om = () => {
            const xm = mm.getBoundingClientRect();
            Xm && xm.left === Xm.left && xm.top === Xm.top && xm.width === Xm.width && xm.height === Xm.height || (Xm = xm, am(xm)), Qm = requestAnimationFrame(Om)
          };
          return Om(), () => {
            cancelAnimationFrame(Qm)
          }
        }), [mm, xm]), Qm
      }(xm, Km);
      (0, Om.useEffect)((() => {
        null === Pm || void 0 === Pm || Pm()
      }), [tm, Pm]), (0, Om.useEffect)((() => {
        if (Km || !xm || !Pm) return;
        const mm = new ResizeObserver((() => {
          Pm()
        }));
        return mm.observe(xm), xm.parentElement && mm.observe(xm.parentElement), () => {
          mm.disconnect()
        }
      }), [xm, Km, Pm]), (0, Om.useEffect)((() => {
        Km && (null === xm || void 0 === xm || xm.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [xm, Km]);
      const Zm = (0, Om.useCallback)((mm => {
        Dm(mm), am && (am.current = mm)
      }), [Dm, am]);
      return (0, nm.createPortal)((0, Fm.jsxs)(Fm.Fragment, {
        children: [tm && (0, Fm.jsx)(Am, {
          rect: tm,
          margin: ym
        }), (0, Fm.jsxs)("div", {
          ref: Zm,
          ...Vm({
            className: Xm()("tooltip-container SmallTextLight TutorialStep", Ym)
          }),
          children: [em, (0, Fm.jsx)("div", {
            ...bm({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, cm.o)())
    }
    const km = (0, Om.forwardRef)((function(mm, xm) {
      let {
        placement: Qm = "right",
        children: am,
        ...Xm
      } = mm;
      const nm = Dm(Xm),
        gm = (0, Om.useRef)(null),
        Ym = (0, Om.useRef)(null);
      Pm(Xm, nm, gm, Ym);
      const [cm, Km] = (0, Om.useState)(null), ym = am.ref, em = (0, Om.useCallback)((mm => {
        Ym.current = mm, Km(mm), Vm(xm, mm), Vm(ym, mm)
      }), [xm, ym]);
      return (0, Fm.jsxs)(Fm.Fragment, {
        children: [(0, Om.cloneElement)(am, {
          ref: em
        }), nm && (0, Fm.jsx)(Zm, {
          target: cm,
          placement: Qm,
          boxRef: gm,
          children: (0, Fm.jsx)(tm, {
            ...Xm
          })
        })]
      })
    }));

    function om(mm) {
      const xm = Dm(mm),
        Qm = (0, Om.useRef)(null);
      return Pm(mm, xm, Qm, null), xm ? (0, nm.createPortal)((0, Fm.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, Fm.jsx)("div", {
          ref: Qm,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, Fm.jsx)(tm, {
            ...mm
          })
        })
      }), (0, cm.o)()) : null
    }
  },
  66164: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => am
    });
    class am {
      constructor(mm, xm, Qm) {
        this.LK = mm, this.beforeOpen = xm, this.afterClose = Qm, this.open = !1, this.UF = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.UF && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(mm) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(mm)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.UF = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.UF || (this.snapshot = this.buildSnapshot(), this.LK(this.snapshot))
      }
    }
  },
  66033: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      default: () => yQ
    });
    var am = Qm(54);
    var Xm = Qm(16),
      Om = Qm(2866),
      nm = Qm(23),
      gm = Qm(5094),
      Ym = Qm(1349),
      cm = Qm.n(Ym),
      Km = Qm(1920),
      ym = Qm(1469),
      em = Qm(7663),
      Fm = Qm(1955),
      bm = Qm(1934),
      Vm = Qm(2873),
      Dm = Qm(1809),
      um = Qm(2653),
      Pm = Qm(2762),
      tm = Qm(123);
    const Jm = Qm(66042),
      Am = Object.fromEntries(Jm.keys().map((mm => [mm.replace(/^\.\/(.*)\.webp$/, "$1"), Jm(mm)]))),
      Zm = new Set;

    function km(mm, xm) {
      const Qm = xm ? mm : `${mm}-uncaught`,
        am = (0, tm.b)(Am, Qm);
      return void 0 !== am || Zm.has(Qm) || (Zm.add(Qm), console.warn(`Containment Breach has no mugshot ${Qm}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), am
    }
    var om = Qm(1375);
    const Sm = "containmentBreach",
      Tm = "Gold Coin";

    function rm(mm) {
      let {
        open: xm,
        onDismiss: Qm,
        title: am,
        className: Xm,
        decor: Om,
        headerExtra: nm,
        status: gm,
        statusRefused: Ym = !1,
        children: Km
      } = mm;
      const ym = `${Xm}Title`;
      return (0, om.jsx)(em.e, {
        show: xm,
        close: Qm,
        togglePointerLock: !1,
        className: "ContainmentBoardOverlay",
        children: (0, om.jsxs)("section", {
          className: cm()("ContainmentBoardPanel", Xm),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": ym,
          children: [Om && (0, om.jsx)("div", {
            className: "BoardDecor",
            "aria-hidden": "true",
            children: Om
          }), (0, om.jsxs)("header", {
            className: "BoardHeader",
            children: [(0, om.jsx)("h2", {
              id: ym,
              className: "VisuallyHidden",
              children: am
            }), nm, (0, om.jsx)(bm.h, {
              onClick: Qm
            })]
          }), (0, om.jsx)("div", {
            className: "BoardBody",
            children: Km
          }), void 0 !== gm && (0, om.jsx)("footer", {
            className: cm()("BoardStatus", {
              Refused: Ym
            }),
            children: gm
          })]
        })
      })
    }

    function dm(mm) {
      let {
        itemName: xm
      } = mm;
      return (0, om.jsx)(Vm.d, {
        itemName: xm,
        amount: 0
      })
    }

    function sm(mm) {
      let {
        anomalyId: xm,
        caught: Qm
      } = mm;
      const Xm = (0, am.useRef)(null);
      return (0, Fm.c)(Xm, !Qm), (0, om.jsx)("span", {
        ref: Xm,
        className: cm()("BoardMugshot", {
          Uncaught: !Qm
        }),
        children: (0, om.jsx)("img", {
          src: km(xm, Qm),
          alt: "",
          draggable: !1
        })
      })
    }

    function Gm(mm) {
      let {
        itemName: xm,
        amount: Qm,
        held: am,
        inTile: Xm = !1
      } = mm;
      return (0, om.jsx)(Dm.g, {
        delayShow: 200,
        hoverOnly: Xm,
        placement: "top",
        tooltipClassName: "BoardChipTooltipBox",
        tooltipInner: (0, om.jsx)(hm, {
          itemName: xm,
          amount: Qm,
          held: am
        }),
        children: (0, om.jsxs)("span", {
          className: cm()("BoardChip", {
            Short: void 0 !== am && am < Qm
          }),
          children: [(0, om.jsx)("span", {
            className: "BoardChipIcon",
            children: (0, om.jsx)(dm, {
              itemName: xm
            })
          }), Qm.toLocaleString()]
        })
      })
    }
    const fm = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;

    function hm(mm) {
      var xm;
      let {
        itemName: Qm,
        amount: am,
        held: Xm
      } = mm;
      const {
        t: Om
      } = (0, ym.A)(), nm = (0, Pm.h)("itemInfo", (mm => mm[Qm])), {
        lore: gm,
        droppedBy: Ym
      } = function(mm) {
        if ("string" !== typeof mm) return {
          lore: mm,
          droppedBy: null
        };
        const xm = fm.exec(mm);
        return null === xm ? {
          lore: mm,
          droppedBy: null
        } : {
          lore: "" === xm[1] ? void 0 : xm[1],
          droppedBy: xm[2]
        }
      }(null === nm || void 0 === nm ? void 0 : nm.description);
      return (0, om.jsxs)("div", {
        className: "BoardChipTooltip",
        children: [(0, om.jsxs)("div", {
          className: "BoardChipTooltipHeader",
          children: [(0, om.jsx)("span", {
            className: "BoardChipTooltipIcon",
            children: (0, om.jsx)(dm, {
              itemName: Qm
            })
          }), (0, om.jsx)(um.b, {
            text: null !== (xm = null === nm || void 0 === nm ? void 0 : nm.displayName) && void 0 !== xm ? xm : Qm,
            className: "BoardChipTooltipName"
          })]
        }), (void 0 !== gm || null !== Ym) && (0, om.jsxs)("div", {
          className: "BoardChipTooltipBody",
          children: [void 0 !== gm && (0, om.jsx)(um.b, {
            text: gm,
            className: "BoardChipTooltipDescription"
          }), null !== Ym && (0, om.jsxs)("span", {
            className: "BoardChipTooltipSource",
            children: [(0, om.jsx)("span", {
              className: "BoardChipTooltipLabel",
              children: Om(`${Sm}:chipDroppedBy`)
            }), Ym]
          })]
        }), void 0 !== Xm && (0, om.jsxs)("div", {
          className: cm()("BoardChipTooltipHeld", {
            Short: Xm < am
          }),
          children: [(0, om.jsx)("span", {
            className: "BoardChipTooltipLabel",
            children: Om(`${Sm}:chipYouHave`)
          }), (0, om.jsxs)("span", {
            className: "BoardChipTooltipCount",
            children: [(0, om.jsx)("span", {
              className: "BoardChipTooltipHeldAmount",
              children: Xm.toLocaleString()
            }), ` / ${am.toLocaleString()}`]
          }), (0, om.jsx)("span", {
            className: "BoardChipTooltipMeter",
            children: (0, om.jsx)("span", {
              style: {
                width: (am > 0 ? 100 * Math.min(1, Xm / am) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function Um(mm) {
      let {
        icon: xm,
        name: Qm,
        selected: am,
        locked: Xm,
        className: Om,
        buttonRef: nm,
        onSelect: gm,
        children: Ym
      } = mm;
      return (0, om.jsxs)("button", {
        ref: nm,
        type: "button",
        className: cm()("BoardTile", Om, {
          Selected: am,
          Locked: Xm
        }),
        onClick: gm,
        children: [(0, om.jsx)("span", {
          className: "BoardTileIcon",
          children: xm
        }), (0, om.jsx)("span", {
          className: "BoardTileName",
          children: Qm
        }), Ym]
      })
    }

    function Nm(mm) {
      let {
        icon: xm,
        name: Qm,
        children: am
      } = mm;
      return (0, om.jsxs)("header", {
        className: "BoardDetailHeader",
        children: [(0, om.jsx)("span", {
          className: "BoardDetailIcon",
          children: xm
        }), (0, om.jsxs)("div", {
          className: "BoardDetailHeading",
          children: [(0, om.jsx)("h3", {
            children: Qm
          }), (0, om.jsx)("span", {
            className: "BoardDetailStatus",
            children: am
          })]
        })]
      })
    }

    function wm(mm) {
      let {
        coins: xm,
        children: Qm
      } = mm;
      return (0, om.jsxs)("div", {
        className: "BoardWallet",
        children: [(0, om.jsx)(Gm, {
          itemName: Tm,
          amount: xm
        }), Qm]
      })
    }
    var Im = Qm(66164);
    const Em = "containmentCodexView";
    class Bm extends Im.d {
      constructor() {
        super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = mm => {
          this.selectedId = mm, this.emit()
        }
      }
      Dy(mm) {
        this.entries = mm.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
      }
      buildSnapshot() {
        return {
          open: this.open,
          entries: this.entries,
          selectedId: this.selectedId
        }
      }
    }
    const pm = {
        codexAnyDifficulty: `${Sm}:codexNeedsAny`,
        codexNormalOnly: `${Sm}:codexNeedsNormal`,
        codexHardOnly: `${Sm}:codexNeedsHard`
      },
      lm = {
        codexContained: "Contained",
        codexEncountered: "Sighted",
        codexUnidentified: "Unknown"
      },
      Mm = {
        codexContained: `${Sm}:codexContainedBadge`,
        codexEncountered: `${Sm}:codexEncounteredBadge`,
        codexUnidentified: `${Sm}:codexUnidentifiedBadge`
      },
      im = ["94%", "81%", "88%", "46%", "72%"];

    function Wm(mm) {
      let {
        entry: xm
      } = mm;
      const {
        t: Qm
      } = (0, ym.A)();
      return (0, om.jsx)("span", {
        className: cm()("BoardBadge", lm[xm.codexEntryState]),
        children: Qm(Mm[xm.codexEntryState])
      })
    }

    function jm(mm) {
      const {
        t: xm
      } = (0, ym.A)();
      return "codexUnidentified" === mm.codexEntryState ? xm(`${Sm}:codexUnidentifiedName`) : mm.codexEntryName
    }

    function qm(mm) {
      let {
        entry: xm
      } = mm;
      return "codexUnidentified" === xm.codexEntryState ? (0, om.jsx)(dm, {
        itemName: "Book"
      }) : (0, om.jsxs)("span", {
        className: "CodexPhoto",
        children: [(0, om.jsx)(sm, {
          anomalyId: xm.codexEntryId,
          caught: "codexContained" === xm.codexEntryState
        }), (0, om.jsx)("img", {
          className: "CodexPaperclip",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        })]
      })
    }

    function zm(mm) {
      let {
        entry: xm,
        selected: Qm,
        onSelect: am
      } = mm;
      const Xm = "codexUnidentified" === xm.codexEntryState;
      return (0, om.jsxs)(Um, {
        icon: (0, om.jsx)(qm, {
          entry: xm
        }),
        name: jm(xm),
        selected: Qm,
        locked: Xm,
        className: cm()("CodexFolder", lm[xm.codexEntryState]),
        onSelect: () => {
          am(xm.codexEntryId)
        },
        children: [!Xm && (0, om.jsx)(Wm, {
          entry: xm
        }), Xm && (0, om.jsx)("img", {
          className: "CodexSeal",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        })]
      })
    }

    function Lm(mm) {
      let {
        count: xm
      } = mm;
      const Qm = [];
      for (let am = Math.min(xm, 25); am > 0; am -= 5) Qm.push(Math.min(am, 5));
      return (0, om.jsx)("span", {
        className: "CodexTallyMarks",
        "aria-hidden": "true",
        children: Qm.map(((mm, xm) => (0, om.jsx)("span", {
          className: cm()("CodexTallyGroup", {
            Gate: 5 === mm
          }),
          children: Array.from({
            length: Math.min(mm, 4)
          }, ((mm, xm) => (0, om.jsx)("span", {
            className: "CodexTallyMark"
          }, xm)))
        }, xm)))
      })
    }

    function Cm(mm) {
      let {
        contained: xm,
        total: Qm
      } = mm;
      const {
        t: am
      } = (0, ym.A)();
      return (0, om.jsxs)("div", {
        className: "CodexProgress",
        children: [am(`${Sm}:codexProgress`, {
          contained: String(xm),
          total: String(Qm)
        }), (0, om.jsx)("span", {
          className: "CodexProgressMeter",
          children: (0, om.jsx)("span", {
            style: {
              width: xm / Qm * 100 + "%"
            }
          })
        })]
      })
    }

    function Rm(mm) {
      let {
        entry: xm,
        fileNumber: Qm
      } = mm;
      const {
        t: am
      } = (0, ym.A)(), Xm = "codexContained" === xm.codexEntryState;
      return (0, om.jsx)("section", {
        className: "BoardDetail",
        children: (0, om.jsxs)("article", {
          className: cm()("CodexDossier", lm[xm.codexEntryState]),
          children: [(0, om.jsx)("span", {
            className: "CodexFileNumber",
            children: am(`${Sm}:codexFileNumber`, {
              number: String(Qm).padStart(3, "0")
            })
          }), (0, om.jsx)(Nm, {
            icon: (0, om.jsx)(qm, {
              entry: xm
            }),
            name: jm(xm),
            children: (0, om.jsx)(Wm, {
              entry: xm
            })
          }), Xm && (0, om.jsxs)(om.Fragment, {
            children: [(0, om.jsx)("p", {
              className: "BoardDescription",
              children: xm.codexEntryLore
            }), (0, om.jsxs)("p", {
              className: "CodexTally",
              children: [am(`${Sm}:codexContainments`, {
                count: String(xm.codexEntryContainedCount)
              }), (0, om.jsx)(Lm, {
                count: xm.codexEntryContainedCount
              })]
            }), (0, om.jsx)("span", {
              className: "CodexClosedStamp",
              "aria-hidden": "true",
              children: am(`${Sm}:codexContainedBadge`)
            })]
          }), !Xm && (0, om.jsxs)(om.Fragment, {
            children: [(0, om.jsxs)("div", {
              className: "CodexRedaction",
              children: [im.map((mm => (0, om.jsx)("span", {
                className: "CodexRedactedLine",
                style: {
                  width: mm
                }
              }, mm))), (0, om.jsx)("p", {
                className: "CodexRedacted",
                children: am(`${Sm}:codexRedacted`)
              })]
            }), "" !== xm.codexEntryHint && (0, om.jsxs)("aside", {
              className: "CodexNote",
              children: [(0, om.jsx)("h4", {
                children: am(`${Sm}:codexHintLabel`)
              }), (0, om.jsx)("p", {
                children: xm.codexEntryHint
              })]
            }), (0, om.jsx)("p", {
              className: "CodexClearance",
              children: am(pm[xm.codexEntryDifficulty])
            })]
          })]
        })
      })
    }

    function Hm(mm) {
      let {
        controller: xm
      } = mm;
      const Qm = (0, Km.h)(Em, xm.getSnapshot()),
        {
          t: am
        } = (0, ym.A)();
      if (0 === Qm.entries.length) return null;
      const Xm = Qm.entries.find((mm => mm.codexEntryId === Qm.selectedId)),
        Om = Qm.entries.filter((mm => "codexContained" === mm.codexEntryState)).length,
        nm = Qm.entries.map((mm => mm.codexEntryId)).sort().indexOf(Xm.codexEntryId) + 1;
      return (0, om.jsxs)(rm, {
        open: Qm.open,
        onDismiss: xm.dismiss,
        title: am(`${Sm}:codexTitle`),
        className: "ContainmentCodexPanel",
        headerExtra: (0, om.jsx)(Cm, {
          contained: Om,
          total: Qm.entries.length
        }),
        children: [(0, om.jsx)("div", {
          className: "BoardTiles",
          children: Qm.entries.map((mm => (0, om.jsx)(zm, {
            entry: mm,
            selected: mm === Xm,
            onSelect: xm.select
          }, mm.codexEntryId)))
        }), (0, om.jsx)(Rm, {
          entry: Xm,
          fileNumber: nm
        })]
      })
    }
    var mx = Qm(135),
      xx = Qm(39792);
    class Qx extends Im.d {
      constructor(mm, xm, Qm, am, Xm, Om) {
        super(mm, xm, Qm), this.requests = am, this.toRequest = Xm, this.predict = Om, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = mm => {
          this.selectedId = mm, this.emit()
        }, this.act = (mm, xm) => {
          if (!this.open || null === this.board || !this.requests.send(this.toRequest(mm, xm), this.rollBack)) return;
          const Qm = this.predict(this.board, mm, xm);
          null !== Qm && (this.board = Qm.board, this.notice = Qm.notice, this.emit())
        }, this.rollBack = () => {
          this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
        }, this.unsubscribeRequests = am.subscribe((() => {
          this.emit()
        }))
      }
      Dy(mm) {
        const xm = this.messageOpens(mm);
        if (xm && this.open) return this.board === this.confirmed && (this.board = mm), this.confirmed = mm, void this.emit();
        this.board = mm, this.confirmed = mm;
        const Qm = this.requests.settle();
        if (xm) return this.notice = null, this.selectedId = this.openingSelection(mm), void this.show();
        const am = this.messageNotice(mm);
        (null !== am || Qm) && (this.notice = am), this.emit()
      }
      dispose() {
        this.unsubscribeRequests(), super.dispose()
      }
      onClosed() {
        this.notice = null
      }
    }

    function ax(mm, xm) {
      return mm.loadoutCoins >= xm.loadoutCostCoins && xm.loadoutCostParts.every((xm => function(mm, xm) {
        return Xx(mm, xm).loadoutHeldPartAmount
      }(mm, xm.loadoutPartCurrency) >= xm.loadoutPartAmount))
    }

    function Xx(mm, xm) {
      return mm.loadoutHeldParts.find((mm => mm.loadoutHeldPartCurrency === xm))
    }

    function Ox(mm, xm) {
      return mm.loadoutSlots.find((mm => mm.loadoutSlotKind === xm))
    }

    function nx(mm) {
      return mm.loadoutPerks.filter((mm => mm.loadoutPerkEquipped)).length >= mm.loadoutMaxPerks
    }

    function gx(mm, xm, Qm) {
      for (const Xm of mm.loadoutSlots) {
        const am = Xm.loadoutSlotOptions.find((mm => mm.loadoutOptionId === Qm));
        if (am) return "loadoutArmour" === Xm.loadoutSlotKind ? vx(mm, Xm, am, xm) : Yx(mm, Xm, am, xm)
      }
      const am = mm.loadoutPerks.find((mm => mm.loadoutPerkId === Qm));
      return am ? function(mm, xm, Qm) {
        const am = xm.loadoutPerkOwned,
          Xm = xm.loadoutPerkEquipped,
          Om = xm.loadoutPerkName,
          nm = nx(mm);
        if ("loadoutUnlock" === Qm) {
          if (am || !ax(mm, xm.loadoutPerkCost)) return null;
          const Qm = {
            ...xm,
            loadoutPerkOwned: !0,
            loadoutPerkEquipped: !nm
          };
          return {
            board: Kx(yx(mm, xm.loadoutPerkCost), Qm),
            notice: ex(nm ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", Om)
          }
        }
        if ("loadoutUpgrade" === Qm || !am || "loadoutEquip" === Qm === Xm || !Xm && nm) return null;
        return {
          board: Kx(mm, {
            ...xm,
            loadoutPerkEquipped: !Xm
          }),
          notice: ex(Xm ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", Om)
        }
      }(mm, am, xm) : null
    }

    function Yx(mm, xm, Qm, am) {
      const Xm = Qm.loadoutOptionOwnedTier,
        Om = Qm.loadoutOptionName;
      if ("loadoutEquip" === am) return 0 === Xm ? null : {
        board: cx(mm, xm, Qm.loadoutOptionId, null),
        notice: ex("loadoutNoticeEquipped", Om)
      };
      const nm = "loadoutUnlock" === am;
      if (nm && 0 !== Xm || "loadoutUpgrade" === am && (0 === Xm || Xm >= Qm.loadoutOptionTiers.length) || "loadoutUnequip" === am) return null;
      const gm = Qm.loadoutOptionTiers[Xm].loadoutTierCost;
      if (!ax(mm, gm)) return null;
      const Ym = {
          ...Qm,
          loadoutOptionOwnedTier: Xm + 1
        },
        cm = nm ? Qm.loadoutOptionId : xm.loadoutSlotEquippedId;
      return {
        board: cx(yx(mm, gm), xm, cm, Ym),
        notice: nm ? ex("loadoutNoticeUnlocked", Om) : ex("loadoutNoticeUpgraded", Om, Xm + 1)
      }
    }

    function vx(mm, xm, Qm, am) {
      const Xm = Qm.loadoutOptionOwnedTier > 0,
        Om = Qm.loadoutOptionName;
      if ("loadoutEquip" === am && Xm) return {
        board: cx(mm, xm, Qm.loadoutOptionId, null),
        notice: ex("loadoutNoticeEquipped", Om)
      };
      const nm = Qm.loadoutOptionTiers[0].loadoutTierCost;
      return "loadoutUnlock" !== am || Xm || !ax(mm, nm) ? null : {
        board: cx(yx(mm, nm), xm, Qm.loadoutOptionId, {
          ...Qm,
          loadoutOptionOwnedTier: 1
        }),
        notice: ex("loadoutNoticeUnlocked", Om)
      }
    }

    function cx(mm, xm, Qm, am) {
      const Xm = {
        ...xm,
        loadoutSlotEquippedId: Qm,
        loadoutSlotOptions: xm.loadoutSlotOptions.map((mm => null !== am && mm.loadoutOptionId === am.loadoutOptionId ? am : mm))
      };
      return {
        ...mm,
        loadoutSlots: mm.loadoutSlots.map((mm => mm === xm ? Xm : mm))
      }
    }

    function Kx(mm, xm) {
      return {
        ...mm,
        loadoutPerks: mm.loadoutPerks.map((mm => mm.loadoutPerkId === xm.loadoutPerkId ? xm : mm))
      }
    }

    function yx(mm, xm) {
      return {
        ...mm,
        loadoutCoins: mm.loadoutCoins - xm.loadoutCostCoins,
        loadoutHeldParts: mm.loadoutHeldParts.map((mm => {
          const Qm = xm.loadoutCostParts.find((xm => xm.loadoutPartCurrency === mm.loadoutHeldPartCurrency));
          return Qm ? {
            ...mm,
            loadoutHeldPartAmount: mm.loadoutHeldPartAmount - Qm.loadoutPartAmount
          } : mm
        }))
      }
    }

    function ex(mm, xm) {
      return {
        loadoutNoticeKey: mm,
        loadoutNoticeRefused: !1,
        loadoutNoticeName: xm,
        loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
      }
    }
    const Fx = "containmentLoadoutView";
    class bx extends Qx {
      constructor(mm, xm, Qm, am) {
        super(mm, xm, Qm, am, ((mm, xm) => ({
          messageType: "containmentLoadoutAction",
          data: {
            loadoutAction: mm,
            loadoutOptionId: xm
          }
        })), gx), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = mm => {
          this.slot = mm, this.selectedId = Vx(this.board, mm), this.emit()
        }
      }
      messageOpens(mm) {
        return mm.loadoutMessageOpens
      }
      messageNotice(mm) {
        return mm.loadoutNotice
      }
      openingSelection(mm) {
        return Vx(mm, this.slot)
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

    function Vx(mm, xm) {
      if ("loadoutPerks" === xm) {
        var Qm;
        const xm = mm.loadoutPerks;
        return (null !== (Qm = xm.find((mm => mm.loadoutPerkEquipped))) && void 0 !== Qm ? Qm : xm[0]).loadoutPerkId
      }
      return Ox(mm, xm).loadoutSlotEquippedId
    }
    const Dx = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
    var ux = Qm(39508),
      Px = Qm(1541);
    const tx = {
        loadoutPrimary: `${Sm}:loadoutSlotPrimary`,
        loadoutSecondary: `${Sm}:loadoutSlotSecondary`,
        loadoutOffensive: `${Sm}:loadoutSlotOffensive`,
        loadoutSelfHelp: `${Sm}:loadoutSlotSelfHelp`,
        loadoutArmour: `${Sm}:loadoutSlotArmour`,
        loadoutPerks: `${Sm}:loadoutSlotPerks`
      },
      Jx = {
        section: "right",
        wF: "bottom",
        act: "top"
      },
      Ax = (0, am.createContext)({
        step: null,
        targetRef: () => {}
      });

    function Zx() {
      const {
        step: mm,
        targetRef: xm
      } = (0, am.useContext)(Ax);
      return (Qm, am) => (null === mm || void 0 === mm ? void 0 : mm.kind) === Qm && mm.id === am ? xm : void 0
    }

    function kx(mm, xm) {
      const Qm = xm.loadoutTargetId;
      if ("loadoutPerks" === xm.loadoutTargetSection) {
        const xm = mm.loadoutPerks.find((mm => mm.loadoutPerkId === Qm));
        return {
          name: xm.loadoutPerkName,
          owned: xm.loadoutPerkOwned,
          equipped: xm.loadoutPerkEquipped
        }
      }
      const am = Ox(mm, xm.loadoutTargetSection),
        Xm = am.loadoutSlotOptions.find((mm => mm.loadoutOptionId === Qm));
      return {
        name: Xm.loadoutOptionName,
        owned: Xm.loadoutOptionOwnedTier > 0,
        equipped: am.loadoutSlotEquippedId === Qm
      }
    }

    function ox(mm, xm, Qm, am) {
      const [Xm, Om] = mm(`${Sm}:${xm}`, {
        [Qm]: "\x01"
      }).split("\x01");
      return (0, om.jsxs)(om.Fragment, {
        children: [Xm, (0, om.jsx)("span", {
          className: "LoadoutWalkthroughName",
          children: am
        }), Om]
      })
    }

    function Sx(mm) {
      let {
        view: xm,
        onDismiss: Qm,
        children: Xm
      } = mm;
      const {
        t: Om
      } = (0, ym.A)(), nm = xm.loadout, gm = xm.open ? nm.loadoutWalkthrough.map((mm => ({
        target: mm,
        info: kx(nm, mm)
      }))).find((mm => {
        let {
          info: xm
        } = mm;
        return !xm.equipped
      })) : void 0;
      let Ym = null,
        cm = null;
      if (void 0 !== gm) {
        const {
          target: mm,
          info: Qm
        } = gm;
        xm.slot !== mm.loadoutTargetSection ? (Ym = {
          kind: "section",
          id: mm.loadoutTargetSection
        }, cm = ox(Om, "loadoutWalkthroughSection", "section", Om(tx[mm.loadoutTargetSection]))) : xm.selectedId !== mm.loadoutTargetId ? (Ym = {
          kind: "wF",
          id: mm.loadoutTargetId
        }, cm = ox(Om, "loadoutWalkthroughPick", "name", Qm.name)) : (Ym = {
          kind: "act",
          id: mm.loadoutTargetId
        }, cm = ox(Om, Qm.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", Qm.name))
      }
      const Km = null === Ym ? null : function(mm) {
          return `${mm.kind}:${mm.id}`
        }(Ym),
        [em, Fm] = (0, am.useState)(null),
        bm = (0, am.useCallback)((mm => {
          Fm((xm => null !== mm ? {
            key: Km,
            node: mm
          } : (null === xm || void 0 === xm ? void 0 : xm.key) === Km ? null : xm))
        }), [Km]),
        Vm = null !== Km && (null === em || void 0 === em ? void 0 : em.key) === Km ? em.node : null;
      return (0, om.jsxs)(Ax.Provider, {
        value: {
          step: Ym,
          targetRef: bm
        },
        children: [Xm, null !== Ym && null !== Vm && (0, om.jsx)(Tx, {
          target: Vm,
          placement: Jx[Ym.kind],
          onDismiss: Qm,
          children: cm
        }, Km)]
      })
    }

    function Tx(mm) {
      let {
        target: xm,
        placement: Qm,
        onDismiss: Xm,
        children: Om
      } = mm;
      const {
        t: nm
      } = (0, ym.A)(), gm = (0, am.useRef)(xm);
      return gm.current = xm, (0, Px.w)("popup", gm, Xm), (0, om.jsxs)(ux.f, {
        target: xm,
        placement: Qm,
        className: "LoadoutWalkthroughStep",
        spotlightMargin: 10,
        children: [(0, om.jsxs)("div", {
          className: "LoadoutWalkthroughHeader",
          children: [(0, om.jsx)("img", {
            className: "LoadoutWalkthroughPortrait",
            src: Dx,
            alt: "",
            draggable: !1
          }), (0, om.jsx)("span", {
            className: "LoadoutWalkthroughSpeaker",
            children: nm(`${Sm}:operatorName`)
          }), (0, om.jsx)(bm.h, {
            onClick: Xm,
            ariaLabel: nm(`${Sm}:loadoutWalkthroughClose`),
            padIgnore: !0
          })]
        }), (0, om.jsx)("p", {
          className: "LoadoutWalkthroughText",
          children: Om
        })]
      })
    }
    const rx = new Set(["loadoutStatReload", "loadoutStatResupply"]);

    function dx(mm) {
      let {
        cost: xm,
        loadout: Qm
      } = mm;
      const {
        t: am
      } = (0, ym.A)();
      return xm.loadoutCostCoins <= 0 && 0 === xm.loadoutCostParts.length ? (0, om.jsx)("span", {
        className: "LoadoutCost",
        children: am(`${Sm}:loadoutFree`)
      }) : (0, om.jsxs)("span", {
        className: "LoadoutCost",
        children: [xm.loadoutCostCoins > 0 && (0, om.jsx)(Gm, {
          itemName: Tm,
          amount: xm.loadoutCostCoins,
          held: Qm.loadoutCoins
        }), xm.loadoutCostParts.map((mm => {
          const xm = Xx(Qm, mm.loadoutPartCurrency);
          return (0, om.jsx)(Gm, {
            itemName: xm.loadoutHeldPartItem,
            amount: mm.loadoutPartAmount,
            held: xm.loadoutHeldPartAmount
          }, mm.loadoutPartCurrency)
        }))]
      })
    }
    const sx = {
      loadoutStatFireRate: `${Sm}:loadoutUnitPerMinute`,
      loadoutStatReload: `${Sm}:loadoutUnitSeconds`,
      loadoutStatResupply: `${Sm}:loadoutUnitSeconds`
    };

    function Gx(mm) {
      return "loadoutStatPotency" === mm.loadoutStatKind ? (0, mx.w)(mm.loadoutStatValue) : String(mm.loadoutStatValue)
    }

    function fx(mm) {
      var xm;
      let {
        option: Qm
      } = mm;
      const {
        t: am
      } = (0, ym.A)(), Xm = Qm.loadoutOptionTiers, Om = null === (xm = Xm[0]) || void 0 === xm ? void 0 : xm.loadoutTierStats.map((mm => mm.loadoutStatKind));
      if (!Om || 0 === Om.length) return null;
      const nm = Qm.loadoutOptionOwnedTier,
        gm = (mm, xm) => {
          var Qm;
          return null === (Qm = Xm[mm]) || void 0 === Qm ? void 0 : Qm.loadoutTierStats.find((mm => mm.loadoutStatKind === xm))
        };
      return (0, om.jsxs)("table", {
        className: "LoadoutTierTable",
        children: [(0, om.jsx)("thead", {
          children: (0, om.jsxs)("tr", {
            children: [(0, om.jsx)("th", {}), Xm.map(((mm, xm) => (0, om.jsx)("th", {
              className: cm()({
                Current: xm + 1 === nm,
                Next: xm === nm
              }),
              children: am(`${Sm}:loadoutTier`, {
                tier: (0, mx.w)(xm + 1)
              })
            }, xm)))]
          })
        }), (0, om.jsx)("tbody", {
          children: Om.map((mm => {
            const xm = sx[mm];
            return (0, om.jsxs)("tr", {
              children: [(0, om.jsxs)("th", {
                scope: "row",
                children: [am(`${Sm}:${mm}`), xm && (0, om.jsx)("span", {
                  className: "LoadoutStatUnit",
                  children: am(xm)
                })]
              }), Xm.map(((xm, Qm) => {
                const am = gm(Qm, mm),
                  Xm = Qm > 0 ? gm(Qm - 1, mm) : void 0,
                  Om = am && Xm ? am.loadoutStatValue - Xm.loadoutStatValue : 0,
                  Ym = rx.has(mm) ? Om < 0 : Om > 0,
                  Km = Qm === nm;
                return (0, om.jsxs)("td", {
                  className: cm()({
                    Current: Qm + 1 === nm,
                    Next: Km,
                    Gain: Ym,
                    Owned: Qm < nm
                  }),
                  children: [Km && Ym && (0, om.jsx)("span", {
                    className: "LoadoutGainArrow",
                    "aria-hidden": "true",
                    children: Om < 0 ? "\u25bc" : "\u25b2"
                  }), am ? Gx(am) : "-"]
                }, Qm)
              }))]
            }, mm)
          }))
        })]
      })
    }

    function hx(mm) {
      let {
        view: xm,
        controller: Qm,
        slot: am,
        option: Xm
      } = mm;
      const {
        t: Om
      } = (0, ym.A)(), nm = xm.loadout, gm = Xm.loadoutOptionOwnedTier, Ym = Xm.loadoutOptionTiers.length, cm = am.loadoutSlotEquippedId === Xm.loadoutOptionId, Km = gm < Ym ? Xm.loadoutOptionTiers[gm].loadoutTierCost : null, em = null !== Km && ax(nm, Km), Fm = Xm.loadoutOptionId, Vm = Zx();
      return (0, om.jsxs)(om.Fragment, {
        children: [(0, om.jsx)(Nx, {
          icon: Xm.loadoutOptionIcon,
          name: Xm.loadoutOptionName,
          status: 0 === gm ? Om(`${Sm}:loadoutLocked`) : Ym > 1 ? Om(`${Sm}:loadoutTier`, {
            tier: (0, mx.w)(gm)
          }) : null,
          locked: 0 === gm,
          equipped: cm
        }), (0, om.jsx)("p", {
          className: "BoardDescription",
          children: Xm.loadoutOptionDescription
        }), (0, om.jsx)(fx, {
          option: Xm
        }), (0, om.jsxs)("div", {
          ref: Vm("act", Fm),
          className: "BoardActions",
          children: [null !== Km && (0, om.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, om.jsx)(dx, {
              cost: Km,
              loadout: nm
            }), (0, om.jsx)(bm.l, {
              disabled: !em || xm.pending,
              onClick: () => {
                Qm.act(0 === gm ? "loadoutUnlock" : "loadoutUpgrade", Fm)
              },
              children: 0 === gm ? Om(`${Sm}:loadoutUnlock`) : Om(`${Sm}:loadoutUpgrade`, {
                tier: (0, mx.w)(gm + 1)
              })
            })]
          }), null === Km && Ym > 1 && (0, om.jsx)("span", {
            className: "BoardHint",
            children: Om(`${Sm}:loadoutMaxed`)
          }), gm > 0 && !cm && (0, om.jsx)(bm.f, {
            disabled: xm.pending,
            onClick: () => {
              Qm.act("loadoutEquip", Fm)
            },
            children: Om(`${Sm}:loadoutEquip`)
          })]
        })]
      })
    }

    function Ux(mm) {
      let {
        view: xm,
        controller: Qm,
        perk: am
      } = mm;
      const {
        t: Xm
      } = (0, ym.A)(), Om = xm.loadout, nm = nx(Om), gm = am.loadoutPerkId, Ym = Zx();
      return (0, om.jsxs)(om.Fragment, {
        children: [(0, om.jsx)(Nx, {
          icon: am.loadoutPerkIcon,
          name: am.loadoutPerkName,
          status: am.loadoutPerkOwned ? null : Xm(`${Sm}:loadoutLocked`),
          locked: !am.loadoutPerkOwned,
          equipped: am.loadoutPerkEquipped
        }), (0, om.jsx)("p", {
          className: "BoardDescription",
          children: am.loadoutPerkDescription
        }), (0, om.jsxs)("div", {
          ref: Ym("act", gm),
          className: "BoardActions",
          children: [!am.loadoutPerkOwned && (0, om.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, om.jsx)(dx, {
              cost: am.loadoutPerkCost,
              loadout: Om
            }), (0, om.jsx)(bm.l, {
              disabled: !ax(Om, am.loadoutPerkCost) || xm.pending,
              onClick: () => {
                Qm.act("loadoutUnlock", gm)
              },
              children: Xm(`${Sm}:loadoutUnlock`)
            })]
          }), am.loadoutPerkOwned && !am.loadoutPerkEquipped && (0, om.jsx)(bm.f, {
            disabled: nm || xm.pending,
            onClick: () => {
              Qm.act("loadoutEquip", gm)
            },
            children: Xm(`${Sm}:loadoutEquip`)
          }), am.loadoutPerkOwned && !am.loadoutPerkEquipped && nm && (0, om.jsx)("span", {
            className: "BoardHint",
            children: Xm(`${Sm}:loadoutSocketsFullHint`)
          }), am.loadoutPerkEquipped && (0, om.jsx)(bm._, {
            disabled: xm.pending,
            onClick: () => {
              Qm.act("loadoutUnequip", gm)
            },
            children: Xm(`${Sm}:loadoutUnequip`)
          })]
        })]
      })
    }

    function Nx(mm) {
      let {
        icon: xm,
        name: Qm,
        status: am,
        locked: Xm,
        equipped: Om
      } = mm;
      const {
        t: nm
      } = (0, ym.A)();
      return (0, om.jsxs)(Nm, {
        icon: (0, om.jsx)(dm, {
          itemName: xm
        }),
        name: Qm,
        children: [null !== am && (0, om.jsx)("span", {
          className: cm()("LoadoutStatusText", {
            Locked: Xm
          }),
          children: am
        }), Om && (0, om.jsx)("span", {
          className: "BoardBadge",
          children: nm(`${Sm}:loadoutEquippedBadge`)
        })]
      })
    }

    function wx(mm) {
      let {
        view: xm,
        controller: Qm
      } = mm;
      const am = xm.loadout;
      if ("loadoutPerks" === xm.slot) {
        const mm = am.loadoutPerks.find((mm => mm.loadoutPerkId === xm.selectedId));
        return (0, om.jsx)("section", {
          className: "BoardDetail",
          children: mm && (0, om.jsx)(Ux, {
            view: xm,
            controller: Qm,
            perk: mm
          })
        })
      }
      const Xm = Ox(am, xm.slot),
        Om = Xm.loadoutSlotOptions.find((mm => mm.loadoutOptionId === xm.selectedId));
      return (0, om.jsx)("section", {
        className: "BoardDetail",
        children: Om && (0, om.jsx)(hx, {
          view: xm,
          controller: Qm,
          slot: Xm,
          option: Om
        })
      })
    }

    function Ix(mm) {
      let {
        view: xm,
        controller: Qm
      } = mm;
      const {
        t: am
      } = (0, ym.A)(), Xm = xm.loadout, Om = Zx();
      return (0, om.jsxs)("nav", {
        className: "LoadoutKit",
        "aria-label": am(`${Sm}:loadoutKit`),
        children: [Xm.loadoutSlots.map((mm => {
          const Xm = mm.loadoutSlotOptions.find((xm => xm.loadoutOptionId === mm.loadoutSlotEquippedId));
          return (0, om.jsxs)("button", {
            ref: Om("section", mm.loadoutSlotKind),
            type: "button",
            className: cm()("LoadoutKitSlot", {
              Selected: xm.slot === mm.loadoutSlotKind
            }),
            onClick: () => {
              Qm.selectSlot(mm.loadoutSlotKind)
            },
            children: [(0, om.jsx)("span", {
              className: "LoadoutKitIcon",
              children: Xm && (0, om.jsx)(dm, {
                itemName: Xm.loadoutOptionIcon
              })
            }), (0, om.jsxs)("span", {
              className: "LoadoutKitText",
              children: [(0, om.jsxs)("span", {
                className: "LoadoutKitTop",
                children: [(0, om.jsx)("span", {
                  className: "LoadoutKitLabel",
                  children: am(tx[mm.loadoutSlotKind])
                }), Xm && (0, om.jsx)(xx.e, {
                  owned: Xm.loadoutOptionOwnedTier,
                  total: Xm.loadoutOptionTiers.length
                })]
              }), (0, om.jsx)("span", {
                className: "LoadoutKitName",
                children: null === Xm || void 0 === Xm ? void 0 : Xm.loadoutOptionName
              })]
            })]
          }, mm.loadoutSlotKind)
        })), (0, om.jsx)(Ex, {
          view: xm,
          controller: Qm
        })]
      })
    }

    function Ex(mm) {
      let {
        view: xm,
        controller: Qm
      } = mm;
      const {
        t: am
      } = (0, ym.A)(), Xm = xm.loadout, Om = Xm.loadoutPerks.filter((mm => mm.loadoutPerkEquipped)), nm = Zx();
      return (0, om.jsxs)("button", {
        ref: nm("section", "loadoutPerks"),
        type: "button",
        className: cm()("LoadoutKitSlot", "LoadoutPerks", {
          Selected: "loadoutPerks" === xm.slot
        }),
        onClick: () => {
          Qm.selectSlot("loadoutPerks")
        },
        children: [(0, om.jsxs)("span", {
          className: "LoadoutKitTop",
          children: [(0, om.jsx)("span", {
            className: "LoadoutKitLabel",
            children: am(tx.loadoutPerks)
          }), (0, om.jsx)("span", {
            className: "LoadoutPerkCount",
            children: am(`${Sm}:loadoutPerkCount`, {
              equipped: String(Om.length),
              max: String(Xm.loadoutMaxPerks)
            })
          })]
        }), (0, om.jsx)("span", {
          className: "LoadoutSockets",
          children: Array.from({
            length: Xm.loadoutMaxPerks
          }, ((mm, xm) => {
            const Qm = Om[xm];
            return (0, om.jsxs)("span", {
              className: cm()("LoadoutSocket", {
                Filled: Qm,
                Empty: !Qm
              }),
              children: [(0, om.jsx)("span", {
                className: "LoadoutSocketWell",
                children: Qm && (0, om.jsx)(dm, {
                  itemName: Qm.loadoutPerkIcon
                })
              }), (0, om.jsx)("span", {
                className: "LoadoutSocketName",
                children: Qm ? Qm.loadoutPerkName : am(`${Sm}:loadoutPerkSocketEmpty`)
              })]
            }, xm)
          }))
        })]
      })
    }

    function Bx(mm) {
      let {
        icon: xm,
        name: Qm,
        selected: am,
        equipped: Xm,
        locked: Om,
        ownedTier: nm,
        tiers: gm,
        buttonRef: Ym,
        onSelect: cm
      } = mm;
      const {
        t: Km
      } = (0, ym.A)();
      return (0, om.jsxs)(Um, {
        icon: (0, om.jsx)(dm, {
          itemName: xm
        }),
        name: Qm,
        selected: am,
        locked: Om,
        buttonRef: Ym,
        onSelect: cm,
        children: [Xm && (0, om.jsx)("span", {
          className: "BoardBadge",
          children: Km(`${Sm}:loadoutEquippedBadge`)
        }), Om && (0, om.jsx)("span", {
          className: "BoardBadge Muted",
          children: Km(`${Sm}:loadoutLocked`)
        }), !Om && (0, om.jsx)(xx.e, {
          owned: nm,
          total: gm
        })]
      })
    }

    function px(mm) {
      let {
        view: xm,
        controller: Qm
      } = mm;
      const am = xm.loadout,
        Xm = Zx();
      if ("loadoutPerks" === xm.slot) return (0, om.jsx)("div", {
        className: "BoardTiles",
        children: am.loadoutPerks.map((mm => (0, om.jsx)(Bx, {
          icon: mm.loadoutPerkIcon,
          name: mm.loadoutPerkName,
          selected: xm.selectedId === mm.loadoutPerkId,
          equipped: mm.loadoutPerkEquipped,
          locked: !mm.loadoutPerkOwned,
          ownedTier: 0,
          tiers: 0,
          buttonRef: Xm("wF", mm.loadoutPerkId),
          onSelect: () => {
            Qm.select(mm.loadoutPerkId)
          }
        }, mm.loadoutPerkId)))
      });
      const Om = Ox(am, xm.slot);
      return (0, om.jsx)("div", {
        className: "BoardTiles",
        children: Om.loadoutSlotOptions.map((mm => (0, om.jsx)(Bx, {
          icon: mm.loadoutOptionIcon,
          name: mm.loadoutOptionName,
          selected: xm.selectedId === mm.loadoutOptionId,
          equipped: Om.loadoutSlotEquippedId === mm.loadoutOptionId,
          locked: 0 === mm.loadoutOptionOwnedTier,
          ownedTier: mm.loadoutOptionOwnedTier,
          tiers: mm.loadoutOptionTiers.length,
          buttonRef: Xm("wF", mm.loadoutOptionId),
          onSelect: () => {
            Qm.select(mm.loadoutOptionId)
          }
        }, mm.loadoutOptionId)))
      })
    }

    function lx(mm) {
      let {
        loadout: xm
      } = mm;
      return (0, om.jsx)(wm, {
        coins: xm.loadoutCoins,
        children: xm.loadoutHeldParts.filter((mm => mm.loadoutHeldPartAmount > 0)).map((mm => (0, om.jsx)(Gm, {
          itemName: mm.loadoutHeldPartItem,
          amount: mm.loadoutHeldPartAmount
        }, mm.loadoutHeldPartCurrency)))
      })
    }

    function Mx(mm) {
      let {
        controller: xm
      } = mm;
      const Qm = (0, Km.h)(Fx, xm.getSnapshot()),
        {
          t: am
        } = (0, ym.A)();
      if (null === Qm.loadout) return null;
      const Xm = Qm.notice;
      return (0, om.jsx)(Sx, {
        view: Qm,
        onDismiss: xm.dismiss,
        children: (0, om.jsxs)(rm, {
          open: Qm.open,
          onDismiss: xm.dismiss,
          title: am(`${Sm}:loadoutTitle`),
          className: "ContainmentLoadoutPanel",
          headerExtra: (0, om.jsx)(lx, {
            loadout: Qm.loadout
          }),
          statusRefused: null === Xm || void 0 === Xm ? void 0 : Xm.loadoutNoticeRefused,
          status: (0, om.jsxs)(om.Fragment, {
            children: [(0, om.jsx)("span", {
              className: "LoadoutRadioBadge",
              children: am(`${Sm}:loadoutRadioBadge`)
            }), null !== Xm && am(`${Sm}:${Xm.loadoutNoticeKey}`, {
              name: Xm.loadoutNoticeName,
              tier: (0, mx.w)(Xm.loadoutNoticeTier),
              max: String(Qm.loadout.loadoutMaxPerks)
            })]
          }),
          children: [(0, om.jsx)(Ix, {
            view: Qm,
            controller: xm
          }), (0, om.jsx)(px, {
            view: Qm,
            controller: xm
          }), (0, om.jsx)(wx, {
            view: Qm,
            controller: xm
          })]
        })
      })
    }

    function ix(mm, xm, Qm) {
      const am = mm.locatorEntries.find((mm => mm.locatorEntryId === Qm));
      if (!am) return null;
      const Xm = am.locatorEntryName;
      if ("locatorDisarm" === xm) return am.locatorEntryArmed ? {
        board: Wx(mm, null),
        notice: jx("locatorNoticeDisarmed", Xm)
      } : null;
      if ("locatorArm" === xm) return am.locatorEntryOwned && !am.locatorEntryArmed ? {
        board: Wx(mm, Qm),
        notice: jx("locatorNoticeArmed", Xm)
      } : null;
      if (am.locatorEntryOwned || mm.locatorCoins < am.locatorEntryPrice) return null;
      const Om = Wx({
        ...mm,
        locatorCoins: mm.locatorCoins - am.locatorEntryPrice
      }, Qm);
      return {
        board: {
          ...Om,
          locatorEntries: Om.locatorEntries.map((mm => mm.locatorEntryId === Qm ? {
            ...mm,
            locatorEntryOwned: !0
          } : mm))
        },
        notice: jx("locatorNoticeBought", Xm)
      }
    }

    function Wx(mm, xm) {
      return {
        ...mm,
        locatorEntries: mm.locatorEntries.map((mm => {
          const Qm = mm.locatorEntryId === xm;
          return mm.locatorEntryArmed === Qm ? mm : {
            ...mm,
            locatorEntryArmed: Qm
          }
        }))
      }
    }

    function jx(mm, xm) {
      return {
        locatorNoticeKey: mm,
        locatorNoticeRefused: !1,
        locatorNoticeName: xm
      }
    }
    const qx = "containmentLocatorView";
    class zx extends Qx {
      constructor(mm, xm, Qm, am) {
        super(mm, xm, Qm, am, ((mm, xm) => ({
          messageType: "containmentLocatorAction",
          data: {
            locatorAction: mm,
            locatorAnomalyId: xm
          }
        })), ix), this.snapshot = this.buildSnapshot()
      }
      messageOpens(mm) {
        return mm.locatorMessageOpens
      }
      messageNotice(mm) {
        return mm.locatorNotice
      }
      openingSelection(mm) {
        var xm;
        const Qm = mm.locatorEntries;
        return (null !== (xm = Qm.find((mm => mm.locatorEntryArmed))) && void 0 !== xm ? xm : Qm[0]).locatorEntryId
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
    const Lx = {
        locatorContained: `${Sm}:locatorFlavourContained`,
        locatorEncountered: `${Sm}:locatorFlavourEncountered`,
        locatorUnseen: `${Sm}:locatorFlavourUnseen`
      },
      Cx = {
        codexAnyDifficulty: null,
        codexNormalOnly: `${Sm}:locatorAttunedNormal`,
        codexHardOnly: `${Sm}:locatorAttunedHard`
      };

    function Rx() {
      return (0, om.jsx)(om.Fragment, {
        children: Array.from({
          length: 5
        }, ((mm, xm) => (0, om.jsx)("span", {
          className: "LocatorFly",
          children: (0, om.jsx)("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
            alt: "",
            draggable: !1
          })
        }, xm)))
      })
    }

    function Hx(mm) {
      let {
        entry: xm
      } = mm;
      const {
        t: Qm
      } = (0, ym.A)();
      return xm.locatorEntryArmed ? (0, om.jsx)("span", {
        className: "BoardBadge Armed",
        children: Qm(`${Sm}:locatorArmedBadge`)
      }) : xm.locatorEntryOwned ? (0, om.jsx)("span", {
        className: "BoardBadge",
        children: Qm(`${Sm}:locatorOwnedBadge`)
      }) : null
    }

    function mQ(mm) {
      let {
        entry: xm,
        coins: Qm,
        inTile: am = !1
      } = mm;
      return (0, om.jsx)(Gm, {
        itemName: Tm,
        amount: xm.locatorEntryPrice,
        held: Qm,
        inTile: am
      })
    }

    function xQ(mm) {
      let {
        view: xm,
        controller: Qm,
        entry: am
      } = mm;
      const {
        t: Xm
      } = (0, ym.A)(), Om = am.locatorEntryId, nm = xm.locators.locatorEntries.find((mm => mm.locatorEntryArmed && mm !== am));
      return (0, om.jsxs)("div", {
        className: "BoardActions",
        children: [am.locatorEntryArmed && (0, om.jsx)(bm._, {
          disabled: xm.pending,
          onClick: () => {
            Qm.act("locatorDisarm", Om)
          },
          children: Xm(`${Sm}:locatorDisarm`)
        }), am.locatorEntryOwned && !am.locatorEntryArmed && (0, om.jsx)(bm.f, {
          disabled: xm.pending,
          onClick: () => {
            Qm.act("locatorArm", Om)
          },
          children: Xm(`${Sm}:locatorArm`)
        }), !am.locatorEntryOwned && (0, om.jsxs)("div", {
          className: "LocatorBuy",
          children: [(0, om.jsx)(mQ, {
            entry: am,
            coins: xm.locators.locatorCoins
          }), (0, om.jsx)(bm.l, {
            disabled: xm.locators.locatorCoins < am.locatorEntryPrice || xm.pending,
            onClick: () => {
              Qm.act("locatorBuy", Om)
            },
            children: Xm(`${Sm}:locatorBuy`)
          })]
        }), nm && !am.locatorEntryArmed && (0, om.jsx)("span", {
          className: "BoardHint",
          children: Xm(`${Sm}:locatorReplacesHint`, {
            name: nm.locatorEntryName
          })
        })]
      })
    }

    function QQ(mm) {
      let {
        entry: xm
      } = mm;
      return "locatorUnseen" === xm.locatorEntryStanding ? (0, om.jsx)(dm, {
        itemName: "Compass"
      }) : (0, om.jsx)(sm, {
        anomalyId: xm.locatorEntryId,
        caught: "locatorContained" === xm.locatorEntryStanding
      })
    }

    function aQ(mm) {
      let {
        view: xm,
        controller: Qm,
        entry: am
      } = mm;
      const {
        t: Xm
      } = (0, ym.A)(), Om = Cx[am.locatorEntryDifficulty];
      return (0, om.jsxs)("section", {
        className: "BoardDetail",
        children: [(0, om.jsxs)("div", {
          className: cm()("LocatorLabel", {
            Armed: am.locatorEntryArmed
          }),
          children: [(0, om.jsx)(Nm, {
            icon: (0, om.jsx)(QQ, {
              entry: am
            }),
            name: Xm(`${Sm}:locatorName`, {
              name: am.locatorEntryName
            }),
            children: (0, om.jsx)(Hx, {
              entry: am
            })
          }), (0, om.jsx)("p", {
            className: "BoardDescription",
            children: Xm(am.locatorEntryArmed ? `${Sm}:locatorFlavourArmed` : Lx[am.locatorEntryStanding])
          }), null !== Om && (0, om.jsx)("p", {
            className: "LocatorAttuned",
            children: Xm(Om)
          }), (0, om.jsx)("p", {
            className: "BoardDescription LocatorUsage",
            children: Xm(`${Sm}:locatorUsage`)
          })]
        }), (0, om.jsx)(xQ, {
          view: xm,
          controller: Qm,
          entry: am
        })]
      })
    }

    function XQ(mm) {
      let {
        controller: xm
      } = mm;
      const Qm = (0, Km.h)(qx, xm.getSnapshot()),
        {
          t: am
        } = (0, ym.A)(),
        Xm = Qm.locators;
      if (null === Xm) return null;
      const Om = Xm.locatorEntries.find((mm => mm.locatorEntryId === Qm.selectedId)),
        nm = Qm.notice;
      return (0, om.jsxs)(rm, {
        open: Qm.open,
        onDismiss: xm.dismiss,
        title: am(`${Sm}:locatorTitle`),
        className: "ContainmentLocatorPanel",
        decor: (0, om.jsx)(Rx, {}),
        headerExtra: (0, om.jsx)(wm, {
          coins: Xm.locatorCoins
        }),
        statusRefused: null === nm || void 0 === nm ? void 0 : nm.locatorNoticeRefused,
        status: (0, om.jsxs)(om.Fragment, {
          children: [(0, om.jsx)("span", {
            className: "LocatorKeeperBadge",
            children: am(`${Sm}:locatorKeeperName`)
          }), null !== nm && am(`${Sm}:${nm.locatorNoticeKey}`, {
            name: nm.locatorNoticeName
          })]
        }),
        children: [(0, om.jsx)("div", {
          className: "BoardTiles",
          children: Xm.locatorEntries.map((mm => (0, om.jsxs)(Um, {
            icon: (0, om.jsx)(QQ, {
              entry: mm
            }),
            name: mm.locatorEntryName,
            selected: mm === Om,
            locked: !1,
            className: cm()("LocatorTag", {
              Armed: mm.locatorEntryArmed
            }),
            onSelect: () => {
              xm.select(mm.locatorEntryId)
            },
            children: [(0, om.jsx)(Hx, {
              entry: mm
            }), !mm.locatorEntryOwned && (0, om.jsx)(mQ, {
              entry: mm,
              coins: Xm.locatorCoins,
              inTile: !0
            })]
          }, mm.locatorEntryId)))
        }), (0, om.jsx)(aQ, {
          view: Qm,
          controller: xm,
          entry: Om
        })]
      })
    }

    function OQ(mm) {
      let {
        loadout: xm,
        codex: Qm,
        locator: am
      } = mm;
      return (0, om.jsxs)(om.Fragment, {
        children: [(0, om.jsx)(Mx, {
          controller: xm
        }), (0, om.jsx)(Hm, {
          controller: Qm
        }), (0, om.jsx)(XQ, {
          controller: am
        })]
      })
    }
    var nQ = Qm(45703);
    class gQ {
      constructor(mm) {
        this.sendMessageToServer = mm, this.replyTimer = null, this.listeners = new Set
      }
      isPending() {
        return null !== this.replyTimer
      }
      send(mm, xm) {
        return !this.isPending() && (this.replyTimer = setTimeout((() => {
          this.replyTimer = null, xm(), this.notify()
        }), nQ.e), this.sendMessageToServer(mm), this.notify(), !0)
      }
      settle() {
        return null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null, !0)
      }
      subscribe(mm) {
        return this.listeners.add(mm), () => {
          this.listeners.delete(mm)
        }
      }
      dispose() {
        this.settle(), this.listeners.clear()
      }
      notify() {
        for (const mm of this.listeners) mm()
      }
    }
    var YQ = Qm(66166);
    const vQ = new Map([
      ["npc_general", Dx],
      ["npc_tentacle_guy", YQ]
    ]);

    function cQ(mm) {
      const xm = vQ.get(mm);
      if (void 0 === xm) return null;
      const Qm = document.createElement("img");
      return Qm.src = xm, Qm.alt = "", Qm.draggable = !1, Qm.style.imageRendering = "pixelated", Qm
    }
    const KQ = "ContainmentRunOver",
      yQ = function() {
        let mm, xm = !1,
          Qm = null,
          Ym = null;
        const cm = [],
          Km = mm => {
            for (const xm of cm) xm !== mm && xm.close();
            (0, gm.G)()
          },
          ym = mm => {
            mm && (0, gm.s)()
          },
          em = new gQ((xm => {
            mm.sendMessageToServer(xm.messageType, xm.data)
          })),
          Fm = new bx((mm => {
            nm.k.LK(Fx, mm, !0)
          }), Km, ym, em),
          bm = new Bm((mm => {
            nm.k.LK(Em, mm, !0)
          }), Km, ym),
          Vm = new zx((mm => {
            nm.k.LK(qx, mm, !0)
          }), Km, ym, em);
        cm.push(Fm, bm, Vm);
        return {
          onCreate: xm => {
            mm = xm, Qm = (0, gm.P)(null, {
              content: (0, am.createElement)(OQ, {
                loadout: Fm,
                codex: bm,
                locator: Vm
              }),
              onClose: () => {
                for (const mm of cm) mm.close()
              }
            }), Ym = (0, Om.i)(cQ)
          },
          onReceivedMessageFromServer: (mm, xm) => {
            "containmentLoadout" === mm ? Fm.Dy(xm) : "containmentLoadoutClose" === mm ? Fm.isOpen() && (Fm.close(), (0, gm.p)()) : "containmentCodex" === mm ? bm.Dy(xm) : "containmentLocator" === mm ? Vm.Dy(xm) : "containmentRunOver" === mm && document.body.classList.toggle(KQ, xm)
          },
          Py: () => {
            xm || Xm.e.get("loadingOverlayVisible") || (xm = !0, mm.sendMessageToServer("containmentEntered", null))
          },
          onClose: () => {
            var mm, xm;
            document.body.classList.remove(KQ), null === (mm = Qm) || void 0 === mm || mm(), Qm = null, null === (xm = Ym) || void 0 === xm || xm(), Ym = null;
            for (const Qm of cm) Qm.dispose();
            em.dispose()
          }
        }
      }
  },
  39515: (mm, xm, Qm) => {
    Qm.d(xm, {
      B: () => Nm,
      D: () => wm,
      E: () => Im,
      G: () => Um,
      H: () => Em,
      e: () => Ym,
      f: () => dm,
      i: () => gm,
      m: () => hm,
      q: () => Tm,
      s: () => Zm,
      w: () => fm,
      y: () => Gm,
      z: () => Sm
    });
    var am = Qm(32);
    const Xm = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      Om = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      nm = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      gm = Om.filter((mm => "docsButton" !== mm)),
      Ym = nm.filter((mm => "aiHelperButton" !== mm)),
      cm = "codeEditorTutorials",
      Km = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      ym = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let em = null,
      Fm = null;
    const bm = new Set,
      Vm = new Set;
    let Dm = null;
    const um = new Set,
      Pm = new Set;

    function tm() {
      Pm.forEach((mm => {
        mm()
      }))
    }

    function Jm() {
      if (!em) {
        const mm = am.f.getItem(cm);
        em = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof mm && null !== mm ? mm : {}
        }
      }
      return em
    }

    function Am(mm) {
      const xm = Jm();
      xm[mm] || (em = {
        ...xm,
        [mm]: !0
      }, am.f.setItem(cm, em))
    }

    function Zm(mm) {
      return "docsOverview" === mm ? Om : "aiHelperOverview" === mm ? nm : Fm ? Xm[Fm] : []
    }

    function km(mm) {
      return ("worldCodeButton" !== mm || !Jm().worldCodeIntroShown) && !um.has(mm)
    }

    function om(mm) {
      var xm;
      return (null === (xm = Dm) || void 0 === xm ? void 0 : xm.name) === mm ? Dm.stepsDone : bm
    }

    function Sm(mm, xm) {
      if (! function(mm) {
          return Dm ? Dm.name === mm : "welcome" === mm
        }(mm) || !km(xm) || om(mm).has(xm)) return !1;
      if (Dm) return !0;
      const Qm = Km[xm];
      return Qm ? !Jm()[Qm] || Vm.has(xm) : !Jm()[ym[mm]]
    }

    function Tm(mm) {
      var xm;
      return null !== (xm = Zm(mm).find((xm => Sm(mm, xm)))) && void 0 !== xm ? xm : null
    }

    function rm(mm) {
      var xm;
      Am(ym[mm]), (null === (xm = Dm) || void 0 === xm ? void 0 : xm.name) === mm && (Dm = null)
    }

    function dm(mm) {
      const xm = (Dm ? [Dm.name] : ["welcome", "docsOverview"]).find((xm => Tm(xm) === mm));
      if (!xm) return;
      om(xm).add(mm);
      const Qm = Km[mm];
      Qm && (Am(Qm), Dm || Vm.add(mm)), null === Tm(xm) && rm(xm), tm()
    }

    function sm(mm, xm) {
      const Qm = Zm(mm),
        am = om(mm);
      for (let Xm = Qm.indexOf(xm) - 1; Xm >= 0; Xm--)
        if (am.has(Qm[Xm]) && km(Qm[Xm])) return Qm[Xm];
      return null
    }

    function Gm(mm, xm) {
      return null !== sm(mm, xm)
    }

    function fm(mm, xm) {
      const Qm = sm(mm, xm);
      Qm && (om(mm).delete(Qm), tm())
    }

    function hm(mm) {
      rm(mm), "welcome" === mm && Zm("welcome").forEach((mm => {
        const xm = Km[mm];
        xm && Am(xm)
      })), tm()
    }

    function Um(mm) {
      Dm = {
        name: mm,
        stepsDone: new Set
      }, tm()
    }

    function Nm() {
      (Dm || 0 !== bm.size || 0 !== Vm.size) && (Dm = null, bm.clear(), Vm.clear(), tm())
    }

    function wm(mm, xm) {
      const Qm = xm ? mm : Fm === mm ? null : Fm;
      Qm !== Fm && (Fm = Qm, tm())
    }

    function Im(mm, xm) {
      um.has(mm) === xm && (xm ? um.delete(mm) : um.add(mm), tm())
    }

    function Em(mm) {
      return Pm.add(mm), () => {
        Pm.delete(mm)
      }
    }
  },
  66047: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
  },
  66053: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
  },
  66060: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
  },
  66062: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/brood-father.e48391955a574c1155fa.webp"
  },
  66066: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
  },
  66075: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
  },
  66079: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
  },
  66085: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
  },
  66088: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
  },
  66091: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
  },
  66095: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
  },
  66098: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
  },
  66107: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
  },
  66113: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/hollow-choir.05f9c51994aecece852a.webp"
  },
  66122: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/magma-warden-uncaught.5308736fbb8a503cdfc7.webp"
  },
  66128: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/magma-warden.cc4302a49a39ae962a31.webp"
  },
  66135: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/patient-zero-uncaught.1f9ec012a14c4dbdcc8f.webp"
  },
  66140: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/patient-zero.cc76984bb20e9f9ace76.webp"
  },
  66145: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/siege-engine-uncaught.88e0ad7fec37ba2b4a2e.webp"
  },
  66150: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/siege-engine.b2e2382e415f4ae470ac.webp"
  },
  66157: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/warp-stalker-uncaught.c3b1b82ecb18446b71b0.webp"
  },
  66159: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/warp-stalker.851972c629601b668aa7.webp"
  },
  66166: mm => {
    mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);