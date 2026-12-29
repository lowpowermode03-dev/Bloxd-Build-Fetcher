export const id = 17;
export const ids = [17];
export const modules = {
  66256: (hh, bh, Bh) => {
    var xh = {
      "./breach-zero-uncaught.webp": 66261,
      "./breach-zero.webp": 66264,
      "./brood-father-uncaught.webp": 66270,
      "./brood-father.webp": 66273,
      "./carousel-uncaught.webp": 66278,
      "./carousel.webp": 66283,
      "./deadlock-uncaught.webp": 66292,
      "./deadlock.webp": 66301,
      "./doom-warlord-uncaught.webp": 66310,
      "./doom-warlord.webp": 66314,
      "./frost-revenant-uncaught.webp": 66319,
      "./frost-revenant.webp": 66326,
      "./hollow-choir-uncaught.webp": 66328,
      "./hollow-choir.webp": 66330,
      "./magma-warden-uncaught.webp": 66333,
      "./magma-warden.webp": 66339,
      "./patient-zero-uncaught.webp": 66343,
      "./patient-zero.webp": 66350,
      "./siege-engine-uncaught.webp": 66357,
      "./siege-engine.webp": 66362,
      "./warp-stalker-uncaught.webp": 66365,
      "./warp-stalker.webp": 66369
    };

    function Vh(hh) {
      var bh = kh(hh);
      return Bh(bh)
    }

    function kh(hh) {
      if (!Bh.o(xh, hh)) {
        var bh = new Error("Cannot find module '" + hh + "'");
        throw bh.code = "MODULE_NOT_FOUND", bh
      }
      return xh[hh]
    }
    Vh.keys = function() {
      return Object.keys(xh)
    }, Vh.resolve = kh, hh.exports = Vh, Vh.id = 66256
  },
  39816: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Oh
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(1364);

    function Oh(hh) {
      let {
        owned: bh,
        total: Bh
      } = hh;
      return Bh <= 1 ? null : (0, kh.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: Bh
        }, ((hh, Bh) => (0, kh.jsx)("span", {
          className: Vh()("TierPip", {
            Filled: Bh < bh
          })
        }, Bh)))
      })
    }
  },
  39538: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Yh,
      e: () => Ch,
      h: () => ih,
      k: () => Hh
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(52),
      Oh = Bh(66),
      vh = Bh(1824),
      Zh = Bh(1924),
      Rh = Bh(1815),
      nh = Bh(1559),
      oh = Bh(1467),
      Wh = Bh(39541),
      Th = Bh(1364);

    function Hh(hh) {
      const [bh, Bh] = (0, kh.useState)((() => (0, Wh.p)(hh)));
      return (0, kh.useEffect)((() => (Bh((0, Wh.p)(hh)), (0, Wh.R)((() => {
        Bh((0, Wh.p)(hh))
      })))), [hh]), bh
    }

    function th(hh, bh) {
      "function" === typeof hh ? hh(bh) : hh && (hh.current = bh)
    }

    function fh(hh) {
      let {
        tutorial: bh,
        step: Bh,
        enabled: xh = !0
      } = hh;
      const Vh = Hh(bh);
      return xh && Vh === Bh
    }

    function Xh(hh, bh) {
      const Bh = (0, Wh.r)(hh),
        xh = Bh.indexOf(bh);
      return !Bh.slice(xh + 1).some((bh => (0, Wh.A)(hh, bh)))
    }

    function Kh(hh, bh, Bh, xh) {
      let {
        tutorial: Vh,
        step: kh,
        waitForClick: Oh = !1,
        onPrevious: vh
      } = hh;
      const Zh = bh && (0, Wh.y)(Vh, kh),
        Rh = bh && !Xh(Vh, kh),
        oh = Oh ? xh : Bh;
      let Th = null;
      Zh ? Th = () => {
        null === vh || void 0 === vh || vh(), (0, Wh.v)(Vh, kh)
      } : Rh && (Th = () => {
        (0, Wh.m)(Vh)
      }), (0, nh.t)("popup", null !== oh && void 0 !== oh ? oh : Bh, Th, bh && null !== oh, null, Zh ? void 0 : "controller:menusSkipTutorial")
    }

    function mh(hh) {
      let {
        tutorial: bh,
        step: Bh,
        text: xh,
        waitForClick: Vh = !1,
        onPrevious: kh
      } = hh;
      const {
        t: Oh
      } = (0, oh.D)(), vh = Xh(bh, Bh);
      return (0, Th.jsxs)(Th.Fragment, {
        children: [(0, Th.jsx)("div", {
          className: "TutorialStepText",
          children: xh
        }), (0, Th.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, Wh.y)(bh, Bh) && (0, Th.jsx)(Zh.f, {
            className: "TutorialStepButton",
            onClick: () => {
              null === kh || void 0 === kh || kh(), (0, Wh.v)(bh, Bh)
            },
            children: Oh("tutorial:back")
          }), !Vh && (0, Th.jsx)(Zh.c, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, Wh.h)(Bh)
            },
            padDefaultFocus: !0,
            children: Oh(vh ? "tutorial:done" : "tutorial:next")
          }), !vh && (0, Th.jsx)(Zh.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, Wh.m)(bh)
            },
            children: Oh("tutorial:skip")
          })]
        })]
      })
    }
    const wh = 6;

    function lh(hh) {
      let {
        rect: bh,
        margin: Bh
      } = hh;
      const xh = Math.max(0, bh.top - Bh),
        Vh = bh.bottom + Bh,
        kh = Math.max(0, bh.left - Bh),
        Oh = bh.right + Bh;
      return (0, Th.jsxs)(Th.Fragment, {
        children: [(0, Th.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: xh
          }
        }), (0, Th.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Vh,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, Th.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: xh,
            left: 0,
            width: kh,
            height: Vh - xh
          }
        }), (0, Th.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: xh,
            left: Oh,
            right: 0,
            height: Vh - xh
          }
        })]
      })
    }

    function Ch(hh) {
      let {
        target: bh,
        placement: Bh,
        boxRef: xh,
        className: Zh,
        spotlight: nh = !0,
        spotlightMargin: oh = wh,
        children: Wh
      } = hh;
      const {
        getArrowProps: Hh,
        getTooltipProps: th,
        setTooltipRef: fh,
        setTriggerRef: Xh,
        update: Kh
      } = (0, vh.d)({
        placement: Bh,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, oh]
      });
      (0, kh.useLayoutEffect)((() => {
        Xh(bh)
      }), [bh, Xh]);
      const mh = function(hh, bh) {
        const [Bh, xh] = (0, kh.useState)(null);
        return (0, kh.useEffect)((() => {
          if (!bh || !hh) return void xh(null);
          let Bh = 0,
            Vh = null;
          const kh = () => {
            const bh = hh.getBoundingClientRect();
            Vh && bh.left === Vh.left && bh.top === Vh.top && bh.width === Vh.width && bh.height === Vh.height || (Vh = bh, xh(bh)), Bh = requestAnimationFrame(kh)
          };
          return kh(), () => {
            cancelAnimationFrame(Bh)
          }
        }), [hh, bh]), Bh
      }(bh, nh);
      (0, kh.useEffect)((() => {
        null === Kh || void 0 === Kh || Kh()
      }), [mh, Kh]), (0, kh.useEffect)((() => {
        if (nh || !bh || !Kh) return;
        const hh = new ResizeObserver((() => {
          Kh()
        }));
        return hh.observe(bh), bh.parentElement && hh.observe(bh.parentElement), () => {
          hh.disconnect()
        }
      }), [bh, nh, Kh]), (0, kh.useEffect)((() => {
        nh && (null === bh || void 0 === bh || bh.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [bh, nh]);
      const Ch = (0, kh.useCallback)((hh => {
        fh(hh), xh && (xh.current = hh)
      }), [fh, xh]);
      return (0, Oh.createPortal)((0, Th.jsxs)(Th.Fragment, {
        children: [mh && (0, Th.jsx)(lh, {
          rect: mh,
          margin: oh
        }), (0, Th.jsxs)("div", {
          ref: Ch,
          ...th({
            className: Vh()("tooltip-container SmallTextLight TutorialStep", Zh)
          }),
          children: [Wh, (0, Th.jsx)("div", {
            ...Hh({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, Rh.j)())
    }
    const ih = (0, kh.forwardRef)((function(hh, bh) {
      let {
        placement: Bh = "right",
        children: xh,
        ...Vh
      } = hh;
      const Oh = fh(Vh),
        vh = (0, kh.useRef)(null),
        Zh = (0, kh.useRef)(null);
      Kh(Vh, Oh, vh, Zh);
      const [Rh, nh] = (0, kh.useState)(null), oh = xh.ref, Wh = (0, kh.useCallback)((hh => {
        Zh.current = hh, nh(hh), th(bh, hh), th(oh, hh)
      }), [bh, oh]);
      return (0, Th.jsxs)(Th.Fragment, {
        children: [(0, kh.cloneElement)(xh, {
          ref: Wh
        }), Oh && (0, Th.jsx)(Ch, {
          target: Rh,
          placement: Bh,
          boxRef: vh,
          children: (0, Th.jsx)(mh, {
            ...Vh
          })
        })]
      })
    }));

    function Yh(hh) {
      const bh = fh(hh),
        Bh = (0, kh.useRef)(null);
      return Kh(hh, bh, Bh, null), bh ? (0, Oh.createPortal)((0, Th.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, Th.jsx)("div", {
          ref: Bh,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, Th.jsx)(mh, {
            ...hh
          })
        })
      }), (0, Rh.j)()) : null
    }
  },
  66376: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => xh
    });
    class xh {
      constructor(hh, bh, Bh) {
        this.OW = hh, this.beforeOpen = bh, this.afterClose = Bh, this.open = !1, this.UH = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.UH && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(hh) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(hh)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.UH = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.UH || (this.snapshot = this.buildSnapshot(), this.OW(this.snapshot))
      }
    }
  },
  66252: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      default: () => nB
    });
    var xh = Bh(52);
    var Vh = Bh(19),
      kh = Bh(2796),
      Oh = Bh(23),
      vh = Bh(4905),
      Zh = Bh(1326),
      Rh = Bh.n(Zh),
      nh = Bh(1910),
      oh = Bh(1467),
      Wh = Bh(7498),
      Th = Bh(1941),
      Hh = Bh(1924),
      th = Bh(2802),
      fh = Bh(1815),
      Xh = Bh(2601),
      Kh = Bh(2706),
      mh = Bh(119);
    const wh = Bh(66256),
      lh = Object.fromEntries(wh.keys().map((hh => [hh.replace(/^\.\/(.*)\.webp$/, "$1"), wh(hh)]))),
      Ch = new Set;

    function ih(hh, bh) {
      const Bh = bh ? hh : `${hh}-uncaught`,
        xh = (0, mh.c)(lh, Bh);
      return void 0 !== xh || Ch.has(Bh) || (Ch.add(Bh), console.warn(`Containment Breach has no mugshot ${Bh}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), xh
    }
    var Yh = Bh(1364);
    const Qh = "containmentBreach",
      Lh = "Gold Coin";

    function ph(hh) {
      let {
        open: bh,
        onDismiss: Bh,
        title: xh,
        className: Vh,
        decor: kh,
        headerExtra: Oh,
        status: vh,
        statusRefused: Zh = !1,
        children: nh
      } = hh;
      const oh = `${Vh}Title`;
      return (0, Yh.jsx)(Wh.c, {
        show: bh,
        close: Bh,
        togglePointerLock: !1,
        className: "ContainmentBoardOverlay",
        children: (0, Yh.jsxs)("section", {
          className: Rh()("ContainmentBoardPanel", Vh),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": oh,
          children: [kh && (0, Yh.jsx)("div", {
            className: "BoardDecor",
            "aria-hidden": "true",
            children: kh
          }), (0, Yh.jsxs)("header", {
            className: "BoardHeader",
            children: [(0, Yh.jsx)("h2", {
              id: oh,
              className: "VisuallyHidden",
              children: xh
            }), Oh, (0, Yh.jsx)(Hh.j, {
              onClick: Bh
            })]
          }), (0, Yh.jsx)("div", {
            className: "BoardBody",
            children: nh
          }), void 0 !== vh && (0, Yh.jsx)("footer", {
            className: Rh()("BoardStatus", {
              Refused: Zh
            }),
            children: vh
          })]
        })
      })
    }

    function dh(hh) {
      let {
        itemName: bh
      } = hh;
      return (0, Yh.jsx)(th.e, {
        itemName: bh,
        amount: 0
      })
    }

    function Ih(hh) {
      let {
        anomalyId: bh,
        caught: Bh
      } = hh;
      const Vh = (0, xh.useRef)(null);
      return (0, Th.b)(Vh, !Bh), (0, Yh.jsx)("span", {
        ref: Vh,
        className: Rh()("BoardMugshot", {
          Uncaught: !Bh
        }),
        children: (0, Yh.jsx)("img", {
          src: ih(bh, Bh),
          alt: "",
          draggable: !1
        })
      })
    }

    function Jh(hh) {
      let {
        itemName: bh,
        amount: Bh,
        held: xh,
        inTile: Vh = !1
      } = hh;
      return (0, Yh.jsx)(fh.f, {
        delayShow: 200,
        hoverOnly: Vh,
        placement: "top",
        tooltipClassName: "BoardChipTooltipBox",
        tooltipInner: (0, Yh.jsx)(ah, {
          itemName: bh,
          amount: Bh,
          held: xh
        }),
        children: (0, Yh.jsxs)("span", {
          className: Rh()("BoardChip", {
            Short: void 0 !== xh && xh < Bh
          }),
          children: [(0, Yh.jsx)("span", {
            className: "BoardChipIcon",
            children: (0, Yh.jsx)(dh, {
              itemName: bh
            })
          }), Bh.toLocaleString()]
        })
      })
    }
    const Sh = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;

    function ah(hh) {
      var bh;
      let {
        itemName: Bh,
        amount: xh,
        held: Vh
      } = hh;
      const {
        t: kh
      } = (0, oh.D)(), Oh = (0, Kh.j)("itemInfo", (hh => hh[Bh])), {
        lore: vh,
        droppedBy: Zh
      } = function(hh) {
        if ("string" !== typeof hh) return {
          lore: hh,
          droppedBy: null
        };
        const bh = Sh.exec(hh);
        return null === bh ? {
          lore: hh,
          droppedBy: null
        } : {
          lore: "" === bh[1] ? void 0 : bh[1],
          droppedBy: bh[2]
        }
      }(null === Oh || void 0 === Oh ? void 0 : Oh.description);
      return (0, Yh.jsxs)("div", {
        className: "BoardChipTooltip",
        children: [(0, Yh.jsxs)("div", {
          className: "BoardChipTooltipHeader",
          children: [(0, Yh.jsx)("span", {
            className: "BoardChipTooltipIcon",
            children: (0, Yh.jsx)(dh, {
              itemName: Bh
            })
          }), (0, Yh.jsx)(Xh.c, {
            text: null !== (bh = null === Oh || void 0 === Oh ? void 0 : Oh.displayName) && void 0 !== bh ? bh : Bh,
            className: "BoardChipTooltipName"
          })]
        }), (void 0 !== vh || null !== Zh) && (0, Yh.jsxs)("div", {
          className: "BoardChipTooltipBody",
          children: [void 0 !== vh && (0, Yh.jsx)(Xh.c, {
            text: vh,
            className: "BoardChipTooltipDescription"
          }), null !== Zh && (0, Yh.jsxs)("span", {
            className: "BoardChipTooltipSource",
            children: [(0, Yh.jsx)("span", {
              className: "BoardChipTooltipLabel",
              children: kh(`${Qh}:chipDroppedBy`)
            }), Zh]
          })]
        }), void 0 !== Vh && (0, Yh.jsxs)("div", {
          className: Rh()("BoardChipTooltipHeld", {
            Short: Vh < xh
          }),
          children: [(0, Yh.jsx)("span", {
            className: "BoardChipTooltipLabel",
            children: kh(`${Qh}:chipYouHave`)
          }), (0, Yh.jsxs)("span", {
            className: "BoardChipTooltipCount",
            children: [(0, Yh.jsx)("span", {
              className: "BoardChipTooltipHeldAmount",
              children: Vh.toLocaleString()
            }), ` / ${xh.toLocaleString()}`]
          }), (0, Yh.jsx)("span", {
            className: "BoardChipTooltipMeter",
            children: (0, Yh.jsx)("span", {
              style: {
                width: (xh > 0 ? 100 * Math.min(1, Vh / xh) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function Nh(hh) {
      let {
        icon: bh,
        name: Bh,
        selected: xh,
        locked: Vh,
        className: kh,
        buttonRef: Oh,
        onSelect: vh,
        children: Zh
      } = hh;
      return (0, Yh.jsxs)("button", {
        ref: Oh,
        type: "button",
        className: Rh()("BoardTile", kh, {
          Selected: xh,
          Locked: Vh
        }),
        onClick: vh,
        children: [(0, Yh.jsx)("span", {
          className: "BoardTileIcon",
          children: bh
        }), (0, Yh.jsx)("span", {
          className: "BoardTileName",
          children: Bh
        }), Zh]
      })
    }

    function gh(hh) {
      let {
        icon: bh,
        name: Bh,
        children: xh
      } = hh;
      return (0, Yh.jsxs)("header", {
        className: "BoardDetailHeader",
        children: [(0, Yh.jsx)("span", {
          className: "BoardDetailIcon",
          children: bh
        }), (0, Yh.jsxs)("div", {
          className: "BoardDetailHeading",
          children: [(0, Yh.jsx)("h3", {
            children: Bh
          }), (0, Yh.jsx)("span", {
            className: "BoardDetailStatus",
            children: xh
          })]
        })]
      })
    }

    function Fh(hh) {
      let {
        coins: bh,
        children: Bh
      } = hh;
      return (0, Yh.jsxs)("div", {
        className: "BoardWallet",
        children: [(0, Yh.jsx)(Jh, {
          itemName: Lh,
          amount: bh
        }), Bh]
      })
    }
    var sh = Bh(66376);
    const qh = "containmentCodexView";
    class zh extends sh.e {
      constructor() {
        super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = hh => {
          this.selectedId = hh, this.emit()
        }
      }
      QW(hh) {
        this.entries = hh.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
      }
      buildSnapshot() {
        return {
          open: this.open,
          entries: this.entries,
          selectedId: this.selectedId
        }
      }
    }
    const ch = {
        codexAnyDifficulty: `${Qh}:codexNeedsAny`,
        codexNormalOnly: `${Qh}:codexNeedsNormal`,
        codexHardOnly: `${Qh}:codexNeedsHard`
      },
      Dh = {
        codexContained: "Contained",
        codexEncountered: "Sighted",
        codexUnidentified: "Unknown"
      },
      jh = {
        codexContained: `${Qh}:codexContainedBadge`,
        codexEncountered: `${Qh}:codexEncounteredBadge`,
        codexUnidentified: `${Qh}:codexUnidentifiedBadge`
      },
      eh = ["94%", "81%", "88%", "46%", "72%"];

    function Gh(hh) {
      let {
        entry: bh
      } = hh;
      const {
        t: Bh
      } = (0, oh.D)();
      return (0, Yh.jsx)("span", {
        className: Rh()("BoardBadge", Dh[bh.codexEntryState]),
        children: Bh(jh[bh.codexEntryState])
      })
    }

    function yh(hh) {
      const {
        t: bh
      } = (0, oh.D)();
      return "codexUnidentified" === hh.codexEntryState ? bh(`${Qh}:codexUnidentifiedName`) : hh.codexEntryName
    }

    function Ph(hh) {
      let {
        entry: bh
      } = hh;
      return "codexUnidentified" === bh.codexEntryState ? (0, Yh.jsx)(dh, {
        itemName: "Book"
      }) : (0, Yh.jsxs)("span", {
        className: "CodexPhoto",
        children: [(0, Yh.jsx)(Ih, {
          anomalyId: bh.codexEntryId,
          caught: "codexContained" === bh.codexEntryState
        }), (0, Yh.jsx)("img", {
          className: "CodexPaperclip",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        })]
      })
    }

    function rh(hh) {
      let {
        entry: bh,
        selected: Bh,
        onSelect: xh
      } = hh;
      const Vh = "codexUnidentified" === bh.codexEntryState;
      return (0, Yh.jsxs)(Nh, {
        icon: (0, Yh.jsx)(Ph, {
          entry: bh
        }),
        name: yh(bh),
        selected: Bh,
        locked: Vh,
        className: Rh()("CodexFolder", Dh[bh.codexEntryState]),
        onSelect: () => {
          xh(bh.codexEntryId)
        },
        children: [!Vh && (0, Yh.jsx)(Gh, {
          entry: bh
        }), Vh && (0, Yh.jsx)("img", {
          className: "CodexSeal",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        })]
      })
    }

    function Uh(hh) {
      let {
        count: bh
      } = hh;
      const Bh = [];
      for (let xh = Math.min(bh, 25); xh > 0; xh -= 5) Bh.push(Math.min(xh, 5));
      return (0, Yh.jsx)("span", {
        className: "CodexTallyMarks",
        "aria-hidden": "true",
        children: Bh.map(((hh, bh) => (0, Yh.jsx)("span", {
          className: Rh()("CodexTallyGroup", {
            Gate: 5 === hh
          }),
          children: Array.from({
            length: Math.min(hh, 4)
          }, ((hh, bh) => (0, Yh.jsx)("span", {
            className: "CodexTallyMark"
          }, bh)))
        }, bh)))
      })
    }

    function Ah(hh) {
      let {
        contained: bh,
        total: Bh
      } = hh;
      const {
        t: xh
      } = (0, oh.D)();
      return (0, Yh.jsxs)("div", {
        className: "CodexProgress",
        children: [xh(`${Qh}:codexProgress`, {
          contained: String(bh),
          total: String(Bh)
        }), (0, Yh.jsx)("span", {
          className: "CodexProgressMeter",
          children: (0, Yh.jsx)("span", {
            style: {
              width: bh / Bh * 100 + "%"
            }
          })
        })]
      })
    }

    function Mh(hh) {
      let {
        entry: bh,
        fileNumber: Bh
      } = hh;
      const {
        t: xh
      } = (0, oh.D)(), Vh = "codexContained" === bh.codexEntryState;
      return (0, Yh.jsx)("section", {
        className: "BoardDetail",
        children: (0, Yh.jsxs)("article", {
          className: Rh()("CodexDossier", Dh[bh.codexEntryState]),
          children: [(0, Yh.jsx)("span", {
            className: "CodexFileNumber",
            children: xh(`${Qh}:codexFileNumber`, {
              number: String(Bh).padStart(3, "0")
            })
          }), (0, Yh.jsx)(gh, {
            icon: (0, Yh.jsx)(Ph, {
              entry: bh
            }),
            name: yh(bh),
            children: (0, Yh.jsx)(Gh, {
              entry: bh
            })
          }), Vh && (0, Yh.jsxs)(Yh.Fragment, {
            children: [(0, Yh.jsx)("p", {
              className: "BoardDescription",
              children: bh.codexEntryLore
            }), (0, Yh.jsxs)("p", {
              className: "CodexTally",
              children: [xh(`${Qh}:codexContainments`, {
                count: String(bh.codexEntryContainedCount)
              }), (0, Yh.jsx)(Uh, {
                count: bh.codexEntryContainedCount
              })]
            }), (0, Yh.jsx)("span", {
              className: "CodexClosedStamp",
              "aria-hidden": "true",
              children: xh(`${Qh}:codexContainedBadge`)
            })]
          }), !Vh && (0, Yh.jsxs)(Yh.Fragment, {
            children: [(0, Yh.jsxs)("div", {
              className: "CodexRedaction",
              children: [eh.map((hh => (0, Yh.jsx)("span", {
                className: "CodexRedactedLine",
                style: {
                  width: hh
                }
              }, hh))), (0, Yh.jsx)("p", {
                className: "CodexRedacted",
                children: xh(`${Qh}:codexRedacted`)
              })]
            }), "" !== bh.codexEntryHint && (0, Yh.jsxs)("aside", {
              className: "CodexNote",
              children: [(0, Yh.jsx)("h4", {
                children: xh(`${Qh}:codexHintLabel`)
              }), (0, Yh.jsx)("p", {
                children: bh.codexEntryHint
              })]
            }), (0, Yh.jsx)("p", {
              className: "CodexClearance",
              children: xh(ch[bh.codexEntryDifficulty])
            })]
          })]
        })
      })
    }

    function Eh(hh) {
      let {
        controller: bh
      } = hh;
      const Bh = (0, nh.i)(qh, bh.getSnapshot()),
        {
          t: xh
        } = (0, oh.D)();
      if (0 === Bh.entries.length) return null;
      const Vh = Bh.entries.find((hh => hh.codexEntryId === Bh.selectedId)),
        kh = Bh.entries.filter((hh => "codexContained" === hh.codexEntryState)).length,
        Oh = Bh.entries.map((hh => hh.codexEntryId)).sort().indexOf(Vh.codexEntryId) + 1;
      return (0, Yh.jsxs)(ph, {
        open: Bh.open,
        onDismiss: bh.dismiss,
        title: xh(`${Qh}:codexTitle`),
        className: "ContainmentCodexPanel",
        headerExtra: (0, Yh.jsx)(Ah, {
          contained: kh,
          total: Bh.entries.length
        }),
        children: [(0, Yh.jsx)("div", {
          className: "BoardTiles",
          children: Bh.entries.map((hh => (0, Yh.jsx)(rh, {
            entry: hh,
            selected: hh === Vh,
            onSelect: bh.select
          }, hh.codexEntryId)))
        }), (0, Yh.jsx)(Mh, {
          entry: Vh,
          fileNumber: Oh
        })]
      })
    }
    var uh = Bh(133),
      hb = Bh(39816);
    class bb extends sh.e {
      constructor(hh, bh, Bh, xh, Vh, kh) {
        super(hh, bh, Bh), this.requests = xh, this.toRequest = Vh, this.predict = kh, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = hh => {
          this.selectedId = hh, this.emit()
        }, this.act = (hh, bh) => {
          if (!this.open || null === this.board || !this.requests.send(this.toRequest(hh, bh), this.rollBack)) return;
          const Bh = this.predict(this.board, hh, bh);
          null !== Bh && (this.board = Bh.board, this.notice = Bh.notice, this.emit())
        }, this.rollBack = () => {
          this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
        }, this.unsubscribeRequests = xh.subscribe((() => {
          this.emit()
        }))
      }
      QW(hh) {
        const bh = this.messageOpens(hh);
        if (bh && this.open) return this.board === this.confirmed && (this.board = hh), this.confirmed = hh, void this.emit();
        this.board = hh, this.confirmed = hh;
        const Bh = this.requests.settle();
        if (bh) return this.notice = null, this.selectedId = this.openingSelection(hh), void this.show();
        const xh = this.messageNotice(hh);
        (null !== xh || Bh) && (this.notice = xh), this.emit()
      }
      dispose() {
        this.unsubscribeRequests(), super.dispose()
      }
      onClosed() {
        this.notice = null
      }
    }

    function Bb(hh, bh) {
      return hh.loadoutCoins >= bh.loadoutCostCoins && bh.loadoutCostParts.every((bh => function(hh, bh) {
        return xb(hh, bh).loadoutHeldPartAmount
      }(hh, bh.loadoutPartCurrency) >= bh.loadoutPartAmount))
    }

    function xb(hh, bh) {
      return hh.loadoutHeldParts.find((hh => hh.loadoutHeldPartCurrency === bh))
    }

    function Vb(hh, bh) {
      return hh.loadoutSlots.find((hh => hh.loadoutSlotKind === bh))
    }

    function kb(hh) {
      return hh.loadoutPerks.filter((hh => hh.loadoutPerkEquipped)).length >= hh.loadoutMaxPerks
    }

    function Ob(hh, bh, Bh) {
      for (const Vh of hh.loadoutSlots) {
        const xh = Vh.loadoutSlotOptions.find((hh => hh.loadoutOptionId === Bh));
        if (xh) return "loadoutArmour" === Vh.loadoutSlotKind ? Zb(hh, Vh, xh, bh) : vb(hh, Vh, xh, bh)
      }
      const xh = hh.loadoutPerks.find((hh => hh.loadoutPerkId === Bh));
      return xh ? function(hh, bh, Bh) {
        const xh = bh.loadoutPerkOwned,
          Vh = bh.loadoutPerkEquipped,
          kh = bh.loadoutPerkName,
          Oh = kb(hh);
        if ("loadoutUnlock" === Bh) {
          if (xh || !Bb(hh, bh.loadoutPerkCost)) return null;
          const Bh = {
            ...bh,
            loadoutPerkOwned: !0,
            loadoutPerkEquipped: !Oh
          };
          return {
            board: nb(ob(hh, bh.loadoutPerkCost), Bh),
            notice: Wb(Oh ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", kh)
          }
        }
        if ("loadoutUpgrade" === Bh || !xh || "loadoutEquip" === Bh === Vh || !Vh && Oh) return null;
        return {
          board: nb(hh, {
            ...bh,
            loadoutPerkEquipped: !Vh
          }),
          notice: Wb(Vh ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", kh)
        }
      }(hh, xh, bh) : null
    }

    function vb(hh, bh, Bh, xh) {
      const Vh = Bh.loadoutOptionOwnedTier,
        kh = Bh.loadoutOptionName;
      if ("loadoutEquip" === xh) return 0 === Vh ? null : {
        board: Rb(hh, bh, Bh.loadoutOptionId, null),
        notice: Wb("loadoutNoticeEquipped", kh)
      };
      const Oh = "loadoutUnlock" === xh;
      if (Oh && 0 !== Vh || "loadoutUpgrade" === xh && (0 === Vh || Vh >= Bh.loadoutOptionTiers.length) || "loadoutUnequip" === xh) return null;
      const vh = Bh.loadoutOptionTiers[Vh].loadoutTierCost;
      if (!Bb(hh, vh)) return null;
      const Zh = {
          ...Bh,
          loadoutOptionOwnedTier: Vh + 1
        },
        Rh = Oh ? Bh.loadoutOptionId : bh.loadoutSlotEquippedId;
      return {
        board: Rb(ob(hh, vh), bh, Rh, Zh),
        notice: Oh ? Wb("loadoutNoticeUnlocked", kh) : Wb("loadoutNoticeUpgraded", kh, Vh + 1)
      }
    }

    function Zb(hh, bh, Bh, xh) {
      const Vh = Bh.loadoutOptionOwnedTier > 0,
        kh = Bh.loadoutOptionName;
      if ("loadoutEquip" === xh && Vh) return {
        board: Rb(hh, bh, Bh.loadoutOptionId, null),
        notice: Wb("loadoutNoticeEquipped", kh)
      };
      const Oh = Bh.loadoutOptionTiers[0].loadoutTierCost;
      return "loadoutUnlock" !== xh || Vh || !Bb(hh, Oh) ? null : {
        board: Rb(ob(hh, Oh), bh, Bh.loadoutOptionId, {
          ...Bh,
          loadoutOptionOwnedTier: 1
        }),
        notice: Wb("loadoutNoticeUnlocked", kh)
      }
    }

    function Rb(hh, bh, Bh, xh) {
      const Vh = {
        ...bh,
        loadoutSlotEquippedId: Bh,
        loadoutSlotOptions: bh.loadoutSlotOptions.map((hh => null !== xh && hh.loadoutOptionId === xh.loadoutOptionId ? xh : hh))
      };
      return {
        ...hh,
        loadoutSlots: hh.loadoutSlots.map((hh => hh === bh ? Vh : hh))
      }
    }

    function nb(hh, bh) {
      return {
        ...hh,
        loadoutPerks: hh.loadoutPerks.map((hh => hh.loadoutPerkId === bh.loadoutPerkId ? bh : hh))
      }
    }

    function ob(hh, bh) {
      return {
        ...hh,
        loadoutCoins: hh.loadoutCoins - bh.loadoutCostCoins,
        loadoutHeldParts: hh.loadoutHeldParts.map((hh => {
          const Bh = bh.loadoutCostParts.find((bh => bh.loadoutPartCurrency === hh.loadoutHeldPartCurrency));
          return Bh ? {
            ...hh,
            loadoutHeldPartAmount: hh.loadoutHeldPartAmount - Bh.loadoutPartAmount
          } : hh
        }))
      }
    }

    function Wb(hh, bh) {
      return {
        loadoutNoticeKey: hh,
        loadoutNoticeRefused: !1,
        loadoutNoticeName: bh,
        loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
      }
    }
    const Tb = "containmentLoadoutView";
    class Hb extends bb {
      constructor(hh, bh, Bh, xh) {
        super(hh, bh, Bh, xh, ((hh, bh) => ({
          messageType: "containmentLoadoutAction",
          data: {
            loadoutAction: hh,
            loadoutOptionId: bh
          }
        })), Ob), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = hh => {
          this.slot = hh, this.selectedId = tb(this.board, hh), this.emit()
        }
      }
      messageOpens(hh) {
        return hh.loadoutMessageOpens
      }
      messageNotice(hh) {
        return hh.loadoutNotice
      }
      openingSelection(hh) {
        return tb(hh, this.slot)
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

    function tb(hh, bh) {
      if ("loadoutPerks" === bh) {
        var Bh;
        const bh = hh.loadoutPerks;
        return (null !== (Bh = bh.find((hh => hh.loadoutPerkEquipped))) && void 0 !== Bh ? Bh : bh[0]).loadoutPerkId
      }
      return Vb(hh, bh).loadoutSlotEquippedId
    }
    const fb = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
    var Xb = Bh(39538),
      Kb = Bh(1559);
    const mb = {
        loadoutPrimary: `${Qh}:loadoutSlotPrimary`,
        loadoutSecondary: `${Qh}:loadoutSlotSecondary`,
        loadoutOffensive: `${Qh}:loadoutSlotOffensive`,
        loadoutSelfHelp: `${Qh}:loadoutSlotSelfHelp`,
        loadoutArmour: `${Qh}:loadoutSlotArmour`,
        loadoutPerks: `${Qh}:loadoutSlotPerks`
      },
      wb = {
        section: "right",
        AH: "bottom",
        act: "top"
      },
      lb = (0, xh.createContext)({
        step: null,
        targetRef: () => {}
      });

    function Cb() {
      const {
        step: hh,
        targetRef: bh
      } = (0, xh.useContext)(lb);
      return (Bh, xh) => (null === hh || void 0 === hh ? void 0 : hh.kind) === Bh && hh.id === xh ? bh : void 0
    }

    function ib(hh, bh) {
      const Bh = bh.loadoutTargetId;
      if ("loadoutPerks" === bh.loadoutTargetSection) {
        const bh = hh.loadoutPerks.find((hh => hh.loadoutPerkId === Bh));
        return {
          name: bh.loadoutPerkName,
          owned: bh.loadoutPerkOwned,
          equipped: bh.loadoutPerkEquipped
        }
      }
      const xh = Vb(hh, bh.loadoutTargetSection),
        Vh = xh.loadoutSlotOptions.find((hh => hh.loadoutOptionId === Bh));
      return {
        name: Vh.loadoutOptionName,
        owned: Vh.loadoutOptionOwnedTier > 0,
        equipped: xh.loadoutSlotEquippedId === Bh
      }
    }

    function Yb(hh, bh, Bh, xh) {
      const [Vh, kh] = hh(`${Qh}:${bh}`, {
        [Bh]: "\x01"
      }).split("\x01");
      return (0, Yh.jsxs)(Yh.Fragment, {
        children: [Vh, (0, Yh.jsx)("span", {
          className: "LoadoutWalkthroughName",
          children: xh
        }), kh]
      })
    }

    function Qb(hh) {
      let {
        view: bh,
        onDismiss: Bh,
        children: Vh
      } = hh;
      const {
        t: kh
      } = (0, oh.D)(), Oh = bh.loadout, vh = bh.open ? Oh.loadoutWalkthrough.map((hh => ({
        target: hh,
        info: ib(Oh, hh)
      }))).find((hh => {
        let {
          info: bh
        } = hh;
        return !bh.equipped
      })) : void 0;
      let Zh = null,
        Rh = null;
      if (void 0 !== vh) {
        const {
          target: hh,
          info: Bh
        } = vh;
        bh.slot !== hh.loadoutTargetSection ? (Zh = {
          kind: "section",
          id: hh.loadoutTargetSection
        }, Rh = Yb(kh, "loadoutWalkthroughSection", "section", kh(mb[hh.loadoutTargetSection]))) : bh.selectedId !== hh.loadoutTargetId ? (Zh = {
          kind: "AH",
          id: hh.loadoutTargetId
        }, Rh = Yb(kh, "loadoutWalkthroughPick", "name", Bh.name)) : (Zh = {
          kind: "act",
          id: hh.loadoutTargetId
        }, Rh = Yb(kh, Bh.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", Bh.name))
      }
      const nh = null === Zh ? null : function(hh) {
          return `${hh.kind}:${hh.id}`
        }(Zh),
        [Wh, Th] = (0, xh.useState)(null),
        Hh = (0, xh.useCallback)((hh => {
          Th((bh => null !== hh ? {
            key: nh,
            node: hh
          } : (null === bh || void 0 === bh ? void 0 : bh.key) === nh ? null : bh))
        }), [nh]),
        th = null !== nh && (null === Wh || void 0 === Wh ? void 0 : Wh.key) === nh ? Wh.node : null;
      return (0, Yh.jsxs)(lb.Provider, {
        value: {
          step: Zh,
          targetRef: Hh
        },
        children: [Vh, null !== Zh && null !== th && (0, Yh.jsx)(Lb, {
          target: th,
          placement: wb[Zh.kind],
          onDismiss: Bh,
          children: Rh
        }, nh)]
      })
    }

    function Lb(hh) {
      let {
        target: bh,
        placement: Bh,
        onDismiss: Vh,
        children: kh
      } = hh;
      const {
        t: Oh
      } = (0, oh.D)(), vh = (0, xh.useRef)(bh);
      return vh.current = bh, (0, Kb.t)("popup", vh, Vh), (0, Yh.jsxs)(Xb.e, {
        target: bh,
        placement: Bh,
        className: "LoadoutWalkthroughStep",
        spotlightMargin: 10,
        children: [(0, Yh.jsxs)("div", {
          className: "LoadoutWalkthroughHeader",
          children: [(0, Yh.jsx)("img", {
            className: "LoadoutWalkthroughPortrait",
            src: fb,
            alt: "",
            draggable: !1
          }), (0, Yh.jsx)("span", {
            className: "LoadoutWalkthroughSpeaker",
            children: Oh(`${Qh}:operatorName`)
          }), (0, Yh.jsx)(Hh.j, {
            onClick: Vh,
            ariaLabel: Oh(`${Qh}:loadoutWalkthroughClose`),
            padIgnore: !0
          })]
        }), (0, Yh.jsx)("p", {
          className: "LoadoutWalkthroughText",
          children: kh
        })]
      })
    }
    const pb = new Set(["loadoutStatReload", "loadoutStatResupply"]);

    function db(hh) {
      let {
        cost: bh,
        loadout: Bh
      } = hh;
      const {
        t: xh
      } = (0, oh.D)();
      return bh.loadoutCostCoins <= 0 && 0 === bh.loadoutCostParts.length ? (0, Yh.jsx)("span", {
        className: "LoadoutCost",
        children: xh(`${Qh}:loadoutFree`)
      }) : (0, Yh.jsxs)("span", {
        className: "LoadoutCost",
        children: [bh.loadoutCostCoins > 0 && (0, Yh.jsx)(Jh, {
          itemName: Lh,
          amount: bh.loadoutCostCoins,
          held: Bh.loadoutCoins
        }), bh.loadoutCostParts.map((hh => {
          const bh = xb(Bh, hh.loadoutPartCurrency);
          return (0, Yh.jsx)(Jh, {
            itemName: bh.loadoutHeldPartItem,
            amount: hh.loadoutPartAmount,
            held: bh.loadoutHeldPartAmount
          }, hh.loadoutPartCurrency)
        }))]
      })
    }
    const Ib = {
      loadoutStatFireRate: `${Qh}:loadoutUnitPerMinute`,
      loadoutStatReload: `${Qh}:loadoutUnitSeconds`,
      loadoutStatResupply: `${Qh}:loadoutUnitSeconds`
    };

    function Jb(hh) {
      return "loadoutStatPotency" === hh.loadoutStatKind ? (0, uh.A)(hh.loadoutStatValue) : String(hh.loadoutStatValue)
    }

    function Sb(hh) {
      var bh;
      let {
        option: Bh
      } = hh;
      const {
        t: xh
      } = (0, oh.D)(), Vh = Bh.loadoutOptionTiers, kh = null === (bh = Vh[0]) || void 0 === bh ? void 0 : bh.loadoutTierStats.map((hh => hh.loadoutStatKind));
      if (!kh || 0 === kh.length) return null;
      const Oh = Bh.loadoutOptionOwnedTier,
        vh = (hh, bh) => {
          var Bh;
          return null === (Bh = Vh[hh]) || void 0 === Bh ? void 0 : Bh.loadoutTierStats.find((hh => hh.loadoutStatKind === bh))
        };
      return (0, Yh.jsxs)("table", {
        className: "LoadoutTierTable",
        children: [(0, Yh.jsx)("thead", {
          children: (0, Yh.jsxs)("tr", {
            children: [(0, Yh.jsx)("th", {}), Vh.map(((hh, bh) => (0, Yh.jsx)("th", {
              className: Rh()({
                Current: bh + 1 === Oh,
                Next: bh === Oh
              }),
              children: xh(`${Qh}:loadoutTier`, {
                tier: (0, uh.A)(bh + 1)
              })
            }, bh)))]
          })
        }), (0, Yh.jsx)("tbody", {
          children: kh.map((hh => {
            const bh = Ib[hh];
            return (0, Yh.jsxs)("tr", {
              children: [(0, Yh.jsxs)("th", {
                scope: "row",
                children: [xh(`${Qh}:${hh}`), bh && (0, Yh.jsx)("span", {
                  className: "LoadoutStatUnit",
                  children: xh(bh)
                })]
              }), Vh.map(((bh, Bh) => {
                const xh = vh(Bh, hh),
                  Vh = Bh > 0 ? vh(Bh - 1, hh) : void 0,
                  kh = xh && Vh ? xh.loadoutStatValue - Vh.loadoutStatValue : 0,
                  Zh = pb.has(hh) ? kh < 0 : kh > 0,
                  nh = Bh === Oh;
                return (0, Yh.jsxs)("td", {
                  className: Rh()({
                    Current: Bh + 1 === Oh,
                    Next: nh,
                    Gain: Zh,
                    Owned: Bh < Oh
                  }),
                  children: [nh && Zh && (0, Yh.jsx)("span", {
                    className: "LoadoutGainArrow",
                    "aria-hidden": "true",
                    children: kh < 0 ? "\u25bc" : "\u25b2"
                  }), xh ? Jb(xh) : "-"]
                }, Bh)
              }))]
            }, hh)
          }))
        })]
      })
    }

    function ab(hh) {
      let {
        view: bh,
        controller: Bh,
        slot: xh,
        option: Vh
      } = hh;
      const {
        t: kh
      } = (0, oh.D)(), Oh = bh.loadout, vh = Vh.loadoutOptionOwnedTier, Zh = Vh.loadoutOptionTiers.length, Rh = xh.loadoutSlotEquippedId === Vh.loadoutOptionId, nh = vh < Zh ? Vh.loadoutOptionTiers[vh].loadoutTierCost : null, Wh = null !== nh && Bb(Oh, nh), Th = Vh.loadoutOptionId, th = Cb();
      return (0, Yh.jsxs)(Yh.Fragment, {
        children: [(0, Yh.jsx)(gb, {
          icon: Vh.loadoutOptionIcon,
          name: Vh.loadoutOptionName,
          status: 0 === vh ? kh(`${Qh}:loadoutLocked`) : Zh > 1 ? kh(`${Qh}:loadoutTier`, {
            tier: (0, uh.A)(vh)
          }) : null,
          locked: 0 === vh,
          equipped: Rh
        }), (0, Yh.jsx)("p", {
          className: "BoardDescription",
          children: Vh.loadoutOptionDescription
        }), (0, Yh.jsx)(Sb, {
          option: Vh
        }), (0, Yh.jsxs)("div", {
          ref: th("act", Th),
          className: "BoardActions",
          children: [null !== nh && (0, Yh.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, Yh.jsx)(db, {
              cost: nh,
              loadout: Oh
            }), (0, Yh.jsx)(Hh.l, {
              disabled: !Wh || bh.pending,
              onClick: () => {
                Bh.act(0 === vh ? "loadoutUnlock" : "loadoutUpgrade", Th)
              },
              children: 0 === vh ? kh(`${Qh}:loadoutUnlock`) : kh(`${Qh}:loadoutUpgrade`, {
                tier: (0, uh.A)(vh + 1)
              })
            })]
          }), null === nh && Zh > 1 && (0, Yh.jsx)("span", {
            className: "BoardHint",
            children: kh(`${Qh}:loadoutMaxed`)
          }), vh > 0 && !Rh && (0, Yh.jsx)(Hh.c, {
            disabled: bh.pending,
            onClick: () => {
              Bh.act("loadoutEquip", Th)
            },
            children: kh(`${Qh}:loadoutEquip`)
          })]
        })]
      })
    }

    function Nb(hh) {
      let {
        view: bh,
        controller: Bh,
        perk: xh
      } = hh;
      const {
        t: Vh
      } = (0, oh.D)(), kh = bh.loadout, Oh = kb(kh), vh = xh.loadoutPerkId, Zh = Cb();
      return (0, Yh.jsxs)(Yh.Fragment, {
        children: [(0, Yh.jsx)(gb, {
          icon: xh.loadoutPerkIcon,
          name: xh.loadoutPerkName,
          status: xh.loadoutPerkOwned ? null : Vh(`${Qh}:loadoutLocked`),
          locked: !xh.loadoutPerkOwned,
          equipped: xh.loadoutPerkEquipped
        }), (0, Yh.jsx)("p", {
          className: "BoardDescription",
          children: xh.loadoutPerkDescription
        }), (0, Yh.jsxs)("div", {
          ref: Zh("act", vh),
          className: "BoardActions",
          children: [!xh.loadoutPerkOwned && (0, Yh.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, Yh.jsx)(db, {
              cost: xh.loadoutPerkCost,
              loadout: kh
            }), (0, Yh.jsx)(Hh.l, {
              disabled: !Bb(kh, xh.loadoutPerkCost) || bh.pending,
              onClick: () => {
                Bh.act("loadoutUnlock", vh)
              },
              children: Vh(`${Qh}:loadoutUnlock`)
            })]
          }), xh.loadoutPerkOwned && !xh.loadoutPerkEquipped && (0, Yh.jsx)(Hh.c, {
            disabled: Oh || bh.pending,
            onClick: () => {
              Bh.act("loadoutEquip", vh)
            },
            children: Vh(`${Qh}:loadoutEquip`)
          }), xh.loadoutPerkOwned && !xh.loadoutPerkEquipped && Oh && (0, Yh.jsx)("span", {
            className: "BoardHint",
            children: Vh(`${Qh}:loadoutSocketsFullHint`)
          }), xh.loadoutPerkEquipped && (0, Yh.jsx)(Hh._, {
            disabled: bh.pending,
            onClick: () => {
              Bh.act("loadoutUnequip", vh)
            },
            children: Vh(`${Qh}:loadoutUnequip`)
          })]
        })]
      })
    }

    function gb(hh) {
      let {
        icon: bh,
        name: Bh,
        status: xh,
        locked: Vh,
        equipped: kh
      } = hh;
      const {
        t: Oh
      } = (0, oh.D)();
      return (0, Yh.jsxs)(gh, {
        icon: (0, Yh.jsx)(dh, {
          itemName: bh
        }),
        name: Bh,
        children: [null !== xh && (0, Yh.jsx)("span", {
          className: Rh()("LoadoutStatusText", {
            Locked: Vh
          }),
          children: xh
        }), kh && (0, Yh.jsx)("span", {
          className: "BoardBadge",
          children: Oh(`${Qh}:loadoutEquippedBadge`)
        })]
      })
    }

    function Fb(hh) {
      let {
        view: bh,
        controller: Bh
      } = hh;
      const xh = bh.loadout;
      if ("loadoutPerks" === bh.slot) {
        const hh = xh.loadoutPerks.find((hh => hh.loadoutPerkId === bh.selectedId));
        return (0, Yh.jsx)("section", {
          className: "BoardDetail",
          children: hh && (0, Yh.jsx)(Nb, {
            view: bh,
            controller: Bh,
            perk: hh
          })
        })
      }
      const Vh = Vb(xh, bh.slot),
        kh = Vh.loadoutSlotOptions.find((hh => hh.loadoutOptionId === bh.selectedId));
      return (0, Yh.jsx)("section", {
        className: "BoardDetail",
        children: kh && (0, Yh.jsx)(ab, {
          view: bh,
          controller: Bh,
          slot: Vh,
          option: kh
        })
      })
    }

    function sb(hh) {
      let {
        view: bh,
        controller: Bh
      } = hh;
      const {
        t: xh
      } = (0, oh.D)(), Vh = bh.loadout, kh = Cb();
      return (0, Yh.jsxs)("nav", {
        className: "LoadoutKit",
        "aria-label": xh(`${Qh}:loadoutKit`),
        children: [Vh.loadoutSlots.map((hh => {
          const Vh = hh.loadoutSlotOptions.find((bh => bh.loadoutOptionId === hh.loadoutSlotEquippedId));
          return (0, Yh.jsxs)("button", {
            ref: kh("section", hh.loadoutSlotKind),
            type: "button",
            className: Rh()("LoadoutKitSlot", {
              Selected: bh.slot === hh.loadoutSlotKind
            }),
            onClick: () => {
              Bh.selectSlot(hh.loadoutSlotKind)
            },
            children: [(0, Yh.jsx)("span", {
              className: "LoadoutKitIcon",
              children: Vh && (0, Yh.jsx)(dh, {
                itemName: Vh.loadoutOptionIcon
              })
            }), (0, Yh.jsxs)("span", {
              className: "LoadoutKitText",
              children: [(0, Yh.jsxs)("span", {
                className: "LoadoutKitTop",
                children: [(0, Yh.jsx)("span", {
                  className: "LoadoutKitLabel",
                  children: xh(mb[hh.loadoutSlotKind])
                }), Vh && (0, Yh.jsx)(hb.b, {
                  owned: Vh.loadoutOptionOwnedTier,
                  total: Vh.loadoutOptionTiers.length
                })]
              }), (0, Yh.jsx)("span", {
                className: "LoadoutKitName",
                children: null === Vh || void 0 === Vh ? void 0 : Vh.loadoutOptionName
              })]
            })]
          }, hh.loadoutSlotKind)
        })), (0, Yh.jsx)(qb, {
          view: bh,
          controller: Bh
        })]
      })
    }

    function qb(hh) {
      let {
        view: bh,
        controller: Bh
      } = hh;
      const {
        t: xh
      } = (0, oh.D)(), Vh = bh.loadout, kh = Vh.loadoutPerks.filter((hh => hh.loadoutPerkEquipped)), Oh = Cb();
      return (0, Yh.jsxs)("button", {
        ref: Oh("section", "loadoutPerks"),
        type: "button",
        className: Rh()("LoadoutKitSlot", "LoadoutPerks", {
          Selected: "loadoutPerks" === bh.slot
        }),
        onClick: () => {
          Bh.selectSlot("loadoutPerks")
        },
        children: [(0, Yh.jsxs)("span", {
          className: "LoadoutKitTop",
          children: [(0, Yh.jsx)("span", {
            className: "LoadoutKitLabel",
            children: xh(mb.loadoutPerks)
          }), (0, Yh.jsx)("span", {
            className: "LoadoutPerkCount",
            children: xh(`${Qh}:loadoutPerkCount`, {
              equipped: String(kh.length),
              max: String(Vh.loadoutMaxPerks)
            })
          })]
        }), (0, Yh.jsx)("span", {
          className: "LoadoutSockets",
          children: Array.from({
            length: Vh.loadoutMaxPerks
          }, ((hh, bh) => {
            const Bh = kh[bh];
            return (0, Yh.jsxs)("span", {
              className: Rh()("LoadoutSocket", {
                Filled: Bh,
                Empty: !Bh
              }),
              children: [(0, Yh.jsx)("span", {
                className: "LoadoutSocketWell",
                children: Bh && (0, Yh.jsx)(dh, {
                  itemName: Bh.loadoutPerkIcon
                })
              }), (0, Yh.jsx)("span", {
                className: "LoadoutSocketName",
                children: Bh ? Bh.loadoutPerkName : xh(`${Qh}:loadoutPerkSocketEmpty`)
              })]
            }, bh)
          }))
        })]
      })
    }

    function zb(hh) {
      let {
        icon: bh,
        name: Bh,
        selected: xh,
        equipped: Vh,
        locked: kh,
        ownedTier: Oh,
        tiers: vh,
        buttonRef: Zh,
        onSelect: Rh
      } = hh;
      const {
        t: nh
      } = (0, oh.D)();
      return (0, Yh.jsxs)(Nh, {
        icon: (0, Yh.jsx)(dh, {
          itemName: bh
        }),
        name: Bh,
        selected: xh,
        locked: kh,
        buttonRef: Zh,
        onSelect: Rh,
        children: [Vh && (0, Yh.jsx)("span", {
          className: "BoardBadge",
          children: nh(`${Qh}:loadoutEquippedBadge`)
        }), kh && (0, Yh.jsx)("span", {
          className: "BoardBadge Muted",
          children: nh(`${Qh}:loadoutLocked`)
        }), !kh && (0, Yh.jsx)(hb.b, {
          owned: Oh,
          total: vh
        })]
      })
    }

    function cb(hh) {
      let {
        view: bh,
        controller: Bh
      } = hh;
      const xh = bh.loadout,
        Vh = Cb();
      if ("loadoutPerks" === bh.slot) return (0, Yh.jsx)("div", {
        className: "BoardTiles",
        children: xh.loadoutPerks.map((hh => (0, Yh.jsx)(zb, {
          icon: hh.loadoutPerkIcon,
          name: hh.loadoutPerkName,
          selected: bh.selectedId === hh.loadoutPerkId,
          equipped: hh.loadoutPerkEquipped,
          locked: !hh.loadoutPerkOwned,
          ownedTier: 0,
          tiers: 0,
          buttonRef: Vh("AH", hh.loadoutPerkId),
          onSelect: () => {
            Bh.select(hh.loadoutPerkId)
          }
        }, hh.loadoutPerkId)))
      });
      const kh = Vb(xh, bh.slot);
      return (0, Yh.jsx)("div", {
        className: "BoardTiles",
        children: kh.loadoutSlotOptions.map((hh => (0, Yh.jsx)(zb, {
          icon: hh.loadoutOptionIcon,
          name: hh.loadoutOptionName,
          selected: bh.selectedId === hh.loadoutOptionId,
          equipped: kh.loadoutSlotEquippedId === hh.loadoutOptionId,
          locked: 0 === hh.loadoutOptionOwnedTier,
          ownedTier: hh.loadoutOptionOwnedTier,
          tiers: hh.loadoutOptionTiers.length,
          buttonRef: Vh("AH", hh.loadoutOptionId),
          onSelect: () => {
            Bh.select(hh.loadoutOptionId)
          }
        }, hh.loadoutOptionId)))
      })
    }

    function Db(hh) {
      let {
        loadout: bh
      } = hh;
      return (0, Yh.jsx)(Fh, {
        coins: bh.loadoutCoins,
        children: bh.loadoutHeldParts.filter((hh => hh.loadoutHeldPartAmount > 0)).map((hh => (0, Yh.jsx)(Jh, {
          itemName: hh.loadoutHeldPartItem,
          amount: hh.loadoutHeldPartAmount
        }, hh.loadoutHeldPartCurrency)))
      })
    }

    function jb(hh) {
      let {
        controller: bh
      } = hh;
      const Bh = (0, nh.i)(Tb, bh.getSnapshot()),
        {
          t: xh
        } = (0, oh.D)();
      if (null === Bh.loadout) return null;
      const Vh = Bh.notice;
      return (0, Yh.jsx)(Qb, {
        view: Bh,
        onDismiss: bh.dismiss,
        children: (0, Yh.jsxs)(ph, {
          open: Bh.open,
          onDismiss: bh.dismiss,
          title: xh(`${Qh}:loadoutTitle`),
          className: "ContainmentLoadoutPanel",
          headerExtra: (0, Yh.jsx)(Db, {
            loadout: Bh.loadout
          }),
          statusRefused: null === Vh || void 0 === Vh ? void 0 : Vh.loadoutNoticeRefused,
          status: (0, Yh.jsxs)(Yh.Fragment, {
            children: [(0, Yh.jsx)("span", {
              className: "LoadoutRadioBadge",
              children: xh(`${Qh}:loadoutRadioBadge`)
            }), null !== Vh && xh(`${Qh}:${Vh.loadoutNoticeKey}`, {
              name: Vh.loadoutNoticeName,
              tier: (0, uh.A)(Vh.loadoutNoticeTier),
              max: String(Bh.loadout.loadoutMaxPerks)
            })]
          }),
          children: [(0, Yh.jsx)(sb, {
            view: Bh,
            controller: bh
          }), (0, Yh.jsx)(cb, {
            view: Bh,
            controller: bh
          }), (0, Yh.jsx)(Fb, {
            view: Bh,
            controller: bh
          })]
        })
      })
    }

    function eb(hh, bh, Bh) {
      const xh = hh.locatorEntries.find((hh => hh.locatorEntryId === Bh));
      if (!xh) return null;
      const Vh = xh.locatorEntryName;
      if ("locatorDisarm" === bh) return xh.locatorEntryArmed ? {
        board: Gb(hh, null),
        notice: yb("locatorNoticeDisarmed", Vh)
      } : null;
      if ("locatorArm" === bh) return xh.locatorEntryOwned && !xh.locatorEntryArmed ? {
        board: Gb(hh, Bh),
        notice: yb("locatorNoticeArmed", Vh)
      } : null;
      if (xh.locatorEntryOwned || hh.locatorCoins < xh.locatorEntryPrice) return null;
      const kh = Gb({
        ...hh,
        locatorCoins: hh.locatorCoins - xh.locatorEntryPrice
      }, Bh);
      return {
        board: {
          ...kh,
          locatorEntries: kh.locatorEntries.map((hh => hh.locatorEntryId === Bh ? {
            ...hh,
            locatorEntryOwned: !0
          } : hh))
        },
        notice: yb("locatorNoticeBought", Vh)
      }
    }

    function Gb(hh, bh) {
      return {
        ...hh,
        locatorEntries: hh.locatorEntries.map((hh => {
          const Bh = hh.locatorEntryId === bh;
          return hh.locatorEntryArmed === Bh ? hh : {
            ...hh,
            locatorEntryArmed: Bh
          }
        }))
      }
    }

    function yb(hh, bh) {
      return {
        locatorNoticeKey: hh,
        locatorNoticeRefused: !1,
        locatorNoticeName: bh
      }
    }
    const Pb = "containmentLocatorView";
    class rb extends bb {
      constructor(hh, bh, Bh, xh) {
        super(hh, bh, Bh, xh, ((hh, bh) => ({
          messageType: "containmentLocatorAction",
          data: {
            locatorAction: hh,
            locatorAnomalyId: bh
          }
        })), eb), this.snapshot = this.buildSnapshot()
      }
      messageOpens(hh) {
        return hh.locatorMessageOpens
      }
      messageNotice(hh) {
        return hh.locatorNotice
      }
      openingSelection(hh) {
        var bh;
        const Bh = hh.locatorEntries;
        return (null !== (bh = Bh.find((hh => hh.locatorEntryArmed))) && void 0 !== bh ? bh : Bh[0]).locatorEntryId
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
    const Ub = {
        locatorContained: `${Qh}:locatorFlavourContained`,
        locatorEncountered: `${Qh}:locatorFlavourEncountered`,
        locatorUnseen: `${Qh}:locatorFlavourUnseen`
      },
      Ab = {
        codexAnyDifficulty: null,
        codexNormalOnly: `${Qh}:locatorAttunedNormal`,
        codexHardOnly: `${Qh}:locatorAttunedHard`
      };

    function Mb() {
      return (0, Yh.jsx)(Yh.Fragment, {
        children: Array.from({
          length: 5
        }, ((hh, bh) => (0, Yh.jsx)("span", {
          className: "LocatorFly",
          children: (0, Yh.jsx)("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
            alt: "",
            draggable: !1
          })
        }, bh)))
      })
    }

    function Eb(hh) {
      let {
        entry: bh
      } = hh;
      const {
        t: Bh
      } = (0, oh.D)();
      return bh.locatorEntryArmed ? (0, Yh.jsx)("span", {
        className: "BoardBadge Armed",
        children: Bh(`${Qh}:locatorArmedBadge`)
      }) : bh.locatorEntryOwned ? (0, Yh.jsx)("span", {
        className: "BoardBadge",
        children: Bh(`${Qh}:locatorOwnedBadge`)
      }) : null
    }

    function ub(hh) {
      let {
        entry: bh,
        coins: Bh,
        inTile: xh = !1
      } = hh;
      return (0, Yh.jsx)(Jh, {
        itemName: Lh,
        amount: bh.locatorEntryPrice,
        held: Bh,
        inTile: xh
      })
    }

    function hB(hh) {
      let {
        view: bh,
        controller: Bh,
        entry: xh
      } = hh;
      const {
        t: Vh
      } = (0, oh.D)(), kh = xh.locatorEntryId, Oh = bh.locators.locatorEntries.find((hh => hh.locatorEntryArmed && hh !== xh));
      return (0, Yh.jsxs)("div", {
        className: "BoardActions",
        children: [xh.locatorEntryArmed && (0, Yh.jsx)(Hh._, {
          disabled: bh.pending,
          onClick: () => {
            Bh.act("locatorDisarm", kh)
          },
          children: Vh(`${Qh}:locatorDisarm`)
        }), xh.locatorEntryOwned && !xh.locatorEntryArmed && (0, Yh.jsx)(Hh.c, {
          disabled: bh.pending,
          onClick: () => {
            Bh.act("locatorArm", kh)
          },
          children: Vh(`${Qh}:locatorArm`)
        }), !xh.locatorEntryOwned && (0, Yh.jsxs)("div", {
          className: "LocatorBuy",
          children: [(0, Yh.jsx)(ub, {
            entry: xh,
            coins: bh.locators.locatorCoins
          }), (0, Yh.jsx)(Hh.l, {
            disabled: bh.locators.locatorCoins < xh.locatorEntryPrice || bh.pending,
            onClick: () => {
              Bh.act("locatorBuy", kh)
            },
            children: Vh(`${Qh}:locatorBuy`)
          })]
        }), Oh && !xh.locatorEntryArmed && (0, Yh.jsx)("span", {
          className: "BoardHint",
          children: Vh(`${Qh}:locatorReplacesHint`, {
            name: Oh.locatorEntryName
          })
        })]
      })
    }

    function bB(hh) {
      let {
        entry: bh
      } = hh;
      return "locatorUnseen" === bh.locatorEntryStanding ? (0, Yh.jsx)(dh, {
        itemName: "Compass"
      }) : (0, Yh.jsx)(Ih, {
        anomalyId: bh.locatorEntryId,
        caught: "locatorContained" === bh.locatorEntryStanding
      })
    }

    function BB(hh) {
      let {
        view: bh,
        controller: Bh,
        entry: xh
      } = hh;
      const {
        t: Vh
      } = (0, oh.D)(), kh = Ab[xh.locatorEntryDifficulty];
      return (0, Yh.jsxs)("section", {
        className: "BoardDetail",
        children: [(0, Yh.jsxs)("div", {
          className: Rh()("LocatorLabel", {
            Armed: xh.locatorEntryArmed
          }),
          children: [(0, Yh.jsx)(gh, {
            icon: (0, Yh.jsx)(bB, {
              entry: xh
            }),
            name: Vh(`${Qh}:locatorName`, {
              name: xh.locatorEntryName
            }),
            children: (0, Yh.jsx)(Eb, {
              entry: xh
            })
          }), (0, Yh.jsx)("p", {
            className: "BoardDescription",
            children: Vh(xh.locatorEntryArmed ? `${Qh}:locatorFlavourArmed` : Ub[xh.locatorEntryStanding])
          }), null !== kh && (0, Yh.jsx)("p", {
            className: "LocatorAttuned",
            children: Vh(kh)
          }), (0, Yh.jsx)("p", {
            className: "BoardDescription LocatorUsage",
            children: Vh(`${Qh}:locatorUsage`)
          })]
        }), (0, Yh.jsx)(hB, {
          view: bh,
          controller: Bh,
          entry: xh
        })]
      })
    }

    function xB(hh) {
      let {
        controller: bh
      } = hh;
      const Bh = (0, nh.i)(Pb, bh.getSnapshot()),
        {
          t: xh
        } = (0, oh.D)(),
        Vh = Bh.locators;
      if (null === Vh) return null;
      const kh = Vh.locatorEntries.find((hh => hh.locatorEntryId === Bh.selectedId)),
        Oh = Bh.notice;
      return (0, Yh.jsxs)(ph, {
        open: Bh.open,
        onDismiss: bh.dismiss,
        title: xh(`${Qh}:locatorTitle`),
        className: "ContainmentLocatorPanel",
        decor: (0, Yh.jsx)(Mb, {}),
        headerExtra: (0, Yh.jsx)(Fh, {
          coins: Vh.locatorCoins
        }),
        statusRefused: null === Oh || void 0 === Oh ? void 0 : Oh.locatorNoticeRefused,
        status: (0, Yh.jsxs)(Yh.Fragment, {
          children: [(0, Yh.jsx)("span", {
            className: "LocatorKeeperBadge",
            children: xh(`${Qh}:locatorKeeperName`)
          }), null !== Oh && xh(`${Qh}:${Oh.locatorNoticeKey}`, {
            name: Oh.locatorNoticeName
          })]
        }),
        children: [(0, Yh.jsx)("div", {
          className: "BoardTiles",
          children: Vh.locatorEntries.map((hh => (0, Yh.jsxs)(Nh, {
            icon: (0, Yh.jsx)(bB, {
              entry: hh
            }),
            name: hh.locatorEntryName,
            selected: hh === kh,
            locked: !1,
            className: Rh()("LocatorTag", {
              Armed: hh.locatorEntryArmed
            }),
            onSelect: () => {
              bh.select(hh.locatorEntryId)
            },
            children: [(0, Yh.jsx)(Eb, {
              entry: hh
            }), !hh.locatorEntryOwned && (0, Yh.jsx)(ub, {
              entry: hh,
              coins: Vh.locatorCoins,
              inTile: !0
            })]
          }, hh.locatorEntryId)))
        }), (0, Yh.jsx)(BB, {
          view: Bh,
          controller: bh,
          entry: kh
        })]
      })
    }

    function VB(hh) {
      let {
        loadout: bh,
        codex: Bh,
        locator: xh
      } = hh;
      return (0, Yh.jsxs)(Yh.Fragment, {
        children: [(0, Yh.jsx)(jb, {
          controller: bh
        }), (0, Yh.jsx)(Eh, {
          controller: Bh
        }), (0, Yh.jsx)(xB, {
          controller: xh
        })]
      })
    }
    var kB = Bh(45790);
    class OB {
      constructor(hh) {
        this.sendMessageToServer = hh, this.replyTimer = null, this.listeners = new Set
      }
      isPending() {
        return null !== this.replyTimer
      }
      send(hh, bh) {
        return !this.isPending() && (this.replyTimer = setTimeout((() => {
          this.replyTimer = null, bh(), this.notify()
        }), kB.d), this.sendMessageToServer(hh), this.notify(), !0)
      }
      settle() {
        return null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null, !0)
      }
      subscribe(hh) {
        return this.listeners.add(hh), () => {
          this.listeners.delete(hh)
        }
      }
      dispose() {
        this.settle(), this.listeners.clear()
      }
      notify() {
        for (const hh of this.listeners) hh()
      }
    }
    var vB = Bh(66382);
    const ZB = new Map([
      ["npc_general", fb],
      ["npc_tentacle_guy", vB]
    ]);

    function RB(hh) {
      const bh = ZB.get(hh);
      if (void 0 === bh) return null;
      const Bh = document.createElement("img");
      return Bh.src = bh, Bh.alt = "", Bh.draggable = !1, Bh.style.imageRendering = "pixelated", Bh
    }
    const nB = function() {
      let hh, bh = !1,
        Bh = null,
        Zh = null;
      const Rh = [],
        nh = hh => {
          for (const bh of Rh) bh !== hh && bh.close();
          (0, vh.H)()
        },
        oh = hh => {
          hh && (0, vh.p)()
        },
        Wh = new OB((bh => {
          hh.sendMessageToServer(bh.messageType, bh.data)
        })),
        Th = new Hb((hh => {
          Oh.i.OW(Tb, hh, !0)
        }), nh, oh, Wh),
        Hh = new zh((hh => {
          Oh.i.OW(qh, hh, !0)
        }), nh, oh),
        th = new rb((hh => {
          Oh.i.OW(Pb, hh, !0)
        }), nh, oh, Wh);
      Rh.push(Th, Hh, th);
      return {
        onCreate: bh => {
          hh = bh, Bh = (0, vh.U)(null, {
            content: (0, xh.createElement)(VB, {
              loadout: Th,
              codex: Hh,
              locator: th
            }),
            onClose: () => {
              for (const hh of Rh) hh.close()
            }
          }), Zh = (0, kh.e)(RB)
        },
        onReceivedMessageFromServer: (hh, bh) => {
          "containmentLoadout" === hh ? Th.QW(bh) : "containmentLoadoutClose" === hh ? Th.isOpen() && (Th.close(), (0, vh.l)()) : "containmentCodex" === hh ? Hh.QW(bh) : "containmentLocator" === hh && th.QW(bh)
        },
        pW: () => {
          bh || Vh.d.get("loadingOverlayVisible") || (bh = !0, hh.sendMessageToServer("containmentEntered", null))
        },
        onClose: () => {
          var hh, bh;
          null === (hh = Bh) || void 0 === hh || hh(), Bh = null, null === (bh = Zh) || void 0 === bh || bh(), Zh = null;
          for (const Bh of Rh) Bh.dispose();
          Wh.dispose()
        }
      }
    }
  },
  39541: (hh, bh, Bh) => {
    Bh.d(bh, {
      A: () => Qh,
      D: () => gh,
      H: () => Fh,
      L: () => sh,
      N: () => Nh,
      R: () => qh,
      e: () => Zh,
      h: () => dh,
      l: () => vh,
      m: () => ah,
      p: () => Lh,
      r: () => Ch,
      v: () => Sh,
      y: () => Jh
    });
    var xh = Bh(34);
    const Vh = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      kh = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      Oh = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      vh = kh.filter((hh => "docsButton" !== hh)),
      Zh = Oh.filter((hh => "aiHelperButton" !== hh)),
      Rh = "codeEditorTutorials",
      nh = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      oh = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let Wh = null,
      Th = null;
    const Hh = new Set,
      th = new Set;
    let fh = null;
    const Xh = new Set,
      Kh = new Set;

    function mh() {
      Kh.forEach((hh => {
        hh()
      }))
    }

    function wh() {
      if (!Wh) {
        const hh = xh.e.getItem(Rh);
        Wh = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof hh && null !== hh ? hh : {}
        }
      }
      return Wh
    }

    function lh(hh) {
      const bh = wh();
      bh[hh] || (Wh = {
        ...bh,
        [hh]: !0
      }, xh.e.setItem(Rh, Wh))
    }

    function Ch(hh) {
      return "docsOverview" === hh ? kh : "aiHelperOverview" === hh ? Oh : Th ? Vh[Th] : []
    }

    function ih(hh) {
      return ("worldCodeButton" !== hh || !wh().worldCodeIntroShown) && !Xh.has(hh)
    }

    function Yh(hh) {
      var bh;
      return (null === (bh = fh) || void 0 === bh ? void 0 : bh.name) === hh ? fh.stepsDone : Hh
    }

    function Qh(hh, bh) {
      if (! function(hh) {
          return fh ? fh.name === hh : "welcome" === hh
        }(hh) || !ih(bh) || Yh(hh).has(bh)) return !1;
      if (fh) return !0;
      const Bh = nh[bh];
      return Bh ? !wh()[Bh] || th.has(bh) : !wh()[oh[hh]]
    }

    function Lh(hh) {
      var bh;
      return null !== (bh = Ch(hh).find((bh => Qh(hh, bh)))) && void 0 !== bh ? bh : null
    }

    function ph(hh) {
      var bh;
      lh(oh[hh]), (null === (bh = fh) || void 0 === bh ? void 0 : bh.name) === hh && (fh = null)
    }

    function dh(hh) {
      const bh = (fh ? [fh.name] : ["welcome", "docsOverview"]).find((bh => Lh(bh) === hh));
      if (!bh) return;
      Yh(bh).add(hh);
      const Bh = nh[hh];
      Bh && (lh(Bh), fh || th.add(hh)), null === Lh(bh) && ph(bh), mh()
    }

    function Ih(hh, bh) {
      const Bh = Ch(hh),
        xh = Yh(hh);
      for (let Vh = Bh.indexOf(bh) - 1; Vh >= 0; Vh--)
        if (xh.has(Bh[Vh]) && ih(Bh[Vh])) return Bh[Vh];
      return null
    }

    function Jh(hh, bh) {
      return null !== Ih(hh, bh)
    }

    function Sh(hh, bh) {
      const Bh = Ih(hh, bh);
      Bh && (Yh(hh).delete(Bh), mh())
    }

    function ah(hh) {
      ph(hh), "welcome" === hh && Ch("welcome").forEach((hh => {
        const bh = nh[hh];
        bh && lh(bh)
      })), mh()
    }

    function Nh(hh) {
      fh = {
        name: hh,
        stepsDone: new Set
      }, mh()
    }

    function gh() {
      (fh || 0 !== Hh.size || 0 !== th.size) && (fh = null, Hh.clear(), th.clear(), mh())
    }

    function Fh(hh, bh) {
      const Bh = bh ? hh : Th === hh ? null : Th;
      Bh !== Th && (Th = Bh, mh())
    }

    function sh(hh, bh) {
      Xh.has(hh) === bh && (bh ? Xh.delete(hh) : Xh.add(hh), mh())
    }

    function qh(hh) {
      return Kh.add(hh), () => {
        Kh.delete(hh)
      }
    }
  },
  66261: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
  },
  66264: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
  },
  66270: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
  },
  66273: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/brood-father.e48391955a574c1155fa.webp"
  },
  66278: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
  },
  66283: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
  },
  66292: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
  },
  66301: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
  },
  66310: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
  },
  66314: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
  },
  66319: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
  },
  66326: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
  },
  66328: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
  },
  66330: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/hollow-choir.05f9c51994aecece852a.webp"
  },
  66333: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/magma-warden-uncaught.5308736fbb8a503cdfc7.webp"
  },
  66339: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/magma-warden.cc4302a49a39ae962a31.webp"
  },
  66343: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/patient-zero-uncaught.1f9ec012a14c4dbdcc8f.webp"
  },
  66350: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/patient-zero.cc76984bb20e9f9ace76.webp"
  },
  66357: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/siege-engine-uncaught.88e0ad7fec37ba2b4a2e.webp"
  },
  66362: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/siege-engine.b2e2382e415f4ae470ac.webp"
  },
  66365: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/warp-stalker-uncaught.c3b1b82ecb18446b71b0.webp"
  },
  66369: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/warp-stalker.851972c629601b668aa7.webp"
  },
  66382: hh => {
    hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);