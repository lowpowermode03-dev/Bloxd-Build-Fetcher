export const id = 17;
export const ids = [17];
export const modules = {
  65603: (kk, mk, Gk) => {
    var Qk = {
      "./breach-zero-uncaught.webp": 65610,
      "./breach-zero.webp": 65612,
      "./brood-father-uncaught.webp": 65618,
      "./brood-father.webp": 65623,
      "./carousel-uncaught.webp": 65630,
      "./carousel.webp": 65638,
      "./deadlock-uncaught.webp": 65642,
      "./deadlock.webp": 65648,
      "./doom-warlord-uncaught.webp": 65653,
      "./doom-warlord.webp": 65658,
      "./frost-revenant-uncaught.webp": 65661,
      "./frost-revenant.webp": 65666,
      "./hollow-choir-uncaught.webp": 65671,
      "./hollow-choir.webp": 65675,
      "./magma-warden-uncaught.webp": 65678,
      "./magma-warden.webp": 65686,
      "./patient-zero-uncaught.webp": 65688,
      "./patient-zero.webp": 65691,
      "./siege-engine-uncaught.webp": 65700,
      "./siege-engine.webp": 65706,
      "./warp-stalker-uncaught.webp": 65709,
      "./warp-stalker.webp": 65715
    };

    function hk(kk) {
      var mk = ck(kk);
      return Gk(mk)
    }

    function ck(kk) {
      if (!Gk.o(Qk, kk)) {
        var mk = new Error("Cannot find module '" + kk + "'");
        throw mk.code = "MODULE_NOT_FOUND", mk
      }
      return Qk[kk]
    }
    hk.keys = function() {
      return Object.keys(Qk)
    }, hk.resolve = ck, kk.exports = hk, hk.id = 65603
  },
  39166: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => xk
    });
    var Qk = Gk(1291),
      hk = Gk.n(Qk),
      ck = Gk(1322);

    function xk(kk) {
      let {
        owned: mk,
        total: Gk
      } = kk;
      return Gk <= 1 ? null : (0, ck.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: Gk
        }, ((kk, Gk) => (0, ck.jsx)("span", {
          className: hk()("TierPip", {
            Filled: Gk < mk
          })
        }, Gk)))
      })
    }
  },
  38892: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Lk,
      c: () => Rk,
      e: () => Pk,
      i: () => ek
    });
    var Qk = Gk(1291),
      hk = Gk.n(Qk),
      ck = Gk(68),
      xk = Gk(87),
      Hk = Gk(1778),
      Jk = Gk(1913),
      dk = Gk(1770),
      Zk = Gk(1513),
      jk = Gk(1424),
      Mk = Gk(38899),
      nk = Gk(1322);

    function ek(kk) {
      const [mk, Gk] = (0, ck.useState)((() => (0, Mk.o)(kk)));
      return (0, ck.useEffect)((() => (Gk((0, Mk.o)(kk)), (0, Mk.K)((() => {
        Gk((0, Mk.o)(kk))
      })))), [kk]), mk
    }

    function Xk(kk, mk) {
      "function" === typeof kk ? kk(mk) : kk && (kk.current = mk)
    }

    function Uk(kk) {
      let {
        tutorial: mk,
        step: Gk,
        enabled: Qk = !0
      } = kk;
      const hk = ek(mk);
      return Qk && hk === Gk
    }

    function gk(kk, mk) {
      const Gk = (0, Mk.p)(kk),
        Qk = Gk.indexOf(mk);
      return !Gk.slice(Qk + 1).some((mk => (0, Mk.w)(kk, mk)))
    }

    function lk(kk, mk, Gk, Qk) {
      let {
        tutorial: hk,
        step: ck,
        waitForClick: xk = !1,
        onPrevious: Hk
      } = kk;
      const Jk = mk && (0, Mk.u)(hk, ck),
        dk = mk && !gk(hk, ck),
        jk = xk ? Qk : Gk;
      let nk = null;
      Jk ? nk = () => {
        null === Hk || void 0 === Hk || Hk(), (0, Mk.s)(hk, ck)
      } : dk && (nk = () => {
        (0, Mk.m)(hk)
      }), (0, Zk.w)("popup", null !== jk && void 0 !== jk ? jk : Gk, nk, mk && null !== jk, null, Jk ? void 0 : "controller:menusSkipTutorial")
    }

    function pk(kk) {
      let {
        tutorial: mk,
        step: Gk,
        text: Qk,
        waitForClick: hk = !1,
        onPrevious: ck
      } = kk;
      const {
        t: xk
      } = (0, jk.F)(), Hk = gk(mk, Gk);
      return (0, nk.jsxs)(nk.Fragment, {
        children: [(0, nk.jsx)("div", {
          className: "TutorialStepText",
          children: Qk
        }), (0, nk.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, Mk.u)(mk, Gk) && (0, nk.jsx)(Jk.f, {
            className: "TutorialStepButton",
            onClick: () => {
              null === ck || void 0 === ck || ck(), (0, Mk.s)(mk, Gk)
            },
            children: xk("tutorial:back")
          }), !hk && (0, nk.jsx)(Jk.d, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, Mk.e)(Gk)
            },
            padDefaultFocus: !0,
            children: xk(Hk ? "tutorial:done" : "tutorial:next")
          }), !Hk && (0, nk.jsx)(Jk.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, Mk.m)(mk)
            },
            children: xk("tutorial:skip")
          })]
        })]
      })
    }
    const qk = 6;

    function Ck(kk) {
      let {
        rect: mk,
        margin: Gk
      } = kk;
      const Qk = Math.max(0, mk.top - Gk),
        hk = mk.bottom + Gk,
        ck = Math.max(0, mk.left - Gk),
        xk = mk.right + Gk;
      return (0, nk.jsxs)(nk.Fragment, {
        children: [(0, nk.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: Qk
          }
        }), (0, nk.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: hk,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, nk.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Qk,
            left: 0,
            width: ck,
            height: hk - Qk
          }
        }), (0, nk.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Qk,
            left: xk,
            right: 0,
            height: hk - Qk
          }
        })]
      })
    }

    function Rk(kk) {
      let {
        target: mk,
        placement: Gk,
        boxRef: Qk,
        className: Jk,
        spotlight: Zk = !0,
        spotlightMargin: jk = qk,
        children: Mk
      } = kk;
      const {
        getArrowProps: ek,
        getTooltipProps: Xk,
        setTooltipRef: Uk,
        setTriggerRef: gk,
        update: lk
      } = (0, Hk.e)({
        placement: Gk,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, jk]
      });
      (0, ck.useLayoutEffect)((() => {
        gk(mk)
      }), [mk, gk]);
      const pk = function(kk, mk) {
        const [Gk, Qk] = (0, ck.useState)(null);
        return (0, ck.useEffect)((() => {
          if (!mk || !kk) return void Qk(null);
          let Gk = 0,
            hk = null;
          const ck = () => {
            const mk = kk.getBoundingClientRect();
            hk && mk.left === hk.left && mk.top === hk.top && mk.width === hk.width && mk.height === hk.height || (hk = mk, Qk(mk)), Gk = requestAnimationFrame(ck)
          };
          return ck(), () => {
            cancelAnimationFrame(Gk)
          }
        }), [kk, mk]), Gk
      }(mk, Zk);
      (0, ck.useEffect)((() => {
        null === lk || void 0 === lk || lk()
      }), [pk, lk]), (0, ck.useEffect)((() => {
        if (Zk || !mk || !lk) return;
        const kk = new ResizeObserver((() => {
          lk()
        }));
        return kk.observe(mk), mk.parentElement && kk.observe(mk.parentElement), () => {
          kk.disconnect()
        }
      }), [mk, Zk, lk]), (0, ck.useEffect)((() => {
        Zk && (null === mk || void 0 === mk || mk.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [mk, Zk]);
      const Rk = (0, ck.useCallback)((kk => {
        Uk(kk), Qk && (Qk.current = kk)
      }), [Uk, Qk]);
      return (0, xk.createPortal)((0, nk.jsxs)(nk.Fragment, {
        children: [pk && (0, nk.jsx)(Ck, {
          rect: pk,
          margin: jk
        }), (0, nk.jsxs)("div", {
          ref: Rk,
          ...Xk({
            className: hk()("tooltip-container SmallTextLight TutorialStep", Jk)
          }),
          children: [Mk, (0, nk.jsx)("div", {
            ...ek({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, dk.o)())
    }
    const Pk = (0, ck.forwardRef)((function(kk, mk) {
      let {
        placement: Gk = "right",
        children: Qk,
        ...hk
      } = kk;
      const xk = Uk(hk),
        Hk = (0, ck.useRef)(null),
        Jk = (0, ck.useRef)(null);
      lk(hk, xk, Hk, Jk);
      const [dk, Zk] = (0, ck.useState)(null), jk = Qk.ref, Mk = (0, ck.useCallback)((kk => {
        Jk.current = kk, Zk(kk), Xk(mk, kk), Xk(jk, kk)
      }), [mk, jk]);
      return (0, nk.jsxs)(nk.Fragment, {
        children: [(0, ck.cloneElement)(Qk, {
          ref: Mk
        }), xk && (0, nk.jsx)(Rk, {
          target: dk,
          placement: Gk,
          boxRef: Hk,
          children: (0, nk.jsx)(pk, {
            ...hk
          })
        })]
      })
    }));

    function Lk(kk) {
      const mk = Uk(kk),
        Gk = (0, ck.useRef)(null);
      return lk(kk, mk, Gk, null), mk ? (0, xk.createPortal)((0, nk.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, nk.jsx)("div", {
          ref: Gk,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, nk.jsx)(pk, {
            ...kk
          })
        })
      }), (0, dk.o)()) : null
    }
  },
  65720: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Qk
    });
    class Qk {
      constructor(kk, mk, Gk) {
        this.Ij = kk, this.beforeOpen = mk, this.afterClose = Gk, this.open = !1, this.Xe = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.Xe && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(kk) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(kk)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.Xe = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.Xe || (this.snapshot = this.buildSnapshot(), this.Ij(this.snapshot))
      }
    }
  },
  65600: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      default: () => MG
    });
    var Qk = Gk(68);
    var hk = Gk(19),
      ck = Gk(2740),
      xk = Gk(27),
      Hk = Gk(4287),
      Jk = Gk(1291),
      dk = Gk.n(Jk),
      Zk = Gk(1905),
      jk = Gk(1424),
      Mk = Gk(6948),
      nk = Gk(1925),
      ek = Gk(1913),
      Xk = Gk(2748),
      Uk = Gk(1770),
      gk = Gk(2548),
      lk = Gk(2629),
      pk = Gk(151);
    const qk = Gk(65603),
      Ck = Object.fromEntries(qk.keys().map((kk => [kk.replace(/^\.\/(.*)\.webp$/, "$1"), qk(kk)]))),
      Rk = new Set;

    function Pk(kk, mk) {
      const Gk = mk ? kk : `${kk}-uncaught`,
        Qk = (0, pk.e)(Ck, Gk);
      return void 0 !== Qk || Rk.has(Gk) || (Rk.add(Gk), console.warn(`Containment Breach has no mugshot ${Gk}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), Qk
    }
    var Lk = Gk(1322);
    const ik = "containmentBreach",
      Ik = "Gold Coin";

    function Tk(kk) {
      let {
        open: mk,
        onDismiss: Gk,
        title: Qk,
        className: hk,
        decor: ck,
        headerExtra: xk,
        status: Hk,
        statusRefused: Jk = !1,
        children: Zk
      } = kk;
      const jk = `${hk}Title`;
      return (0, Lk.jsx)(Mk.b, {
        show: mk,
        close: Gk,
        togglePointerLock: !1,
        className: "ContainmentBoardOverlay",
        children: (0, Lk.jsxs)("section", {
          className: dk()("ContainmentBoardPanel", hk),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": jk,
          children: [ck && (0, Lk.jsx)("div", {
            className: "BoardDecor",
            "aria-hidden": "true",
            children: ck
          }), (0, Lk.jsxs)("header", {
            className: "BoardHeader",
            children: [(0, Lk.jsx)("h2", {
              id: jk,
              className: "VisuallyHidden",
              children: Qk
            }), xk, (0, Lk.jsx)(ek.g, {
              onClick: Gk
            })]
          }), (0, Lk.jsx)("div", {
            className: "BoardBody",
            children: Zk
          }), void 0 !== Hk && (0, Lk.jsx)("footer", {
            className: dk()("BoardStatus", {
              Refused: Jk
            }),
            children: Hk
          })]
        })
      })
    }

    function vk(kk) {
      let {
        itemName: mk
      } = kk;
      return (0, Lk.jsx)(Xk.b, {
        itemName: mk,
        amount: 0
      })
    }

    function Sk(kk) {
      let {
        anomalyId: mk,
        caught: Gk
      } = kk;
      const hk = (0, Qk.useRef)(null);
      return (0, nk.c)(hk, !Gk), (0, Lk.jsx)("span", {
        ref: hk,
        className: dk()("BoardMugshot", {
          Uncaught: !Gk
        }),
        children: (0, Lk.jsx)("img", {
          src: Pk(mk, Gk),
          alt: "",
          draggable: !1
        })
      })
    }

    function uk(kk) {
      let {
        itemName: mk,
        amount: Gk,
        held: Qk,
        inTile: hk = !1
      } = kk;
      return (0, Lk.jsx)(Uk.h, {
        delayShow: 200,
        hoverOnly: hk,
        placement: "top",
        tooltipClassName: "BoardChipTooltipBox",
        tooltipInner: (0, Lk.jsx)(ak, {
          itemName: mk,
          amount: Gk,
          held: Qk
        }),
        children: (0, Lk.jsxs)("span", {
          className: dk()("BoardChip", {
            Short: void 0 !== Qk && Qk < Gk
          }),
          children: [(0, Lk.jsx)("span", {
            className: "BoardChipIcon",
            children: (0, Lk.jsx)(vk, {
              itemName: mk
            })
          }), Gk.toLocaleString()]
        })
      })
    }
    const Dk = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;

    function ak(kk) {
      var mk;
      let {
        itemName: Gk,
        amount: Qk,
        held: hk
      } = kk;
      const {
        t: ck
      } = (0, jk.F)(), xk = (0, lk.j)("itemInfo", (kk => kk[Gk])), {
        lore: Hk,
        droppedBy: Jk
      } = function(kk) {
        if ("string" !== typeof kk) return {
          lore: kk,
          droppedBy: null
        };
        const mk = Dk.exec(kk);
        return null === mk ? {
          lore: kk,
          droppedBy: null
        } : {
          lore: "" === mk[1] ? void 0 : mk[1],
          droppedBy: mk[2]
        }
      }(null === xk || void 0 === xk ? void 0 : xk.description);
      return (0, Lk.jsxs)("div", {
        className: "BoardChipTooltip",
        children: [(0, Lk.jsxs)("div", {
          className: "BoardChipTooltipHeader",
          children: [(0, Lk.jsx)("span", {
            className: "BoardChipTooltipIcon",
            children: (0, Lk.jsx)(vk, {
              itemName: Gk
            })
          }), (0, Lk.jsx)(gk.d, {
            text: null !== (mk = null === xk || void 0 === xk ? void 0 : xk.displayName) && void 0 !== mk ? mk : Gk,
            className: "BoardChipTooltipName"
          })]
        }), (void 0 !== Hk || null !== Jk) && (0, Lk.jsxs)("div", {
          className: "BoardChipTooltipBody",
          children: [void 0 !== Hk && (0, Lk.jsx)(gk.d, {
            text: Hk,
            className: "BoardChipTooltipDescription"
          }), null !== Jk && (0, Lk.jsxs)("span", {
            className: "BoardChipTooltipSource",
            children: [(0, Lk.jsx)("span", {
              className: "BoardChipTooltipLabel",
              children: ck(`${ik}:chipDroppedBy`)
            }), Jk]
          })]
        }), void 0 !== hk && (0, Lk.jsxs)("div", {
          className: dk()("BoardChipTooltipHeld", {
            Short: hk < Qk
          }),
          children: [(0, Lk.jsx)("span", {
            className: "BoardChipTooltipLabel",
            children: ck(`${ik}:chipYouHave`)
          }), (0, Lk.jsxs)("span", {
            className: "BoardChipTooltipCount",
            children: [(0, Lk.jsx)("span", {
              className: "BoardChipTooltipHeldAmount",
              children: hk.toLocaleString()
            }), ` / ${Qk.toLocaleString()}`]
          }), (0, Lk.jsx)("span", {
            className: "BoardChipTooltipMeter",
            children: (0, Lk.jsx)("span", {
              style: {
                width: (Qk > 0 ? 100 * Math.min(1, hk / Qk) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function wk(kk) {
      let {
        icon: mk,
        name: Gk,
        selected: Qk,
        locked: hk,
        className: ck,
        buttonRef: xk,
        onSelect: Hk,
        children: Jk
      } = kk;
      return (0, Lk.jsxs)("button", {
        ref: xk,
        type: "button",
        className: dk()("BoardTile", ck, {
          Selected: Qk,
          Locked: hk
        }),
        onClick: Hk,
        children: [(0, Lk.jsx)("span", {
          className: "BoardTileIcon",
          children: mk
        }), (0, Lk.jsx)("span", {
          className: "BoardTileName",
          children: Gk
        }), Jk]
      })
    }

    function Ek(kk) {
      let {
        icon: mk,
        name: Gk,
        children: Qk
      } = kk;
      return (0, Lk.jsxs)("header", {
        className: "BoardDetailHeader",
        children: [(0, Lk.jsx)("span", {
          className: "BoardDetailIcon",
          children: mk
        }), (0, Lk.jsxs)("div", {
          className: "BoardDetailHeading",
          children: [(0, Lk.jsx)("h3", {
            children: Gk
          }), (0, Lk.jsx)("span", {
            className: "BoardDetailStatus",
            children: Qk
          })]
        })]
      })
    }

    function Yk(kk) {
      let {
        coins: mk,
        children: Gk
      } = kk;
      return (0, Lk.jsxs)("div", {
        className: "BoardWallet",
        children: [(0, Lk.jsx)(uk, {
          itemName: Ik,
          amount: mk
        }), Gk]
      })
    }
    var Ok = Gk(65720);
    const Kk = "containmentCodexView";
    class bk extends Ok.e {
      constructor() {
        super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = kk => {
          this.selectedId = kk, this.emit()
        }
      }
      fj(kk) {
        this.entries = kk.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
      }
      buildSnapshot() {
        return {
          open: this.open,
          entries: this.entries,
          selectedId: this.selectedId
        }
      }
    }
    const tk = {
        codexAnyDifficulty: `${ik}:codexNeedsAny`,
        codexNormalOnly: `${ik}:codexNeedsNormal`,
        codexHardOnly: `${ik}:codexNeedsHard`
      },
      Bk = {
        codexContained: "Contained",
        codexEncountered: "Sighted",
        codexUnidentified: "Unknown"
      },
      Nk = {
        codexContained: `${ik}:codexContainedBadge`,
        codexEncountered: `${ik}:codexEncounteredBadge`,
        codexUnidentified: `${ik}:codexUnidentifiedBadge`
      },
      Wk = ["94%", "81%", "88%", "46%", "72%"];

    function Vk(kk) {
      let {
        entry: mk
      } = kk;
      const {
        t: Gk
      } = (0, jk.F)();
      return (0, Lk.jsx)("span", {
        className: dk()("BoardBadge", Bk[mk.codexEntryState]),
        children: Gk(Nk[mk.codexEntryState])
      })
    }

    function zk(kk) {
      const {
        t: mk
      } = (0, jk.F)();
      return "codexUnidentified" === kk.codexEntryState ? mk(`${ik}:codexUnidentifiedName`) : kk.codexEntryName
    }

    function Ak(kk) {
      let {
        entry: mk
      } = kk;
      return "codexUnidentified" === mk.codexEntryState ? (0, Lk.jsx)(vk, {
        itemName: "Book"
      }) : (0, Lk.jsxs)("span", {
        className: "CodexPhoto",
        children: [(0, Lk.jsx)(Sk, {
          anomalyId: mk.codexEntryId,
          caught: "codexContained" === mk.codexEntryState
        }), (0, Lk.jsx)("img", {
          className: "CodexPaperclip",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        })]
      })
    }

    function yk(kk) {
      let {
        entry: mk,
        selected: Gk,
        onSelect: Qk
      } = kk;
      const hk = "codexUnidentified" === mk.codexEntryState;
      return (0, Lk.jsxs)(wk, {
        icon: (0, Lk.jsx)(Ak, {
          entry: mk
        }),
        name: zk(mk),
        selected: Gk,
        locked: hk,
        className: dk()("CodexFolder", Bk[mk.codexEntryState]),
        onSelect: () => {
          Qk(mk.codexEntryId)
        },
        children: [!hk && (0, Lk.jsx)(Vk, {
          entry: mk
        }), hk && (0, Lk.jsx)("img", {
          className: "CodexSeal",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        })]
      })
    }

    function Fk(kk) {
      let {
        count: mk
      } = kk;
      const Gk = [];
      for (let Qk = Math.min(mk, 25); Qk > 0; Qk -= 5) Gk.push(Math.min(Qk, 5));
      return (0, Lk.jsx)("span", {
        className: "CodexTallyMarks",
        "aria-hidden": "true",
        children: Gk.map(((kk, mk) => (0, Lk.jsx)("span", {
          className: dk()("CodexTallyGroup", {
            Gate: 5 === kk
          }),
          children: Array.from({
            length: Math.min(kk, 4)
          }, ((kk, mk) => (0, Lk.jsx)("span", {
            className: "CodexTallyMark"
          }, mk)))
        }, mk)))
      })
    }

    function fk(kk) {
      let {
        contained: mk,
        total: Gk
      } = kk;
      const {
        t: Qk
      } = (0, jk.F)();
      return (0, Lk.jsxs)("div", {
        className: "CodexProgress",
        children: [Qk(`${ik}:codexProgress`, {
          contained: String(mk),
          total: String(Gk)
        }), (0, Lk.jsx)("span", {
          className: "CodexProgressMeter",
          children: (0, Lk.jsx)("span", {
            style: {
              width: mk / Gk * 100 + "%"
            }
          })
        })]
      })
    }

    function rk(kk) {
      let {
        entry: mk,
        fileNumber: Gk
      } = kk;
      const {
        t: Qk
      } = (0, jk.F)(), hk = "codexContained" === mk.codexEntryState;
      return (0, Lk.jsx)("section", {
        className: "BoardDetail",
        children: (0, Lk.jsxs)("article", {
          className: dk()("CodexDossier", Bk[mk.codexEntryState]),
          children: [(0, Lk.jsx)("span", {
            className: "CodexFileNumber",
            children: Qk(`${ik}:codexFileNumber`, {
              number: String(Gk).padStart(3, "0")
            })
          }), (0, Lk.jsx)(Ek, {
            icon: (0, Lk.jsx)(Ak, {
              entry: mk
            }),
            name: zk(mk),
            children: (0, Lk.jsx)(Vk, {
              entry: mk
            })
          }), hk && (0, Lk.jsxs)(Lk.Fragment, {
            children: [(0, Lk.jsx)("p", {
              className: "BoardDescription",
              children: mk.codexEntryLore
            }), (0, Lk.jsxs)("p", {
              className: "CodexTally",
              children: [Qk(`${ik}:codexContainments`, {
                count: String(mk.codexEntryContainedCount)
              }), (0, Lk.jsx)(Fk, {
                count: mk.codexEntryContainedCount
              })]
            }), (0, Lk.jsx)("span", {
              className: "CodexClosedStamp",
              "aria-hidden": "true",
              children: Qk(`${ik}:codexContainedBadge`)
            })]
          }), !hk && (0, Lk.jsxs)(Lk.Fragment, {
            children: [(0, Lk.jsxs)("div", {
              className: "CodexRedaction",
              children: [Wk.map((kk => (0, Lk.jsx)("span", {
                className: "CodexRedactedLine",
                style: {
                  width: kk
                }
              }, kk))), (0, Lk.jsx)("p", {
                className: "CodexRedacted",
                children: Qk(`${ik}:codexRedacted`)
              })]
            }), "" !== mk.codexEntryHint && (0, Lk.jsxs)("aside", {
              className: "CodexNote",
              children: [(0, Lk.jsx)("h4", {
                children: Qk(`${ik}:codexHintLabel`)
              }), (0, Lk.jsx)("p", {
                children: mk.codexEntryHint
              })]
            }), (0, Lk.jsx)("p", {
              className: "CodexClearance",
              children: Qk(tk[mk.codexEntryDifficulty])
            })]
          })]
        })
      })
    }

    function sk(kk) {
      let {
        controller: mk
      } = kk;
      const Gk = (0, Zk.k)(Kk, mk.getSnapshot()),
        {
          t: Qk
        } = (0, jk.F)();
      if (0 === Gk.entries.length) return null;
      const hk = Gk.entries.find((kk => kk.codexEntryId === Gk.selectedId)),
        ck = Gk.entries.filter((kk => "codexContained" === kk.codexEntryState)).length,
        xk = Gk.entries.map((kk => kk.codexEntryId)).sort().indexOf(hk.codexEntryId) + 1;
      return (0, Lk.jsxs)(Tk, {
        open: Gk.open,
        onDismiss: mk.dismiss,
        title: Qk(`${ik}:codexTitle`),
        className: "ContainmentCodexPanel",
        headerExtra: (0, Lk.jsx)(fk, {
          contained: ck,
          total: Gk.entries.length
        }),
        children: [(0, Lk.jsx)("div", {
          className: "BoardTiles",
          children: Gk.entries.map((kk => (0, Lk.jsx)(yk, {
            entry: kk,
            selected: kk === hk,
            onSelect: mk.select
          }, kk.codexEntryId)))
        }), (0, Lk.jsx)(rk, {
          entry: hk,
          fileNumber: xk
        })]
      })
    }
    var km = Gk(450),
      mm = Gk(39166);
    class Gm extends Ok.e {
      constructor(kk, mk, Gk, Qk, hk, ck) {
        super(kk, mk, Gk), this.requests = Qk, this.toRequest = hk, this.predict = ck, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = kk => {
          this.selectedId = kk, this.emit()
        }, this.act = (kk, mk) => {
          if (!this.open || null === this.board || !this.requests.send(this.toRequest(kk, mk), this.rollBack)) return;
          const Gk = this.predict(this.board, kk, mk);
          null !== Gk && (this.board = Gk.board, this.notice = Gk.notice, this.emit())
        }, this.rollBack = () => {
          this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
        }, this.unsubscribeRequests = Qk.subscribe((() => {
          this.emit()
        }))
      }
      fj(kk) {
        const mk = this.messageOpens(kk);
        if (mk && this.open) return this.board === this.confirmed && (this.board = kk), this.confirmed = kk, void this.emit();
        this.board = kk, this.confirmed = kk;
        const Gk = this.requests.settle();
        if (mk) return this.notice = null, this.selectedId = this.openingSelection(kk), void this.show();
        const Qk = this.messageNotice(kk);
        (null !== Qk || Gk) && (this.notice = Qk), this.emit()
      }
      dispose() {
        this.unsubscribeRequests(), super.dispose()
      }
      onClosed() {
        this.notice = null
      }
    }

    function Qm(kk, mk) {
      return kk.loadoutCoins >= mk.loadoutCostCoins && mk.loadoutCostParts.every((mk => function(kk, mk) {
        return hm(kk, mk).loadoutHeldPartAmount
      }(kk, mk.loadoutPartCurrency) >= mk.loadoutPartAmount))
    }

    function hm(kk, mk) {
      return kk.loadoutHeldParts.find((kk => kk.loadoutHeldPartCurrency === mk))
    }

    function cm(kk, mk) {
      return kk.loadoutSlots.find((kk => kk.loadoutSlotKind === mk))
    }

    function xm(kk) {
      return kk.loadoutPerks.filter((kk => kk.loadoutPerkEquipped)).length >= kk.loadoutMaxPerks
    }

    function Hm(kk, mk, Gk) {
      for (const hk of kk.loadoutSlots) {
        const Qk = hk.loadoutSlotOptions.find((kk => kk.loadoutOptionId === Gk));
        if (Qk) return "loadoutArmour" === hk.loadoutSlotKind ? dm(kk, hk, Qk, mk) : Jm(kk, hk, Qk, mk)
      }
      const Qk = kk.loadoutPerks.find((kk => kk.loadoutPerkId === Gk));
      return Qk ? function(kk, mk, Gk) {
        const Qk = mk.loadoutPerkOwned,
          hk = mk.loadoutPerkEquipped,
          ck = mk.loadoutPerkName,
          xk = xm(kk);
        if ("loadoutUnlock" === Gk) {
          if (Qk || !Qm(kk, mk.loadoutPerkCost)) return null;
          const Gk = {
            ...mk,
            loadoutPerkOwned: !0,
            loadoutPerkEquipped: !xk
          };
          return {
            board: jm(Mm(kk, mk.loadoutPerkCost), Gk),
            notice: nm(xk ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", ck)
          }
        }
        if ("loadoutUpgrade" === Gk || !Qk || "loadoutEquip" === Gk === hk || !hk && xk) return null;
        return {
          board: jm(kk, {
            ...mk,
            loadoutPerkEquipped: !hk
          }),
          notice: nm(hk ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", ck)
        }
      }(kk, Qk, mk) : null
    }

    function Jm(kk, mk, Gk, Qk) {
      const hk = Gk.loadoutOptionOwnedTier,
        ck = Gk.loadoutOptionName;
      if ("loadoutEquip" === Qk) return 0 === hk ? null : {
        board: Zm(kk, mk, Gk.loadoutOptionId, null),
        notice: nm("loadoutNoticeEquipped", ck)
      };
      const xk = "loadoutUnlock" === Qk;
      if (xk && 0 !== hk || "loadoutUpgrade" === Qk && (0 === hk || hk >= Gk.loadoutOptionTiers.length) || "loadoutUnequip" === Qk) return null;
      const Hk = Gk.loadoutOptionTiers[hk].loadoutTierCost;
      if (!Qm(kk, Hk)) return null;
      const Jk = {
          ...Gk,
          loadoutOptionOwnedTier: hk + 1
        },
        dk = xk ? Gk.loadoutOptionId : mk.loadoutSlotEquippedId;
      return {
        board: Zm(Mm(kk, Hk), mk, dk, Jk),
        notice: xk ? nm("loadoutNoticeUnlocked", ck) : nm("loadoutNoticeUpgraded", ck, hk + 1)
      }
    }

    function dm(kk, mk, Gk, Qk) {
      const hk = Gk.loadoutOptionOwnedTier > 0,
        ck = Gk.loadoutOptionName;
      if ("loadoutEquip" === Qk && hk) return {
        board: Zm(kk, mk, Gk.loadoutOptionId, null),
        notice: nm("loadoutNoticeEquipped", ck)
      };
      const xk = Gk.loadoutOptionTiers[0].loadoutTierCost;
      return "loadoutUnlock" !== Qk || hk || !Qm(kk, xk) ? null : {
        board: Zm(Mm(kk, xk), mk, Gk.loadoutOptionId, {
          ...Gk,
          loadoutOptionOwnedTier: 1
        }),
        notice: nm("loadoutNoticeUnlocked", ck)
      }
    }

    function Zm(kk, mk, Gk, Qk) {
      const hk = {
        ...mk,
        loadoutSlotEquippedId: Gk,
        loadoutSlotOptions: mk.loadoutSlotOptions.map((kk => null !== Qk && kk.loadoutOptionId === Qk.loadoutOptionId ? Qk : kk))
      };
      return {
        ...kk,
        loadoutSlots: kk.loadoutSlots.map((kk => kk === mk ? hk : kk))
      }
    }

    function jm(kk, mk) {
      return {
        ...kk,
        loadoutPerks: kk.loadoutPerks.map((kk => kk.loadoutPerkId === mk.loadoutPerkId ? mk : kk))
      }
    }

    function Mm(kk, mk) {
      return {
        ...kk,
        loadoutCoins: kk.loadoutCoins - mk.loadoutCostCoins,
        loadoutHeldParts: kk.loadoutHeldParts.map((kk => {
          const Gk = mk.loadoutCostParts.find((mk => mk.loadoutPartCurrency === kk.loadoutHeldPartCurrency));
          return Gk ? {
            ...kk,
            loadoutHeldPartAmount: kk.loadoutHeldPartAmount - Gk.loadoutPartAmount
          } : kk
        }))
      }
    }

    function nm(kk, mk) {
      return {
        loadoutNoticeKey: kk,
        loadoutNoticeRefused: !1,
        loadoutNoticeName: mk,
        loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
      }
    }
    const em = "containmentLoadoutView";
    class Xm extends Gm {
      constructor(kk, mk, Gk, Qk) {
        super(kk, mk, Gk, Qk, ((kk, mk) => ({
          messageType: "containmentLoadoutAction",
          data: {
            loadoutAction: kk,
            loadoutOptionId: mk
          }
        })), Hm), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = kk => {
          this.slot = kk, this.selectedId = Um(this.board, kk), this.emit()
        }
      }
      messageOpens(kk) {
        return kk.loadoutMessageOpens
      }
      messageNotice(kk) {
        return kk.loadoutNotice
      }
      openingSelection(kk) {
        return Um(kk, this.slot)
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

    function Um(kk, mk) {
      if ("loadoutPerks" === mk) {
        var Gk;
        const mk = kk.loadoutPerks;
        return (null !== (Gk = mk.find((kk => kk.loadoutPerkEquipped))) && void 0 !== Gk ? Gk : mk[0]).loadoutPerkId
      }
      return cm(kk, mk).loadoutSlotEquippedId
    }
    const gm = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
    var lm = Gk(38892),
      pm = Gk(1513);
    const qm = {
        loadoutPrimary: `${ik}:loadoutSlotPrimary`,
        loadoutSecondary: `${ik}:loadoutSlotSecondary`,
        loadoutOffensive: `${ik}:loadoutSlotOffensive`,
        loadoutSelfHelp: `${ik}:loadoutSlotSelfHelp`,
        loadoutArmour: `${ik}:loadoutSlotArmour`,
        loadoutPerks: `${ik}:loadoutSlotPerks`
      },
      Cm = {
        section: "right",
        Ue: "bottom",
        act: "top"
      },
      om = (0, Qk.createContext)({
        step: null,
        targetRef: () => {}
      });

    function Rm() {
      const {
        step: kk,
        targetRef: mk
      } = (0, Qk.useContext)(om);
      return (Gk, Qk) => (null === kk || void 0 === kk ? void 0 : kk.kind) === Gk && kk.id === Qk ? mk : void 0
    }

    function Pm(kk, mk) {
      const Gk = mk.loadoutTargetId;
      if ("loadoutPerks" === mk.loadoutTargetSection) {
        const mk = kk.loadoutPerks.find((kk => kk.loadoutPerkId === Gk));
        return {
          name: mk.loadoutPerkName,
          owned: mk.loadoutPerkOwned,
          equipped: mk.loadoutPerkEquipped
        }
      }
      const Qk = cm(kk, mk.loadoutTargetSection),
        hk = Qk.loadoutSlotOptions.find((kk => kk.loadoutOptionId === Gk));
      return {
        name: hk.loadoutOptionName,
        owned: hk.loadoutOptionOwnedTier > 0,
        equipped: Qk.loadoutSlotEquippedId === Gk
      }
    }

    function Lm(kk, mk, Gk, Qk) {
      const [hk, ck] = kk(`${ik}:${mk}`, {
        [Gk]: "\x01"
      }).split("\x01");
      return (0, Lk.jsxs)(Lk.Fragment, {
        children: [hk, (0, Lk.jsx)("span", {
          className: "LoadoutWalkthroughName",
          children: Qk
        }), ck]
      })
    }

    function im(kk) {
      let {
        view: mk,
        onDismiss: Gk,
        children: hk
      } = kk;
      const {
        t: ck
      } = (0, jk.F)(), xk = mk.loadout, Hk = mk.open ? xk.loadoutWalkthrough.map((kk => ({
        target: kk,
        info: Pm(xk, kk)
      }))).find((kk => {
        let {
          info: mk
        } = kk;
        return !mk.equipped
      })) : void 0;
      let Jk = null,
        dk = null;
      if (void 0 !== Hk) {
        const {
          target: kk,
          info: Gk
        } = Hk;
        mk.slot !== kk.loadoutTargetSection ? (Jk = {
          kind: "section",
          id: kk.loadoutTargetSection
        }, dk = Lm(ck, "loadoutWalkthroughSection", "section", ck(qm[kk.loadoutTargetSection]))) : mk.selectedId !== kk.loadoutTargetId ? (Jk = {
          kind: "Ue",
          id: kk.loadoutTargetId
        }, dk = Lm(ck, "loadoutWalkthroughPick", "name", Gk.name)) : (Jk = {
          kind: "act",
          id: kk.loadoutTargetId
        }, dk = Lm(ck, Gk.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", Gk.name))
      }
      const Zk = null === Jk ? null : function(kk) {
          return `${kk.kind}:${kk.id}`
        }(Jk),
        [Mk, nk] = (0, Qk.useState)(null),
        ek = (0, Qk.useCallback)((kk => {
          nk((mk => null !== kk ? {
            key: Zk,
            node: kk
          } : (null === mk || void 0 === mk ? void 0 : mk.key) === Zk ? null : mk))
        }), [Zk]),
        Xk = null !== Zk && (null === Mk || void 0 === Mk ? void 0 : Mk.key) === Zk ? Mk.node : null;
      return (0, Lk.jsxs)(om.Provider, {
        value: {
          step: Jk,
          targetRef: ek
        },
        children: [hk, null !== Jk && null !== Xk && (0, Lk.jsx)(Im, {
          target: Xk,
          placement: Cm[Jk.kind],
          onDismiss: Gk,
          children: dk
        }, Zk)]
      })
    }

    function Im(kk) {
      let {
        target: mk,
        placement: Gk,
        onDismiss: hk,
        children: ck
      } = kk;
      const {
        t: xk
      } = (0, jk.F)(), Hk = (0, Qk.useRef)(mk);
      return Hk.current = mk, (0, pm.w)("popup", Hk, hk), (0, Lk.jsxs)(lm.c, {
        target: mk,
        placement: Gk,
        className: "LoadoutWalkthroughStep",
        spotlightMargin: 10,
        children: [(0, Lk.jsxs)("div", {
          className: "LoadoutWalkthroughHeader",
          children: [(0, Lk.jsx)("img", {
            className: "LoadoutWalkthroughPortrait",
            src: gm,
            alt: "",
            draggable: !1
          }), (0, Lk.jsx)("span", {
            className: "LoadoutWalkthroughSpeaker",
            children: xk(`${ik}:operatorName`)
          }), (0, Lk.jsx)(ek.g, {
            onClick: hk,
            ariaLabel: xk(`${ik}:loadoutWalkthroughClose`),
            padIgnore: !0
          })]
        }), (0, Lk.jsx)("p", {
          className: "LoadoutWalkthroughText",
          children: ck
        })]
      })
    }
    const Tm = new Set(["loadoutStatReload", "loadoutStatResupply"]);

    function Sm(kk) {
      let {
        cost: mk,
        loadout: Gk
      } = kk;
      const {
        t: Qk
      } = (0, jk.F)();
      return mk.loadoutCostCoins <= 0 && 0 === mk.loadoutCostParts.length ? (0, Lk.jsx)("span", {
        className: "LoadoutCost",
        children: Qk(`${ik}:loadoutFree`)
      }) : (0, Lk.jsxs)("span", {
        className: "LoadoutCost",
        children: [mk.loadoutCostCoins > 0 && (0, Lk.jsx)(uk, {
          itemName: Ik,
          amount: mk.loadoutCostCoins,
          held: Gk.loadoutCoins
        }), mk.loadoutCostParts.map((kk => {
          const mk = hm(Gk, kk.loadoutPartCurrency);
          return (0, Lk.jsx)(uk, {
            itemName: mk.loadoutHeldPartItem,
            amount: kk.loadoutPartAmount,
            held: mk.loadoutHeldPartAmount
          }, kk.loadoutPartCurrency)
        }))]
      })
    }
    const um = {
      loadoutStatFireRate: `${ik}:loadoutUnitPerMinute`,
      loadoutStatReload: `${ik}:loadoutUnitSeconds`,
      loadoutStatResupply: `${ik}:loadoutUnitSeconds`
    };

    function Dm(kk) {
      return "loadoutStatPotency" === kk.loadoutStatKind ? (0, km.D)(kk.loadoutStatValue) : String(kk.loadoutStatValue)
    }

    function am(kk) {
      var mk;
      let {
        option: Gk
      } = kk;
      const {
        t: Qk
      } = (0, jk.F)(), hk = Gk.loadoutOptionTiers, ck = null === (mk = hk[0]) || void 0 === mk ? void 0 : mk.loadoutTierStats.map((kk => kk.loadoutStatKind));
      if (!ck || 0 === ck.length) return null;
      const xk = Gk.loadoutOptionOwnedTier,
        Hk = (kk, mk) => {
          var Gk;
          return null === (Gk = hk[kk]) || void 0 === Gk ? void 0 : Gk.loadoutTierStats.find((kk => kk.loadoutStatKind === mk))
        };
      return (0, Lk.jsxs)("table", {
        className: "LoadoutTierTable",
        children: [(0, Lk.jsx)("thead", {
          children: (0, Lk.jsxs)("tr", {
            children: [(0, Lk.jsx)("th", {}), hk.map(((kk, mk) => (0, Lk.jsx)("th", {
              className: dk()({
                Current: mk + 1 === xk,
                Next: mk === xk
              }),
              children: Qk(`${ik}:loadoutTier`, {
                tier: (0, km.D)(mk + 1)
              })
            }, mk)))]
          })
        }), (0, Lk.jsx)("tbody", {
          children: ck.map((kk => {
            const mk = um[kk];
            return (0, Lk.jsxs)("tr", {
              children: [(0, Lk.jsxs)("th", {
                scope: "row",
                children: [Qk(`${ik}:${kk}`), mk && (0, Lk.jsx)("span", {
                  className: "LoadoutStatUnit",
                  children: Qk(mk)
                })]
              }), hk.map(((mk, Gk) => {
                const Qk = Hk(Gk, kk),
                  hk = Gk > 0 ? Hk(Gk - 1, kk) : void 0,
                  ck = Qk && hk ? Qk.loadoutStatValue - hk.loadoutStatValue : 0,
                  Jk = Tm.has(kk) ? ck < 0 : ck > 0,
                  Zk = Gk === xk;
                return (0, Lk.jsxs)("td", {
                  className: dk()({
                    Current: Gk + 1 === xk,
                    Next: Zk,
                    Gain: Jk,
                    Owned: Gk < xk
                  }),
                  children: [Zk && Jk && (0, Lk.jsx)("span", {
                    className: "LoadoutGainArrow",
                    "aria-hidden": "true",
                    children: ck < 0 ? "\u25bc" : "\u25b2"
                  }), Qk ? Dm(Qk) : "-"]
                }, Gk)
              }))]
            }, kk)
          }))
        })]
      })
    }

    function wm(kk) {
      let {
        view: mk,
        controller: Gk,
        slot: Qk,
        option: hk
      } = kk;
      const {
        t: ck
      } = (0, jk.F)(), xk = mk.loadout, Hk = hk.loadoutOptionOwnedTier, Jk = hk.loadoutOptionTiers.length, dk = Qk.loadoutSlotEquippedId === hk.loadoutOptionId, Zk = Hk < Jk ? hk.loadoutOptionTiers[Hk].loadoutTierCost : null, Mk = null !== Zk && Qm(xk, Zk), nk = hk.loadoutOptionId, Xk = Rm();
      return (0, Lk.jsxs)(Lk.Fragment, {
        children: [(0, Lk.jsx)(Ym, {
          icon: hk.loadoutOptionIcon,
          name: hk.loadoutOptionName,
          status: 0 === Hk ? ck(`${ik}:loadoutLocked`) : Jk > 1 ? ck(`${ik}:loadoutTier`, {
            tier: (0, km.D)(Hk)
          }) : null,
          locked: 0 === Hk,
          equipped: dk
        }), (0, Lk.jsx)("p", {
          className: "BoardDescription",
          children: hk.loadoutOptionDescription
        }), (0, Lk.jsx)(am, {
          option: hk
        }), (0, Lk.jsxs)("div", {
          ref: Xk("act", nk),
          className: "BoardActions",
          children: [null !== Zk && (0, Lk.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, Lk.jsx)(Sm, {
              cost: Zk,
              loadout: xk
            }), (0, Lk.jsx)(ek.k, {
              disabled: !Mk || mk.pending,
              onClick: () => {
                Gk.act(0 === Hk ? "loadoutUnlock" : "loadoutUpgrade", nk)
              },
              children: 0 === Hk ? ck(`${ik}:loadoutUnlock`) : ck(`${ik}:loadoutUpgrade`, {
                tier: (0, km.D)(Hk + 1)
              })
            })]
          }), null === Zk && Jk > 1 && (0, Lk.jsx)("span", {
            className: "BoardHint",
            children: ck(`${ik}:loadoutMaxed`)
          }), Hk > 0 && !dk && (0, Lk.jsx)(ek.d, {
            disabled: mk.pending,
            onClick: () => {
              Gk.act("loadoutEquip", nk)
            },
            children: ck(`${ik}:loadoutEquip`)
          })]
        })]
      })
    }

    function Em(kk) {
      let {
        view: mk,
        controller: Gk,
        perk: Qk
      } = kk;
      const {
        t: hk
      } = (0, jk.F)(), ck = mk.loadout, xk = xm(ck), Hk = Qk.loadoutPerkId, Jk = Rm();
      return (0, Lk.jsxs)(Lk.Fragment, {
        children: [(0, Lk.jsx)(Ym, {
          icon: Qk.loadoutPerkIcon,
          name: Qk.loadoutPerkName,
          status: Qk.loadoutPerkOwned ? null : hk(`${ik}:loadoutLocked`),
          locked: !Qk.loadoutPerkOwned,
          equipped: Qk.loadoutPerkEquipped
        }), (0, Lk.jsx)("p", {
          className: "BoardDescription",
          children: Qk.loadoutPerkDescription
        }), (0, Lk.jsxs)("div", {
          ref: Jk("act", Hk),
          className: "BoardActions",
          children: [!Qk.loadoutPerkOwned && (0, Lk.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, Lk.jsx)(Sm, {
              cost: Qk.loadoutPerkCost,
              loadout: ck
            }), (0, Lk.jsx)(ek.k, {
              disabled: !Qm(ck, Qk.loadoutPerkCost) || mk.pending,
              onClick: () => {
                Gk.act("loadoutUnlock", Hk)
              },
              children: hk(`${ik}:loadoutUnlock`)
            })]
          }), Qk.loadoutPerkOwned && !Qk.loadoutPerkEquipped && (0, Lk.jsx)(ek.d, {
            disabled: xk || mk.pending,
            onClick: () => {
              Gk.act("loadoutEquip", Hk)
            },
            children: hk(`${ik}:loadoutEquip`)
          }), Qk.loadoutPerkOwned && !Qk.loadoutPerkEquipped && xk && (0, Lk.jsx)("span", {
            className: "BoardHint",
            children: hk(`${ik}:loadoutSocketsFullHint`)
          }), Qk.loadoutPerkEquipped && (0, Lk.jsx)(ek.ab, {
            disabled: mk.pending,
            onClick: () => {
              Gk.act("loadoutUnequip", Hk)
            },
            children: hk(`${ik}:loadoutUnequip`)
          })]
        })]
      })
    }

    function Ym(kk) {
      let {
        icon: mk,
        name: Gk,
        status: Qk,
        locked: hk,
        equipped: ck
      } = kk;
      const {
        t: xk
      } = (0, jk.F)();
      return (0, Lk.jsxs)(Ek, {
        icon: (0, Lk.jsx)(vk, {
          itemName: mk
        }),
        name: Gk,
        children: [null !== Qk && (0, Lk.jsx)("span", {
          className: dk()("LoadoutStatusText", {
            Locked: hk
          }),
          children: Qk
        }), ck && (0, Lk.jsx)("span", {
          className: "BoardBadge",
          children: xk(`${ik}:loadoutEquippedBadge`)
        })]
      })
    }

    function Om(kk) {
      let {
        view: mk,
        controller: Gk
      } = kk;
      const Qk = mk.loadout;
      if ("loadoutPerks" === mk.slot) {
        const kk = Qk.loadoutPerks.find((kk => kk.loadoutPerkId === mk.selectedId));
        return (0, Lk.jsx)("section", {
          className: "BoardDetail",
          children: kk && (0, Lk.jsx)(Em, {
            view: mk,
            controller: Gk,
            perk: kk
          })
        })
      }
      const hk = cm(Qk, mk.slot),
        ck = hk.loadoutSlotOptions.find((kk => kk.loadoutOptionId === mk.selectedId));
      return (0, Lk.jsx)("section", {
        className: "BoardDetail",
        children: ck && (0, Lk.jsx)(wm, {
          view: mk,
          controller: Gk,
          slot: hk,
          option: ck
        })
      })
    }

    function Km(kk) {
      let {
        view: mk,
        controller: Gk
      } = kk;
      const {
        t: Qk
      } = (0, jk.F)(), hk = mk.loadout, ck = Rm();
      return (0, Lk.jsxs)("nav", {
        className: "LoadoutKit",
        "aria-label": Qk(`${ik}:loadoutKit`),
        children: [hk.loadoutSlots.map((kk => {
          const hk = kk.loadoutSlotOptions.find((mk => mk.loadoutOptionId === kk.loadoutSlotEquippedId));
          return (0, Lk.jsxs)("button", {
            ref: ck("section", kk.loadoutSlotKind),
            type: "button",
            className: dk()("LoadoutKitSlot", {
              Selected: mk.slot === kk.loadoutSlotKind
            }),
            onClick: () => {
              Gk.selectSlot(kk.loadoutSlotKind)
            },
            children: [(0, Lk.jsx)("span", {
              className: "LoadoutKitIcon",
              children: hk && (0, Lk.jsx)(vk, {
                itemName: hk.loadoutOptionIcon
              })
            }), (0, Lk.jsxs)("span", {
              className: "LoadoutKitText",
              children: [(0, Lk.jsxs)("span", {
                className: "LoadoutKitTop",
                children: [(0, Lk.jsx)("span", {
                  className: "LoadoutKitLabel",
                  children: Qk(qm[kk.loadoutSlotKind])
                }), hk && (0, Lk.jsx)(mm.c, {
                  owned: hk.loadoutOptionOwnedTier,
                  total: hk.loadoutOptionTiers.length
                })]
              }), (0, Lk.jsx)("span", {
                className: "LoadoutKitName",
                children: null === hk || void 0 === hk ? void 0 : hk.loadoutOptionName
              })]
            })]
          }, kk.loadoutSlotKind)
        })), (0, Lk.jsx)(bm, {
          view: mk,
          controller: Gk
        })]
      })
    }

    function bm(kk) {
      let {
        view: mk,
        controller: Gk
      } = kk;
      const {
        t: Qk
      } = (0, jk.F)(), hk = mk.loadout, ck = hk.loadoutPerks.filter((kk => kk.loadoutPerkEquipped)), xk = Rm();
      return (0, Lk.jsxs)("button", {
        ref: xk("section", "loadoutPerks"),
        type: "button",
        className: dk()("LoadoutKitSlot", "LoadoutPerks", {
          Selected: "loadoutPerks" === mk.slot
        }),
        onClick: () => {
          Gk.selectSlot("loadoutPerks")
        },
        children: [(0, Lk.jsxs)("span", {
          className: "LoadoutKitTop",
          children: [(0, Lk.jsx)("span", {
            className: "LoadoutKitLabel",
            children: Qk(qm.loadoutPerks)
          }), (0, Lk.jsx)("span", {
            className: "LoadoutPerkCount",
            children: Qk(`${ik}:loadoutPerkCount`, {
              equipped: String(ck.length),
              max: String(hk.loadoutMaxPerks)
            })
          })]
        }), (0, Lk.jsx)("span", {
          className: "LoadoutSockets",
          children: Array.from({
            length: hk.loadoutMaxPerks
          }, ((kk, mk) => {
            const Gk = ck[mk];
            return (0, Lk.jsxs)("span", {
              className: dk()("LoadoutSocket", {
                Filled: Gk,
                Empty: !Gk
              }),
              children: [(0, Lk.jsx)("span", {
                className: "LoadoutSocketWell",
                children: Gk && (0, Lk.jsx)(vk, {
                  itemName: Gk.loadoutPerkIcon
                })
              }), (0, Lk.jsx)("span", {
                className: "LoadoutSocketName",
                children: Gk ? Gk.loadoutPerkName : Qk(`${ik}:loadoutPerkSocketEmpty`)
              })]
            }, mk)
          }))
        })]
      })
    }

    function tm(kk) {
      let {
        icon: mk,
        name: Gk,
        selected: Qk,
        equipped: hk,
        locked: ck,
        ownedTier: xk,
        tiers: Hk,
        buttonRef: Jk,
        onSelect: dk
      } = kk;
      const {
        t: Zk
      } = (0, jk.F)();
      return (0, Lk.jsxs)(wk, {
        icon: (0, Lk.jsx)(vk, {
          itemName: mk
        }),
        name: Gk,
        selected: Qk,
        locked: ck,
        buttonRef: Jk,
        onSelect: dk,
        children: [hk && (0, Lk.jsx)("span", {
          className: "BoardBadge",
          children: Zk(`${ik}:loadoutEquippedBadge`)
        }), ck && (0, Lk.jsx)("span", {
          className: "BoardBadge Muted",
          children: Zk(`${ik}:loadoutLocked`)
        }), !ck && (0, Lk.jsx)(mm.c, {
          owned: xk,
          total: Hk
        })]
      })
    }

    function Bm(kk) {
      let {
        view: mk,
        controller: Gk
      } = kk;
      const Qk = mk.loadout,
        hk = Rm();
      if ("loadoutPerks" === mk.slot) return (0, Lk.jsx)("div", {
        className: "BoardTiles",
        children: Qk.loadoutPerks.map((kk => (0, Lk.jsx)(tm, {
          icon: kk.loadoutPerkIcon,
          name: kk.loadoutPerkName,
          selected: mk.selectedId === kk.loadoutPerkId,
          equipped: kk.loadoutPerkEquipped,
          locked: !kk.loadoutPerkOwned,
          ownedTier: 0,
          tiers: 0,
          buttonRef: hk("Ue", kk.loadoutPerkId),
          onSelect: () => {
            Gk.select(kk.loadoutPerkId)
          }
        }, kk.loadoutPerkId)))
      });
      const ck = cm(Qk, mk.slot);
      return (0, Lk.jsx)("div", {
        className: "BoardTiles",
        children: ck.loadoutSlotOptions.map((kk => (0, Lk.jsx)(tm, {
          icon: kk.loadoutOptionIcon,
          name: kk.loadoutOptionName,
          selected: mk.selectedId === kk.loadoutOptionId,
          equipped: ck.loadoutSlotEquippedId === kk.loadoutOptionId,
          locked: 0 === kk.loadoutOptionOwnedTier,
          ownedTier: kk.loadoutOptionOwnedTier,
          tiers: kk.loadoutOptionTiers.length,
          buttonRef: hk("Ue", kk.loadoutOptionId),
          onSelect: () => {
            Gk.select(kk.loadoutOptionId)
          }
        }, kk.loadoutOptionId)))
      })
    }

    function Nm(kk) {
      let {
        loadout: mk
      } = kk;
      return (0, Lk.jsx)(Yk, {
        coins: mk.loadoutCoins,
        children: mk.loadoutHeldParts.filter((kk => kk.loadoutHeldPartAmount > 0)).map((kk => (0, Lk.jsx)(uk, {
          itemName: kk.loadoutHeldPartItem,
          amount: kk.loadoutHeldPartAmount
        }, kk.loadoutHeldPartCurrency)))
      })
    }

    function Wm(kk) {
      let {
        controller: mk
      } = kk;
      const Gk = (0, Zk.k)(em, mk.getSnapshot()),
        {
          t: Qk
        } = (0, jk.F)();
      if (null === Gk.loadout) return null;
      const hk = Gk.notice;
      return (0, Lk.jsx)(im, {
        view: Gk,
        onDismiss: mk.dismiss,
        children: (0, Lk.jsxs)(Tk, {
          open: Gk.open,
          onDismiss: mk.dismiss,
          title: Qk(`${ik}:loadoutTitle`),
          className: "ContainmentLoadoutPanel",
          headerExtra: (0, Lk.jsx)(Nm, {
            loadout: Gk.loadout
          }),
          statusRefused: null === hk || void 0 === hk ? void 0 : hk.loadoutNoticeRefused,
          status: (0, Lk.jsxs)(Lk.Fragment, {
            children: [(0, Lk.jsx)("span", {
              className: "LoadoutRadioBadge",
              children: Qk(`${ik}:loadoutRadioBadge`)
            }), null !== hk && Qk(`${ik}:${hk.loadoutNoticeKey}`, {
              name: hk.loadoutNoticeName,
              tier: (0, km.D)(hk.loadoutNoticeTier),
              max: String(Gk.loadout.loadoutMaxPerks)
            })]
          }),
          children: [(0, Lk.jsx)(Km, {
            view: Gk,
            controller: mk
          }), (0, Lk.jsx)(Bm, {
            view: Gk,
            controller: mk
          }), (0, Lk.jsx)(Om, {
            view: Gk,
            controller: mk
          })]
        })
      })
    }

    function Vm(kk, mk, Gk) {
      const Qk = kk.locatorEntries.find((kk => kk.locatorEntryId === Gk));
      if (!Qk) return null;
      const hk = Qk.locatorEntryName;
      if ("locatorDisarm" === mk) return Qk.locatorEntryArmed ? {
        board: zm(kk, null),
        notice: Am("locatorNoticeDisarmed", hk)
      } : null;
      if ("locatorArm" === mk) return Qk.locatorEntryOwned && !Qk.locatorEntryArmed ? {
        board: zm(kk, Gk),
        notice: Am("locatorNoticeArmed", hk)
      } : null;
      if (Qk.locatorEntryOwned || kk.locatorCoins < Qk.locatorEntryPrice) return null;
      const ck = zm({
        ...kk,
        locatorCoins: kk.locatorCoins - Qk.locatorEntryPrice
      }, Gk);
      return {
        board: {
          ...ck,
          locatorEntries: ck.locatorEntries.map((kk => kk.locatorEntryId === Gk ? {
            ...kk,
            locatorEntryOwned: !0
          } : kk))
        },
        notice: Am("locatorNoticeBought", hk)
      }
    }

    function zm(kk, mk) {
      return {
        ...kk,
        locatorEntries: kk.locatorEntries.map((kk => {
          const Gk = kk.locatorEntryId === mk;
          return kk.locatorEntryArmed === Gk ? kk : {
            ...kk,
            locatorEntryArmed: Gk
          }
        }))
      }
    }

    function Am(kk, mk) {
      return {
        locatorNoticeKey: kk,
        locatorNoticeRefused: !1,
        locatorNoticeName: mk
      }
    }
    const ym = "containmentLocatorView";
    class Fm extends Gm {
      constructor(kk, mk, Gk, Qk) {
        super(kk, mk, Gk, Qk, ((kk, mk) => ({
          messageType: "containmentLocatorAction",
          data: {
            locatorAction: kk,
            locatorAnomalyId: mk
          }
        })), Vm), this.snapshot = this.buildSnapshot()
      }
      messageOpens(kk) {
        return kk.locatorMessageOpens
      }
      messageNotice(kk) {
        return kk.locatorNotice
      }
      openingSelection(kk) {
        var mk;
        const Gk = kk.locatorEntries;
        return (null !== (mk = Gk.find((kk => kk.locatorEntryArmed))) && void 0 !== mk ? mk : Gk[0]).locatorEntryId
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
    const fm = {
        locatorContained: `${ik}:locatorFlavourContained`,
        locatorEncountered: `${ik}:locatorFlavourEncountered`,
        locatorUnseen: `${ik}:locatorFlavourUnseen`
      },
      rm = {
        codexAnyDifficulty: null,
        codexNormalOnly: `${ik}:locatorAttunedNormal`,
        codexHardOnly: `${ik}:locatorAttunedHard`
      };

    function sm() {
      return (0, Lk.jsx)(Lk.Fragment, {
        children: Array.from({
          length: 5
        }, ((kk, mk) => (0, Lk.jsx)("span", {
          className: "LocatorFly",
          children: (0, Lk.jsx)("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
            alt: "",
            draggable: !1
          })
        }, mk)))
      })
    }

    function kG(kk) {
      let {
        entry: mk
      } = kk;
      const {
        t: Gk
      } = (0, jk.F)();
      return mk.locatorEntryArmed ? (0, Lk.jsx)("span", {
        className: "BoardBadge Armed",
        children: Gk(`${ik}:locatorArmedBadge`)
      }) : mk.locatorEntryOwned ? (0, Lk.jsx)("span", {
        className: "BoardBadge",
        children: Gk(`${ik}:locatorOwnedBadge`)
      }) : null
    }

    function mG(kk) {
      let {
        entry: mk,
        coins: Gk,
        inTile: Qk = !1
      } = kk;
      return (0, Lk.jsx)(uk, {
        itemName: Ik,
        amount: mk.locatorEntryPrice,
        held: Gk,
        inTile: Qk
      })
    }

    function GG(kk) {
      let {
        view: mk,
        controller: Gk,
        entry: Qk
      } = kk;
      const {
        t: hk
      } = (0, jk.F)(), ck = Qk.locatorEntryId, xk = mk.locators.locatorEntries.find((kk => kk.locatorEntryArmed && kk !== Qk));
      return (0, Lk.jsxs)("div", {
        className: "BoardActions",
        children: [Qk.locatorEntryArmed && (0, Lk.jsx)(ek.ab, {
          disabled: mk.pending,
          onClick: () => {
            Gk.act("locatorDisarm", ck)
          },
          children: hk(`${ik}:locatorDisarm`)
        }), Qk.locatorEntryOwned && !Qk.locatorEntryArmed && (0, Lk.jsx)(ek.d, {
          disabled: mk.pending,
          onClick: () => {
            Gk.act("locatorArm", ck)
          },
          children: hk(`${ik}:locatorArm`)
        }), !Qk.locatorEntryOwned && (0, Lk.jsxs)("div", {
          className: "LocatorBuy",
          children: [(0, Lk.jsx)(mG, {
            entry: Qk,
            coins: mk.locators.locatorCoins
          }), (0, Lk.jsx)(ek.k, {
            disabled: mk.locators.locatorCoins < Qk.locatorEntryPrice || mk.pending,
            onClick: () => {
              Gk.act("locatorBuy", ck)
            },
            children: hk(`${ik}:locatorBuy`)
          })]
        }), xk && !Qk.locatorEntryArmed && (0, Lk.jsx)("span", {
          className: "BoardHint",
          children: hk(`${ik}:locatorReplacesHint`, {
            name: xk.locatorEntryName
          })
        })]
      })
    }

    function QG(kk) {
      let {
        entry: mk
      } = kk;
      return "locatorUnseen" === mk.locatorEntryStanding ? (0, Lk.jsx)(vk, {
        itemName: "Compass"
      }) : (0, Lk.jsx)(Sk, {
        anomalyId: mk.locatorEntryId,
        caught: "locatorContained" === mk.locatorEntryStanding
      })
    }

    function hG(kk) {
      let {
        view: mk,
        controller: Gk,
        entry: Qk
      } = kk;
      const {
        t: hk
      } = (0, jk.F)(), ck = rm[Qk.locatorEntryDifficulty];
      return (0, Lk.jsxs)("section", {
        className: "BoardDetail",
        children: [(0, Lk.jsxs)("div", {
          className: dk()("LocatorLabel", {
            Armed: Qk.locatorEntryArmed
          }),
          children: [(0, Lk.jsx)(Ek, {
            icon: (0, Lk.jsx)(QG, {
              entry: Qk
            }),
            name: hk(`${ik}:locatorName`, {
              name: Qk.locatorEntryName
            }),
            children: (0, Lk.jsx)(kG, {
              entry: Qk
            })
          }), (0, Lk.jsx)("p", {
            className: "BoardDescription",
            children: hk(Qk.locatorEntryArmed ? `${ik}:locatorFlavourArmed` : fm[Qk.locatorEntryStanding])
          }), null !== ck && (0, Lk.jsx)("p", {
            className: "LocatorAttuned",
            children: hk(ck)
          }), (0, Lk.jsx)("p", {
            className: "BoardDescription LocatorUsage",
            children: hk(`${ik}:locatorUsage`)
          })]
        }), (0, Lk.jsx)(GG, {
          view: mk,
          controller: Gk,
          entry: Qk
        })]
      })
    }

    function cG(kk) {
      let {
        controller: mk
      } = kk;
      const Gk = (0, Zk.k)(ym, mk.getSnapshot()),
        {
          t: Qk
        } = (0, jk.F)(),
        hk = Gk.locators;
      if (null === hk) return null;
      const ck = hk.locatorEntries.find((kk => kk.locatorEntryId === Gk.selectedId)),
        xk = Gk.notice;
      return (0, Lk.jsxs)(Tk, {
        open: Gk.open,
        onDismiss: mk.dismiss,
        title: Qk(`${ik}:locatorTitle`),
        className: "ContainmentLocatorPanel",
        decor: (0, Lk.jsx)(sm, {}),
        headerExtra: (0, Lk.jsx)(Yk, {
          coins: hk.locatorCoins
        }),
        statusRefused: null === xk || void 0 === xk ? void 0 : xk.locatorNoticeRefused,
        status: (0, Lk.jsxs)(Lk.Fragment, {
          children: [(0, Lk.jsx)("span", {
            className: "LocatorKeeperBadge",
            children: Qk(`${ik}:locatorKeeperName`)
          }), null !== xk && Qk(`${ik}:${xk.locatorNoticeKey}`, {
            name: xk.locatorNoticeName
          })]
        }),
        children: [(0, Lk.jsx)("div", {
          className: "BoardTiles",
          children: hk.locatorEntries.map((kk => (0, Lk.jsxs)(wk, {
            icon: (0, Lk.jsx)(QG, {
              entry: kk
            }),
            name: kk.locatorEntryName,
            selected: kk === ck,
            locked: !1,
            className: dk()("LocatorTag", {
              Armed: kk.locatorEntryArmed
            }),
            onSelect: () => {
              mk.select(kk.locatorEntryId)
            },
            children: [(0, Lk.jsx)(kG, {
              entry: kk
            }), !kk.locatorEntryOwned && (0, Lk.jsx)(mG, {
              entry: kk,
              coins: hk.locatorCoins,
              inTile: !0
            })]
          }, kk.locatorEntryId)))
        }), (0, Lk.jsx)(hG, {
          view: Gk,
          controller: mk,
          entry: ck
        })]
      })
    }

    function xG(kk) {
      let {
        loadout: mk,
        codex: Gk,
        locator: Qk
      } = kk;
      return (0, Lk.jsxs)(Lk.Fragment, {
        children: [(0, Lk.jsx)(Wm, {
          controller: mk
        }), (0, Lk.jsx)(sk, {
          controller: Gk
        }), (0, Lk.jsx)(cG, {
          controller: Qk
        })]
      })
    }
    var HG = Gk(45253);
    class JG {
      constructor(kk) {
        this.sendMessageToServer = kk, this.replyTimer = null, this.listeners = new Set
      }
      isPending() {
        return null !== this.replyTimer
      }
      send(kk, mk) {
        return !this.isPending() && (this.replyTimer = setTimeout((() => {
          this.replyTimer = null, mk(), this.notify()
        }), HG.c), this.sendMessageToServer(kk), this.notify(), !0)
      }
      settle() {
        return null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null, !0)
      }
      subscribe(kk) {
        return this.listeners.add(kk), () => {
          this.listeners.delete(kk)
        }
      }
      dispose() {
        this.settle(), this.listeners.clear()
      }
      notify() {
        for (const kk of this.listeners) kk()
      }
    }
    var dG = Gk(65726);
    const ZG = new Map([
      ["npc_general", gm],
      ["npc_tentacle_guy", dG]
    ]);

    function jG(kk) {
      const mk = ZG.get(kk);
      if (void 0 === mk) return null;
      const Gk = document.createElement("img");
      return Gk.src = mk, Gk.alt = "", Gk.draggable = !1, Gk.style.imageRendering = "pixelated", Gk
    }
    const MG = function() {
      let kk, mk = !1,
        Gk = null,
        Jk = null;
      const dk = [],
        Zk = kk => {
          for (const mk of dk) mk !== kk && mk.close();
          (0, Hk.E)()
        },
        jk = kk => {
          kk && (0, Hk.r)()
        },
        Mk = new JG((mk => {
          kk.sendMessageToServer(mk.messageType, mk.data)
        })),
        nk = new Xm((kk => {
          xk.l.Ij(em, kk, !0)
        }), Zk, jk, Mk),
        ek = new bk((kk => {
          xk.l.Ij(Kk, kk, !0)
        }), Zk, jk),
        Xk = new Fm((kk => {
          xk.l.Ij(ym, kk, !0)
        }), Zk, jk, Mk);
      dk.push(nk, ek, Xk);
      return {
        onCreate: mk => {
          kk = mk, Gk = (0, Hk.S)(null, {
            content: (0, Qk.createElement)(xG, {
              loadout: nk,
              codex: ek,
              locator: Xk
            }),
            onClose: () => {
              for (const kk of dk) kk.close()
            }
          }), Jk = (0, ck.d)(jG)
        },
        onReceivedMessageFromServer: (kk, mk) => {
          "containmentLoadout" === kk ? nk.fj(mk) : "containmentLoadoutClose" === kk ? nk.isOpen() && (nk.close(), (0, Hk.p)()) : "containmentCodex" === kk ? ek.fj(mk) : "containmentLocator" === kk && Xk.fj(mk)
        },
        kM: () => {
          mk || hk.b.get("loadingOverlayVisible") || (mk = !0, kk.sendMessageToServer("containmentEntered", null))
        },
        onClose: () => {
          var kk, mk;
          null === (kk = Gk) || void 0 === kk || kk(), Gk = null, null === (mk = Jk) || void 0 === mk || mk(), Jk = null;
          for (const Gk of dk) Gk.dispose();
          Mk.dispose()
        }
      }
    }
  },
  38899: (kk, mk, Gk) => {
    Gk.d(mk, {
      B: () => Yk,
      E: () => Ok,
      G: () => wk,
      K: () => Kk,
      c: () => Jk,
      e: () => vk,
      i: () => Hk,
      m: () => ak,
      o: () => Ik,
      p: () => Rk,
      s: () => Dk,
      u: () => uk,
      w: () => ik,
      z: () => Ek
    });
    var Qk = Gk(39);
    const hk = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      ck = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      xk = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      Hk = ck.filter((kk => "docsButton" !== kk)),
      Jk = xk.filter((kk => "aiHelperButton" !== kk)),
      dk = "codeEditorTutorials",
      Zk = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      jk = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let Mk = null,
      nk = null;
    const ek = new Set,
      Xk = new Set;
    let Uk = null;
    const gk = new Set,
      lk = new Set;

    function pk() {
      lk.forEach((kk => {
        kk()
      }))
    }

    function qk() {
      if (!Mk) {
        const kk = Qk.j.getItem(dk);
        Mk = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof kk && null !== kk ? kk : {}
        }
      }
      return Mk
    }

    function Ck(kk) {
      const mk = qk();
      mk[kk] || (Mk = {
        ...mk,
        [kk]: !0
      }, Qk.j.setItem(dk, Mk))
    }

    function Rk(kk) {
      return "docsOverview" === kk ? ck : "aiHelperOverview" === kk ? xk : nk ? hk[nk] : []
    }

    function Pk(kk) {
      return ("worldCodeButton" !== kk || !qk().worldCodeIntroShown) && !gk.has(kk)
    }

    function Lk(kk) {
      var mk;
      return (null === (mk = Uk) || void 0 === mk ? void 0 : mk.name) === kk ? Uk.stepsDone : ek
    }

    function ik(kk, mk) {
      if (! function(kk) {
          return Uk ? Uk.name === kk : "welcome" === kk
        }(kk) || !Pk(mk) || Lk(kk).has(mk)) return !1;
      if (Uk) return !0;
      const Gk = Zk[mk];
      return Gk ? !qk()[Gk] || Xk.has(mk) : !qk()[jk[kk]]
    }

    function Ik(kk) {
      var mk;
      return null !== (mk = Rk(kk).find((mk => ik(kk, mk)))) && void 0 !== mk ? mk : null
    }

    function Tk(kk) {
      var mk;
      Ck(jk[kk]), (null === (mk = Uk) || void 0 === mk ? void 0 : mk.name) === kk && (Uk = null)
    }

    function vk(kk) {
      const mk = (Uk ? [Uk.name] : ["welcome", "docsOverview"]).find((mk => Ik(mk) === kk));
      if (!mk) return;
      Lk(mk).add(kk);
      const Gk = Zk[kk];
      Gk && (Ck(Gk), Uk || Xk.add(kk)), null === Ik(mk) && Tk(mk), pk()
    }

    function Sk(kk, mk) {
      const Gk = Rk(kk),
        Qk = Lk(kk);
      for (let hk = Gk.indexOf(mk) - 1; hk >= 0; hk--)
        if (Qk.has(Gk[hk]) && Pk(Gk[hk])) return Gk[hk];
      return null
    }

    function uk(kk, mk) {
      return null !== Sk(kk, mk)
    }

    function Dk(kk, mk) {
      const Gk = Sk(kk, mk);
      Gk && (Lk(kk).delete(Gk), pk())
    }

    function ak(kk) {
      Tk(kk), "welcome" === kk && Rk("welcome").forEach((kk => {
        const mk = Zk[kk];
        mk && Ck(mk)
      })), pk()
    }

    function wk(kk) {
      Uk = {
        name: kk,
        stepsDone: new Set
      }, pk()
    }

    function Ek() {
      (Uk || 0 !== ek.size || 0 !== Xk.size) && (Uk = null, ek.clear(), Xk.clear(), pk())
    }

    function Yk(kk, mk) {
      const Gk = mk ? kk : nk === kk ? null : nk;
      Gk !== nk && (nk = Gk, pk())
    }

    function Ok(kk, mk) {
      gk.has(kk) === mk && (mk ? gk.delete(kk) : gk.add(kk), pk())
    }

    function Kk(kk) {
      return lk.add(kk), () => {
        lk.delete(kk)
      }
    }
  },
  65610: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
  },
  65612: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
  },
  65618: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
  },
  65623: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/brood-father.e48391955a574c1155fa.webp"
  },
  65630: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
  },
  65638: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
  },
  65642: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
  },
  65648: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
  },
  65653: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
  },
  65658: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
  },
  65661: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
  },
  65666: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
  },
  65671: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
  },
  65675: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/hollow-choir.05f9c51994aecece852a.webp"
  },
  65678: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/magma-warden-uncaught.5308736fbb8a503cdfc7.webp"
  },
  65686: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/magma-warden.cc4302a49a39ae962a31.webp"
  },
  65688: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/patient-zero-uncaught.1f9ec012a14c4dbdcc8f.webp"
  },
  65691: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/patient-zero.cc76984bb20e9f9ace76.webp"
  },
  65700: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/siege-engine-uncaught.88e0ad7fec37ba2b4a2e.webp"
  },
  65706: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/siege-engine.b2e2382e415f4ae470ac.webp"
  },
  65709: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/warp-stalker-uncaught.c3b1b82ecb18446b71b0.webp"
  },
  65715: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/warp-stalker.851972c629601b668aa7.webp"
  },
  65726: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);