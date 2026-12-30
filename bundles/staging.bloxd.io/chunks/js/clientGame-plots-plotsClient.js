export const id = 28;
export const ids = [28];
export const modules = {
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
  65608: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Sw,
      f: () => sw,
      i: () => Ow,
      l: () => Kw,
      m: () => vw
    });
    const sw = 1.001,
      Kw = .501,
      ow = .025,
      vw = .75;
    const Ow = .08,
      Ww = 4;

    function Sw() {
      const ww = Kw,
        dw = ow,
        xw = ww - dw / 2,
        sw = (2 * ww - 2 * dw) / (2 * Ww - 1),
        vw = [];
      for (const Kw of [-xw, xw])
        for (const ow of [-xw, xw])
          for (let xw = 0; xw < Ww; xw++) {
            const Ow = -ww + dw + sw * (2 * xw + .5);
            vw.push([sw, dw, dw, Ow, Kw, ow]), vw.push([dw, sw, dw, Kw, Ow, ow]), vw.push([dw, dw, sw, Kw, ow, Ow])
          }
      for (const Kw of [-xw, xw])
        for (const ww of [-xw, xw])
          for (const sw of [-xw, xw]) vw.push([dw, dw, dw, Kw, ww, sw]);
      return vw
    }
  },
  66154: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Ow,
      f: () => Ww,
      g: () => vw,
      j: () => Sw,
      l: () => Cw
    });
    var sw = xw(66158),
      Kw = xw(65617);
    const ow = .35,
      vw = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      Ow = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      Ww = [.95, .2, .15];
    class Sw {
      constructor() {
        this.groups = []
      }
      add(ww, dw, xw, Kw, ow) {
        let vw = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : sw.e;
        for (const sw of this.groups)
          if (bw(sw, Kw, ow)) return sw.cells.push(ww, dw, xw), void sw.boxes.push(vw);
        this.groups.push({
          rgb: Kw,
          look: ow,
          cells: [ww, dw, xw],
          boxes: [vw]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class Cw {
      constructor(ww) {
        this.api = ww, this.shown = []
      }
      show(ww) {
        const dw = [];
        for (const xw of ww) {
          const ww = this.shown.findIndex((ww => {
            let {
              group: dw
            } = ww;
            return bw(dw, xw.rgb, xw.look) && mw(dw, xw)
          })); - 1 === ww ? dw.push(this.build(xw)) : (dw.push(this.shown[ww]), this.shown.splice(ww, 1))
        }
        this.dispose(), this.shown = dw
      }
      dispose() {
        for (const {
            meshes: ww
          }
          of this.shown)
          for (const dw of ww) this.api.disposeGameMesh(dw);
        this.shown = []
      }
      build(ww) {
        const {
          rgb: dw,
          look: xw,
          boxes: sw
        } = ww, vw = [dw[0] + (1 - dw[0]) * ow, dw[1] + (1 - dw[1]) * ow, dw[2] + (1 - dw[2]) * ow], Ow = [this.buildMesh(ww.cells, dw, xw.alpha, ((ww, dw, Kw, ow) => {
          Hw(ww, dw, Kw, sw[ow], xw.size, !1)
        })), this.buildMesh(ww.cells, vw, xw.alpha, ((ww, dw, Kw, ow) => {
          Hw(ww, dw, Kw, sw[ow], xw.size, !0)
        }))];
        return xw.crossed && Ow.push(this.buildMesh(ww.cells, dw, .9, ((ww, dw, sw) => {
          (0, Kw.l)(ww, dw, sw, xw.size + .01, .12)
        }))), {
          group: ww,
          meshes: Ow
        }
      }
      buildMesh(ww, dw, xw, sw) {
        const Kw = [ww[0], ww[1], ww[2]],
          ow = [],
          vw = [];
        for (let Ow = 0; Ow < ww.length; Ow += 3) sw(ow, vw, [ww[Ow] - Kw[0] + .5, ww[Ow + 1] - Kw[1] + .5, ww[Ow + 2] - Kw[2] + .5], Ow / 3);
        return this.api.createGameMesh({
          positions: ow,
          indices: vw
        }, {
          rgb: [dw[0], dw[1], dw[2]],
          alpha: xw
        }, Kw)
      }
    }

    function Hw(ww, dw, xw, sw, ow, vw) {
      for (let Ow = 0; Ow < sw.length; Ow += 6) {
        const Ww = [0, 0, 0],
          Sw = [0, 0, 0];
        for (let ww = 0; ww < 3; ww++) Ww[ww] = xw[ww] + ((sw[Ow + ww] + sw[Ow + ww + 3]) / 2 - .5) * ow, Sw[ww] = (sw[Ow + ww + 3] - sw[Ow + ww]) * ow;
        (0, Kw.e)(ww, dw, Ww, Sw, vw)
      }
    }

    function bw(ww, dw, xw) {
      return ww.rgb[0] === dw[0] && ww.rgb[1] === dw[1] && ww.rgb[2] === dw[2] && ww.look === xw
    }

    function mw(ww, dw) {
      if (ww.cells.length !== dw.cells.length) return !1;
      for (let xw = 0; xw < ww.cells.length; xw++)
        if (ww.cells[xw] !== dw.cells[xw]) return !1;
      return ww.boxes.every(((ww, xw) => ww === dw.boxes[xw]))
    }
  },
  66167: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      default: () => NK
    });
    const sw = [0, 90, 180, 270],
      Kw = "plotsBlueprintRequest";
    var ow = xw(66),
      vw = xw(5027),
      Ow = xw(14),
      Ww = xw(2038),
      Sw = xw(2805),
      Cw = xw(1567),
      Hw = xw(1412),
      bw = xw.n(Hw),
      mw = xw(2303),
      Dw = xw(43338),
      Yw = xw(42888),
      tw = xw(1943),
      Mw = xw(2991),
      nw = xw(2802),
      Vw = xw(6675),
      Iw = xw(2579);

    function Nw() {}
    const Pw = (0, ow.createContext)({
      hint: null,
      journalRef: Nw,
      placementCardRef: Nw,
      buildRef: Nw
    });
    var yw = xw(17);
    const Ew = [
        ["farm_hut", "farm_house", "farm_barn"],
        ["rusticHome_tent", "rusticHome_cabin", "rusticHome_house"],
        ["market_stand", "market_stall", "market_shop"],
        ["castle_wall", "castle_gate", "castle_tower"]
      ],
      fw = {
        farm_hut: {
          displayName: {
            translationKey: "plotsGame:blueprintFarmHut"
          },
          tier: "small"
        },
        farm_house: {
          displayName: {
            translationKey: "plotsGame:blueprintFarmHouse"
          },
          tier: "medium"
        },
        farm_barn: {
          displayName: {
            translationKey: "plotsGame:blueprintFarmBarn"
          },
          tier: "large"
        },
        rusticHome_tent: {
          displayName: {
            translationKey: "plotsGame:blueprintRusticHomeTent"
          },
          tier: "small"
        },
        rusticHome_cabin: {
          displayName: {
            translationKey: "plotsGame:blueprintRusticHomeCabin"
          },
          tier: "medium"
        },
        rusticHome_house: {
          displayName: {
            translationKey: "plotsGame:blueprintRusticHomeHouse"
          },
          tier: "large"
        },
        market_stand: {
          displayName: {
            translationKey: "plotsGame:blueprintMarketStand"
          },
          tier: "small"
        },
        market_stall: {
          displayName: {
            translationKey: "plotsGame:blueprintMarketStall"
          },
          tier: "medium"
        },
        market_shop: {
          displayName: {
            translationKey: "plotsGame:blueprintMarketShop"
          },
          tier: "large"
        },
        castle_wall: {
          displayName: {
            translationKey: "plotsGame:blueprintCastleWall"
          },
          tier: "small"
        },
        castle_gate: {
          displayName: {
            translationKey: "plotsGame:blueprintCastleGate"
          },
          tier: "large"
        },
        castle_tower: {
          displayName: {
            translationKey: "plotsGame:blueprintCastleTower"
          },
          tier: "large"
        }
      },
      Jw = ["small", "medium", "large"].flatMap((ww => Ew.flat().filter((dw => fw[dw].tier === ww))));

    function pw(ww) {
      return fw[ww]
    }
    const Tw = new Map(Ew.flatMap((ww => ww.slice(1).map(((dw, xw) => [dw, ww[xw]])))));

    function Uw(ww) {
      var dw;
      return null !== (dw = Tw.get(ww)) && void 0 !== dw ? dw : null
    }
    const iw = {
      farm_hut: {
        key: "plotsGame:journalNoteFarmHut",
        firstBuild: !0
      },
      rusticHome_tent: {
        key: "plotsGame:journalNoteRusticHomeTent",
        firstBuild: !1
      },
      castle_tower: {
        key: "plotsGame:journalNoteCastleTower",
        firstBuild: !1
      },
      farm_house: {
        key: "plotsGame:journalNoteFarmHouse",
        firstBuild: !1
      },
      farm_barn: {
        key: "plotsGame:journalNoteFarmBarn",
        firstBuild: !1
      }
    };

    function aw(ww, dw) {
      const xw = new Set(ww),
        sw = function(ww) {
          const dw = new Set(ww);
          return new Set(Jw.filter((ww => {
            const xw = Uw(ww);
            return null === xw || dw.has(xw)
          })))
        }(xw);
      return Jw.map((ww => {
        const Kw = ww === dw;
        if (xw.has(ww)) return {
          id: ww,
          active: Kw,
          note: null,
          state: "completed",
          unlockedBy: null
        };
        const ow = iw[ww],
          vw = void 0 === ow || ow.firstBuild && xw.size > 0 ? null : ow.key;
        return sw.has(ww) ? {
          id: ww,
          active: Kw,
          note: vw,
          state: "open",
          unlockedBy: null
        } : {
          id: ww,
          active: Kw,
          note: vw,
          state: "locked",
          unlockedBy: Uw(ww)
        }
      }))
    }
    const Aw = "plotsJournalChanged";
    class jw {
      constructor(ww, dw) {
        this.api = ww, this.placement = dw, this.pages = null, this.openRequested = null, this.openedOffered = !1, this.reported = new Set, this.onOpened = () => {
          this.placement.stop(), this.report(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
        }, this.build = ww => {
          this.placement.start(ww), (0, vw.m)()
        }, this.putAway = () => {
          this.api.sendMessageToServer(Kw, {
            plotsBlueprintAction: "plotsCancel"
          })
        }
      }
      getPages() {
        return this.pages
      }
      qb(ww) {
        let [, dw, xw] = ww;
        this.pages = aw(dw, xw), yw.m.Mb(Aw, this.pages, !0)
      }
      openFromServer(ww) {
        let [, dw] = ww;
        this.openRequested = dw, this.rb()
      }
      rb() {
        const ww = this.openRequested;
        null === ww || Ow.c.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, mw.q)() || (0, Iw.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = ww, (0, vw.B)()))
      }
      report(ww) {
        this.reported.has(ww) || (this.reported.add(ww), this.api.sendMessageToServer(Kw, {
          plotsBlueprintAction: "plotsReport",
          plotsReportStep: ww
        }))
      }
    }
    var hw = xw(1446);
    const qw = "KeyJ";

    function uw(ww) {
      let {
        journal: dw
      } = ww;
      const xw = (0, Ww.j)(Aw, dw.getPages()),
        {
          isTouchScreen: sw
        } = (0, Ow.o)(["isTouchScreen"]),
        {
          t: Kw
        } = (0, Cw.I)(),
        Sw = (0, ow.useContext)(Pw),
        Hw = null !== xw;
      return (0, ow.useEffect)((() => Hw ? (0, Dw.c)(qw) : void 0), [Hw]), (0, Vw.b)((ww => Hw && ww.code === qw && !ww.repeat && !(0, Iw.isTypingInInput)()), (ww => {
        (0, mw.T)(ww, !0, vw.B)
      })), null === xw ? null : (0, hw.jsx)(Yw.h, {
        placement: "topRight",
        children: (0, hw.jsx)("div", {
          className: "PlotsJournalButtonContainer",
          children: (0, hw.jsxs)("button", {
            ref: Sw.journalRef,
            type: "button",
            className: bw()("PlotsJournalButton SmallTextBold", {
              Touch: sw
            }),
            onClick: vw.B,
            children: [(0, hw.jsx)("span", {
              className: "PlotsJournalButtonIcon",
              children: (0, hw.jsx)(Mw.e, {
                itemName: "Book",
                amount: 0
              })
            }), Kw("plotsGame:journalButton"), !sw && (0, hw.jsx)(nw.e, {
              className: "PlotsJournalButtonKey",
              keyCode: qw
            }), "openJournal" === Sw.hint && (0, hw.jsx)(tw.b, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon HandLeftAnim PlotsJournalButtonHand"
            })]
          })
        })
      })
    }
    var rw = xw(10389);
    const lw = [0, 90, 180, 270],
      kw = /^(meta\|rot\d)\|([lrud]+)$/,
      Qw = "nesw",
      Rw = /^meta\|([nesw]*)\|?(Stacked)?$/,
      zw = ["nx", "px", "ny", "py", "nz", "pz"],
      ew = [
        [-1, 0, 0],
        [1, 0, 0],
        [0, -1, 0],
        [0, 1, 0],
        [0, 0, -1],
        [0, 0, 1]
      ],
      Gw = /^meta\|conn\|([a-z_]+)$/;

    function Fw(ww, dw, xw) {
      const sw = new Set(ww.split("_").map((ww => {
        const [sw, Kw, ow] = ew[zw.indexOf(ww)];
        let [vw, Ow] = [sw, ow];
        xw && ([vw, Ow] = [Ow, vw]);
        for (let xw = 0; xw < dw; xw++)[vw, Ow] = [-Ow, vw];
        return ew.findIndex((ww => ww[0] === vw && ww[1] === Kw && ww[2] === Ow))
      })));
      return zw.filter(((ww, dw) => sw.has(dw))).join("_")
    }
    const Zw = /^(meta\|rot\d(?:\|Up|\|Down)?)\|conn\|([a-z_]+)$/,
      Xw = /(?:^| )Glass Pane$/,
      Bw = /^Patterned .+ Glass Pane$/,
      Lw = /^meta\|([xz])(?:\|([a-z_]+))?$/,
      gw = /^meta\|arms\|([a-z_]+)(?:\|([xz]))?$/,
      wd = {
        x: "ny_py_nz_pz",
        z: "nx_px_ny_py"
      };

    function dd(ww) {
      const dw = ww.split("_").filter((ww => !ww.endsWith("y")));
      return 2 !== dw.length ? void 0 : dw[0][0] === dw[1][0] ? "z" : "x"
    }
    const xd = function(ww) {
      const dw = new WeakMap;
      return (xw, sw) => {
        let Kw = dw.get(xw);
        return void 0 === Kw && (Kw = ww(xw, sw), dw.set(xw, Kw)), Kw
      }
    }((ww => new sd(ww)));
    class sd {
      constructor(ww) {
        this.blockMetadata = ww, this.blockIdMappings = new Map, this.maxBlockId = void 0;
        const dw = new Set(Object.keys(ww).map((dw => ww[dw].id)));
        dw.add(0), this.maxBlockId = Math.max(...dw)
      }
      static
      for (ww) {
        return xd(ww)
      }
      getBlockIdMapping(ww, dw) {
        const xw = this.getBlockIdMappingKey(ww, dw);
        let sw = this.blockIdMappings.get(xw);
        return void 0 === sw && lw.includes(ww) && (sw = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, ww, dw), this.blockIdMappings.set(xw, sw)), sw
      }
      turnBlockId(ww, dw, xw) {
        return this.mapBlockId(this.blockMetadata[ww], dw, this.getRotationMapping(dw, xw), xw)
      }
      getBlockIdMappingKey(ww, dw) {
        return `r${ww}|m${Number(dw)}`
      }
      createBlockIdMapping(ww, dw, xw, sw) {
        const Kw = new Uint16Array(dw + 1),
          ow = this.getRotationMapping(xw, sw);
        for (const vw in ww) {
          const dw = ww[vw];
          Kw[dw.id] = this.mapBlockId(dw, xw, ow, sw)
        }
        return Kw
      }
      getRotationMapping(ww, dw) {
        const xw = Math.round(ww / 90),
          sw = new Uint8Array(4);
        for (let Kw = 0; Kw < 4; Kw++) sw[Kw] = (4 + Kw - xw) % 4;
        if (dw) {
          let ww = sw[0];
          sw[0] = sw[1], sw[1] = ww, ww = sw[2], sw[2] = sw[3], sw[3] = ww
        }
        return sw
      }
      mapBlockId(ww, dw, xw, sw) {
        var Kw, ow, vw, Ow;
        const {
          blockMetadata: Ww
        } = this, Sw = Math.round(dw / 90), {
          id: Cw,
          meta: Hw
        } = ww, {
          rot: bw,
          rootName: mw,
          metaStr: Dw
        } = Hw;
        let Yw;
        const [, tw, Mw] = null !== (Kw = Rw.exec(Dw)) && void 0 !== Kw ? Kw : [], nw = !0 === (null === (ow = Ww[mw]) || void 0 === ow ? void 0 : ow.connectedTexture) ? null === (vw = Gw.exec(Dw)) || void 0 === vw ? void 0 : vw[1] : void 0, Vw = !0 === (null === (Ow = Ww[mw]) || void 0 === Ow ? void 0 : Ow.connectedTexture) ? Zw.exec(Dw) : null;
        if (null !== Vw) {
          var Iw, Nw, Pw;
          const [, ww, Kw] = Vw, ow = `${mw}|${ww}`, vw = Ww[mw], Ow = null !== (Iw = Ww[ow]) && void 0 !== Iw ? Iw : vw.rootMetaDesc === ow ? vw : void 0, Hw = void 0 === Ow ? void 0 : Ww[this.mapBlockId(Ow, dw, xw, sw)], bw = null === Hw || void 0 === Hw ? void 0 : Hw.name;
          Yw = null !== (Nw = null === (Pw = Ww[`${void 0===bw||bw.includes("|meta|")?bw:`${bw}|meta|rot1`}|conn|${Fw(Kw,Sw,sw)}`]) || void 0 === Pw ? void 0 : Pw.id) && void 0 !== Nw ? Nw : Cw
        } else if (Xw.test(mw)) {
          var yw, Ew;
          Yw = null !== (yw = null === (Ew = Ww[function(ww, dw, xw, sw) {
            var Kw, ow;
            const vw = ww => (Number(sw) + xw) % 2 === 0 ? ww : "x" === ww ? "z" : "x",
              [, Ow, Ww] = null !== (Kw = gw.exec(dw)) && void 0 !== Kw ? Kw : [];
            if (void 0 !== Ow) {
              const dw = Fw(Ow, xw, sw),
                Kw = null !== Ww && void 0 !== Ww ? Ww : dd(Ow),
                ow = Kw && vw(Kw);
              return `${ww}|meta|arms|${dw}${ow===dd(dw)?"":`|${ow}`}`
            }
            const [, Sw = "z", Cw] = null !== (ow = Lw.exec(dw)) && void 0 !== ow ? ow : [], Hw = vw(Sw);
            if (Bw.test(ww)) return "z" === Hw ? ww : `${ww}|meta|x`;
            const bw = null !== Cw && void 0 !== Cw ? Cw : wd[Sw],
              mw = "none" === bw ? "" : Fw(bw, xw, sw);
            return "z" === Hw && mw === wd.z ? ww : `${ww}|meta|${Hw}|${""===mw?"none":mw}`
          }(mw, Dw, Sw, sw)]) || void 0 === Ew ? void 0 : Ew.id) && void 0 !== yw ? yw : Cw
        } else if (void 0 !== nw) {
          var fw, Jw;
          Yw = null !== (fw = null === (Jw = Ww[`${mw}|meta|conn|${Fw(nw,Sw,sw)}`]) || void 0 === Jw ? void 0 : Jw.id) && void 0 !== fw ? fw : Cw
        } else if (void 0 !== tw) {
          var pw, Tw;
          Yw = null !== (pw = null === (Tw = Ww[`${mw}|meta|${[Qw.split("").filter(((ww,dw)=>tw.split("").some((ww=>{const xw=Qw.indexOf(ww);return((sw?3-xw:xw)+Sw)%4===dw})))).join(""),Mw].filter(Boolean).join("|")}`]) || void 0 === Tw ? void 0 : Tw.id) && void 0 !== pw ? pw : Cw
        } else if (null === bw) Yw = Cw;
        else {
          var Uw, iw, aw;
          const ww = xw[bw - 1] + 1;
          let dw = Dw.replace(`rot${bw}`, `rot${ww}`);
          sw && Hw.stairsCorner && (dw = dw.replace(/(Left|Right)$/, (ww => "Left" === ww ? "Right" : "Left"))), sw && "Chest" === mw && (dw = dw.replace(/\|(left|right)$/, ((ww, dw) => "left" === dw ? "|right" : "|left"))), sw && "door" === (null === (Uw = Ww[mw]) || void 0 === Uw ? void 0 : Uw.model) && (dw = dw.endsWith("|right") ? dw.slice(0, -6) : `${dw}|right`);
          const Kw = kw.exec(dw);
          if (sw && null !== Kw) {
            const ww = "lrud".split("").filter((ww => Kw[2].includes("l" === ww ? "r" : "r" === ww ? "l" : ww)));
            dw = `${Kw[1]}|${ww.join("")}`
          }
          const ow = `${mw}|${dw}`;
          if (Yw = null !== (iw = null === (aw = Ww[ow]) || void 0 === aw ? void 0 : aw.id) && void 0 !== iw ? iw : null, null === Yw) {
            const ww = Ww[mw];
            Yw = ww.rootMetaDesc === ow ? ww.id : Cw
          }
        }
        return Yw
      }
    }

    function Kd(ww, dw, xw) {
      let {
        xRotationMappedOrigin: sw,
        shouldSwapXZ: Kw
      } = xw;
      const ow = Kw ? dw : ww;
      return null === sw ? ow : sw - ow
    }

    function od(ww, dw, xw) {
      let {
        zRotationMappedOrigin: sw,
        shouldSwapXZ: Kw
      } = xw;
      const ow = Kw ? ww : dw;
      return null === sw ? ow : sw - ow
    }
    const vd = {
        farm_hut: {
          size: [7, 7, 7],
          palette: ["Aspen Wood Planks", "Messy Stone", "Barkless Aspen Log", "Red Planks", "Glass", "Barkless Pine Log", "Maple Wood Planks", "Smooth Stone"],
          layers: ["....... .cbhbc. .bgggb. .bgggb. .bgggb. .cbbbc. .......", "....... .cd.dc. .d...d. .d...d. .d...d. .cdddc. .......", "....... .cd.dc. .d...d. .e...d. .d...d. .cdddc. .......", "aa...aa bfdadfb bd...db bd...db bd...db bfdddfb aa...aa", ".aa.aa. .bbdbb. .bb.bb. .bb.bb. .bb.bb. .bbdbb. .aa.aa.", "..aaa.. ..bbb.. ..bbb.. ..bbb.. ..bbb.. ..bbb.. ..aaa..", "...a... ...b... ...b... ...b... ...b... ...b... ...a..."]
        },
        rusticHome_tent: {
          size: [7, 6, 7],
          palette: ["Barkless Pine Log", "White Wool", "Pine Wood Planks"],
          layers: ["a..a..a b.....b b.....b b.....b b.....b b.....b a..a..a", "a..a..a b.....b b.....b b.....b b.....b b.....b a..a..a", "cc.a.cc b.....b b.....b b.....b b.....b b.....b cc.a.cc", ".ccacc. .b...b. .b...b. .b...b. .b...b. .b...b. .ccacc.", "..ccc.. ..b.b.. ..b.b.. ..b.b.. ..b.b.. ..b.b.. ..ccc..", "...c... ...b... ...b... ...b... ...b... ...b... ...c..."]
        },
        market_stand: {
          size: [7, 4, 4],
          palette: ["Barkless Pine Log", "Pine Wood Planks", "White Wool", "Green Wool"],
          layers: ["a.bbbba ....... ....... acdcdca", "a.....a ....... ....... acdcdca", "a.....a ....... ....... acdcdca", "bcdcdcb bcdcdcb bcdcdcb bcdcdcb"]
        },
        castle_wall: {
          size: [8, 7, 2],
          palette: ["Smooth Stone", "Stone Bricks", "Maple Wood Planks"],
          layers: ["aaaaaaaa aaaaaaaa", "bbbbbbbb bbbbbbbb", "bbbbbbbb bbbbbbbb", "bbbbbbbb bbbbbbbb", "cccccccc bbbbbbbb", "........ bbbbbbbb", "........ bb.bb.bb"]
        },
        farm_house: {
          size: [13, 10, 11],
          palette: ["Aspen Wood Planks", "Messy Stone", "Stone Bricks", "Smooth Stone", "Barkless Aspen Log", "Red Planks", "Maple Wood Planks", "Glass"],
          layers: ["............. .cbbdbbc..dcd .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .cbbbbbcccccd .............", "............. .dbb.bbd..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b........... .b.....b..... .dbbbbbd..... .............", "............. .eff.ffe..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f........... .f.....f..... .effhffe..... .............", "............. .effaffe..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....a..... .f.....f..... .effhffe..... .............", "............. .efffffe..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .effaffe..... .............", "aa.....aa.... beaaaaaeb.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... beaaaaaeb.... aa.....aa....", ".aa...aa..... .bfffffb..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .bfffffb..... .aa...aa.....", "..aa.aa...... ..bfffb...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..bfffb...... ..aa.aa......", "...aaa....... ...bfb....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...bfb....... ...aaa.......", "....a........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....a........"]
        },
        rusticHome_cabin: {
          size: [11, 10, 11],
          palette: ["Pine Wood Planks", "Messy Stone", "Barkless Pine Log", "Maple Wood Planks", "Glass"],
          layers: ["........... .cbbbcbbbc. .bdddddddb. .bdddddddb. .bdddddddb. .cdddddddc. .bdddddddb. .bdddddddb. .bdddddddb. .cbbbcbbbc. ...........", "........... .cb.bcbbbc. .b.......b. .b.......b. .b.......b. .c.......c. .b.......b. .b.......b. .b.......b. .cbbbcbbbc. ...........", "........... .cd.dcdedc. .d.......d. .d.......d. .d.......d. .c.......c. .d.......d. .d.......d. .d.......d. .cdedcdedc. ...........", "........... .cdddcdddc. .d.......d. .d.......d. .d.......d. .c.......c. .d.......d. .d.......d. .d.......d. .cdddcdddc. ...........", "aa.......aa baaaaaaaaab ba.......ab ba.......ab ba.......ab aa.......aa ba.......ab ba.......ab ba.......ab baaaaaaaaab aa.......aa", ".aa.....aa. .bdddcdddb. .b.......b. .b.......b. .b.......b. .a.......a. .b.......b. .b.......b. .b.......b. .bdddcdddb. .aa.....aa.", "..aa...aa.. ..bddcddb.. ..b.....b.. ..b.....b.. ..b.....b.. ..a.....a.. ..b.....b.. ..b.....b.. ..b.....b.. ..bddcddb.. ..aa...aa..", "...aa.aa... ...bdcdb... ...b...b... ...b...b... ...b...b... ...a...a... ...b...b... ...b...b... ...b...b... ...bdcdb... ...aa.aa...", "....aaa.... ....bcb.... ....b.b.... ....b.b.... ....b.b.... ....a.a.... ....b.b.... ....b.b.... ....b.b.... ....bcb.... ....aaa....", ".....a..... .....b..... .....b..... .....b..... .....b..... .....a..... .....b..... .....b..... .....b..... .....b..... .....a....."]
        },
        market_stall: {
          size: [11, 8, 9],
          palette: ["Pine Wood Planks", "Barkless Pine Log", "Messy Stone", "Maple Wood Planks", "Orange Planks", "White Wool", "Orange Wool"],
          layers: ["..bcccccb.. ..cdddddc.. ..cdddddc.. .bcdddddcb. .cdddddddc. .cdddddddc. .cdddddddc. .bcccccccb. ...........", "..b.....b.. ........... ........... .bdddddddb. .d.......d. .d......... .d.......d. .bdddddddb. ...........", "..b.....b.. ........... ........... .bd.....db. .d.......d. .d......... .d.......d. .bdddddddb. ...........", "..b.....b.. ........... ........... .bdaaaaadb. .d.......d. .d.......a. .d.......d. .bdddddddb. ...........", "..afgfgfa.. ..afgfgfa.. aeafgfgfaea abdddddddba .ddddddddd. .ddddddddd. .ddddddddd. abdddddddba aeeeeeeeeea", "........... ........... ........... aeeeeeeeeea ad.......da .d.......d. ad.......da aeeeeeeeeea ...........", "........... ........... ........... ........... aeeeeeeeeea ad.......da aeeeeeeeeea ........... ...........", "........... ........... ........... ........... ........... aeeeeeeeeea ........... ........... ..........."]
        },
        farm_barn: {
          size: [21, 13, 17],
          palette: ["Smooth Stone", "Stone Bricks", "Aspen Wood Planks", "Messy Stone", "Barkless Aspen Log", "Red Planks", "Glass", "Maple Wood Planks", "Maple Ladder|meta|rot3"],
          layers: ["..................... aba..bbbbbabbbbb..aba b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b aba..bbbbbbbbbbb..aba .....................", "..................... .....aaaaa.aaaaa..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a....i....a..... .....aaaaaaaaaaa..... .....................", "..................... .....effef.feffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....e.........e..... .....f.........f..... .....g.........g..... .....f.........f..... .....e.........e..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "..................... .....effefcfeffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....e.........e..... .....f.........f..... .....g.........g..... .....f.........f..... .....e.........e..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "..................... .....effefffeffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....e.........e..... .....f.........f..... .....c.........c..... .....f.........f..... .....e.........e..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "..................... .....effefffeffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....ecccccccccc..... .....f.........f..... .....f.........f..... .....f.........f..... .....eccccccccce..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "....cc.........cc.... ....deccecccecced.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....cecccccccccec.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....cecccccccccec.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhihhhhcd.... ....deccecccecced.... ....cc.........cc....", ".....c.........c..... .....dffefffeffd..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....d....i....d..... .....dffefffeffd..... .....c.........c.....", ".....c.........c..... .....dffefgfeffd..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....dffefgfeffd..... .....c.........c.....", ".....cc.......cc..... .....dffefgfeffd..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....dffefgfeffd..... .....cc.......cc.....", "......cc.....cc...... ......dfefcfefd...... ......d.......d...... ......d.......d...... ......d.......d...... ......d.......d...... ......c.......c...... ......d.......d...... ......d.......d...... ......d.......d...... ......c.......c...... ......d.......d...... ......d.......d...... ......d.......d...... ......d.......d...... ......dfefcfefd...... ......cc.....cc......", ".......ccc.ccc....... .......ddfffdd....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......cc...cc....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......cc...cc....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......ddfffdd....... .......ccc.ccc.......", ".........ccc......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ccc......... .........ddd......... .........ddd......... .........ddd......... .........ccc......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ccc........."]
        },
        rusticHome_house: {
          size: [17, 14, 15],
          palette: ["Pine Wood Planks", "Stone Bricks", "Smooth Stone", "Barkless Pine Log", "Maple Wood Planks", "Glass"],
          layers: ["................. .....cbbbbbc..... .....beeeeeb..... .....beeeeeb..... .cbbbbeeeeebbbbc. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .cbbbeeeeeeebbbc. .....beeeeeb..... .....beeeeeb..... .....cbbbbbc..... .................", "................. .....cbb.bbc..... .....b.....b..... .....b.....b..... .cbbbd.....dbbbc. .b.............b. .b.............b. .b.............b. .b.............b. .b.............b. .cbbbdeed..dbbbc. .....b.....b..... .....b.....b..... .....cbbbbbc..... .................", "................. .....dee.eed..... .....e.....e..... .....e.....e..... .defed.....defed. .e.............e. .e.............e. .e.............e. .e.............e. .e.............e. .defed..d..defed. .....eee...e..... .....eee...e..... .....deeeeed..... .................", "................. .....deeaeed..... .....e.....e..... .....e.....e..... .defed.....defed. .e.............e. .e.............e. .e.............e. .e.............e. .e.............e. .defed..d..defed. .....e..e..e..... .....e..e..e..... .....deeeeed..... .................", "................. .....deeeeed..... .....e.....e..... .....e.....e..... .deeed.....deeed. .e.............e. .e.............e. .e.............e. .e.............e. .e.............e. .deeed..d..deeed. .....e...eee..... .....e...eee..... .....deeeeed..... .................", "................. .....aaaaaaa..... .....aeeeeea..... aa...aeeeeea...aa baaaaaaaaaaaaaaab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baaaaaaadaaaaaaab aa...a.....a...aa .....a.....a..... .....aaaaaaa..... .................", "................. .....deeeeed..... .....e.....e..... .aa..e.....e..aa. .beeed.....deeeb. .b...e.....e...b. .b...e.....e...b. .b...e.....e...b. .b...e.....e...b. .b...e.....e...b. .beeed..d..deeeb. .aa..e.....e..aa. .....e.....e..... .....deeeeed..... .................", "................. .....defefed..... .....e.....e..... ..aa.e.....e.aa.. ..beed.....deeb.. ..b..e.....e..b.. ..b..e.....e..b.. ..b..e.....e..b.. ..b..e.....e..b.. ..b..e.....e..b.. ..beed.....deeb.. ..aa.e.....e.aa.. .....e.....e..... .....defefed..... .................", "................. .....deeeeed..... .....e.....e..... ...aae.....eaa... ...bed.....deb... ...b.e.....e.b... ...b.e.....e.b... ...b.e.....e.b... ...b.e.....e.b... ...b.e.....e.b... ...bed.....deb... ...aae.....eaa... .....e.....e..... .....deeeeed..... .................", "....aa.....aa.... ....baaaaaaab.... ....ba.....ab.... ....aa.....aa.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....aa.....aa.... ....ba.....ab.... ....baaaaaaab.... ....aa.....aa....", ".....aa...aa..... .....beeeeeb..... .....b.....b..... .....a.....a..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....a.....a..... .....b.....b..... .....beeeeeb..... .....aa...aa.....", "......aa.aa...... ......beeeb...... ......b...b...... ......a...a...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......a...a...... ......b...b...... ......beeeb...... ......aa.aa......", ".......aaa....... .......beb....... .......b.b....... .......a.a....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......a.a....... .......b.b....... .......beb....... .......aaa.......", "........a........ ........b........ ........b........ ........a........ ........b........ ........b........ ........b........ ........b........ ........b........ ........b........ ........b........ ........a........ ........b........ ........b........ ........a........"]
        },
        market_shop: {
          size: [17, 16, 12],
          palette: ["Pine Wood Planks", "Smooth Stone", "Stone Bricks", "Barkless Pine Log", "Maple Wood Planks", "Blue Planks", "Glass", "White Wool", "Blue Wool", "Maple Ladder|meta|rot3"],
          layers: [".....bcccccb..... .....ccccccc..... .....ccccccc..... .....ccccccc..... .bcccbcccccbcccb. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ccccbcccccbcccb. .................", ".....d.....d..... ................. ................. ................. .bc.cbcccccbc.cb. .c.............c. .c.............c. .c.............c. .c.............c. .c.......j.....c. .bcccbcccccbcccb. .................", ".....d.....d..... ................. ................. ................. .de.ed.....de.ed. .e.............e. .e.............e. .e.............e. .e.............e. .e.......j.....e. .degedeeeeedeged. .................", ".....d.....d..... ................. ................. ................. .deaedaaaaadeaed. .e.............e. .e.............e. .e.............e. .e.............e. .e.......j.....e. .deaedeeeeedeaed. .................", ".....ahihiha..... .....ahihiha..... .....ahihiha..... .....ahihiha..... .deeedeeeeedeeed. .e.............e. .e.............e. .e.............e. .e.............e. .e.......j.....e. .deeedeeeeedeeed. .................", "................. ................. ................. afffffffffffffffa aaaaaaaaaaaaaaaaa .aeeeaeeeeeaeeea. .aeeeaeeeeeaeeea. .aeeeaeeeeeaeeea. .aeeeaeeeeeaeeea. .aeeeaeeejeaeeea. aaaaaaaaaaaaaaaaa affffa.....affffa", "................. ................. ................. ................. affffdeeeeedffffa ae...e.....e...ea .e...e.....e...e. .e...e.....e...e. .e...e.....e...e. ae...e...j.e...ea affffdeeeeedffffa .................", "................. ................. ................. ................. .....degeged..... affffe.....effffa ae...e.....e...ea .e...e.....e...e. ae...e.....e...ea affffe.....effffa .....degeged..... .................", "................. ................. ................. ................. .....degeged..... .....e.....e..... affffe.....effffa ae...e.....e...ea affffe.....effffa .....e.....e..... .....degeged..... .................", "................. ................. ................. ................. .....deaeaed..... .....e.....e..... .....e.....e..... affffe.....effffa .....e.....e..... .....e.....e..... .....deaeaed..... .................", "................. ................. ................. ................. .....deeeeed..... .....e.....e..... .....e.....e..... .....e.....e..... .....e.....e..... .....e.....e..... .....deeeeed..... .................", "................. ................. ................. ....aa.....aa.... ....faaaaaaaf.... ....fa.....af.... ....fa.....af.... ....fa.....af.... ....fa.....af.... ....fa.....af.... ....faaaaaaaf.... ....aa.....aa....", "................. ................. ................. .....aa...aa..... .....feeeeef..... .....f.....f..... .....f.....f..... .....f.....f..... .....f.....f..... .....f.....f..... .....feeeeef..... .....aa...aa.....", "................. ................. ................. ......aa.aa...... ......feeef...... ......f...f...... ......f...f...... ......f...f...... ......f...f...... ......f...f...... ......feeef...... ......aa.aa......", "................. ................. ................. .......aaa....... .......fef....... .......f.f....... .......f.f....... .......f.f....... .......f.f....... .......f.f....... .......fef....... .......aaa.......", "................. ................. ................. ........a........ ........f........ ........f........ ........f........ ........f........ ........f........ ........f........ ........f........ ........a........"]
        },
        castle_gate: {
          size: [17, 11, 5],
          palette: ["Smooth Stone", "Stone Bricks", "Maple Wood Planks", "Maple Ladder|meta|rot3"],
          layers: ["...aaa.....aaa... .d.a.a.....a.a.d. aaaa.a.....a.aaaa aaaa.a.....a.aaaa ...aaa.....aaa...", "...bbb.....bbb... .d.b.b.....b.b.d. bbbb.b.....b.bbbb bbbb.b.....b.bbbb ...bbb.....bbb...", "...abb.....bba... .d.b.b.....b.b.d. bbbb.b.....b.bbbb bbbb.b.....b.bbbb ...abb.....bba...", "...bbbb...bbbb... .d.b.bc...cb.b.d. bbbb.bc...cb.bbbb bbbb.bc...cb.bbbb ...bbbb...bbbb...", "...abbbbbbbbba... .d.bcccccccccb.d. ccccccccccccccccc bbbbcccccccccbbbb ...abbbbbbbbba...", "...bbabbabbabb... ...b.........b... ................. bbbb.........bbbb ...bbabbabbabb...", "...ab.bb.bb.ba... ...b.........b... ................. bb.b.........b.bb ...ab.bb.bb.ba...", "...bbabbabbabb... ...b.........b... ...a.........a... ...b.........b... ...bbabbabbabb...", "...abbbbbbbbba... ...bcccccccccb... ...bcccccccccb... ...bcccccccccb... ...abbbbbbbbba...", "...bbbbbbbbbbb... ...b.........b... ...b.........b... ...b.........b... ...bbbbbbbbbbb...", "...ab.bb.bb.ba... ...b.........b... ................. ...b.........b... ...ab.bb.bb.ba..."]
        },
        castle_tower: {
          size: [9, 20, 9],
          palette: ["Smooth Stone", "Stone Bricks", "Maple Wood Planks", "Barkless Pine Log", "Red Wool", "Maple Ladder|meta|rot3"],
          layers: ["aaaaaaaaa accccccca accccccca accccccca accccccca accccccca accccccca accccccca aaaaaaaaa", "bbbb.bbbb b.......b b.......b b.......b b.......b b.......b b.......b b.....f.b bbbbbbbbb", "abbb.bbba b.......b b.......b b.......b b.......b b.......b b.......b b.....f.b abbbbbbba", "bbbbabbbb b.......b b.......b b.......b b.......b b.......b b.......b b.....f.b bbbbbbbbb", "abbbbbbba bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccfcb abbbbbbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbb.bbba b.......b b.......b b.......b ......... b.......b b.......b b.....f.b abbb.bbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbbbbbba bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccfcb abbbbbbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbb.bbba b.......b b.......b b.......b ......... b.......b b.......b b.....f.b abbb.bbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbbbbbba bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccfcb abbbbbbba", "bbbbbbbbb b.......b b.......b b.......b b...d...b b.......b b.......b b.......b bbbbbbbbb", "ab.bbb.ba b.......b ......... b.......b b...d...b b.......b ......... b.......b ab.bbb.ba", "......... ......... ......... ......... ....d.... ......... ......... ......... .........", "......... ......... ......... ......... ....d.... ......... ......... ......... .........", "......... ......... ......... ......... ....deee. ......... ......... ......... .........", "......... ......... ......... ......... ....deee. ......... ......... ......... .........", "......... ......... ......... ......... ....a.... ......... ......... ......... ........."]
        }
      },
      Od = new Map;

    function Wd(ww, dw) {
      const xw = `${ww}|${dw}`;
      let sw = Od.get(xw);
      if (void 0 === sw) {
        const {
          size: Kw,
          palette: ow,
          layers: vw
        } = vd[ww], Ow = 90 === dw || 270 === dw, [Ww, Sw] = Ow ? [Kw[2], Kw[0]] : [Kw[0], Kw[2]], Cw = function(ww, dw, xw) {
          let sw = null,
            Kw = null,
            ow = !1;
          switch (ww) {
            case 0:
              break;
            case 90:
              sw = dw - 1, ow = !0;
              break;
            case 180:
              sw = dw - 1, Kw = xw - 1;
              break;
            case 270:
              Kw = xw - 1, ow = !0;
              break;
            default:
              throw new Error(`Invalid rotation: ${ww}`)
          }
          return {
            xRotationMappedOrigin: sw,
            zRotationMappedOrigin: Kw,
            shouldSwapXZ: ow
          }
        }(dw, Ww, Sw), Hw = sd.for(rw.m), bw = ow.map((ww => (0, rw.j)(Hw.turnBlockId((0, rw.o)(ww), dw, !1)))), mw = [];
        vw.forEach(((ww, dw) => {
          ww.split(" ").forEach(((ww, xw) => {
            for (let sw = 0; sw < ww.length; sw++)
              if ("." !== ww[sw]) {
                const Kw = [Kd(sw, xw, Cw), dw, od(sw, xw, Cw)];
                mw.push({
                  offset: Kw,
                  block: bw[ww.charCodeAt(sw) - "a".charCodeAt(0)]
                })
              }
          }))
        })), sw = {
          size: [Ww, Kw[1], Sw],
          cells: mw
        }, Od.set(xw, sw)
      }
      return sw
    }
    const Sd = "plotsBuildProgressChanged",
      Cd = new Map;

    function Hd(ww, dw, xw) {
      let sw = 0,
        Kw = 0;
      return function(ww) {
        let dw = Cd.get(ww);
        if (void 0 === dw) {
          const sw = [];
          for (const {
              offset: dw
            }
            of Wd(ww, 0).cells) {
            var xw;
            sw[dw[1]] = (null !== (xw = sw[dw[1]]) && void 0 !== xw ? xw : 0) + 1
          }
          dw = sw, Cd.set(ww, dw)
        }
        return dw
      }(ww).forEach(((ww, xw) => {
        sw += ww, xw > dw && (Kw += ww)
      })), {
        id: ww,
        filled: sw - Kw - xw,
        total: sw
      }
    }
    class bd {
      constructor() {
        this.shown = null, this.topOpen = 0, this.progress = null
      }
      get() {
        return this.progress
      }
      show(ww) {
        this.shown = ww, this.topOpen = 0, null === ww && this.Mb(null)
      }
      update(ww, dw, xw) {
        const sw = this.shown;
        null !== sw && (ww >= dw && (this.topOpen = xw), this.Mb(Hd(sw.id, dw - sw.y, ww >= dw ? xw : this.topOpen + xw)))
      }
      Mb(ww) {
        const dw = this.progress;
        (null === ww || void 0 === ww ? void 0 : ww.id) === (null === dw || void 0 === dw ? void 0 : dw.id) && (null === ww || void 0 === ww ? void 0 : ww.filled) === (null === dw || void 0 === dw ? void 0 : dw.filled) && (null === ww || void 0 === ww ? void 0 : ww.total) === (null === dw || void 0 === dw ? void 0 : dw.total) || (this.progress = ww, yw.m.Mb(Sd, ww, !0))
      }
    }
    const md = "plotsPlotChanged",
      Dd = "plotsGuideChanged",
      Yd = "plotsGuideDone";
    class td {
      constructor() {
        this.plot = ["none"], this.guide = ["none"]
      }
      getPlot() {
        return this.plot
      }
      receivePlot(ww) {
        this.plot = ww, yw.m.Mb(md, ww, !0)
      }
      getGuide() {
        return this.guide
      }
      receiveGuide(ww) {
        this.guide = ww, yw.m.Mb(Dd, ww, !0)
      }
      receiveGuideDone() {
        yw.m.Mb(Yd, void 0, !0)
      }
    }
    var cd = xw(1664),
      Md = xw(66098),
      nd = xw(39637),
      Vd = xw(2071);

    function Id(ww) {
      let {
        onSkip: dw,
        className: xw
      } = ww;
      const {
        t: sw
      } = (0, Cw.I)();
      return (0, hw.jsx)("button", {
        type: "button",
        className: bw()("PlotsGuideSkipButton", xw),
        ...(0, Vd.f)(dw, "pointerup"),
        children: sw("tutorial:skip")
      })
    }

    function Nd(ww) {
      let {
        target: dw,
        placement: xw,
        spotlight: sw = null,
        children: Kw
      } = ww;
      const {
        t: vw
      } = (0, Cw.I)(), Ow = (0, ow.useRef)(dw);
      return Ow.current = dw, (0, cd.s)("popup", Ow, null === sw ? null : sw.onSkip, null !== sw, null, "controller:menusSkipTutorial"), (0, hw.jsxs)(nd.h, {
        target: dw,
        placement: xw,
        className: bw()("PlotsGuideBubble", {
          Passive: null === sw
        }),
        spotlight: null !== sw,
        spotlightMargin: 30,
        children: [(0, hw.jsxs)("div", {
          className: "PlotsGuideBubbleHeader",
          children: [(0, hw.jsx)("img", {
            className: "PlotsGuideBubblePortrait",
            src: Md,
            alt: "",
            draggable: !1
          }), (0, hw.jsx)("span", {
            className: "PlotsGuideBubbleSpeaker",
            children: vw("plotsGame:maverickName")
          }), null !== sw && (0, hw.jsx)(Id, {
            onSkip: sw.onSkip
          })]
        }), (0, hw.jsx)("p", {
          className: "PlotsGuideBubbleText",
          children: Kw
        })]
      })
    }

    function Pd(ww) {
      let {
        className: dw,
        icon: xw,
        title: sw,
        children: Kw
      } = ww;
      return (0, hw.jsxs)("div", {
        className: bw()("PlotsCard", dw),
        role: "status",
        "data-passing-over-row": "",
        children: [(0, hw.jsx)("span", {
          className: "PlotsCardIcon",
          children: (0, hw.jsx)(tw.b, {
            name: xw
          })
        }), (0, hw.jsxs)("div", {
          className: "PlotsCardBody",
          children: [(0, hw.jsx)("div", {
            className: "PlotsCardTitle SmallTextBold",
            children: sw
          }), Kw]
        })]
      })
    }

    function yd(ww) {
      let {
        progress: dw,
        goal: xw
      } = ww;
      const sw = Math.min(dw, xw);
      return (0, hw.jsxs)("div", {
        className: "PlotsProgress",
        children: [(0, hw.jsx)("div", {
          className: "PlotsProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": xw,
          "aria-valuenow": sw,
          children: (0, hw.jsx)("div", {
            className: "PlotsProgressBarFill",
            style: {
              transform: `scaleX(${sw/xw})`
            }
          })
        }), (0, hw.jsxs)("span", {
          className: "PlotsProgressCount",
          children: [sw, "/", xw]
        })]
      })
    }

    function Ed(ww) {
      let {
        progress: dw,
        guide: xw
      } = ww;
      const {
        t: sw
      } = (0, Cw.I)(), {
        isTouchScreen: Kw
      } = (0, Ow.o)(["isTouchScreen"]), ow = dw.filled < 5;
      return (0, hw.jsxs)(hw.Fragment, {
        children: [(ow || dw.total - dw.filled <= 5) && (0, hw.jsx)("div", {
          className: "PlotsGuideHandLayer",
          children: (0, hw.jsx)("div", {
            ref: xw.bindHand,
            className: "PlotsGuideHand",
            children: (0, hw.jsx)(tw.b, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon"
            })
          })
        }), (0, hw.jsx)(Yw.h, {
          placement: "bottom",
          children: (0, hw.jsxs)(Pd, {
            icon: "hammer",
            title: sw(pw(dw.id).displayName.translationKey),
            children: [ow && (0, hw.jsx)("div", {
              className: "PlotsCardHint SmallTextLight",
              children: Kw ? sw("plotsGame:guideBuildTouch") : fd(sw)
            }), (0, hw.jsx)(yd, {
              progress: dw.filled,
              goal: dw.total
            })]
          })
        })]
      })
    }

    function fd(ww) {
      const dw = Sw.v["alt-fire"][0];
      return "Mouse3" === dw ? ww("plotsGame:guideBuildRightClick") : ww("plotsGame:guideBuildKeys", {
        key: (0, Sw.l)(dw)
      })
    }

    function Jd() {
      return (0, hw.jsx)("div", {
        className: "PlotsGuideDragHand",
        children: (0, hw.jsx)(tw.b, {
          name: "hand-back-point-up",
          className: "SmallTextBold TouchTutorialIcon"
        })
      })
    }
    var pd = xw(1417),
      Td = xw(1428),
      Ud = xw(1688),
      Ad = xw(6077),
      jd = xw(45842),
      hd = xw(10422);
    const qd = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0],
      [0, -1, 0]
    ];
    var ud = xw(10435),
      rd = xw(65603),
      ld = xw(10431);
    const kd = {
      1: [0, -1],
      2: [-1, 0],
      3: [0, 1],
      4: [1, 0]
    };

    function Qd(ww) {
      let [dw, xw] = ww;
      return [-xw, dw]
    }

    function Rd(ww, dw) {
      return ww[0] === dw[0] && ww[1] === dw[1]
    }

    function zd(ww, dw) {
      return ww[0] * dw[0] + ww[1] * dw[1] === 0
    }
    const ed = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];
    var Gd = xw(10470);

    function Fd(ww, dw, xw, sw, Kw) {
      return dw < Gd.p || dw >= Gd.p + Gd.r || Math.floor(ww / Gd.u) === Math.floor(sw / Gd.u) && Math.floor(xw / Gd.u) === Math.floor(Kw / Gd.u)
    }
    const Zd = "Splitter",
      Xd = "Sorting Gate",
      Bd = new Set(Gd.F),
      Ld = new Set([...Gd.F, "Belt Loader", "Fast Loader", Xd]),
      gd = new Set(Gd.t),
      wx = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0],
        [0, -1, 0]
      ];

    function dx(ww) {
      var dw, xw;
      return null !== (dw = null === (xw = rw.m[ww]) || void 0 === xw ? void 0 : xw.meta.rootName) && void 0 !== dw ? dw : ""
    }

    function xx(ww) {
      return dx(ww) === Gd.k && (0, Gd.O)(rw.m[ww].name)
    }
    var sx = xw(10425),
      Kx = xw(10450);
    const ox = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function vx(ww) {
      var dw, xw;
      const sw = null === (dw = rw.m[ww]) || void 0 === dw ? void 0 : dw.meta;
      return (null === sw || void 0 === sw ? void 0 : sw.rootName) !== Kx.k ? null : {
        rot: null !== (xw = sw.rot) && void 0 !== xw ? xw : 1,
        half: (0, Kx.f)(sw.rootName, sw.metaStr)
      }
    }

    function Ox(ww, dw, xw, sw) {
      return vx(ww(dw, xw, sw))
    }

    function Wx(ww, dw) {
      return null !== dw ? (0, Kx.c)(Kx.k, ww, dw) : 1 === ww ? Kx.k : `${Kx.k}|meta|rot${ww}`
    }

    function Sx(ww, dw, xw, sw, Kw) {
      let {
        rot: ow,
        half: vw
      } = Kw;
      const [Ow, Ww] = (0, Kx.j)(ow, vw), Sw = Ox(ww, dw + Ow, xw, sw + Ww);
      return null !== Sw && Sw.rot === ow && Sw.half === Kx.m[vw]
    }

    function Cx(ww, dw, xw, sw, Kw) {
      return null === Kw.half || !Sx(ww, dw, xw, sw, Kw)
    }
    var Hx = xw(10479),
      bx = xw(65592),
      mx = xw(10482);
    const Dx = [0, 1, 4, 5];

    function Yx(ww, dw, xw, sw) {
      return 0 !== dw && (xw ? function(ww, dw) {
        return dw === mx.n || void 0 === (0, bx.y)(ww) || (0, bx.g)(ww) === (0, mx.E)(dw)
      }(ww, dw) : !sw || void 0 === (0, bx.y)(ww) || dw === mx.n)
    }

    function tx(ww, dw, xw, sw, Kw, ow) {
      let vw = 0;
      for (const Ow of Dx) {
        const [Ww, Sw, Cw] = Hx.h[Ow], Hw = ww(dw + Ww, xw + Sw, sw + Cw), bw = (0, bx.k)(Hw);
        if (0 === bw || (0, bx.r)(Hw) !== Kw) continue;
        const mw = 1 << (1 ^ Ow),
          Dw = bw === mx.n ? (0, bx.n)(Hw) : (0, mx.z)(bw, 0),
          Yw = bw === mx.n || void 0 === (0, bx.y)(Hw) || 0 !== ((0, bx.g)(Hw) & mw),
          tw = bw !== mx.n || 0 !== (ow & 1 << Ow);
        Dw & mw && Yw && tw && (vw |= 1 << Ow)
      }
      return vw
    }

    function cx(ww, dw, xw, sw) {
      return ww.find((ww => {
        let {
          pos: Kw
        } = ww;
        return Kw[0] === dw && Kw[1] === xw && Kw[2] === sw
      }))
    }

    function Mx(ww, dw, xw, sw, Kw) {
      const ow = (0, bx.g)(Kw),
        vw = (0, bx.h)(Kw);
      if ((ow & vw) === vw) return Kw;
      let Ow = ow;
      return Hx.h.forEach(((ow, Ww) => {
        let [Sw, Cw, Hw] = ow;
        if (0 === (Ow & vw & 1 << Ww)) return;
        const bw = ww(dw + Sw, xw + Cw, sw + Hw);
        (0, bx.C)(bw, Kw) || function(ww, dw, xw) {
          const sw = (0, bx.r)(ww);
          return 0 === (mx.p & 1 << xw) && void 0 !== sw && (0, bx.r)(dw) === sw && 0 !== ((0, bx.n)(dw) & 1 << (0, Hx.r)(xw))
        }(Kw, bw, Ww) || (Ow &= ~(1 << Ww))
      })), Ow === ow ? Kw : (0, bx.B)(Kw, Ow)
    }
    var nx = xw(65824),
      Vx = xw(6772);

    function Ix(ww) {
      const dw = rw.m[ww];
      if (void 0 === dw || 0 === ww) return null;
      const {
        rootName: xw,
        rot: sw,
        open: Kw,
        metaStr: ow
      } = dw.meta;
      return "door" !== rw.m[xw].model || xw.startsWith("_") || null === sw || null === Kw ? null : {
        root: xw,
        rot: sw,
        open: Kw,
        hingeRight: (0, Vx.i)(ow)
      }
    }

    function Nx(ww) {
      let {
        root: dw,
        rot: xw,
        open: sw,
        hingeRight: Kw
      } = ww;
      return Kw ? (0, rw.o)((0, Vx.p)(dw, xw, sw)) : 1 !== xw || sw ? (0, rw.o)(`${dw}|meta|rot${xw}|${sw?"open":"closed"}`) : (0, rw.o)(dw)
    }
    const Px = [new class {
      constructor() {
        this.reshapeOffsets = ed
      }
      handles(ww) {
        var dw;
        return "Stairs" === (null === (dw = rw.m[ww]) || void 0 === dw ? void 0 : dw.model)
      }
      affects(ww) {
        return this.handles(ww)
      }
      shape(ww, dw, xw, sw, Kw) {
        const ow = this.stairsOf(Kw),
          vw = this.cornerAt(ww, dw, xw, sw, ow),
          Ow = ow.half === ld.e.top ? "top" : "bot";
        return (0, rw.o)(`${rw.m[Kw].meta.rootName}|meta|rot${ow.rot}|${Ow}${null===vw?"":`|${vw}`}`)
      }
      stairsOf(ww) {
        const {
          rot: dw,
          halfblockPlacement: xw
        } = rw.m[ww].meta;
        return {
          rot: dw,
          half: xw
        }
      }
      stairsAt(ww, dw, xw, sw) {
        const Kw = ww(dw, xw, sw);
        return this.handles(Kw) ? this.stairsOf(Kw) : null
      }
      cornerAt(ww, dw, xw, sw, Kw) {
        let {
          rot: ow,
          half: vw
        } = Kw;
        const Ow = kd[ow],
          Ww = Kw => {
            let [Ow, Ww] = Kw;
            const Sw = this.stairsAt(ww, dw + Ow, xw, sw + Ww);
            return null !== Sw && Sw.rot === ow && Sw.half === vw
          },
          Sw = this.stairsAt(ww, dw + Ow[0], xw, sw + Ow[1]);
        if (null !== Sw && Sw.half === vw) {
          const ww = kd[Sw.rot];
          if (zd(Ow, ww) && !Ww([-ww[0], -ww[1]])) return Rd(ww, Qd(Ow)) ? "outerLeft" : "outerRight"
        }
        const Cw = this.stairsAt(ww, dw - Ow[0], xw, sw - Ow[1]);
        if (null !== Cw && Cw.half === vw) {
          const ww = kd[Cw.rot];
          if (zd(Ow, ww) && !Ww(ww)) return Rd(ww, Qd(Ow)) ? "innerLeft" : "innerRight"
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = qd, this.rootIds = new Set(hd.m.map((ww => (0, rw.o)(ww))))
      }
      handles(ww) {
        var dw;
        const xw = null === (dw = rw.m[ww]) || void 0 === dw ? void 0 : dw.meta;
        return void 0 !== xw && this.rootIds.has(xw.rootId)
      }
      affects(ww) {
        return this.handles(ww)
      }
      placedBy(ww) {
        return rw.m[ww].meta.rootName === hd.r ? null : hd.r
      }
      shape(ww, dw, xw, sw, Kw) {
        const {
          rootId: ow,
          rootName: vw,
          rot: Ow
        } = rw.m[Kw].meta;
        let Ww = 0;
        return hd.w[Ow].forEach(((Kw, vw) => {
          var Sw;
          let [Cw, Hw, bw] = Kw;
          const mw = null === (Sw = rw.m[ww(dw + Cw, xw + Hw, sw + bw)]) || void 0 === Sw ? void 0 : Sw.meta;
          (null === mw || void 0 === mw ? void 0 : mw.rootId) === ow && mw.rot === Ow && (Ww |= 1 << vw)
        })), (0, rw.o)((0, hd.i)(vw, Ow, Ww))
      }
    }, ...ud.b.map((ww => new rd.d(ww))), new class {
      constructor() {
        this.reshapeOffsets = wx
      }
      handles(ww) {
        const dw = dx(ww);
        return Bd.has(dw) || dw === Gd.k
      }
      affects(ww) {
        const dw = dx(ww);
        return Ld.has(dw) || gd.has(dw) || dw === Zd || dw === Gd.k || void 0 !== Gd.e[dw]
      }
      shape(ww, dw, xw, sw, Kw, ow) {
        const {
          rootName: vw,
          rot: Ow
        } = rw.m[Kw].meta;
        return vw === Gd.k ? ow ? Kw : function(ww, dw, xw, sw, Kw) {
          const [ow, vw] = Gd.g[Kw - 1];
          for (let Ow = 1; Ow <= Gd.C; Ow++) {
            const [Ww, Sw] = [dw - ow * Ow, sw - vw * Ow], Cw = ww(Ww, xw, Sw);
            if (dx(Cw) === Gd.k && rw.m[Cw].meta.rot === Kw && Fd(dw, xw, sw, Ww, Sw)) return (0, rw.o)((0, Gd.V)(Kw, !xx(Cw)))
          }
          return (0, rw.o)((0, Gd.V)(Kw, !1))
        }(ww, dw, xw, sw, Ow) : (0, rw.o)((0, Gd.G)(vw, Ow, function(ww, dw, xw, sw, Kw) {
          const [ow, vw] = Gd.g[Kw - 1], Ow = (Kw, ow) => function(ww, dw, xw) {
            var sw;
            const Kw = null === (sw = rw.m[ww]) || void 0 === sw ? void 0 : sw.meta;
            if (!Kw) return !1;
            const ow = Kw.rootName,
              vw = Ld.has(ow) || xx(ww);
            if (!vw && !gd.has(ow) && ow !== Zd) return !1;
            const [Ow, Ww] = Gd.g[Kw.rot - 1];
            if (vw && Ow === -dw && Ww === -xw) return !0;
            if (gd.has(ow)) return Ow === dw && Ww === xw;
            const Sw = rw.m[ww].name;
            return (ow === Zd ? (0, Gd.U)(Sw, Ow, Ww) : ow === Xd ? [(0, Gd.I)(Sw, Ow, Ww)] : []).some((ww => {
              let [sw, Kw] = ww;
              return sw === -dw && Kw === -xw
            }))
          }(ww(dw + Kw, xw, sw + ow), Kw, ow), Ww = ww(dw - ow, xw, sw - vw), Sw = dx(Ww) === Zd && rw.m[Ww].meta.rot === Kw, Cw = 1 === Gd.e[dx(ww(dw, xw - 1, sw))] || -1 === Gd.e[dx(ww(dw, xw + 1, sw))];
          if (Cw || Sw || Ow(-ow, -vw)) return null;
          const Hw = Ow(-vw, ow),
            bw = Ow(vw, -ow);
          if (Hw === bw) return null;
          return Hw ? "turnLeft" : "turnRight"
        }(ww, dw, xw, sw, Ow)))
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = ox, this.rootId = (0, rw.o)(Kx.k)
      }
      handles(ww) {
        var dw;
        return (null === (dw = rw.m[ww]) || void 0 === dw ? void 0 : dw.meta.rootId) === this.rootId
      }
      affects(ww) {
        return this.handles(ww)
      }
      shape(ww, dw, xw, sw, Kw, ow, vw) {
        const Ow = vx(Kw);
        return ow ? (0, rw.o)(Wx(Ow.rot, this.reshapedHalf(ww, dw, xw, sw, Ow))) : (0, rw.o)(Wx(Ow.rot, vw ? null : this.placedHalf(ww, dw, xw, sw, Ow.rot)))
      }
      placedHalf(ww, dw, xw, sw, Kw) {
        const [ow, vw] = sx.c[Kw];
        for (const [Ow, Ww] of [
            ["right", 1],
            ["left", -1]
          ]) {
          const Sw = dw + Ww * ow,
            Cw = sw + Ww * vw,
            Hw = Ox(ww, Sw, xw, Cw);
          if (null !== Hw && Hw.rot === Kw && Cx(ww, Sw, xw, Cw, Hw)) return Ow
        }
        return null
      }
      reshapedHalf(ww, dw, xw, sw, Kw) {
        if (null !== Kw.half && Sx(ww, dw, xw, sw, Kw)) return Kw.half;
        for (const ow of ["right", "left"]) {
          const [vw, Ow] = (0, Kx.j)(Kw.rot, ow), Ww = Ox(ww, dw + vw, xw, sw + Ow);
          if (null !== Ww && Ww.rot === Kw.rot && Ww.half === Kx.m[ow]) return ow
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = Hx.h
      }
      handles(ww) {
        return void 0 !== (0, bx.y)(ww) || 0 !== (0, bx.k)(ww)
      }
      affects(ww) {
        return this.handles(ww)
      }
      shape(ww, dw, xw, sw, Kw, ow, vw, Ow) {
        if (Yx(Kw, (0, bx.k)(Kw), ow, vw)) return ow && void 0 !== Ow && ! function(ww, dw, xw, sw) {
          return ww.some((ww => {
            let {
              pos: [Kw, ow, vw]
            } = ww;
            return ow === xw && Math.abs(Kw - dw) + Math.abs(vw - sw) <= 1
          }))
        }(Ow, dw, xw, sw) ? Kw : this.standingPane(ww, dw, xw, sw, Kw, ow, Ow);
        if (ow) return Mx(ww, dw, xw, sw, Kw);
        const Ww = (0, bx.c)(Kw);
        return (0, bx.B)(Kw, vw ? Ww : Ww | (0, bx.h)(Kw))
      }
      standingPane(ww, dw, xw, sw, Kw, ow, vw) {
        const Ow = (0, bx.r)(Kw);
        if (void 0 === Ow) return Kw;
        const Ww = void 0 === (0, bx.y)(Kw),
          Sw = (0, bx.k)(Kw),
          Cw = 0 === Sw ? 0 : Sw === mx.n ? (0, bx.n)(Kw) : (0, mx.z)(Sw, 0),
          Hw = ow && void 0 !== vw && !Ww ? function(ww, dw, xw, sw, Kw, ow, vw, Ow) {
            const Ww = (0, bx.u)(Kw),
              Sw = void 0 === Ww ? 0 : (0, mx.z)(Ww, 0);
            if (0 === Sw || (vw & Sw) !== Sw || void 0 !== cx(Ow, dw, xw, sw)) return 0;
            const Cw = tx(((dw, xw, sw) => {
              var Kw, ow;
              return null !== (Kw = null === (ow = cx(Ow, dw, xw, sw)) || void 0 === ow ? void 0 : ow.fromBlock) && void 0 !== Kw ? Kw : ww(dw, xw, sw)
            }), dw, xw, sw, ow, vw);
            return (Cw & Sw) === Sw ? Cw & ~vw : 0
          }(ww, dw, xw, sw, Kw, Ow, Cw, vw) : 0,
          bw = tx(ww, dw, xw, sw, Ow, Cw) & ~Hw,
          {
            kind: mw,
            arms: Dw,
            sheet: Yw
          } = (0, mx.P)((0, bx.u)(Kw), bw, function(ww) {
            return (0, bx.k)(ww) === mx.n ? (0, bx.n)(ww) : 0
          }(Kw), function(ww, dw, xw, sw, Kw) {
            let ow = 0;
            for (const vw of Dx) {
              if (0 === (Kw & 1 << vw)) continue;
              const [Ow, Ww, Sw] = Hx.h[vw], Cw = ww(dw + Ow, xw + Ww, sw + Sw), Hw = (0, bx.k)(Cw);
              0 !== Hw && (0 === ((Hw === mx.n ? (0, bx.n)(Cw) : (0, mx.z)(Hw, 0)) & 1 << (1 ^ vw)) && (ow |= 1 << vw))
            }
            return ow
          }(ww, dw, xw, sw, Cw)),
          tw = Ww ? 0 : ow ? (0, bx.g)(Kw) & mx.p : mx.p;
        if (mw === mx.n) return (0, bx.w)(Ow, mw, Dw | tw, Yw);
        const Mw = 0 !== Hw && mw === (0, bx.u)(Kw) ? Dw & bw : Dw;
        return (0, bx.w)(Ow, mw, Ww ? 0 : Mw | tw)
      }
    }, new nx.d, new class {
      constructor() {
        this.reshapeOffsets = []
      }
      handles(ww) {
        return null !== Ix(ww)
      }
      affects() {
        return !1
      }
      shape(ww, dw, xw, sw, Kw, ow, vw) {
        const Ow = Ix(Kw);
        if (ow || null === Ow) return Kw;
        const [Ww, Sw] = sx.c[Ow.rot], Cw = Ix(ww(dw + Ww, xw, sw + Sw)), Hw = !vw && null !== Cw && Cw.root === Ow.root && Cw.rot === Ow.rot && !Cw.hingeRight;
        return Nx({
          ...Ow,
          hingeRight: Hw
        })
      }
    }];

    function yx(ww) {
      for (const sw of Px) {
        var dw, xw;
        if (sw.handles(ww)) return null !== (dw = null === (xw = sw.placedBy) || void 0 === xw ? void 0 : xw.call(sw, ww)) && void 0 !== dw ? dw : null
      }
      return null
    }
    const Ex = ["Chest", "Loot Chest", "Moonstone Chest"],
      fx = [{
        name: "Workbench",
        exactMatch: !0
      }, {
        name: "Furnace",
        exactMatch: !0
      }, {
        name: "Artisan Bench",
        exactMatch: !0
      }, {
        name: "Potion Table",
        exactMatch: !0
      }, {
        name: "Salvaging Table",
        exactMatch: !0
      }, {
        name: "Enchanting Table",
        exactMatch: !1
      }];

    function Jx(ww) {
      return fx.find((dw => dw.exactMatch ? ww === dw.name : ww.includes(dw.name)))
    }
    var px = xw(43135),
      Tx = xw(161),
      Ux = xw(54725);
    const ix = new Map([
        ["Aspen Wood Planks", [.78, .706, .502]],
        ["Barkless Aspen Log", [.792, .718, .518]],
        ["Barkless Pine Log", [.49, .353, .275]],
        ["Blue Planks", [.247, .267, .588]],
        ["Blue Wool", [.227, .267, .651]],
        ["Glass", [.702, .902, .882]],
        ["Green Wool", [.373, .467, .125]],
        ["Maple Ladder", [.612, .471, .29]],
        ["Maple Wood Planks", [.682, .561, .353]],
        ["Messy Stone", [.557, .58, .608]],
        ["Orange Planks", [.949, .549, .231]],
        ["Orange Wool", [.988, .522, .129]],
        ["Pine Wood Planks", [.475, .341, .263]],
        ["Red Planks", [.608, .2, .184]],
        ["Red Wool", [.69, .173, .145]],
        ["Smooth Stone", [.627, .651, .678]],
        ["Stone Bricks", [.522, .545, .573]],
        ["White Wool", [.98, .98, .98]]
      ]),
      ax = [...px.c.blockRemoveActionRoots, ...Ex, ...hd.m, "Board", "Code Block", "Custom Lobby Block"],
      Ax = /^(open|closed|(inner|outer)(Left|Right)|Stacked|books\d+|Roots|\w*GrassRoots|Growing|FreshlyGrown|empty|full|Lit)$/;
    let jx = null;

    function hx() {
      return jx ??= function() {
        const ww = qx(),
          dw = Math.max(...ww.map((ww => rw.m[ww].id))) + 1,
          xw = new Int32Array(dw),
          sw = new Int32Array(dw),
          Kw = new Uint8Array(dw).fill(1),
          ow = new Uint8Array(dw),
          vw = new Uint8Array(dw),
          Ow = new Array(dw).fill("Air"),
          Ww = new Map,
          Sw = ww => {
            let dw = Ww.get(ww);
            return void 0 === dw && (dw = Ww.size + 1, Ww.set(ww, dw)), dw
          },
          Cw = new Set(ax);
        for (const bw of ww) {
          var Hw;
          const {
            id: ww,
            meta: dw,
            altActionable: Ww,
            canBePlacedOver: mw
          } = rw.m[bw];
          xw[ww] = Sw(ux(bw));
          const Dw = dw.stairsCorner;
          if (null === Dw) sw[ww] = xw[ww];
          else {
            const xw = Dw.endsWith("Right");
            sw[ww] = Sw(`${dw.rootName}|rot${xw?dw.rot%4+1:dw.rot}|${dw.halfblockPlacement}|${Dw.replace("Right","Left")}`)
          }
          Kw[ww] = mw ? 1 : 0, ow[ww] = Ww || null !== dw.open || bw in Ux.e || Cw.has(dw.rootName) || void 0 !== Jx(dw.rootName) ? 1 : 0;
          const {
            rootName: Yw
          } = dw;
          vw[ww] = null !== dw.open || Ex.includes(Yw) || Yw.includes("Bookshelf") || Yw.includes("Mailbox") ? 1 : 0, Ow[ww] = null !== (Hw = yx(ww)) && void 0 !== Hw ? Hw : Yw
        }
        return {
          kinds: xw,
          shapes: sw,
          empty: Kw,
          inUse: ow,
          ownAltActionMessage: vw,
          placingItems: Ow
        }
      }(), jx
    }

    function qx() {
      return Object.keys(rw.m).filter((ww => rw.m[ww].name === ww))
    }

    function ux(ww) {
      var dw;
      const xw = rw.m[ww],
        {
          rootName: sw,
          rot: Kw
        } = xw.meta,
        ow = (0, bx.y)(xw.id);
      if (0 !== (0, bx.c)(xw.id)) {
        if (void 0 !== ow && ow !== xw.id) return ux(rw.m[ow].name)
      } else if (void 0 !== ow || 0 !== (0, bx.k)(xw.id)) return sw;
      const [, ...vw] = (null !== (dw = xw.rootMetaDesc) && void 0 !== dw ? dw : ww).split("|"), Ow = vw.filter((ww => !("meta" === ww || Ax.test(ww) || (0, ud.t)(xw) && /^[nesw]+$/.test(ww) || hd.m.includes(sw) && /^[lrud]+$/.test(ww) || Tx.s.includes(sw) && /^(left|right)$/.test(ww))));
      return [sw, ...Ow].map((ww => "fenceGate" === xw.model && ww === `rot${Kw}` ? "rot" + ((Kw - 1) % 2 + 1) : ww)).join("|")
    }

    function rx(ww, dw) {
      const {
        kinds: xw,
        shapes: sw
      } = hx();
      return xw[ww] === xw[dw] || sw[ww] === sw[dw]
    }

    function lx(ww) {
      return 1 === hx().empty[ww]
    }

    function kx(ww) {
      return hx().placingItems[ww]
    }

    function Qx(ww) {
      return ix.get(rw.m[ww].meta.rootName)
    }
    var Rx = xw(66158),
      zx = xw(952);
    class ex {
      constructor(ww) {
        this.api = ww, this.chunks = [], this.versions = [], this.lastCheckMs = -1 / 0
      }
      watch(ww) {
        const dw = zx.f.Ub;
        this.chunks = [];
        for (let xw = 0; xw < ww.length; xw += 3) {
          const sw = Math.floor(ww[xw] / dw),
            Kw = Math.floor(ww[xw + 1] / dw),
            ow = Math.floor(ww[xw + 2] / dw);
          this.watches(sw, Kw, ow) || this.chunks.push(sw, Kw, ow)
        }
        this.versions = [], this.lastCheckMs = -1 / 0, this.changed()
      }
      changed() {
        const ww = performance.now();
        if (ww - this.lastCheckMs < 100) return !1;
        this.lastCheckMs = ww;
        let dw = !1;
        for (let xw = 0; xw < this.chunks.length; xw += 3) {
          const ww = this.api.getChunkVersion(this.chunks[xw], this.chunks[xw + 1], this.chunks[xw + 2]);
          this.versions[xw / 3] !== ww && (this.versions[xw / 3] = ww, dw = !0)
        }
        return dw
      }
      watches(ww, dw, xw) {
        for (let sw = 0; sw < this.chunks.length; sw += 3)
          if (this.chunks[sw] === ww && this.chunks[sw + 1] === dw && this.chunks[sw + 2] === xw) return !0;
        return !1
      }
    }
    var Gx = xw(66154);

    function Fx(ww, dw, xw, sw, Kw) {
      if (!ww.isBlockInLoadedChunk(dw, sw - 6, xw) || !ww.isBlockInLoadedChunk(dw, sw + 6 + Kw, xw) || !ww.canModifyBlockAt(dw, sw, xw)) return NaN;
      let ow = sw - 1;
      if (0 !== ww.getBlockId(dw, ow, xw)) {
        for (; ow < sw + 6 && 0 !== ww.getBlockId(dw, ow + 1, xw);) ow++;
        return ow
      }
      for (; ow > sw - 6;)
        if (ow--, 0 !== ww.getBlockId(dw, ow, xw)) return ow;
      return NaN
    }

    function Zx(ww, dw, xw, sw, Kw) {
      let ow = 0;
      for (let vw = sw + 1; vw <= sw + Kw; vw++) 0 !== ww.getBlockId(dw, vw, xw) && ow++;
      return ow
    }

    function Xx(ww) {
      const dw = new Map;
      for (const vw of ww) {
        var xw;
        if (Number.isNaN(vw)) return null;
        dw.set(vw, (null !== (xw = dw.get(vw)) && void 0 !== xw ? xw : 0) + 1)
      }
      let sw = NaN,
        Kw = 0;
      for (const [vw, Ow] of dw)(Ow > Kw || Ow === Kw && vw < sw) && (sw = vw, Kw = Ow);
      let ow = 0;
      for (const vw of ww) ow += Math.abs(vw - sw);
      return ow
    }

    function Bx(ww, dw, xw, sw) {
      const {
        eye: Kw,
        forward: ow,
        tanHalfFovX: vw,
        tanHalfFovY: Ow
      } = ww, [Ww, Sw] = function(ww) {
        let [dw, xw, sw] = ww;
        const Kw = Math.hypot(dw, sw),
          [ow, vw] = [sw / Kw, -dw / Kw];
        return [
          [ow, 0, vw],
          [xw * vw, sw * ow - dw * vw, -xw * ow]
        ]
      }(ow), [Cw, Hw] = [dw * vw, xw * Ow], bw = ow[0] + Cw * Ww[0] + Hw * Sw[0], mw = ow[1] + Hw * Sw[1], Dw = ow[2] + Cw * Ww[2] + Hw * Sw[2], Yw = (sw - Kw[1]) / mw;
      return Yw > 0 && Yw < 1 / 0 ? [Kw[0] + Yw * bw, Kw[2] + Yw * Dw] : null
    }
    const Lx = "plotsBlueprintPlacementChanged",
      gx = {
        size: .9,
        alpha: .2,
        crossed: !1
      };
    class ws {
      constructor(ww, dw) {
        this.api = ww, this.localPlayerId = dw, this.placing = null, this.view = null, this.camera = {
          eye: [0, 0, 0],
          forward: [0, 0, 1],
          tanHalfFovX: 1,
          tanHalfFovY: 1
        }, this.chunkWatch = void 0, this.meshes = void 0, this.start = ww => {
          var dw, xw, sw, ow;
          const vw = null !== (dw = null === (xw = this.placing) || void 0 === xw ? void 0 : xw.rotation) && void 0 !== dw ? dw : 0,
            {
              size: Ow
            } = Wd(ww, vw),
            Ww = this.api.yI(this.localPlayerId),
            [Sw, Cw] = null !== (sw = null !== (ow = function(ww, dw, xw, sw) {
              const [Kw, ow, vw] = dw, [Ow, Ww, Sw] = [Math.floor(xw[0]), Math.floor(xw[1]), Math.floor(xw[2])], Cw = 6 + Math.max(Kw, vw) / 2, [Hw, bw] = [Math.ceil(Cw + Kw / 2), Math.ceil(Cw + vw / 2)], [mw, Dw] = [Ow - Hw, Sw - bw], [Yw, tw] = [2 * Hw + 1, 2 * bw + 1], Mw = new Float64Array(Yw * tw), nw = new Uint16Array(Yw * tw);
              for (let yw = 0; yw < Yw; yw++)
                for (let dw = 0; dw < tw; dw++) {
                  const xw = Fx(ww, mw + yw, Dw + dw, Ww, ow);
                  Mw[yw * tw + dw] = xw, Number.isNaN(xw) || (nw[yw * tw + dw] = Zx(ww, mw + yw, Dw + dw, xw, ow))
                }
              const Vw = Math.hypot(sw[0], sw[2]),
                Iw = [];
              let Nw = null,
                Pw = 1 / 0;
              for (let yw = 0; yw + Kw <= Yw; yw++)
                for (let ww = 0; ww + vw <= tw; ww++) {
                  const [dw, ow] = [mw + yw, Dw + ww], [Ww, Hw] = [dw + Kw / 2 - xw[0], ow + vw / 2 - xw[2]], bw = Math.hypot(Ww, Hw);
                  if (bw > Cw || Ow >= dw - 2 && Ow < dw + Kw + 2 && Sw >= ow - 2 && Sw < ow + vw + 2) continue;
                  Iw.length = 0;
                  let Yw = 0;
                  for (let xw = 0; xw < Kw; xw++)
                    for (let dw = 0; dw < vw; dw++) Iw.push(Mw[(yw + xw) * tw + ww + dw]), Yw += nw[(yw + xw) * tw + ww + dw];
                  const Ew = Xx(Iw);
                  if (null === Ew) continue;
                  const fw = bw + 3 * (Ew + Yw) + (1 - (0 === Vw ? 1 : (Ww * sw[0] + Hw * sw[2]) / (bw * Vw))) / 2 * 6;
                  fw < Pw && (Pw = fw, Nw = [dw, ow])
                }
              return Nw
            }(this.api, Ow, Ww, this.camera.forward)) && void 0 !== ow ? ow : this.cornerOnTarget(Ow)) && void 0 !== sw ? sw : [Math.floor(Ww[0]) + 2, Math.floor(Ww[2])];
          this.placing = {
            id: ww,
            rotation: vw,
            corner: [Sw, this.playerLevel(), Cw],
            sent: null,
            refusals: 0,
            hover: null,
            drag: null,
            moved: !1,
            stillSinceMs: performance.now()
          }, this.update(), this.api.sendMessageToServer(Kw, {
            plotsBlueprintAction: "plotsPreview"
          })
        }, this.rotate = () => {
          const {
            id: ww,
            rotation: dw,
            corner: xw
          } = this.placing, Kw = sw[(sw.indexOf(dw) + 1) % sw.length], [ow, , vw] = Wd(ww, dw).size, [Ow, , Ww] = Wd(ww, Kw).size;
          this.moveTo(xw[0] + Math.floor(ow / 2) - Math.floor(Ow / 2), xw[2] + Math.floor(vw / 2) - Math.floor(Ww / 2), Kw)
        }, this.hoverAt = (ww, dw) => {
          this.placing.hover = [ww, dw], this.moveCentreTo(this.camera, ww, dw)
        }, this.endHover = () => {
          this.placing.hover = null
        }, this.beginDrag = (ww, dw) => {
          const xw = this.placing,
            {
              eye: sw,
              forward: Kw,
              tanHalfFovX: ow,
              tanHalfFovY: vw
            } = this.camera,
            Ow = {
              eye: [sw[0], sw[1], sw[2]],
              forward: [Kw[0], Kw[1], Kw[2]],
              tanHalfFovX: ow,
              tanHalfFovY: vw
            },
            Ww = xw.corner[1],
            Sw = Bx(Ow, ww, dw, Ww);
          xw.hover = null, xw.drag = Sw && {
            view: Ow,
            ground: Sw,
            corner: [xw.corner[0], xw.corner[2]],
            level: Ww
          }
        }, this.dragTo = (ww, dw) => {
          const xw = this.placing.drag,
            sw = xw && Bx(xw.view, ww, dw, xw.level);
          null !== xw && null !== sw && this.moveTo(xw.corner[0] + Math.round(sw[0] - xw.ground[0]), xw.corner[1] + Math.round(sw[1] - xw.ground[1]))
        }, this.endDrag = () => {
          this.placing.drag = null
        }, this.tap = () => {
          const ww = this.view;
          ww.waiting || (ww.blocked ? this.Mb({
            ...ww,
            refusals: ++this.placing.refusals
          }) : this.build())
        }, this.build = () => {
          const ww = this.placing,
            {
              id: dw,
              rotation: xw,
              corner: sw
            } = ww;
          this.api.sendMessageToServer(Kw, {
            plotsBlueprintAction: "plotsPlace",
            plotsBlueprintId: dw,
            plotsCornerX: sw[0],
            plotsCornerY: sw[1],
            plotsCornerZ: sw[2],
            plotsRotation: xw
          }), ww.sent = {
            atMs: performance.now(),
            corner: [...sw],
            rotation: xw,
            timedOut: !1
          }, this.update()
        }, this.stop = () => {
          null !== this.placing && (this.close(), this.api.sendMessageToServer(Kw, {
            plotsBlueprintAction: "plotsPreviewOff"
          }))
        }, this.chunkWatch = new ex(ww), this.meshes = new Gx.l(ww)
      }
      getView() {
        return this.view
      }
      rb() {
        const ww = this.placing;
        null !== ww && (null !== ww.sent && !ww.sent.timedOut && performance.now() - ww.sent.atMs > jd.b ? (ww.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(ww) || this.chunkWatch.changed() || this.view.settled !== ds(ww, this.view.blocked)) && this.update())
      }
      afterRender(ww) {
        ! function(ww, dw) {
          for (let xw = 0; xw < 3; xw++) dw.eye[xw] = ww.cameraPosition[xw], dw.forward[xw] = ww.cameraDirection[xw];
          dw.tanHalfFovX = ww.tanHalfFovX, dw.tanHalfFovY = ww.tanHalfFovY
        }(ww, this.camera);
        const dw = this.placing;
        null !== dw && null !== dw.hover && this.moveCentreTo(this.camera, dw.hover[0], dw.hover[1])
      }
      qb(ww) {
        const dw = this.placing;
        if (null === dw || null === dw.sent || "active" !== ww[0]) return;
        const {
          sent: xw
        } = dw, [, sw, Kw, ow, vw, Ow, Ww] = ww;
        Kw && sw === dw.id && Ww === xw.rotation && ow === xw.corner[0] && vw === xw.corner[1] && Ow === xw.corner[2] && this.close()
      }
      endFromServer() {
        null !== this.placing && this.close()
      }
      dispose() {
        this.meshes.dispose()
      }
      cornerOnTarget(ww) {
        let [dw, , xw] = ww;
        const sw = this.api.getTargetedBlock();
        if (null === sw) return null;
        const [Kw, , ow] = sw.position;
        return [Kw - Math.floor(dw / 2), ow - Math.floor(xw / 2)]
      }
      playerLevel() {
        var ww;
        const [dw, xw, sw] = this.api.yI(this.localPlayerId);
        if (null !== (ww = this.api.getLocalPlayerMovement()) && void 0 !== ww && ww.onGround) return Math.ceil(xw - .01);
        const [Kw, ow, vw] = [Math.floor(dw), Math.floor(xw), Math.floor(sw)];
        for (let Ow = ow; Ow >= ow - 2; Ow--)
          if (this.api.isSolidToPlayerBlockId(this.api.getBlockId(Kw, Ow, vw))) return Ow + 1;
        return ow
      }
      followPlayerLevel(ww) {
        if (xs(ww)) return !1;
        const dw = this.playerLevel();
        return dw !== ww.corner[1] && (ww.corner[1] = dw, !0)
      }
      moveCentreTo(ww, dw, xw) {
        const sw = this.placing,
          Kw = Bx(ww, dw, xw, sw.corner[1]);
        if (null !== Kw) {
          const [ww, , dw] = Wd(sw.id, sw.rotation).size;
          this.moveTo(Math.round(Kw[0] - ww / 2), Math.round(Kw[1] - dw / 2))
        }
      }
      moveTo(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const sw = this.placing;
        if (xs(sw)) return;
        const [Kw, ow, vw] = sw.corner;
        if (this.centreOnPlot(Kw, vw) && !this.centreOnPlot(ww, dw, xw))
          if (this.centreOnPlot(ww, vw, xw)) dw = vw;
          else {
            if (!this.centreOnPlot(Kw, dw, xw)) return;
            ww = Kw
          } ww === Kw && dw === vw && xw === sw.rotation || (sw.rotation = xw, sw.corner = [ww, ow, dw], sw.moved = !0, sw.stillSinceMs = performance.now(), this.update())
      }
      centreOnPlot(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const {
          id: sw,
          corner: Kw
        } = this.placing, [ow, , vw] = Wd(sw, xw).size;
        return this.api.canModifyBlockAt(ww + Math.floor(ow / 2), Kw[1], dw + Math.floor(vw / 2))
      }
      close() {
        this.placing = null, this.meshes.dispose(), this.Mb(null)
      }
      update() {
        const {
          id: ww,
          rotation: dw,
          corner: xw,
          refusals: sw
        } = this.placing, Kw = new Gx.j, ow = [];
        let vw = !1,
          Ow = 0;
        for (const {
            offset: Hw,
            block: bw
          }
          of Wd(ww, dw).cells) {
          const [ww, dw, sw] = [xw[0] + Hw[0], xw[1] + Hw[1], xw[2] + Hw[2]];
          ow.push(ww, dw, sw);
          const Ww = !this.api.canModifyBlockAt(ww, dw, sw),
            Sw = this.api.getBlockId(ww, dw, sw),
            Cw = !lx(Sw) && !rx(this.api.blockNameToBlockId(bw), Sw);
          vw ||= Ww, Ow += Cw ? 1 : 0, Ww || Cw ? Kw.add(ww, dw, sw, Gx.f, Gx.e) : Kw.add(ww, dw, sw, Qx(bw), gx, (0, Rx.g)(bw))
        }
        this.chunkWatch.watch(ow), this.meshes.show(Kw.toArray());
        const Ww = this.view,
          Sw = xs(this.placing),
          Cw = ds(this.placing, vw);
        (null === Ww || void 0 === Ww ? void 0 : Ww.id) === ww && Ww.blocked === vw && Ww.toClear === Ow && Ww.waiting === Sw && Ww.refusals === sw && Ww.settled === Cw || this.Mb({
          id: ww,
          blocked: vw,
          toClear: Ow,
          waiting: Sw,
          refusals: sw,
          settled: Cw
        })
      }
      Mb(ww) {
        this.view = ww, yw.m.Mb(Lx, ww, !0)
      }
    }

    function ds(ww, dw) {
      let {
        moved: xw,
        stillSinceMs: sw
      } = ww;
      return !dw && performance.now() - sw >= (xw ? 1500 : 6e3)
    }

    function xs(ww) {
      let {
        sent: dw
      } = ww;
      return null !== dw && !dw.timedOut
    }
    var ss = xw(7617);
    class Ks {
      constructor(ww) {
        this.placement = ww, this.press = null
      }
      down(ww) {
        if (null !== this.press) return !1;
        const {
          id: dw,
          mouse: xw,
          x: sw,
          y: Kw,
          atMs: ow
        } = ww;
        return this.press = {
          id: dw,
          mouse: xw,
          x: sw,
          y: Kw,
          atMs: ow,
          moved: !1
        }, xw || this.placement.beginDrag(ww.ndcX, ww.ndcY), !0
      }
      move(ww) {
        const dw = this.press;
        null !== dw && dw.id === ww.id && (dw.moved ||= Math.hypot(ww.x - dw.x, ww.y - dw.y) > 8), ww.mouse ? this.placement.hoverAt(ww.ndcX, ww.ndcY) : (null === dw || void 0 === dw ? void 0 : dw.id) === ww.id && this.placement.dragTo(ww.ndcX, ww.ndcY)
      }
      up(ww) {
        const dw = this.press;
        (null === dw || void 0 === dw ? void 0 : dw.id) === ww.id && (this.move(ww), this.end(), !dw.moved && (dw.mouse || ww.atMs - dw.atMs <= 250) && this.placement.tap())
      }
      cancel(ww) {
        var dw;
        (null === (dw = this.press) || void 0 === dw ? void 0 : dw.id) === ww && this.end()
      }
      leave(ww) {
        let {
          id: dw,
          mouse: xw
        } = ww;
        xw && this.placement.endHover(), this.cancel(dw)
      }
      end() {
        this.press.mouse || this.placement.endDrag(), this.press = null
      }
    }
    const os = "PlotsPlacementLayer";

    function vs(ww) {
      let {
        placement: dw
      } = ww;
      return null === (0, Ww.j)(Lx, dw.getView()) ? null : (0, hw.jsx)(Os, {
        placement: dw
      })
    }

    function Os(ww) {
      let {
        placement: dw
      } = ww;
      (0, ss.c)(!0, !0, os);
      const xw = (0, ow.useMemo)((() => new Ks(dw)), [dw]);
      return (0, hw.jsx)("div", {
        className: "PlotsPlacementLayer",
        onPointerDown: ww => {
          "mouse" === ww.pointerType && 0 !== ww.button || !xw.down(Ws(ww)) || ww.currentTarget.setPointerCapture(ww.pointerId)
        },
        onPointerMove: ww => {
          xw.move(Ws(ww))
        },
        onPointerUp: ww => {
          xw.up(Ws(ww))
        },
        onPointerCancel: ww => {
          xw.cancel(ww.pointerId)
        },
        onLostPointerCapture: ww => {
          xw.cancel(ww.pointerId)
        },
        onPointerLeave: ww => {
          xw.leave(Ws(ww))
        },
        "aria-hidden": !0
      })
    }

    function Ws(ww) {
      const {
        left: dw,
        top: xw,
        width: sw,
        height: Kw
      } = ww.currentTarget.getBoundingClientRect();
      return {
        id: ww.pointerId,
        mouse: "mouse" === ww.pointerType,
        x: ww.clientX,
        y: ww.clientY,
        ndcX: (ww.clientX - dw) / sw * 2 - 1,
        ndcY: 1 - (ww.clientY - xw) / Kw * 2,
        atMs: ww.timeStamp
      }
    }

    function Ss() {
      return (0, Ud.y)().some((ww => ww !== Ud.i && ww !== os))
    }
    const Cs = 2500;

    function Hs(ww) {
      let {
        hud: dw,
        guide: xw,
        tracker: sw,
        placement: Kw,
        children: vw
      } = ww;
      const {
        t: Hw
      } = (0, Cw.I)(), {
        isTouchScreen: bw
      } = (0, Ow.o)(["isTouchScreen"]), mw = (0, Ww.j)(Dd, dw.getGuide()), Dw = (0, Ww.j)(md, dw.getPlot()), Yw = (0, Ww.j)(Sd, sw.get()), tw = function(ww) {
        const {
          loadingOverlayVisible: dw
        } = (0, Ow.o)(["loadingOverlayVisible"]), xw = (0, pd.o)(), sw = (0, Ad.b)(), [Kw, vw] = (0, ow.useState)(Ss);
        (0, ow.useEffect)((() => {
          const ww = () => {
            vw(Ss())
          };
          ww();
          const dw = (0, Ud.u)(ww),
            xw = (0, Ud.q)(ww);
          return () => {
            dw(), xw()
          }
        }), []);
        const Sw = (0, Ww.j)(Lx, ww.getView()),
          Cw = "clientGame" === (0, Td.C)(xw);
        return {
          hudHidden: sw || dw,
          journalOpen: Cw,
          covered: Kw || xw.length > 0 && !Cw,
          placing: null === Sw ? null : Sw.settled ? "placeBuild" : "placeSpot"
        }
      }(Kw), Mw = function(ww, dw, xw) {
        return "none" === ww[0] || xw.hudHidden || xw.journalOpen || xw.covered ? null : null !== xw.placing ? xw.placing : null !== dw ? "build" : "choose" === ww[1] ? "openJournal" : null
      }(mw, null === Yw ? null : Yw.id, tw), nw = function() {
        const [ww, dw] = (0, ow.useState)(null), [xw, sw] = (0, ow.useState)(!1);
        return (0, Ww.h)(Yd, (() => {
          dw(performance.now())
        })), (0, ow.useEffect)((() => {
          if (null === ww) return;
          const dw = window.setTimeout((() => {
              sw(!0)
            }), Cs),
            xw = window.setTimeout((() => {
              sw(!1)
            }), 7500);
          return () => {
            window.clearTimeout(dw), window.clearTimeout(xw)
          }
        }), [ww]), xw
      }() && !tw.hudHidden && !tw.covered && !tw.journalOpen && null === tw.placing, [Vw, Iw] = (0, ow.useState)(!1);
      (0, ow.useEffect)((() => {
        tw.journalOpen && Iw(!0)
      }), [tw.journalOpen]);
      const [Nw, yw] = (0, ow.useState)(null), [Ew, fw] = (0, ow.useState)(null), [Jw, pw] = (0, ow.useState)(null), Tw = (0, ow.useMemo)((() => ({
        hint: Mw,
        journalRef: yw,
        placementCardRef: fw,
        buildRef: pw
      })), [Mw]), Uw = "plot" === Dw[0] && "own" === Dw[5], iw = bw && !Vw && Uw ? {
        onSkip: xw.skip
      } : null;
      return (0, hw.jsxs)(Pw.Provider, {
        value: Tw,
        children: [vw, "openJournal" === Mw && null !== Nw && (0, hw.jsx)(Nd, {
          target: Nw,
          placement: "left",
          spotlight: iw,
          children: bw ? Hw("plotsGame:guideOpenJournal") : Hw("plotsGame:guideOpenJournalKeys", {
            key: (0, Sw.l)(qw)
          })
        }), "placeSpot" === Mw && null !== Ew && (0, hw.jsxs)(hw.Fragment, {
          children: [bw && (0, hw.jsx)(Jd, {}), (0, hw.jsx)(Nd, {
            target: Ew,
            placement: "top",
            children: Hw(bw ? "plotsGame:guidePlaceSpotTouch" : "plotsGame:guidePlaceSpotMouse")
          })]
        }), "placeBuild" === Mw && null !== Jw && null !== Ew && (0, hw.jsx)(Nd, {
          target: bw ? Jw : Ew,
          placement: "top",
          children: Hw(bw ? "plotsGame:guidePlaceBuildTouch" : "plotsGame:guidePlaceBuildMouse")
        }), "build" === Mw && null !== Yw && (0, hw.jsx)(Ed, {
          progress: Yw,
          guide: xw
        }), nw && null !== Nw && (0, hw.jsx)(Nd, {
          target: Nw,
          placement: "left",
          children: Hw("plotsGame:guideMoreBuilds")
        })]
      })
    }
    var bs = xw(65793),
      ms = xw(65799);
    class Ds {
      constructor(ww, dw, xw) {
        this.api = ww, this.localPlayerId = dw, this.nextCell = xw, this.hand = null, this.skip = () => {
          this.api.sendMessageToServer("plotsGuideSkip", null)
        }, this.bindHand = ww => {
          this.hand = ww
        }
      }
      afterRender(ww) {
        const dw = this.hand;
        if (null === dw) return;
        const xw = this.nextCell.get();
        if (null === xw) return void(0, bs.e)(dw, !0);
        const sw = (0, ms.e)(dw, ww, this.api.getPositionView(this.localPlayerId), xw, 1, 40);
        null !== sw && (0, bs.c)(dw, Math.round(100 * sw.x) / 100, Math.round(100 * sw.y) / 100)
      }
    }
    var Ys = xw(2053),
      ts = xw(7621),
      cs = xw(1189);
    const Ms = {
        farm_hut: xw.p + "static/media/farm_hut.6896d8a2c96c4aa7f2fd.webp",
        farm_house: xw.p + "static/media/farm_house.cec7df65d0fe7e2bda7f.webp",
        farm_barn: xw.p + "static/media/farm_barn.be0d2b53d8dee46c2a20.webp",
        rusticHome_tent: xw.p + "static/media/rusticHome_tent.e0c857b94eb15660ffce.webp",
        rusticHome_cabin: xw.p + "static/media/rusticHome_cabin.d6d2030fc12c0f2f3bdd.webp",
        rusticHome_house: xw.p + "static/media/rusticHome_house.4e3af79cf97326dfd0f6.webp",
        market_stand: xw.p + "static/media/market_stand.945ed55a5fced389f3f2.webp",
        market_stall: xw.p + "static/media/market_stall.9a562807f9dff591618a.webp",
        market_shop: xw.p + "static/media/market_shop.190d8a0a0ea37a0db19e.webp",
        castle_wall: xw.p + "static/media/castle_wall.a836dd2c0361ad566caa.webp",
        castle_gate: xw.p + "static/media/castle_gate.84f01ebbd69b2fa991ce.webp",
        castle_tower: xw.p + "static/media/castle_tower.f93382e3a0eeb3089817.webp"
      },
      ns = ["plotsGame:guideEffortQuick", "plotsGame:guideEffortMedium", "plotsGame:guideEffortBigger"],
      Vs = ["market_stand", "rusticHome_tent", "farm_hut"].map((ww => ({
        id: ww,
        blocks: Wd(ww, 0).cells.length
      }))).sort(((ww, dw) => ww.blocks - dw.blocks)).map(((ww, dw) => ({
        ...ww,
        effortKey: ns[dw]
      })));

    function Is(ww) {
      let {
        onBuild: dw
      } = ww;
      const {
        t: xw
      } = (0, Cw.I)();
      return (0, hw.jsx)("div", {
        className: "PlotsJournalBookPages PlotsGuideChooserCover",
        children: (0, hw.jsxs)("div", {
          className: "PlotsGuideChooser",
          children: [(0, hw.jsx)("h3", {
            className: "PlotsGuideChooserTitle",
            children: xw("plotsGame:guidePickTitle")
          }), (0, hw.jsxs)("p", {
            className: "PlotsGuideChooserNote",
            children: [(0, hw.jsx)("img", {
              src: Md,
              alt: "",
              draggable: !1
            }), xw("plotsGame:guidePickNote")]
          }), (0, hw.jsx)("div", {
            className: "PlotsGuideChooserStarters",
            children: Vs.map((ww => {
              let {
                id: sw,
                blocks: Kw,
                effortKey: ow
              } = ww;
              return (0, hw.jsxs)("article", {
                className: "PlotsGuideStarter",
                children: [(0, hw.jsx)("button", {
                  type: "button",
                  className: "PlotsGuideStarterSketch",
                  tabIndex: -1,
                  "aria-hidden": !0,
                  "data-pad-ignore": !0,
                  onClick: () => {
                    dw(sw)
                  },
                  children: (0, hw.jsx)("img", {
                    src: Ms[sw],
                    alt: "",
                    draggable: !1
                  })
                }), (0, hw.jsxs)("div", {
                  className: "PlotsGuideStarterInfo",
                  children: [(0, hw.jsxs)("span", {
                    className: "PlotsGuideStarterText",
                    children: [(0, hw.jsx)("span", {
                      className: "PlotsGuideStarterName",
                      children: xw(pw(sw).displayName.translationKey)
                    }), (0, hw.jsx)("span", {
                      className: "PlotsGuideStarterEffort",
                      children: xw(ow)
                    }), (0, hw.jsx)("span", {
                      className: "PlotsGuideStarterBlocks",
                      children: xw("plotsGame:journalBlocks", {
                        blocks: String(Kw)
                      })
                    })]
                  }), (0, hw.jsx)(Ys.m, {
                    onClick: () => {
                      dw(sw)
                    },
                    children: xw("plotsGame:placementBuild")
                  })]
                })]
              }, sw)
            }))
          })]
        })
      })
    }

    function Ns(ww) {
      let {
        direction: dw,
        disabled: xw,
        onTurn: sw
      } = ww;
      const {
        t: Kw
      } = (0, Cw.I)();
      return (0, hw.jsx)("div", {
        className: bw()("PlotsJournalArrow", dw),
        children: (0, hw.jsx)(Ys.f, {
          disabled: xw,
          ariaLabel: Kw("Forward" === dw ? "plotsGame:journalNextPage" : "plotsGame:journalPreviousPage"),
          onClick: () => {
            sw(dw)
          },
          children: (0, hw.jsx)(tw.b, {
            name: "angle-up"
          })
        })
      })
    }
    var Ps = xw(6313);
    const ys = {
      small: "plotsGame:journalTierSmall",
      medium: "plotsGame:journalTierMedium",
      large: "plotsGame:journalTierLarge"
    };

    function Es(ww) {
      let {
        page: dw,
        building: xw,
        onBuild: sw,
        onPutAway: Kw
      } = ww;
      const {
        t: ow
      } = (0, Cw.I)(), {
        displayName: vw,
        tier: Ow
      } = pw(dw.id), Ww = Wd(dw.id, 0).cells.length, Sw = "locked" === dw.state, Hw = xw ? Ys.f : Ys.m;
      return (0, hw.jsxs)("article", {
        className: bw()("PlotsJournalPage", {
          Locked: Sw
        }),
        children: [(0, hw.jsx)("h3", {
          className: "PlotsJournalPageName",
          children: ow(vw.translationKey)
        }), (0, hw.jsxs)("div", {
          className: "PlotsJournalPageMeta",
          children: [ow(ys[Ow]), " \xb7 ", ow("plotsGame:journalBlocks", {
            blocks: String(Ww)
          })]
        }), (0, hw.jsxs)("div", {
          className: "PlotsJournalSketch",
          children: [Jw.map((ww => (0, hw.jsx)("img", {
            className: bw()({
              Shown: ww === dw.id
            }),
            src: Ms[ww],
            alt: "",
            draggable: !1
          }, ww))), "completed" === dw.state && (0, hw.jsx)("span", {
            className: "PlotsJournalStamp",
            children: ow("plotsGame:journalBuilt")
          }), Sw && (0, hw.jsx)("span", {
            className: "PlotsJournalLock",
            children: (0, hw.jsx)(tw.b, {
              name: "lock"
            })
          })]
        }), null !== dw.note && (0, hw.jsx)("p", {
          className: "PlotsJournalNote",
          children: ow(dw.note)
        }), (0, hw.jsxs)("div", {
          className: "PlotsJournalPageAction",
          children: ["locked" === dw.state && (0, hw.jsx)("p", {
            className: "PlotsJournalHint",
            children: ow("plotsGame:journalLocked", {
              name: ow(pw(dw.unlockedBy).displayName.translationKey)
            })
          }), dw.active && (0, hw.jsxs)(hw.Fragment, {
            children: [(0, hw.jsx)("p", {
              className: "PlotsJournalHint Building",
              children: ow("plotsGame:journalBuilding")
            }), (0, hw.jsx)(Ys.h, {
              onClick: Kw,
              children: ow("plotsGame:journalPutAway")
            })]
          }), !Sw && !dw.active && (0, hw.jsx)(Hw, {
            onClick: () => {
              sw(dw.id)
            },
            children: ow("plotsGame:placementBuild")
          })]
        })]
      })
    }

    function fs(ww) {
      let {
        className: dw,
        page: xw,
        hidden: sw,
        building: Kw,
        journal: vw
      } = ww;
      const Ow = (0, ow.useRef)(null);
      return (0, Ps.d)(Ow, sw), (0, hw.jsxs)("div", {
        ref: Ow,
        className: bw()("PlotsJournalSide", dw),
        children: [void 0 !== xw && (0, hw.jsx)(Es, {
          page: xw,
          building: Kw,
          onBuild: vw.build,
          onPutAway: vw.putAway
        }), void 0 === xw && (0, hw.jsx)("div", {
          className: "PlotsJournalPage"
        })]
      })
    }
    var ps = xw(2792);

    function Ts(ww) {
      return Math.cos((0, ps.l)(ww))
    }

    function Us(ww) {
      return (0, ps.v)(Math.acos(Tx.d.clamp(ww, -1, 1)))
    }

    function as(ww, dw, xw, sw, Kw) {
      const ow = Math.abs(dw - ww),
        vw = (0, ps.v)(Kw / (xw * Math.abs(Math.sin((0, ps.l)(ww))))),
        Ow = 450 * Math.min(1, ow / sw),
        Ww = vw > 0 ? 3 * ow / vw : 1 / 0;
      return Math.round(Math.max(120, Math.min(Ow, Ww)))
    }
    class As {
      constructor() {
        this.samples = []
      }
      add(ww, dw) {
        for (this.samples.push({
            x: ww,
            at: dw
          }); dw - this.samples[0].at > 100;) this.samples.shift()
      }
      get() {
        const ww = this.samples[0],
          dw = this.samples[this.samples.length - 1];
        return dw.at > ww.at ? (dw.x - ww.x) / (dw.at - ww.at) : 0
      }
    }
    var hs = xw(3823);

    function qs(ww) {
      return Us(new DOMMatrixReadOnly(getComputedStyle(ww).transform).m11)
    }

    function us(ww, dw) {
      ww.style.transform = `rotateY(${-dw}deg)`, ww.classList.add("Turning")
    }

    function rs(ww, dw, xw) {
      const [sw, Kw] = (0, ow.useState)(xw), vw = (0, ow.useRef)(null), Ow = (0, ow.useRef)(null), Ww = (0, ow.useRef)({
        Forward: null,
        Back: null
      }), Sw = dw ? 2 : 1, Cw = dw ? 180 : 90, Hw = sw - sw % Sw, bw = Hw > 0, mw = Hw + Sw < ww, Dw = (0, ow.useCallback)((() => {
        const ww = Ow.current;
        return null === ww ? Hw : (Ow.current = null, ww.animation.cancel(), (dw = Ww.current[ww.direction]).style.transform = "", dw.classList.remove("Turning"), null === ww.next ? Hw : (Kw(ww.next), ww.next));
        var dw
      }), [Hw]), Yw = (0, ow.useCallback)(((ww, dw, xw, sw) => {
        const Kw = Ww.current[ww],
          ow = qs(Kw),
          vw = dw === ("Forward" === ww) ? Cw : 0;
        us(Kw, vw);
        const Hw = Kw.animate([{
          transform: `rotateY(${-ow}deg)`
        }, {
          transform: `rotateY(${-vw}deg)`
        }], {
          duration: (0, hs.b)() ? 0 : as(ow, vw, Kw.offsetWidth, Cw, vw > ow ? -xw : xw),
          easing: "cubic-bezier(0.25, 0.75, 0.5, 1)"
        });
        Ow.current = {
          direction: ww,
          animation: Hw,
          next: dw ? sw + ("Forward" === ww ? Sw : -Sw) : null
        }, Hw.onfinish = () => {
          var ww;
          (null === (ww = Ow.current) || void 0 === ww ? void 0 : ww.animation) === Hw && Dw()
        }
      }), [Sw, Cw, Dw]), tw = (0, ow.useCallback)((dw => {
        if (null !== vw.current) return;
        const xw = Dw();
        ("Forward" === dw ? xw + Sw < ww : xw > 0) && Yw(dw, !0, 0, xw)
      }), [Dw, Yw, Sw, ww]);
      (0, ow.useEffect)((() => () => {
        var ww;
        null === (ww = Ow.current) || void 0 === ww || ww.animation.cancel()
      }), []), (0, ow.useEffect)((() => {
        const ww = ww => {
          var dw;
          ww.pointerId !== (null === (dw = vw.current) || void 0 === dw ? void 0 : dw.pointerId) || vw.current.following || (vw.current = null)
        };
        return window.addEventListener("pointerup", ww), () => {
          window.removeEventListener("pointerup", ww)
        }
      }), []);
      const Mw = (ww, dw, xw) => {
          const sw = function(ww, dw, xw, sw) {
            return (ww < 0 ? xw : sw) ? Tx.d.clampAbs(ww, dw) : Math.sign(ww) * dw * (1 - 1 / (.55 * Math.abs(ww) / dw + 1))
          }(ww.base + xw, Sw * ww.width, mw, bw);
          return "Forward" === dw ? Math.min(sw, 0) : Math.max(sw, 0)
        },
        nw = (ww, dw) => {
          const xw = vw.current;
          if (vw.current = null, null === xw.direction) return;
          xw.speed.add(ww, dw);
          const sw = xw.speed.get(),
            Kw = Mw(xw, xw.direction, ww - xw.x);
          Yw(xw.direction, null !== function(ww, dw, xw, sw, Kw) {
            if (Math.abs(dw) >= .3 ? Math.sign(dw) !== Math.sign(ww) : Math.abs(ww) < .5 * xw) return null;
            const ow = ww < 0 ? "Forward" : "Back";
            return ("Forward" === ow ? sw : Kw) ? ow : null
          }(Kw, sw, Sw * xw.width, mw, bw), sw, Hw)
        },
        Vw = {
          onPointerDown: ww => {
            var dw;
            if (!ww.isPrimary || 0 !== ww.button || null !== Ow.current && null !== ww.target.closest("button")) return;
            const xw = new As;
            xw.add(ww.clientX, ww.timeStamp);
            const sw = Ww.current.Forward.offsetWidth,
              Kw = Ow.current;
            Ow.current = null;
            let ow = 0;
            if (null !== Kw) {
              const dw = Ww.current[Kw.direction],
                xw = qs(dw);
              Kw.animation.cancel(), us(dw, xw), ow = function(ww, dw, xw, sw) {
                return (ww < 0 ? xw : sw) ? ww : Math.sign(ww) * dw * (1 / (1 - Math.min(Math.abs(ww) / dw, .99)) - 1) / .55
              }(function(ww, dw, xw, sw) {
                return xw * (Ts(dw) - Ts("Forward" === ww ? 0 : sw))
              }(Kw.direction, xw, sw, Cw), Sw * sw, mw, bw), ww.currentTarget.setPointerCapture(ww.pointerId)
            }
            vw.current = {
              pointerId: ww.pointerId,
              x: ww.clientX,
              y: ww.clientY,
              base: ow,
              width: sw,
              following: null !== Kw,
              direction: null !== (dw = null === Kw || void 0 === Kw ? void 0 : Kw.direction) && void 0 !== dw ? dw : null,
              speed: xw
            }
          },
          onPointerMove: ww => {
            const dw = vw.current;
            if (null === dw || ww.pointerId !== dw.pointerId) return;
            if (0 === ww.buttons) return void nw(ww.clientX, ww.timeStamp);
            const xw = ww.clientX - dw.x;
            !dw.following && function(ww, dw) {
              return Math.abs(ww) > 8 && Math.abs(ww) > Math.abs(dw)
            }(xw, ww.clientY - dw.y) && (dw.following = !0, dw.direction = xw < 0 ? "Forward" : "Back", ww.currentTarget.setPointerCapture(ww.pointerId)), null !== dw.direction && (dw.speed.add(ww.clientX, ww.timeStamp), us(Ww.current[dw.direction], function(ww, dw, xw, sw) {
              const Kw = xw * Ts("Forward" === ww ? 0 : sw) + dw;
              return Tx.d.clamp(Us(Kw / xw), 0, sw)
            }(dw.direction, Mw(dw, dw.direction, xw), dw.width, Cw)))
          },
          onPointerUp: ww => {
            var dw;
            ww.pointerId === (null === (dw = vw.current) || void 0 === dw ? void 0 : dw.pointerId) && nw(ww.clientX, ww.timeStamp)
          },
          onPointerCancel: ww => {
            const dw = vw.current;
            ww.pointerId === (null === dw || void 0 === dw ? void 0 : dw.pointerId) && (vw.current = null, null !== dw.direction && Yw(dw.direction, !1, 0, Hw))
          }
        };
      return {
        first: Hw,
        step: Sw,
        canGoBack: bw,
        canGoForward: mw,
        turnPage: tw,
        leaves: Ww,
        pagesHandlers: Vw
      }
    }

    function ls(ww, dw) {
      return ww > dw && ww >= 600
    }

    function ks(ww) {
      let {
        journal: dw,
        hud: xw,
        guide: sw
      } = ww;
      const {
        t: Kw
      } = (0, Cw.I)(), Ow = (0, Ww.j)(Aw, dw.getPages()), Sw = (0, Ww.j)(Dd, xw.getGuide()), Hw = Ow.find((ww => ww.active)), mw = (Dw = Sw, Yw = void 0 === Hw ? null : Hw.id, "active" === Dw[0] && null === Yw);
      var Dw, Yw;
      const tw = (0, cs.j)(ls),
        {
          first: Mw,
          step: nw,
          canGoBack: Nw,
          canGoForward: Pw,
          turnPage: yw,
          leaves: Ew,
          pagesHandlers: fw
        } = rs(Ow.length, tw, (() => function(ww) {
          const dw = ww.findIndex((ww => ww.active));
          return -1 !== dw ? dw : Math.max(0, ww.findIndex((ww => "open" === ww.state)))
        }(Ow)));
      (0, ow.useEffect)((() => {
        dw.onOpened()
      }), [dw]), (0, Vw.b)((ww => !mw && ("ArrowLeft" === ww.code || "ArrowRight" === ww.code) && !(0, Iw.isTypingInInput)()), (ww => {
        ww.stopPropagation(), yw("ArrowLeft" === ww.code ? "Back" : "Forward")
      }));
      const Jw = void 0 !== Hw,
        pw = (ww, xw, sw) => (0, hw.jsx)(fs, {
          className: ww,
          page: xw >= 0 && xw < Ow.length ? Ow[xw] : void 0,
          hidden: sw,
          building: Jw,
          journal: dw
        });
      return (0, hw.jsx)(ts.d, {
        close: vw.n,
        togglePointerLock: !1,
        className: "PlotsJournalOverlay",
        closeClassnameList: ["PlotsJournal", "PlotsJournalArrow"],
        children: (0, hw.jsxs)("section", {
          className: bw()("PlotsJournal", {
            Spread: tw
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": Kw("plotsGame:journalTitle"),
          children: [(0, hw.jsx)(Ys.i, {
            className: "PlotsJournalClose",
            onClick: vw.n
          }), "active" === Sw[0] && (0, hw.jsx)(Id, {
            className: "PlotsJournalGuideSkip",
            onSkip: sw.skip
          }), mw && (0, hw.jsx)(Is, {
            onBuild: dw.build
          }), !mw && (0, hw.jsx)(Ns, {
            direction: "Back",
            disabled: !Nw,
            onTurn: yw
          }), (0, hw.jsx)("div", {
            hidden: mw,
            className: "PlotsJournalBookPages",
            ...fw,
            children: (0, hw.jsxs)("div", {
              className: "PlotsJournalSheet",
              children: [tw && pw("Left", Mw - 2, !0), pw("Right", Mw + 2 * nw - 1, !0), (0, hw.jsxs)("div", {
                ref: ww => {
                  Ew.current.Back = ww
                },
                className: "PlotsJournalLeaf Back",
                children: [pw("Recto", Mw - 1, !0), tw && pw("Verso", Mw, !1)]
              }), (0, hw.jsxs)("div", {
                ref: ww => {
                  Ew.current.Forward = ww
                },
                className: "PlotsJournalLeaf Forward",
                children: [pw("Recto", Mw + nw - 1, !1), tw && pw("Verso", Mw + nw, !0)]
              })]
            })
          }), !mw && (0, hw.jsx)(Ns, {
            direction: "Forward",
            disabled: !Pw,
            onTurn: yw
          })]
        })
      })
    }

    function Qs(ww, dw, xw, sw, Kw) {
      const ow = Math.hypot(...dw.dir);
      if (!Number.isFinite(ow) || 0 === ow) return -1;
      const {
        from: vw,
        reach: Ow,
        solid: Ww
      } = dw, Sw = [dw.dir[0] / ow, dw.dir[1] / ow, dw.dir[2] / ow], Cw = null === Ww ? Ow : Math.min(Ow, function(ww, dw, xw) {
        const sw = Rs(ww, dw, xw);
        if (sw !== 1 / 0) return sw;
        return (xw[0] + .5 - ww[0]) * dw[0] + (xw[1] + .5 - ww[1]) * dw[1] + (xw[2] + .5 - ww[2]) * dw[2]
      }(vw, Sw, Ww) + .75);
      let Hw = -1,
        bw = 1 / 0,
        mw = 1 / 0;
      for (let Dw = 0; Dw < ww.length; Dw += 4) {
        const dw = [ww[Dw], ww[Dw + 1], ww[Dw + 2]],
          ow = Kw(Dw) ? Ow : Cw;
        let Ww = -1,
          Yw = Rs(vw, Sw, dw);
        if (Yw > ow) {
          const ww = [dw[0] + .5 - vw[0], dw[1] + .5 - vw[1], dw[2] + .5 - vw[2]];
          if (Yw = ww[0] * Sw[0] + ww[1] * Sw[1] + ww[2] * Sw[2], Yw <= 0 || Yw > ow) continue;
          if (Ww = Math.hypot(ww[0] - Yw * Sw[0], ww[1] - Yw * Sw[1], ww[2] - Yw * Sw[2]), Ww > .7 || !sw(Dw)) continue
        }(Ww < bw || Ww === bw && Yw < mw) && xw(Dw) && (Hw = Dw, bw = Ww, mw = Yw)
      }
      return Hw
    }

    function Rs(ww, dw, xw) {
      let sw = 0,
        Kw = 1 / 0;
      for (let ow = 0; ow < 3; ow++) {
        const vw = xw[ow] - ww[ow];
        if (0 === dw[ow]) {
          if (vw > 0 || vw + 1 < 0) return 1 / 0;
          continue
        }
        const Ow = vw / dw[ow],
          Ww = (vw + 1) / dw[ow];
        sw = Math.max(sw, Math.min(Ow, Ww)), Kw = Math.min(Kw, Math.max(Ow, Ww))
      }
      return sw <= Kw ? sw : 1 / 0
    }
    var zs = xw(43079),
      es = xw(65608),
      Gs = xw(65617);
    const Fs = [1, 1, 1];
    class Zs {
      constructor(ww) {
        this.api = ww, this.meshes = null, this.shown = null
      }
      show(ww) {
        if (!(0, zs.h)(ww, this.shown))
          if (this.shown = null === ww ? null : [ww[0], ww[1], ww[2]], null !== this.meshes)
            for (const dw of this.meshes) this.api.setGameMesh(dw, null === ww ? {
              visible: !1
            } : {
              anchor: ww,
              visible: !0
            });
          else if (null !== ww) {
          const dw = [es.f, es.f, es.f, 0, 0, 0];
          this.meshes = [this.build([dw], es.i, ww), this.build((0, es.d)(), es.m, ww)]
        }
      }
      dispose() {
        for (const dw of null !== (ww = this.meshes) && void 0 !== ww ? ww : []) {
          var ww;
          this.api.disposeGameMesh(dw)
        }
        this.meshes = null, this.shown = null
      }
      build(ww, dw, xw) {
        return (0, Gs.q)(this.api, ww, {
          rgb: Fs,
          alpha: dw,
          onTop: !0
        }, xw)
      }
    }

    function Xs(ww, dw) {
      const xw = zx.f.jD / 2;
      return ww[0] < dw[0] + xw && ww[0] + 1 > dw[0] - xw && ww[1] < dw[1] + zx.f.hD && ww[1] + 1 > dw[1] && ww[2] < dw[2] + xw && ww[2] + 1 > dw[2] - xw
    }

    function Bs(ww, dw) {
      return ww.getClientOption(dw, "blockReach") + 1
    }
    class Ls {
      constructor(ww, dw, xw) {
        this.api = ww, this.localPlayerId = dw, this.foreseen = xw, this.cells = [], this.playerCells = [], this.next = null
      }
      get() {
        return this.next
      }
      setCells(ww) {
        this.cells = ww
      }
      playerMoved() {
        return gs(this.api.getPositionView(this.localPlayerId)).some(((ww, dw) => ww !== this.playerCells[dw]))
      }
      QD(ww) {
        const dw = this.api.getPositionView(this.localPlayerId);
        return this.playerCells.splice(0, 1 / 0, ...gs(dw)), this.next = this.pickFrom(null === ww ? [dw[0], dw[1] + 1, dw[2]] : (0, zs.e)(ww), (() => !1)), this.next
      }
      pickFrom(ww, dw) {
        const xw = this.api.getPositionView(this.localPlayerId),
          sw = [xw[0], xw[1] + zx.f.hD * zx.f.playerEyeToHeightRatio, xw[2]],
          Kw = Bs(this.api, this.localPlayerId),
          {
            cells: ow
          } = this,
          vw = ww => [ow[ww], ow[ww + 1], ow[ww + 2]],
          Ow = function(ww, dw, xw, sw, Kw, ow) {
            let vw = -1,
              Ow = -1,
              Ww = 1 / 0;
            for (let Sw = 0; Sw < ww.length; Sw += dw) {
              const dw = (ow(Sw) ? 2 : 0) + (sw(Sw) ? 1 : 0);
              if (dw < Ow || Kw(Sw)) continue;
              const Cw = (ww[Sw] + .5 - xw[0]) ** 2 + (ww[Sw + 1] + .5 - xw[1]) ** 2 + (ww[Sw + 2] + .5 - xw[2]) ** 2;
              (dw > Ow || Cw < Ww) && (vw = Sw, Ow = dw, Ww = Cw)
            }
            return vw
          }(ow, 4, ww, (ww => 1 === ow[ww + 3]), (ww => {
            const sw = vw(ww);
            return Xs(sw, xw) || this.foreseen.has(sw.join()) || dw(sw)
          }), (ww => function(ww, dw, xw) {
            return (dw[0] + .5 - ww[0]) ** 2 + (dw[1] + .5 - ww[1]) ** 2 + (dw[2] + .5 - ww[2]) ** 2 <= xw ** 2
          }(sw, vw(ww), Kw)));
        return -1 === Ow ? null : vw(Ow)
      }
    }

    function gs(ww) {
      let [dw, xw, sw] = ww;
      const Kw = zx.f.jD / 2;
      return [Math.floor(dw), Math.floor(xw), Math.floor(sw), Math.floor(dw - Kw), Math.floor(dw + Kw), Math.floor(xw + zx.f.hD), Math.floor(sw - Kw), Math.floor(sw + Kw)]
    }
    class wK {
      constructor(ww, dw, xw) {
        this.api = ww, this.localPlayerId = dw, this.pickNext = xw, this.turning = null, this.pending = null, this.lastFillMs = -1 / 0, this.tap = null, this.heading = [0, 1]
      }
      look(ww) {
        const [dw, , xw] = ww.cameraDirection, sw = Math.hypot(dw, xw);
        sw > .001 && (this.heading = [dw / sw, xw / sw])
      }
      tapped(ww, dw, xw) {
        const sw = Bs(this.api, this.localPlayerId),
          {
            origin: Kw,
            direction: ow
          } = this.api.getActionRay(),
          vw = [...Kw],
          Ow = [
            [vw, [vw[0] + ow[0] * sw, vw[1] + ow[1] * sw, vw[2] + ow[2] * sw]]
          ];
        null !== ww && Ow.push([vw, (0, zs.e)(ww)]), this.tap = {
          lines: Ow,
          next: dw,
          ms: xw
        }
      }
      filled(ww, dw) {
        this.tap = null, this.turnFrom(ww, dw), this.retry(dw)
      }
      arrived(ww, dw) {
        const {
          tap: xw
        } = this;
        if (null === xw || dw - xw.ms > 1500) return null;
        const sw = (0, zs.e)(ww);
        return (0, zs.h)(xw.next, ww) || xw.lines.some((ww => {
          let [dw, xw] = ww;
          return function(ww, dw, xw) {
            const sw = [xw[0] - dw[0], xw[1] - dw[1], xw[2] - dw[2]],
              Kw = [ww[0] - dw[0], ww[1] - dw[1], ww[2] - dw[2]],
              ow = sw[0] ** 2 + sw[1] ** 2 + sw[2] ** 2,
              vw = 0 === ow ? 0 : Math.min(1, Math.max(0, (Kw[0] * sw[0] + Kw[1] * sw[1] + Kw[2] * sw[2]) / ow));
            return Math.hypot(Kw[0] - sw[0] * vw, Kw[1] - sw[1] * vw, Kw[2] - sw[2] * vw)
          }(sw, dw, xw) <= .9
        })) ? (this.tap = null, this.turnFrom(ww, dw), xw.ms) : null
      }
      turnFrom(ww, dw) {
        this.pending = {
          from: ww,
          ms: dw,
          turnMs: Math.max(50, Math.min(250, dw - this.lastFillMs))
        }, this.lastFillMs = dw
      }
      retry(ww) {
        const {
          pending: dw
        } = this;
        if (null === dw) return;
        if (ww - dw.ms > 1500) return void(this.pending = null);
        const xw = this.pickNext((0, zs.e)(dw.from), (ww => (0, zs.h)(ww, dw.from)));
        if (null === xw) return;
        this.pending = null;
        const {
          turning: sw
        } = this;
        if (null !== sw && ww < sw.endMs && (0, zs.h)(sw.to, xw)) return;
        const Kw = this.api.getActionRay().origin,
          ow = [xw[0] + .5 - Kw[0], xw[1] + .5 - Kw[1], xw[2] + .5 - Kw[2]],
          vw = Math.hypot(ow[0], ow[2]);
        if (vw < .3) {
          const ww = Math.max(vw, .001);
          ow[0] = this.heading[0] * ww, ow[2] = this.heading[1] * ww
        }
        this.api.turnCamera(ow, dw.turnMs), this.turning = {
          to: xw,
          endMs: ww + dw.turnMs
        }
      }
    }
    class dK {
      constructor(ww, dw, xw, sw) {
        this.api = ww, this.localPlayerId = dw, this.juice = xw, this.tracker = sw, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this.lastFilled = null, this.lastSeenFilled = null, this.aimed = null, this.altMs = null, this.pressFilled = !1, this.foreseen = new Map, this.turn = void 0, this.nextCell = void 0, this.chunkWatch = void 0, this.meshes = void 0, this.outline = void 0, this.chunkWatch = new ex(ww), this.meshes = new Gx.l(ww), this.outline = new Zs(ww), this.nextCell = new Ls(ww, dw, this.foreseen), this.turn = new wK(ww, dw, ((ww, dw) => this.nextCell.pickFrom(ww, dw)))
      }
      qb(ww) {
        const dw = "active" === ww[0] ? `${ww[1]}|${ww[3]}|${ww[4]}|${ww[5]}|${ww[6]}` : "";
        if ("active" !== ww[0]) "built" === ww[0] && "" !== this.blueprint && this.finishLayer(1 / 0), this.ghostCells = [], this.palette = [], this.occupiedCells = [];
        else {
          const [, , , , , , , xw, sw, Kw, ow] = ww;
          dw !== this.blueprint ? (this.layerCells.clear(), this.topLayerY = xw) : xw === this.layerY ? this.burstUnlisted(sw) : xw > this.layerY && this.finishLayer(xw), this.layerY = xw, this.layerCells.has(xw) || this.layerCells.set(xw, sw.filter(xK)), this.ghostCells = sw, this.palette = Kw, this.occupiedCells = ow
        }
        dw !== this.blueprint && (this.tracker.show("active" === ww[0] && ww[2] ? {
          id: ww[1],
          y: ww[4]
        } : null), this.blueprint = dw, this.open.clear(), this.foreseen.clear(), this.lastFilled = null, this.lastSeenFilled = null), this.blockIds = this.palette.map((ww => this.api.blockNameToBlockId(ww))), this.chunkWatch.watch([...this.ghostCells.filter(xK), ...this.occupiedCells]), this.refresh()
      }
      finishLayer(ww) {
        this.burstUnlisted([]), ww > this.topLayerY && (this.juice.layerDone(this.layerCells.get(this.topLayerY)), this.topLayerY = ww)
      }
      rb() {
        if (this.chunkWatch.changed()) return void this.refresh();
        const ww = performance.now();
        let dw = !1;
        for (const [sw, Kw] of this.foreseen) {
          var xw;
          if (ww - Kw > 1e3) this.foreseen.delete(sw), dw = !0, (null === (xw = this.lastFilled) || void 0 === xw ? void 0 : xw.join()) === sw && (this.lastFilled = this.lastSeenFilled)
        }(dw || this.nextCell.playerMoved()) && this.showNext()
      }
      dispose() {
        this.meshes.dispose(), this.outline.dispose()
      }
      burstUnlisted(ww) {
        const dw = new Set;
        for (let Kw = 0; Kw < ww.length; Kw += 4) dw.add(`${ww[Kw]},${ww[Kw+1]},${ww[Kw+2]}`);
        const xw = [],
          {
            ghostCells: sw
          } = this;
        for (let Kw = 0; Kw < sw.length; Kw += 4) {
          const ww = `${sw[Kw]},${sw[Kw+1]},${sw[Kw+2]}`;
          !dw.has(ww) && this.open.delete(ww) && xw.push(this.filledCell(Kw))
        }
        this.burst(xw)
      }
      refresh() {
        const {
          ghostCells: ww,
          palette: dw,
          occupiedCells: xw
        } = this, sw = new Gx.j, Kw = new Set, ow = [], vw = [];
        let Ow = 0;
        for (let Ww = 0; Ww < ww.length; Ww += 4) {
          const [xw, Sw, Cw, Hw] = [ww[Ww], ww[Ww + 1], ww[Ww + 2], ww[Ww + 3]], bw = this.api.getBlockId(xw, Sw, Cw), mw = `${xw},${Sw},${Cw}`, Dw = rx(this.blockIds[Hw], bw);
          !Dw && lx(bw) ? sw.add(xw, Sw, Cw, Qx(dw[Hw]), Gx.g, (0, Rx.g)(dw[Hw])) : Dw ? this.open.has(mw) && ow.push(this.filledCell(Ww)) : sw.add(xw, Sw, Cw, Gx.f, Gx.e), Dw || Ow++, !Dw && this.api.isBlockInLoadedChunk(xw, Sw, Cw) && (Kw.add(mw), vw.push(xw, Sw, Cw, lx(bw) ? 0 : 1))
        }
        this.open = Kw, this.nextCell.setCells(vw), this.tracker.update(this.layerY, this.topLayerY, Ow);
        for (let Ww = 0; Ww < xw.length; Ww += 3) {
          const [ww, dw, Kw] = [xw[Ww], xw[Ww + 1], xw[Ww + 2]];
          lx(this.api.getBlockId(ww, dw, Kw)) || sw.add(ww, dw, Kw, Gx.f, Gx.e)
        }
        this.meshes.show(sw.toArray()), this.burst(ow), this.showNext(), this.turn.retry(performance.now())
      }
      burst(ww) {
        const dw = performance.now(),
          xw = [];
        for (const [Kw, ow, vw] of ww) {
          const ww = [Kw, ow, vw];
          this.lastSeenFilled = ww, this.foreseen.delete(ww.join()) || xw.push(ww)
        }
        const sw = this.isHolding(dw);
        for (const Kw of xw) {
          if (this.lastFilled = Kw, sw && this.pressFilled) {
            this.turn.filled(Kw, dw);
            continue
          }
          const ww = this.turn.arrived(Kw, dw);
          if (null !== ww) {
            this.pressFilled = sw;
            for (const [dw, xw] of this.foreseen) xw <= ww && this.foreseen.delete(dw)
          }
        }
        this.juice.filled(ww)
      }
      showNext() {
        var ww;
        this.outline.show(null !== (ww = this.aimed) && void 0 !== ww ? ww : this.nextCell.QD(this.lastFilled))
      }
      afterRender(ww) {
        var dw;
        this.turn.look(ww);
        const xw = this.api.getTargetedBlock();
        this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === xw ? null : xw.position), this.outline.show(null !== (dw = this.aimed) && void 0 !== dw ? dw : this.nextCell.get())
      }
      isHolding(ww) {
        return null !== this.altMs && ww - this.altMs <= 500
      }
      attemptAltAction(ww) {
        const dw = performance.now();
        if (this.isHolding(dw) || (this.pressFilled = !1), this.altMs = dw, this.pressFilled) return "preventPlacement";
        const xw = this.findAimed(ww);
        if (null !== xw) return this.foreseen.set(xw.join(), dw), this.lastFilled = xw, this.aimed = null, this.showNext(), this.turn.filled(xw, dw), this.pressFilled = !0, "preventPlacement";
        {
          const xw = this.nextCell.get();
          null !== xw && this.turn.tapped(ww, xw, dw)
        }
      }
      holdPressOnEntity() {
        const ww = performance.now();
        this.pressFilled && this.isHolding(ww) && (this.altMs = ww)
      }
      findAimed(ww) {
        return function(ww, dw, xw, sw, Kw, ow, vw) {
          const Ow = ww.Lk(dw),
            Ww = null === Ow || null === ww.blockNameToBlockId(Ow.name, !0) ? null : Ow.name,
            Sw = ww.getPositionView(dw),
            {
              origin: Cw,
              direction: Hw
            } = ww.getActionRay(),
            bw = Qs(sw, {
              from: Cw,
              dir: Hw,
              reach: Bs(ww, dw),
              solid: xw
            }, (dw => {
              const xw = [sw[dw], sw[dw + 1], sw[dw + 2]];
              return !rx(Kw[sw[dw + 3]], ww.getBlockId(...xw)) && !vw.has(xw.join()) && ww.isBlockInLoadedChunk(...xw) && !Xs(xw, Sw)
            }), (ww => null === Ww || Ww === kx(Kw[sw[ww + 3]])), (ww => null !== ow && sw[ww] === ow[0] && sw[ww + 1] === ow[1] && sw[ww + 2] === ow[2]));
          return -1 === bw ? null : [sw[bw], sw[bw + 1], sw[bw + 2]]
        }(this.api, this.localPlayerId, ww, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
      }
      endPress() {
        this.altMs = null, this.pressFilled = !1
      }
      filledCell(ww) {
        const {
          ghostCells: dw
        } = this, [xw, sw, Kw] = Qx(this.palette[dw[ww + 3]]);
        return [dw[ww], dw[ww + 1], dw[ww + 2], xw, sw, Kw]
      }
    }

    function xK(ww, dw) {
      return dw % 4 !== 3
    }
    class sK {
      constructor(ww) {
        this.api = ww, this.sent = !1
      }
      rb() {
        this.sent || Ow.c.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendMessageToServer("plotsEntered", null))
      }
    }
    var KK = xw(4770),
      oK = xw(65590);

    function vK(ww, dw, xw) {
      const sw = [255 * ww, 255 * dw, 255 * xw],
        [Kw, ow, vw] = sw.map((ww => ww + .4 * (255 - ww)));
      return {
        texture: "square_particle",
        capacity: 48,
        minLifeTime: .3 / oK.e,
        maxLifeTime: .55 / oK.e,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        gravity: [0, -14 * oK.e * oK.e, 0],
        colorGradients: [{
          timeFraction: 0,
          minColor: [...sw, 1],
          maxColor: [Kw, ow, vw, 1]
        }, {
          timeFraction: 1,
          minColor: [...sw, 0],
          maxColor: [Kw, ow, vw, 0]
        }],
        blendMode: KK.b.Standard
      }
    }
    const OK = {
      texture: "glint",
      mipmaps: !1,
      capacity: 96,
      minLifeTime: .5 / oK.e,
      maxLifeTime: .9 / oK.e,
      minSize: .15,
      maxSize: .3,
      minEmitPower: 1,
      maxEmitPower: 1,
      emitRate: 0,
      gravity: [0, 2 * oK.e * oK.e, 0],
      colorGradients: [{
        timeFraction: 0,
        minColor: [255, 224, 97, 1],
        maxColor: [255, 166, 38, 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }],
      blendMode: KK.b.OneOne
    };
    class WK {
      constructor(ww, dw) {
        this.api = ww, this.localPlayerId = dw, this.chips = new Map, this.sparkles = null, this.points = new Float32Array(384)
      }
      filled(ww) {
        if (this.api.particlesEnabled())
          for (const [dw, xw, sw, Kw, ow, vw] of ww.slice(0, 3)) {
            const ww = `${Kw},${ow},${vw}`;
            let Ow = this.chips.get(ww);
            void 0 === Ow && (Ow = this.api.createParticles(vK(Kw, ow, vw), {
              pos: [dw + .5, xw + .5, sw + .5]
            }), this.chips.set(ww, Ow));
            for (let dw = 0; dw < 8; dw++) this.setPoint(dw, .9 * (Math.random() - .5), .9 * (Math.random() - .5), .9 * (Math.random() - .5), 1.5 + 1.5 * Math.random());
            Ow.emitPoints([dw + .5, xw + .5, sw + .5], this.points, 8)
          }
      }
      layerDone(ww) {
        this.api.playSound(this.localPlayerId, "magicAccent2", .7, 1.1);
        const dw = ww.length / 3;
        if (0 === dw || !this.api.particlesEnabled()) return;
        const xw = Math.min(dw, 48),
          [sw, Kw, ow] = [ww[0] + .5, ww[1] + 1, ww[2] + .5];
        let vw = 0;
        for (let Ow = 0; Ow < xw; Ow++) {
          const Ww = 3 * Math.floor(Ow * dw / xw);
          for (let dw = 0; dw < 2; dw++) this.setPoint(vw++, ww[Ww] + Math.random() - sw, ww[Ww + 1] + 1 - Kw, ww[Ww + 2] + Math.random() - ow, .6 + .8 * Math.random())
        }
        this.sparkles ??= this.api.createParticles(OK, {
          pos: [sw, Kw, ow]
        }), this.sparkles.emitPoints([sw, Kw, ow], this.points, vw)
      }
      dispose() {
        var ww;
        for (const dw of this.chips.values()) dw.stop();
        this.chips.clear(), null === (ww = this.sparkles) || void 0 === ww || ww.stop(), this.sparkles = null
      }
      setPoint(ww, dw, xw, sw, Kw) {
        const ow = 4 * ww;
        this.points[ow] = dw, this.points[ow + 1] = xw, this.points[ow + 2] = sw, this.points[ow + 3] = Kw
      }
    }
    const SK = "SpecialAction1",
      CK = "KeyY",
      HK = "KeyX";

    function bK(ww) {
      let {
        placement: dw
      } = ww;
      const xw = (0, Ww.j)(Lx, dw.getView()),
        {
          t: sw
        } = (0, Cw.I)(),
        {
          isTouchScreen: Kw
        } = (0, Ow.o)(["isTouchScreen"]),
        vw = (0, ow.useContext)(Pw),
        Hw = null !== xw,
        Dw = Hw && !xw.blocked && !xw.waiting;
      if ((0, Vw.b)((ww => Hw && !ww.repeat && !(0, Iw.isTypingInInput)() && !(0, mw.q)() && !Kw), (ww => {
          const xw = function(ww, dw, xw) {
            if (ww === HK) return dw.stop;
            if (ww === CK) return xw ? dw.build : DK;
            return Sw.v[SK].includes(ww) ? dw.rotate : null
          }(ww.code, dw, Dw);
          null !== xw && (ww.stopPropagation(), xw())
        })), !Hw) return null;
      let tw = Kw ? "plotsGame:placementHintTouch" : "plotsGame:placementHint";
      return xw.blocked ? tw = "plotsGame:placementOffPlot" : xw.toClear > 0 ? tw = "plotsGame:placementClear" : "placeSpot" !== vw.hint && "placeBuild" !== vw.hint || (tw = null), (0, hw.jsx)(Yw.h, {
        placement: "bottom",
        children: (0, hw.jsxs)("div", {
          ref: vw.placementCardRef,
          className: "PlotsPlacementCard",
          children: [(0, hw.jsx)("div", {
            className: "PlotsPlacementCardTitle SmallTextBold",
            children: sw(pw(xw.id).displayName.translationKey)
          }), null !== tw && (0, hw.jsx)("div", {
            className: bw()("PlotsPlacementCardHint SmallTextLight", {
              Nudge: xw.refusals > 0
            }),
            children: sw(tw)
          }, xw.refusals), (0, hw.jsxs)("div", {
            className: "PlotsPlacementCardButtons",
            children: [(0, hw.jsxs)(Ys.f, {
              onClick: dw.rotate,
              children: [(0, hw.jsx)(mK, {
                noaAction: SK
              }), sw("plotsGame:placementRotate")]
            }), (0, hw.jsxs)(Ys.P, {
              onClick: dw.stop,
              children: [(0, hw.jsx)(mK, {
                keyCode: HK
              }), sw("general:cancel")]
            }), (0, hw.jsx)("span", {
              ref: vw.buildRef,
              className: bw()("PlotsPlacementBuild", {
                Pulse: "placeBuild" === vw.hint && Dw && Kw
              }),
              children: (0, hw.jsxs)(Ys.m, {
                disabled: !Dw,
                onClick: dw.build,
                children: [(0, hw.jsx)(mK, {
                  keyCode: CK
                }), sw("plotsGame:placementBuild")]
              })
            })]
          })]
        })
      })
    }

    function mK(ww) {
      return (0, hw.jsx)(nw.e, {
        className: "PlotsPlacementKey",
        ...ww
      })
    }

    function DK() {}
    var YK = xw(3765),
      tK = xw(7265),
      cK = xw(2877),
      MK = xw(1631);
    const nK = {
      own: "crown",
      shared: "user-group",
      other: "house"
    };

    function VK(ww) {
      let {
        hud: dw
      } = ww;
      const xw = (0, Ww.j)(md, dw.getPlot()),
        [sw, Kw] = (0, ow.useState)(null),
        vw = (0, tK.W)(sw);
      if ("none" === xw[0]) return null;
      const [, Ow, Sw, Cw, Hw, mw] = xw;
      return (0, hw.jsx)("div", {
        className: bw()("PlotsPlotBannerContainer", {
          Below: vw
        }),
        children: (0, hw.jsx)(IK, {
          plotX: Ow,
          plotZ: Sw,
          ownerName: Cw,
          ownerId: Hw,
          relation: mw,
          plaqueRef: Kw
        }, `${Ow},${Sw}`)
      })
    }

    function IK(ww) {
      var dw, xw;
      let {
        plotX: sw,
        plotZ: Kw,
        ownerName: ow,
        ownerId: vw,
        relation: Ow,
        plaqueRef: Ww
      } = ww;
      const {
        t: Sw
      } = (0, Cw.I)(), Hw = (0, cK.k)("hiddenPlayerNames"), mw = (0, cK.k)("players"), Dw = null === vw ? null : null !== (dw = null === (xw = mw.byId[vw]) || void 0 === xw ? void 0 : xw.cosmetics) && void 0 !== dw ? dw : null, Yw = Sw("plotsGame:plotBannerCoords", {
        x: sw,
        z: Kw
      }), Mw = "own" === Ow || null !== ow;
      return (0, hw.jsxs)("div", {
        ref: Ww,
        className: bw()("PlotsPlotBanner", {
          Own: "own" === Ow,
          Shared: "shared" === Ow
        }),
        role: "status",
        children: [(0, hw.jsxs)("span", {
          className: bw()("PlotsPlotBannerSeal", {
            Face: null !== Dw
          }),
          children: [null !== Dw && (0, hw.jsx)(YK.e, {
            cosmetics: Dw
          }), null === Dw && (0, hw.jsx)(tw.b, {
            name: nK[Ow]
          })]
        }), (0, hw.jsxs)("div", {
          className: "PlotsPlotBannerText",
          children: [(0, hw.jsxs)("div", {
            className: "PlotsPlotBannerTitle SmallTextBold",
            children: ["own" === Ow && Sw("plotsGame:plotBannerYours"), "own" !== Ow && null !== ow && Sw("plotsGame:plotBannerOwner", {
              name: (0, MK.g)(ow, Hw)
            }), !Mw && Yw]
          }), Mw && (0, hw.jsxs)("div", {
            className: "PlotsPlotBannerCoords SmallTextLight",
            children: [Yw, "shared" === Ow && (0, hw.jsx)("span", {
              className: "PlotsPlotBannerBadge",
              children: Sw("plotsGame:plotBannerShared")
            })]
          })]
        })]
      })
    }
    const NK = function(ww, dw, xw, sw) {
      let {
        localPlayerId: Kw
      } = sw;
      const Ow = new td;
      let Ww = null,
        Sw = null,
        Cw = null,
        Hw = null,
        bw = null,
        mw = null;
      const Dw = [];
      return {
        onCreate: ww => {
          Ww = new WK(ww, Kw);
          const dw = new bd;
          Sw = new dK(ww, Kw, Ww, dw), Cw = new ws(ww, Kw), Hw = new jw(ww, Cw), bw = new Ds(ww, Kw, Sw.nextCell), mw = new sK(ww), Dw.push((0, vw.O)((0, ow.createElement)(Hs, {
            hud: Ow,
            guide: bw,
            tracker: dw,
            placement: Cw
          }, (0, ow.createElement)(VK, {
            hud: Ow
          }), (0, ow.createElement)(uw, {
            journal: Hw
          }), (0, ow.createElement)(vs, {
            placement: Cw
          }), (0, ow.createElement)(bK, {
            placement: Cw
          })), {
            content: (0, ow.createElement)(ks, {
              journal: Hw,
              hud: Ow,
              guide: bw
            })
          }))
        },
        rb: () => {
          mw.rb(), Sw.rb(), Cw.rb(), Hw.rb()
        },
        onPlayerAttemptAltAction: (ww, dw, xw, sw, Kw, ow) => {
          if (null !== ow) return void Sw.holdPressOnEntity();
          const vw = void 0 === dw ? null : [dw, xw, sw];
          return Sw.attemptAltAction(vw)
        },
        onPlayerClickUp: () => {
          Sw.endPress()
        },
        onAfterRender: (ww, dw) => {
          Cw.afterRender(dw), Sw.afterRender(dw), bw.afterRender(dw)
        },
        onClose: () => {
          for (const ww of Dw) ww();
          Ww.dispose(), Sw.dispose(), Cw.dispose(), Ww = null, Sw = null, Cw = null, Hw = null, bw = null, mw = null
        },
        onReceivedMessageFromServer: (ww, dw) => {
          if ("plotsPlot" === ww) Ow.receivePlot(dw);
          else if ("plotsBlueprint" === ww) {
            const ww = dw;
            Sw.qb(ww), Cw.qb(ww)
          } else "plotsJournal" === ww ? Hw.qb(dw) : "plotsJournalOpen" === ww ? Hw.openFromServer(dw) : "plotsPreviewEnd" === ww ? Cw.endFromServer() : "plotsGuide" === ww ? Ow.receiveGuide(dw) : "plotsGuideDone" === ww && Ow.receiveGuideDone()
        }
      }
    }
  },
  65590: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => sw,
      h: () => Ow,
      l: () => Kw
    });
    const sw = 1 / .6;

    function Kw(ww, dw, xw) {
      return {
        at: ww,
        colours: [dw, xw],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const ow = {
      kind: "smokePuff"
    };

    function vw(ww) {
      const [
        [dw, xw, sw],
        [Kw, ow, vw]
      ] = ww.colours, [Ow, Ww] = "number" === typeof ww.alpha ? [ww.alpha, ww.alpha] : ww.alpha, Sw = {
        minColor: [dw, xw, sw, Ow],
        maxColor: [Kw, ow, vw, Ww]
      }, Cw = [{
        timeFraction: 0,
        ...Sw
      }];
      return ww.hold && Cw.push({
        timeFraction: ww.hold,
        ...Sw
      }), Cw.push({
        timeFraction: 1,
        minColor: [dw, xw, sw, 0],
        maxColor: [Kw, ow, vw, 0]
      }), Cw
    }
    class Ow {
      constructor(ww, dw, xw) {
        this.style = ww, this.capacity = dw, this.half = xw, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(ww, dw, xw) {
        var sw;
        let Kw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (xw === this.lastFrame) return !1;
        if (this.lastFrame = xw, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const ow = null !== (sw = this.particles) && void 0 !== sw ? sw : this.make(ww, dw, xw);
        return ow && (ow.moveTo(dw, this.half), ow.emit(Kw)), !0
      }
      make(ww, dw, xw) {
        if (xw - this.failedFrame < this.retryFrames && xw >= this.failedFrame) return null;
        const Kw = ww.createParticles(function(ww, dw) {
          var xw, Kw;
          return {
            texture: null !== (xw = ww.texture) && void 0 !== xw ? xw : ww.soft ? ow : "square_particle",
            capacity: dw,
            minLifeTime: ww.life[0] / sw,
            maxLifeTime: ww.life[1] / sw,
            minEmitPower: ww.power[0] * sw,
            maxEmitPower: ww.power[1] * sw,
            minSize: ww.size[0],
            maxSize: ww.size[1],
            emitRate: 0,
            gravity: [0, ww.lift * sw * sw, 0],
            dir1: [-ww.spread, 1, -ww.spread],
            dir2: [ww.spread, 1, ww.spread],
            colorGradients: ww.ramp ? (Kw = ww.ramp, Kw.map((ww => {
              let {
                at: dw,
                colours: [
                  [xw, sw, Kw],
                  [ow, vw, Ow]
                ],
                alpha: Ww
              } = ww;
              return {
                timeFraction: dw,
                minColor: [xw, sw, Kw, Ww],
                maxColor: [ow, vw, Ow, Ww]
              }
            }))) : vw(ww),
            blendMode: ww.blendMode,
            shrinkFrom: ww.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: dw,
          half: this.half
        });
        return Kw.isLive() ? (this.retryFrames = 0, this.particles = Kw, Kw) : (Kw.dispose(), this.failedFrame = xw, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var ww;
        null === (ww = this.particles) || void 0 === ww || ww.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  43338: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => vw,
      f: () => Ow,
      i: () => Ww
    });
    const sw = new Map,
      Kw = [];

    function ow() {
      for (const ww of Kw) ww()
    }

    function vw(ww) {
      var dw;
      return sw.set(ww, (null !== (dw = sw.get(ww)) && void 0 !== dw ? dw : 0) + 1), ow(), () => {
        const dw = sw.get(ww) - 1;
        0 === dw ? sw.delete(ww) : sw.set(ww, dw), ow()
      }
    }

    function Ow() {
      return [...sw.keys()]
    }

    function Ww(ww) {
      Kw.push(ww)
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
  66158: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => vw,
      g: () => Hw
    });
    var sw = xw(10389),
      Kw = xw(10419),
      ow = xw(10431);
    const vw = [0, 0, 0, 1, 1, 1],
      Ow = (0, Kw.d)([
        [2, 0, 2, 6, 6, 6]
      ]),
      Ww = (0, Kw.d)([
        [3, 0, 3, 5, 5, 5]
      ]),
      Sw = (0, Kw.d)([
        [3, 3, 3, 5, 8, 5]
      ]),
      Cw = [0, 1, 2, 3].map((ww => (0, Kw.d)((0, Kw.p)([
        [3, 2, 0, 5, 7, 3]
      ], ww))));

    function Hw(ww) {
      const {
        kR: dw,
        model: xw,
        blockModel: Kw,
        meta: Hw
      } = sw.m[ww];
      return void 0 !== dw ? dw : "CentreCross" === xw ? Ow : null !== Kw && void 0 !== Kw && Kw.startsWith("torch") ? Hw.halfblockPlacement === ow.e.side ? Cw[Hw.rot - 1] : Hw.halfblockPlacement === ow.e.top ? Sw : Ww : vw
    }
  },
  65603: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Ww,
      h: () => Ow
    });
    var sw = xw(10389),
      Kw = xw(10435),
      ow = xw(10442);
    const vw = Kw.n.map((ww => {
      let {
        dx: dw,
        dz: xw
      } = ww;
      return [dw, 0, xw]
    }));

    function Ow(ww) {
      const dw = sw.m[ww];
      return !!dw && ww !== sw.e && !dw.model && !dw.eb && !1 !== dw.solid && !dw.kR
    }
    class Ww {
      constructor(ww) {
        this.model = ww, this.reshapeOffsets = [...vw, [0, -1, 0]]
      }
      handles(ww) {
        const dw = sw.m[ww];
        return (null === dw || void 0 === dw ? void 0 : dw.model) === this.model && void 0 !== dw.attachedTop
      }
      affects(ww) {
        return this.handles(ww) || Ow(ww) || (0, ow.o)(sw.m[ww])
      }
      shape(ww, dw, xw, vw, Ww) {
        let Sw = this.handles(ww(dw, xw + 1, vw)) ? Kw.i : 0;
        return Kw.n.forEach(((Ww, Cw) => {
          let {
            dx: Hw,
            dz: bw
          } = Ww;
          const mw = ww(dw + Hw, xw, vw + bw);
          (this.handles(mw) || Ow(mw) || function(ww, dw) {
            const xw = sw.m[ww];
            return (0, ow.o)(xw) && (0, ow.l)(xw.meta.rot) === (0 !== Kw.n[dw].dx)
          }(mw, Cw)) && (Sw |= 1 << Cw)
        })), (0, sw.o)((0, Kw.l)(sw.m[Ww].meta.rootName, Sw))
      }
    }
  },
  43079: (ww, dw, xw) => {
    function sw(ww, dw) {
      return null === ww || null === dw ? ww === dw : ww[0] === dw[0] && ww[1] === dw[1] && ww[2] === dw[2]
    }

    function Kw(ww) {
      return [ww[0] + .5, ww[1] + .5, ww[2] + .5]
    }
    xw.d(dw, {
      e: () => Kw,
      h: () => sw
    })
  },
  43141: (ww, dw, xw) => {
    function sw(ww) {
      return ww.includes("Leaf Bed")
    }

    function Kw(ww) {
      return / Bed(?: Head)?(?:\||$)/.test(ww) && !sw(ww)
    }

    function ow(ww) {
      return ww.includes(" Strongbed")
    }

    function vw(ww) {
      return sw(ww) || Kw(ww) || ow(ww)
    }
    xw.d(dw, {
      c: () => vw,
      d: () => sw,
      h: () => ow,
      i: () => Kw
    })
  },
  43135: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Ow
    });
    var sw = xw(43141),
      Kw = xw(10389);
    let ow = null;

    function vw() {
      if (null !== ow) return ow;
      const ww = [],
        dw = [],
        xw = [],
        vw = [];
      for (const ow of Object.keys(Kw.q))(0, sw.d)(ow) ? ww.push(ow) : (0, sw.i)(ow) && dw.push(ow), (0, sw.h)(ow) && xw.push(ow), (ow.includes(" Bed Head") || ow.includes(" Strongbed Head")) && vw.push(ow);
      return ow = {
        leafBeds: ww,
        woolBeds: dw,
        strongBeds: xw,
        beds: [...ww, ...dw, ...xw],
        bedHeads: vw
      }, ow
    }
    const Ow = {
      get leafBeds() {
        return vw().leafBeds
      },
      get woolBeds() {
        return vw().woolBeds
      },
      get strongBeds() {
        return vw().strongBeds
      },
      get beds() {
        return vw().beds
      },
      get bedHeads() {
        return vw().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  65592: (ww, dw, xw) => {
    xw.d(dw, {
      B: () => Vw,
      C: () => Iw,
      c: () => mw,
      g: () => Hw,
      h: () => bw,
      k: () => Dw,
      n: () => tw,
      r: () => Yw,
      u: () => Mw,
      w: () => nw,
      y: () => Cw
    });
    var sw = xw(10389),
      Kw = xw(10479),
      ow = xw(10482),
      vw = xw(10488);
    let Ow;

    function Ww(ww, dw, xw) {
      return 64 * (ww - 1 + Number(ww === ow.n && void 0 !== xw && (0, ow.W)(dw, xw))) + dw
    }

    function Sw() {
      if (Ow) return Ow;
      let ww = 0;
      for (const Kw of Object.keys(sw.m)) ww = Math.max(ww, sw.m[Kw].id);
      const dw = {
          rootOf: new Uint16Array(ww + 1),
          maskOf: new Int8Array(ww + 1).fill(-1),
          variants: new Map,
          joinableOf: new Uint8Array(ww + 1),
          fixedOf: new Uint8Array(ww + 1),
          paneAxisOf: new Uint8Array(ww + 1),
          paneRootOf: new Uint16Array(ww + 1),
          paneArmsOf: new Uint8Array(ww + 1),
          paneSheetOf: new Uint8Array(ww + 1),
          paneVariants: new Map,
          lookOf: new Uint16Array(ww + 1)
        },
        xw = (ww, xw, Kw, vw, Ow, Sw, Cw) => {
          const Hw = (0, sw.o)(Ow);
          dw.paneAxisOf[Hw] = Kw, dw.paneRootOf[Hw] = ww, Kw === ow.n && (dw.paneArmsOf[Hw] = vw & ow.e), dw.paneSheetOf[Hw] = null !== Cw && void 0 !== Cw ? Cw : 0, dw.lookOf[Hw] = xw, Sw && (dw.rootOf[Hw] = ww, dw.maskOf[Hw] = vw, dw.joinableOf[Hw] = Kw === ow.n ? 0 : (0, ow.E)(Kw));
          let bw = dw.paneVariants.get(ww);
          bw || (bw = [], dw.paneVariants.set(ww, bw)), bw[Ww(Kw, vw, Cw)] = Hw
        },
        Sw = (ww, dw, sw, Kw, vw) => {
          const Ow = (0, ow.H)(sw);
          for (const Ww of (0, ow.X)(sw) ? [Ow, (0, ow.db)(Ow)] : [(0, ow.C)(sw)]) xw(ww, dw, ow.n, sw, (0, ow.T)(Kw, ow.n, sw, Ww), vw, Ww)
        };
      for (const vw of Object.keys(sw.m)) {
        const ww = sw.m[vw];
        if (Number.isNaN(Number(vw)) && "" === ww.meta.metaStr)
          if ((0, Kw.y)(vw, sw.m)) {
            const Ow = [];
            for (let xw = 0; xw <= Kw.c; xw++) {
              const ow = (0, sw.o)((0, Kw.v)(vw, xw));
              Ow.push(ow), dw.rootOf[ow] = ww.id, dw.maskOf[ow] = xw, dw.joinableOf[ow] = Kw.c, ow !== ww.id && 0 !== xw && (dw.lookOf[ow] = ww.id)
            }
            dw.variants.set(ww.id, Ow);
            const Ww = (0, sw.o)((0, ow.L)(vw), !0);
            if (null !== Ww) {
              for (const dw of [ow.j, ow.g])
                for (const sw of (0, ow.J)(dw)) xw(Ww, ww.id, dw, sw, (0, ow.T)((0, ow.L)(vw), dw, sw), !0, dw);
              for (const dw of ow.l)
                for (const xw of ow.q) Sw(Ww, ww.id, dw | xw, (0, ow.L)(vw), !0)
            }
          } else if ((0, ow.$)(vw)) {
          const dw = (0, ow.L)(vw),
            Kw = (0, sw.o)(dw, !0);
          if (null !== Kw) {
            for (const sw of [ow.j, ow.g]) xw(Kw, ww.id, sw, 0, (0, ow.hb)(dw, sw), !1, sw);
            for (const xw of ow.l) Sw(Kw, ww.id, xw, dw, !1)
          }
        }
      }
      for (const ow of Object.keys(sw.m)) {
        var Cw;
        const ww = sw.m[ow];
        if (!Number.isNaN(Number(ow)) || !0 !== ww.connectedTexture || !((0, vw.v)(ow) in sw.m)) continue;
        const xw = (0, vw.r)(null !== (Cw = ww.texturePerSide) && void 0 !== Cw ? Cw : []),
          Ow = [];
        for (let Ww = 0; Ww < 16; Ww++) {
          const Sw = (0, vw.s)(xw, Ww),
            Cw = (0, sw.o)((0, vw.w)(ow, Sw, xw));
          Ow[Sw] = Cw, dw.rootOf[Cw] = ww.id, dw.maskOf[Cw] = Sw, dw.joinableOf[Cw] = Kw.c & ~xw, dw.fixedOf[Cw] = xw
        }
        dw.variants.set(ww.id, Ow)
      }
      return Ow = dw, dw
    }

    function Cw(ww) {
      return Sw().rootOf[ww] || void 0
    }

    function Hw(ww) {
      var dw;
      return null !== (dw = Sw().maskOf[ww]) && void 0 !== dw ? dw : -1
    }

    function bw(ww) {
      var dw;
      return null !== (dw = Sw().joinableOf[ww]) && void 0 !== dw ? dw : 0
    }

    function mw(ww) {
      var dw;
      return null !== (dw = Sw().fixedOf[ww]) && void 0 !== dw ? dw : 0
    }

    function Dw(ww) {
      var dw;
      return null !== (dw = Sw().paneAxisOf[ww]) && void 0 !== dw ? dw : 0
    }

    function Yw(ww) {
      return Sw().paneRootOf[ww] || void 0
    }

    function tw(ww) {
      var dw;
      return null !== (dw = Sw().paneArmsOf[ww]) && void 0 !== dw ? dw : 0
    }

    function Mw(ww) {
      return Sw().paneSheetOf[ww] || void 0
    }

    function nw(ww, dw, xw, sw) {
      var Kw;
      if (dw === ow.n && (0, ow.X)(xw) && void 0 === sw) throw new Error(`The L of ${ww} with joins ${xw} needs its sheet`);
      const vw = 0 === (xw & ~(dw === ow.n ? 63 : (0, ow.E)(dw))) ? null === (Kw = Sw().paneVariants.get(ww)) || void 0 === Kw ? void 0 : Kw[Ww(dw, xw, sw)] : void 0;
      if (void 0 === vw) throw new Error(`No glass pane variant of ${ww} across ${dw} with joins ${xw}`);
      return vw
    }

    function Vw(ww, dw) {
      const xw = Cw(ww),
        sw = Dw(ww);
      if (void 0 === xw) throw new Error(`${ww} is no connected glass`);
      return 0 === sw ? function(ww, dw) {
        var xw;
        const sw = null === (xw = Sw().variants.get(ww)) || void 0 === xw ? void 0 : xw[dw];
        if (void 0 === sw) throw new Error(`No connected glass variant of ${ww} with joins ${dw}`);
        return sw
      }(xw, dw) : nw(xw, sw, dw, Mw(ww))
    }

    function Iw(ww, dw) {
      const xw = Cw(ww),
        sw = Dw(ww);
      return void 0 !== xw && sw !== ow.n && Cw(dw) === xw && Dw(dw) === sw
    }
  },
  66098: ww => {
    ww.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);