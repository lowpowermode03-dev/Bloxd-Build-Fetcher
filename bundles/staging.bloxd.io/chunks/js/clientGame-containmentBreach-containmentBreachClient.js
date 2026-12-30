export const id = 17;
export const ids = [17];
export const modules = {
  40075: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Dm
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(1361);

    function Dm(mm) {
      let {
        owned: Hm,
        total: Um
      } = mm;
      return Um <= 1 ? null : (0, Am.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: Um
        }, ((mm, Um) => (0, Am.jsx)("span", {
          className: xm()("TierPip", {
            Filled: Um < Hm
          })
        }, Um)))
      })
    }
  },
  39798: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => qm,
      f: () => Km,
      g: () => Qm,
      i: () => km
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(50),
      Dm = Um(65),
      Bm = Um(1824),
      Pm = Um(1946),
      Lm = Um(1822),
      Fm = Um(1559),
      hm = Um(1471),
      bm = Um(39801),
      am = Um(1361);

    function km(mm) {
      const [Hm, Um] = (0, Am.useState)((() => (0, bm.n)(mm)));
      return (0, Am.useEffect)((() => (Um((0, bm.n)(mm)), (0, bm.J)((() => {
        Um((0, bm.n)(mm))
      })))), [mm]), Hm
    }

    function Rm(mm, Hm) {
      "function" === typeof mm ? mm(Hm) : mm && (mm.current = Hm)
    }

    function lm(mm) {
      let {
        tutorial: Hm,
        step: Um,
        enabled: dm = !0
      } = mm;
      const xm = km(Hm);
      return dm && xm === Um
    }

    function Im(mm, Hm) {
      const Um = (0, bm.p)(mm),
        dm = Um.indexOf(Hm);
      return !Um.slice(dm + 1).some((Hm => (0, bm.w)(mm, Hm)))
    }

    function Nm(mm, Hm, Um, dm) {
      let {
        tutorial: xm,
        step: Am,
        waitForClick: Dm = !1,
        onPrevious: Bm
      } = mm;
      const Pm = Hm && (0, bm.s)(xm, Am),
        Lm = Hm && !Im(xm, Am),
        hm = Dm ? dm : Um;
      let am = null;
      Pm ? am = () => {
        null === Bm || void 0 === Bm || Bm(), (0, bm.r)(xm, Am)
      } : Lm && (am = () => {
        (0, bm.j)(xm)
      }), (0, Fm.v)("popup", null !== hm && void 0 !== hm ? hm : Um, am, Hm && null !== hm, null, Pm ? void 0 : "controller:menusSkipTutorial")
    }

    function sm(mm) {
      let {
        tutorial: Hm,
        step: Um,
        text: dm,
        waitForClick: xm = !1,
        onPrevious: Am
      } = mm;
      const {
        t: Dm
      } = (0, hm.I)(), Bm = Im(Hm, Um);
      return (0, am.jsxs)(am.Fragment, {
        children: [(0, am.jsx)("div", {
          className: "TutorialStepText",
          children: dm
        }), (0, am.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, bm.s)(Hm, Um) && (0, am.jsx)(Pm.e, {
            className: "TutorialStepButton",
            onClick: () => {
              null === Am || void 0 === Am || Am(), (0, bm.r)(Hm, Um)
            },
            children: Dm("tutorial:back")
          }), !xm && (0, am.jsx)(Pm.d, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, bm.e)(Um)
            },
            padDefaultFocus: !0,
            children: Dm(Bm ? "tutorial:done" : "tutorial:next")
          }), !Bm && (0, am.jsx)(Pm.e, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, bm.j)(Hm)
            },
            children: Dm("tutorial:skip")
          })]
        })]
      })
    }
    const pm = 6;

    function Mm(mm) {
      let {
        rect: Hm,
        margin: Um
      } = mm;
      const dm = Math.max(0, Hm.top - Um),
        xm = Hm.bottom + Um,
        Am = Math.max(0, Hm.left - Um),
        Dm = Hm.right + Um;
      return (0, am.jsxs)(am.Fragment, {
        children: [(0, am.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: dm
          }
        }), (0, am.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: xm,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, am.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: dm,
            left: 0,
            width: Am,
            height: xm - dm
          }
        }), (0, am.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: dm,
            left: Dm,
            right: 0,
            height: xm - dm
          }
        })]
      })
    }

    function Km(mm) {
      let {
        target: Hm,
        placement: Um,
        boxRef: dm,
        className: Pm,
        spotlight: Fm = !0,
        spotlightMargin: hm = pm,
        children: bm
      } = mm;
      const {
        getArrowProps: km,
        getTooltipProps: Rm,
        setTooltipRef: lm,
        setTriggerRef: Im,
        update: Nm
      } = (0, Bm.d)({
        placement: Um,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, hm]
      });
      (0, Am.useLayoutEffect)((() => {
        Im(Hm)
      }), [Hm, Im]);
      const sm = function(mm, Hm) {
        const [Um, dm] = (0, Am.useState)(null);
        return (0, Am.useEffect)((() => {
          if (!Hm || !mm) return void dm(null);
          let Um = 0,
            xm = null;
          const Am = () => {
            const Hm = mm.getBoundingClientRect();
            xm && Hm.left === xm.left && Hm.top === xm.top && Hm.width === xm.width && Hm.height === xm.height || (xm = Hm, dm(Hm)), Um = requestAnimationFrame(Am)
          };
          return Am(), () => {
            cancelAnimationFrame(Um)
          }
        }), [mm, Hm]), Um
      }(Hm, Fm);
      (0, Am.useEffect)((() => {
        null === Nm || void 0 === Nm || Nm()
      }), [sm, Nm]), (0, Am.useEffect)((() => {
        if (Fm || !Hm || !Nm) return;
        const mm = new ResizeObserver((() => {
          Nm()
        }));
        return mm.observe(Hm), Hm.parentElement && mm.observe(Hm.parentElement), () => {
          mm.disconnect()
        }
      }), [Hm, Fm, Nm]), (0, Am.useEffect)((() => {
        Fm && (null === Hm || void 0 === Hm || Hm.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [Hm, Fm]);
      const Km = (0, Am.useCallback)((mm => {
        lm(mm), dm && (dm.current = mm)
      }), [lm, dm]);
      return (0, Dm.createPortal)((0, am.jsxs)(am.Fragment, {
        children: [sm && (0, am.jsx)(Mm, {
          rect: sm,
          margin: hm
        }), (0, am.jsxs)("div", {
          ref: Km,
          ...Rm({
            className: xm()("tooltip-container SmallTextLight TutorialStep", Pm)
          }),
          children: [bm, (0, am.jsx)("div", {
            ...km({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, Lm.i)())
    }
    const Qm = (0, Am.forwardRef)((function(mm, Hm) {
      let {
        placement: Um = "right",
        children: dm,
        ...xm
      } = mm;
      const Dm = lm(xm),
        Bm = (0, Am.useRef)(null),
        Pm = (0, Am.useRef)(null);
      Nm(xm, Dm, Bm, Pm);
      const [Lm, Fm] = (0, Am.useState)(null), hm = dm.ref, bm = (0, Am.useCallback)((mm => {
        Pm.current = mm, Fm(mm), Rm(Hm, mm), Rm(hm, mm)
      }), [Hm, hm]);
      return (0, am.jsxs)(am.Fragment, {
        children: [(0, Am.cloneElement)(dm, {
          ref: bm
        }), Dm && (0, am.jsx)(Km, {
          target: Lm,
          placement: Um,
          boxRef: Bm,
          children: (0, am.jsx)(sm, {
            ...xm
          })
        })]
      })
    }));

    function qm(mm) {
      const Hm = lm(mm),
        Um = (0, Am.useRef)(null);
      return Nm(mm, Hm, Um, null), Hm ? (0, Dm.createPortal)((0, am.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, am.jsx)("div", {
          ref: Um,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, am.jsx)(sm, {
            ...mm
          })
        })
      }), (0, Lm.i)()) : null
    }
  },
  66415: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => dm
    });
    class dm {
      constructor(mm, Hm, Um) {
        this.Oh = mm, this.beforeOpen = Hm, this.afterClose = Um, this.open = !1, this.pk = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.pk && (this.open = !0, this.beforeOpen(this), this.emit())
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
        this.open = !1, this.emit(), this.pk = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.pk || (this.snapshot = this.buildSnapshot(), this.Oh(this.snapshot))
      }
    }
  },
  66302: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      default: () => hU
    });
    var dm = Um(50);
    var xm = Um(14),
      Am = Um(2879),
      Dm = Um(17),
      Bm = Um(5e3),
      Pm = Um(1319),
      Lm = Um.n(Pm),
      Fm = Um(1934),
      hm = Um(1471),
      bm = Um(7639),
      am = Um(1965),
      km = Um(1946),
      Rm = Um(2888),
      lm = Um(1822),
      Im = Um(2660),
      Nm = Um(2755),
      sm = Um(135);
    const pm = Um(66307),
      Mm = Object.fromEntries(pm.keys().map((mm => [mm.replace(/^\.\/(.*)\.webp$/, "$1"), pm(mm)]))),
      Km = new Set;

    function Qm(mm, Hm) {
      const Um = Hm ? mm : `${mm}-uncaught`,
        dm = (0, sm.c)(Mm, Um);
      return void 0 !== dm || Km.has(Um) || (Km.add(Um), console.warn(`Containment Breach has no mugshot ${Um}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), dm
    }
    var qm = Um(1361);
    const cm = "containmentBreach",
      Xm = "Gold Coin";

    function tm(mm) {
      let {
        open: Hm,
        onDismiss: Um,
        title: dm,
        className: xm,
        decor: Am,
        headerExtra: Dm,
        status: Bm,
        statusRefused: Pm = !1,
        children: Fm
      } = mm;
      const hm = `${xm}Title`;
      return (0, qm.jsx)(bm.d, {
        show: Hm,
        close: Um,
        togglePointerLock: !1,
        className: "ContainmentBoardOverlay",
        children: (0, qm.jsxs)("section", {
          className: Lm()("ContainmentBoardPanel", xm),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": hm,
          children: [Am && (0, qm.jsx)("div", {
            className: "BoardDecor",
            "aria-hidden": "true",
            children: Am
          }), (0, qm.jsxs)("header", {
            className: "BoardHeader",
            children: [(0, qm.jsx)("h2", {
              id: hm,
              className: "VisuallyHidden",
              children: dm
            }), Dm, (0, qm.jsx)(km.f, {
              onClick: Um
            })]
          }), (0, qm.jsx)("div", {
            className: "BoardBody",
            children: Fm
          }), void 0 !== Bm && (0, qm.jsx)("footer", {
            className: Lm()("BoardStatus", {
              Refused: Pm
            }),
            children: Bm
          })]
        })
      })
    }

    function jm(mm) {
      let {
        itemName: Hm
      } = mm;
      return (0, qm.jsx)(Rm.c, {
        itemName: Hm,
        amount: 0
      })
    }

    function Zm(mm) {
      let {
        anomalyId: Hm,
        caught: Um
      } = mm;
      const xm = (0, dm.useRef)(null);
      return (0, am.e)(xm, !Um), (0, qm.jsx)("span", {
        ref: xm,
        className: Lm()("BoardMugshot", {
          Uncaught: !Um
        }),
        children: (0, qm.jsx)("img", {
          src: Qm(Hm, Um),
          alt: "",
          draggable: !1
        })
      })
    }

    function Cm(mm) {
      let {
        itemName: Hm,
        amount: Um,
        held: dm,
        inTile: xm = !1
      } = mm;
      return (0, qm.jsx)(lm.d, {
        delayShow: 200,
        hoverOnly: xm,
        placement: "top",
        tooltipClassName: "BoardChipTooltipBox",
        tooltipInner: (0, qm.jsx)(om, {
          itemName: Hm,
          amount: Um,
          held: dm
        }),
        children: (0, qm.jsxs)("span", {
          className: Lm()("BoardChip", {
            Short: void 0 !== dm && dm < Um
          }),
          children: [(0, qm.jsx)("span", {
            className: "BoardChipIcon",
            children: (0, qm.jsx)(jm, {
              itemName: Hm
            })
          }), Um.toLocaleString()]
        })
      })
    }
    const nm = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;

    function om(mm) {
      var Hm;
      let {
        itemName: Um,
        amount: dm,
        held: xm
      } = mm;
      const {
        t: Am
      } = (0, hm.I)(), Dm = (0, Nm.g)("itemInfo", (mm => mm[Um])), {
        lore: Bm,
        droppedBy: Pm
      } = function(mm) {
        if ("string" !== typeof mm) return {
          lore: mm,
          droppedBy: null
        };
        const Hm = nm.exec(mm);
        return null === Hm ? {
          lore: mm,
          droppedBy: null
        } : {
          lore: "" === Hm[1] ? void 0 : Hm[1],
          droppedBy: Hm[2]
        }
      }(null === Dm || void 0 === Dm ? void 0 : Dm.description);
      return (0, qm.jsxs)("div", {
        className: "BoardChipTooltip",
        children: [(0, qm.jsxs)("div", {
          className: "BoardChipTooltipHeader",
          children: [(0, qm.jsx)("span", {
            className: "BoardChipTooltipIcon",
            children: (0, qm.jsx)(jm, {
              itemName: Um
            })
          }), (0, qm.jsx)(Im.d, {
            text: null !== (Hm = null === Dm || void 0 === Dm ? void 0 : Dm.displayName) && void 0 !== Hm ? Hm : Um,
            className: "BoardChipTooltipName"
          })]
        }), (void 0 !== Bm || null !== Pm) && (0, qm.jsxs)("div", {
          className: "BoardChipTooltipBody",
          children: [void 0 !== Bm && (0, qm.jsx)(Im.d, {
            text: Bm,
            className: "BoardChipTooltipDescription"
          }), null !== Pm && (0, qm.jsxs)("span", {
            className: "BoardChipTooltipSource",
            children: [(0, qm.jsx)("span", {
              className: "BoardChipTooltipLabel",
              children: Am(`${cm}:chipDroppedBy`)
            }), Pm]
          })]
        }), void 0 !== xm && (0, qm.jsxs)("div", {
          className: Lm()("BoardChipTooltipHeld", {
            Short: xm < dm
          }),
          children: [(0, qm.jsx)("span", {
            className: "BoardChipTooltipLabel",
            children: Am(`${cm}:chipYouHave`)
          }), (0, qm.jsxs)("span", {
            className: "BoardChipTooltipCount",
            children: [(0, qm.jsx)("span", {
              className: "BoardChipTooltipHeldAmount",
              children: xm.toLocaleString()
            }), ` / ${dm.toLocaleString()}`]
          }), (0, qm.jsx)("span", {
            className: "BoardChipTooltipMeter",
            children: (0, qm.jsx)("span", {
              style: {
                width: (dm > 0 ? 100 * Math.min(1, xm / dm) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function zm(mm) {
      let {
        icon: Hm,
        name: Um,
        selected: dm,
        locked: xm,
        className: Am,
        buttonRef: Dm,
        onSelect: Bm,
        children: Pm
      } = mm;
      return (0, qm.jsxs)("button", {
        ref: Dm,
        type: "button",
        className: Lm()("BoardTile", Am, {
          Selected: dm,
          Locked: xm
        }),
        onClick: Bm,
        children: [(0, qm.jsx)("span", {
          className: "BoardTileIcon",
          children: Hm
        }), (0, qm.jsx)("span", {
          className: "BoardTileName",
          children: Um
        }), Pm]
      })
    }

    function Jm(mm) {
      let {
        icon: Hm,
        name: Um,
        children: dm
      } = mm;
      return (0, qm.jsxs)("header", {
        className: "BoardDetailHeader",
        children: [(0, qm.jsx)("span", {
          className: "BoardDetailIcon",
          children: Hm
        }), (0, qm.jsxs)("div", {
          className: "BoardDetailHeading",
          children: [(0, qm.jsx)("h3", {
            children: Um
          }), (0, qm.jsx)("span", {
            className: "BoardDetailStatus",
            children: dm
          })]
        })]
      })
    }

    function um(mm) {
      let {
        coins: Hm,
        children: Um
      } = mm;
      return (0, qm.jsxs)("div", {
        className: "BoardWallet",
        children: [(0, qm.jsx)(Cm, {
          itemName: Xm,
          amount: Hm
        }), Um]
      })
    }
    var Tm = Um(66415);
    const em = "containmentCodexView";
    class Sm extends Tm.d {
      constructor() {
        super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = mm => {
          this.selectedId = mm, this.emit()
        }
      }
      ab(mm) {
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
    const rm = {
        codexAnyDifficulty: `${cm}:codexNeedsAny`,
        codexNormalOnly: `${cm}:codexNeedsNormal`,
        codexHardOnly: `${cm}:codexNeedsHard`
      },
      gm = {
        codexContained: "Contained",
        codexEncountered: "Sighted",
        codexUnidentified: "Unknown"
      },
      ym = {
        codexContained: `${cm}:codexContainedBadge`,
        codexEncountered: `${cm}:codexEncounteredBadge`,
        codexUnidentified: `${cm}:codexUnidentifiedBadge`
      },
      Em = ["94%", "81%", "88%", "46%", "72%"];

    function Vm(mm) {
      let {
        entry: Hm
      } = mm;
      const {
        t: Um
      } = (0, hm.I)();
      return (0, qm.jsx)("span", {
        className: Lm()("BoardBadge", gm[Hm.codexEntryState]),
        children: Um(ym[Hm.codexEntryState])
      })
    }

    function Wm(mm) {
      const {
        t: Hm
      } = (0, hm.I)();
      return "codexUnidentified" === mm.codexEntryState ? Hm(`${cm}:codexUnidentifiedName`) : mm.codexEntryName
    }

    function Om(mm) {
      let {
        entry: Hm
      } = mm;
      return "codexUnidentified" === Hm.codexEntryState ? (0, qm.jsx)(jm, {
        itemName: "Book"
      }) : (0, qm.jsxs)("span", {
        className: "CodexPhoto",
        children: [(0, qm.jsx)(Zm, {
          anomalyId: Hm.codexEntryId,
          caught: "codexContained" === Hm.codexEntryState
        }), (0, qm.jsx)("img", {
          className: "CodexPaperclip",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        })]
      })
    }

    function fm(mm) {
      let {
        entry: Hm,
        selected: Um,
        onSelect: dm
      } = mm;
      const xm = "codexUnidentified" === Hm.codexEntryState;
      return (0, qm.jsxs)(zm, {
        icon: (0, qm.jsx)(Om, {
          entry: Hm
        }),
        name: Wm(Hm),
        selected: Um,
        locked: xm,
        className: Lm()("CodexFolder", gm[Hm.codexEntryState]),
        onSelect: () => {
          dm(Hm.codexEntryId)
        },
        children: [!xm && (0, qm.jsx)(Vm, {
          entry: Hm
        }), xm && (0, qm.jsx)("img", {
          className: "CodexSeal",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        })]
      })
    }

    function Gm(mm) {
      let {
        count: Hm
      } = mm;
      const Um = [];
      for (let dm = Math.min(Hm, 25); dm > 0; dm -= 5) Um.push(Math.min(dm, 5));
      return (0, qm.jsx)("span", {
        className: "CodexTallyMarks",
        "aria-hidden": "true",
        children: Um.map(((mm, Hm) => (0, qm.jsx)("span", {
          className: Lm()("CodexTallyGroup", {
            Gate: 5 === mm
          }),
          children: Array.from({
            length: Math.min(mm, 4)
          }, ((mm, Hm) => (0, qm.jsx)("span", {
            className: "CodexTallyMark"
          }, Hm)))
        }, Hm)))
      })
    }

    function wm(mm) {
      let {
        contained: Hm,
        total: Um
      } = mm;
      const {
        t: dm
      } = (0, hm.I)();
      return (0, qm.jsxs)("div", {
        className: "CodexProgress",
        children: [dm(`${cm}:codexProgress`, {
          contained: String(Hm),
          total: String(Um)
        }), (0, qm.jsx)("span", {
          className: "CodexProgressMeter",
          children: (0, qm.jsx)("span", {
            style: {
              width: Hm / Um * 100 + "%"
            }
          })
        })]
      })
    }

    function Ym(mm) {
      let {
        entry: Hm,
        fileNumber: Um
      } = mm;
      const {
        t: dm
      } = (0, hm.I)(), xm = "codexContained" === Hm.codexEntryState;
      return (0, qm.jsx)("section", {
        className: "BoardDetail",
        children: (0, qm.jsxs)("article", {
          className: Lm()("CodexDossier", gm[Hm.codexEntryState]),
          children: [(0, qm.jsx)("span", {
            className: "CodexFileNumber",
            children: dm(`${cm}:codexFileNumber`, {
              number: String(Um).padStart(3, "0")
            })
          }), (0, qm.jsx)(Jm, {
            icon: (0, qm.jsx)(Om, {
              entry: Hm
            }),
            name: Wm(Hm),
            children: (0, qm.jsx)(Vm, {
              entry: Hm
            })
          }), xm && (0, qm.jsxs)(qm.Fragment, {
            children: [(0, qm.jsx)("p", {
              className: "BoardDescription",
              children: Hm.codexEntryLore
            }), (0, qm.jsxs)("p", {
              className: "CodexTally",
              children: [dm(`${cm}:codexContainments`, {
                count: String(Hm.codexEntryContainedCount)
              }), (0, qm.jsx)(Gm, {
                count: Hm.codexEntryContainedCount
              })]
            }), (0, qm.jsx)("span", {
              className: "CodexClosedStamp",
              "aria-hidden": "true",
              children: dm(`${cm}:codexContainedBadge`)
            })]
          }), !xm && (0, qm.jsxs)(qm.Fragment, {
            children: [(0, qm.jsxs)("div", {
              className: "CodexRedaction",
              children: [Em.map((mm => (0, qm.jsx)("span", {
                className: "CodexRedactedLine",
                style: {
                  width: mm
                }
              }, mm))), (0, qm.jsx)("p", {
                className: "CodexRedacted",
                children: dm(`${cm}:codexRedacted`)
              })]
            }), "" !== Hm.codexEntryHint && (0, qm.jsxs)("aside", {
              className: "CodexNote",
              children: [(0, qm.jsx)("h4", {
                children: dm(`${cm}:codexHintLabel`)
              }), (0, qm.jsx)("p", {
                children: Hm.codexEntryHint
              })]
            }), (0, qm.jsx)("p", {
              className: "CodexClearance",
              children: dm(rm[Hm.codexEntryDifficulty])
            })]
          })]
        })
      })
    }

    function im(mm) {
      let {
        controller: Hm
      } = mm;
      const Um = (0, Fm.h)(em, Hm.getSnapshot()),
        {
          t: dm
        } = (0, hm.I)();
      if (0 === Um.entries.length) return null;
      const xm = Um.entries.find((mm => mm.codexEntryId === Um.selectedId)),
        Am = Um.entries.filter((mm => "codexContained" === mm.codexEntryState)).length,
        Dm = Um.entries.map((mm => mm.codexEntryId)).sort().indexOf(xm.codexEntryId) + 1;
      return (0, qm.jsxs)(tm, {
        open: Um.open,
        onDismiss: Hm.dismiss,
        title: dm(`${cm}:codexTitle`),
        className: "ContainmentCodexPanel",
        headerExtra: (0, qm.jsx)(wm, {
          contained: Am,
          total: Um.entries.length
        }),
        children: [(0, qm.jsx)("div", {
          className: "BoardTiles",
          children: Um.entries.map((mm => (0, qm.jsx)(fm, {
            entry: mm,
            selected: mm === xm,
            onSelect: Hm.select
          }, mm.codexEntryId)))
        }), (0, qm.jsx)(Ym, {
          entry: xm,
          fileNumber: Dm
        })]
      })
    }
    var mH = Um(151),
      HH = Um(40075);
    class UH extends Tm.d {
      constructor(mm, Hm, Um, dm, xm, Am) {
        super(mm, Hm, Um), this.requests = dm, this.toRequest = xm, this.predict = Am, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = mm => {
          this.selectedId = mm, this.emit()
        }, this.act = (mm, Hm) => {
          if (!this.open || null === this.board || !this.requests.send(this.toRequest(mm, Hm), this.rollBack)) return;
          const Um = this.predict(this.board, mm, Hm);
          null !== Um && (this.board = Um.board, this.notice = Um.notice, this.emit())
        }, this.rollBack = () => {
          this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
        }, this.unsubscribeRequests = dm.subscribe((() => {
          this.emit()
        }))
      }
      ab(mm) {
        const Hm = this.messageOpens(mm);
        if (Hm && this.open) return this.board === this.confirmed && (this.board = mm), this.confirmed = mm, void this.emit();
        this.board = mm, this.confirmed = mm;
        const Um = this.requests.settle();
        if (Hm) return this.notice = null, this.selectedId = this.openingSelection(mm), void this.show();
        const dm = this.messageNotice(mm);
        (null !== dm || Um) && (this.notice = dm), this.emit()
      }
      dispose() {
        this.unsubscribeRequests(), super.dispose()
      }
      onClosed() {
        this.notice = null
      }
    }

    function dH(mm, Hm) {
      return mm.loadoutCoins >= Hm.loadoutCostCoins && Hm.loadoutCostParts.every((Hm => function(mm, Hm) {
        return xH(mm, Hm).loadoutHeldPartAmount
      }(mm, Hm.loadoutPartCurrency) >= Hm.loadoutPartAmount))
    }

    function xH(mm, Hm) {
      return mm.loadoutHeldParts.find((mm => mm.loadoutHeldPartCurrency === Hm))
    }

    function AH(mm, Hm) {
      return mm.loadoutSlots.find((mm => mm.loadoutSlotKind === Hm))
    }

    function DH(mm) {
      return mm.loadoutPerks.filter((mm => mm.loadoutPerkEquipped)).length >= mm.loadoutMaxPerks
    }

    function BH(mm, Hm, Um) {
      for (const xm of mm.loadoutSlots) {
        const dm = xm.loadoutSlotOptions.find((mm => mm.loadoutOptionId === Um));
        if (dm) return "loadoutArmour" === xm.loadoutSlotKind ? LH(mm, xm, dm, Hm) : PH(mm, xm, dm, Hm)
      }
      const dm = mm.loadoutPerks.find((mm => mm.loadoutPerkId === Um));
      return dm ? function(mm, Hm, Um) {
        const dm = Hm.loadoutPerkOwned,
          xm = Hm.loadoutPerkEquipped,
          Am = Hm.loadoutPerkName,
          Dm = DH(mm);
        if ("loadoutUnlock" === Um) {
          if (dm || !dH(mm, Hm.loadoutPerkCost)) return null;
          const Um = {
            ...Hm,
            loadoutPerkOwned: !0,
            loadoutPerkEquipped: !Dm
          };
          return {
            board: hH(bH(mm, Hm.loadoutPerkCost), Um),
            notice: aH(Dm ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", Am)
          }
        }
        if ("loadoutUpgrade" === Um || !dm || "loadoutEquip" === Um === xm || !xm && Dm) return null;
        return {
          board: hH(mm, {
            ...Hm,
            loadoutPerkEquipped: !xm
          }),
          notice: aH(xm ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", Am)
        }
      }(mm, dm, Hm) : null
    }

    function PH(mm, Hm, Um, dm) {
      const xm = Um.loadoutOptionOwnedTier,
        Am = Um.loadoutOptionName;
      if ("loadoutEquip" === dm) return 0 === xm ? null : {
        board: FH(mm, Hm, Um.loadoutOptionId, null),
        notice: aH("loadoutNoticeEquipped", Am)
      };
      const Dm = "loadoutUnlock" === dm;
      if (Dm && 0 !== xm || "loadoutUpgrade" === dm && (0 === xm || xm >= Um.loadoutOptionTiers.length) || "loadoutUnequip" === dm) return null;
      const Bm = Um.loadoutOptionTiers[xm].loadoutTierCost;
      if (!dH(mm, Bm)) return null;
      const Pm = {
          ...Um,
          loadoutOptionOwnedTier: xm + 1
        },
        Lm = Dm ? Um.loadoutOptionId : Hm.loadoutSlotEquippedId;
      return {
        board: FH(bH(mm, Bm), Hm, Lm, Pm),
        notice: Dm ? aH("loadoutNoticeUnlocked", Am) : aH("loadoutNoticeUpgraded", Am, xm + 1)
      }
    }

    function LH(mm, Hm, Um, dm) {
      const xm = Um.loadoutOptionOwnedTier > 0,
        Am = Um.loadoutOptionName;
      if ("loadoutEquip" === dm && xm) return {
        board: FH(mm, Hm, Um.loadoutOptionId, null),
        notice: aH("loadoutNoticeEquipped", Am)
      };
      const Dm = Um.loadoutOptionTiers[0].loadoutTierCost;
      return "loadoutUnlock" !== dm || xm || !dH(mm, Dm) ? null : {
        board: FH(bH(mm, Dm), Hm, Um.loadoutOptionId, {
          ...Um,
          loadoutOptionOwnedTier: 1
        }),
        notice: aH("loadoutNoticeUnlocked", Am)
      }
    }

    function FH(mm, Hm, Um, dm) {
      const xm = {
        ...Hm,
        loadoutSlotEquippedId: Um,
        loadoutSlotOptions: Hm.loadoutSlotOptions.map((mm => null !== dm && mm.loadoutOptionId === dm.loadoutOptionId ? dm : mm))
      };
      return {
        ...mm,
        loadoutSlots: mm.loadoutSlots.map((mm => mm === Hm ? xm : mm))
      }
    }

    function hH(mm, Hm) {
      return {
        ...mm,
        loadoutPerks: mm.loadoutPerks.map((mm => mm.loadoutPerkId === Hm.loadoutPerkId ? Hm : mm))
      }
    }

    function bH(mm, Hm) {
      return {
        ...mm,
        loadoutCoins: mm.loadoutCoins - Hm.loadoutCostCoins,
        loadoutHeldParts: mm.loadoutHeldParts.map((mm => {
          const Um = Hm.loadoutCostParts.find((Hm => Hm.loadoutPartCurrency === mm.loadoutHeldPartCurrency));
          return Um ? {
            ...mm,
            loadoutHeldPartAmount: mm.loadoutHeldPartAmount - Um.loadoutPartAmount
          } : mm
        }))
      }
    }

    function aH(mm, Hm) {
      return {
        loadoutNoticeKey: mm,
        loadoutNoticeRefused: !1,
        loadoutNoticeName: Hm,
        loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
      }
    }
    const kH = "containmentLoadoutView";
    class RH extends UH {
      constructor(mm, Hm, Um, dm) {
        super(mm, Hm, Um, dm, ((mm, Hm) => ({
          messageType: "containmentLoadoutAction",
          data: {
            loadoutAction: mm,
            loadoutOptionId: Hm
          }
        })), BH), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = mm => {
          this.slot = mm, this.selectedId = lH(this.board, mm), this.emit()
        }
      }
      messageOpens(mm) {
        return mm.loadoutMessageOpens
      }
      messageNotice(mm) {
        return mm.loadoutNotice
      }
      openingSelection(mm) {
        return lH(mm, this.slot)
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

    function lH(mm, Hm) {
      if ("loadoutPerks" === Hm) {
        var Um;
        const Hm = mm.loadoutPerks;
        return (null !== (Um = Hm.find((mm => mm.loadoutPerkEquipped))) && void 0 !== Um ? Um : Hm[0]).loadoutPerkId
      }
      return AH(mm, Hm).loadoutSlotEquippedId
    }
    const IH = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
    var NH = Um(39798),
      sH = Um(1559);
    const pH = {
        loadoutPrimary: `${cm}:loadoutSlotPrimary`,
        loadoutSecondary: `${cm}:loadoutSlotSecondary`,
        loadoutOffensive: `${cm}:loadoutSlotOffensive`,
        loadoutSelfHelp: `${cm}:loadoutSlotSelfHelp`,
        loadoutArmour: `${cm}:loadoutSlotArmour`,
        loadoutPerks: `${cm}:loadoutSlotPerks`
      },
      MH = {
        section: "right",
        Mk: "bottom",
        act: "top"
      },
      KH = (0, dm.createContext)({
        step: null,
        targetRef: () => {}
      });

    function QH() {
      const {
        step: mm,
        targetRef: Hm
      } = (0, dm.useContext)(KH);
      return (Um, dm) => (null === mm || void 0 === mm ? void 0 : mm.kind) === Um && mm.id === dm ? Hm : void 0
    }

    function qH(mm, Hm) {
      const Um = Hm.loadoutTargetId;
      if ("loadoutPerks" === Hm.loadoutTargetSection) {
        const Hm = mm.loadoutPerks.find((mm => mm.loadoutPerkId === Um));
        return {
          name: Hm.loadoutPerkName,
          owned: Hm.loadoutPerkOwned,
          equipped: Hm.loadoutPerkEquipped
        }
      }
      const dm = AH(mm, Hm.loadoutTargetSection),
        xm = dm.loadoutSlotOptions.find((mm => mm.loadoutOptionId === Um));
      return {
        name: xm.loadoutOptionName,
        owned: xm.loadoutOptionOwnedTier > 0,
        equipped: dm.loadoutSlotEquippedId === Um
      }
    }

    function cH(mm, Hm, Um, dm) {
      const [xm, Am] = mm(`${cm}:${Hm}`, {
        [Um]: "\x01"
      }).split("\x01");
      return (0, qm.jsxs)(qm.Fragment, {
        children: [xm, (0, qm.jsx)("span", {
          className: "LoadoutWalkthroughName",
          children: dm
        }), Am]
      })
    }

    function vH(mm) {
      let {
        view: Hm,
        onDismiss: Um,
        children: xm
      } = mm;
      const {
        t: Am
      } = (0, hm.I)(), Dm = Hm.loadout, Bm = Hm.open ? Dm.loadoutWalkthrough.map((mm => ({
        target: mm,
        info: qH(Dm, mm)
      }))).find((mm => {
        let {
          info: Hm
        } = mm;
        return !Hm.equipped
      })) : void 0;
      let Pm = null,
        Lm = null;
      if (void 0 !== Bm) {
        const {
          target: mm,
          info: Um
        } = Bm;
        Hm.slot !== mm.loadoutTargetSection ? (Pm = {
          kind: "section",
          id: mm.loadoutTargetSection
        }, Lm = cH(Am, "loadoutWalkthroughSection", "section", Am(pH[mm.loadoutTargetSection]))) : Hm.selectedId !== mm.loadoutTargetId ? (Pm = {
          kind: "Mk",
          id: mm.loadoutTargetId
        }, Lm = cH(Am, "loadoutWalkthroughPick", "name", Um.name)) : (Pm = {
          kind: "act",
          id: mm.loadoutTargetId
        }, Lm = cH(Am, Um.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", Um.name))
      }
      const Fm = null === Pm ? null : function(mm) {
          return `${mm.kind}:${mm.id}`
        }(Pm),
        [bm, am] = (0, dm.useState)(null),
        km = (0, dm.useCallback)((mm => {
          am((Hm => null !== mm ? {
            key: Fm,
            node: mm
          } : (null === Hm || void 0 === Hm ? void 0 : Hm.key) === Fm ? null : Hm))
        }), [Fm]),
        Rm = null !== Fm && (null === bm || void 0 === bm ? void 0 : bm.key) === Fm ? bm.node : null;
      return (0, qm.jsxs)(KH.Provider, {
        value: {
          step: Pm,
          targetRef: km
        },
        children: [xm, null !== Pm && null !== Rm && (0, qm.jsx)(XH, {
          target: Rm,
          placement: MH[Pm.kind],
          onDismiss: Um,
          children: Lm
        }, Fm)]
      })
    }

    function XH(mm) {
      let {
        target: Hm,
        placement: Um,
        onDismiss: xm,
        children: Am
      } = mm;
      const {
        t: Dm
      } = (0, hm.I)(), Bm = (0, dm.useRef)(Hm);
      return Bm.current = Hm, (0, sH.v)("popup", Bm, xm), (0, qm.jsxs)(NH.f, {
        target: Hm,
        placement: Um,
        className: "LoadoutWalkthroughStep",
        spotlightMargin: 10,
        children: [(0, qm.jsxs)("div", {
          className: "LoadoutWalkthroughHeader",
          children: [(0, qm.jsx)("img", {
            className: "LoadoutWalkthroughPortrait",
            src: IH,
            alt: "",
            draggable: !1
          }), (0, qm.jsx)("span", {
            className: "LoadoutWalkthroughSpeaker",
            children: Dm(`${cm}:operatorName`)
          }), (0, qm.jsx)(km.f, {
            onClick: xm,
            ariaLabel: Dm(`${cm}:loadoutWalkthroughClose`),
            padIgnore: !0
          })]
        }), (0, qm.jsx)("p", {
          className: "LoadoutWalkthroughText",
          children: Am
        })]
      })
    }
    const tH = new Set(["loadoutStatReload", "loadoutStatResupply"]);

    function jH(mm) {
      let {
        cost: Hm,
        loadout: Um
      } = mm;
      const {
        t: dm
      } = (0, hm.I)();
      return Hm.loadoutCostCoins <= 0 && 0 === Hm.loadoutCostParts.length ? (0, qm.jsx)("span", {
        className: "LoadoutCost",
        children: dm(`${cm}:loadoutFree`)
      }) : (0, qm.jsxs)("span", {
        className: "LoadoutCost",
        children: [Hm.loadoutCostCoins > 0 && (0, qm.jsx)(Cm, {
          itemName: Xm,
          amount: Hm.loadoutCostCoins,
          held: Um.loadoutCoins
        }), Hm.loadoutCostParts.map((mm => {
          const Hm = xH(Um, mm.loadoutPartCurrency);
          return (0, qm.jsx)(Cm, {
            itemName: Hm.loadoutHeldPartItem,
            amount: mm.loadoutPartAmount,
            held: Hm.loadoutHeldPartAmount
          }, mm.loadoutPartCurrency)
        }))]
      })
    }
    const ZH = {
      loadoutStatFireRate: `${cm}:loadoutUnitPerMinute`,
      loadoutStatReload: `${cm}:loadoutUnitSeconds`,
      loadoutStatResupply: `${cm}:loadoutUnitSeconds`
    };

    function CH(mm) {
      return "loadoutStatPotency" === mm.loadoutStatKind ? (0, mH.x)(mm.loadoutStatValue) : String(mm.loadoutStatValue)
    }

    function nH(mm) {
      var Hm;
      let {
        option: Um
      } = mm;
      const {
        t: dm
      } = (0, hm.I)(), xm = Um.loadoutOptionTiers, Am = null === (Hm = xm[0]) || void 0 === Hm ? void 0 : Hm.loadoutTierStats.map((mm => mm.loadoutStatKind));
      if (!Am || 0 === Am.length) return null;
      const Dm = Um.loadoutOptionOwnedTier,
        Bm = (mm, Hm) => {
          var Um;
          return null === (Um = xm[mm]) || void 0 === Um ? void 0 : Um.loadoutTierStats.find((mm => mm.loadoutStatKind === Hm))
        };
      return (0, qm.jsxs)("table", {
        className: "LoadoutTierTable",
        children: [(0, qm.jsx)("thead", {
          children: (0, qm.jsxs)("tr", {
            children: [(0, qm.jsx)("th", {}), xm.map(((mm, Hm) => (0, qm.jsx)("th", {
              className: Lm()({
                Current: Hm + 1 === Dm,
                Next: Hm === Dm
              }),
              children: dm(`${cm}:loadoutTier`, {
                tier: (0, mH.x)(Hm + 1)
              })
            }, Hm)))]
          })
        }), (0, qm.jsx)("tbody", {
          children: Am.map((mm => {
            const Hm = ZH[mm];
            return (0, qm.jsxs)("tr", {
              children: [(0, qm.jsxs)("th", {
                scope: "row",
                children: [dm(`${cm}:${mm}`), Hm && (0, qm.jsx)("span", {
                  className: "LoadoutStatUnit",
                  children: dm(Hm)
                })]
              }), xm.map(((Hm, Um) => {
                const dm = Bm(Um, mm),
                  xm = Um > 0 ? Bm(Um - 1, mm) : void 0,
                  Am = dm && xm ? dm.loadoutStatValue - xm.loadoutStatValue : 0,
                  Pm = tH.has(mm) ? Am < 0 : Am > 0,
                  Fm = Um === Dm;
                return (0, qm.jsxs)("td", {
                  className: Lm()({
                    Current: Um + 1 === Dm,
                    Next: Fm,
                    Gain: Pm,
                    Owned: Um < Dm
                  }),
                  children: [Fm && Pm && (0, qm.jsx)("span", {
                    className: "LoadoutGainArrow",
                    "aria-hidden": "true",
                    children: Am < 0 ? "\u25bc" : "\u25b2"
                  }), dm ? CH(dm) : "-"]
                }, Um)
              }))]
            }, mm)
          }))
        })]
      })
    }

    function oH(mm) {
      let {
        view: Hm,
        controller: Um,
        slot: dm,
        option: xm
      } = mm;
      const {
        t: Am
      } = (0, hm.I)(), Dm = Hm.loadout, Bm = xm.loadoutOptionOwnedTier, Pm = xm.loadoutOptionTiers.length, Lm = dm.loadoutSlotEquippedId === xm.loadoutOptionId, Fm = Bm < Pm ? xm.loadoutOptionTiers[Bm].loadoutTierCost : null, bm = null !== Fm && dH(Dm, Fm), am = xm.loadoutOptionId, Rm = QH();
      return (0, qm.jsxs)(qm.Fragment, {
        children: [(0, qm.jsx)(JH, {
          icon: xm.loadoutOptionIcon,
          name: xm.loadoutOptionName,
          status: 0 === Bm ? Am(`${cm}:loadoutLocked`) : Pm > 1 ? Am(`${cm}:loadoutTier`, {
            tier: (0, mH.x)(Bm)
          }) : null,
          locked: 0 === Bm,
          equipped: Lm
        }), (0, qm.jsx)("p", {
          className: "BoardDescription",
          children: xm.loadoutOptionDescription
        }), (0, qm.jsx)(nH, {
          option: xm
        }), (0, qm.jsxs)("div", {
          ref: Rm("act", am),
          className: "BoardActions",
          children: [null !== Fm && (0, qm.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, qm.jsx)(jH, {
              cost: Fm,
              loadout: Dm
            }), (0, qm.jsx)(km.h, {
              disabled: !bm || Hm.pending,
              onClick: () => {
                Um.act(0 === Bm ? "loadoutUnlock" : "loadoutUpgrade", am)
              },
              children: 0 === Bm ? Am(`${cm}:loadoutUnlock`) : Am(`${cm}:loadoutUpgrade`, {
                tier: (0, mH.x)(Bm + 1)
              })
            })]
          }), null === Fm && Pm > 1 && (0, qm.jsx)("span", {
            className: "BoardHint",
            children: Am(`${cm}:loadoutMaxed`)
          }), Bm > 0 && !Lm && (0, qm.jsx)(km.d, {
            disabled: Hm.pending,
            onClick: () => {
              Um.act("loadoutEquip", am)
            },
            children: Am(`${cm}:loadoutEquip`)
          })]
        })]
      })
    }

    function zH(mm) {
      let {
        view: Hm,
        controller: Um,
        perk: dm
      } = mm;
      const {
        t: xm
      } = (0, hm.I)(), Am = Hm.loadout, Dm = DH(Am), Bm = dm.loadoutPerkId, Pm = QH();
      return (0, qm.jsxs)(qm.Fragment, {
        children: [(0, qm.jsx)(JH, {
          icon: dm.loadoutPerkIcon,
          name: dm.loadoutPerkName,
          status: dm.loadoutPerkOwned ? null : xm(`${cm}:loadoutLocked`),
          locked: !dm.loadoutPerkOwned,
          equipped: dm.loadoutPerkEquipped
        }), (0, qm.jsx)("p", {
          className: "BoardDescription",
          children: dm.loadoutPerkDescription
        }), (0, qm.jsxs)("div", {
          ref: Pm("act", Bm),
          className: "BoardActions",
          children: [!dm.loadoutPerkOwned && (0, qm.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, qm.jsx)(jH, {
              cost: dm.loadoutPerkCost,
              loadout: Am
            }), (0, qm.jsx)(km.h, {
              disabled: !dH(Am, dm.loadoutPerkCost) || Hm.pending,
              onClick: () => {
                Um.act("loadoutUnlock", Bm)
              },
              children: xm(`${cm}:loadoutUnlock`)
            })]
          }), dm.loadoutPerkOwned && !dm.loadoutPerkEquipped && (0, qm.jsx)(km.d, {
            disabled: Dm || Hm.pending,
            onClick: () => {
              Um.act("loadoutEquip", Bm)
            },
            children: xm(`${cm}:loadoutEquip`)
          }), dm.loadoutPerkOwned && !dm.loadoutPerkEquipped && Dm && (0, qm.jsx)("span", {
            className: "BoardHint",
            children: xm(`${cm}:loadoutSocketsFullHint`)
          }), dm.loadoutPerkEquipped && (0, qm.jsx)(km.X, {
            disabled: Hm.pending,
            onClick: () => {
              Um.act("loadoutUnequip", Bm)
            },
            children: xm(`${cm}:loadoutUnequip`)
          })]
        })]
      })
    }

    function JH(mm) {
      let {
        icon: Hm,
        name: Um,
        status: dm,
        locked: xm,
        equipped: Am
      } = mm;
      const {
        t: Dm
      } = (0, hm.I)();
      return (0, qm.jsxs)(Jm, {
        icon: (0, qm.jsx)(jm, {
          itemName: Hm
        }),
        name: Um,
        children: [null !== dm && (0, qm.jsx)("span", {
          className: Lm()("LoadoutStatusText", {
            Locked: xm
          }),
          children: dm
        }), Am && (0, qm.jsx)("span", {
          className: "BoardBadge",
          children: Dm(`${cm}:loadoutEquippedBadge`)
        })]
      })
    }

    function uH(mm) {
      let {
        view: Hm,
        controller: Um
      } = mm;
      const dm = Hm.loadout;
      if ("loadoutPerks" === Hm.slot) {
        const mm = dm.loadoutPerks.find((mm => mm.loadoutPerkId === Hm.selectedId));
        return (0, qm.jsx)("section", {
          className: "BoardDetail",
          children: mm && (0, qm.jsx)(zH, {
            view: Hm,
            controller: Um,
            perk: mm
          })
        })
      }
      const xm = AH(dm, Hm.slot),
        Am = xm.loadoutSlotOptions.find((mm => mm.loadoutOptionId === Hm.selectedId));
      return (0, qm.jsx)("section", {
        className: "BoardDetail",
        children: Am && (0, qm.jsx)(oH, {
          view: Hm,
          controller: Um,
          slot: xm,
          option: Am
        })
      })
    }

    function TH(mm) {
      let {
        view: Hm,
        controller: Um
      } = mm;
      const {
        t: dm
      } = (0, hm.I)(), xm = Hm.loadout, Am = QH();
      return (0, qm.jsxs)("nav", {
        className: "LoadoutKit",
        "aria-label": dm(`${cm}:loadoutKit`),
        children: [xm.loadoutSlots.map((mm => {
          const xm = mm.loadoutSlotOptions.find((Hm => Hm.loadoutOptionId === mm.loadoutSlotEquippedId));
          return (0, qm.jsxs)("button", {
            ref: Am("section", mm.loadoutSlotKind),
            type: "button",
            className: Lm()("LoadoutKitSlot", {
              Selected: Hm.slot === mm.loadoutSlotKind
            }),
            onClick: () => {
              Um.selectSlot(mm.loadoutSlotKind)
            },
            children: [(0, qm.jsx)("span", {
              className: "LoadoutKitIcon",
              children: xm && (0, qm.jsx)(jm, {
                itemName: xm.loadoutOptionIcon
              })
            }), (0, qm.jsxs)("span", {
              className: "LoadoutKitText",
              children: [(0, qm.jsxs)("span", {
                className: "LoadoutKitTop",
                children: [(0, qm.jsx)("span", {
                  className: "LoadoutKitLabel",
                  children: dm(pH[mm.loadoutSlotKind])
                }), xm && (0, qm.jsx)(HH.e, {
                  owned: xm.loadoutOptionOwnedTier,
                  total: xm.loadoutOptionTiers.length
                })]
              }), (0, qm.jsx)("span", {
                className: "LoadoutKitName",
                children: null === xm || void 0 === xm ? void 0 : xm.loadoutOptionName
              })]
            })]
          }, mm.loadoutSlotKind)
        })), (0, qm.jsx)(eH, {
          view: Hm,
          controller: Um
        })]
      })
    }

    function eH(mm) {
      let {
        view: Hm,
        controller: Um
      } = mm;
      const {
        t: dm
      } = (0, hm.I)(), xm = Hm.loadout, Am = xm.loadoutPerks.filter((mm => mm.loadoutPerkEquipped)), Dm = QH();
      return (0, qm.jsxs)("button", {
        ref: Dm("section", "loadoutPerks"),
        type: "button",
        className: Lm()("LoadoutKitSlot", "LoadoutPerks", {
          Selected: "loadoutPerks" === Hm.slot
        }),
        onClick: () => {
          Um.selectSlot("loadoutPerks")
        },
        children: [(0, qm.jsxs)("span", {
          className: "LoadoutKitTop",
          children: [(0, qm.jsx)("span", {
            className: "LoadoutKitLabel",
            children: dm(pH.loadoutPerks)
          }), (0, qm.jsx)("span", {
            className: "LoadoutPerkCount",
            children: dm(`${cm}:loadoutPerkCount`, {
              equipped: String(Am.length),
              max: String(xm.loadoutMaxPerks)
            })
          })]
        }), (0, qm.jsx)("span", {
          className: "LoadoutSockets",
          children: Array.from({
            length: xm.loadoutMaxPerks
          }, ((mm, Hm) => {
            const Um = Am[Hm];
            return (0, qm.jsxs)("span", {
              className: Lm()("LoadoutSocket", {
                Filled: Um,
                Empty: !Um
              }),
              children: [(0, qm.jsx)("span", {
                className: "LoadoutSocketWell",
                children: Um && (0, qm.jsx)(jm, {
                  itemName: Um.loadoutPerkIcon
                })
              }), (0, qm.jsx)("span", {
                className: "LoadoutSocketName",
                children: Um ? Um.loadoutPerkName : dm(`${cm}:loadoutPerkSocketEmpty`)
              })]
            }, Hm)
          }))
        })]
      })
    }

    function SH(mm) {
      let {
        icon: Hm,
        name: Um,
        selected: dm,
        equipped: xm,
        locked: Am,
        ownedTier: Dm,
        tiers: Bm,
        buttonRef: Pm,
        onSelect: Lm
      } = mm;
      const {
        t: Fm
      } = (0, hm.I)();
      return (0, qm.jsxs)(zm, {
        icon: (0, qm.jsx)(jm, {
          itemName: Hm
        }),
        name: Um,
        selected: dm,
        locked: Am,
        buttonRef: Pm,
        onSelect: Lm,
        children: [xm && (0, qm.jsx)("span", {
          className: "BoardBadge",
          children: Fm(`${cm}:loadoutEquippedBadge`)
        }), Am && (0, qm.jsx)("span", {
          className: "BoardBadge Muted",
          children: Fm(`${cm}:loadoutLocked`)
        }), !Am && (0, qm.jsx)(HH.e, {
          owned: Dm,
          total: Bm
        })]
      })
    }

    function rH(mm) {
      let {
        view: Hm,
        controller: Um
      } = mm;
      const dm = Hm.loadout,
        xm = QH();
      if ("loadoutPerks" === Hm.slot) return (0, qm.jsx)("div", {
        className: "BoardTiles",
        children: dm.loadoutPerks.map((mm => (0, qm.jsx)(SH, {
          icon: mm.loadoutPerkIcon,
          name: mm.loadoutPerkName,
          selected: Hm.selectedId === mm.loadoutPerkId,
          equipped: mm.loadoutPerkEquipped,
          locked: !mm.loadoutPerkOwned,
          ownedTier: 0,
          tiers: 0,
          buttonRef: xm("Mk", mm.loadoutPerkId),
          onSelect: () => {
            Um.select(mm.loadoutPerkId)
          }
        }, mm.loadoutPerkId)))
      });
      const Am = AH(dm, Hm.slot);
      return (0, qm.jsx)("div", {
        className: "BoardTiles",
        children: Am.loadoutSlotOptions.map((mm => (0, qm.jsx)(SH, {
          icon: mm.loadoutOptionIcon,
          name: mm.loadoutOptionName,
          selected: Hm.selectedId === mm.loadoutOptionId,
          equipped: Am.loadoutSlotEquippedId === mm.loadoutOptionId,
          locked: 0 === mm.loadoutOptionOwnedTier,
          ownedTier: mm.loadoutOptionOwnedTier,
          tiers: mm.loadoutOptionTiers.length,
          buttonRef: xm("Mk", mm.loadoutOptionId),
          onSelect: () => {
            Um.select(mm.loadoutOptionId)
          }
        }, mm.loadoutOptionId)))
      })
    }

    function gH(mm) {
      let {
        loadout: Hm
      } = mm;
      return (0, qm.jsx)(um, {
        coins: Hm.loadoutCoins,
        children: Hm.loadoutHeldParts.filter((mm => mm.loadoutHeldPartAmount > 0)).map((mm => (0, qm.jsx)(Cm, {
          itemName: mm.loadoutHeldPartItem,
          amount: mm.loadoutHeldPartAmount
        }, mm.loadoutHeldPartCurrency)))
      })
    }

    function yH(mm) {
      let {
        controller: Hm
      } = mm;
      const Um = (0, Fm.h)(kH, Hm.getSnapshot()),
        {
          t: dm
        } = (0, hm.I)();
      if (null === Um.loadout) return null;
      const xm = Um.notice;
      return (0, qm.jsx)(vH, {
        view: Um,
        onDismiss: Hm.dismiss,
        children: (0, qm.jsxs)(tm, {
          open: Um.open,
          onDismiss: Hm.dismiss,
          title: dm(`${cm}:loadoutTitle`),
          className: "ContainmentLoadoutPanel",
          headerExtra: (0, qm.jsx)(gH, {
            loadout: Um.loadout
          }),
          statusRefused: null === xm || void 0 === xm ? void 0 : xm.loadoutNoticeRefused,
          status: (0, qm.jsxs)(qm.Fragment, {
            children: [(0, qm.jsx)("span", {
              className: "LoadoutRadioBadge",
              children: dm(`${cm}:loadoutRadioBadge`)
            }), null !== xm && dm(`${cm}:${xm.loadoutNoticeKey}`, {
              name: xm.loadoutNoticeName,
              tier: (0, mH.x)(xm.loadoutNoticeTier),
              max: String(Um.loadout.loadoutMaxPerks)
            })]
          }),
          children: [(0, qm.jsx)(TH, {
            view: Um,
            controller: Hm
          }), (0, qm.jsx)(rH, {
            view: Um,
            controller: Hm
          }), (0, qm.jsx)(uH, {
            view: Um,
            controller: Hm
          })]
        })
      })
    }

    function EH(mm, Hm, Um) {
      const dm = mm.locatorEntries.find((mm => mm.locatorEntryId === Um));
      if (!dm) return null;
      const xm = dm.locatorEntryName;
      if ("locatorDisarm" === Hm) return dm.locatorEntryArmed ? {
        board: VH(mm, null),
        notice: WH("locatorNoticeDisarmed", xm)
      } : null;
      if ("locatorArm" === Hm) return dm.locatorEntryOwned && !dm.locatorEntryArmed ? {
        board: VH(mm, Um),
        notice: WH("locatorNoticeArmed", xm)
      } : null;
      if (dm.locatorEntryOwned || mm.locatorCoins < dm.locatorEntryPrice) return null;
      const Am = VH({
        ...mm,
        locatorCoins: mm.locatorCoins - dm.locatorEntryPrice
      }, Um);
      return {
        board: {
          ...Am,
          locatorEntries: Am.locatorEntries.map((mm => mm.locatorEntryId === Um ? {
            ...mm,
            locatorEntryOwned: !0
          } : mm))
        },
        notice: WH("locatorNoticeBought", xm)
      }
    }

    function VH(mm, Hm) {
      return {
        ...mm,
        locatorEntries: mm.locatorEntries.map((mm => {
          const Um = mm.locatorEntryId === Hm;
          return mm.locatorEntryArmed === Um ? mm : {
            ...mm,
            locatorEntryArmed: Um
          }
        }))
      }
    }

    function WH(mm, Hm) {
      return {
        locatorNoticeKey: mm,
        locatorNoticeRefused: !1,
        locatorNoticeName: Hm
      }
    }
    const OH = "containmentLocatorView";
    class fH extends UH {
      constructor(mm, Hm, Um, dm) {
        super(mm, Hm, Um, dm, ((mm, Hm) => ({
          messageType: "containmentLocatorAction",
          data: {
            locatorAction: mm,
            locatorAnomalyId: Hm
          }
        })), EH), this.snapshot = this.buildSnapshot()
      }
      messageOpens(mm) {
        return mm.locatorMessageOpens
      }
      messageNotice(mm) {
        return mm.locatorNotice
      }
      openingSelection(mm) {
        var Hm;
        const Um = mm.locatorEntries;
        return (null !== (Hm = Um.find((mm => mm.locatorEntryArmed))) && void 0 !== Hm ? Hm : Um[0]).locatorEntryId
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
    const GH = {
        locatorContained: `${cm}:locatorFlavourContained`,
        locatorEncountered: `${cm}:locatorFlavourEncountered`,
        locatorUnseen: `${cm}:locatorFlavourUnseen`
      },
      wH = {
        codexAnyDifficulty: null,
        codexNormalOnly: `${cm}:locatorAttunedNormal`,
        codexHardOnly: `${cm}:locatorAttunedHard`
      };

    function YH() {
      return (0, qm.jsx)(qm.Fragment, {
        children: Array.from({
          length: 5
        }, ((mm, Hm) => (0, qm.jsx)("span", {
          className: "LocatorFly",
          children: (0, qm.jsx)("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
            alt: "",
            draggable: !1
          })
        }, Hm)))
      })
    }

    function iH(mm) {
      let {
        entry: Hm
      } = mm;
      const {
        t: Um
      } = (0, hm.I)();
      return Hm.locatorEntryArmed ? (0, qm.jsx)("span", {
        className: "BoardBadge Armed",
        children: Um(`${cm}:locatorArmedBadge`)
      }) : Hm.locatorEntryOwned ? (0, qm.jsx)("span", {
        className: "BoardBadge",
        children: Um(`${cm}:locatorOwnedBadge`)
      }) : null
    }

    function mU(mm) {
      let {
        entry: Hm,
        coins: Um,
        inTile: dm = !1
      } = mm;
      return (0, qm.jsx)(Cm, {
        itemName: Xm,
        amount: Hm.locatorEntryPrice,
        held: Um,
        inTile: dm
      })
    }

    function HU(mm) {
      let {
        view: Hm,
        controller: Um,
        entry: dm
      } = mm;
      const {
        t: xm
      } = (0, hm.I)(), Am = dm.locatorEntryId, Dm = Hm.locators.locatorEntries.find((mm => mm.locatorEntryArmed && mm !== dm));
      return (0, qm.jsxs)("div", {
        className: "BoardActions",
        children: [dm.locatorEntryArmed && (0, qm.jsx)(km.X, {
          disabled: Hm.pending,
          onClick: () => {
            Um.act("locatorDisarm", Am)
          },
          children: xm(`${cm}:locatorDisarm`)
        }), dm.locatorEntryOwned && !dm.locatorEntryArmed && (0, qm.jsx)(km.d, {
          disabled: Hm.pending,
          onClick: () => {
            Um.act("locatorArm", Am)
          },
          children: xm(`${cm}:locatorArm`)
        }), !dm.locatorEntryOwned && (0, qm.jsxs)("div", {
          className: "LocatorBuy",
          children: [(0, qm.jsx)(mU, {
            entry: dm,
            coins: Hm.locators.locatorCoins
          }), (0, qm.jsx)(km.h, {
            disabled: Hm.locators.locatorCoins < dm.locatorEntryPrice || Hm.pending,
            onClick: () => {
              Um.act("locatorBuy", Am)
            },
            children: xm(`${cm}:locatorBuy`)
          })]
        }), Dm && !dm.locatorEntryArmed && (0, qm.jsx)("span", {
          className: "BoardHint",
          children: xm(`${cm}:locatorReplacesHint`, {
            name: Dm.locatorEntryName
          })
        })]
      })
    }

    function UU(mm) {
      let {
        entry: Hm
      } = mm;
      return "locatorUnseen" === Hm.locatorEntryStanding ? (0, qm.jsx)(jm, {
        itemName: "Compass"
      }) : (0, qm.jsx)(Zm, {
        anomalyId: Hm.locatorEntryId,
        caught: "locatorContained" === Hm.locatorEntryStanding
      })
    }

    function dU(mm) {
      let {
        view: Hm,
        controller: Um,
        entry: dm
      } = mm;
      const {
        t: xm
      } = (0, hm.I)(), Am = wH[dm.locatorEntryDifficulty];
      return (0, qm.jsxs)("section", {
        className: "BoardDetail",
        children: [(0, qm.jsxs)("div", {
          className: Lm()("LocatorLabel", {
            Armed: dm.locatorEntryArmed
          }),
          children: [(0, qm.jsx)(Jm, {
            icon: (0, qm.jsx)(UU, {
              entry: dm
            }),
            name: xm(`${cm}:locatorName`, {
              name: dm.locatorEntryName
            }),
            children: (0, qm.jsx)(iH, {
              entry: dm
            })
          }), (0, qm.jsx)("p", {
            className: "BoardDescription",
            children: xm(dm.locatorEntryArmed ? `${cm}:locatorFlavourArmed` : GH[dm.locatorEntryStanding])
          }), null !== Am && (0, qm.jsx)("p", {
            className: "LocatorAttuned",
            children: xm(Am)
          }), (0, qm.jsx)("p", {
            className: "BoardDescription LocatorUsage",
            children: xm(`${cm}:locatorUsage`)
          })]
        }), (0, qm.jsx)(HU, {
          view: Hm,
          controller: Um,
          entry: dm
        })]
      })
    }

    function xU(mm) {
      let {
        controller: Hm
      } = mm;
      const Um = (0, Fm.h)(OH, Hm.getSnapshot()),
        {
          t: dm
        } = (0, hm.I)(),
        xm = Um.locators;
      if (null === xm) return null;
      const Am = xm.locatorEntries.find((mm => mm.locatorEntryId === Um.selectedId)),
        Dm = Um.notice;
      return (0, qm.jsxs)(tm, {
        open: Um.open,
        onDismiss: Hm.dismiss,
        title: dm(`${cm}:locatorTitle`),
        className: "ContainmentLocatorPanel",
        decor: (0, qm.jsx)(YH, {}),
        headerExtra: (0, qm.jsx)(um, {
          coins: xm.locatorCoins
        }),
        statusRefused: null === Dm || void 0 === Dm ? void 0 : Dm.locatorNoticeRefused,
        status: (0, qm.jsxs)(qm.Fragment, {
          children: [(0, qm.jsx)("span", {
            className: "LocatorKeeperBadge",
            children: dm(`${cm}:locatorKeeperName`)
          }), null !== Dm && dm(`${cm}:${Dm.locatorNoticeKey}`, {
            name: Dm.locatorNoticeName
          })]
        }),
        children: [(0, qm.jsx)("div", {
          className: "BoardTiles",
          children: xm.locatorEntries.map((mm => (0, qm.jsxs)(zm, {
            icon: (0, qm.jsx)(UU, {
              entry: mm
            }),
            name: mm.locatorEntryName,
            selected: mm === Am,
            locked: !1,
            className: Lm()("LocatorTag", {
              Armed: mm.locatorEntryArmed
            }),
            onSelect: () => {
              Hm.select(mm.locatorEntryId)
            },
            children: [(0, qm.jsx)(iH, {
              entry: mm
            }), !mm.locatorEntryOwned && (0, qm.jsx)(mU, {
              entry: mm,
              coins: xm.locatorCoins,
              inTile: !0
            })]
          }, mm.locatorEntryId)))
        }), (0, qm.jsx)(dU, {
          view: Um,
          controller: Hm,
          entry: Am
        })]
      })
    }

    function AU(mm) {
      let {
        loadout: Hm,
        codex: Um,
        locator: dm
      } = mm;
      return (0, qm.jsxs)(qm.Fragment, {
        children: [(0, qm.jsx)(yH, {
          controller: Hm
        }), (0, qm.jsx)(im, {
          controller: Um
        }), (0, qm.jsx)(xU, {
          controller: dm
        })]
      })
    }
    var DU = Um(46133);
    class BU {
      constructor(mm) {
        this.sendMessageToServer = mm, this.replyTimer = null, this.listeners = new Set
      }
      isPending() {
        return null !== this.replyTimer
      }
      send(mm, Hm) {
        return !this.isPending() && (this.replyTimer = setTimeout((() => {
          this.replyTimer = null, Hm(), this.notify()
        }), DU.e), this.sendMessageToServer(mm), this.notify(), !0)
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
    var PU = Um(66424);
    const LU = new Map([
      ["npc_general", IH],
      ["npc_tentacle_guy", PU]
    ]);

    function FU(mm) {
      const Hm = LU.get(mm);
      if (void 0 === Hm) return null;
      const Um = document.createElement("img");
      return Um.src = Hm, Um.alt = "", Um.draggable = !1, Um.style.imageRendering = "pixelated", Um
    }
    const hU = function() {
      let mm, Hm = !1,
        Um = null,
        Pm = null;
      const Lm = [],
        Fm = mm => {
          for (const Hm of Lm) Hm !== mm && Hm.close();
          (0, Bm.F)()
        },
        hm = mm => {
          mm && (0, Bm.p)()
        },
        bm = new BU((Hm => {
          mm.sendMessageToServer(Hm.messageType, Hm.data)
        })),
        am = new RH((mm => {
          Dm.l.Oh(kH, mm, !0)
        }), Fm, hm, bm),
        km = new Sm((mm => {
          Dm.l.Oh(em, mm, !0)
        }), Fm, hm),
        Rm = new fH((mm => {
          Dm.l.Oh(OH, mm, !0)
        }), Fm, hm, bm);
      Lm.push(am, km, Rm);
      return {
        onCreate: Hm => {
          mm = Hm, Um = (0, Bm.R)(null, {
            content: (0, dm.createElement)(AU, {
              loadout: am,
              codex: km,
              locator: Rm
            }),
            onClose: () => {
              for (const mm of Lm) mm.close()
            }
          }), Pm = (0, Am.g)(FU)
        },
        onReceivedMessageFromServer: (mm, Hm) => {
          "containmentLoadout" === mm ? am.ab(Hm) : "containmentLoadoutClose" === mm ? am.isOpen() && (am.close(), (0, Bm.n)()) : "containmentCodex" === mm ? km.ab(Hm) : "containmentLocator" === mm && Rm.ab(Hm)
        },
        Rb: () => {
          Hm || xm.d.get("loadingOverlayVisible") || (Hm = !0, mm.sendMessageToServer("containmentEntered", null))
        },
        onClose: () => {
          var mm, Hm;
          null === (mm = Um) || void 0 === mm || mm(), Um = null, null === (Hm = Pm) || void 0 === Hm || Hm(), Pm = null;
          for (const Um of Lm) Um.dispose();
          bm.dispose()
        }
      }
    }
  },
  39801: (mm, Hm, Um) => {
    Um.d(Hm, {
      A: () => Jm,
      B: () => um,
      D: () => Tm,
      G: () => zm,
      J: () => em,
      d: () => Pm,
      e: () => jm,
      h: () => Bm,
      j: () => om,
      n: () => Xm,
      p: () => Km,
      r: () => nm,
      s: () => Cm,
      w: () => cm
    });
    var dm = Um(25);
    const xm = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      Am = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      Dm = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      Bm = Am.filter((mm => "docsButton" !== mm)),
      Pm = Dm.filter((mm => "aiHelperButton" !== mm)),
      Lm = "codeEditorTutorials",
      Fm = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      hm = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let bm = null,
      am = null;
    const km = new Set,
      Rm = new Set;
    let lm = null;
    const Im = new Set,
      Nm = new Set;

    function sm() {
      Nm.forEach((mm => {
        mm()
      }))
    }

    function pm() {
      if (!bm) {
        const mm = dm.f.getItem(Lm);
        bm = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof mm && null !== mm ? mm : {}
        }
      }
      return bm
    }

    function Mm(mm) {
      const Hm = pm();
      Hm[mm] || (bm = {
        ...Hm,
        [mm]: !0
      }, dm.f.setItem(Lm, bm))
    }

    function Km(mm) {
      return "docsOverview" === mm ? Am : "aiHelperOverview" === mm ? Dm : am ? xm[am] : []
    }

    function Qm(mm) {
      return ("worldCodeButton" !== mm || !pm().worldCodeIntroShown) && !Im.has(mm)
    }

    function qm(mm) {
      var Hm;
      return (null === (Hm = lm) || void 0 === Hm ? void 0 : Hm.name) === mm ? lm.stepsDone : km
    }

    function cm(mm, Hm) {
      if (! function(mm) {
          return lm ? lm.name === mm : "welcome" === mm
        }(mm) || !Qm(Hm) || qm(mm).has(Hm)) return !1;
      if (lm) return !0;
      const Um = Fm[Hm];
      return Um ? !pm()[Um] || Rm.has(Hm) : !pm()[hm[mm]]
    }

    function Xm(mm) {
      var Hm;
      return null !== (Hm = Km(mm).find((Hm => cm(mm, Hm)))) && void 0 !== Hm ? Hm : null
    }

    function tm(mm) {
      var Hm;
      Mm(hm[mm]), (null === (Hm = lm) || void 0 === Hm ? void 0 : Hm.name) === mm && (lm = null)
    }

    function jm(mm) {
      const Hm = (lm ? [lm.name] : ["welcome", "docsOverview"]).find((Hm => Xm(Hm) === mm));
      if (!Hm) return;
      qm(Hm).add(mm);
      const Um = Fm[mm];
      Um && (Mm(Um), lm || Rm.add(mm)), null === Xm(Hm) && tm(Hm), sm()
    }

    function Zm(mm, Hm) {
      const Um = Km(mm),
        dm = qm(mm);
      for (let xm = Um.indexOf(Hm) - 1; xm >= 0; xm--)
        if (dm.has(Um[xm]) && Qm(Um[xm])) return Um[xm];
      return null
    }

    function Cm(mm, Hm) {
      return null !== Zm(mm, Hm)
    }

    function nm(mm, Hm) {
      const Um = Zm(mm, Hm);
      Um && (qm(mm).delete(Um), sm())
    }

    function om(mm) {
      tm(mm), "welcome" === mm && Km("welcome").forEach((mm => {
        const Hm = Fm[mm];
        Hm && Mm(Hm)
      })), sm()
    }

    function zm(mm) {
      lm = {
        name: mm,
        stepsDone: new Set
      }, sm()
    }

    function Jm() {
      (lm || 0 !== km.size || 0 !== Rm.size) && (lm = null, km.clear(), Rm.clear(), sm())
    }

    function um(mm, Hm) {
      const Um = Hm ? mm : am === mm ? null : am;
      Um !== am && (am = Um, sm())
    }

    function Tm(mm, Hm) {
      Im.has(mm) === Hm && (Hm ? Im.delete(mm) : Im.add(mm), sm())
    }

    function em(mm) {
      return Nm.add(mm), () => {
        Nm.delete(mm)
      }
    }
  },
  66307: (mm, Hm, Um) => {
    var dm = {
      "./breach-zero-uncaught.webp": 66309,
      "./breach-zero.webp": 66312,
      "./brood-father-uncaught.webp": 66319,
      "./brood-father.webp": 66324,
      "./carousel-uncaught.webp": 66333,
      "./carousel.webp": 66336,
      "./deadlock-uncaught.webp": 66338,
      "./deadlock.webp": 66343,
      "./doom-warlord-uncaught.webp": 66346,
      "./doom-warlord.webp": 66352,
      "./frost-revenant-uncaught.webp": 66354,
      "./frost-revenant.webp": 66359,
      "./hollow-choir-uncaught.webp": 66361,
      "./hollow-choir.webp": 66364,
      "./magma-warden-uncaught.webp": 66372,
      "./magma-warden.webp": 66381,
      "./patient-zero-uncaught.webp": 66383,
      "./patient-zero.webp": 66386,
      "./siege-engine-uncaught.webp": 66393,
      "./siege-engine.webp": 66398,
      "./warp-stalker-uncaught.webp": 66402,
      "./warp-stalker.webp": 66411
    };

    function xm(mm) {
      var Hm = Am(mm);
      return Um(Hm)
    }

    function Am(mm) {
      if (!Um.o(dm, mm)) {
        var Hm = new Error("Cannot find module '" + mm + "'");
        throw Hm.code = "MODULE_NOT_FOUND", Hm
      }
      return dm[mm]
    }
    xm.keys = function() {
      return Object.keys(dm)
    }, xm.resolve = Am, mm.exports = xm, xm.id = 66307
  },
  66309: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
  },
  66312: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
  },
  66319: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
  },
  66324: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/brood-father.e48391955a574c1155fa.webp"
  },
  66333: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
  },
  66336: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
  },
  66338: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
  },
  66343: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
  },
  66346: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
  },
  66352: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
  },
  66354: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
  },
  66359: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
  },
  66361: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
  },
  66364: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/hollow-choir.05f9c51994aecece852a.webp"
  },
  66372: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/magma-warden-uncaught.5308736fbb8a503cdfc7.webp"
  },
  66381: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/magma-warden.cc4302a49a39ae962a31.webp"
  },
  66383: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/patient-zero-uncaught.1f9ec012a14c4dbdcc8f.webp"
  },
  66386: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/patient-zero.cc76984bb20e9f9ace76.webp"
  },
  66393: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/siege-engine-uncaught.88e0ad7fec37ba2b4a2e.webp"
  },
  66398: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/siege-engine.b2e2382e415f4ae470ac.webp"
  },
  66402: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/warp-stalker-uncaught.c3b1b82ecb18446b71b0.webp"
  },
  66411: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/warp-stalker.851972c629601b668aa7.webp"
  },
  66424: mm => {
    mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);