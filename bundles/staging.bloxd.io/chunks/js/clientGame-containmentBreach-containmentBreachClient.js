export const id = 17;
export const ids = [17];
export const modules = {
  65562: (ii, ui, Ui) => {
    var ei = {
      "./breach-zero-uncaught.webp": 65569,
      "./breach-zero.webp": 65577,
      "./brood-father-uncaught.webp": 65582,
      "./brood-father.webp": 65585,
      "./carousel-uncaught.webp": 65587,
      "./carousel.webp": 65592,
      "./deadlock-uncaught.webp": 65595,
      "./deadlock.webp": 65601,
      "./doom-warlord-uncaught.webp": 65607,
      "./doom-warlord.webp": 65616,
      "./frost-revenant-uncaught.webp": 65620,
      "./frost-revenant.webp": 65627,
      "./hollow-choir-uncaught.webp": 65629,
      "./hollow-choir.webp": 65635,
      "./magma-warden-uncaught.webp": 65638,
      "./magma-warden.webp": 65643,
      "./patient-zero-uncaught.webp": 65651,
      "./patient-zero.webp": 65657,
      "./siege-engine-uncaught.webp": 65660,
      "./siege-engine.webp": 65663,
      "./warp-stalker-uncaught.webp": 65668,
      "./warp-stalker.webp": 65675
    };

    function Ri(ii) {
      var ui = Wi(ii);
      return Ui(ui)
    }

    function Wi(ii) {
      if (!Ui.o(ei, ii)) {
        var ui = new Error("Cannot find module '" + ii + "'");
        throw ui.code = "MODULE_NOT_FOUND", ui
      }
      return ei[ii]
    }
    Ri.keys = function() {
      return Object.keys(ei)
    }, Ri.resolve = Wi, ii.exports = Ri, Ri.id = 65562
  },
  39353: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => mi
    });
    var ei = Ui(1320),
      Ri = Ui.n(ei),
      Wi = Ui(1366);

    function mi(ii) {
      let {
        owned: ui,
        total: Ui
      } = ii;
      return Ui <= 1 ? null : (0, Wi.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: Ui
        }, ((ii, Ui) => (0, Wi.jsx)("span", {
          className: Ri()("TierPip", {
            Filled: Ui < ui
          })
        }, Ui)))
      })
    }
  },
  39059: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => qi,
      e: () => ti,
      h: () => Ti,
      j: () => Zi
    });
    var ei = Ui(1320),
      Ri = Ui.n(ei),
      Wi = Ui(80),
      mi = Ui(96),
      li = Ui(1818),
      Gi = Ui(1939),
      Ii = Ui(1815),
      vi = Ui(1569),
      Si = Ui(1470),
      Pi = Ui(39066),
      Di = Ui(1366);

    function Zi(ii) {
      const [ui, Ui] = (0, Wi.useState)((() => (0, Pi.l)(ii)));
      return (0, Wi.useEffect)((() => (Ui((0, Pi.l)(ii)), (0, Pi.K)((() => {
        Ui((0, Pi.l)(ii))
      })))), [ii]), ui
    }

    function Xi(ii, ui) {
      "function" === typeof ii ? ii(ui) : ii && (ii.current = ui)
    }

    function Qi(ii) {
      let {
        tutorial: ui,
        step: Ui,
        enabled: ei = !0
      } = ii;
      const Ri = Zi(ui);
      return ei && Ri === Ui
    }

    function zi(ii, ui) {
      const Ui = (0, Pi.o)(ii),
        ei = Ui.indexOf(ui);
      return !Ui.slice(ei + 1).some((ui => (0, Pi.w)(ii, ui)))
    }

    function Yi(ii, ui, Ui, ei) {
      let {
        tutorial: Ri,
        step: Wi,
        waitForClick: mi = !1,
        onPrevious: li
      } = ii;
      const Gi = ui && (0, Pi.u)(Ri, Wi),
        Ii = ui && !zi(Ri, Wi),
        Si = mi ? ei : Ui;
      let Di = null;
      Gi ? Di = () => {
        null === li || void 0 === li || li(), (0, Pi.s)(Ri, Wi)
      } : Ii && (Di = () => {
        (0, Pi.i)(Ri)
      }), (0, vi.q)("popup", null !== Si && void 0 !== Si ? Si : Ui, Di, ui && null !== Si, null, Gi ? void 0 : "controller:menusSkipTutorial")
    }

    function di(ii) {
      let {
        tutorial: ui,
        step: Ui,
        text: ei,
        waitForClick: Ri = !1,
        onPrevious: Wi
      } = ii;
      const {
        t: mi
      } = (0, Si.H)(), li = zi(ui, Ui);
      return (0, Di.jsxs)(Di.Fragment, {
        children: [(0, Di.jsx)("div", {
          className: "TutorialStepText",
          children: ei
        }), (0, Di.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, Pi.u)(ui, Ui) && (0, Di.jsx)(Gi.f, {
            className: "TutorialStepButton",
            onClick: () => {
              null === Wi || void 0 === Wi || Wi(), (0, Pi.s)(ui, Ui)
            },
            children: mi("tutorial:back")
          }), !Ri && (0, Di.jsx)(Gi.e, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, Pi.e)(Ui)
            },
            padDefaultFocus: !0,
            children: mi(li ? "tutorial:done" : "tutorial:next")
          }), !li && (0, Di.jsx)(Gi.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, Pi.i)(ui)
            },
            children: mi("tutorial:skip")
          })]
        })]
      })
    }
    const si = 6;

    function Oi(ii) {
      let {
        rect: ui,
        margin: Ui
      } = ii;
      const ei = Math.max(0, ui.top - Ui),
        Ri = ui.bottom + Ui,
        Wi = Math.max(0, ui.left - Ui),
        mi = ui.right + Ui;
      return (0, Di.jsxs)(Di.Fragment, {
        children: [(0, Di.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: ei
          }
        }), (0, Di.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Ri,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, Di.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: ei,
            left: 0,
            width: Wi,
            height: Ri - ei
          }
        }), (0, Di.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: ei,
            left: mi,
            right: 0,
            height: Ri - ei
          }
        })]
      })
    }

    function ti(ii) {
      let {
        target: ui,
        placement: Ui,
        boxRef: ei,
        className: Gi,
        spotlight: vi = !0,
        spotlightMargin: Si = si,
        children: Pi
      } = ii;
      const {
        getArrowProps: Zi,
        getTooltipProps: Xi,
        setTooltipRef: Qi,
        setTriggerRef: zi,
        update: Yi
      } = (0, li.d)({
        placement: Ui,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, Si]
      });
      (0, Wi.useLayoutEffect)((() => {
        zi(ui)
      }), [ui, zi]);
      const di = function(ii, ui) {
        const [Ui, ei] = (0, Wi.useState)(null);
        return (0, Wi.useEffect)((() => {
          if (!ui || !ii) return void ei(null);
          let Ui = 0,
            Ri = null;
          const Wi = () => {
            const ui = ii.getBoundingClientRect();
            Ri && ui.left === Ri.left && ui.top === Ri.top && ui.width === Ri.width && ui.height === Ri.height || (Ri = ui, ei(ui)), Ui = requestAnimationFrame(Wi)
          };
          return Wi(), () => {
            cancelAnimationFrame(Ui)
          }
        }), [ii, ui]), Ui
      }(ui, vi);
      (0, Wi.useEffect)((() => {
        null === Yi || void 0 === Yi || Yi()
      }), [di, Yi]), (0, Wi.useEffect)((() => {
        if (vi || !ui || !Yi) return;
        const ii = new ResizeObserver((() => {
          Yi()
        }));
        return ii.observe(ui), ui.parentElement && ii.observe(ui.parentElement), () => {
          ii.disconnect()
        }
      }), [ui, vi, Yi]), (0, Wi.useEffect)((() => {
        vi && (null === ui || void 0 === ui || ui.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [ui, vi]);
      const ti = (0, Wi.useCallback)((ii => {
        Qi(ii), ei && (ei.current = ii)
      }), [Qi, ei]);
      return (0, mi.createPortal)((0, Di.jsxs)(Di.Fragment, {
        children: [di && (0, Di.jsx)(Oi, {
          rect: di,
          margin: Si
        }), (0, Di.jsxs)("div", {
          ref: ti,
          ...Xi({
            className: Ri()("tooltip-container SmallTextLight TutorialStep", Gi)
          }),
          children: [Pi, (0, Di.jsx)("div", {
            ...Zi({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, Ii.k)())
    }
    const Ti = (0, Wi.forwardRef)((function(ii, ui) {
      let {
        placement: Ui = "right",
        children: ei,
        ...Ri
      } = ii;
      const mi = Qi(Ri),
        li = (0, Wi.useRef)(null),
        Gi = (0, Wi.useRef)(null);
      Yi(Ri, mi, li, Gi);
      const [Ii, vi] = (0, Wi.useState)(null), Si = ei.ref, Pi = (0, Wi.useCallback)((ii => {
        Gi.current = ii, vi(ii), Xi(ui, ii), Xi(Si, ii)
      }), [ui, Si]);
      return (0, Di.jsxs)(Di.Fragment, {
        children: [(0, Wi.cloneElement)(ei, {
          ref: Pi
        }), mi && (0, Di.jsx)(ti, {
          target: Ii,
          placement: Ui,
          boxRef: li,
          children: (0, Di.jsx)(di, {
            ...Ri
          })
        })]
      })
    }));

    function qi(ii) {
      const ui = Qi(ii),
        Ui = (0, Wi.useRef)(null);
      return Yi(ii, ui, Ui, null), ui ? (0, mi.createPortal)((0, Di.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, Di.jsx)("div", {
          ref: Ui,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, Di.jsx)(di, {
            ...ii
          })
        })
      }), (0, Ii.k)()) : null
    }
  },
  65684: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => ei
    });
    class ei {
      constructor(ii, ui, Ui) {
        this.dS = ii, this.beforeOpen = ui, this.afterClose = Ui, this.open = !1, this.JD = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.JD && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(ii) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(ii)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.JD = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.JD || (this.snapshot = this.buildSnapshot(), this.dS(this.snapshot))
      }
    }
  },
  65553: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      default: () => PU
    });
    var ei = Ui(80);
    var Ri = Ui(22),
      Wi = Ui(2769),
      mi = Ui(31),
      li = Ui(4573),
      Gi = Ui(1320),
      Ii = Ui.n(Gi),
      vi = Ui(1928),
      Si = Ui(1470),
      Pi = Ui(7291),
      Di = Ui(1960),
      Zi = Ui(1939),
      Xi = Ui(2778),
      Qi = Ui(1815),
      zi = Ui(2579),
      Yi = Ui(2659),
      di = Ui(159);
    const si = Ui(65562),
      Oi = Object.fromEntries(si.keys().map((ii => [ii.replace(/^\.\/(.*)\.webp$/, "$1"), si(ii)]))),
      ti = new Set;

    function Ti(ii, ui) {
      const Ui = ui ? ii : `${ii}-uncaught`,
        ei = (0, di.e)(Oi, Ui);
      return void 0 !== ei || ti.has(Ui) || (ti.add(Ui), console.warn(`Containment Breach has no mugshot ${Ui}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), ei
    }
    var qi = Ui(1366);
    const gi = "containmentBreach",
      ri = "Gold Coin";

    function ki(ii) {
      let {
        open: ui,
        onDismiss: Ui,
        title: ei,
        className: Ri,
        decor: Wi,
        headerExtra: mi,
        status: li,
        statusRefused: Gi = !1,
        children: vi
      } = ii;
      const Si = `${Ri}Title`;
      return (0, qi.jsx)(Pi.d, {
        show: ui,
        close: Ui,
        togglePointerLock: !1,
        className: "ContainmentBoardOverlay",
        children: (0, qi.jsxs)("section", {
          className: Ii()("ContainmentBoardPanel", Ri),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": Si,
          children: [Wi && (0, qi.jsx)("div", {
            className: "BoardDecor",
            "aria-hidden": "true",
            children: Wi
          }), (0, qi.jsxs)("header", {
            className: "BoardHeader",
            children: [(0, qi.jsx)("h2", {
              id: Si,
              className: "VisuallyHidden",
              children: ei
            }), mi, (0, qi.jsx)(Zi.h, {
              onClick: Ui
            })]
          }), (0, qi.jsx)("div", {
            className: "BoardBody",
            children: vi
          }), void 0 !== li && (0, qi.jsx)("footer", {
            className: Ii()("BoardStatus", {
              Refused: Gi
            }),
            children: li
          })]
        })
      })
    }

    function ji(ii) {
      let {
        itemName: ui
      } = ii;
      return (0, qi.jsx)(Xi.c, {
        itemName: ui,
        amount: 0
      })
    }

    function ni(ii) {
      let {
        anomalyId: ui,
        caught: Ui
      } = ii;
      const Ri = (0, ei.useRef)(null);
      return (0, Di.e)(Ri, !Ui), (0, qi.jsx)("span", {
        ref: Ri,
        className: Ii()("BoardMugshot", {
          Uncaught: !Ui
        }),
        children: (0, qi.jsx)("img", {
          src: Ti(ui, Ui),
          alt: "",
          draggable: !1
        })
      })
    }

    function Vi(ii) {
      let {
        itemName: ui,
        amount: Ui,
        held: ei,
        inTile: Ri = !1
      } = ii;
      return (0, qi.jsx)(Qi.i, {
        delayShow: 200,
        hoverOnly: Ri,
        placement: "top",
        tooltipClassName: "BoardChipTooltipBox",
        tooltipInner: (0, qi.jsx)(Ei, {
          itemName: ui,
          amount: Ui,
          held: ei
        }),
        children: (0, qi.jsxs)("span", {
          className: Ii()("BoardChip", {
            Short: void 0 !== ei && ei < Ui
          }),
          children: [(0, qi.jsx)("span", {
            className: "BoardChipIcon",
            children: (0, qi.jsx)(ji, {
              itemName: ui
            })
          }), Ui.toLocaleString()]
        })
      })
    }
    const Hi = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;

    function Ei(ii) {
      var ui;
      let {
        itemName: Ui,
        amount: ei,
        held: Ri
      } = ii;
      const {
        t: Wi
      } = (0, Si.H)(), mi = (0, Yi.i)("itemInfo", (ii => ii[Ui])), {
        lore: li,
        droppedBy: Gi
      } = function(ii) {
        if ("string" !== typeof ii) return {
          lore: ii,
          droppedBy: null
        };
        const ui = Hi.exec(ii);
        return null === ui ? {
          lore: ii,
          droppedBy: null
        } : {
          lore: "" === ui[1] ? void 0 : ui[1],
          droppedBy: ui[2]
        }
      }(null === mi || void 0 === mi ? void 0 : mi.description);
      return (0, qi.jsxs)("div", {
        className: "BoardChipTooltip",
        children: [(0, qi.jsxs)("div", {
          className: "BoardChipTooltipHeader",
          children: [(0, qi.jsx)("span", {
            className: "BoardChipTooltipIcon",
            children: (0, qi.jsx)(ji, {
              itemName: Ui
            })
          }), (0, qi.jsx)(zi.b, {
            text: null !== (ui = null === mi || void 0 === mi ? void 0 : mi.displayName) && void 0 !== ui ? ui : Ui,
            className: "BoardChipTooltipName"
          })]
        }), (void 0 !== li || null !== Gi) && (0, qi.jsxs)("div", {
          className: "BoardChipTooltipBody",
          children: [void 0 !== li && (0, qi.jsx)(zi.b, {
            text: li,
            className: "BoardChipTooltipDescription"
          }), null !== Gi && (0, qi.jsxs)("span", {
            className: "BoardChipTooltipSource",
            children: [(0, qi.jsx)("span", {
              className: "BoardChipTooltipLabel",
              children: Wi(`${gi}:chipDroppedBy`)
            }), Gi]
          })]
        }), void 0 !== Ri && (0, qi.jsxs)("div", {
          className: Ii()("BoardChipTooltipHeld", {
            Short: Ri < ei
          }),
          children: [(0, qi.jsx)("span", {
            className: "BoardChipTooltipLabel",
            children: Wi(`${gi}:chipYouHave`)
          }), (0, qi.jsxs)("span", {
            className: "BoardChipTooltipCount",
            children: [(0, qi.jsx)("span", {
              className: "BoardChipTooltipHeldAmount",
              children: Ri.toLocaleString()
            }), ` / ${ei.toLocaleString()}`]
          }), (0, qi.jsx)("span", {
            className: "BoardChipTooltipMeter",
            children: (0, qi.jsx)("span", {
              style: {
                width: (ei > 0 ? 100 * Math.min(1, Ri / ei) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function fi(ii) {
      let {
        icon: ui,
        name: Ui,
        selected: ei,
        locked: Ri,
        className: Wi,
        buttonRef: mi,
        onSelect: li,
        children: Gi
      } = ii;
      return (0, qi.jsxs)("button", {
        ref: mi,
        type: "button",
        className: Ii()("BoardTile", Wi, {
          Selected: ei,
          Locked: Ri
        }),
        onClick: li,
        children: [(0, qi.jsx)("span", {
          className: "BoardTileIcon",
          children: ui
        }), (0, qi.jsx)("span", {
          className: "BoardTileName",
          children: Ui
        }), Gi]
      })
    }

    function Ni(ii) {
      let {
        icon: ui,
        name: Ui,
        children: ei
      } = ii;
      return (0, qi.jsxs)("header", {
        className: "BoardDetailHeader",
        children: [(0, qi.jsx)("span", {
          className: "BoardDetailIcon",
          children: ui
        }), (0, qi.jsxs)("div", {
          className: "BoardDetailHeading",
          children: [(0, qi.jsx)("h3", {
            children: Ui
          }), (0, qi.jsx)("span", {
            className: "BoardDetailStatus",
            children: ei
          })]
        })]
      })
    }

    function yi(ii) {
      let {
        coins: ui,
        children: Ui
      } = ii;
      return (0, qi.jsxs)("div", {
        className: "BoardWallet",
        children: [(0, qi.jsx)(Vi, {
          itemName: ri,
          amount: ui
        }), Ui]
      })
    }
    var Ki = Ui(65684);
    const ci = "containmentCodexView";
    class oi extends Ki.c {
      constructor() {
        super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = ii => {
          this.selectedId = ii, this.emit()
        }
      }
      oS(ii) {
        this.entries = ii.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
      }
      buildSnapshot() {
        return {
          open: this.open,
          entries: this.entries,
          selectedId: this.selectedId
        }
      }
    }
    const Fi = {
        codexAnyDifficulty: `${gi}:codexNeedsAny`,
        codexNormalOnly: `${gi}:codexNeedsNormal`,
        codexHardOnly: `${gi}:codexNeedsHard`
      },
      xi = {
        codexContained: "Contained",
        codexEncountered: "Sighted",
        codexUnidentified: "Unknown"
      },
      ai = {
        codexContained: `${gi}:codexContainedBadge`,
        codexEncountered: `${gi}:codexEncounteredBadge`,
        codexUnidentified: `${gi}:codexUnidentifiedBadge`
      },
      Ai = ["94%", "81%", "88%", "46%", "72%"];

    function Mi(ii) {
      let {
        entry: ui
      } = ii;
      const {
        t: Ui
      } = (0, Si.H)();
      return (0, qi.jsx)("span", {
        className: Ii()("BoardBadge", xi[ui.codexEntryState]),
        children: Ui(ai[ui.codexEntryState])
      })
    }

    function bi(ii) {
      const {
        t: ui
      } = (0, Si.H)();
      return "codexUnidentified" === ii.codexEntryState ? ui(`${gi}:codexUnidentifiedName`) : ii.codexEntryName
    }

    function Ji(ii) {
      let {
        entry: ui
      } = ii;
      return "codexUnidentified" === ui.codexEntryState ? (0, qi.jsx)(ji, {
        itemName: "Book"
      }) : (0, qi.jsxs)("span", {
        className: "CodexPhoto",
        children: [(0, qi.jsx)(ni, {
          anomalyId: ui.codexEntryId,
          caught: "codexContained" === ui.codexEntryState
        }), (0, qi.jsx)("img", {
          className: "CodexPaperclip",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        })]
      })
    }

    function wi(ii) {
      let {
        entry: ui,
        selected: Ui,
        onSelect: ei
      } = ii;
      const Ri = "codexUnidentified" === ui.codexEntryState;
      return (0, qi.jsxs)(fi, {
        icon: (0, qi.jsx)(Ji, {
          entry: ui
        }),
        name: bi(ui),
        selected: Ui,
        locked: Ri,
        className: Ii()("CodexFolder", xi[ui.codexEntryState]),
        onSelect: () => {
          ei(ui.codexEntryId)
        },
        children: [!Ri && (0, qi.jsx)(Mi, {
          entry: ui
        }), Ri && (0, qi.jsx)("img", {
          className: "CodexSeal",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        })]
      })
    }

    function Bi(ii) {
      let {
        count: ui
      } = ii;
      const Ui = [];
      for (let ei = Math.min(ui, 25); ei > 0; ei -= 5) Ui.push(Math.min(ei, 5));
      return (0, qi.jsx)("span", {
        className: "CodexTallyMarks",
        "aria-hidden": "true",
        children: Ui.map(((ii, ui) => (0, qi.jsx)("span", {
          className: Ii()("CodexTallyGroup", {
            Gate: 5 === ii
          }),
          children: Array.from({
            length: Math.min(ii, 4)
          }, ((ii, ui) => (0, qi.jsx)("span", {
            className: "CodexTallyMark"
          }, ui)))
        }, ui)))
      })
    }

    function Li(ii) {
      let {
        contained: ui,
        total: Ui
      } = ii;
      const {
        t: ei
      } = (0, Si.H)();
      return (0, qi.jsxs)("div", {
        className: "CodexProgress",
        children: [ei(`${gi}:codexProgress`, {
          contained: String(ui),
          total: String(Ui)
        }), (0, qi.jsx)("span", {
          className: "CodexProgressMeter",
          children: (0, qi.jsx)("span", {
            style: {
              width: ui / Ui * 100 + "%"
            }
          })
        })]
      })
    }

    function Ci(ii) {
      let {
        entry: ui,
        fileNumber: Ui
      } = ii;
      const {
        t: ei
      } = (0, Si.H)(), Ri = "codexContained" === ui.codexEntryState;
      return (0, qi.jsx)("section", {
        className: "BoardDetail",
        children: (0, qi.jsxs)("article", {
          className: Ii()("CodexDossier", xi[ui.codexEntryState]),
          children: [(0, qi.jsx)("span", {
            className: "CodexFileNumber",
            children: ei(`${gi}:codexFileNumber`, {
              number: String(Ui).padStart(3, "0")
            })
          }), (0, qi.jsx)(Ni, {
            icon: (0, qi.jsx)(Ji, {
              entry: ui
            }),
            name: bi(ui),
            children: (0, qi.jsx)(Mi, {
              entry: ui
            })
          }), Ri && (0, qi.jsxs)(qi.Fragment, {
            children: [(0, qi.jsx)("p", {
              className: "BoardDescription",
              children: ui.codexEntryLore
            }), (0, qi.jsxs)("p", {
              className: "CodexTally",
              children: [ei(`${gi}:codexContainments`, {
                count: String(ui.codexEntryContainedCount)
              }), (0, qi.jsx)(Bi, {
                count: ui.codexEntryContainedCount
              })]
            }), (0, qi.jsx)("span", {
              className: "CodexClosedStamp",
              "aria-hidden": "true",
              children: ei(`${gi}:codexContainedBadge`)
            })]
          }), !Ri && (0, qi.jsxs)(qi.Fragment, {
            children: [(0, qi.jsxs)("div", {
              className: "CodexRedaction",
              children: [Ai.map((ii => (0, qi.jsx)("span", {
                className: "CodexRedactedLine",
                style: {
                  width: ii
                }
              }, ii))), (0, qi.jsx)("p", {
                className: "CodexRedacted",
                children: ei(`${gi}:codexRedacted`)
              })]
            }), "" !== ui.codexEntryHint && (0, qi.jsxs)("aside", {
              className: "CodexNote",
              children: [(0, qi.jsx)("h4", {
                children: ei(`${gi}:codexHintLabel`)
              }), (0, qi.jsx)("p", {
                children: ui.codexEntryHint
              })]
            }), (0, qi.jsx)("p", {
              className: "CodexClearance",
              children: ei(Fi[ui.codexEntryDifficulty])
            })]
          })]
        })
      })
    }

    function iu(ii) {
      let {
        controller: ui
      } = ii;
      const Ui = (0, vi.i)(ci, ui.getSnapshot()),
        {
          t: ei
        } = (0, Si.H)();
      if (0 === Ui.entries.length) return null;
      const Ri = Ui.entries.find((ii => ii.codexEntryId === Ui.selectedId)),
        Wi = Ui.entries.filter((ii => "codexContained" === ii.codexEntryState)).length,
        mi = Ui.entries.map((ii => ii.codexEntryId)).sort().indexOf(Ri.codexEntryId) + 1;
      return (0, qi.jsxs)(ki, {
        open: Ui.open,
        onDismiss: ui.dismiss,
        title: ei(`${gi}:codexTitle`),
        className: "ContainmentCodexPanel",
        headerExtra: (0, qi.jsx)(Li, {
          contained: Wi,
          total: Ui.entries.length
        }),
        children: [(0, qi.jsx)("div", {
          className: "BoardTiles",
          children: Ui.entries.map((ii => (0, qi.jsx)(wi, {
            entry: ii,
            selected: ii === Ri,
            onSelect: ui.select
          }, ii.codexEntryId)))
        }), (0, qi.jsx)(Ci, {
          entry: Ri,
          fileNumber: mi
        })]
      })
    }
    var uu = Ui(171),
      Uu = Ui(39353);
    class eu extends Ki.c {
      constructor(ii, ui, Ui, ei, Ri, Wi) {
        super(ii, ui, Ui), this.requests = ei, this.toRequest = Ri, this.predict = Wi, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = ii => {
          this.selectedId = ii, this.emit()
        }, this.act = (ii, ui) => {
          if (!this.open || null === this.board || !this.requests.send(this.toRequest(ii, ui), this.rollBack)) return;
          const Ui = this.predict(this.board, ii, ui);
          null !== Ui && (this.board = Ui.board, this.notice = Ui.notice, this.emit())
        }, this.rollBack = () => {
          this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
        }, this.unsubscribeRequests = ei.subscribe((() => {
          this.emit()
        }))
      }
      oS(ii) {
        const ui = this.messageOpens(ii);
        if (ui && this.open) return this.board === this.confirmed && (this.board = ii), this.confirmed = ii, void this.emit();
        this.board = ii, this.confirmed = ii;
        const Ui = this.requests.settle();
        if (ui) return this.notice = null, this.selectedId = this.openingSelection(ii), void this.show();
        const ei = this.messageNotice(ii);
        (null !== ei || Ui) && (this.notice = ei), this.emit()
      }
      dispose() {
        this.unsubscribeRequests(), super.dispose()
      }
      onClosed() {
        this.notice = null
      }
    }

    function Ru(ii, ui) {
      return ii.loadoutCoins >= ui.loadoutCostCoins && ui.loadoutCostParts.every((ui => function(ii, ui) {
        return Wu(ii, ui).loadoutHeldPartAmount
      }(ii, ui.loadoutPartCurrency) >= ui.loadoutPartAmount))
    }

    function Wu(ii, ui) {
      return ii.loadoutHeldParts.find((ii => ii.loadoutHeldPartCurrency === ui))
    }

    function mu(ii, ui) {
      return ii.loadoutSlots.find((ii => ii.loadoutSlotKind === ui))
    }

    function lu(ii) {
      return ii.loadoutPerks.filter((ii => ii.loadoutPerkEquipped)).length >= ii.loadoutMaxPerks
    }

    function Gu(ii, ui, Ui) {
      for (const Ri of ii.loadoutSlots) {
        const ei = Ri.loadoutSlotOptions.find((ii => ii.loadoutOptionId === Ui));
        if (ei) return "loadoutArmour" === Ri.loadoutSlotKind ? vu(ii, Ri, ei, ui) : Iu(ii, Ri, ei, ui)
      }
      const ei = ii.loadoutPerks.find((ii => ii.loadoutPerkId === Ui));
      return ei ? function(ii, ui, Ui) {
        const ei = ui.loadoutPerkOwned,
          Ri = ui.loadoutPerkEquipped,
          Wi = ui.loadoutPerkName,
          mi = lu(ii);
        if ("loadoutUnlock" === Ui) {
          if (ei || !Ru(ii, ui.loadoutPerkCost)) return null;
          const Ui = {
            ...ui,
            loadoutPerkOwned: !0,
            loadoutPerkEquipped: !mi
          };
          return {
            board: Pu(Du(ii, ui.loadoutPerkCost), Ui),
            notice: Zu(mi ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", Wi)
          }
        }
        if ("loadoutUpgrade" === Ui || !ei || "loadoutEquip" === Ui === Ri || !Ri && mi) return null;
        return {
          board: Pu(ii, {
            ...ui,
            loadoutPerkEquipped: !Ri
          }),
          notice: Zu(Ri ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", Wi)
        }
      }(ii, ei, ui) : null
    }

    function Iu(ii, ui, Ui, ei) {
      const Ri = Ui.loadoutOptionOwnedTier,
        Wi = Ui.loadoutOptionName;
      if ("loadoutEquip" === ei) return 0 === Ri ? null : {
        board: Su(ii, ui, Ui.loadoutOptionId, null),
        notice: Zu("loadoutNoticeEquipped", Wi)
      };
      const mi = "loadoutUnlock" === ei;
      if (mi && 0 !== Ri || "loadoutUpgrade" === ei && (0 === Ri || Ri >= Ui.loadoutOptionTiers.length) || "loadoutUnequip" === ei) return null;
      const li = Ui.loadoutOptionTiers[Ri].loadoutTierCost;
      if (!Ru(ii, li)) return null;
      const Gi = {
          ...Ui,
          loadoutOptionOwnedTier: Ri + 1
        },
        Ii = mi ? Ui.loadoutOptionId : ui.loadoutSlotEquippedId;
      return {
        board: Su(Du(ii, li), ui, Ii, Gi),
        notice: mi ? Zu("loadoutNoticeUnlocked", Wi) : Zu("loadoutNoticeUpgraded", Wi, Ri + 1)
      }
    }

    function vu(ii, ui, Ui, ei) {
      const Ri = Ui.loadoutOptionOwnedTier > 0,
        Wi = Ui.loadoutOptionName;
      if ("loadoutEquip" === ei && Ri) return {
        board: Su(ii, ui, Ui.loadoutOptionId, null),
        notice: Zu("loadoutNoticeEquipped", Wi)
      };
      const mi = Ui.loadoutOptionTiers[0].loadoutTierCost;
      return "loadoutUnlock" !== ei || Ri || !Ru(ii, mi) ? null : {
        board: Su(Du(ii, mi), ui, Ui.loadoutOptionId, {
          ...Ui,
          loadoutOptionOwnedTier: 1
        }),
        notice: Zu("loadoutNoticeUnlocked", Wi)
      }
    }

    function Su(ii, ui, Ui, ei) {
      const Ri = {
        ...ui,
        loadoutSlotEquippedId: Ui,
        loadoutSlotOptions: ui.loadoutSlotOptions.map((ii => null !== ei && ii.loadoutOptionId === ei.loadoutOptionId ? ei : ii))
      };
      return {
        ...ii,
        loadoutSlots: ii.loadoutSlots.map((ii => ii === ui ? Ri : ii))
      }
    }

    function Pu(ii, ui) {
      return {
        ...ii,
        loadoutPerks: ii.loadoutPerks.map((ii => ii.loadoutPerkId === ui.loadoutPerkId ? ui : ii))
      }
    }

    function Du(ii, ui) {
      return {
        ...ii,
        loadoutCoins: ii.loadoutCoins - ui.loadoutCostCoins,
        loadoutHeldParts: ii.loadoutHeldParts.map((ii => {
          const Ui = ui.loadoutCostParts.find((ui => ui.loadoutPartCurrency === ii.loadoutHeldPartCurrency));
          return Ui ? {
            ...ii,
            loadoutHeldPartAmount: ii.loadoutHeldPartAmount - Ui.loadoutPartAmount
          } : ii
        }))
      }
    }

    function Zu(ii, ui) {
      return {
        loadoutNoticeKey: ii,
        loadoutNoticeRefused: !1,
        loadoutNoticeName: ui,
        loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
      }
    }
    const Xu = "containmentLoadoutView";
    class Qu extends eu {
      constructor(ii, ui, Ui, ei) {
        super(ii, ui, Ui, ei, ((ii, ui) => ({
          messageType: "containmentLoadoutAction",
          data: {
            loadoutAction: ii,
            loadoutOptionId: ui
          }
        })), Gu), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = ii => {
          this.slot = ii, this.selectedId = zu(this.board, ii), this.emit()
        }
      }
      messageOpens(ii) {
        return ii.loadoutMessageOpens
      }
      messageNotice(ii) {
        return ii.loadoutNotice
      }
      openingSelection(ii) {
        return zu(ii, this.slot)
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

    function zu(ii, ui) {
      if ("loadoutPerks" === ui) {
        var Ui;
        const ui = ii.loadoutPerks;
        return (null !== (Ui = ui.find((ii => ii.loadoutPerkEquipped))) && void 0 !== Ui ? Ui : ui[0]).loadoutPerkId
      }
      return mu(ii, ui).loadoutSlotEquippedId
    }
    const Yu = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
    var du = Ui(39059),
      su = Ui(1569);
    const Ou = {
        loadoutPrimary: `${gi}:loadoutSlotPrimary`,
        loadoutSecondary: `${gi}:loadoutSlotSecondary`,
        loadoutOffensive: `${gi}:loadoutSlotOffensive`,
        loadoutSelfHelp: `${gi}:loadoutSlotSelfHelp`,
        loadoutArmour: `${gi}:loadoutSlotArmour`,
        loadoutPerks: `${gi}:loadoutSlotPerks`
      },
      tu = {
        section: "right",
        wD: "bottom",
        act: "top"
      },
      Tu = (0, ei.createContext)({
        step: null,
        targetRef: () => {}
      });

    function qu() {
      const {
        step: ii,
        targetRef: ui
      } = (0, ei.useContext)(Tu);
      return (Ui, ei) => (null === ii || void 0 === ii ? void 0 : ii.kind) === Ui && ii.id === ei ? ui : void 0
    }

    function hu(ii, ui) {
      const Ui = ui.loadoutTargetId;
      if ("loadoutPerks" === ui.loadoutTargetSection) {
        const ui = ii.loadoutPerks.find((ii => ii.loadoutPerkId === Ui));
        return {
          name: ui.loadoutPerkName,
          owned: ui.loadoutPerkOwned,
          equipped: ui.loadoutPerkEquipped
        }
      }
      const ei = mu(ii, ui.loadoutTargetSection),
        Ri = ei.loadoutSlotOptions.find((ii => ii.loadoutOptionId === Ui));
      return {
        name: Ri.loadoutOptionName,
        owned: Ri.loadoutOptionOwnedTier > 0,
        equipped: ei.loadoutSlotEquippedId === Ui
      }
    }

    function gu(ii, ui, Ui, ei) {
      const [Ri, Wi] = ii(`${gi}:${ui}`, {
        [Ui]: "\x01"
      }).split("\x01");
      return (0, qi.jsxs)(qi.Fragment, {
        children: [Ri, (0, qi.jsx)("span", {
          className: "LoadoutWalkthroughName",
          children: ei
        }), Wi]
      })
    }

    function ru(ii) {
      let {
        view: ui,
        onDismiss: Ui,
        children: Ri
      } = ii;
      const {
        t: Wi
      } = (0, Si.H)(), mi = ui.loadout, li = ui.open ? mi.loadoutWalkthrough.map((ii => ({
        target: ii,
        info: hu(mi, ii)
      }))).find((ii => {
        let {
          info: ui
        } = ii;
        return !ui.equipped
      })) : void 0;
      let Gi = null,
        Ii = null;
      if (void 0 !== li) {
        const {
          target: ii,
          info: Ui
        } = li;
        ui.slot !== ii.loadoutTargetSection ? (Gi = {
          kind: "section",
          id: ii.loadoutTargetSection
        }, Ii = gu(Wi, "loadoutWalkthroughSection", "section", Wi(Ou[ii.loadoutTargetSection]))) : ui.selectedId !== ii.loadoutTargetId ? (Gi = {
          kind: "wD",
          id: ii.loadoutTargetId
        }, Ii = gu(Wi, "loadoutWalkthroughPick", "name", Ui.name)) : (Gi = {
          kind: "act",
          id: ii.loadoutTargetId
        }, Ii = gu(Wi, Ui.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", Ui.name))
      }
      const vi = null === Gi ? null : function(ii) {
          return `${ii.kind}:${ii.id}`
        }(Gi),
        [Pi, Di] = (0, ei.useState)(null),
        Zi = (0, ei.useCallback)((ii => {
          Di((ui => null !== ii ? {
            key: vi,
            node: ii
          } : (null === ui || void 0 === ui ? void 0 : ui.key) === vi ? null : ui))
        }), [vi]),
        Xi = null !== vi && (null === Pi || void 0 === Pi ? void 0 : Pi.key) === vi ? Pi.node : null;
      return (0, qi.jsxs)(Tu.Provider, {
        value: {
          step: Gi,
          targetRef: Zi
        },
        children: [Ri, null !== Gi && null !== Xi && (0, qi.jsx)(ku, {
          target: Xi,
          placement: tu[Gi.kind],
          onDismiss: Ui,
          children: Ii
        }, vi)]
      })
    }

    function ku(ii) {
      let {
        target: ui,
        placement: Ui,
        onDismiss: Ri,
        children: Wi
      } = ii;
      const {
        t: mi
      } = (0, Si.H)(), li = (0, ei.useRef)(ui);
      return li.current = ui, (0, su.q)("popup", li, Ri), (0, qi.jsxs)(du.e, {
        target: ui,
        placement: Ui,
        className: "LoadoutWalkthroughStep",
        spotlightMargin: 10,
        children: [(0, qi.jsxs)("div", {
          className: "LoadoutWalkthroughHeader",
          children: [(0, qi.jsx)("img", {
            className: "LoadoutWalkthroughPortrait",
            src: Yu,
            alt: "",
            draggable: !1
          }), (0, qi.jsx)("span", {
            className: "LoadoutWalkthroughSpeaker",
            children: mi(`${gi}:operatorName`)
          }), (0, qi.jsx)(Zi.h, {
            onClick: Ri,
            ariaLabel: mi(`${gi}:loadoutWalkthroughClose`),
            padIgnore: !0
          })]
        }), (0, qi.jsx)("p", {
          className: "LoadoutWalkthroughText",
          children: Wi
        })]
      })
    }
    const ju = new Set(["loadoutStatReload", "loadoutStatResupply"]);

    function nu(ii) {
      let {
        cost: ui,
        loadout: Ui
      } = ii;
      const {
        t: ei
      } = (0, Si.H)();
      return ui.loadoutCostCoins <= 0 && 0 === ui.loadoutCostParts.length ? (0, qi.jsx)("span", {
        className: "LoadoutCost",
        children: ei(`${gi}:loadoutFree`)
      }) : (0, qi.jsxs)("span", {
        className: "LoadoutCost",
        children: [ui.loadoutCostCoins > 0 && (0, qi.jsx)(Vi, {
          itemName: ri,
          amount: ui.loadoutCostCoins,
          held: Ui.loadoutCoins
        }), ui.loadoutCostParts.map((ii => {
          const ui = Wu(Ui, ii.loadoutPartCurrency);
          return (0, qi.jsx)(Vi, {
            itemName: ui.loadoutHeldPartItem,
            amount: ii.loadoutPartAmount,
            held: ui.loadoutHeldPartAmount
          }, ii.loadoutPartCurrency)
        }))]
      })
    }
    const Vu = {
      loadoutStatFireRate: `${gi}:loadoutUnitPerMinute`,
      loadoutStatReload: `${gi}:loadoutUnitSeconds`,
      loadoutStatResupply: `${gi}:loadoutUnitSeconds`
    };

    function Hu(ii) {
      return "loadoutStatPotency" === ii.loadoutStatKind ? (0, uu.F)(ii.loadoutStatValue) : String(ii.loadoutStatValue)
    }

    function Eu(ii) {
      var ui;
      let {
        option: Ui
      } = ii;
      const {
        t: ei
      } = (0, Si.H)(), Ri = Ui.loadoutOptionTiers, Wi = null === (ui = Ri[0]) || void 0 === ui ? void 0 : ui.loadoutTierStats.map((ii => ii.loadoutStatKind));
      if (!Wi || 0 === Wi.length) return null;
      const mi = Ui.loadoutOptionOwnedTier,
        li = (ii, ui) => {
          var Ui;
          return null === (Ui = Ri[ii]) || void 0 === Ui ? void 0 : Ui.loadoutTierStats.find((ii => ii.loadoutStatKind === ui))
        };
      return (0, qi.jsxs)("table", {
        className: "LoadoutTierTable",
        children: [(0, qi.jsx)("thead", {
          children: (0, qi.jsxs)("tr", {
            children: [(0, qi.jsx)("th", {}), Ri.map(((ii, ui) => (0, qi.jsx)("th", {
              className: Ii()({
                Current: ui + 1 === mi,
                Next: ui === mi
              }),
              children: ei(`${gi}:loadoutTier`, {
                tier: (0, uu.F)(ui + 1)
              })
            }, ui)))]
          })
        }), (0, qi.jsx)("tbody", {
          children: Wi.map((ii => {
            const ui = Vu[ii];
            return (0, qi.jsxs)("tr", {
              children: [(0, qi.jsxs)("th", {
                scope: "row",
                children: [ei(`${gi}:${ii}`), ui && (0, qi.jsx)("span", {
                  className: "LoadoutStatUnit",
                  children: ei(ui)
                })]
              }), Ri.map(((ui, Ui) => {
                const ei = li(Ui, ii),
                  Ri = Ui > 0 ? li(Ui - 1, ii) : void 0,
                  Wi = ei && Ri ? ei.loadoutStatValue - Ri.loadoutStatValue : 0,
                  Gi = ju.has(ii) ? Wi < 0 : Wi > 0,
                  vi = Ui === mi;
                return (0, qi.jsxs)("td", {
                  className: Ii()({
                    Current: Ui + 1 === mi,
                    Next: vi,
                    Gain: Gi,
                    Owned: Ui < mi
                  }),
                  children: [vi && Gi && (0, qi.jsx)("span", {
                    className: "LoadoutGainArrow",
                    "aria-hidden": "true",
                    children: Wi < 0 ? "\u25bc" : "\u25b2"
                  }), ei ? Hu(ei) : "-"]
                }, Ui)
              }))]
            }, ii)
          }))
        })]
      })
    }

    function fu(ii) {
      let {
        view: ui,
        controller: Ui,
        slot: ei,
        option: Ri
      } = ii;
      const {
        t: Wi
      } = (0, Si.H)(), mi = ui.loadout, li = Ri.loadoutOptionOwnedTier, Gi = Ri.loadoutOptionTiers.length, Ii = ei.loadoutSlotEquippedId === Ri.loadoutOptionId, vi = li < Gi ? Ri.loadoutOptionTiers[li].loadoutTierCost : null, Pi = null !== vi && Ru(mi, vi), Di = Ri.loadoutOptionId, Xi = qu();
      return (0, qi.jsxs)(qi.Fragment, {
        children: [(0, qi.jsx)(yu, {
          icon: Ri.loadoutOptionIcon,
          name: Ri.loadoutOptionName,
          status: 0 === li ? Wi(`${gi}:loadoutLocked`) : Gi > 1 ? Wi(`${gi}:loadoutTier`, {
            tier: (0, uu.F)(li)
          }) : null,
          locked: 0 === li,
          equipped: Ii
        }), (0, qi.jsx)("p", {
          className: "BoardDescription",
          children: Ri.loadoutOptionDescription
        }), (0, qi.jsx)(Eu, {
          option: Ri
        }), (0, qi.jsxs)("div", {
          ref: Xi("act", Di),
          className: "BoardActions",
          children: [null !== vi && (0, qi.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, qi.jsx)(nu, {
              cost: vi,
              loadout: mi
            }), (0, qi.jsx)(Zi.j, {
              disabled: !Pi || ui.pending,
              onClick: () => {
                Ui.act(0 === li ? "loadoutUnlock" : "loadoutUpgrade", Di)
              },
              children: 0 === li ? Wi(`${gi}:loadoutUnlock`) : Wi(`${gi}:loadoutUpgrade`, {
                tier: (0, uu.F)(li + 1)
              })
            })]
          }), null === vi && Gi > 1 && (0, qi.jsx)("span", {
            className: "BoardHint",
            children: Wi(`${gi}:loadoutMaxed`)
          }), li > 0 && !Ii && (0, qi.jsx)(Zi.e, {
            disabled: ui.pending,
            onClick: () => {
              Ui.act("loadoutEquip", Di)
            },
            children: Wi(`${gi}:loadoutEquip`)
          })]
        })]
      })
    }

    function Nu(ii) {
      let {
        view: ui,
        controller: Ui,
        perk: ei
      } = ii;
      const {
        t: Ri
      } = (0, Si.H)(), Wi = ui.loadout, mi = lu(Wi), li = ei.loadoutPerkId, Gi = qu();
      return (0, qi.jsxs)(qi.Fragment, {
        children: [(0, qi.jsx)(yu, {
          icon: ei.loadoutPerkIcon,
          name: ei.loadoutPerkName,
          status: ei.loadoutPerkOwned ? null : Ri(`${gi}:loadoutLocked`),
          locked: !ei.loadoutPerkOwned,
          equipped: ei.loadoutPerkEquipped
        }), (0, qi.jsx)("p", {
          className: "BoardDescription",
          children: ei.loadoutPerkDescription
        }), (0, qi.jsxs)("div", {
          ref: Gi("act", li),
          className: "BoardActions",
          children: [!ei.loadoutPerkOwned && (0, qi.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, qi.jsx)(nu, {
              cost: ei.loadoutPerkCost,
              loadout: Wi
            }), (0, qi.jsx)(Zi.j, {
              disabled: !Ru(Wi, ei.loadoutPerkCost) || ui.pending,
              onClick: () => {
                Ui.act("loadoutUnlock", li)
              },
              children: Ri(`${gi}:loadoutUnlock`)
            })]
          }), ei.loadoutPerkOwned && !ei.loadoutPerkEquipped && (0, qi.jsx)(Zi.e, {
            disabled: mi || ui.pending,
            onClick: () => {
              Ui.act("loadoutEquip", li)
            },
            children: Ri(`${gi}:loadoutEquip`)
          }), ei.loadoutPerkOwned && !ei.loadoutPerkEquipped && mi && (0, qi.jsx)("span", {
            className: "BoardHint",
            children: Ri(`${gi}:loadoutSocketsFullHint`)
          }), ei.loadoutPerkEquipped && (0, qi.jsx)(Zi.U, {
            disabled: ui.pending,
            onClick: () => {
              Ui.act("loadoutUnequip", li)
            },
            children: Ri(`${gi}:loadoutUnequip`)
          })]
        })]
      })
    }

    function yu(ii) {
      let {
        icon: ui,
        name: Ui,
        status: ei,
        locked: Ri,
        equipped: Wi
      } = ii;
      const {
        t: mi
      } = (0, Si.H)();
      return (0, qi.jsxs)(Ni, {
        icon: (0, qi.jsx)(ji, {
          itemName: ui
        }),
        name: Ui,
        children: [null !== ei && (0, qi.jsx)("span", {
          className: Ii()("LoadoutStatusText", {
            Locked: Ri
          }),
          children: ei
        }), Wi && (0, qi.jsx)("span", {
          className: "BoardBadge",
          children: mi(`${gi}:loadoutEquippedBadge`)
        })]
      })
    }

    function Ku(ii) {
      let {
        view: ui,
        controller: Ui
      } = ii;
      const ei = ui.loadout;
      if ("loadoutPerks" === ui.slot) {
        const ii = ei.loadoutPerks.find((ii => ii.loadoutPerkId === ui.selectedId));
        return (0, qi.jsx)("section", {
          className: "BoardDetail",
          children: ii && (0, qi.jsx)(Nu, {
            view: ui,
            controller: Ui,
            perk: ii
          })
        })
      }
      const Ri = mu(ei, ui.slot),
        Wi = Ri.loadoutSlotOptions.find((ii => ii.loadoutOptionId === ui.selectedId));
      return (0, qi.jsx)("section", {
        className: "BoardDetail",
        children: Wi && (0, qi.jsx)(fu, {
          view: ui,
          controller: Ui,
          slot: Ri,
          option: Wi
        })
      })
    }

    function cu(ii) {
      let {
        view: ui,
        controller: Ui
      } = ii;
      const {
        t: ei
      } = (0, Si.H)(), Ri = ui.loadout, Wi = qu();
      return (0, qi.jsxs)("nav", {
        className: "LoadoutKit",
        "aria-label": ei(`${gi}:loadoutKit`),
        children: [Ri.loadoutSlots.map((ii => {
          const Ri = ii.loadoutSlotOptions.find((ui => ui.loadoutOptionId === ii.loadoutSlotEquippedId));
          return (0, qi.jsxs)("button", {
            ref: Wi("section", ii.loadoutSlotKind),
            type: "button",
            className: Ii()("LoadoutKitSlot", {
              Selected: ui.slot === ii.loadoutSlotKind
            }),
            onClick: () => {
              Ui.selectSlot(ii.loadoutSlotKind)
            },
            children: [(0, qi.jsx)("span", {
              className: "LoadoutKitIcon",
              children: Ri && (0, qi.jsx)(ji, {
                itemName: Ri.loadoutOptionIcon
              })
            }), (0, qi.jsxs)("span", {
              className: "LoadoutKitText",
              children: [(0, qi.jsxs)("span", {
                className: "LoadoutKitTop",
                children: [(0, qi.jsx)("span", {
                  className: "LoadoutKitLabel",
                  children: ei(Ou[ii.loadoutSlotKind])
                }), Ri && (0, qi.jsx)(Uu.c, {
                  owned: Ri.loadoutOptionOwnedTier,
                  total: Ri.loadoutOptionTiers.length
                })]
              }), (0, qi.jsx)("span", {
                className: "LoadoutKitName",
                children: null === Ri || void 0 === Ri ? void 0 : Ri.loadoutOptionName
              })]
            })]
          }, ii.loadoutSlotKind)
        })), (0, qi.jsx)(ou, {
          view: ui,
          controller: Ui
        })]
      })
    }

    function ou(ii) {
      let {
        view: ui,
        controller: Ui
      } = ii;
      const {
        t: ei
      } = (0, Si.H)(), Ri = ui.loadout, Wi = Ri.loadoutPerks.filter((ii => ii.loadoutPerkEquipped)), mi = qu();
      return (0, qi.jsxs)("button", {
        ref: mi("section", "loadoutPerks"),
        type: "button",
        className: Ii()("LoadoutKitSlot", "LoadoutPerks", {
          Selected: "loadoutPerks" === ui.slot
        }),
        onClick: () => {
          Ui.selectSlot("loadoutPerks")
        },
        children: [(0, qi.jsxs)("span", {
          className: "LoadoutKitTop",
          children: [(0, qi.jsx)("span", {
            className: "LoadoutKitLabel",
            children: ei(Ou.loadoutPerks)
          }), (0, qi.jsx)("span", {
            className: "LoadoutPerkCount",
            children: ei(`${gi}:loadoutPerkCount`, {
              equipped: String(Wi.length),
              max: String(Ri.loadoutMaxPerks)
            })
          })]
        }), (0, qi.jsx)("span", {
          className: "LoadoutSockets",
          children: Array.from({
            length: Ri.loadoutMaxPerks
          }, ((ii, ui) => {
            const Ui = Wi[ui];
            return (0, qi.jsxs)("span", {
              className: Ii()("LoadoutSocket", {
                Filled: Ui,
                Empty: !Ui
              }),
              children: [(0, qi.jsx)("span", {
                className: "LoadoutSocketWell",
                children: Ui && (0, qi.jsx)(ji, {
                  itemName: Ui.loadoutPerkIcon
                })
              }), (0, qi.jsx)("span", {
                className: "LoadoutSocketName",
                children: Ui ? Ui.loadoutPerkName : ei(`${gi}:loadoutPerkSocketEmpty`)
              })]
            }, ui)
          }))
        })]
      })
    }

    function Fu(ii) {
      let {
        icon: ui,
        name: Ui,
        selected: ei,
        equipped: Ri,
        locked: Wi,
        ownedTier: mi,
        tiers: li,
        buttonRef: Gi,
        onSelect: Ii
      } = ii;
      const {
        t: vi
      } = (0, Si.H)();
      return (0, qi.jsxs)(fi, {
        icon: (0, qi.jsx)(ji, {
          itemName: ui
        }),
        name: Ui,
        selected: ei,
        locked: Wi,
        buttonRef: Gi,
        onSelect: Ii,
        children: [Ri && (0, qi.jsx)("span", {
          className: "BoardBadge",
          children: vi(`${gi}:loadoutEquippedBadge`)
        }), Wi && (0, qi.jsx)("span", {
          className: "BoardBadge Muted",
          children: vi(`${gi}:loadoutLocked`)
        }), !Wi && (0, qi.jsx)(Uu.c, {
          owned: mi,
          total: li
        })]
      })
    }

    function xu(ii) {
      let {
        view: ui,
        controller: Ui
      } = ii;
      const ei = ui.loadout,
        Ri = qu();
      if ("loadoutPerks" === ui.slot) return (0, qi.jsx)("div", {
        className: "BoardTiles",
        children: ei.loadoutPerks.map((ii => (0, qi.jsx)(Fu, {
          icon: ii.loadoutPerkIcon,
          name: ii.loadoutPerkName,
          selected: ui.selectedId === ii.loadoutPerkId,
          equipped: ii.loadoutPerkEquipped,
          locked: !ii.loadoutPerkOwned,
          ownedTier: 0,
          tiers: 0,
          buttonRef: Ri("wD", ii.loadoutPerkId),
          onSelect: () => {
            Ui.select(ii.loadoutPerkId)
          }
        }, ii.loadoutPerkId)))
      });
      const Wi = mu(ei, ui.slot);
      return (0, qi.jsx)("div", {
        className: "BoardTiles",
        children: Wi.loadoutSlotOptions.map((ii => (0, qi.jsx)(Fu, {
          icon: ii.loadoutOptionIcon,
          name: ii.loadoutOptionName,
          selected: ui.selectedId === ii.loadoutOptionId,
          equipped: Wi.loadoutSlotEquippedId === ii.loadoutOptionId,
          locked: 0 === ii.loadoutOptionOwnedTier,
          ownedTier: ii.loadoutOptionOwnedTier,
          tiers: ii.loadoutOptionTiers.length,
          buttonRef: Ri("wD", ii.loadoutOptionId),
          onSelect: () => {
            Ui.select(ii.loadoutOptionId)
          }
        }, ii.loadoutOptionId)))
      })
    }

    function au(ii) {
      let {
        loadout: ui
      } = ii;
      return (0, qi.jsx)(yi, {
        coins: ui.loadoutCoins,
        children: ui.loadoutHeldParts.filter((ii => ii.loadoutHeldPartAmount > 0)).map((ii => (0, qi.jsx)(Vi, {
          itemName: ii.loadoutHeldPartItem,
          amount: ii.loadoutHeldPartAmount
        }, ii.loadoutHeldPartCurrency)))
      })
    }

    function Au(ii) {
      let {
        controller: ui
      } = ii;
      const Ui = (0, vi.i)(Xu, ui.getSnapshot()),
        {
          t: ei
        } = (0, Si.H)();
      if (null === Ui.loadout) return null;
      const Ri = Ui.notice;
      return (0, qi.jsx)(ru, {
        view: Ui,
        onDismiss: ui.dismiss,
        children: (0, qi.jsxs)(ki, {
          open: Ui.open,
          onDismiss: ui.dismiss,
          title: ei(`${gi}:loadoutTitle`),
          className: "ContainmentLoadoutPanel",
          headerExtra: (0, qi.jsx)(au, {
            loadout: Ui.loadout
          }),
          statusRefused: null === Ri || void 0 === Ri ? void 0 : Ri.loadoutNoticeRefused,
          status: (0, qi.jsxs)(qi.Fragment, {
            children: [(0, qi.jsx)("span", {
              className: "LoadoutRadioBadge",
              children: ei(`${gi}:loadoutRadioBadge`)
            }), null !== Ri && ei(`${gi}:${Ri.loadoutNoticeKey}`, {
              name: Ri.loadoutNoticeName,
              tier: (0, uu.F)(Ri.loadoutNoticeTier),
              max: String(Ui.loadout.loadoutMaxPerks)
            })]
          }),
          children: [(0, qi.jsx)(cu, {
            view: Ui,
            controller: ui
          }), (0, qi.jsx)(xu, {
            view: Ui,
            controller: ui
          }), (0, qi.jsx)(Ku, {
            view: Ui,
            controller: ui
          })]
        })
      })
    }

    function Mu(ii, ui, Ui) {
      const ei = ii.locatorEntries.find((ii => ii.locatorEntryId === Ui));
      if (!ei) return null;
      const Ri = ei.locatorEntryName;
      if ("locatorDisarm" === ui) return ei.locatorEntryArmed ? {
        board: bu(ii, null),
        notice: Ju("locatorNoticeDisarmed", Ri)
      } : null;
      if ("locatorArm" === ui) return ei.locatorEntryOwned && !ei.locatorEntryArmed ? {
        board: bu(ii, Ui),
        notice: Ju("locatorNoticeArmed", Ri)
      } : null;
      if (ei.locatorEntryOwned || ii.locatorCoins < ei.locatorEntryPrice) return null;
      const Wi = bu({
        ...ii,
        locatorCoins: ii.locatorCoins - ei.locatorEntryPrice
      }, Ui);
      return {
        board: {
          ...Wi,
          locatorEntries: Wi.locatorEntries.map((ii => ii.locatorEntryId === Ui ? {
            ...ii,
            locatorEntryOwned: !0
          } : ii))
        },
        notice: Ju("locatorNoticeBought", Ri)
      }
    }

    function bu(ii, ui) {
      return {
        ...ii,
        locatorEntries: ii.locatorEntries.map((ii => {
          const Ui = ii.locatorEntryId === ui;
          return ii.locatorEntryArmed === Ui ? ii : {
            ...ii,
            locatorEntryArmed: Ui
          }
        }))
      }
    }

    function Ju(ii, ui) {
      return {
        locatorNoticeKey: ii,
        locatorNoticeRefused: !1,
        locatorNoticeName: ui
      }
    }
    const wu = "containmentLocatorView";
    class Bu extends eu {
      constructor(ii, ui, Ui, ei) {
        super(ii, ui, Ui, ei, ((ii, ui) => ({
          messageType: "containmentLocatorAction",
          data: {
            locatorAction: ii,
            locatorAnomalyId: ui
          }
        })), Mu), this.snapshot = this.buildSnapshot()
      }
      messageOpens(ii) {
        return ii.locatorMessageOpens
      }
      messageNotice(ii) {
        return ii.locatorNotice
      }
      openingSelection(ii) {
        var ui;
        const Ui = ii.locatorEntries;
        return (null !== (ui = Ui.find((ii => ii.locatorEntryArmed))) && void 0 !== ui ? ui : Ui[0]).locatorEntryId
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
    const pu = {
        locatorContained: `${gi}:locatorFlavourContained`,
        locatorEncountered: `${gi}:locatorFlavourEncountered`,
        locatorUnseen: `${gi}:locatorFlavourUnseen`
      },
      Lu = {
        codexAnyDifficulty: null,
        codexNormalOnly: `${gi}:locatorAttunedNormal`,
        codexHardOnly: `${gi}:locatorAttunedHard`
      };

    function Cu() {
      return (0, qi.jsx)(qi.Fragment, {
        children: Array.from({
          length: 5
        }, ((ii, ui) => (0, qi.jsx)("span", {
          className: "LocatorFly",
          children: (0, qi.jsx)("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
            alt: "",
            draggable: !1
          })
        }, ui)))
      })
    }

    function iU(ii) {
      let {
        entry: ui
      } = ii;
      const {
        t: Ui
      } = (0, Si.H)();
      return ui.locatorEntryArmed ? (0, qi.jsx)("span", {
        className: "BoardBadge Armed",
        children: Ui(`${gi}:locatorArmedBadge`)
      }) : ui.locatorEntryOwned ? (0, qi.jsx)("span", {
        className: "BoardBadge",
        children: Ui(`${gi}:locatorOwnedBadge`)
      }) : null
    }

    function uU(ii) {
      let {
        entry: ui,
        coins: Ui,
        inTile: ei = !1
      } = ii;
      return (0, qi.jsx)(Vi, {
        itemName: ri,
        amount: ui.locatorEntryPrice,
        held: Ui,
        inTile: ei
      })
    }

    function UU(ii) {
      let {
        view: ui,
        controller: Ui,
        entry: ei
      } = ii;
      const {
        t: Ri
      } = (0, Si.H)(), Wi = ei.locatorEntryId, mi = ui.locators.locatorEntries.find((ii => ii.locatorEntryArmed && ii !== ei));
      return (0, qi.jsxs)("div", {
        className: "BoardActions",
        children: [ei.locatorEntryArmed && (0, qi.jsx)(Zi.U, {
          disabled: ui.pending,
          onClick: () => {
            Ui.act("locatorDisarm", Wi)
          },
          children: Ri(`${gi}:locatorDisarm`)
        }), ei.locatorEntryOwned && !ei.locatorEntryArmed && (0, qi.jsx)(Zi.e, {
          disabled: ui.pending,
          onClick: () => {
            Ui.act("locatorArm", Wi)
          },
          children: Ri(`${gi}:locatorArm`)
        }), !ei.locatorEntryOwned && (0, qi.jsxs)("div", {
          className: "LocatorBuy",
          children: [(0, qi.jsx)(uU, {
            entry: ei,
            coins: ui.locators.locatorCoins
          }), (0, qi.jsx)(Zi.j, {
            disabled: ui.locators.locatorCoins < ei.locatorEntryPrice || ui.pending,
            onClick: () => {
              Ui.act("locatorBuy", Wi)
            },
            children: Ri(`${gi}:locatorBuy`)
          })]
        }), mi && !ei.locatorEntryArmed && (0, qi.jsx)("span", {
          className: "BoardHint",
          children: Ri(`${gi}:locatorReplacesHint`, {
            name: mi.locatorEntryName
          })
        })]
      })
    }

    function eU(ii) {
      let {
        entry: ui
      } = ii;
      return "locatorUnseen" === ui.locatorEntryStanding ? (0, qi.jsx)(ji, {
        itemName: "Compass"
      }) : (0, qi.jsx)(ni, {
        anomalyId: ui.locatorEntryId,
        caught: "locatorContained" === ui.locatorEntryStanding
      })
    }

    function RU(ii) {
      let {
        view: ui,
        controller: Ui,
        entry: ei
      } = ii;
      const {
        t: Ri
      } = (0, Si.H)(), Wi = Lu[ei.locatorEntryDifficulty];
      return (0, qi.jsxs)("section", {
        className: "BoardDetail",
        children: [(0, qi.jsxs)("div", {
          className: Ii()("LocatorLabel", {
            Armed: ei.locatorEntryArmed
          }),
          children: [(0, qi.jsx)(Ni, {
            icon: (0, qi.jsx)(eU, {
              entry: ei
            }),
            name: Ri(`${gi}:locatorName`, {
              name: ei.locatorEntryName
            }),
            children: (0, qi.jsx)(iU, {
              entry: ei
            })
          }), (0, qi.jsx)("p", {
            className: "BoardDescription",
            children: Ri(ei.locatorEntryArmed ? `${gi}:locatorFlavourArmed` : pu[ei.locatorEntryStanding])
          }), null !== Wi && (0, qi.jsx)("p", {
            className: "LocatorAttuned",
            children: Ri(Wi)
          }), (0, qi.jsx)("p", {
            className: "BoardDescription LocatorUsage",
            children: Ri(`${gi}:locatorUsage`)
          })]
        }), (0, qi.jsx)(UU, {
          view: ui,
          controller: Ui,
          entry: ei
        })]
      })
    }

    function WU(ii) {
      let {
        controller: ui
      } = ii;
      const Ui = (0, vi.i)(wu, ui.getSnapshot()),
        {
          t: ei
        } = (0, Si.H)(),
        Ri = Ui.locators;
      if (null === Ri) return null;
      const Wi = Ri.locatorEntries.find((ii => ii.locatorEntryId === Ui.selectedId)),
        mi = Ui.notice;
      return (0, qi.jsxs)(ki, {
        open: Ui.open,
        onDismiss: ui.dismiss,
        title: ei(`${gi}:locatorTitle`),
        className: "ContainmentLocatorPanel",
        decor: (0, qi.jsx)(Cu, {}),
        headerExtra: (0, qi.jsx)(yi, {
          coins: Ri.locatorCoins
        }),
        statusRefused: null === mi || void 0 === mi ? void 0 : mi.locatorNoticeRefused,
        status: (0, qi.jsxs)(qi.Fragment, {
          children: [(0, qi.jsx)("span", {
            className: "LocatorKeeperBadge",
            children: ei(`${gi}:locatorKeeperName`)
          }), null !== mi && ei(`${gi}:${mi.locatorNoticeKey}`, {
            name: mi.locatorNoticeName
          })]
        }),
        children: [(0, qi.jsx)("div", {
          className: "BoardTiles",
          children: Ri.locatorEntries.map((ii => (0, qi.jsxs)(fi, {
            icon: (0, qi.jsx)(eU, {
              entry: ii
            }),
            name: ii.locatorEntryName,
            selected: ii === Wi,
            locked: !1,
            className: Ii()("LocatorTag", {
              Armed: ii.locatorEntryArmed
            }),
            onSelect: () => {
              ui.select(ii.locatorEntryId)
            },
            children: [(0, qi.jsx)(iU, {
              entry: ii
            }), !ii.locatorEntryOwned && (0, qi.jsx)(uU, {
              entry: ii,
              coins: Ri.locatorCoins,
              inTile: !0
            })]
          }, ii.locatorEntryId)))
        }), (0, qi.jsx)(RU, {
          view: Ui,
          controller: ui,
          entry: Wi
        })]
      })
    }

    function mU(ii) {
      let {
        loadout: ui,
        codex: Ui,
        locator: ei
      } = ii;
      return (0, qi.jsxs)(qi.Fragment, {
        children: [(0, qi.jsx)(Au, {
          controller: ui
        }), (0, qi.jsx)(iu, {
          controller: Ui
        }), (0, qi.jsx)(WU, {
          controller: ei
        })]
      })
    }
    var lU = Ui(45332);
    class GU {
      constructor(ii) {
        this.sendMessageToServer = ii, this.replyTimer = null, this.listeners = new Set
      }
      isPending() {
        return null !== this.replyTimer
      }
      send(ii, ui) {
        return !this.isPending() && (this.replyTimer = setTimeout((() => {
          this.replyTimer = null, ui(), this.notify()
        }), lU.d), this.sendMessageToServer(ii), this.notify(), !0)
      }
      settle() {
        return null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null, !0)
      }
      subscribe(ii) {
        return this.listeners.add(ii), () => {
          this.listeners.delete(ii)
        }
      }
      dispose() {
        this.settle(), this.listeners.clear()
      }
      notify() {
        for (const ii of this.listeners) ii()
      }
    }
    var IU = Ui(65693);
    const vU = new Map([
      ["npc_general", Yu],
      ["npc_tentacle_guy", IU]
    ]);

    function SU(ii) {
      const ui = vU.get(ii);
      if (void 0 === ui) return null;
      const Ui = document.createElement("img");
      return Ui.src = ui, Ui.alt = "", Ui.draggable = !1, Ui.style.imageRendering = "pixelated", Ui
    }
    const PU = function() {
      let ii, ui = !1,
        Ui = null,
        Gi = null;
      const Ii = [],
        vi = ii => {
          for (const ui of Ii) ui !== ii && ui.close();
          (0, li.w)()
        },
        Si = ii => {
          ii && (0, li.m)()
        },
        Pi = new GU((ui => {
          ii.sendMessageToServer(ui.messageType, ui.data)
        })),
        Di = new Qu((ii => {
          mi.h.dS(Xu, ii, !0)
        }), vi, Si, Pi),
        Zi = new oi((ii => {
          mi.h.dS(ci, ii, !0)
        }), vi, Si),
        Xi = new Bu((ii => {
          mi.h.dS(wu, ii, !0)
        }), vi, Si, Pi);
      Ii.push(Di, Zi, Xi);
      return {
        onCreate: ui => {
          ii = ui, Ui = (0, li.J)(null, {
            content: (0, ei.createElement)(mU, {
              loadout: Di,
              codex: Zi,
              locator: Xi
            }),
            onClose: () => {
              for (const ii of Ii) ii.close()
            }
          }), Gi = (0, Wi.e)(SU)
        },
        onReceivedMessageFromServer: (ii, ui) => {
          "containmentLoadout" === ii ? Di.oS(ui) : "containmentLoadoutClose" === ii ? Di.isOpen() && (Di.close(), (0, li.i)()) : "containmentCodex" === ii ? Zi.oS(ui) : "containmentLocator" === ii && Xi.oS(ui)
        },
        xS: () => {
          ui || Ri.c.get("loadingOverlayVisible") || (ui = !0, ii.sendMessageToServer("containmentEntered", null))
        },
        onClose: () => {
          var ii, ui;
          null === (ii = Ui) || void 0 === ii || ii(), Ui = null, null === (ui = Gi) || void 0 === ui || ui(), Gi = null;
          for (const Ui of Ii) Ui.dispose();
          Pi.dispose()
        }
      }
    }
  },
  39066: (ii, ui, Ui) => {
    Ui.d(ui, {
      C: () => yi,
      G: () => Ki,
      I: () => fi,
      K: () => ci,
      c: () => Gi,
      e: () => ji,
      h: () => li,
      i: () => Ei,
      l: () => ri,
      o: () => ti,
      s: () => Hi,
      u: () => Vi,
      w: () => gi,
      z: () => Ni
    });
    var ei = Ui(45);
    const Ri = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      Wi = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      mi = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      li = Wi.filter((ii => "docsButton" !== ii)),
      Gi = mi.filter((ii => "aiHelperButton" !== ii)),
      Ii = "codeEditorTutorials",
      vi = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      Si = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let Pi = null,
      Di = null;
    const Zi = new Set,
      Xi = new Set;
    let Qi = null;
    const zi = new Set,
      Yi = new Set;

    function di() {
      Yi.forEach((ii => {
        ii()
      }))
    }

    function si() {
      if (!Pi) {
        const ii = ei.i.getItem(Ii);
        Pi = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof ii && null !== ii ? ii : {}
        }
      }
      return Pi
    }

    function Oi(ii) {
      const ui = si();
      ui[ii] || (Pi = {
        ...ui,
        [ii]: !0
      }, ei.i.setItem(Ii, Pi))
    }

    function ti(ii) {
      return "docsOverview" === ii ? Wi : "aiHelperOverview" === ii ? mi : Di ? Ri[Di] : []
    }

    function Ti(ii) {
      return ("worldCodeButton" !== ii || !si().worldCodeIntroShown) && !zi.has(ii)
    }

    function qi(ii) {
      var ui;
      return (null === (ui = Qi) || void 0 === ui ? void 0 : ui.name) === ii ? Qi.stepsDone : Zi
    }

    function gi(ii, ui) {
      if (! function(ii) {
          return Qi ? Qi.name === ii : "welcome" === ii
        }(ii) || !Ti(ui) || qi(ii).has(ui)) return !1;
      if (Qi) return !0;
      const Ui = vi[ui];
      return Ui ? !si()[Ui] || Xi.has(ui) : !si()[Si[ii]]
    }

    function ri(ii) {
      var ui;
      return null !== (ui = ti(ii).find((ui => gi(ii, ui)))) && void 0 !== ui ? ui : null
    }

    function ki(ii) {
      var ui;
      Oi(Si[ii]), (null === (ui = Qi) || void 0 === ui ? void 0 : ui.name) === ii && (Qi = null)
    }

    function ji(ii) {
      const ui = (Qi ? [Qi.name] : ["welcome", "docsOverview"]).find((ui => ri(ui) === ii));
      if (!ui) return;
      qi(ui).add(ii);
      const Ui = vi[ii];
      Ui && (Oi(Ui), Qi || Xi.add(ii)), null === ri(ui) && ki(ui), di()
    }

    function ni(ii, ui) {
      const Ui = ti(ii),
        ei = qi(ii);
      for (let Ri = Ui.indexOf(ui) - 1; Ri >= 0; Ri--)
        if (ei.has(Ui[Ri]) && Ti(Ui[Ri])) return Ui[Ri];
      return null
    }

    function Vi(ii, ui) {
      return null !== ni(ii, ui)
    }

    function Hi(ii, ui) {
      const Ui = ni(ii, ui);
      Ui && (qi(ii).delete(Ui), di())
    }

    function Ei(ii) {
      ki(ii), "welcome" === ii && ti("welcome").forEach((ii => {
        const ui = vi[ii];
        ui && Oi(ui)
      })), di()
    }

    function fi(ii) {
      Qi = {
        name: ii,
        stepsDone: new Set
      }, di()
    }

    function Ni() {
      (Qi || 0 !== Zi.size || 0 !== Xi.size) && (Qi = null, Zi.clear(), Xi.clear(), di())
    }

    function yi(ii, ui) {
      const Ui = ui ? ii : Di === ii ? null : Di;
      Ui !== Di && (Di = Ui, di())
    }

    function Ki(ii, ui) {
      zi.has(ii) === ui && (ui ? zi.delete(ii) : zi.add(ii), di())
    }

    function ci(ii) {
      return Yi.add(ii), () => {
        Yi.delete(ii)
      }
    }
  },
  65569: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
  },
  65577: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
  },
  65582: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
  },
  65585: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/brood-father.e48391955a574c1155fa.webp"
  },
  65587: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
  },
  65592: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
  },
  65595: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
  },
  65601: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
  },
  65607: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
  },
  65616: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
  },
  65620: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
  },
  65627: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
  },
  65629: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
  },
  65635: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/hollow-choir.05f9c51994aecece852a.webp"
  },
  65638: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/magma-warden-uncaught.5308736fbb8a503cdfc7.webp"
  },
  65643: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/magma-warden.cc4302a49a39ae962a31.webp"
  },
  65651: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/patient-zero-uncaught.1f9ec012a14c4dbdcc8f.webp"
  },
  65657: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/patient-zero.cc76984bb20e9f9ace76.webp"
  },
  65660: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/siege-engine-uncaught.88e0ad7fec37ba2b4a2e.webp"
  },
  65663: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/siege-engine.b2e2382e415f4ae470ac.webp"
  },
  65668: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/warp-stalker-uncaught.c3b1b82ecb18446b71b0.webp"
  },
  65675: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/warp-stalker.851972c629601b668aa7.webp"
  },
  65693: ii => {
    ii.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);