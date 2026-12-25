export const id = 17;
export const ids = [17];
export const modules = {
  39394: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => gt
    });
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(1338);

    function gt(tt) {
      let {
        owned: rt,
        total: Bt
      } = tt;
      return Bt <= 1 ? null : (0, Nt.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: Bt
        }, ((tt, Bt) => (0, Nt.jsx)("span", {
          className: St()("TierPip", {
            Filled: Bt < rt
          })
        }, Bt)))
      })
    }
  },
  39121: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Ot,
      e: () => wt,
      i: () => ht,
      m: () => Mt
    });
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(69),
      gt = Bt(91),
      Lt = Bt(1793),
      Yt = Bt(1902),
      Dt = Bt(1787),
      dt = Bt(1559),
      xt = Bt(1452),
      nt = Bt(39123),
      Ut = Bt(1338);

    function Mt(tt) {
      const [rt, Bt] = (0, Nt.useState)((() => (0, nt.j)(tt)));
      return (0, Nt.useEffect)((() => (Bt((0, nt.j)(tt)), (0, nt.F)((() => {
        Bt((0, nt.j)(tt))
      })))), [tt]), rt
    }

    function it(tt, rt) {
      "function" === typeof tt ? tt(rt) : tt && (tt.current = rt)
    }

    function Wt(tt) {
      let {
        tutorial: rt,
        step: Bt,
        enabled: kt = !0
      } = tt;
      const St = Mt(rt);
      return kt && St === Bt
    }

    function ft(tt, rt) {
      const Bt = (0, nt.k)(tt),
        kt = Bt.indexOf(rt);
      return !Bt.slice(kt + 1).some((rt => (0, nt.s)(tt, rt)))
    }

    function Kt(tt, rt, Bt, kt) {
      let {
        tutorial: St,
        step: Nt,
        waitForClick: gt = !1,
        onPrevious: Lt
      } = tt;
      const Yt = rt && (0, nt.q)(St, Nt),
        Dt = rt && !ft(St, Nt),
        xt = gt ? kt : Bt;
      let Ut = null;
      Yt ? Ut = () => {
        null === Lt || void 0 === Lt || Lt(), (0, nt.m)(St, Nt)
      } : Dt && (Ut = () => {
        (0, nt.g)(St)
      }), (0, dt.z)("popup", null !== xt && void 0 !== xt ? xt : Bt, Ut, rt && null !== xt, null, Yt ? void 0 : "controller:menusSkipTutorial")
    }

    function Zt(tt) {
      let {
        tutorial: rt,
        step: Bt,
        text: kt,
        waitForClick: St = !1,
        onPrevious: Nt
      } = tt;
      const {
        t: gt
      } = (0, xt.B)(), Lt = ft(rt, Bt);
      return (0, Ut.jsxs)(Ut.Fragment, {
        children: [(0, Ut.jsx)("div", {
          className: "TutorialStepText",
          children: kt
        }), (0, Ut.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, nt.q)(rt, Bt) && (0, Ut.jsx)(Yt.j, {
            className: "TutorialStepButton",
            onClick: () => {
              null === Nt || void 0 === Nt || Nt(), (0, nt.m)(rt, Bt)
            },
            children: gt("tutorial:back")
          }), !St && (0, Ut.jsx)(Yt.g, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, nt.e)(Bt)
            },
            padDefaultFocus: !0,
            children: gt(Lt ? "tutorial:done" : "tutorial:next")
          }), !Lt && (0, Ut.jsx)(Yt.j, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, nt.g)(rt)
            },
            children: gt("tutorial:skip")
          })]
        })]
      })
    }
    const Xt = 6;

    function Qt(tt) {
      let {
        rect: rt,
        margin: Bt
      } = tt;
      const kt = Math.max(0, rt.top - Bt),
        St = rt.bottom + Bt,
        Nt = Math.max(0, rt.left - Bt),
        gt = rt.right + Bt;
      return (0, Ut.jsxs)(Ut.Fragment, {
        children: [(0, Ut.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: kt
          }
        }), (0, Ut.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: St,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, Ut.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: kt,
            left: 0,
            width: Nt,
            height: St - kt
          }
        }), (0, Ut.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: kt,
            left: gt,
            right: 0,
            height: St - kt
          }
        })]
      })
    }

    function wt(tt) {
      let {
        target: rt,
        placement: Bt,
        boxRef: kt,
        className: Yt,
        spotlight: dt = !0,
        spotlightMargin: xt = Xt,
        children: nt
      } = tt;
      const {
        getArrowProps: Mt,
        getTooltipProps: it,
        setTooltipRef: Wt,
        setTriggerRef: ft,
        update: Kt
      } = (0, Lt.c)({
        placement: Bt,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, xt]
      });
      (0, Nt.useLayoutEffect)((() => {
        ft(rt)
      }), [rt, ft]);
      const Zt = function(tt, rt) {
        const [Bt, kt] = (0, Nt.useState)(null);
        return (0, Nt.useEffect)((() => {
          if (!rt || !tt) return void kt(null);
          let Bt = 0,
            St = null;
          const Nt = () => {
            const rt = tt.getBoundingClientRect();
            St && rt.left === St.left && rt.top === St.top && rt.width === St.width && rt.height === St.height || (St = rt, kt(rt)), Bt = requestAnimationFrame(Nt)
          };
          return Nt(), () => {
            cancelAnimationFrame(Bt)
          }
        }), [tt, rt]), Bt
      }(rt, dt);
      (0, Nt.useEffect)((() => {
        null === Kt || void 0 === Kt || Kt()
      }), [Zt, Kt]), (0, Nt.useEffect)((() => {
        if (dt || !rt || !Kt) return;
        const tt = new ResizeObserver((() => {
          Kt()
        }));
        return tt.observe(rt), rt.parentElement && tt.observe(rt.parentElement), () => {
          tt.disconnect()
        }
      }), [rt, dt, Kt]), (0, Nt.useEffect)((() => {
        dt && (null === rt || void 0 === rt || rt.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [rt, dt]);
      const wt = (0, Nt.useCallback)((tt => {
        Wt(tt), kt && (kt.current = tt)
      }), [Wt, kt]);
      return (0, gt.createPortal)((0, Ut.jsxs)(Ut.Fragment, {
        children: [Zt && (0, Ut.jsx)(Qt, {
          rect: Zt,
          margin: xt
        }), (0, Ut.jsxs)("div", {
          ref: wt,
          ...it({
            className: St()("tooltip-container SmallTextLight TutorialStep", Yt)
          }),
          children: [nt, (0, Ut.jsx)("div", {
            ...Mt({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, Dt.l)())
    }
    const ht = (0, Nt.forwardRef)((function(tt, rt) {
      let {
        placement: Bt = "right",
        children: kt,
        ...St
      } = tt;
      const gt = Wt(St),
        Lt = (0, Nt.useRef)(null),
        Yt = (0, Nt.useRef)(null);
      Kt(St, gt, Lt, Yt);
      const [Dt, dt] = (0, Nt.useState)(null), xt = kt.ref, nt = (0, Nt.useCallback)((tt => {
        Yt.current = tt, dt(tt), it(rt, tt), it(xt, tt)
      }), [rt, xt]);
      return (0, Ut.jsxs)(Ut.Fragment, {
        children: [(0, Nt.cloneElement)(kt, {
          ref: nt
        }), gt && (0, Ut.jsx)(wt, {
          target: Dt,
          placement: Bt,
          boxRef: Lt,
          children: (0, Ut.jsx)(Zt, {
            ...St
          })
        })]
      })
    }));

    function Ot(tt) {
      const rt = Wt(tt),
        Bt = (0, Nt.useRef)(null);
      return Kt(tt, rt, Bt, null), rt ? (0, gt.createPortal)((0, Ut.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, Ut.jsx)("div", {
          ref: Bt,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, Ut.jsx)(Zt, {
            ...tt
          })
        })
      }), (0, Dt.l)()) : null
    }
  },
  65553: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => kt
    });
    class kt {
      constructor(tt, rt, Bt) {
        this.Fx = tt, this.beforeOpen = rt, this.afterClose = Bt, this.open = !1, this.nM = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.nM && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(tt) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(tt)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.nM = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.nM || (this.snapshot = this.buildSnapshot(), this.Fx(this.snapshot))
      }
    }
  },
  65416: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      default: () => xB
    });
    var kt = Bt(69);
    var St = Bt(13),
      Nt = Bt(2747),
      gt = Bt(19),
      Lt = Bt(4453),
      Yt = Bt(1313),
      Dt = Bt.n(Yt),
      dt = Bt(1895),
      xt = Bt(1452),
      nt = Bt(7135),
      Ut = Bt(1921),
      Mt = Bt(1902),
      it = Bt(2755),
      Wt = Bt(1787),
      ft = Bt(2532),
      Kt = Bt(2625),
      Zt = Bt(147);
    const Xt = Bt(65419),
      Qt = Object.fromEntries(Xt.keys().map((tt => [tt.replace(/^\.\/(.*)\.webp$/, "$1"), Xt(tt)]))),
      wt = new Set;

    function ht(tt, rt) {
      const Bt = rt ? tt : `${tt}-uncaught`,
        kt = (0, Zt.c)(Qt, Bt);
      return void 0 !== kt || wt.has(Bt) || (wt.add(Bt), console.warn(`Containment Breach has no mugshot ${Bt}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), kt
    }
    var Ot = Bt(1338);
    const jt = "containmentBreach",
      Pt = "Gold Coin";

    function ct(tt) {
      let {
        open: rt,
        onDismiss: Bt,
        title: kt,
        className: St,
        decor: Nt,
        headerExtra: gt,
        status: Lt,
        statusRefused: Yt = !1,
        children: dt
      } = tt;
      const xt = `${St}Title`;
      return (0, Ot.jsx)(nt.d, {
        show: rt,
        close: Bt,
        togglePointerLock: !1,
        className: "ContainmentBoardOverlay",
        children: (0, Ot.jsxs)("section", {
          className: Dt()("ContainmentBoardPanel", St),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": xt,
          children: [Nt && (0, Ot.jsx)("div", {
            className: "BoardDecor",
            "aria-hidden": "true",
            children: Nt
          }), (0, Ot.jsxs)("header", {
            className: "BoardHeader",
            children: [(0, Ot.jsx)("h2", {
              id: xt,
              className: "VisuallyHidden",
              children: kt
            }), gt, (0, Ot.jsx)(Mt.k, {
              onClick: Bt
            })]
          }), (0, Ot.jsx)("div", {
            className: "BoardBody",
            children: dt
          }), void 0 !== Lt && (0, Ot.jsx)("footer", {
            className: Dt()("BoardStatus", {
              Refused: Yt
            }),
            children: Lt
          })]
        })
      })
    }

    function bt(tt) {
      let {
        itemName: rt
      } = tt;
      return (0, Ot.jsx)(it.e, {
        itemName: rt,
        amount: 0
      })
    }

    function mt(tt) {
      let {
        anomalyId: rt,
        caught: Bt
      } = tt;
      const St = (0, kt.useRef)(null);
      return (0, Ut.e)(St, !Bt), (0, Ot.jsx)("span", {
        ref: St,
        className: Dt()("BoardMugshot", {
          Uncaught: !Bt
        }),
        children: (0, Ot.jsx)("img", {
          src: ht(rt, Bt),
          alt: "",
          draggable: !1
        })
      })
    }

    function yt(tt) {
      let {
        itemName: rt,
        amount: Bt,
        held: kt,
        inTile: St = !1
      } = tt;
      return (0, Ot.jsx)(Wt.h, {
        delayShow: 200,
        hoverOnly: St,
        placement: "top",
        tooltipClassName: "BoardChipTooltipBox",
        tooltipInner: (0, Ot.jsx)(pt, {
          itemName: rt,
          amount: Bt,
          held: kt
        }),
        children: (0, Ot.jsxs)("span", {
          className: Dt()("BoardChip", {
            Short: void 0 !== kt && kt < Bt
          }),
          children: [(0, Ot.jsx)("span", {
            className: "BoardChipIcon",
            children: (0, Ot.jsx)(bt, {
              itemName: rt
            })
          }), Bt.toLocaleString()]
        })
      })
    }
    const Ft = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;

    function pt(tt) {
      var rt;
      let {
        itemName: Bt,
        amount: kt,
        held: St
      } = tt;
      const {
        t: Nt
      } = (0, xt.B)(), gt = (0, Kt.e)("itemInfo", (tt => tt[Bt])), {
        lore: Lt,
        droppedBy: Yt
      } = function(tt) {
        if ("string" !== typeof tt) return {
          lore: tt,
          droppedBy: null
        };
        const rt = Ft.exec(tt);
        return null === rt ? {
          lore: tt,
          droppedBy: null
        } : {
          lore: "" === rt[1] ? void 0 : rt[1],
          droppedBy: rt[2]
        }
      }(null === gt || void 0 === gt ? void 0 : gt.description);
      return (0, Ot.jsxs)("div", {
        className: "BoardChipTooltip",
        children: [(0, Ot.jsxs)("div", {
          className: "BoardChipTooltipHeader",
          children: [(0, Ot.jsx)("span", {
            className: "BoardChipTooltipIcon",
            children: (0, Ot.jsx)(bt, {
              itemName: Bt
            })
          }), (0, Ot.jsx)(ft.c, {
            text: null !== (rt = null === gt || void 0 === gt ? void 0 : gt.displayName) && void 0 !== rt ? rt : Bt,
            className: "BoardChipTooltipName"
          })]
        }), (void 0 !== Lt || null !== Yt) && (0, Ot.jsxs)("div", {
          className: "BoardChipTooltipBody",
          children: [void 0 !== Lt && (0, Ot.jsx)(ft.c, {
            text: Lt,
            className: "BoardChipTooltipDescription"
          }), null !== Yt && (0, Ot.jsxs)("span", {
            className: "BoardChipTooltipSource",
            children: [(0, Ot.jsx)("span", {
              className: "BoardChipTooltipLabel",
              children: Nt(`${jt}:chipDroppedBy`)
            }), Yt]
          })]
        }), void 0 !== St && (0, Ot.jsxs)("div", {
          className: Dt()("BoardChipTooltipHeld", {
            Short: St < kt
          }),
          children: [(0, Ot.jsx)("span", {
            className: "BoardChipTooltipLabel",
            children: Nt(`${jt}:chipYouHave`)
          }), (0, Ot.jsxs)("span", {
            className: "BoardChipTooltipCount",
            children: [(0, Ot.jsx)("span", {
              className: "BoardChipTooltipHeldAmount",
              children: St.toLocaleString()
            }), ` / ${kt.toLocaleString()}`]
          }), (0, Ot.jsx)("span", {
            className: "BoardChipTooltipMeter",
            children: (0, Ot.jsx)("span", {
              style: {
                width: (kt > 0 ? 100 * Math.min(1, St / kt) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function st(tt) {
      let {
        icon: rt,
        name: Bt,
        selected: kt,
        locked: St,
        className: Nt,
        buttonRef: gt,
        onSelect: Lt,
        children: Yt
      } = tt;
      return (0, Ot.jsxs)("button", {
        ref: gt,
        type: "button",
        className: Dt()("BoardTile", Nt, {
          Selected: kt,
          Locked: St
        }),
        onClick: Lt,
        children: [(0, Ot.jsx)("span", {
          className: "BoardTileIcon",
          children: rt
        }), (0, Ot.jsx)("span", {
          className: "BoardTileName",
          children: Bt
        }), Yt]
      })
    }

    function Ct(tt) {
      let {
        icon: rt,
        name: Bt,
        children: kt
      } = tt;
      return (0, Ot.jsxs)("header", {
        className: "BoardDetailHeader",
        children: [(0, Ot.jsx)("span", {
          className: "BoardDetailIcon",
          children: rt
        }), (0, Ot.jsxs)("div", {
          className: "BoardDetailHeading",
          children: [(0, Ot.jsx)("h3", {
            children: Bt
          }), (0, Ot.jsx)("span", {
            className: "BoardDetailStatus",
            children: kt
          })]
        })]
      })
    }

    function Vt(tt) {
      let {
        coins: rt,
        children: Bt
      } = tt;
      return (0, Ot.jsxs)("div", {
        className: "BoardWallet",
        children: [(0, Ot.jsx)(yt, {
          itemName: Pt,
          amount: rt
        }), Bt]
      })
    }
    var Tt = Bt(65553);
    const ut = "containmentCodexView";
    class Jt extends Tt.e {
      constructor() {
        super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = tt => {
          this.selectedId = tt, this.emit()
        }
      }
      rn(tt) {
        this.entries = tt.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
      }
      buildSnapshot() {
        return {
          open: this.open,
          entries: this.entries,
          selectedId: this.selectedId
        }
      }
    }
    const At = {
        codexAnyDifficulty: `${jt}:codexNeedsAny`,
        codexNormalOnly: `${jt}:codexNeedsNormal`,
        codexHardOnly: `${jt}:codexNeedsHard`
      },
      qt = {
        codexContained: "Contained",
        codexEncountered: "Sighted",
        codexUnidentified: "Unknown"
      },
      zt = {
        codexContained: `${jt}:codexContainedBadge`,
        codexEncountered: `${jt}:codexEncounteredBadge`,
        codexUnidentified: `${jt}:codexUnidentifiedBadge`
      },
      lt = ["94%", "81%", "88%", "46%", "72%"];

    function ot(tt) {
      let {
        entry: rt
      } = tt;
      const {
        t: Bt
      } = (0, xt.B)();
      return (0, Ot.jsx)("span", {
        className: Dt()("BoardBadge", qt[rt.codexEntryState]),
        children: Bt(zt[rt.codexEntryState])
      })
    }

    function et(tt) {
      const {
        t: rt
      } = (0, xt.B)();
      return "codexUnidentified" === tt.codexEntryState ? rt(`${jt}:codexUnidentifiedName`) : tt.codexEntryName
    }

    function Ht(tt) {
      let {
        entry: rt
      } = tt;
      return "codexUnidentified" === rt.codexEntryState ? (0, Ot.jsx)(bt, {
        itemName: "Book"
      }) : (0, Ot.jsxs)("span", {
        className: "CodexPhoto",
        children: [(0, Ot.jsx)(mt, {
          anomalyId: rt.codexEntryId,
          caught: "codexContained" === rt.codexEntryState
        }), (0, Ot.jsx)("img", {
          className: "CodexPaperclip",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        })]
      })
    }

    function vt(tt) {
      let {
        entry: rt,
        selected: Bt,
        onSelect: kt
      } = tt;
      const St = "codexUnidentified" === rt.codexEntryState;
      return (0, Ot.jsxs)(st, {
        icon: (0, Ot.jsx)(Ht, {
          entry: rt
        }),
        name: et(rt),
        selected: Bt,
        locked: St,
        className: Dt()("CodexFolder", qt[rt.codexEntryState]),
        onSelect: () => {
          kt(rt.codexEntryId)
        },
        children: [!St && (0, Ot.jsx)(ot, {
          entry: rt
        }), St && (0, Ot.jsx)("img", {
          className: "CodexSeal",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        })]
      })
    }

    function It(tt) {
      let {
        count: rt
      } = tt;
      const Bt = [];
      for (let kt = Math.min(rt, 25); kt > 0; kt -= 5) Bt.push(Math.min(kt, 5));
      return (0, Ot.jsx)("span", {
        className: "CodexTallyMarks",
        "aria-hidden": "true",
        children: Bt.map(((tt, rt) => (0, Ot.jsx)("span", {
          className: Dt()("CodexTallyGroup", {
            Gate: 5 === tt
          }),
          children: Array.from({
            length: Math.min(tt, 4)
          }, ((tt, rt) => (0, Ot.jsx)("span", {
            className: "CodexTallyMark"
          }, rt)))
        }, rt)))
      })
    }

    function Gt(tt) {
      let {
        contained: rt,
        total: Bt
      } = tt;
      const {
        t: kt
      } = (0, xt.B)();
      return (0, Ot.jsxs)("div", {
        className: "CodexProgress",
        children: [kt(`${jt}:codexProgress`, {
          contained: String(rt),
          total: String(Bt)
        }), (0, Ot.jsx)("span", {
          className: "CodexProgressMeter",
          children: (0, Ot.jsx)("span", {
            style: {
              width: rt / Bt * 100 + "%"
            }
          })
        })]
      })
    }

    function Rt(tt) {
      let {
        entry: rt,
        fileNumber: Bt
      } = tt;
      const {
        t: kt
      } = (0, xt.B)(), St = "codexContained" === rt.codexEntryState;
      return (0, Ot.jsx)("section", {
        className: "BoardDetail",
        children: (0, Ot.jsxs)("article", {
          className: Dt()("CodexDossier", qt[rt.codexEntryState]),
          children: [(0, Ot.jsx)("span", {
            className: "CodexFileNumber",
            children: kt(`${jt}:codexFileNumber`, {
              number: String(Bt).padStart(3, "0")
            })
          }), (0, Ot.jsx)(Ct, {
            icon: (0, Ot.jsx)(Ht, {
              entry: rt
            }),
            name: et(rt),
            children: (0, Ot.jsx)(ot, {
              entry: rt
            })
          }), St && (0, Ot.jsxs)(Ot.Fragment, {
            children: [(0, Ot.jsx)("p", {
              className: "BoardDescription",
              children: rt.codexEntryLore
            }), (0, Ot.jsxs)("p", {
              className: "CodexTally",
              children: [kt(`${jt}:codexContainments`, {
                count: String(rt.codexEntryContainedCount)
              }), (0, Ot.jsx)(It, {
                count: rt.codexEntryContainedCount
              })]
            }), (0, Ot.jsx)("span", {
              className: "CodexClosedStamp",
              "aria-hidden": "true",
              children: kt(`${jt}:codexContainedBadge`)
            })]
          }), !St && (0, Ot.jsxs)(Ot.Fragment, {
            children: [(0, Ot.jsxs)("div", {
              className: "CodexRedaction",
              children: [lt.map((tt => (0, Ot.jsx)("span", {
                className: "CodexRedactedLine",
                style: {
                  width: tt
                }
              }, tt))), (0, Ot.jsx)("p", {
                className: "CodexRedacted",
                children: kt(`${jt}:codexRedacted`)
              })]
            }), "" !== rt.codexEntryHint && (0, Ot.jsxs)("aside", {
              className: "CodexNote",
              children: [(0, Ot.jsx)("h4", {
                children: kt(`${jt}:codexHintLabel`)
              }), (0, Ot.jsx)("p", {
                children: rt.codexEntryHint
              })]
            }), (0, Ot.jsx)("p", {
              className: "CodexClearance",
              children: kt(At[rt.codexEntryDifficulty])
            })]
          })]
        })
      })
    }

    function Et(tt) {
      let {
        controller: rt
      } = tt;
      const Bt = (0, dt.g)(ut, rt.getSnapshot()),
        {
          t: kt
        } = (0, xt.B)();
      if (0 === Bt.entries.length) return null;
      const St = Bt.entries.find((tt => tt.codexEntryId === Bt.selectedId)),
        Nt = Bt.entries.filter((tt => "codexContained" === tt.codexEntryState)).length,
        gt = Bt.entries.map((tt => tt.codexEntryId)).sort().indexOf(St.codexEntryId) + 1;
      return (0, Ot.jsxs)(ct, {
        open: Bt.open,
        onDismiss: rt.dismiss,
        title: kt(`${jt}:codexTitle`),
        className: "ContainmentCodexPanel",
        headerExtra: (0, Ot.jsx)(Gt, {
          contained: Nt,
          total: Bt.entries.length
        }),
        children: [(0, Ot.jsx)("div", {
          className: "BoardTiles",
          children: Bt.entries.map((tt => (0, Ot.jsx)(vt, {
            entry: tt,
            selected: tt === St,
            onSelect: rt.select
          }, tt.codexEntryId)))
        }), (0, Ot.jsx)(Rt, {
          entry: St,
          fileNumber: gt
        })]
      })
    }
    var tr = Bt(155),
      rr = Bt(39394);
    class Br extends Tt.e {
      constructor(tt, rt, Bt, kt, St, Nt) {
        super(tt, rt, Bt), this.requests = kt, this.toRequest = St, this.predict = Nt, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = tt => {
          this.selectedId = tt, this.emit()
        }, this.act = (tt, rt) => {
          if (!this.open || null === this.board || !this.requests.send(this.toRequest(tt, rt), this.rollBack)) return;
          const Bt = this.predict(this.board, tt, rt);
          null !== Bt && (this.board = Bt.board, this.notice = Bt.notice, this.emit())
        }, this.rollBack = () => {
          this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
        }, this.unsubscribeRequests = kt.subscribe((() => {
          this.emit()
        }))
      }
      rn(tt) {
        const rt = this.messageOpens(tt);
        if (rt && this.open) return this.board === this.confirmed && (this.board = tt), this.confirmed = tt, void this.emit();
        this.board = tt, this.confirmed = tt;
        const Bt = this.requests.settle();
        if (rt) return this.notice = null, this.selectedId = this.openingSelection(tt), void this.show();
        const kt = this.messageNotice(tt);
        (null !== kt || Bt) && (this.notice = kt), this.emit()
      }
      dispose() {
        this.unsubscribeRequests(), super.dispose()
      }
      onClosed() {
        this.notice = null
      }
    }

    function kr(tt, rt) {
      return tt.loadoutCoins >= rt.loadoutCostCoins && rt.loadoutCostParts.every((rt => function(tt, rt) {
        return Sr(tt, rt).loadoutHeldPartAmount
      }(tt, rt.loadoutPartCurrency) >= rt.loadoutPartAmount))
    }

    function Sr(tt, rt) {
      return tt.loadoutHeldParts.find((tt => tt.loadoutHeldPartCurrency === rt))
    }

    function Nr(tt, rt) {
      return tt.loadoutSlots.find((tt => tt.loadoutSlotKind === rt))
    }

    function gr(tt) {
      return tt.loadoutPerks.filter((tt => tt.loadoutPerkEquipped)).length >= tt.loadoutMaxPerks
    }

    function Lr(tt, rt, Bt) {
      for (const St of tt.loadoutSlots) {
        const kt = St.loadoutSlotOptions.find((tt => tt.loadoutOptionId === Bt));
        if (kt) return "loadoutArmour" === St.loadoutSlotKind ? Dr(tt, St, kt, rt) : Yr(tt, St, kt, rt)
      }
      const kt = tt.loadoutPerks.find((tt => tt.loadoutPerkId === Bt));
      return kt ? function(tt, rt, Bt) {
        const kt = rt.loadoutPerkOwned,
          St = rt.loadoutPerkEquipped,
          Nt = rt.loadoutPerkName,
          gt = gr(tt);
        if ("loadoutUnlock" === Bt) {
          if (kt || !kr(tt, rt.loadoutPerkCost)) return null;
          const Bt = {
            ...rt,
            loadoutPerkOwned: !0,
            loadoutPerkEquipped: !gt
          };
          return {
            board: xr(nr(tt, rt.loadoutPerkCost), Bt),
            notice: Ur(gt ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", Nt)
          }
        }
        if ("loadoutUpgrade" === Bt || !kt || "loadoutEquip" === Bt === St || !St && gt) return null;
        return {
          board: xr(tt, {
            ...rt,
            loadoutPerkEquipped: !St
          }),
          notice: Ur(St ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", Nt)
        }
      }(tt, kt, rt) : null
    }

    function Yr(tt, rt, Bt, kt) {
      const St = Bt.loadoutOptionOwnedTier,
        Nt = Bt.loadoutOptionName;
      if ("loadoutEquip" === kt) return 0 === St ? null : {
        board: dr(tt, rt, Bt.loadoutOptionId, null),
        notice: Ur("loadoutNoticeEquipped", Nt)
      };
      const gt = "loadoutUnlock" === kt;
      if (gt && 0 !== St || "loadoutUpgrade" === kt && (0 === St || St >= Bt.loadoutOptionTiers.length) || "loadoutUnequip" === kt) return null;
      const Lt = Bt.loadoutOptionTiers[St].loadoutTierCost;
      if (!kr(tt, Lt)) return null;
      const Yt = {
          ...Bt,
          loadoutOptionOwnedTier: St + 1
        },
        Dt = gt ? Bt.loadoutOptionId : rt.loadoutSlotEquippedId;
      return {
        board: dr(nr(tt, Lt), rt, Dt, Yt),
        notice: gt ? Ur("loadoutNoticeUnlocked", Nt) : Ur("loadoutNoticeUpgraded", Nt, St + 1)
      }
    }

    function Dr(tt, rt, Bt, kt) {
      const St = Bt.loadoutOptionOwnedTier > 0,
        Nt = Bt.loadoutOptionName;
      if ("loadoutEquip" === kt && St) return {
        board: dr(tt, rt, Bt.loadoutOptionId, null),
        notice: Ur("loadoutNoticeEquipped", Nt)
      };
      const gt = Bt.loadoutOptionTiers[0].loadoutTierCost;
      return "loadoutUnlock" !== kt || St || !kr(tt, gt) ? null : {
        board: dr(nr(tt, gt), rt, Bt.loadoutOptionId, {
          ...Bt,
          loadoutOptionOwnedTier: 1
        }),
        notice: Ur("loadoutNoticeUnlocked", Nt)
      }
    }

    function dr(tt, rt, Bt, kt) {
      const St = {
        ...rt,
        loadoutSlotEquippedId: Bt,
        loadoutSlotOptions: rt.loadoutSlotOptions.map((tt => null !== kt && tt.loadoutOptionId === kt.loadoutOptionId ? kt : tt))
      };
      return {
        ...tt,
        loadoutSlots: tt.loadoutSlots.map((tt => tt === rt ? St : tt))
      }
    }

    function xr(tt, rt) {
      return {
        ...tt,
        loadoutPerks: tt.loadoutPerks.map((tt => tt.loadoutPerkId === rt.loadoutPerkId ? rt : tt))
      }
    }

    function nr(tt, rt) {
      return {
        ...tt,
        loadoutCoins: tt.loadoutCoins - rt.loadoutCostCoins,
        loadoutHeldParts: tt.loadoutHeldParts.map((tt => {
          const Bt = rt.loadoutCostParts.find((rt => rt.loadoutPartCurrency === tt.loadoutHeldPartCurrency));
          return Bt ? {
            ...tt,
            loadoutHeldPartAmount: tt.loadoutHeldPartAmount - Bt.loadoutPartAmount
          } : tt
        }))
      }
    }

    function Ur(tt, rt) {
      return {
        loadoutNoticeKey: tt,
        loadoutNoticeRefused: !1,
        loadoutNoticeName: rt,
        loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
      }
    }
    const Mr = "containmentLoadoutView";
    class ir extends Br {
      constructor(tt, rt, Bt, kt) {
        super(tt, rt, Bt, kt, ((tt, rt) => ({
          messageType: "containmentLoadoutAction",
          data: {
            loadoutAction: tt,
            loadoutOptionId: rt
          }
        })), Lr), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = tt => {
          this.slot = tt, this.selectedId = Wr(this.board, tt), this.emit()
        }
      }
      messageOpens(tt) {
        return tt.loadoutMessageOpens
      }
      messageNotice(tt) {
        return tt.loadoutNotice
      }
      openingSelection(tt) {
        return Wr(tt, this.slot)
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

    function Wr(tt, rt) {
      if ("loadoutPerks" === rt) {
        var Bt;
        const rt = tt.loadoutPerks;
        return (null !== (Bt = rt.find((tt => tt.loadoutPerkEquipped))) && void 0 !== Bt ? Bt : rt[0]).loadoutPerkId
      }
      return Nr(tt, rt).loadoutSlotEquippedId
    }
    const fr = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
    var Kr = Bt(39121),
      Zr = Bt(1559);
    const Xr = {
        loadoutPrimary: `${jt}:loadoutSlotPrimary`,
        loadoutSecondary: `${jt}:loadoutSlotSecondary`,
        loadoutOffensive: `${jt}:loadoutSlotOffensive`,
        loadoutSelfHelp: `${jt}:loadoutSlotSelfHelp`,
        loadoutArmour: `${jt}:loadoutSlotArmour`,
        loadoutPerks: `${jt}:loadoutSlotPerks`
      },
      Qr = {
        section: "right",
        iM: "bottom",
        act: "top"
      },
      wr = (0, kt.createContext)({
        step: null,
        targetRef: () => {}
      });

    function hr() {
      const {
        step: tt,
        targetRef: rt
      } = (0, kt.useContext)(wr);
      return (Bt, kt) => (null === tt || void 0 === tt ? void 0 : tt.kind) === Bt && tt.id === kt ? rt : void 0
    }

    function Or(tt, rt) {
      const Bt = rt.loadoutTargetId;
      if ("loadoutPerks" === rt.loadoutTargetSection) {
        const rt = tt.loadoutPerks.find((tt => tt.loadoutPerkId === Bt));
        return {
          name: rt.loadoutPerkName,
          owned: rt.loadoutPerkOwned,
          equipped: rt.loadoutPerkEquipped
        }
      }
      const kt = Nr(tt, rt.loadoutTargetSection),
        St = kt.loadoutSlotOptions.find((tt => tt.loadoutOptionId === Bt));
      return {
        name: St.loadoutOptionName,
        owned: St.loadoutOptionOwnedTier > 0,
        equipped: kt.loadoutSlotEquippedId === Bt
      }
    }

    function jr(tt, rt, Bt, kt) {
      const [St, Nt] = tt(`${jt}:${rt}`, {
        [Bt]: "\x01"
      }).split("\x01");
      return (0, Ot.jsxs)(Ot.Fragment, {
        children: [St, (0, Ot.jsx)("span", {
          className: "LoadoutWalkthroughName",
          children: kt
        }), Nt]
      })
    }

    function Pr(tt) {
      let {
        view: rt,
        onDismiss: Bt,
        children: St
      } = tt;
      const {
        t: Nt
      } = (0, xt.B)(), gt = rt.loadout, Lt = rt.open ? gt.loadoutWalkthrough.map((tt => ({
        target: tt,
        info: Or(gt, tt)
      }))).find((tt => {
        let {
          info: rt
        } = tt;
        return !rt.equipped
      })) : void 0;
      let Yt = null,
        Dt = null;
      if (void 0 !== Lt) {
        const {
          target: tt,
          info: Bt
        } = Lt;
        rt.slot !== tt.loadoutTargetSection ? (Yt = {
          kind: "section",
          id: tt.loadoutTargetSection
        }, Dt = jr(Nt, "loadoutWalkthroughSection", "section", Nt(Xr[tt.loadoutTargetSection]))) : rt.selectedId !== tt.loadoutTargetId ? (Yt = {
          kind: "iM",
          id: tt.loadoutTargetId
        }, Dt = jr(Nt, "loadoutWalkthroughPick", "name", Bt.name)) : (Yt = {
          kind: "act",
          id: tt.loadoutTargetId
        }, Dt = jr(Nt, Bt.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", Bt.name))
      }
      const dt = null === Yt ? null : function(tt) {
          return `${tt.kind}:${tt.id}`
        }(Yt),
        [nt, Ut] = (0, kt.useState)(null),
        Mt = (0, kt.useCallback)((tt => {
          Ut((rt => null !== tt ? {
            key: dt,
            node: tt
          } : (null === rt || void 0 === rt ? void 0 : rt.key) === dt ? null : rt))
        }), [dt]),
        it = null !== dt && (null === nt || void 0 === nt ? void 0 : nt.key) === dt ? nt.node : null;
      return (0, Ot.jsxs)(wr.Provider, {
        value: {
          step: Yt,
          targetRef: Mt
        },
        children: [St, null !== Yt && null !== it && (0, Ot.jsx)(cr, {
          target: it,
          placement: Qr[Yt.kind],
          onDismiss: Bt,
          children: Dt
        }, dt)]
      })
    }

    function cr(tt) {
      let {
        target: rt,
        placement: Bt,
        onDismiss: St,
        children: Nt
      } = tt;
      const {
        t: gt
      } = (0, xt.B)(), Lt = (0, kt.useRef)(rt);
      return Lt.current = rt, (0, Zr.z)("popup", Lt, St), (0, Ot.jsxs)(Kr.e, {
        target: rt,
        placement: Bt,
        className: "LoadoutWalkthroughStep",
        spotlightMargin: 10,
        children: [(0, Ot.jsxs)("div", {
          className: "LoadoutWalkthroughHeader",
          children: [(0, Ot.jsx)("img", {
            className: "LoadoutWalkthroughPortrait",
            src: fr,
            alt: "",
            draggable: !1
          }), (0, Ot.jsx)("span", {
            className: "LoadoutWalkthroughSpeaker",
            children: gt(`${jt}:operatorName`)
          }), (0, Ot.jsx)(Mt.k, {
            onClick: St,
            ariaLabel: gt(`${jt}:loadoutWalkthroughClose`),
            padIgnore: !0
          })]
        }), (0, Ot.jsx)("p", {
          className: "LoadoutWalkthroughText",
          children: Nt
        })]
      })
    }
    const br = new Set(["loadoutStatReload", "loadoutStatResupply"]);

    function mr(tt) {
      let {
        cost: rt,
        loadout: Bt
      } = tt;
      const {
        t: kt
      } = (0, xt.B)();
      return rt.loadoutCostCoins <= 0 && 0 === rt.loadoutCostParts.length ? (0, Ot.jsx)("span", {
        className: "LoadoutCost",
        children: kt(`${jt}:loadoutFree`)
      }) : (0, Ot.jsxs)("span", {
        className: "LoadoutCost",
        children: [rt.loadoutCostCoins > 0 && (0, Ot.jsx)(yt, {
          itemName: Pt,
          amount: rt.loadoutCostCoins,
          held: Bt.loadoutCoins
        }), rt.loadoutCostParts.map((tt => {
          const rt = Sr(Bt, tt.loadoutPartCurrency);
          return (0, Ot.jsx)(yt, {
            itemName: rt.loadoutHeldPartItem,
            amount: tt.loadoutPartAmount,
            held: rt.loadoutHeldPartAmount
          }, tt.loadoutPartCurrency)
        }))]
      })
    }
    const yr = {
      loadoutStatFireRate: `${jt}:loadoutUnitPerMinute`,
      loadoutStatReload: `${jt}:loadoutUnitSeconds`,
      loadoutStatResupply: `${jt}:loadoutUnitSeconds`
    };

    function Fr(tt) {
      return "loadoutStatPotency" === tt.loadoutStatKind ? (0, tr.B)(tt.loadoutStatValue) : String(tt.loadoutStatValue)
    }

    function pr(tt) {
      var rt;
      let {
        option: Bt
      } = tt;
      const {
        t: kt
      } = (0, xt.B)(), St = Bt.loadoutOptionTiers, Nt = null === (rt = St[0]) || void 0 === rt ? void 0 : rt.loadoutTierStats.map((tt => tt.loadoutStatKind));
      if (!Nt || 0 === Nt.length) return null;
      const gt = Bt.loadoutOptionOwnedTier,
        Lt = (tt, rt) => {
          var Bt;
          return null === (Bt = St[tt]) || void 0 === Bt ? void 0 : Bt.loadoutTierStats.find((tt => tt.loadoutStatKind === rt))
        };
      return (0, Ot.jsxs)("table", {
        className: "LoadoutTierTable",
        children: [(0, Ot.jsx)("thead", {
          children: (0, Ot.jsxs)("tr", {
            children: [(0, Ot.jsx)("th", {}), St.map(((tt, rt) => (0, Ot.jsx)("th", {
              className: Dt()({
                Current: rt + 1 === gt,
                Next: rt === gt
              }),
              children: kt(`${jt}:loadoutTier`, {
                tier: (0, tr.B)(rt + 1)
              })
            }, rt)))]
          })
        }), (0, Ot.jsx)("tbody", {
          children: Nt.map((tt => {
            const rt = yr[tt];
            return (0, Ot.jsxs)("tr", {
              children: [(0, Ot.jsxs)("th", {
                scope: "row",
                children: [kt(`${jt}:${tt}`), rt && (0, Ot.jsx)("span", {
                  className: "LoadoutStatUnit",
                  children: kt(rt)
                })]
              }), St.map(((rt, Bt) => {
                const kt = Lt(Bt, tt),
                  St = Bt > 0 ? Lt(Bt - 1, tt) : void 0,
                  Nt = kt && St ? kt.loadoutStatValue - St.loadoutStatValue : 0,
                  Yt = br.has(tt) ? Nt < 0 : Nt > 0,
                  dt = Bt === gt;
                return (0, Ot.jsxs)("td", {
                  className: Dt()({
                    Current: Bt + 1 === gt,
                    Next: dt,
                    Gain: Yt,
                    Owned: Bt < gt
                  }),
                  children: [dt && Yt && (0, Ot.jsx)("span", {
                    className: "LoadoutGainArrow",
                    "aria-hidden": "true",
                    children: Nt < 0 ? "\u25bc" : "\u25b2"
                  }), kt ? Fr(kt) : "-"]
                }, Bt)
              }))]
            }, tt)
          }))
        })]
      })
    }

    function ar(tt) {
      let {
        view: rt,
        controller: Bt,
        slot: kt,
        option: St
      } = tt;
      const {
        t: Nt
      } = (0, xt.B)(), gt = rt.loadout, Lt = St.loadoutOptionOwnedTier, Yt = St.loadoutOptionTiers.length, Dt = kt.loadoutSlotEquippedId === St.loadoutOptionId, dt = Lt < Yt ? St.loadoutOptionTiers[Lt].loadoutTierCost : null, nt = null !== dt && kr(gt, dt), Ut = St.loadoutOptionId, it = hr();
      return (0, Ot.jsxs)(Ot.Fragment, {
        children: [(0, Ot.jsx)(Cr, {
          icon: St.loadoutOptionIcon,
          name: St.loadoutOptionName,
          status: 0 === Lt ? Nt(`${jt}:loadoutLocked`) : Yt > 1 ? Nt(`${jt}:loadoutTier`, {
            tier: (0, tr.B)(Lt)
          }) : null,
          locked: 0 === Lt,
          equipped: Dt
        }), (0, Ot.jsx)("p", {
          className: "BoardDescription",
          children: St.loadoutOptionDescription
        }), (0, Ot.jsx)(pr, {
          option: St
        }), (0, Ot.jsxs)("div", {
          ref: it("act", Ut),
          className: "BoardActions",
          children: [null !== dt && (0, Ot.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, Ot.jsx)(mr, {
              cost: dt,
              loadout: gt
            }), (0, Ot.jsx)(Mt.l, {
              disabled: !nt || rt.pending,
              onClick: () => {
                Bt.act(0 === Lt ? "loadoutUnlock" : "loadoutUpgrade", Ut)
              },
              children: 0 === Lt ? Nt(`${jt}:loadoutUnlock`) : Nt(`${jt}:loadoutUpgrade`, {
                tier: (0, tr.B)(Lt + 1)
              })
            })]
          }), null === dt && Yt > 1 && (0, Ot.jsx)("span", {
            className: "BoardHint",
            children: Nt(`${jt}:loadoutMaxed`)
          }), Lt > 0 && !Dt && (0, Ot.jsx)(Mt.g, {
            disabled: rt.pending,
            onClick: () => {
              Bt.act("loadoutEquip", Ut)
            },
            children: Nt(`${jt}:loadoutEquip`)
          })]
        })]
      })
    }

    function sr(tt) {
      let {
        view: rt,
        controller: Bt,
        perk: kt
      } = tt;
      const {
        t: St
      } = (0, xt.B)(), Nt = rt.loadout, gt = gr(Nt), Lt = kt.loadoutPerkId, Yt = hr();
      return (0, Ot.jsxs)(Ot.Fragment, {
        children: [(0, Ot.jsx)(Cr, {
          icon: kt.loadoutPerkIcon,
          name: kt.loadoutPerkName,
          status: kt.loadoutPerkOwned ? null : St(`${jt}:loadoutLocked`),
          locked: !kt.loadoutPerkOwned,
          equipped: kt.loadoutPerkEquipped
        }), (0, Ot.jsx)("p", {
          className: "BoardDescription",
          children: kt.loadoutPerkDescription
        }), (0, Ot.jsxs)("div", {
          ref: Yt("act", Lt),
          className: "BoardActions",
          children: [!kt.loadoutPerkOwned && (0, Ot.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, Ot.jsx)(mr, {
              cost: kt.loadoutPerkCost,
              loadout: Nt
            }), (0, Ot.jsx)(Mt.l, {
              disabled: !kr(Nt, kt.loadoutPerkCost) || rt.pending,
              onClick: () => {
                Bt.act("loadoutUnlock", Lt)
              },
              children: St(`${jt}:loadoutUnlock`)
            })]
          }), kt.loadoutPerkOwned && !kt.loadoutPerkEquipped && (0, Ot.jsx)(Mt.g, {
            disabled: gt || rt.pending,
            onClick: () => {
              Bt.act("loadoutEquip", Lt)
            },
            children: St(`${jt}:loadoutEquip`)
          }), kt.loadoutPerkOwned && !kt.loadoutPerkEquipped && gt && (0, Ot.jsx)("span", {
            className: "BoardHint",
            children: St(`${jt}:loadoutSocketsFullHint`)
          }), kt.loadoutPerkEquipped && (0, Ot.jsx)(Mt.X, {
            disabled: rt.pending,
            onClick: () => {
              Bt.act("loadoutUnequip", Lt)
            },
            children: St(`${jt}:loadoutUnequip`)
          })]
        })]
      })
    }

    function Cr(tt) {
      let {
        icon: rt,
        name: Bt,
        status: kt,
        locked: St,
        equipped: Nt
      } = tt;
      const {
        t: gt
      } = (0, xt.B)();
      return (0, Ot.jsxs)(Ct, {
        icon: (0, Ot.jsx)(bt, {
          itemName: rt
        }),
        name: Bt,
        children: [null !== kt && (0, Ot.jsx)("span", {
          className: Dt()("LoadoutStatusText", {
            Locked: St
          }),
          children: kt
        }), Nt && (0, Ot.jsx)("span", {
          className: "BoardBadge",
          children: gt(`${jt}:loadoutEquippedBadge`)
        })]
      })
    }

    function Vr(tt) {
      let {
        view: rt,
        controller: Bt
      } = tt;
      const kt = rt.loadout;
      if ("loadoutPerks" === rt.slot) {
        const tt = kt.loadoutPerks.find((tt => tt.loadoutPerkId === rt.selectedId));
        return (0, Ot.jsx)("section", {
          className: "BoardDetail",
          children: tt && (0, Ot.jsx)(sr, {
            view: rt,
            controller: Bt,
            perk: tt
          })
        })
      }
      const St = Nr(kt, rt.slot),
        Nt = St.loadoutSlotOptions.find((tt => tt.loadoutOptionId === rt.selectedId));
      return (0, Ot.jsx)("section", {
        className: "BoardDetail",
        children: Nt && (0, Ot.jsx)(ar, {
          view: rt,
          controller: Bt,
          slot: St,
          option: Nt
        })
      })
    }

    function Tr(tt) {
      let {
        view: rt,
        controller: Bt
      } = tt;
      const {
        t: kt
      } = (0, xt.B)(), St = rt.loadout, Nt = hr();
      return (0, Ot.jsxs)("nav", {
        className: "LoadoutKit",
        "aria-label": kt(`${jt}:loadoutKit`),
        children: [St.loadoutSlots.map((tt => {
          const St = tt.loadoutSlotOptions.find((rt => rt.loadoutOptionId === tt.loadoutSlotEquippedId));
          return (0, Ot.jsxs)("button", {
            ref: Nt("section", tt.loadoutSlotKind),
            type: "button",
            className: Dt()("LoadoutKitSlot", {
              Selected: rt.slot === tt.loadoutSlotKind
            }),
            onClick: () => {
              Bt.selectSlot(tt.loadoutSlotKind)
            },
            children: [(0, Ot.jsx)("span", {
              className: "LoadoutKitIcon",
              children: St && (0, Ot.jsx)(bt, {
                itemName: St.loadoutOptionIcon
              })
            }), (0, Ot.jsxs)("span", {
              className: "LoadoutKitText",
              children: [(0, Ot.jsxs)("span", {
                className: "LoadoutKitTop",
                children: [(0, Ot.jsx)("span", {
                  className: "LoadoutKitLabel",
                  children: kt(Xr[tt.loadoutSlotKind])
                }), St && (0, Ot.jsx)(rr.e, {
                  owned: St.loadoutOptionOwnedTier,
                  total: St.loadoutOptionTiers.length
                })]
              }), (0, Ot.jsx)("span", {
                className: "LoadoutKitName",
                children: null === St || void 0 === St ? void 0 : St.loadoutOptionName
              })]
            })]
          }, tt.loadoutSlotKind)
        })), (0, Ot.jsx)(ur, {
          view: rt,
          controller: Bt
        })]
      })
    }

    function ur(tt) {
      let {
        view: rt,
        controller: Bt
      } = tt;
      const {
        t: kt
      } = (0, xt.B)(), St = rt.loadout, Nt = St.loadoutPerks.filter((tt => tt.loadoutPerkEquipped)), gt = hr();
      return (0, Ot.jsxs)("button", {
        ref: gt("section", "loadoutPerks"),
        type: "button",
        className: Dt()("LoadoutKitSlot", "LoadoutPerks", {
          Selected: "loadoutPerks" === rt.slot
        }),
        onClick: () => {
          Bt.selectSlot("loadoutPerks")
        },
        children: [(0, Ot.jsxs)("span", {
          className: "LoadoutKitTop",
          children: [(0, Ot.jsx)("span", {
            className: "LoadoutKitLabel",
            children: kt(Xr.loadoutPerks)
          }), (0, Ot.jsx)("span", {
            className: "LoadoutPerkCount",
            children: kt(`${jt}:loadoutPerkCount`, {
              equipped: String(Nt.length),
              max: String(St.loadoutMaxPerks)
            })
          })]
        }), (0, Ot.jsx)("span", {
          className: "LoadoutSockets",
          children: Array.from({
            length: St.loadoutMaxPerks
          }, ((tt, rt) => {
            const Bt = Nt[rt];
            return (0, Ot.jsxs)("span", {
              className: Dt()("LoadoutSocket", {
                Filled: Bt,
                Empty: !Bt
              }),
              children: [(0, Ot.jsx)("span", {
                className: "LoadoutSocketWell",
                children: Bt && (0, Ot.jsx)(bt, {
                  itemName: Bt.loadoutPerkIcon
                })
              }), (0, Ot.jsx)("span", {
                className: "LoadoutSocketName",
                children: Bt ? Bt.loadoutPerkName : kt(`${jt}:loadoutPerkSocketEmpty`)
              })]
            }, rt)
          }))
        })]
      })
    }

    function Jr(tt) {
      let {
        icon: rt,
        name: Bt,
        selected: kt,
        equipped: St,
        locked: Nt,
        ownedTier: gt,
        tiers: Lt,
        buttonRef: Yt,
        onSelect: Dt
      } = tt;
      const {
        t: dt
      } = (0, xt.B)();
      return (0, Ot.jsxs)(st, {
        icon: (0, Ot.jsx)(bt, {
          itemName: rt
        }),
        name: Bt,
        selected: kt,
        locked: Nt,
        buttonRef: Yt,
        onSelect: Dt,
        children: [St && (0, Ot.jsx)("span", {
          className: "BoardBadge",
          children: dt(`${jt}:loadoutEquippedBadge`)
        }), Nt && (0, Ot.jsx)("span", {
          className: "BoardBadge Muted",
          children: dt(`${jt}:loadoutLocked`)
        }), !Nt && (0, Ot.jsx)(rr.e, {
          owned: gt,
          total: Lt
        })]
      })
    }

    function Ar(tt) {
      let {
        view: rt,
        controller: Bt
      } = tt;
      const kt = rt.loadout,
        St = hr();
      if ("loadoutPerks" === rt.slot) return (0, Ot.jsx)("div", {
        className: "BoardTiles",
        children: kt.loadoutPerks.map((tt => (0, Ot.jsx)(Jr, {
          icon: tt.loadoutPerkIcon,
          name: tt.loadoutPerkName,
          selected: rt.selectedId === tt.loadoutPerkId,
          equipped: tt.loadoutPerkEquipped,
          locked: !tt.loadoutPerkOwned,
          ownedTier: 0,
          tiers: 0,
          buttonRef: St("iM", tt.loadoutPerkId),
          onSelect: () => {
            Bt.select(tt.loadoutPerkId)
          }
        }, tt.loadoutPerkId)))
      });
      const Nt = Nr(kt, rt.slot);
      return (0, Ot.jsx)("div", {
        className: "BoardTiles",
        children: Nt.loadoutSlotOptions.map((tt => (0, Ot.jsx)(Jr, {
          icon: tt.loadoutOptionIcon,
          name: tt.loadoutOptionName,
          selected: rt.selectedId === tt.loadoutOptionId,
          equipped: Nt.loadoutSlotEquippedId === tt.loadoutOptionId,
          locked: 0 === tt.loadoutOptionOwnedTier,
          ownedTier: tt.loadoutOptionOwnedTier,
          tiers: tt.loadoutOptionTiers.length,
          buttonRef: St("iM", tt.loadoutOptionId),
          onSelect: () => {
            Bt.select(tt.loadoutOptionId)
          }
        }, tt.loadoutOptionId)))
      })
    }

    function qr(tt) {
      let {
        loadout: rt
      } = tt;
      return (0, Ot.jsx)(Vt, {
        coins: rt.loadoutCoins,
        children: rt.loadoutHeldParts.filter((tt => tt.loadoutHeldPartAmount > 0)).map((tt => (0, Ot.jsx)(yt, {
          itemName: tt.loadoutHeldPartItem,
          amount: tt.loadoutHeldPartAmount
        }, tt.loadoutHeldPartCurrency)))
      })
    }

    function zr(tt) {
      let {
        controller: rt
      } = tt;
      const Bt = (0, dt.g)(Mr, rt.getSnapshot()),
        {
          t: kt
        } = (0, xt.B)();
      if (null === Bt.loadout) return null;
      const St = Bt.notice;
      return (0, Ot.jsx)(Pr, {
        view: Bt,
        onDismiss: rt.dismiss,
        children: (0, Ot.jsxs)(ct, {
          open: Bt.open,
          onDismiss: rt.dismiss,
          title: kt(`${jt}:loadoutTitle`),
          className: "ContainmentLoadoutPanel",
          headerExtra: (0, Ot.jsx)(qr, {
            loadout: Bt.loadout
          }),
          statusRefused: null === St || void 0 === St ? void 0 : St.loadoutNoticeRefused,
          status: (0, Ot.jsxs)(Ot.Fragment, {
            children: [(0, Ot.jsx)("span", {
              className: "LoadoutRadioBadge",
              children: kt(`${jt}:loadoutRadioBadge`)
            }), null !== St && kt(`${jt}:${St.loadoutNoticeKey}`, {
              name: St.loadoutNoticeName,
              tier: (0, tr.B)(St.loadoutNoticeTier),
              max: String(Bt.loadout.loadoutMaxPerks)
            })]
          }),
          children: [(0, Ot.jsx)(Tr, {
            view: Bt,
            controller: rt
          }), (0, Ot.jsx)(Ar, {
            view: Bt,
            controller: rt
          }), (0, Ot.jsx)(Vr, {
            view: Bt,
            controller: rt
          })]
        })
      })
    }

    function lr(tt, rt, Bt) {
      const kt = tt.locatorEntries.find((tt => tt.locatorEntryId === Bt));
      if (!kt) return null;
      const St = kt.locatorEntryName;
      if ("locatorDisarm" === rt) return kt.locatorEntryArmed ? {
        board: or(tt, null),
        notice: er("locatorNoticeDisarmed", St)
      } : null;
      if ("locatorArm" === rt) return kt.locatorEntryOwned && !kt.locatorEntryArmed ? {
        board: or(tt, Bt),
        notice: er("locatorNoticeArmed", St)
      } : null;
      if (kt.locatorEntryOwned || tt.locatorCoins < kt.locatorEntryPrice) return null;
      const Nt = or({
        ...tt,
        locatorCoins: tt.locatorCoins - kt.locatorEntryPrice
      }, Bt);
      return {
        board: {
          ...Nt,
          locatorEntries: Nt.locatorEntries.map((tt => tt.locatorEntryId === Bt ? {
            ...tt,
            locatorEntryOwned: !0
          } : tt))
        },
        notice: er("locatorNoticeBought", St)
      }
    }

    function or(tt, rt) {
      return {
        ...tt,
        locatorEntries: tt.locatorEntries.map((tt => {
          const Bt = tt.locatorEntryId === rt;
          return tt.locatorEntryArmed === Bt ? tt : {
            ...tt,
            locatorEntryArmed: Bt
          }
        }))
      }
    }

    function er(tt, rt) {
      return {
        locatorNoticeKey: tt,
        locatorNoticeRefused: !1,
        locatorNoticeName: rt
      }
    }
    const Hr = "containmentLocatorView";
    class vr extends Br {
      constructor(tt, rt, Bt, kt) {
        super(tt, rt, Bt, kt, ((tt, rt) => ({
          messageType: "containmentLocatorAction",
          data: {
            locatorAction: tt,
            locatorAnomalyId: rt
          }
        })), lr), this.snapshot = this.buildSnapshot()
      }
      messageOpens(tt) {
        return tt.locatorMessageOpens
      }
      messageNotice(tt) {
        return tt.locatorNotice
      }
      openingSelection(tt) {
        var rt;
        const Bt = tt.locatorEntries;
        return (null !== (rt = Bt.find((tt => tt.locatorEntryArmed))) && void 0 !== rt ? rt : Bt[0]).locatorEntryId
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
    const Ir = {
        locatorContained: `${jt}:locatorFlavourContained`,
        locatorEncountered: `${jt}:locatorFlavourEncountered`,
        locatorUnseen: `${jt}:locatorFlavourUnseen`
      },
      Gr = {
        codexAnyDifficulty: null,
        codexNormalOnly: `${jt}:locatorAttunedNormal`,
        codexHardOnly: `${jt}:locatorAttunedHard`
      };

    function Rr() {
      return (0, Ot.jsx)(Ot.Fragment, {
        children: Array.from({
          length: 5
        }, ((tt, rt) => (0, Ot.jsx)("span", {
          className: "LocatorFly",
          children: (0, Ot.jsx)("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
            alt: "",
            draggable: !1
          })
        }, rt)))
      })
    }

    function Er(tt) {
      let {
        entry: rt
      } = tt;
      const {
        t: Bt
      } = (0, xt.B)();
      return rt.locatorEntryArmed ? (0, Ot.jsx)("span", {
        className: "BoardBadge Armed",
        children: Bt(`${jt}:locatorArmedBadge`)
      }) : rt.locatorEntryOwned ? (0, Ot.jsx)("span", {
        className: "BoardBadge",
        children: Bt(`${jt}:locatorOwnedBadge`)
      }) : null
    }

    function tB(tt) {
      let {
        entry: rt,
        coins: Bt,
        inTile: kt = !1
      } = tt;
      return (0, Ot.jsx)(yt, {
        itemName: Pt,
        amount: rt.locatorEntryPrice,
        held: Bt,
        inTile: kt
      })
    }

    function rB(tt) {
      let {
        view: rt,
        controller: Bt,
        entry: kt
      } = tt;
      const {
        t: St
      } = (0, xt.B)(), Nt = kt.locatorEntryId, gt = rt.locators.locatorEntries.find((tt => tt.locatorEntryArmed && tt !== kt));
      return (0, Ot.jsxs)("div", {
        className: "BoardActions",
        children: [kt.locatorEntryArmed && (0, Ot.jsx)(Mt.X, {
          disabled: rt.pending,
          onClick: () => {
            Bt.act("locatorDisarm", Nt)
          },
          children: St(`${jt}:locatorDisarm`)
        }), kt.locatorEntryOwned && !kt.locatorEntryArmed && (0, Ot.jsx)(Mt.g, {
          disabled: rt.pending,
          onClick: () => {
            Bt.act("locatorArm", Nt)
          },
          children: St(`${jt}:locatorArm`)
        }), !kt.locatorEntryOwned && (0, Ot.jsxs)("div", {
          className: "LocatorBuy",
          children: [(0, Ot.jsx)(tB, {
            entry: kt,
            coins: rt.locators.locatorCoins
          }), (0, Ot.jsx)(Mt.l, {
            disabled: rt.locators.locatorCoins < kt.locatorEntryPrice || rt.pending,
            onClick: () => {
              Bt.act("locatorBuy", Nt)
            },
            children: St(`${jt}:locatorBuy`)
          })]
        }), gt && !kt.locatorEntryArmed && (0, Ot.jsx)("span", {
          className: "BoardHint",
          children: St(`${jt}:locatorReplacesHint`, {
            name: gt.locatorEntryName
          })
        })]
      })
    }

    function BB(tt) {
      let {
        entry: rt
      } = tt;
      return "locatorUnseen" === rt.locatorEntryStanding ? (0, Ot.jsx)(bt, {
        itemName: "Compass"
      }) : (0, Ot.jsx)(mt, {
        anomalyId: rt.locatorEntryId,
        caught: "locatorContained" === rt.locatorEntryStanding
      })
    }

    function kB(tt) {
      let {
        view: rt,
        controller: Bt,
        entry: kt
      } = tt;
      const {
        t: St
      } = (0, xt.B)(), Nt = Gr[kt.locatorEntryDifficulty];
      return (0, Ot.jsxs)("section", {
        className: "BoardDetail",
        children: [(0, Ot.jsxs)("div", {
          className: Dt()("LocatorLabel", {
            Armed: kt.locatorEntryArmed
          }),
          children: [(0, Ot.jsx)(Ct, {
            icon: (0, Ot.jsx)(BB, {
              entry: kt
            }),
            name: St(`${jt}:locatorName`, {
              name: kt.locatorEntryName
            }),
            children: (0, Ot.jsx)(Er, {
              entry: kt
            })
          }), (0, Ot.jsx)("p", {
            className: "BoardDescription",
            children: St(kt.locatorEntryArmed ? `${jt}:locatorFlavourArmed` : Ir[kt.locatorEntryStanding])
          }), null !== Nt && (0, Ot.jsx)("p", {
            className: "LocatorAttuned",
            children: St(Nt)
          }), (0, Ot.jsx)("p", {
            className: "BoardDescription LocatorUsage",
            children: St(`${jt}:locatorUsage`)
          })]
        }), (0, Ot.jsx)(rB, {
          view: rt,
          controller: Bt,
          entry: kt
        })]
      })
    }

    function SB(tt) {
      let {
        controller: rt
      } = tt;
      const Bt = (0, dt.g)(Hr, rt.getSnapshot()),
        {
          t: kt
        } = (0, xt.B)(),
        St = Bt.locators;
      if (null === St) return null;
      const Nt = St.locatorEntries.find((tt => tt.locatorEntryId === Bt.selectedId)),
        gt = Bt.notice;
      return (0, Ot.jsxs)(ct, {
        open: Bt.open,
        onDismiss: rt.dismiss,
        title: kt(`${jt}:locatorTitle`),
        className: "ContainmentLocatorPanel",
        decor: (0, Ot.jsx)(Rr, {}),
        headerExtra: (0, Ot.jsx)(Vt, {
          coins: St.locatorCoins
        }),
        statusRefused: null === gt || void 0 === gt ? void 0 : gt.locatorNoticeRefused,
        status: (0, Ot.jsxs)(Ot.Fragment, {
          children: [(0, Ot.jsx)("span", {
            className: "LocatorKeeperBadge",
            children: kt(`${jt}:locatorKeeperName`)
          }), null !== gt && kt(`${jt}:${gt.locatorNoticeKey}`, {
            name: gt.locatorNoticeName
          })]
        }),
        children: [(0, Ot.jsx)("div", {
          className: "BoardTiles",
          children: St.locatorEntries.map((tt => (0, Ot.jsxs)(st, {
            icon: (0, Ot.jsx)(BB, {
              entry: tt
            }),
            name: tt.locatorEntryName,
            selected: tt === Nt,
            locked: !1,
            className: Dt()("LocatorTag", {
              Armed: tt.locatorEntryArmed
            }),
            onSelect: () => {
              rt.select(tt.locatorEntryId)
            },
            children: [(0, Ot.jsx)(Er, {
              entry: tt
            }), !tt.locatorEntryOwned && (0, Ot.jsx)(tB, {
              entry: tt,
              coins: St.locatorCoins,
              inTile: !0
            })]
          }, tt.locatorEntryId)))
        }), (0, Ot.jsx)(kB, {
          view: Bt,
          controller: rt,
          entry: Nt
        })]
      })
    }

    function NB(tt) {
      let {
        loadout: rt,
        codex: Bt,
        locator: kt
      } = tt;
      return (0, Ot.jsxs)(Ot.Fragment, {
        children: [(0, Ot.jsx)(zr, {
          controller: rt
        }), (0, Ot.jsx)(Et, {
          controller: Bt
        }), (0, Ot.jsx)(SB, {
          controller: kt
        })]
      })
    }
    var gB = Bt(45343);
    class LB {
      constructor(tt) {
        this.sendMessageToServer = tt, this.replyTimer = null, this.listeners = new Set
      }
      isPending() {
        return null !== this.replyTimer
      }
      send(tt, rt) {
        return !this.isPending() && (this.replyTimer = setTimeout((() => {
          this.replyTimer = null, rt(), this.notify()
        }), gB.e), this.sendMessageToServer(tt), this.notify(), !0)
      }
      settle() {
        return null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null, !0)
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
      dispose() {
        this.settle(), this.listeners.clear()
      }
      notify() {
        for (const tt of this.listeners) tt()
      }
    }
    var YB = Bt(65557);
    const DB = new Map([
      ["npc_general", fr],
      ["npc_tentacle_guy", YB]
    ]);

    function dB(tt) {
      const rt = DB.get(tt);
      if (void 0 === rt) return null;
      const Bt = document.createElement("img");
      return Bt.src = rt, Bt.alt = "", Bt.draggable = !1, Bt.style.imageRendering = "pixelated", Bt
    }
    const xB = function() {
      let tt, rt = !1,
        Bt = null,
        Yt = null;
      const Dt = [],
        dt = tt => {
          for (const rt of Dt) rt !== tt && rt.close();
          (0, Lt.F)()
        },
        xt = tt => {
          tt && (0, Lt.r)()
        },
        nt = new LB((rt => {
          tt.sendMessageToServer(rt.messageType, rt.data)
        })),
        Ut = new ir((tt => {
          gt.g.Fx(Mr, tt, !0)
        }), dt, xt, nt),
        Mt = new Jt((tt => {
          gt.g.Fx(ut, tt, !0)
        }), dt, xt),
        it = new vr((tt => {
          gt.g.Fx(Hr, tt, !0)
        }), dt, xt, nt);
      Dt.push(Ut, Mt, it);
      return {
        onCreate: rt => {
          tt = rt, Bt = (0, Lt.R)(null, {
            content: (0, kt.createElement)(NB, {
              loadout: Ut,
              codex: Mt,
              locator: it
            }),
            onClose: () => {
              for (const tt of Dt) tt.close()
            }
          }), Yt = (0, Nt.f)(dB)
        },
        onReceivedMessageFromServer: (tt, rt) => {
          "containmentLoadout" === tt ? Ut.rn(rt) : "containmentLoadoutClose" === tt ? Ut.isOpen() && (Ut.close(), (0, Lt.p)()) : "containmentCodex" === tt ? Mt.rn(rt) : "containmentLocator" === tt && it.rn(rt)
        },
        kn: () => {
          rt || St.e.get("loadingOverlayVisible") || (rt = !0, tt.sendMessageToServer("containmentEntered", null))
        },
        onClose: () => {
          var tt, rt;
          null === (tt = Bt) || void 0 === tt || tt(), Bt = null, null === (rt = Yt) || void 0 === rt || rt(), Yt = null;
          for (const Bt of Dt) Bt.dispose();
          nt.dispose()
        }
      }
    }
  },
  39123: (tt, rt, Bt) => {
    Bt.d(rt, {
      C: () => st,
      F: () => ut,
      d: () => Yt,
      e: () => bt,
      f: () => Lt,
      g: () => pt,
      j: () => Pt,
      k: () => wt,
      m: () => Ft,
      q: () => yt,
      s: () => jt,
      t: () => Ct,
      u: () => Vt,
      y: () => Tt
    });
    var kt = Bt(31);
    const St = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      Nt = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      gt = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      Lt = Nt.filter((tt => "docsButton" !== tt)),
      Yt = gt.filter((tt => "aiHelperButton" !== tt)),
      Dt = "codeEditorTutorials",
      dt = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      xt = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let nt = null,
      Ut = null;
    const Mt = new Set,
      it = new Set;
    let Wt = null;
    const ft = new Set,
      Kt = new Set;

    function Zt() {
      Kt.forEach((tt => {
        tt()
      }))
    }

    function Xt() {
      if (!nt) {
        const tt = kt.i.getItem(Dt);
        nt = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof tt && null !== tt ? tt : {}
        }
      }
      return nt
    }

    function Qt(tt) {
      const rt = Xt();
      rt[tt] || (nt = {
        ...rt,
        [tt]: !0
      }, kt.i.setItem(Dt, nt))
    }

    function wt(tt) {
      return "docsOverview" === tt ? Nt : "aiHelperOverview" === tt ? gt : Ut ? St[Ut] : []
    }

    function ht(tt) {
      return ("worldCodeButton" !== tt || !Xt().worldCodeIntroShown) && !ft.has(tt)
    }

    function Ot(tt) {
      var rt;
      return (null === (rt = Wt) || void 0 === rt ? void 0 : rt.name) === tt ? Wt.stepsDone : Mt
    }

    function jt(tt, rt) {
      if (! function(tt) {
          return Wt ? Wt.name === tt : "welcome" === tt
        }(tt) || !ht(rt) || Ot(tt).has(rt)) return !1;
      if (Wt) return !0;
      const Bt = dt[rt];
      return Bt ? !Xt()[Bt] || it.has(rt) : !Xt()[xt[tt]]
    }

    function Pt(tt) {
      var rt;
      return null !== (rt = wt(tt).find((rt => jt(tt, rt)))) && void 0 !== rt ? rt : null
    }

    function ct(tt) {
      var rt;
      Qt(xt[tt]), (null === (rt = Wt) || void 0 === rt ? void 0 : rt.name) === tt && (Wt = null)
    }

    function bt(tt) {
      const rt = (Wt ? [Wt.name] : ["welcome", "docsOverview"]).find((rt => Pt(rt) === tt));
      if (!rt) return;
      Ot(rt).add(tt);
      const Bt = dt[tt];
      Bt && (Qt(Bt), Wt || it.add(tt)), null === Pt(rt) && ct(rt), Zt()
    }

    function mt(tt, rt) {
      const Bt = wt(tt),
        kt = Ot(tt);
      for (let St = Bt.indexOf(rt) - 1; St >= 0; St--)
        if (kt.has(Bt[St]) && ht(Bt[St])) return Bt[St];
      return null
    }

    function yt(tt, rt) {
      return null !== mt(tt, rt)
    }

    function Ft(tt, rt) {
      const Bt = mt(tt, rt);
      Bt && (Ot(tt).delete(Bt), Zt())
    }

    function pt(tt) {
      ct(tt), "welcome" === tt && wt("welcome").forEach((tt => {
        const rt = dt[tt];
        rt && Qt(rt)
      })), Zt()
    }

    function st(tt) {
      Wt = {
        name: tt,
        stepsDone: new Set
      }, Zt()
    }

    function Ct() {
      (Wt || 0 !== Mt.size || 0 !== it.size) && (Wt = null, Mt.clear(), it.clear(), Zt())
    }

    function Vt(tt, rt) {
      const Bt = rt ? tt : Ut === tt ? null : Ut;
      Bt !== Ut && (Ut = Bt, Zt())
    }

    function Tt(tt, rt) {
      ft.has(tt) === rt && (rt ? ft.delete(tt) : ft.add(tt), Zt())
    }

    function ut(tt) {
      return Kt.add(tt), () => {
        Kt.delete(tt)
      }
    }
  },
  65419: (tt, rt, Bt) => {
    var kt = {
      "./breach-zero-uncaught.webp": 65421,
      "./breach-zero.webp": 65428,
      "./brood-father-uncaught.webp": 65436,
      "./brood-father.webp": 65444,
      "./carousel-uncaught.webp": 65453,
      "./carousel.webp": 65455,
      "./deadlock-uncaught.webp": 65463,
      "./deadlock.webp": 65470,
      "./doom-warlord-uncaught.webp": 65475,
      "./doom-warlord.webp": 65478,
      "./frost-revenant-uncaught.webp": 65485,
      "./frost-revenant.webp": 65489,
      "./hollow-choir-uncaught.webp": 65498,
      "./hollow-choir.webp": 65504,
      "./magma-warden-uncaught.webp": 65513,
      "./magma-warden.webp": 65517,
      "./patient-zero-uncaught.webp": 65526,
      "./patient-zero.webp": 65535,
      "./siege-engine-uncaught.webp": 65538,
      "./siege-engine.webp": 65543,
      "./warp-stalker-uncaught.webp": 65548,
      "./warp-stalker.webp": 65550
    };

    function St(tt) {
      var rt = Nt(tt);
      return Bt(rt)
    }

    function Nt(tt) {
      if (!Bt.o(kt, tt)) {
        var rt = new Error("Cannot find module '" + tt + "'");
        throw rt.code = "MODULE_NOT_FOUND", rt
      }
      return kt[tt]
    }
    St.keys = function() {
      return Object.keys(kt)
    }, St.resolve = Nt, tt.exports = St, St.id = 65419
  },
  65421: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
  },
  65428: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
  },
  65436: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
  },
  65444: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/brood-father.e48391955a574c1155fa.webp"
  },
  65453: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
  },
  65455: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
  },
  65463: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
  },
  65470: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
  },
  65475: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
  },
  65478: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
  },
  65485: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
  },
  65489: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
  },
  65498: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
  },
  65504: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/hollow-choir.05f9c51994aecece852a.webp"
  },
  65513: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/magma-warden-uncaught.5308736fbb8a503cdfc7.webp"
  },
  65517: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/magma-warden.cc4302a49a39ae962a31.webp"
  },
  65526: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/patient-zero-uncaught.1f9ec012a14c4dbdcc8f.webp"
  },
  65535: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/patient-zero.cc76984bb20e9f9ace76.webp"
  },
  65538: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/siege-engine-uncaught.88e0ad7fec37ba2b4a2e.webp"
  },
  65543: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/siege-engine.b2e2382e415f4ae470ac.webp"
  },
  65548: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/warp-stalker-uncaught.c3b1b82ecb18446b71b0.webp"
  },
  65550: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/warp-stalker.851972c629601b668aa7.webp"
  },
  65557: tt => {
    tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);