export const id = 17;
export const ids = [17];
export const modules = {
  39935: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => vw
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(1446);

    function vw(ww) {
      let {
        owned: dw,
        total: xw
      } = ww;
      return xw <= 1 ? null : (0, ow.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: xw
        }, ((ww, xw) => (0, ow.jsx)("span", {
          className: Kw()("TierPip", {
            Filled: xw < dw
          })
        }, xw)))
      })
    }
  },
  39637: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Ew,
      h: () => Pw,
      k: () => yw,
      o: () => Dw
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(66),
      vw = xw(77),
      Ow = xw(1921),
      Ww = xw(2053),
      Sw = xw(1912),
      Cw = xw(1664),
      Hw = xw(1567),
      bw = xw(39644),
      mw = xw(1446);

    function Dw(ww) {
      const [dw, xw] = (0, ow.useState)((() => (0, bw.n)(ww)));
      return (0, ow.useEffect)((() => (xw((0, bw.n)(ww)), (0, bw.F)((() => {
        xw((0, bw.n)(ww))
      })))), [ww]), dw
    }

    function Yw(ww, dw) {
      "function" === typeof ww ? ww(dw) : ww && (ww.current = dw)
    }

    function tw(ww) {
      let {
        tutorial: dw,
        step: xw,
        enabled: sw = !0
      } = ww;
      const Kw = Dw(dw);
      return sw && Kw === xw
    }

    function Mw(ww, dw) {
      const xw = (0, bw.p)(ww),
        sw = xw.indexOf(dw);
      return !xw.slice(sw + 1).some((dw => (0, bw.u)(ww, dw)))
    }

    function nw(ww, dw, xw, sw) {
      let {
        tutorial: Kw,
        step: ow,
        waitForClick: vw = !1,
        onPrevious: Ow
      } = ww;
      const Ww = dw && (0, bw.t)(Kw, ow),
        Sw = dw && !Mw(Kw, ow),
        Hw = vw ? sw : xw;
      let mw = null;
      Ww ? mw = () => {
        null === Ow || void 0 === Ow || Ow(), (0, bw.q)(Kw, ow)
      } : Sw && (mw = () => {
        (0, bw.k)(Kw)
      }), (0, Cw.s)("popup", null !== Hw && void 0 !== Hw ? Hw : xw, mw, dw && null !== Hw, null, Ww ? void 0 : "controller:menusSkipTutorial")
    }

    function Vw(ww) {
      let {
        tutorial: dw,
        step: xw,
        text: sw,
        waitForClick: Kw = !1,
        onPrevious: ow
      } = ww;
      const {
        t: vw
      } = (0, Hw.I)(), Ow = Mw(dw, xw);
      return (0, mw.jsxs)(mw.Fragment, {
        children: [(0, mw.jsx)("div", {
          className: "TutorialStepText",
          children: sw
        }), (0, mw.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, bw.t)(dw, xw) && (0, mw.jsx)(Ww.h, {
            className: "TutorialStepButton",
            onClick: () => {
              null === ow || void 0 === ow || ow(), (0, bw.q)(dw, xw)
            },
            children: vw("tutorial:back")
          }), !Kw && (0, mw.jsx)(Ww.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, bw.g)(xw)
            },
            padDefaultFocus: !0,
            children: vw(Ow ? "tutorial:done" : "tutorial:next")
          }), !Ow && (0, mw.jsx)(Ww.h, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, bw.k)(dw)
            },
            children: vw("tutorial:skip")
          })]
        })]
      })
    }
    const Iw = 6;

    function Nw(ww) {
      let {
        rect: dw,
        margin: xw
      } = ww;
      const sw = Math.max(0, dw.top - xw),
        Kw = dw.bottom + xw,
        ow = Math.max(0, dw.left - xw),
        vw = dw.right + xw;
      return (0, mw.jsxs)(mw.Fragment, {
        children: [(0, mw.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: sw
          }
        }), (0, mw.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Kw,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, mw.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: sw,
            left: 0,
            width: ow,
            height: Kw - sw
          }
        }), (0, mw.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: sw,
            left: vw,
            right: 0,
            height: Kw - sw
          }
        })]
      })
    }

    function Pw(ww) {
      let {
        target: dw,
        placement: xw,
        boxRef: sw,
        className: Ww,
        spotlight: Cw = !0,
        spotlightMargin: Hw = Iw,
        children: bw
      } = ww;
      const {
        getArrowProps: Dw,
        getTooltipProps: Yw,
        setTooltipRef: tw,
        setTriggerRef: Mw,
        update: nw
      } = (0, Ow.e)({
        placement: xw,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, Hw]
      });
      (0, ow.useLayoutEffect)((() => {
        Mw(dw)
      }), [dw, Mw]);
      const Vw = function(ww, dw) {
        const [xw, sw] = (0, ow.useState)(null);
        return (0, ow.useEffect)((() => {
          if (!dw || !ww) return void sw(null);
          let xw = 0,
            Kw = null;
          const ow = () => {
            const dw = ww.getBoundingClientRect();
            Kw && dw.left === Kw.left && dw.top === Kw.top && dw.width === Kw.width && dw.height === Kw.height || (Kw = dw, sw(dw)), xw = requestAnimationFrame(ow)
          };
          return ow(), () => {
            cancelAnimationFrame(xw)
          }
        }), [ww, dw]), xw
      }(dw, Cw);
      (0, ow.useEffect)((() => {
        null === nw || void 0 === nw || nw()
      }), [Vw, nw]), (0, ow.useEffect)((() => {
        if (Cw || !dw || !nw) return;
        const ww = new ResizeObserver((() => {
          nw()
        }));
        return ww.observe(dw), dw.parentElement && ww.observe(dw.parentElement), () => {
          ww.disconnect()
        }
      }), [dw, Cw, nw]), (0, ow.useEffect)((() => {
        Cw && (null === dw || void 0 === dw || dw.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [dw, Cw]);
      const Pw = (0, ow.useCallback)((ww => {
        tw(ww), sw && (sw.current = ww)
      }), [tw, sw]);
      return (0, vw.createPortal)((0, mw.jsxs)(mw.Fragment, {
        children: [Vw && (0, mw.jsx)(Nw, {
          rect: Vw,
          margin: Hw
        }), (0, mw.jsxs)("div", {
          ref: Pw,
          ...Yw({
            className: Kw()("tooltip-container SmallTextLight TutorialStep", Ww)
          }),
          children: [bw, (0, mw.jsx)("div", {
            ...Dw({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, Sw.o)())
    }
    const yw = (0, ow.forwardRef)((function(ww, dw) {
      let {
        placement: xw = "right",
        children: sw,
        ...Kw
      } = ww;
      const vw = tw(Kw),
        Ow = (0, ow.useRef)(null),
        Ww = (0, ow.useRef)(null);
      nw(Kw, vw, Ow, Ww);
      const [Sw, Cw] = (0, ow.useState)(null), Hw = sw.ref, bw = (0, ow.useCallback)((ww => {
        Ww.current = ww, Cw(ww), Yw(dw, ww), Yw(Hw, ww)
      }), [dw, Hw]);
      return (0, mw.jsxs)(mw.Fragment, {
        children: [(0, ow.cloneElement)(sw, {
          ref: bw
        }), vw && (0, mw.jsx)(Pw, {
          target: Sw,
          placement: xw,
          boxRef: Ow,
          children: (0, mw.jsx)(Vw, {
            ...Kw
          })
        })]
      })
    }));

    function Ew(ww) {
      const dw = tw(ww),
        xw = (0, ow.useRef)(null);
      return nw(ww, dw, xw, null), dw ? (0, vw.createPortal)((0, mw.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, mw.jsx)("div", {
          ref: xw,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, mw.jsx)(Vw, {
            ...ww
          })
        })
      }), (0, Sw.o)()) : null
    }
  },
  65991: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => sw
    });
    class sw {
      constructor(ww, dw, xw) {
        this.Mb = ww, this.beforeOpen = dw, this.afterClose = xw, this.open = !1, this.kD = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.kD && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(ww) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(ww)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.kD = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.kD || (this.snapshot = this.buildSnapshot(), this.Mb(this.snapshot))
      }
    }
  },
  65859: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      default: () => mx
    });
    var sw = xw(66);
    var Kw = xw(14),
      ow = xw(2985),
      vw = xw(17),
      Ow = xw(5027),
      Ww = xw(1412),
      Sw = xw.n(Ww),
      Cw = xw(2038),
      Hw = xw(1567),
      bw = xw(7621),
      mw = xw(2063),
      Dw = xw(2053),
      Yw = xw(2991),
      tw = xw(1912),
      Mw = xw(2797),
      nw = xw(2877),
      Vw = xw(149);
    const Iw = xw(65867),
      Nw = Object.fromEntries(Iw.keys().map((ww => [ww.replace(/^\.\/(.*)\.webp$/, "$1"), Iw(ww)]))),
      Pw = new Set;

    function yw(ww, dw) {
      const xw = dw ? ww : `${ww}-uncaught`,
        sw = (0, Vw.e)(Nw, xw);
      return void 0 !== sw || Pw.has(xw) || (Pw.add(xw), console.warn(`Containment Breach has no mugshot ${xw}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), sw
    }
    var Ew = xw(1446);
    const fw = "containmentBreach",
      Jw = "Gold Coin";

    function pw(ww) {
      let {
        open: dw,
        onDismiss: xw,
        title: sw,
        className: Kw,
        decor: ow,
        headerExtra: vw,
        status: Ow,
        statusRefused: Ww = !1,
        children: Cw
      } = ww;
      const Hw = `${Kw}Title`;
      return (0, Ew.jsx)(bw.d, {
        show: dw,
        close: xw,
        togglePointerLock: !1,
        className: "ContainmentBoardOverlay",
        children: (0, Ew.jsxs)("section", {
          className: Sw()("ContainmentBoardPanel", Kw),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": Hw,
          children: [ow && (0, Ew.jsx)("div", {
            className: "BoardDecor",
            "aria-hidden": "true",
            children: ow
          }), (0, Ew.jsxs)("header", {
            className: "BoardHeader",
            children: [(0, Ew.jsx)("h2", {
              id: Hw,
              className: "VisuallyHidden",
              children: sw
            }), vw, (0, Ew.jsx)(Dw.i, {
              onClick: xw
            })]
          }), (0, Ew.jsx)("div", {
            className: "BoardBody",
            children: Cw
          }), void 0 !== Ow && (0, Ew.jsx)("footer", {
            className: Sw()("BoardStatus", {
              Refused: Ww
            }),
            children: Ow
          })]
        })
      })
    }

    function Tw(ww) {
      let {
        itemName: dw
      } = ww;
      return (0, Ew.jsx)(Yw.e, {
        itemName: dw,
        amount: 0
      })
    }

    function Uw(ww) {
      let {
        anomalyId: dw,
        caught: xw
      } = ww;
      const Kw = (0, sw.useRef)(null);
      return (0, mw.e)(Kw, !xw), (0, Ew.jsx)("span", {
        ref: Kw,
        className: Sw()("BoardMugshot", {
          Uncaught: !xw
        }),
        children: (0, Ew.jsx)("img", {
          src: yw(dw, xw),
          alt: "",
          draggable: !1
        })
      })
    }

    function iw(ww) {
      let {
        itemName: dw,
        amount: xw,
        held: sw,
        inTile: Kw = !1
      } = ww;
      return (0, Ew.jsx)(tw.g, {
        delayShow: 200,
        hoverOnly: Kw,
        placement: "top",
        tooltipClassName: "BoardChipTooltipBox",
        tooltipInner: (0, Ew.jsx)(Aw, {
          itemName: dw,
          amount: xw,
          held: sw
        }),
        children: (0, Ew.jsxs)("span", {
          className: Sw()("BoardChip", {
            Short: void 0 !== sw && sw < xw
          }),
          children: [(0, Ew.jsx)("span", {
            className: "BoardChipIcon",
            children: (0, Ew.jsx)(Tw, {
              itemName: dw
            })
          }), xw.toLocaleString()]
        })
      })
    }
    const aw = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;

    function Aw(ww) {
      var dw;
      let {
        itemName: xw,
        amount: sw,
        held: Kw
      } = ww;
      const {
        t: ow
      } = (0, Hw.I)(), vw = (0, nw.j)("itemInfo", (ww => ww[xw])), {
        lore: Ow,
        droppedBy: Ww
      } = function(ww) {
        if ("string" !== typeof ww) return {
          lore: ww,
          droppedBy: null
        };
        const dw = aw.exec(ww);
        return null === dw ? {
          lore: ww,
          droppedBy: null
        } : {
          lore: "" === dw[1] ? void 0 : dw[1],
          droppedBy: dw[2]
        }
      }(null === vw || void 0 === vw ? void 0 : vw.description);
      return (0, Ew.jsxs)("div", {
        className: "BoardChipTooltip",
        children: [(0, Ew.jsxs)("div", {
          className: "BoardChipTooltipHeader",
          children: [(0, Ew.jsx)("span", {
            className: "BoardChipTooltipIcon",
            children: (0, Ew.jsx)(Tw, {
              itemName: xw
            })
          }), (0, Ew.jsx)(Mw.c, {
            text: null !== (dw = null === vw || void 0 === vw ? void 0 : vw.displayName) && void 0 !== dw ? dw : xw,
            className: "BoardChipTooltipName"
          })]
        }), (void 0 !== Ow || null !== Ww) && (0, Ew.jsxs)("div", {
          className: "BoardChipTooltipBody",
          children: [void 0 !== Ow && (0, Ew.jsx)(Mw.c, {
            text: Ow,
            className: "BoardChipTooltipDescription"
          }), null !== Ww && (0, Ew.jsxs)("span", {
            className: "BoardChipTooltipSource",
            children: [(0, Ew.jsx)("span", {
              className: "BoardChipTooltipLabel",
              children: ow(`${fw}:chipDroppedBy`)
            }), Ww]
          })]
        }), void 0 !== Kw && (0, Ew.jsxs)("div", {
          className: Sw()("BoardChipTooltipHeld", {
            Short: Kw < sw
          }),
          children: [(0, Ew.jsx)("span", {
            className: "BoardChipTooltipLabel",
            children: ow(`${fw}:chipYouHave`)
          }), (0, Ew.jsxs)("span", {
            className: "BoardChipTooltipCount",
            children: [(0, Ew.jsx)("span", {
              className: "BoardChipTooltipHeldAmount",
              children: Kw.toLocaleString()
            }), ` / ${sw.toLocaleString()}`]
          }), (0, Ew.jsx)("span", {
            className: "BoardChipTooltipMeter",
            children: (0, Ew.jsx)("span", {
              style: {
                width: (sw > 0 ? 100 * Math.min(1, Kw / sw) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function jw(ww) {
      let {
        icon: dw,
        name: xw,
        selected: sw,
        locked: Kw,
        className: ow,
        buttonRef: vw,
        onSelect: Ow,
        children: Ww
      } = ww;
      return (0, Ew.jsxs)("button", {
        ref: vw,
        type: "button",
        className: Sw()("BoardTile", ow, {
          Selected: sw,
          Locked: Kw
        }),
        onClick: Ow,
        children: [(0, Ew.jsx)("span", {
          className: "BoardTileIcon",
          children: dw
        }), (0, Ew.jsx)("span", {
          className: "BoardTileName",
          children: xw
        }), Ww]
      })
    }

    function hw(ww) {
      let {
        icon: dw,
        name: xw,
        children: sw
      } = ww;
      return (0, Ew.jsxs)("header", {
        className: "BoardDetailHeader",
        children: [(0, Ew.jsx)("span", {
          className: "BoardDetailIcon",
          children: dw
        }), (0, Ew.jsxs)("div", {
          className: "BoardDetailHeading",
          children: [(0, Ew.jsx)("h3", {
            children: xw
          }), (0, Ew.jsx)("span", {
            className: "BoardDetailStatus",
            children: sw
          })]
        })]
      })
    }

    function qw(ww) {
      let {
        coins: dw,
        children: xw
      } = ww;
      return (0, Ew.jsxs)("div", {
        className: "BoardWallet",
        children: [(0, Ew.jsx)(iw, {
          itemName: Jw,
          amount: dw
        }), xw]
      })
    }
    var uw = xw(65991);
    const rw = "containmentCodexView";
    class lw extends uw.d {
      constructor() {
        super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = ww => {
          this.selectedId = ww, this.emit()
        }
      }
      qb(ww) {
        this.entries = ww.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
      }
      buildSnapshot() {
        return {
          open: this.open,
          entries: this.entries,
          selectedId: this.selectedId
        }
      }
    }
    const kw = {
        codexAnyDifficulty: `${fw}:codexNeedsAny`,
        codexNormalOnly: `${fw}:codexNeedsNormal`,
        codexHardOnly: `${fw}:codexNeedsHard`
      },
      Qw = {
        codexContained: "Contained",
        codexEncountered: "Sighted",
        codexUnidentified: "Unknown"
      },
      Rw = {
        codexContained: `${fw}:codexContainedBadge`,
        codexEncountered: `${fw}:codexEncounteredBadge`,
        codexUnidentified: `${fw}:codexUnidentifiedBadge`
      },
      zw = ["94%", "81%", "88%", "46%", "72%"];

    function ew(ww) {
      let {
        entry: dw
      } = ww;
      const {
        t: xw
      } = (0, Hw.I)();
      return (0, Ew.jsx)("span", {
        className: Sw()("BoardBadge", Qw[dw.codexEntryState]),
        children: xw(Rw[dw.codexEntryState])
      })
    }

    function Gw(ww) {
      const {
        t: dw
      } = (0, Hw.I)();
      return "codexUnidentified" === ww.codexEntryState ? dw(`${fw}:codexUnidentifiedName`) : ww.codexEntryName
    }

    function Fw(ww) {
      let {
        entry: dw
      } = ww;
      return "codexUnidentified" === dw.codexEntryState ? (0, Ew.jsx)(Tw, {
        itemName: "Book"
      }) : (0, Ew.jsxs)("span", {
        className: "CodexPhoto",
        children: [(0, Ew.jsx)(Uw, {
          anomalyId: dw.codexEntryId,
          caught: "codexContained" === dw.codexEntryState
        }), (0, Ew.jsx)("img", {
          className: "CodexPaperclip",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        })]
      })
    }

    function Zw(ww) {
      let {
        entry: dw,
        selected: xw,
        onSelect: sw
      } = ww;
      const Kw = "codexUnidentified" === dw.codexEntryState;
      return (0, Ew.jsxs)(jw, {
        icon: (0, Ew.jsx)(Fw, {
          entry: dw
        }),
        name: Gw(dw),
        selected: xw,
        locked: Kw,
        className: Sw()("CodexFolder", Qw[dw.codexEntryState]),
        onSelect: () => {
          sw(dw.codexEntryId)
        },
        children: [!Kw && (0, Ew.jsx)(ew, {
          entry: dw
        }), Kw && (0, Ew.jsx)("img", {
          className: "CodexSeal",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        })]
      })
    }

    function Xw(ww) {
      let {
        count: dw
      } = ww;
      const xw = [];
      for (let sw = Math.min(dw, 25); sw > 0; sw -= 5) xw.push(Math.min(sw, 5));
      return (0, Ew.jsx)("span", {
        className: "CodexTallyMarks",
        "aria-hidden": "true",
        children: xw.map(((ww, dw) => (0, Ew.jsx)("span", {
          className: Sw()("CodexTallyGroup", {
            Gate: 5 === ww
          }),
          children: Array.from({
            length: Math.min(ww, 4)
          }, ((ww, dw) => (0, Ew.jsx)("span", {
            className: "CodexTallyMark"
          }, dw)))
        }, dw)))
      })
    }

    function Bw(ww) {
      let {
        contained: dw,
        total: xw
      } = ww;
      const {
        t: sw
      } = (0, Hw.I)();
      return (0, Ew.jsxs)("div", {
        className: "CodexProgress",
        children: [sw(`${fw}:codexProgress`, {
          contained: String(dw),
          total: String(xw)
        }), (0, Ew.jsx)("span", {
          className: "CodexProgressMeter",
          children: (0, Ew.jsx)("span", {
            style: {
              width: dw / xw * 100 + "%"
            }
          })
        })]
      })
    }

    function Lw(ww) {
      let {
        entry: dw,
        fileNumber: xw
      } = ww;
      const {
        t: sw
      } = (0, Hw.I)(), Kw = "codexContained" === dw.codexEntryState;
      return (0, Ew.jsx)("section", {
        className: "BoardDetail",
        children: (0, Ew.jsxs)("article", {
          className: Sw()("CodexDossier", Qw[dw.codexEntryState]),
          children: [(0, Ew.jsx)("span", {
            className: "CodexFileNumber",
            children: sw(`${fw}:codexFileNumber`, {
              number: String(xw).padStart(3, "0")
            })
          }), (0, Ew.jsx)(hw, {
            icon: (0, Ew.jsx)(Fw, {
              entry: dw
            }),
            name: Gw(dw),
            children: (0, Ew.jsx)(ew, {
              entry: dw
            })
          }), Kw && (0, Ew.jsxs)(Ew.Fragment, {
            children: [(0, Ew.jsx)("p", {
              className: "BoardDescription",
              children: dw.codexEntryLore
            }), (0, Ew.jsxs)("p", {
              className: "CodexTally",
              children: [sw(`${fw}:codexContainments`, {
                count: String(dw.codexEntryContainedCount)
              }), (0, Ew.jsx)(Xw, {
                count: dw.codexEntryContainedCount
              })]
            }), (0, Ew.jsx)("span", {
              className: "CodexClosedStamp",
              "aria-hidden": "true",
              children: sw(`${fw}:codexContainedBadge`)
            })]
          }), !Kw && (0, Ew.jsxs)(Ew.Fragment, {
            children: [(0, Ew.jsxs)("div", {
              className: "CodexRedaction",
              children: [zw.map((ww => (0, Ew.jsx)("span", {
                className: "CodexRedactedLine",
                style: {
                  width: ww
                }
              }, ww))), (0, Ew.jsx)("p", {
                className: "CodexRedacted",
                children: sw(`${fw}:codexRedacted`)
              })]
            }), "" !== dw.codexEntryHint && (0, Ew.jsxs)("aside", {
              className: "CodexNote",
              children: [(0, Ew.jsx)("h4", {
                children: sw(`${fw}:codexHintLabel`)
              }), (0, Ew.jsx)("p", {
                children: dw.codexEntryHint
              })]
            }), (0, Ew.jsx)("p", {
              className: "CodexClearance",
              children: sw(kw[dw.codexEntryDifficulty])
            })]
          })]
        })
      })
    }

    function gw(ww) {
      let {
        controller: dw
      } = ww;
      const xw = (0, Cw.j)(rw, dw.getSnapshot()),
        {
          t: sw
        } = (0, Hw.I)();
      if (0 === xw.entries.length) return null;
      const Kw = xw.entries.find((ww => ww.codexEntryId === xw.selectedId)),
        ow = xw.entries.filter((ww => "codexContained" === ww.codexEntryState)).length,
        vw = xw.entries.map((ww => ww.codexEntryId)).sort().indexOf(Kw.codexEntryId) + 1;
      return (0, Ew.jsxs)(pw, {
        open: xw.open,
        onDismiss: dw.dismiss,
        title: sw(`${fw}:codexTitle`),
        className: "ContainmentCodexPanel",
        headerExtra: (0, Ew.jsx)(Bw, {
          contained: ow,
          total: xw.entries.length
        }),
        children: [(0, Ew.jsx)("div", {
          className: "BoardTiles",
          children: xw.entries.map((ww => (0, Ew.jsx)(Zw, {
            entry: ww,
            selected: ww === Kw,
            onSelect: dw.select
          }, ww.codexEntryId)))
        }), (0, Ew.jsx)(Lw, {
          entry: Kw,
          fileNumber: vw
        })]
      })
    }
    var wd = xw(161),
      dd = xw(39935);
    class xd extends uw.d {
      constructor(ww, dw, xw, sw, Kw, ow) {
        super(ww, dw, xw), this.requests = sw, this.toRequest = Kw, this.predict = ow, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = ww => {
          this.selectedId = ww, this.emit()
        }, this.act = (ww, dw) => {
          if (!this.open || null === this.board || !this.requests.send(this.toRequest(ww, dw), this.rollBack)) return;
          const xw = this.predict(this.board, ww, dw);
          null !== xw && (this.board = xw.board, this.notice = xw.notice, this.emit())
        }, this.rollBack = () => {
          this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
        }, this.unsubscribeRequests = sw.subscribe((() => {
          this.emit()
        }))
      }
      qb(ww) {
        const dw = this.messageOpens(ww);
        if (dw && this.open) return this.board === this.confirmed && (this.board = ww), this.confirmed = ww, void this.emit();
        this.board = ww, this.confirmed = ww;
        const xw = this.requests.settle();
        if (dw) return this.notice = null, this.selectedId = this.openingSelection(ww), void this.show();
        const sw = this.messageNotice(ww);
        (null !== sw || xw) && (this.notice = sw), this.emit()
      }
      dispose() {
        this.unsubscribeRequests(), super.dispose()
      }
      onClosed() {
        this.notice = null
      }
    }

    function sd(ww, dw) {
      return ww.loadoutCoins >= dw.loadoutCostCoins && dw.loadoutCostParts.every((dw => function(ww, dw) {
        return Kd(ww, dw).loadoutHeldPartAmount
      }(ww, dw.loadoutPartCurrency) >= dw.loadoutPartAmount))
    }

    function Kd(ww, dw) {
      return ww.loadoutHeldParts.find((ww => ww.loadoutHeldPartCurrency === dw))
    }

    function od(ww, dw) {
      return ww.loadoutSlots.find((ww => ww.loadoutSlotKind === dw))
    }

    function vd(ww) {
      return ww.loadoutPerks.filter((ww => ww.loadoutPerkEquipped)).length >= ww.loadoutMaxPerks
    }

    function Od(ww, dw, xw) {
      for (const Kw of ww.loadoutSlots) {
        const sw = Kw.loadoutSlotOptions.find((ww => ww.loadoutOptionId === xw));
        if (sw) return "loadoutArmour" === Kw.loadoutSlotKind ? Sd(ww, Kw, sw, dw) : Wd(ww, Kw, sw, dw)
      }
      const sw = ww.loadoutPerks.find((ww => ww.loadoutPerkId === xw));
      return sw ? function(ww, dw, xw) {
        const sw = dw.loadoutPerkOwned,
          Kw = dw.loadoutPerkEquipped,
          ow = dw.loadoutPerkName,
          vw = vd(ww);
        if ("loadoutUnlock" === xw) {
          if (sw || !sd(ww, dw.loadoutPerkCost)) return null;
          const xw = {
            ...dw,
            loadoutPerkOwned: !0,
            loadoutPerkEquipped: !vw
          };
          return {
            board: Hd(bd(ww, dw.loadoutPerkCost), xw),
            notice: md(vw ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", ow)
          }
        }
        if ("loadoutUpgrade" === xw || !sw || "loadoutEquip" === xw === Kw || !Kw && vw) return null;
        return {
          board: Hd(ww, {
            ...dw,
            loadoutPerkEquipped: !Kw
          }),
          notice: md(Kw ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", ow)
        }
      }(ww, sw, dw) : null
    }

    function Wd(ww, dw, xw, sw) {
      const Kw = xw.loadoutOptionOwnedTier,
        ow = xw.loadoutOptionName;
      if ("loadoutEquip" === sw) return 0 === Kw ? null : {
        board: Cd(ww, dw, xw.loadoutOptionId, null),
        notice: md("loadoutNoticeEquipped", ow)
      };
      const vw = "loadoutUnlock" === sw;
      if (vw && 0 !== Kw || "loadoutUpgrade" === sw && (0 === Kw || Kw >= xw.loadoutOptionTiers.length) || "loadoutUnequip" === sw) return null;
      const Ow = xw.loadoutOptionTiers[Kw].loadoutTierCost;
      if (!sd(ww, Ow)) return null;
      const Ww = {
          ...xw,
          loadoutOptionOwnedTier: Kw + 1
        },
        Sw = vw ? xw.loadoutOptionId : dw.loadoutSlotEquippedId;
      return {
        board: Cd(bd(ww, Ow), dw, Sw, Ww),
        notice: vw ? md("loadoutNoticeUnlocked", ow) : md("loadoutNoticeUpgraded", ow, Kw + 1)
      }
    }

    function Sd(ww, dw, xw, sw) {
      const Kw = xw.loadoutOptionOwnedTier > 0,
        ow = xw.loadoutOptionName;
      if ("loadoutEquip" === sw && Kw) return {
        board: Cd(ww, dw, xw.loadoutOptionId, null),
        notice: md("loadoutNoticeEquipped", ow)
      };
      const vw = xw.loadoutOptionTiers[0].loadoutTierCost;
      return "loadoutUnlock" !== sw || Kw || !sd(ww, vw) ? null : {
        board: Cd(bd(ww, vw), dw, xw.loadoutOptionId, {
          ...xw,
          loadoutOptionOwnedTier: 1
        }),
        notice: md("loadoutNoticeUnlocked", ow)
      }
    }

    function Cd(ww, dw, xw, sw) {
      const Kw = {
        ...dw,
        loadoutSlotEquippedId: xw,
        loadoutSlotOptions: dw.loadoutSlotOptions.map((ww => null !== sw && ww.loadoutOptionId === sw.loadoutOptionId ? sw : ww))
      };
      return {
        ...ww,
        loadoutSlots: ww.loadoutSlots.map((ww => ww === dw ? Kw : ww))
      }
    }

    function Hd(ww, dw) {
      return {
        ...ww,
        loadoutPerks: ww.loadoutPerks.map((ww => ww.loadoutPerkId === dw.loadoutPerkId ? dw : ww))
      }
    }

    function bd(ww, dw) {
      return {
        ...ww,
        loadoutCoins: ww.loadoutCoins - dw.loadoutCostCoins,
        loadoutHeldParts: ww.loadoutHeldParts.map((ww => {
          const xw = dw.loadoutCostParts.find((dw => dw.loadoutPartCurrency === ww.loadoutHeldPartCurrency));
          return xw ? {
            ...ww,
            loadoutHeldPartAmount: ww.loadoutHeldPartAmount - xw.loadoutPartAmount
          } : ww
        }))
      }
    }

    function md(ww, dw) {
      return {
        loadoutNoticeKey: ww,
        loadoutNoticeRefused: !1,
        loadoutNoticeName: dw,
        loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
      }
    }
    const Dd = "containmentLoadoutView";
    class Yd extends xd {
      constructor(ww, dw, xw, sw) {
        super(ww, dw, xw, sw, ((ww, dw) => ({
          messageType: "containmentLoadoutAction",
          data: {
            loadoutAction: ww,
            loadoutOptionId: dw
          }
        })), Od), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = ww => {
          this.slot = ww, this.selectedId = td(this.board, ww), this.emit()
        }
      }
      messageOpens(ww) {
        return ww.loadoutMessageOpens
      }
      messageNotice(ww) {
        return ww.loadoutNotice
      }
      openingSelection(ww) {
        return td(ww, this.slot)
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

    function td(ww, dw) {
      if ("loadoutPerks" === dw) {
        var xw;
        const dw = ww.loadoutPerks;
        return (null !== (xw = dw.find((ww => ww.loadoutPerkEquipped))) && void 0 !== xw ? xw : dw[0]).loadoutPerkId
      }
      return od(ww, dw).loadoutSlotEquippedId
    }
    const cd = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
    var Md = xw(39637),
      nd = xw(1664);
    const Vd = {
        loadoutPrimary: `${fw}:loadoutSlotPrimary`,
        loadoutSecondary: `${fw}:loadoutSlotSecondary`,
        loadoutOffensive: `${fw}:loadoutSlotOffensive`,
        loadoutSelfHelp: `${fw}:loadoutSlotSelfHelp`,
        loadoutArmour: `${fw}:loadoutSlotArmour`,
        loadoutPerks: `${fw}:loadoutSlotPerks`
      },
      Id = {
        section: "right",
        QD: "bottom",
        act: "top"
      },
      Nd = (0, sw.createContext)({
        step: null,
        targetRef: () => {}
      });

    function Pd() {
      const {
        step: ww,
        targetRef: dw
      } = (0, sw.useContext)(Nd);
      return (xw, sw) => (null === ww || void 0 === ww ? void 0 : ww.kind) === xw && ww.id === sw ? dw : void 0
    }

    function yd(ww, dw) {
      const xw = dw.loadoutTargetId;
      if ("loadoutPerks" === dw.loadoutTargetSection) {
        const dw = ww.loadoutPerks.find((ww => ww.loadoutPerkId === xw));
        return {
          name: dw.loadoutPerkName,
          owned: dw.loadoutPerkOwned,
          equipped: dw.loadoutPerkEquipped
        }
      }
      const sw = od(ww, dw.loadoutTargetSection),
        Kw = sw.loadoutSlotOptions.find((ww => ww.loadoutOptionId === xw));
      return {
        name: Kw.loadoutOptionName,
        owned: Kw.loadoutOptionOwnedTier > 0,
        equipped: sw.loadoutSlotEquippedId === xw
      }
    }

    function Ed(ww, dw, xw, sw) {
      const [Kw, ow] = ww(`${fw}:${dw}`, {
        [xw]: "\x01"
      }).split("\x01");
      return (0, Ew.jsxs)(Ew.Fragment, {
        children: [Kw, (0, Ew.jsx)("span", {
          className: "LoadoutWalkthroughName",
          children: sw
        }), ow]
      })
    }

    function fd(ww) {
      let {
        view: dw,
        onDismiss: xw,
        children: Kw
      } = ww;
      const {
        t: ow
      } = (0, Hw.I)(), vw = dw.loadout, Ow = dw.open ? vw.loadoutWalkthrough.map((ww => ({
        target: ww,
        info: yd(vw, ww)
      }))).find((ww => {
        let {
          info: dw
        } = ww;
        return !dw.equipped
      })) : void 0;
      let Ww = null,
        Sw = null;
      if (void 0 !== Ow) {
        const {
          target: ww,
          info: xw
        } = Ow;
        dw.slot !== ww.loadoutTargetSection ? (Ww = {
          kind: "section",
          id: ww.loadoutTargetSection
        }, Sw = Ed(ow, "loadoutWalkthroughSection", "section", ow(Vd[ww.loadoutTargetSection]))) : dw.selectedId !== ww.loadoutTargetId ? (Ww = {
          kind: "QD",
          id: ww.loadoutTargetId
        }, Sw = Ed(ow, "loadoutWalkthroughPick", "name", xw.name)) : (Ww = {
          kind: "act",
          id: ww.loadoutTargetId
        }, Sw = Ed(ow, xw.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", xw.name))
      }
      const Cw = null === Ww ? null : function(ww) {
          return `${ww.kind}:${ww.id}`
        }(Ww),
        [bw, mw] = (0, sw.useState)(null),
        Dw = (0, sw.useCallback)((ww => {
          mw((dw => null !== ww ? {
            key: Cw,
            node: ww
          } : (null === dw || void 0 === dw ? void 0 : dw.key) === Cw ? null : dw))
        }), [Cw]),
        Yw = null !== Cw && (null === bw || void 0 === bw ? void 0 : bw.key) === Cw ? bw.node : null;
      return (0, Ew.jsxs)(Nd.Provider, {
        value: {
          step: Ww,
          targetRef: Dw
        },
        children: [Kw, null !== Ww && null !== Yw && (0, Ew.jsx)(Jd, {
          target: Yw,
          placement: Id[Ww.kind],
          onDismiss: xw,
          children: Sw
        }, Cw)]
      })
    }

    function Jd(ww) {
      let {
        target: dw,
        placement: xw,
        onDismiss: Kw,
        children: ow
      } = ww;
      const {
        t: vw
      } = (0, Hw.I)(), Ow = (0, sw.useRef)(dw);
      return Ow.current = dw, (0, nd.s)("popup", Ow, Kw), (0, Ew.jsxs)(Md.h, {
        target: dw,
        placement: xw,
        className: "LoadoutWalkthroughStep",
        spotlightMargin: 10,
        children: [(0, Ew.jsxs)("div", {
          className: "LoadoutWalkthroughHeader",
          children: [(0, Ew.jsx)("img", {
            className: "LoadoutWalkthroughPortrait",
            src: cd,
            alt: "",
            draggable: !1
          }), (0, Ew.jsx)("span", {
            className: "LoadoutWalkthroughSpeaker",
            children: vw(`${fw}:operatorName`)
          }), (0, Ew.jsx)(Dw.i, {
            onClick: Kw,
            ariaLabel: vw(`${fw}:loadoutWalkthroughClose`),
            padIgnore: !0
          })]
        }), (0, Ew.jsx)("p", {
          className: "LoadoutWalkthroughText",
          children: ow
        })]
      })
    }
    const pd = new Set(["loadoutStatReload", "loadoutStatResupply"]);

    function Td(ww) {
      let {
        cost: dw,
        loadout: xw
      } = ww;
      const {
        t: sw
      } = (0, Hw.I)();
      return dw.loadoutCostCoins <= 0 && 0 === dw.loadoutCostParts.length ? (0, Ew.jsx)("span", {
        className: "LoadoutCost",
        children: sw(`${fw}:loadoutFree`)
      }) : (0, Ew.jsxs)("span", {
        className: "LoadoutCost",
        children: [dw.loadoutCostCoins > 0 && (0, Ew.jsx)(iw, {
          itemName: Jw,
          amount: dw.loadoutCostCoins,
          held: xw.loadoutCoins
        }), dw.loadoutCostParts.map((ww => {
          const dw = Kd(xw, ww.loadoutPartCurrency);
          return (0, Ew.jsx)(iw, {
            itemName: dw.loadoutHeldPartItem,
            amount: ww.loadoutPartAmount,
            held: dw.loadoutHeldPartAmount
          }, ww.loadoutPartCurrency)
        }))]
      })
    }
    const Ud = {
      loadoutStatFireRate: `${fw}:loadoutUnitPerMinute`,
      loadoutStatReload: `${fw}:loadoutUnitSeconds`,
      loadoutStatResupply: `${fw}:loadoutUnitSeconds`
    };

    function Ad(ww) {
      return "loadoutStatPotency" === ww.loadoutStatKind ? (0, wd.D)(ww.loadoutStatValue) : String(ww.loadoutStatValue)
    }

    function jd(ww) {
      var dw;
      let {
        option: xw
      } = ww;
      const {
        t: sw
      } = (0, Hw.I)(), Kw = xw.loadoutOptionTiers, ow = null === (dw = Kw[0]) || void 0 === dw ? void 0 : dw.loadoutTierStats.map((ww => ww.loadoutStatKind));
      if (!ow || 0 === ow.length) return null;
      const vw = xw.loadoutOptionOwnedTier,
        Ow = (ww, dw) => {
          var xw;
          return null === (xw = Kw[ww]) || void 0 === xw ? void 0 : xw.loadoutTierStats.find((ww => ww.loadoutStatKind === dw))
        };
      return (0, Ew.jsxs)("table", {
        className: "LoadoutTierTable",
        children: [(0, Ew.jsx)("thead", {
          children: (0, Ew.jsxs)("tr", {
            children: [(0, Ew.jsx)("th", {}), Kw.map(((ww, dw) => (0, Ew.jsx)("th", {
              className: Sw()({
                Current: dw + 1 === vw,
                Next: dw === vw
              }),
              children: sw(`${fw}:loadoutTier`, {
                tier: (0, wd.D)(dw + 1)
              })
            }, dw)))]
          })
        }), (0, Ew.jsx)("tbody", {
          children: ow.map((ww => {
            const dw = Ud[ww];
            return (0, Ew.jsxs)("tr", {
              children: [(0, Ew.jsxs)("th", {
                scope: "row",
                children: [sw(`${fw}:${ww}`), dw && (0, Ew.jsx)("span", {
                  className: "LoadoutStatUnit",
                  children: sw(dw)
                })]
              }), Kw.map(((dw, xw) => {
                const sw = Ow(xw, ww),
                  Kw = xw > 0 ? Ow(xw - 1, ww) : void 0,
                  ow = sw && Kw ? sw.loadoutStatValue - Kw.loadoutStatValue : 0,
                  Ww = pd.has(ww) ? ow < 0 : ow > 0,
                  Cw = xw === vw;
                return (0, Ew.jsxs)("td", {
                  className: Sw()({
                    Current: xw + 1 === vw,
                    Next: Cw,
                    Gain: Ww,
                    Owned: xw < vw
                  }),
                  children: [Cw && Ww && (0, Ew.jsx)("span", {
                    className: "LoadoutGainArrow",
                    "aria-hidden": "true",
                    children: ow < 0 ? "\u25bc" : "\u25b2"
                  }), sw ? Ad(sw) : "-"]
                }, xw)
              }))]
            }, ww)
          }))
        })]
      })
    }

    function hd(ww) {
      let {
        view: dw,
        controller: xw,
        slot: sw,
        option: Kw
      } = ww;
      const {
        t: ow
      } = (0, Hw.I)(), vw = dw.loadout, Ow = Kw.loadoutOptionOwnedTier, Ww = Kw.loadoutOptionTiers.length, Sw = sw.loadoutSlotEquippedId === Kw.loadoutOptionId, Cw = Ow < Ww ? Kw.loadoutOptionTiers[Ow].loadoutTierCost : null, bw = null !== Cw && sd(vw, Cw), mw = Kw.loadoutOptionId, Yw = Pd();
      return (0, Ew.jsxs)(Ew.Fragment, {
        children: [(0, Ew.jsx)(ud, {
          icon: Kw.loadoutOptionIcon,
          name: Kw.loadoutOptionName,
          status: 0 === Ow ? ow(`${fw}:loadoutLocked`) : Ww > 1 ? ow(`${fw}:loadoutTier`, {
            tier: (0, wd.D)(Ow)
          }) : null,
          locked: 0 === Ow,
          equipped: Sw
        }), (0, Ew.jsx)("p", {
          className: "BoardDescription",
          children: Kw.loadoutOptionDescription
        }), (0, Ew.jsx)(jd, {
          option: Kw
        }), (0, Ew.jsxs)("div", {
          ref: Yw("act", mw),
          className: "BoardActions",
          children: [null !== Cw && (0, Ew.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, Ew.jsx)(Td, {
              cost: Cw,
              loadout: vw
            }), (0, Ew.jsx)(Dw.m, {
              disabled: !bw || dw.pending,
              onClick: () => {
                xw.act(0 === Ow ? "loadoutUnlock" : "loadoutUpgrade", mw)
              },
              children: 0 === Ow ? ow(`${fw}:loadoutUnlock`) : ow(`${fw}:loadoutUpgrade`, {
                tier: (0, wd.D)(Ow + 1)
              })
            })]
          }), null === Cw && Ww > 1 && (0, Ew.jsx)("span", {
            className: "BoardHint",
            children: ow(`${fw}:loadoutMaxed`)
          }), Ow > 0 && !Sw && (0, Ew.jsx)(Dw.f, {
            disabled: dw.pending,
            onClick: () => {
              xw.act("loadoutEquip", mw)
            },
            children: ow(`${fw}:loadoutEquip`)
          })]
        })]
      })
    }

    function qd(ww) {
      let {
        view: dw,
        controller: xw,
        perk: sw
      } = ww;
      const {
        t: Kw
      } = (0, Hw.I)(), ow = dw.loadout, vw = vd(ow), Ow = sw.loadoutPerkId, Ww = Pd();
      return (0, Ew.jsxs)(Ew.Fragment, {
        children: [(0, Ew.jsx)(ud, {
          icon: sw.loadoutPerkIcon,
          name: sw.loadoutPerkName,
          status: sw.loadoutPerkOwned ? null : Kw(`${fw}:loadoutLocked`),
          locked: !sw.loadoutPerkOwned,
          equipped: sw.loadoutPerkEquipped
        }), (0, Ew.jsx)("p", {
          className: "BoardDescription",
          children: sw.loadoutPerkDescription
        }), (0, Ew.jsxs)("div", {
          ref: Ww("act", Ow),
          className: "BoardActions",
          children: [!sw.loadoutPerkOwned && (0, Ew.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, Ew.jsx)(Td, {
              cost: sw.loadoutPerkCost,
              loadout: ow
            }), (0, Ew.jsx)(Dw.m, {
              disabled: !sd(ow, sw.loadoutPerkCost) || dw.pending,
              onClick: () => {
                xw.act("loadoutUnlock", Ow)
              },
              children: Kw(`${fw}:loadoutUnlock`)
            })]
          }), sw.loadoutPerkOwned && !sw.loadoutPerkEquipped && (0, Ew.jsx)(Dw.f, {
            disabled: vw || dw.pending,
            onClick: () => {
              xw.act("loadoutEquip", Ow)
            },
            children: Kw(`${fw}:loadoutEquip`)
          }), sw.loadoutPerkOwned && !sw.loadoutPerkEquipped && vw && (0, Ew.jsx)("span", {
            className: "BoardHint",
            children: Kw(`${fw}:loadoutSocketsFullHint`)
          }), sw.loadoutPerkEquipped && (0, Ew.jsx)(Dw.Y, {
            disabled: dw.pending,
            onClick: () => {
              xw.act("loadoutUnequip", Ow)
            },
            children: Kw(`${fw}:loadoutUnequip`)
          })]
        })]
      })
    }

    function ud(ww) {
      let {
        icon: dw,
        name: xw,
        status: sw,
        locked: Kw,
        equipped: ow
      } = ww;
      const {
        t: vw
      } = (0, Hw.I)();
      return (0, Ew.jsxs)(hw, {
        icon: (0, Ew.jsx)(Tw, {
          itemName: dw
        }),
        name: xw,
        children: [null !== sw && (0, Ew.jsx)("span", {
          className: Sw()("LoadoutStatusText", {
            Locked: Kw
          }),
          children: sw
        }), ow && (0, Ew.jsx)("span", {
          className: "BoardBadge",
          children: vw(`${fw}:loadoutEquippedBadge`)
        })]
      })
    }

    function rd(ww) {
      let {
        view: dw,
        controller: xw
      } = ww;
      const sw = dw.loadout;
      if ("loadoutPerks" === dw.slot) {
        const ww = sw.loadoutPerks.find((ww => ww.loadoutPerkId === dw.selectedId));
        return (0, Ew.jsx)("section", {
          className: "BoardDetail",
          children: ww && (0, Ew.jsx)(qd, {
            view: dw,
            controller: xw,
            perk: ww
          })
        })
      }
      const Kw = od(sw, dw.slot),
        ow = Kw.loadoutSlotOptions.find((ww => ww.loadoutOptionId === dw.selectedId));
      return (0, Ew.jsx)("section", {
        className: "BoardDetail",
        children: ow && (0, Ew.jsx)(hd, {
          view: dw,
          controller: xw,
          slot: Kw,
          option: ow
        })
      })
    }

    function ld(ww) {
      let {
        view: dw,
        controller: xw
      } = ww;
      const {
        t: sw
      } = (0, Hw.I)(), Kw = dw.loadout, ow = Pd();
      return (0, Ew.jsxs)("nav", {
        className: "LoadoutKit",
        "aria-label": sw(`${fw}:loadoutKit`),
        children: [Kw.loadoutSlots.map((ww => {
          const Kw = ww.loadoutSlotOptions.find((dw => dw.loadoutOptionId === ww.loadoutSlotEquippedId));
          return (0, Ew.jsxs)("button", {
            ref: ow("section", ww.loadoutSlotKind),
            type: "button",
            className: Sw()("LoadoutKitSlot", {
              Selected: dw.slot === ww.loadoutSlotKind
            }),
            onClick: () => {
              xw.selectSlot(ww.loadoutSlotKind)
            },
            children: [(0, Ew.jsx)("span", {
              className: "LoadoutKitIcon",
              children: Kw && (0, Ew.jsx)(Tw, {
                itemName: Kw.loadoutOptionIcon
              })
            }), (0, Ew.jsxs)("span", {
              className: "LoadoutKitText",
              children: [(0, Ew.jsxs)("span", {
                className: "LoadoutKitTop",
                children: [(0, Ew.jsx)("span", {
                  className: "LoadoutKitLabel",
                  children: sw(Vd[ww.loadoutSlotKind])
                }), Kw && (0, Ew.jsx)(dd.b, {
                  owned: Kw.loadoutOptionOwnedTier,
                  total: Kw.loadoutOptionTiers.length
                })]
              }), (0, Ew.jsx)("span", {
                className: "LoadoutKitName",
                children: null === Kw || void 0 === Kw ? void 0 : Kw.loadoutOptionName
              })]
            })]
          }, ww.loadoutSlotKind)
        })), (0, Ew.jsx)(kd, {
          view: dw,
          controller: xw
        })]
      })
    }

    function kd(ww) {
      let {
        view: dw,
        controller: xw
      } = ww;
      const {
        t: sw
      } = (0, Hw.I)(), Kw = dw.loadout, ow = Kw.loadoutPerks.filter((ww => ww.loadoutPerkEquipped)), vw = Pd();
      return (0, Ew.jsxs)("button", {
        ref: vw("section", "loadoutPerks"),
        type: "button",
        className: Sw()("LoadoutKitSlot", "LoadoutPerks", {
          Selected: "loadoutPerks" === dw.slot
        }),
        onClick: () => {
          xw.selectSlot("loadoutPerks")
        },
        children: [(0, Ew.jsxs)("span", {
          className: "LoadoutKitTop",
          children: [(0, Ew.jsx)("span", {
            className: "LoadoutKitLabel",
            children: sw(Vd.loadoutPerks)
          }), (0, Ew.jsx)("span", {
            className: "LoadoutPerkCount",
            children: sw(`${fw}:loadoutPerkCount`, {
              equipped: String(ow.length),
              max: String(Kw.loadoutMaxPerks)
            })
          })]
        }), (0, Ew.jsx)("span", {
          className: "LoadoutSockets",
          children: Array.from({
            length: Kw.loadoutMaxPerks
          }, ((ww, dw) => {
            const xw = ow[dw];
            return (0, Ew.jsxs)("span", {
              className: Sw()("LoadoutSocket", {
                Filled: xw,
                Empty: !xw
              }),
              children: [(0, Ew.jsx)("span", {
                className: "LoadoutSocketWell",
                children: xw && (0, Ew.jsx)(Tw, {
                  itemName: xw.loadoutPerkIcon
                })
              }), (0, Ew.jsx)("span", {
                className: "LoadoutSocketName",
                children: xw ? xw.loadoutPerkName : sw(`${fw}:loadoutPerkSocketEmpty`)
              })]
            }, dw)
          }))
        })]
      })
    }

    function Qd(ww) {
      let {
        icon: dw,
        name: xw,
        selected: sw,
        equipped: Kw,
        locked: ow,
        ownedTier: vw,
        tiers: Ow,
        buttonRef: Ww,
        onSelect: Sw
      } = ww;
      const {
        t: Cw
      } = (0, Hw.I)();
      return (0, Ew.jsxs)(jw, {
        icon: (0, Ew.jsx)(Tw, {
          itemName: dw
        }),
        name: xw,
        selected: sw,
        locked: ow,
        buttonRef: Ww,
        onSelect: Sw,
        children: [Kw && (0, Ew.jsx)("span", {
          className: "BoardBadge",
          children: Cw(`${fw}:loadoutEquippedBadge`)
        }), ow && (0, Ew.jsx)("span", {
          className: "BoardBadge Muted",
          children: Cw(`${fw}:loadoutLocked`)
        }), !ow && (0, Ew.jsx)(dd.b, {
          owned: vw,
          total: Ow
        })]
      })
    }

    function Rd(ww) {
      let {
        view: dw,
        controller: xw
      } = ww;
      const sw = dw.loadout,
        Kw = Pd();
      if ("loadoutPerks" === dw.slot) return (0, Ew.jsx)("div", {
        className: "BoardTiles",
        children: sw.loadoutPerks.map((ww => (0, Ew.jsx)(Qd, {
          icon: ww.loadoutPerkIcon,
          name: ww.loadoutPerkName,
          selected: dw.selectedId === ww.loadoutPerkId,
          equipped: ww.loadoutPerkEquipped,
          locked: !ww.loadoutPerkOwned,
          ownedTier: 0,
          tiers: 0,
          buttonRef: Kw("QD", ww.loadoutPerkId),
          onSelect: () => {
            xw.select(ww.loadoutPerkId)
          }
        }, ww.loadoutPerkId)))
      });
      const ow = od(sw, dw.slot);
      return (0, Ew.jsx)("div", {
        className: "BoardTiles",
        children: ow.loadoutSlotOptions.map((ww => (0, Ew.jsx)(Qd, {
          icon: ww.loadoutOptionIcon,
          name: ww.loadoutOptionName,
          selected: dw.selectedId === ww.loadoutOptionId,
          equipped: ow.loadoutSlotEquippedId === ww.loadoutOptionId,
          locked: 0 === ww.loadoutOptionOwnedTier,
          ownedTier: ww.loadoutOptionOwnedTier,
          tiers: ww.loadoutOptionTiers.length,
          buttonRef: Kw("QD", ww.loadoutOptionId),
          onSelect: () => {
            xw.select(ww.loadoutOptionId)
          }
        }, ww.loadoutOptionId)))
      })
    }

    function zd(ww) {
      let {
        loadout: dw
      } = ww;
      return (0, Ew.jsx)(qw, {
        coins: dw.loadoutCoins,
        children: dw.loadoutHeldParts.filter((ww => ww.loadoutHeldPartAmount > 0)).map((ww => (0, Ew.jsx)(iw, {
          itemName: ww.loadoutHeldPartItem,
          amount: ww.loadoutHeldPartAmount
        }, ww.loadoutHeldPartCurrency)))
      })
    }

    function ed(ww) {
      let {
        controller: dw
      } = ww;
      const xw = (0, Cw.j)(Dd, dw.getSnapshot()),
        {
          t: sw
        } = (0, Hw.I)();
      if (null === xw.loadout) return null;
      const Kw = xw.notice;
      return (0, Ew.jsx)(fd, {
        view: xw,
        onDismiss: dw.dismiss,
        children: (0, Ew.jsxs)(pw, {
          open: xw.open,
          onDismiss: dw.dismiss,
          title: sw(`${fw}:loadoutTitle`),
          className: "ContainmentLoadoutPanel",
          headerExtra: (0, Ew.jsx)(zd, {
            loadout: xw.loadout
          }),
          statusRefused: null === Kw || void 0 === Kw ? void 0 : Kw.loadoutNoticeRefused,
          status: (0, Ew.jsxs)(Ew.Fragment, {
            children: [(0, Ew.jsx)("span", {
              className: "LoadoutRadioBadge",
              children: sw(`${fw}:loadoutRadioBadge`)
            }), null !== Kw && sw(`${fw}:${Kw.loadoutNoticeKey}`, {
              name: Kw.loadoutNoticeName,
              tier: (0, wd.D)(Kw.loadoutNoticeTier),
              max: String(xw.loadout.loadoutMaxPerks)
            })]
          }),
          children: [(0, Ew.jsx)(ld, {
            view: xw,
            controller: dw
          }), (0, Ew.jsx)(Rd, {
            view: xw,
            controller: dw
          }), (0, Ew.jsx)(rd, {
            view: xw,
            controller: dw
          })]
        })
      })
    }

    function Gd(ww, dw, xw) {
      const sw = ww.locatorEntries.find((ww => ww.locatorEntryId === xw));
      if (!sw) return null;
      const Kw = sw.locatorEntryName;
      if ("locatorDisarm" === dw) return sw.locatorEntryArmed ? {
        board: Fd(ww, null),
        notice: Zd("locatorNoticeDisarmed", Kw)
      } : null;
      if ("locatorArm" === dw) return sw.locatorEntryOwned && !sw.locatorEntryArmed ? {
        board: Fd(ww, xw),
        notice: Zd("locatorNoticeArmed", Kw)
      } : null;
      if (sw.locatorEntryOwned || ww.locatorCoins < sw.locatorEntryPrice) return null;
      const ow = Fd({
        ...ww,
        locatorCoins: ww.locatorCoins - sw.locatorEntryPrice
      }, xw);
      return {
        board: {
          ...ow,
          locatorEntries: ow.locatorEntries.map((ww => ww.locatorEntryId === xw ? {
            ...ww,
            locatorEntryOwned: !0
          } : ww))
        },
        notice: Zd("locatorNoticeBought", Kw)
      }
    }

    function Fd(ww, dw) {
      return {
        ...ww,
        locatorEntries: ww.locatorEntries.map((ww => {
          const xw = ww.locatorEntryId === dw;
          return ww.locatorEntryArmed === xw ? ww : {
            ...ww,
            locatorEntryArmed: xw
          }
        }))
      }
    }

    function Zd(ww, dw) {
      return {
        locatorNoticeKey: ww,
        locatorNoticeRefused: !1,
        locatorNoticeName: dw
      }
    }
    const Xd = "containmentLocatorView";
    class Bd extends xd {
      constructor(ww, dw, xw, sw) {
        super(ww, dw, xw, sw, ((ww, dw) => ({
          messageType: "containmentLocatorAction",
          data: {
            locatorAction: ww,
            locatorAnomalyId: dw
          }
        })), Gd), this.snapshot = this.buildSnapshot()
      }
      messageOpens(ww) {
        return ww.locatorMessageOpens
      }
      messageNotice(ww) {
        return ww.locatorNotice
      }
      openingSelection(ww) {
        var dw;
        const xw = ww.locatorEntries;
        return (null !== (dw = xw.find((ww => ww.locatorEntryArmed))) && void 0 !== dw ? dw : xw[0]).locatorEntryId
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
    const Ld = {
        locatorContained: `${fw}:locatorFlavourContained`,
        locatorEncountered: `${fw}:locatorFlavourEncountered`,
        locatorUnseen: `${fw}:locatorFlavourUnseen`
      },
      gd = {
        codexAnyDifficulty: null,
        codexNormalOnly: `${fw}:locatorAttunedNormal`,
        codexHardOnly: `${fw}:locatorAttunedHard`
      };

    function wx() {
      return (0, Ew.jsx)(Ew.Fragment, {
        children: Array.from({
          length: 5
        }, ((ww, dw) => (0, Ew.jsx)("span", {
          className: "LocatorFly",
          children: (0, Ew.jsx)("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
            alt: "",
            draggable: !1
          })
        }, dw)))
      })
    }

    function dx(ww) {
      let {
        entry: dw
      } = ww;
      const {
        t: xw
      } = (0, Hw.I)();
      return dw.locatorEntryArmed ? (0, Ew.jsx)("span", {
        className: "BoardBadge Armed",
        children: xw(`${fw}:locatorArmedBadge`)
      }) : dw.locatorEntryOwned ? (0, Ew.jsx)("span", {
        className: "BoardBadge",
        children: xw(`${fw}:locatorOwnedBadge`)
      }) : null
    }

    function xx(ww) {
      let {
        entry: dw,
        coins: xw,
        inTile: sw = !1
      } = ww;
      return (0, Ew.jsx)(iw, {
        itemName: Jw,
        amount: dw.locatorEntryPrice,
        held: xw,
        inTile: sw
      })
    }

    function sx(ww) {
      let {
        view: dw,
        controller: xw,
        entry: sw
      } = ww;
      const {
        t: Kw
      } = (0, Hw.I)(), ow = sw.locatorEntryId, vw = dw.locators.locatorEntries.find((ww => ww.locatorEntryArmed && ww !== sw));
      return (0, Ew.jsxs)("div", {
        className: "BoardActions",
        children: [sw.locatorEntryArmed && (0, Ew.jsx)(Dw.Y, {
          disabled: dw.pending,
          onClick: () => {
            xw.act("locatorDisarm", ow)
          },
          children: Kw(`${fw}:locatorDisarm`)
        }), sw.locatorEntryOwned && !sw.locatorEntryArmed && (0, Ew.jsx)(Dw.f, {
          disabled: dw.pending,
          onClick: () => {
            xw.act("locatorArm", ow)
          },
          children: Kw(`${fw}:locatorArm`)
        }), !sw.locatorEntryOwned && (0, Ew.jsxs)("div", {
          className: "LocatorBuy",
          children: [(0, Ew.jsx)(xx, {
            entry: sw,
            coins: dw.locators.locatorCoins
          }), (0, Ew.jsx)(Dw.m, {
            disabled: dw.locators.locatorCoins < sw.locatorEntryPrice || dw.pending,
            onClick: () => {
              xw.act("locatorBuy", ow)
            },
            children: Kw(`${fw}:locatorBuy`)
          })]
        }), vw && !sw.locatorEntryArmed && (0, Ew.jsx)("span", {
          className: "BoardHint",
          children: Kw(`${fw}:locatorReplacesHint`, {
            name: vw.locatorEntryName
          })
        })]
      })
    }

    function Kx(ww) {
      let {
        entry: dw
      } = ww;
      return "locatorUnseen" === dw.locatorEntryStanding ? (0, Ew.jsx)(Tw, {
        itemName: "Compass"
      }) : (0, Ew.jsx)(Uw, {
        anomalyId: dw.locatorEntryId,
        caught: "locatorContained" === dw.locatorEntryStanding
      })
    }

    function ox(ww) {
      let {
        view: dw,
        controller: xw,
        entry: sw
      } = ww;
      const {
        t: Kw
      } = (0, Hw.I)(), ow = gd[sw.locatorEntryDifficulty];
      return (0, Ew.jsxs)("section", {
        className: "BoardDetail",
        children: [(0, Ew.jsxs)("div", {
          className: Sw()("LocatorLabel", {
            Armed: sw.locatorEntryArmed
          }),
          children: [(0, Ew.jsx)(hw, {
            icon: (0, Ew.jsx)(Kx, {
              entry: sw
            }),
            name: Kw(`${fw}:locatorName`, {
              name: sw.locatorEntryName
            }),
            children: (0, Ew.jsx)(dx, {
              entry: sw
            })
          }), (0, Ew.jsx)("p", {
            className: "BoardDescription",
            children: Kw(sw.locatorEntryArmed ? `${fw}:locatorFlavourArmed` : Ld[sw.locatorEntryStanding])
          }), null !== ow && (0, Ew.jsx)("p", {
            className: "LocatorAttuned",
            children: Kw(ow)
          }), (0, Ew.jsx)("p", {
            className: "BoardDescription LocatorUsage",
            children: Kw(`${fw}:locatorUsage`)
          })]
        }), (0, Ew.jsx)(sx, {
          view: dw,
          controller: xw,
          entry: sw
        })]
      })
    }

    function vx(ww) {
      let {
        controller: dw
      } = ww;
      const xw = (0, Cw.j)(Xd, dw.getSnapshot()),
        {
          t: sw
        } = (0, Hw.I)(),
        Kw = xw.locators;
      if (null === Kw) return null;
      const ow = Kw.locatorEntries.find((ww => ww.locatorEntryId === xw.selectedId)),
        vw = xw.notice;
      return (0, Ew.jsxs)(pw, {
        open: xw.open,
        onDismiss: dw.dismiss,
        title: sw(`${fw}:locatorTitle`),
        className: "ContainmentLocatorPanel",
        decor: (0, Ew.jsx)(wx, {}),
        headerExtra: (0, Ew.jsx)(qw, {
          coins: Kw.locatorCoins
        }),
        statusRefused: null === vw || void 0 === vw ? void 0 : vw.locatorNoticeRefused,
        status: (0, Ew.jsxs)(Ew.Fragment, {
          children: [(0, Ew.jsx)("span", {
            className: "LocatorKeeperBadge",
            children: sw(`${fw}:locatorKeeperName`)
          }), null !== vw && sw(`${fw}:${vw.locatorNoticeKey}`, {
            name: vw.locatorNoticeName
          })]
        }),
        children: [(0, Ew.jsx)("div", {
          className: "BoardTiles",
          children: Kw.locatorEntries.map((ww => (0, Ew.jsxs)(jw, {
            icon: (0, Ew.jsx)(Kx, {
              entry: ww
            }),
            name: ww.locatorEntryName,
            selected: ww === ow,
            locked: !1,
            className: Sw()("LocatorTag", {
              Armed: ww.locatorEntryArmed
            }),
            onSelect: () => {
              dw.select(ww.locatorEntryId)
            },
            children: [(0, Ew.jsx)(dx, {
              entry: ww
            }), !ww.locatorEntryOwned && (0, Ew.jsx)(xx, {
              entry: ww,
              coins: Kw.locatorCoins,
              inTile: !0
            })]
          }, ww.locatorEntryId)))
        }), (0, Ew.jsx)(ox, {
          view: xw,
          controller: dw,
          entry: ow
        })]
      })
    }

    function Ox(ww) {
      let {
        loadout: dw,
        codex: xw,
        locator: sw
      } = ww;
      return (0, Ew.jsxs)(Ew.Fragment, {
        children: [(0, Ew.jsx)(ed, {
          controller: dw
        }), (0, Ew.jsx)(gw, {
          controller: xw
        }), (0, Ew.jsx)(vx, {
          controller: sw
        })]
      })
    }
    var Wx = xw(45842);
    class Sx {
      constructor(ww) {
        this.sendMessageToServer = ww, this.replyTimer = null, this.listeners = new Set
      }
      isPending() {
        return null !== this.replyTimer
      }
      send(ww, dw) {
        return !this.isPending() && (this.replyTimer = setTimeout((() => {
          this.replyTimer = null, dw(), this.notify()
        }), Wx.b), this.sendMessageToServer(ww), this.notify(), !0)
      }
      settle() {
        return null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null, !0)
      }
      subscribe(ww) {
        return this.listeners.add(ww), () => {
          this.listeners.delete(ww)
        }
      }
      dispose() {
        this.settle(), this.listeners.clear()
      }
      notify() {
        for (const ww of this.listeners) ww()
      }
    }
    var Cx = xw(65996);
    const Hx = new Map([
      ["npc_general", cd],
      ["npc_tentacle_guy", Cx]
    ]);

    function bx(ww) {
      const dw = Hx.get(ww);
      if (void 0 === dw) return null;
      const xw = document.createElement("img");
      return xw.src = dw, xw.alt = "", xw.draggable = !1, xw.style.imageRendering = "pixelated", xw
    }
    const mx = function() {
      let ww, dw = !1,
        xw = null,
        Ww = null;
      const Sw = [],
        Cw = ww => {
          for (const dw of Sw) dw !== ww && dw.close();
          (0, Ow.B)()
        },
        Hw = ww => {
          ww && (0, Ow.n)()
        },
        bw = new Sx((dw => {
          ww.sendMessageToServer(dw.messageType, dw.data)
        })),
        mw = new Yd((ww => {
          vw.m.Mb(Dd, ww, !0)
        }), Cw, Hw, bw),
        Dw = new lw((ww => {
          vw.m.Mb(rw, ww, !0)
        }), Cw, Hw),
        Yw = new Bd((ww => {
          vw.m.Mb(Xd, ww, !0)
        }), Cw, Hw, bw);
      Sw.push(mw, Dw, Yw);
      return {
        onCreate: dw => {
          ww = dw, xw = (0, Ow.O)(null, {
            content: (0, sw.createElement)(Ox, {
              loadout: mw,
              codex: Dw,
              locator: Yw
            }),
            onClose: () => {
              for (const ww of Sw) ww.close()
            }
          }), Ww = (0, ow.e)(bx)
        },
        onReceivedMessageFromServer: (ww, dw) => {
          "containmentLoadout" === ww ? mw.qb(dw) : "containmentLoadoutClose" === ww ? mw.isOpen() && (mw.close(), (0, Ow.m)()) : "containmentCodex" === ww ? Dw.qb(dw) : "containmentLocator" === ww && Yw.qb(dw)
        },
        rb: () => {
          dw || Kw.c.get("loadingOverlayVisible") || (dw = !0, ww.sendMessageToServer("containmentEntered", null))
        },
        onClose: () => {
          var ww, dw;
          null === (ww = xw) || void 0 === ww || ww(), xw = null, null === (dw = Ww) || void 0 === dw || dw(), Ww = null;
          for (const xw of Sw) xw.dispose();
          bw.dispose()
        }
      }
    }
  },
  39644: (ww, dw, xw) => {
    xw.d(dw, {
      B: () => jw,
      F: () => rw,
      e: () => Ww,
      g: () => Tw,
      h: () => Ow,
      k: () => Aw,
      n: () => Jw,
      p: () => Pw,
      q: () => aw,
      t: () => iw,
      u: () => fw,
      v: () => hw,
      y: () => qw,
      z: () => uw
    });
    var sw = xw(30);
    const Kw = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      ow = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      vw = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      Ow = ow.filter((ww => "docsButton" !== ww)),
      Ww = vw.filter((ww => "aiHelperButton" !== ww)),
      Sw = "codeEditorTutorials",
      Cw = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      Hw = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let bw = null,
      mw = null;
    const Dw = new Set,
      Yw = new Set;
    let tw = null;
    const Mw = new Set,
      nw = new Set;

    function Vw() {
      nw.forEach((ww => {
        ww()
      }))
    }

    function Iw() {
      if (!bw) {
        const ww = sw.k.getItem(Sw);
        bw = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof ww && null !== ww ? ww : {}
        }
      }
      return bw
    }

    function Nw(ww) {
      const dw = Iw();
      dw[ww] || (bw = {
        ...dw,
        [ww]: !0
      }, sw.k.setItem(Sw, bw))
    }

    function Pw(ww) {
      return "docsOverview" === ww ? ow : "aiHelperOverview" === ww ? vw : mw ? Kw[mw] : []
    }

    function yw(ww) {
      return ("worldCodeButton" !== ww || !Iw().worldCodeIntroShown) && !Mw.has(ww)
    }

    function Ew(ww) {
      var dw;
      return (null === (dw = tw) || void 0 === dw ? void 0 : dw.name) === ww ? tw.stepsDone : Dw
    }

    function fw(ww, dw) {
      if (! function(ww) {
          return tw ? tw.name === ww : "welcome" === ww
        }(ww) || !yw(dw) || Ew(ww).has(dw)) return !1;
      if (tw) return !0;
      const xw = Cw[dw];
      return xw ? !Iw()[xw] || Yw.has(dw) : !Iw()[Hw[ww]]
    }

    function Jw(ww) {
      var dw;
      return null !== (dw = Pw(ww).find((dw => fw(ww, dw)))) && void 0 !== dw ? dw : null
    }

    function pw(ww) {
      var dw;
      Nw(Hw[ww]), (null === (dw = tw) || void 0 === dw ? void 0 : dw.name) === ww && (tw = null)
    }

    function Tw(ww) {
      const dw = (tw ? [tw.name] : ["welcome", "docsOverview"]).find((dw => Jw(dw) === ww));
      if (!dw) return;
      Ew(dw).add(ww);
      const xw = Cw[ww];
      xw && (Nw(xw), tw || Yw.add(ww)), null === Jw(dw) && pw(dw), Vw()
    }

    function Uw(ww, dw) {
      const xw = Pw(ww),
        sw = Ew(ww);
      for (let Kw = xw.indexOf(dw) - 1; Kw >= 0; Kw--)
        if (sw.has(xw[Kw]) && yw(xw[Kw])) return xw[Kw];
      return null
    }

    function iw(ww, dw) {
      return null !== Uw(ww, dw)
    }

    function aw(ww, dw) {
      const xw = Uw(ww, dw);
      xw && (Ew(ww).delete(xw), Vw())
    }

    function Aw(ww) {
      pw(ww), "welcome" === ww && Pw("welcome").forEach((ww => {
        const dw = Cw[ww];
        dw && Nw(dw)
      })), Vw()
    }

    function jw(ww) {
      tw = {
        name: ww,
        stepsDone: new Set
      }, Vw()
    }

    function hw() {
      (tw || 0 !== Dw.size || 0 !== Yw.size) && (tw = null, Dw.clear(), Yw.clear(), Vw())
    }

    function qw(ww, dw) {
      const xw = dw ? ww : mw === ww ? null : mw;
      xw !== mw && (mw = xw, Vw())
    }

    function uw(ww, dw) {
      Mw.has(ww) === dw && (dw ? Mw.delete(ww) : Mw.add(ww), Vw())
    }

    function rw(ww) {
      return nw.add(ww), () => {
        nw.delete(ww)
      }
    }
  },
  65867: (ww, dw, xw) => {
    var sw = {
      "./breach-zero-uncaught.webp": 65870,
      "./breach-zero.webp": 65879,
      "./brood-father-uncaught.webp": 65886,
      "./brood-father.webp": 65892,
      "./carousel-uncaught.webp": 65897,
      "./carousel.webp": 65904,
      "./deadlock-uncaught.webp": 65908,
      "./deadlock.webp": 65911,
      "./doom-warlord-uncaught.webp": 65914,
      "./doom-warlord.webp": 65922,
      "./frost-revenant-uncaught.webp": 65924,
      "./frost-revenant.webp": 65927,
      "./hollow-choir-uncaught.webp": 65935,
      "./hollow-choir.webp": 65939,
      "./magma-warden-uncaught.webp": 65942,
      "./magma-warden.webp": 65949,
      "./patient-zero-uncaught.webp": 65953,
      "./patient-zero.webp": 65956,
      "./siege-engine-uncaught.webp": 65964,
      "./siege-engine.webp": 65971,
      "./warp-stalker-uncaught.webp": 65976,
      "./warp-stalker.webp": 65985
    };

    function Kw(ww) {
      var dw = ow(ww);
      return xw(dw)
    }

    function ow(ww) {
      if (!xw.o(sw, ww)) {
        var dw = new Error("Cannot find module '" + ww + "'");
        throw dw.code = "MODULE_NOT_FOUND", dw
      }
      return sw[ww]
    }
    Kw.keys = function() {
      return Object.keys(sw)
    }, Kw.resolve = ow, ww.exports = Kw, Kw.id = 65867
  },
  65870: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
  },
  65879: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
  },
  65886: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
  },
  65892: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/brood-father.e48391955a574c1155fa.webp"
  },
  65897: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
  },
  65904: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
  },
  65908: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
  },
  65911: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
  },
  65914: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
  },
  65922: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
  },
  65924: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
  },
  65927: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
  },
  65935: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
  },
  65939: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/hollow-choir.05f9c51994aecece852a.webp"
  },
  65942: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/magma-warden-uncaught.5308736fbb8a503cdfc7.webp"
  },
  65949: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/magma-warden.cc4302a49a39ae962a31.webp"
  },
  65953: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/patient-zero-uncaught.1f9ec012a14c4dbdcc8f.webp"
  },
  65956: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/patient-zero.cc76984bb20e9f9ace76.webp"
  },
  65964: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/siege-engine-uncaught.88e0ad7fec37ba2b4a2e.webp"
  },
  65971: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/siege-engine.b2e2382e415f4ae470ac.webp"
  },
  65976: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/warp-stalker-uncaught.c3b1b82ecb18446b71b0.webp"
  },
  65985: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/warp-stalker.851972c629601b668aa7.webp"
  },
  65996: ww => {
    ww.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);