export const id = 28;
export const ids = [28];
export const modules = {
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
  66060: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Lm,
      e: () => dm,
      f: () => Bm,
      g: () => xm,
      k: () => Dm
    });
    const dm = 1.001,
      xm = .501,
      Am = .025,
      Dm = .75;
    const Bm = .08,
      Pm = 4;

    function Lm() {
      const mm = xm,
        Hm = Am,
        Um = mm - Hm / 2,
        dm = (2 * mm - 2 * Hm) / (2 * Pm - 1),
        Dm = [];
      for (const xm of [-Um, Um])
        for (const Am of [-Um, Um])
          for (let Um = 0; Um < Pm; Um++) {
            const Bm = -mm + Hm + dm * (2 * Um + .5);
            Dm.push([dm, Hm, Hm, Bm, xm, Am]), Dm.push([Hm, dm, Hm, xm, Bm, Am]), Dm.push([Hm, Hm, dm, xm, Am, Bm])
          }
      for (const xm of [-Um, Um])
        for (const mm of [-Um, Um])
          for (const dm of [-Um, Um]) Dm.push([Hm, Hm, Hm, xm, mm, dm]);
      return Dm
    }
  },
  66553: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Bm,
      h: () => Pm,
      l: () => Dm,
      o: () => Lm,
      p: () => Fm
    });
    var dm = Um(66559),
      xm = Um(66069);
    const Am = .35,
      Dm = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      Bm = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      Pm = [.95, .2, .15];
    class Lm {
      constructor() {
        this.groups = []
      }
      add(mm, Hm, Um, xm, Am) {
        let Dm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : dm.d;
        for (const dm of this.groups)
          if (bm(dm, xm, Am)) return dm.cells.push(mm, Hm, Um), void dm.boxes.push(Dm);
        this.groups.push({
          rgb: xm,
          look: Am,
          cells: [mm, Hm, Um],
          boxes: [Dm]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class Fm {
      constructor(mm) {
        this.api = mm, this.shown = []
      }
      show(mm) {
        const Hm = [];
        for (const Um of mm) {
          const mm = this.shown.findIndex((mm => {
            let {
              group: Hm
            } = mm;
            return bm(Hm, Um.rgb, Um.look) && am(Hm, Um)
          })); - 1 === mm ? Hm.push(this.build(Um)) : (Hm.push(this.shown[mm]), this.shown.splice(mm, 1))
        }
        this.dispose(), this.shown = Hm
      }
      dispose() {
        for (const {
            meshes: mm
          }
          of this.shown)
          for (const Hm of mm) this.api.disposeGameMesh(Hm);
        this.shown = []
      }
      build(mm) {
        const {
          rgb: Hm,
          look: Um,
          boxes: dm
        } = mm, Dm = [Hm[0] + (1 - Hm[0]) * Am, Hm[1] + (1 - Hm[1]) * Am, Hm[2] + (1 - Hm[2]) * Am], Bm = [this.buildMesh(mm.cells, Hm, Um.alpha, ((mm, Hm, xm, Am) => {
          hm(mm, Hm, xm, dm[Am], Um.size, !1)
        })), this.buildMesh(mm.cells, Dm, Um.alpha, ((mm, Hm, xm, Am) => {
          hm(mm, Hm, xm, dm[Am], Um.size, !0)
        }))];
        return Um.crossed && Bm.push(this.buildMesh(mm.cells, Hm, .9, ((mm, Hm, dm) => {
          (0, xm.j)(mm, Hm, dm, Um.size + .01, .12)
        }))), {
          group: mm,
          meshes: Bm
        }
      }
      buildMesh(mm, Hm, Um, dm) {
        const xm = [mm[0], mm[1], mm[2]],
          Am = [],
          Dm = [];
        for (let Bm = 0; Bm < mm.length; Bm += 3) dm(Am, Dm, [mm[Bm] - xm[0] + .5, mm[Bm + 1] - xm[1] + .5, mm[Bm + 2] - xm[2] + .5], Bm / 3);
        return this.api.createGameMesh({
          positions: Am,
          indices: Dm
        }, {
          rgb: [Hm[0], Hm[1], Hm[2]],
          alpha: Um
        }, xm)
      }
    }

    function hm(mm, Hm, Um, dm, Am, Dm) {
      for (let Bm = 0; Bm < dm.length; Bm += 6) {
        const Pm = [0, 0, 0],
          Lm = [0, 0, 0];
        for (let mm = 0; mm < 3; mm++) Pm[mm] = Um[mm] + ((dm[Bm + mm] + dm[Bm + mm + 3]) / 2 - .5) * Am, Lm[mm] = (dm[Bm + mm + 3] - dm[Bm + mm]) * Am;
        (0, xm.h)(mm, Hm, Pm, Lm, Dm)
      }
    }

    function bm(mm, Hm, Um) {
      return mm.rgb[0] === Hm[0] && mm.rgb[1] === Hm[1] && mm.rgb[2] === Hm[2] && mm.look === Um
    }

    function am(mm, Hm) {
      if (mm.cells.length !== Hm.cells.length) return !1;
      for (let Um = 0; Um < mm.cells.length; Um++)
        if (mm.cells[Um] !== Hm.cells[Um]) return !1;
      return mm.boxes.every(((mm, Um) => mm === Hm.boxes[Um]))
    }
  },
  66567: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      default: () => sx
    });
    const dm = [0, 90, 180, 270],
      xm = "plotsBlueprintRequest";
    var Am = Um(50),
      Dm = Um(5e3),
      Bm = Um(14),
      Pm = Um(1934),
      Lm = Um(2672),
      Fm = Um(1471),
      hm = Um(1319),
      bm = Um.n(hm),
      am = Um(2179),
      km = Um(43625),
      Rm = Um(43162),
      lm = Um(1844),
      Im = Um(2888),
      Nm = Um(2663),
      sm = Um(6720),
      pm = Um(2438);

    function Mm() {}
    const Km = (0, Am.createContext)({
      hint: null,
      journalRef: Mm,
      placementCardRef: Mm,
      buildRef: Mm
    });
    var Qm = Um(17);
    const qm = [
        ["farm_hut", "farm_house", "farm_barn"],
        ["rusticHome_tent", "rusticHome_cabin", "rusticHome_house"],
        ["market_stand", "market_stall", "market_shop"],
        ["castle_wall", "castle_gate", "castle_tower"]
      ],
      cm = {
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
      Xm = ["small", "medium", "large"].flatMap((mm => qm.flat().filter((Hm => cm[Hm].tier === mm))));

    function tm(mm) {
      return cm[mm]
    }
    const jm = new Map(qm.flatMap((mm => mm.slice(1).map(((Hm, Um) => [Hm, mm[Um]])))));

    function Zm(mm) {
      var Hm;
      return null !== (Hm = jm.get(mm)) && void 0 !== Hm ? Hm : null
    }
    const Cm = {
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

    function nm(mm, Hm) {
      const Um = new Set(mm),
        dm = function(mm) {
          const Hm = new Set(mm);
          return new Set(Xm.filter((mm => {
            const Um = Zm(mm);
            return null === Um || Hm.has(Um)
          })))
        }(Um);
      return Xm.map((mm => {
        const xm = mm === Hm;
        if (Um.has(mm)) return {
          id: mm,
          active: xm,
          note: null,
          state: "completed",
          unlockedBy: null
        };
        const Am = Cm[mm],
          Dm = void 0 === Am || Am.firstBuild && Um.size > 0 ? null : Am.key;
        return dm.has(mm) ? {
          id: mm,
          active: xm,
          note: Dm,
          state: "open",
          unlockedBy: null
        } : {
          id: mm,
          active: xm,
          note: Dm,
          state: "locked",
          unlockedBy: Zm(mm)
        }
      }))
    }
    const om = "plotsJournalChanged";
    class zm {
      constructor(mm, Hm) {
        this.api = mm, this.placement = Hm, this.pages = null, this.openRequested = null, this.openedOffered = !1, this.reported = new Set, this.onOpened = () => {
          this.placement.stop(), this.report(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
        }, this.build = mm => {
          this.placement.start(mm), (0, Dm.n)()
        }, this.putAway = () => {
          this.api.sendMessageToServer(xm, {
            plotsBlueprintAction: "plotsCancel"
          })
        }
      }
      getPages() {
        return this.pages
      }
      ab(mm) {
        let [, Hm, Um] = mm;
        this.pages = nm(Hm, Um), Qm.l.Oh(om, this.pages, !0)
      }
      openFromServer(mm) {
        let [, Hm] = mm;
        this.openRequested = Hm, this.Rb()
      }
      Rb() {
        const mm = this.openRequested;
        null === mm || Bm.d.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, am.o)() || (0, pm.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = mm, (0, Dm.F)()))
      }
      report(mm) {
        this.reported.has(mm) || (this.reported.add(mm), this.api.sendMessageToServer(xm, {
          plotsBlueprintAction: "plotsReport",
          plotsReportStep: mm
        }))
      }
    }
    var Jm = Um(1361);
    const um = "KeyJ";

    function Tm(mm) {
      let {
        journal: Hm
      } = mm;
      const Um = (0, Pm.h)(om, Hm.getPages()),
        {
          isTouchScreen: dm
        } = (0, Bm.l)(["isTouchScreen"]),
        {
          t: xm
        } = (0, Fm.I)(),
        Lm = (0, Am.useContext)(Km),
        hm = null !== Um;
      return (0, Am.useEffect)((() => hm ? (0, km.d)(um) : void 0), [hm]), (0, sm.c)((mm => hm && mm.code === um && !mm.repeat && !(0, pm.isTypingInInput)()), (mm => {
        (0, am.V)(mm, !0, Dm.F)
      })), null === Um ? null : (0, Jm.jsx)(Rm.c, {
        placement: "topRight",
        children: (0, Jm.jsx)("div", {
          className: "PlotsJournalButtonContainer",
          children: (0, Jm.jsxs)("button", {
            ref: Lm.journalRef,
            type: "button",
            className: bm()("PlotsJournalButton SmallTextBold", {
              Touch: dm
            }),
            onClick: Dm.F,
            children: [(0, Jm.jsx)("span", {
              className: "PlotsJournalButtonIcon",
              children: (0, Jm.jsx)(Im.c, {
                itemName: "Book",
                amount: 0
              })
            }), xm("plotsGame:journalButton"), !dm && (0, Jm.jsx)(Nm.e, {
              className: "PlotsJournalButtonKey",
              keyCode: um
            }), "openJournal" === Lm.hint && (0, Jm.jsx)(lm.d, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon HandLeftAnim PlotsJournalButtonHand"
            })]
          })
        })
      })
    }
    var em = Um(10466);
    const Sm = [0, 90, 180, 270],
      rm = /^(meta\|rot\d)\|([lrud]+)$/,
      gm = "nesw",
      ym = /^meta\|([nesw]*)\|?(Stacked)?$/,
      Em = ["nx", "px", "ny", "py", "nz", "pz"],
      Vm = [
        [-1, 0, 0],
        [1, 0, 0],
        [0, -1, 0],
        [0, 1, 0],
        [0, 0, -1],
        [0, 0, 1]
      ],
      Wm = /^meta\|conn\|([a-z_]+)$/;

    function Om(mm, Hm, Um) {
      const dm = new Set(mm.split("_").map((mm => {
        const [dm, xm, Am] = Vm[Em.indexOf(mm)];
        let [Dm, Bm] = [dm, Am];
        Um && ([Dm, Bm] = [Bm, Dm]);
        for (let Um = 0; Um < Hm; Um++)[Dm, Bm] = [-Bm, Dm];
        return Vm.findIndex((mm => mm[0] === Dm && mm[1] === xm && mm[2] === Bm))
      })));
      return Em.filter(((mm, Hm) => dm.has(Hm))).join("_")
    }
    const fm = /^(meta\|rot\d(?:\|Up|\|Down)?)\|conn\|([a-z_]+)$/,
      Gm = /(?:^| )Glass Pane$/,
      wm = /^Patterned .+ Glass Pane$/,
      Ym = /^meta\|([xz])(?:\|([a-z_]+))?$/,
      im = /^meta\|arms\|([a-z_]+)(?:\|([xz]))?$/,
      mH = {
        x: "ny_py_nz_pz",
        z: "nx_px_ny_py"
      };

    function HH(mm) {
      const Hm = mm.split("_").filter((mm => !mm.endsWith("y")));
      return 2 !== Hm.length ? void 0 : Hm[0][0] === Hm[1][0] ? "z" : "x"
    }
    const UH = function(mm) {
      const Hm = new WeakMap;
      return (Um, dm) => {
        let xm = Hm.get(Um);
        return void 0 === xm && (xm = mm(Um, dm), Hm.set(Um, xm)), xm
      }
    }((mm => new dH(mm)));
    class dH {
      constructor(mm) {
        this.blockMetadata = mm, this.blockIdMappings = new Map, this.maxBlockId = void 0;
        const Hm = new Set(Object.keys(mm).map((Hm => mm[Hm].id)));
        Hm.add(0), this.maxBlockId = Math.max(...Hm)
      }
      static
      for (mm) {
        return UH(mm)
      }
      getBlockIdMapping(mm, Hm) {
        const Um = this.getBlockIdMappingKey(mm, Hm);
        let dm = this.blockIdMappings.get(Um);
        return void 0 === dm && Sm.includes(mm) && (dm = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, mm, Hm), this.blockIdMappings.set(Um, dm)), dm
      }
      turnBlockId(mm, Hm, Um) {
        return this.mapBlockId(this.blockMetadata[mm], Hm, this.getRotationMapping(Hm, Um), Um)
      }
      getBlockIdMappingKey(mm, Hm) {
        return `r${mm}|m${Number(Hm)}`
      }
      createBlockIdMapping(mm, Hm, Um, dm) {
        const xm = new Uint16Array(Hm + 1),
          Am = this.getRotationMapping(Um, dm);
        for (const Dm in mm) {
          const Hm = mm[Dm];
          xm[Hm.id] = this.mapBlockId(Hm, Um, Am, dm)
        }
        return xm
      }
      getRotationMapping(mm, Hm) {
        const Um = Math.round(mm / 90),
          dm = new Uint8Array(4);
        for (let xm = 0; xm < 4; xm++) dm[xm] = (4 + xm - Um) % 4;
        if (Hm) {
          let mm = dm[0];
          dm[0] = dm[1], dm[1] = mm, mm = dm[2], dm[2] = dm[3], dm[3] = mm
        }
        return dm
      }
      mapBlockId(mm, Hm, Um, dm) {
        var xm, Am, Dm, Bm;
        const {
          blockMetadata: Pm
        } = this, Lm = Math.round(Hm / 90), {
          id: Fm,
          meta: hm
        } = mm, {
          rot: bm,
          rootName: am,
          metaStr: km
        } = hm;
        let Rm;
        const [, lm, Im] = null !== (xm = ym.exec(km)) && void 0 !== xm ? xm : [], Nm = !0 === (null === (Am = Pm[am]) || void 0 === Am ? void 0 : Am.connectedTexture) ? null === (Dm = Wm.exec(km)) || void 0 === Dm ? void 0 : Dm[1] : void 0, sm = !0 === (null === (Bm = Pm[am]) || void 0 === Bm ? void 0 : Bm.connectedTexture) ? fm.exec(km) : null;
        if (null !== sm) {
          var pm, Mm, Km;
          const [, mm, xm] = sm, Am = `${am}|${mm}`, Dm = Pm[am], Bm = null !== (pm = Pm[Am]) && void 0 !== pm ? pm : Dm.rootMetaDesc === Am ? Dm : void 0, hm = void 0 === Bm ? void 0 : Pm[this.mapBlockId(Bm, Hm, Um, dm)], bm = null === hm || void 0 === hm ? void 0 : hm.name;
          Rm = null !== (Mm = null === (Km = Pm[`${void 0===bm||bm.includes("|meta|")?bm:`${bm}|meta|rot1`}|conn|${Om(xm,Lm,dm)}`]) || void 0 === Km ? void 0 : Km.id) && void 0 !== Mm ? Mm : Fm
        } else if (Gm.test(am)) {
          var Qm, qm;
          Rm = null !== (Qm = null === (qm = Pm[function(mm, Hm, Um, dm) {
            var xm, Am;
            const Dm = mm => (Number(dm) + Um) % 2 === 0 ? mm : "x" === mm ? "z" : "x",
              [, Bm, Pm] = null !== (xm = im.exec(Hm)) && void 0 !== xm ? xm : [];
            if (void 0 !== Bm) {
              const Hm = Om(Bm, Um, dm),
                xm = null !== Pm && void 0 !== Pm ? Pm : HH(Bm),
                Am = xm && Dm(xm);
              return `${mm}|meta|arms|${Hm}${Am===HH(Hm)?"":`|${Am}`}`
            }
            const [, Lm = "z", Fm] = null !== (Am = Ym.exec(Hm)) && void 0 !== Am ? Am : [], hm = Dm(Lm);
            if (wm.test(mm)) return "z" === hm ? mm : `${mm}|meta|x`;
            const bm = null !== Fm && void 0 !== Fm ? Fm : mH[Lm],
              am = "none" === bm ? "" : Om(bm, Um, dm);
            return "z" === hm && am === mH.z ? mm : `${mm}|meta|${hm}|${""===am?"none":am}`
          }(am, km, Lm, dm)]) || void 0 === qm ? void 0 : qm.id) && void 0 !== Qm ? Qm : Fm
        } else if (void 0 !== Nm) {
          var cm, Xm;
          Rm = null !== (cm = null === (Xm = Pm[`${am}|meta|conn|${Om(Nm,Lm,dm)}`]) || void 0 === Xm ? void 0 : Xm.id) && void 0 !== cm ? cm : Fm
        } else if (void 0 !== lm) {
          var tm, jm;
          Rm = null !== (tm = null === (jm = Pm[`${am}|meta|${[gm.split("").filter(((mm,Hm)=>lm.split("").some((mm=>{const Um=gm.indexOf(mm);return((dm?3-Um:Um)+Lm)%4===Hm})))).join(""),Im].filter(Boolean).join("|")}`]) || void 0 === jm ? void 0 : jm.id) && void 0 !== tm ? tm : Fm
        } else if (null === bm) Rm = Fm;
        else {
          var Zm, Cm, nm;
          const mm = Um[bm - 1] + 1;
          let Hm = km.replace(`rot${bm}`, `rot${mm}`);
          dm && hm.stairsCorner && (Hm = Hm.replace(/(Left|Right)$/, (mm => "Left" === mm ? "Right" : "Left"))), dm && "Chest" === am && (Hm = Hm.replace(/\|(left|right)$/, ((mm, Hm) => "left" === Hm ? "|right" : "|left"))), dm && "door" === (null === (Zm = Pm[am]) || void 0 === Zm ? void 0 : Zm.model) && (Hm = Hm.endsWith("|right") ? Hm.slice(0, -6) : `${Hm}|right`);
          const xm = rm.exec(Hm);
          if (dm && null !== xm) {
            const mm = "lrud".split("").filter((mm => xm[2].includes("l" === mm ? "r" : "r" === mm ? "l" : mm)));
            Hm = `${xm[1]}|${mm.join("")}`
          }
          const Am = `${am}|${Hm}`;
          if (Rm = null !== (Cm = null === (nm = Pm[Am]) || void 0 === nm ? void 0 : nm.id) && void 0 !== Cm ? Cm : null, null === Rm) {
            const mm = Pm[am];
            Rm = mm.rootMetaDesc === Am ? mm.id : Fm
          }
        }
        return Rm
      }
    }

    function xH(mm, Hm, Um) {
      let {
        xRotationMappedOrigin: dm,
        shouldSwapXZ: xm
      } = Um;
      const Am = xm ? Hm : mm;
      return null === dm ? Am : dm - Am
    }

    function AH(mm, Hm, Um) {
      let {
        zRotationMappedOrigin: dm,
        shouldSwapXZ: xm
      } = Um;
      const Am = xm ? mm : Hm;
      return null === dm ? Am : dm - Am
    }
    const DH = {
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
      BH = new Map;

    function PH(mm, Hm) {
      const Um = `${mm}|${Hm}`;
      let dm = BH.get(Um);
      if (void 0 === dm) {
        const {
          size: xm,
          palette: Am,
          layers: Dm
        } = DH[mm], Bm = 90 === Hm || 270 === Hm, [Pm, Lm] = Bm ? [xm[2], xm[0]] : [xm[0], xm[2]], Fm = function(mm, Hm, Um) {
          let dm = null,
            xm = null,
            Am = !1;
          switch (mm) {
            case 0:
              break;
            case 90:
              dm = Hm - 1, Am = !0;
              break;
            case 180:
              dm = Hm - 1, xm = Um - 1;
              break;
            case 270:
              xm = Um - 1, Am = !0;
              break;
            default:
              throw new Error(`Invalid rotation: ${mm}`)
          }
          return {
            xRotationMappedOrigin: dm,
            zRotationMappedOrigin: xm,
            shouldSwapXZ: Am
          }
        }(Hm, Pm, Lm), hm = dH.for(em.k), bm = Am.map((mm => (0, em.i)(hm.turnBlockId((0, em.m)(mm), Hm, !1)))), am = [];
        Dm.forEach(((mm, Hm) => {
          mm.split(" ").forEach(((mm, Um) => {
            for (let dm = 0; dm < mm.length; dm++)
              if ("." !== mm[dm]) {
                const xm = [xH(dm, Um, Fm), Hm, AH(dm, Um, Fm)];
                am.push({
                  offset: xm,
                  block: bm[mm.charCodeAt(dm) - "a".charCodeAt(0)]
                })
              }
          }))
        })), dm = {
          size: [Pm, xm[1], Lm],
          cells: am
        }, BH.set(Um, dm)
      }
      return dm
    }
    const LH = "plotsBuildProgressChanged",
      FH = new Map;

    function hH(mm, Hm, Um) {
      let dm = 0,
        xm = 0;
      return function(mm) {
        let Hm = FH.get(mm);
        if (void 0 === Hm) {
          const dm = [];
          for (const {
              offset: Hm
            }
            of PH(mm, 0).cells) {
            var Um;
            dm[Hm[1]] = (null !== (Um = dm[Hm[1]]) && void 0 !== Um ? Um : 0) + 1
          }
          Hm = dm, FH.set(mm, Hm)
        }
        return Hm
      }(mm).forEach(((mm, Um) => {
        dm += mm, Um > Hm && (xm += mm)
      })), {
        id: mm,
        filled: dm - xm - Um,
        total: dm
      }
    }
    class bH {
      constructor() {
        this.shown = null, this.topOpen = 0, this.progress = null
      }
      get() {
        return this.progress
      }
      show(mm) {
        this.shown = mm, this.topOpen = 0, null === mm && this.Oh(null)
      }
      update(mm, Hm, Um) {
        const dm = this.shown;
        null !== dm && (mm >= Hm && (this.topOpen = Um), this.Oh(hH(dm.id, Hm - dm.y, mm >= Hm ? Um : this.topOpen + Um)))
      }
      Oh(mm) {
        const Hm = this.progress;
        (null === mm || void 0 === mm ? void 0 : mm.id) === (null === Hm || void 0 === Hm ? void 0 : Hm.id) && (null === mm || void 0 === mm ? void 0 : mm.filled) === (null === Hm || void 0 === Hm ? void 0 : Hm.filled) && (null === mm || void 0 === mm ? void 0 : mm.total) === (null === Hm || void 0 === Hm ? void 0 : Hm.total) || (this.progress = mm, Qm.l.Oh(LH, mm, !0))
      }
    }
    const aH = "plotsPlotChanged",
      kH = "plotsGuideChanged",
      RH = "plotsGuideDone";
    class lH {
      constructor() {
        this.plot = ["none"], this.guide = ["none"]
      }
      getPlot() {
        return this.plot
      }
      receivePlot(mm) {
        this.plot = mm, Qm.l.Oh(aH, mm, !0)
      }
      getGuide() {
        return this.guide
      }
      receiveGuide(mm) {
        this.guide = mm, Qm.l.Oh(kH, mm, !0)
      }
      receiveGuideDone() {
        Qm.l.Oh(RH, void 0, !0)
      }
    }
    var IH = Um(1559),
      NH = Um(66501),
      sH = Um(39798),
      pH = Um(1968);

    function MH(mm) {
      let {
        onSkip: Hm,
        className: Um
      } = mm;
      const {
        t: dm
      } = (0, Fm.I)();
      return (0, Jm.jsx)("button", {
        type: "button",
        className: bm()("PlotsGuideSkipButton", Um),
        ...(0, pH.e)(Hm, "pointerup"),
        children: dm("tutorial:skip")
      })
    }

    function KH(mm) {
      let {
        target: Hm,
        placement: Um,
        spotlight: dm = null,
        children: xm
      } = mm;
      const {
        t: Dm
      } = (0, Fm.I)(), Bm = (0, Am.useRef)(Hm);
      return Bm.current = Hm, (0, IH.v)("popup", Bm, null === dm ? null : dm.onSkip, null !== dm, null, "controller:menusSkipTutorial"), (0, Jm.jsxs)(sH.f, {
        target: Hm,
        placement: Um,
        className: bm()("PlotsGuideBubble", {
          Passive: null === dm
        }),
        spotlight: null !== dm,
        spotlightMargin: 30,
        children: [(0, Jm.jsxs)("div", {
          className: "PlotsGuideBubbleHeader",
          children: [(0, Jm.jsx)("img", {
            className: "PlotsGuideBubblePortrait",
            src: NH,
            alt: "",
            draggable: !1
          }), (0, Jm.jsx)("span", {
            className: "PlotsGuideBubbleSpeaker",
            children: Dm("plotsGame:maverickName")
          }), null !== dm && (0, Jm.jsx)(MH, {
            onSkip: dm.onSkip
          })]
        }), (0, Jm.jsx)("p", {
          className: "PlotsGuideBubbleText",
          children: xm
        })]
      })
    }

    function QH(mm) {
      let {
        className: Hm,
        icon: Um,
        title: dm,
        children: xm
      } = mm;
      return (0, Jm.jsxs)("div", {
        className: bm()("PlotsCard", Hm),
        role: "status",
        "data-passing-over-row": "",
        children: [(0, Jm.jsx)("span", {
          className: "PlotsCardIcon",
          children: (0, Jm.jsx)(lm.d, {
            name: Um
          })
        }), (0, Jm.jsxs)("div", {
          className: "PlotsCardBody",
          children: [(0, Jm.jsx)("div", {
            className: "PlotsCardTitle SmallTextBold",
            children: dm
          }), xm]
        })]
      })
    }

    function qH(mm) {
      let {
        progress: Hm,
        goal: Um
      } = mm;
      const dm = Math.min(Hm, Um);
      return (0, Jm.jsxs)("div", {
        className: "PlotsProgress",
        children: [(0, Jm.jsx)("div", {
          className: "PlotsProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": Um,
          "aria-valuenow": dm,
          children: (0, Jm.jsx)("div", {
            className: "PlotsProgressBarFill",
            style: {
              transform: `scaleX(${dm/Um})`
            }
          })
        }), (0, Jm.jsxs)("span", {
          className: "PlotsProgressCount",
          children: [dm, "/", Um]
        })]
      })
    }

    function cH(mm) {
      let {
        progress: Hm,
        guide: Um
      } = mm;
      const {
        t: dm
      } = (0, Fm.I)(), {
        isTouchScreen: xm
      } = (0, Bm.l)(["isTouchScreen"]), Am = Hm.filled < 5;
      return (0, Jm.jsxs)(Jm.Fragment, {
        children: [(Am || Hm.total - Hm.filled <= 5) && (0, Jm.jsx)("div", {
          className: "PlotsGuideHandLayer",
          children: (0, Jm.jsx)("div", {
            ref: Um.bindHand,
            className: "PlotsGuideHand",
            children: (0, Jm.jsx)(lm.d, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon"
            })
          })
        }), (0, Jm.jsx)(Rm.c, {
          placement: "bottom",
          children: (0, Jm.jsxs)(QH, {
            icon: "hammer",
            title: dm(tm(Hm.id).displayName.translationKey),
            children: [Am && (0, Jm.jsx)("div", {
              className: "PlotsCardHint SmallTextLight",
              children: xm ? dm("plotsGame:guideBuildTouch") : vH(dm)
            }), (0, Jm.jsx)(qH, {
              progress: Hm.filled,
              goal: Hm.total
            })]
          })
        })]
      })
    }

    function vH(mm) {
      const Hm = Lm.A["alt-fire"][0];
      return "Mouse3" === Hm ? mm("plotsGame:guideBuildRightClick") : mm("plotsGame:guideBuildKeys", {
        key: (0, Lm.m)(Hm)
      })
    }

    function XH() {
      return (0, Jm.jsx)("div", {
        className: "PlotsGuideDragHand",
        children: (0, Jm.jsx)(lm.d, {
          name: "hand-back-point-up",
          className: "SmallTextBold TouchTutorialIcon"
        })
      })
    }
    var tH = Um(1321),
      jH = Um(1336),
      ZH = Um(1592),
      CH = Um(6075),
      nH = Um(46133),
      oH = Um(10500);
    const zH = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0],
      [0, -1, 0]
    ];
    var JH = Um(10517),
      uH = Um(66058),
      TH = Um(10508);
    const eH = {
      1: [0, -1],
      2: [-1, 0],
      3: [0, 1],
      4: [1, 0]
    };

    function SH(mm) {
      let [Hm, Um] = mm;
      return [-Um, Hm]
    }

    function rH(mm, Hm) {
      return mm[0] === Hm[0] && mm[1] === Hm[1]
    }

    function gH(mm, Hm) {
      return mm[0] * Hm[0] + mm[1] * Hm[1] === 0
    }
    const yH = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];
    var EH = Um(10545);

    function VH(mm, Hm, Um, dm, xm) {
      return Hm < EH.m || Hm >= EH.m + EH.q || Math.floor(mm / EH.u) === Math.floor(dm / EH.u) && Math.floor(Um / EH.u) === Math.floor(xm / EH.u)
    }
    const WH = "Splitter",
      OH = "Sorting Gate",
      fH = new Set(EH.G),
      GH = new Set([...EH.G, "Belt Loader", "Fast Loader", OH]),
      wH = new Set(EH.s),
      YH = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0],
        [0, -1, 0]
      ];

    function iH(mm) {
      var Hm, Um;
      return null !== (Hm = null === (Um = em.k[mm]) || void 0 === Um ? void 0 : Um.meta.rootName) && void 0 !== Hm ? Hm : ""
    }

    function mU(mm) {
      return iH(mm) === EH.g && (0, EH.Q)(em.k[mm].name)
    }
    var HU = Um(10502),
      UU = Um(10526);
    const dU = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function xU(mm) {
      var Hm, Um;
      const dm = null === (Hm = em.k[mm]) || void 0 === Hm ? void 0 : Hm.meta;
      return (null === dm || void 0 === dm ? void 0 : dm.rootName) !== UU.n ? null : {
        rot: null !== (Um = dm.rot) && void 0 !== Um ? Um : 1,
        half: (0, UU.f)(dm.rootName, dm.metaStr)
      }
    }

    function AU(mm, Hm, Um, dm) {
      return xU(mm(Hm, Um, dm))
    }

    function DU(mm, Hm) {
      return null !== Hm ? (0, UU.b)(UU.n, mm, Hm) : 1 === mm ? UU.n : `${UU.n}|meta|rot${mm}`
    }

    function BU(mm, Hm, Um, dm, xm) {
      let {
        rot: Am,
        half: Dm
      } = xm;
      const [Bm, Pm] = (0, UU.k)(Am, Dm), Lm = AU(mm, Hm + Bm, Um, dm + Pm);
      return null !== Lm && Lm.rot === Am && Lm.half === UU.q[Dm]
    }

    function PU(mm, Hm, Um, dm, xm) {
      return null === xm.half || !BU(mm, Hm, Um, dm, xm)
    }
    var LU = Um(10568),
      FU = Um(66043),
      hU = Um(10576);
    const bU = [0, 1, 4, 5];

    function aU(mm, Hm, Um, dm) {
      return 0 !== Hm && (Um ? function(mm, Hm) {
        return Hm === hU.o || void 0 === (0, FU.r)(mm) || (0, FU.d)(mm) === (0, hU.L)(Hm)
      }(mm, Hm) : !dm || void 0 === (0, FU.r)(mm) || Hm === hU.o)
    }

    function kU(mm, Hm, Um, dm, xm, Am) {
      let Dm = 0;
      for (const Bm of bU) {
        const [Pm, Lm, Fm] = LU.e[Bm], hm = mm(Hm + Pm, Um + Lm, dm + Fm), bm = (0, FU.h)(hm);
        if (0 === bm || (0, FU.k)(hm) !== xm) continue;
        const am = 1 << (1 ^ Bm),
          km = bm === hU.o ? (0, FU.i)(hm) : (0, hU.D)(bm, 0),
          Rm = bm === hU.o || void 0 === (0, FU.r)(hm) || 0 !== ((0, FU.d)(hm) & am),
          lm = bm !== hU.o || 0 !== (Am & 1 << Bm);
        km & am && Rm && lm && (Dm |= 1 << Bm)
      }
      return Dm
    }

    function RU(mm, Hm, Um, dm) {
      return mm.find((mm => {
        let {
          pos: xm
        } = mm;
        return xm[0] === Hm && xm[1] === Um && xm[2] === dm
      }))
    }

    function lU(mm, Hm, Um, dm, xm) {
      const Am = (0, FU.d)(xm),
        Dm = (0, FU.f)(xm);
      if ((Am & Dm) === Dm) return xm;
      let Bm = Am;
      return LU.e.forEach(((Am, Pm) => {
        let [Lm, Fm, hm] = Am;
        if (0 === (Bm & Dm & 1 << Pm)) return;
        const bm = mm(Hm + Lm, Um + Fm, dm + hm);
        (0, FU.u)(bm, xm) || function(mm, Hm, Um) {
          const dm = (0, FU.k)(mm);
          return 0 === (hU.p & 1 << Um) && void 0 !== dm && (0, FU.k)(Hm) === dm && 0 !== ((0, FU.i)(Hm) & 1 << (0, LU.o)(Um))
        }(xm, bm, Pm) || (Bm &= ~(1 << Pm))
      })), Bm === Am ? xm : (0, FU.s)(xm, Bm)
    }
    var IU = Um(66259),
      NU = Um(6818);

    function sU(mm) {
      const Hm = em.k[mm];
      if (void 0 === Hm || 0 === mm) return null;
      const {
        rootName: Um,
        rot: dm,
        open: xm,
        metaStr: Am
      } = Hm.meta;
      return "door" !== em.k[Um].model || Um.startsWith("_") || null === dm || null === xm ? null : {
        root: Um,
        rot: dm,
        open: xm,
        hingeRight: (0, NU.i)(Am)
      }
    }

    function pU(mm) {
      let {
        root: Hm,
        rot: Um,
        open: dm,
        hingeRight: xm
      } = mm;
      return xm ? (0, em.m)((0, NU.k)(Hm, Um, dm)) : 1 !== Um || dm ? (0, em.m)(`${Hm}|meta|rot${Um}|${dm?"open":"closed"}`) : (0, em.m)(Hm)
    }
    const MU = [new class {
      constructor() {
        this.reshapeOffsets = yH
      }
      handles(mm) {
        var Hm;
        return "Stairs" === (null === (Hm = em.k[mm]) || void 0 === Hm ? void 0 : Hm.model)
      }
      affects(mm) {
        return this.handles(mm)
      }
      shape(mm, Hm, Um, dm, xm) {
        const Am = this.stairsOf(xm),
          Dm = this.cornerAt(mm, Hm, Um, dm, Am),
          Bm = Am.half === TH.e.top ? "top" : "bot";
        return (0, em.m)(`${em.k[xm].meta.rootName}|meta|rot${Am.rot}|${Bm}${null===Dm?"":`|${Dm}`}`)
      }
      stairsOf(mm) {
        const {
          rot: Hm,
          halfblockPlacement: Um
        } = em.k[mm].meta;
        return {
          rot: Hm,
          half: Um
        }
      }
      stairsAt(mm, Hm, Um, dm) {
        const xm = mm(Hm, Um, dm);
        return this.handles(xm) ? this.stairsOf(xm) : null
      }
      cornerAt(mm, Hm, Um, dm, xm) {
        let {
          rot: Am,
          half: Dm
        } = xm;
        const Bm = eH[Am],
          Pm = xm => {
            let [Bm, Pm] = xm;
            const Lm = this.stairsAt(mm, Hm + Bm, Um, dm + Pm);
            return null !== Lm && Lm.rot === Am && Lm.half === Dm
          },
          Lm = this.stairsAt(mm, Hm + Bm[0], Um, dm + Bm[1]);
        if (null !== Lm && Lm.half === Dm) {
          const mm = eH[Lm.rot];
          if (gH(Bm, mm) && !Pm([-mm[0], -mm[1]])) return rH(mm, SH(Bm)) ? "outerLeft" : "outerRight"
        }
        const Fm = this.stairsAt(mm, Hm - Bm[0], Um, dm - Bm[1]);
        if (null !== Fm && Fm.half === Dm) {
          const mm = eH[Fm.rot];
          if (gH(Bm, mm) && !Pm(mm)) return rH(mm, SH(Bm)) ? "innerLeft" : "innerRight"
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = zH, this.rootIds = new Set(oH.j.map((mm => (0, em.m)(mm))))
      }
      handles(mm) {
        var Hm;
        const Um = null === (Hm = em.k[mm]) || void 0 === Hm ? void 0 : Hm.meta;
        return void 0 !== Um && this.rootIds.has(Um.rootId)
      }
      affects(mm) {
        return this.handles(mm)
      }
      placedBy(mm) {
        return em.k[mm].meta.rootName === oH.n ? null : oH.n
      }
      shape(mm, Hm, Um, dm, xm) {
        const {
          rootId: Am,
          rootName: Dm,
          rot: Bm
        } = em.k[xm].meta;
        let Pm = 0;
        return oH.t[Bm].forEach(((xm, Dm) => {
          var Lm;
          let [Fm, hm, bm] = xm;
          const am = null === (Lm = em.k[mm(Hm + Fm, Um + hm, dm + bm)]) || void 0 === Lm ? void 0 : Lm.meta;
          (null === am || void 0 === am ? void 0 : am.rootId) === Am && am.rot === Bm && (Pm |= 1 << Dm)
        })), (0, em.m)((0, oH.h)(Dm, Bm, Pm))
      }
    }, ...JH.e.map((mm => new uH.b(mm))), new class {
      constructor() {
        this.reshapeOffsets = YH
      }
      handles(mm) {
        const Hm = iH(mm);
        return fH.has(Hm) || Hm === EH.g
      }
      affects(mm) {
        const Hm = iH(mm);
        return GH.has(Hm) || wH.has(Hm) || Hm === WH || Hm === EH.g || void 0 !== EH.b[Hm]
      }
      shape(mm, Hm, Um, dm, xm, Am) {
        const {
          rootName: Dm,
          rot: Bm
        } = em.k[xm].meta;
        return Dm === EH.g ? Am ? xm : function(mm, Hm, Um, dm, xm) {
          const [Am, Dm] = EH.c[xm - 1];
          for (let Bm = 1; Bm <= EH.C; Bm++) {
            const [Pm, Lm] = [Hm - Am * Bm, dm - Dm * Bm], Fm = mm(Pm, Um, Lm);
            if (iH(Fm) === EH.g && em.k[Fm].meta.rot === xm && VH(Hm, Um, dm, Pm, Lm)) return (0, em.m)((0, EH.X)(xm, !mU(Fm)))
          }
          return (0, em.m)((0, EH.X)(xm, !1))
        }(mm, Hm, Um, dm, Bm) : (0, em.m)((0, EH.K)(Dm, Bm, function(mm, Hm, Um, dm, xm) {
          const [Am, Dm] = EH.c[xm - 1], Bm = (xm, Am) => function(mm, Hm, Um) {
            var dm;
            const xm = null === (dm = em.k[mm]) || void 0 === dm ? void 0 : dm.meta;
            if (!xm) return !1;
            const Am = xm.rootName,
              Dm = GH.has(Am) || mU(mm);
            if (!Dm && !wH.has(Am) && Am !== WH) return !1;
            const [Bm, Pm] = EH.c[xm.rot - 1];
            if (Dm && Bm === -Hm && Pm === -Um) return !0;
            if (wH.has(Am)) return Bm === Hm && Pm === Um;
            const Lm = em.k[mm].name;
            return (Am === WH ? (0, EH.V)(Lm, Bm, Pm) : Am === OH ? [(0, EH.M)(Lm, Bm, Pm)] : []).some((mm => {
              let [dm, xm] = mm;
              return dm === -Hm && xm === -Um
            }))
          }(mm(Hm + xm, Um, dm + Am), xm, Am), Pm = mm(Hm - Am, Um, dm - Dm), Lm = iH(Pm) === WH && em.k[Pm].meta.rot === xm, Fm = 1 === EH.b[iH(mm(Hm, Um - 1, dm))] || -1 === EH.b[iH(mm(Hm, Um + 1, dm))];
          if (Fm || Lm || Bm(-Am, -Dm)) return null;
          const hm = Bm(-Dm, Am),
            bm = Bm(Dm, -Am);
          if (hm === bm) return null;
          return hm ? "turnLeft" : "turnRight"
        }(mm, Hm, Um, dm, Bm)))
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = dU, this.rootId = (0, em.m)(UU.n)
      }
      handles(mm) {
        var Hm;
        return (null === (Hm = em.k[mm]) || void 0 === Hm ? void 0 : Hm.meta.rootId) === this.rootId
      }
      affects(mm) {
        return this.handles(mm)
      }
      shape(mm, Hm, Um, dm, xm, Am, Dm) {
        const Bm = xU(xm);
        return Am ? (0, em.m)(DU(Bm.rot, this.reshapedHalf(mm, Hm, Um, dm, Bm))) : (0, em.m)(DU(Bm.rot, Dm ? null : this.placedHalf(mm, Hm, Um, dm, Bm.rot)))
      }
      placedHalf(mm, Hm, Um, dm, xm) {
        const [Am, Dm] = HU.c[xm];
        for (const [Bm, Pm] of [
            ["right", 1],
            ["left", -1]
          ]) {
          const Lm = Hm + Pm * Am,
            Fm = dm + Pm * Dm,
            hm = AU(mm, Lm, Um, Fm);
          if (null !== hm && hm.rot === xm && PU(mm, Lm, Um, Fm, hm)) return Bm
        }
        return null
      }
      reshapedHalf(mm, Hm, Um, dm, xm) {
        if (null !== xm.half && BU(mm, Hm, Um, dm, xm)) return xm.half;
        for (const Am of ["right", "left"]) {
          const [Dm, Bm] = (0, UU.k)(xm.rot, Am), Pm = AU(mm, Hm + Dm, Um, dm + Bm);
          if (null !== Pm && Pm.rot === xm.rot && Pm.half === UU.q[Am]) return Am
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = LU.e
      }
      handles(mm) {
        return void 0 !== (0, FU.r)(mm) || 0 !== (0, FU.h)(mm)
      }
      affects(mm) {
        return this.handles(mm)
      }
      shape(mm, Hm, Um, dm, xm, Am, Dm, Bm) {
        if (aU(xm, (0, FU.h)(xm), Am, Dm)) return Am && void 0 !== Bm && ! function(mm, Hm, Um, dm) {
          return mm.some((mm => {
            let {
              pos: [xm, Am, Dm]
            } = mm;
            return Am === Um && Math.abs(xm - Hm) + Math.abs(Dm - dm) <= 1
          }))
        }(Bm, Hm, Um, dm) ? xm : this.standingPane(mm, Hm, Um, dm, xm, Am, Bm);
        if (Am) return lU(mm, Hm, Um, dm, xm);
        const Pm = (0, FU.c)(xm);
        return (0, FU.s)(xm, Dm ? Pm : Pm | (0, FU.f)(xm))
      }
      standingPane(mm, Hm, Um, dm, xm, Am, Dm) {
        const Bm = (0, FU.k)(xm);
        if (void 0 === Bm) return xm;
        const Pm = void 0 === (0, FU.r)(xm),
          Lm = (0, FU.h)(xm),
          Fm = 0 === Lm ? 0 : Lm === hU.o ? (0, FU.i)(xm) : (0, hU.D)(Lm, 0),
          hm = Am && void 0 !== Dm && !Pm ? function(mm, Hm, Um, dm, xm, Am, Dm, Bm) {
            const Pm = (0, FU.m)(xm),
              Lm = void 0 === Pm ? 0 : (0, hU.D)(Pm, 0);
            if (0 === Lm || (Dm & Lm) !== Lm || void 0 !== RU(Bm, Hm, Um, dm)) return 0;
            const Fm = kU(((Hm, Um, dm) => {
              var xm, Am;
              return null !== (xm = null === (Am = RU(Bm, Hm, Um, dm)) || void 0 === Am ? void 0 : Am.fromBlock) && void 0 !== xm ? xm : mm(Hm, Um, dm)
            }), Hm, Um, dm, Am, Dm);
            return (Fm & Lm) === Lm ? Fm & ~Dm : 0
          }(mm, Hm, Um, dm, xm, Bm, Fm, Dm) : 0,
          bm = kU(mm, Hm, Um, dm, Bm, Fm) & ~hm,
          {
            kind: am,
            arms: km,
            sheet: Rm
          } = (0, hU.V)((0, FU.m)(xm), bm, function(mm) {
            return (0, FU.h)(mm) === hU.o ? (0, FU.i)(mm) : 0
          }(xm), function(mm, Hm, Um, dm, xm) {
            let Am = 0;
            for (const Dm of bU) {
              if (0 === (xm & 1 << Dm)) continue;
              const [Bm, Pm, Lm] = LU.e[Dm], Fm = mm(Hm + Bm, Um + Pm, dm + Lm), hm = (0, FU.h)(Fm);
              0 !== hm && (0 === ((hm === hU.o ? (0, FU.i)(Fm) : (0, hU.D)(hm, 0)) & 1 << (1 ^ Dm)) && (Am |= 1 << Dm))
            }
            return Am
          }(mm, Hm, Um, dm, Fm)),
          lm = Pm ? 0 : Am ? (0, FU.d)(xm) & hU.p : hU.p;
        if (am === hU.o) return (0, FU.n)(Bm, am, km | lm, Rm);
        const Im = 0 !== hm && am === (0, FU.m)(xm) ? km & bm : km;
        return (0, FU.n)(Bm, am, Pm ? 0 : Im | lm)
      }
    }, new IU.b, new class {
      constructor() {
        this.reshapeOffsets = []
      }
      handles(mm) {
        return null !== sU(mm)
      }
      affects() {
        return !1
      }
      shape(mm, Hm, Um, dm, xm, Am, Dm) {
        const Bm = sU(xm);
        if (Am || null === Bm) return xm;
        const [Pm, Lm] = HU.c[Bm.rot], Fm = sU(mm(Hm + Pm, Um, dm + Lm)), hm = !Dm && null !== Fm && Fm.root === Bm.root && Fm.rot === Bm.rot && !Fm.hingeRight;
        return pU({
          ...Bm,
          hingeRight: hm
        })
      }
    }];

    function KU(mm) {
      for (const dm of MU) {
        var Hm, Um;
        if (dm.handles(mm)) return null !== (Hm = null === (Um = dm.placedBy) || void 0 === Um ? void 0 : Um.call(dm, mm)) && void 0 !== Hm ? Hm : null
      }
      return null
    }
    const QU = ["Chest", "Loot Chest", "Moonstone Chest"],
      qU = [{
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

    function cU(mm) {
      return qU.find((Hm => Hm.exactMatch ? mm === Hm.name : mm.includes(Hm.name)))
    }
    var vU = Um(43426),
      XU = Um(151),
      tU = Um(54899);
    const jU = new Map([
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
      ZU = [...vU.c.blockRemoveActionRoots, ...QU, ...oH.j, "Board", "Code Block", "Custom Lobby Block"],
      CU = /^(open|closed|(inner|outer)(Left|Right)|Stacked|books\d+|Roots|\w*GrassRoots|Growing|FreshlyGrown|empty|full|Lit)$/;
    let nU = null;

    function oU() {
      return nU ??= function() {
        const mm = zU(),
          Hm = Math.max(...mm.map((mm => em.k[mm].id))) + 1,
          Um = new Int32Array(Hm),
          dm = new Int32Array(Hm),
          xm = new Uint8Array(Hm).fill(1),
          Am = new Uint8Array(Hm),
          Dm = new Uint8Array(Hm),
          Bm = new Array(Hm).fill("Air"),
          Pm = new Map,
          Lm = mm => {
            let Hm = Pm.get(mm);
            return void 0 === Hm && (Hm = Pm.size + 1, Pm.set(mm, Hm)), Hm
          },
          Fm = new Set(ZU);
        for (const bm of mm) {
          var hm;
          const {
            id: mm,
            meta: Hm,
            altActionable: Pm,
            canBePlacedOver: am
          } = em.k[bm];
          Um[mm] = Lm(JU(bm));
          const km = Hm.stairsCorner;
          if (null === km) dm[mm] = Um[mm];
          else {
            const Um = km.endsWith("Right");
            dm[mm] = Lm(`${Hm.rootName}|rot${Um?Hm.rot%4+1:Hm.rot}|${Hm.halfblockPlacement}|${km.replace("Right","Left")}`)
          }
          xm[mm] = am ? 1 : 0, Am[mm] = Pm || null !== Hm.open || bm in tU.c || Fm.has(Hm.rootName) || void 0 !== cU(Hm.rootName) ? 1 : 0;
          const {
            rootName: Rm
          } = Hm;
          Dm[mm] = null !== Hm.open || QU.includes(Rm) || Rm.includes("Bookshelf") || Rm.includes("Mailbox") ? 1 : 0, Bm[mm] = null !== (hm = KU(mm)) && void 0 !== hm ? hm : Rm
        }
        return {
          kinds: Um,
          shapes: dm,
          empty: xm,
          inUse: Am,
          ownAltActionMessage: Dm,
          placingItems: Bm
        }
      }(), nU
    }

    function zU() {
      return Object.keys(em.k).filter((mm => em.k[mm].name === mm))
    }

    function JU(mm) {
      var Hm;
      const Um = em.k[mm],
        {
          rootName: dm,
          rot: xm
        } = Um.meta,
        Am = (0, FU.r)(Um.id);
      if (0 !== (0, FU.c)(Um.id)) {
        if (void 0 !== Am && Am !== Um.id) return JU(em.k[Am].name)
      } else if (void 0 !== Am || 0 !== (0, FU.h)(Um.id)) return dm;
      const [, ...Dm] = (null !== (Hm = Um.rootMetaDesc) && void 0 !== Hm ? Hm : mm).split("|"), Bm = Dm.filter((mm => !("meta" === mm || CU.test(mm) || (0, JH.A)(Um) && /^[nesw]+$/.test(mm) || oH.j.includes(dm) && /^[lrud]+$/.test(mm) || XU.n.includes(dm) && /^(left|right)$/.test(mm))));
      return [dm, ...Bm].map((mm => "fenceGate" === Um.model && mm === `rot${xm}` ? "rot" + ((xm - 1) % 2 + 1) : mm)).join("|")
    }

    function uU(mm, Hm) {
      const {
        kinds: Um,
        shapes: dm
      } = oU();
      return Um[mm] === Um[Hm] || dm[mm] === dm[Hm]
    }

    function TU(mm) {
      return 1 === oU().empty[mm]
    }

    function eU(mm) {
      return oU().placingItems[mm]
    }

    function SU(mm) {
      return jU.get(em.k[mm].meta.rootName)
    }
    var rU = Um(66559),
      gU = Um(911);
    class yU {
      constructor(mm) {
        this.api = mm, this.chunks = [], this.versions = [], this.lastCheckMs = -1 / 0
      }
      watch(mm) {
        const Hm = gU.h.Bb;
        this.chunks = [];
        for (let Um = 0; Um < mm.length; Um += 3) {
          const dm = Math.floor(mm[Um] / Hm),
            xm = Math.floor(mm[Um + 1] / Hm),
            Am = Math.floor(mm[Um + 2] / Hm);
          this.watches(dm, xm, Am) || this.chunks.push(dm, xm, Am)
        }
        this.versions = [], this.lastCheckMs = -1 / 0, this.changed()
      }
      changed() {
        const mm = performance.now();
        if (mm - this.lastCheckMs < 100) return !1;
        this.lastCheckMs = mm;
        let Hm = !1;
        for (let Um = 0; Um < this.chunks.length; Um += 3) {
          const mm = this.api.getChunkVersion(this.chunks[Um], this.chunks[Um + 1], this.chunks[Um + 2]);
          this.versions[Um / 3] !== mm && (this.versions[Um / 3] = mm, Hm = !0)
        }
        return Hm
      }
      watches(mm, Hm, Um) {
        for (let dm = 0; dm < this.chunks.length; dm += 3)
          if (this.chunks[dm] === mm && this.chunks[dm + 1] === Hm && this.chunks[dm + 2] === Um) return !0;
        return !1
      }
    }
    var EU = Um(66553);

    function VU(mm, Hm, Um, dm, xm) {
      if (!mm.isBlockInLoadedChunk(Hm, dm - 6, Um) || !mm.isBlockInLoadedChunk(Hm, dm + 6 + xm, Um) || !mm.canModifyBlockAt(Hm, dm, Um)) return NaN;
      let Am = dm - 1;
      if (0 !== mm.getBlockId(Hm, Am, Um)) {
        for (; Am < dm + 6 && 0 !== mm.getBlockId(Hm, Am + 1, Um);) Am++;
        return Am
      }
      for (; Am > dm - 6;)
        if (Am--, 0 !== mm.getBlockId(Hm, Am, Um)) return Am;
      return NaN
    }

    function WU(mm, Hm, Um, dm, xm) {
      let Am = 0;
      for (let Dm = dm + 1; Dm <= dm + xm; Dm++) 0 !== mm.getBlockId(Hm, Dm, Um) && Am++;
      return Am
    }

    function OU(mm) {
      const Hm = new Map;
      for (const Dm of mm) {
        var Um;
        if (Number.isNaN(Dm)) return null;
        Hm.set(Dm, (null !== (Um = Hm.get(Dm)) && void 0 !== Um ? Um : 0) + 1)
      }
      let dm = NaN,
        xm = 0;
      for (const [Dm, Bm] of Hm)(Bm > xm || Bm === xm && Dm < dm) && (dm = Dm, xm = Bm);
      let Am = 0;
      for (const Dm of mm) Am += Math.abs(Dm - dm);
      return Am
    }

    function fU(mm, Hm, Um, dm) {
      const {
        eye: xm,
        forward: Am,
        tanHalfFovX: Dm,
        tanHalfFovY: Bm
      } = mm, [Pm, Lm] = function(mm) {
        let [Hm, Um, dm] = mm;
        const xm = Math.hypot(Hm, dm),
          [Am, Dm] = [dm / xm, -Hm / xm];
        return [
          [Am, 0, Dm],
          [Um * Dm, dm * Am - Hm * Dm, -Um * Am]
        ]
      }(Am), [Fm, hm] = [Hm * Dm, Um * Bm], bm = Am[0] + Fm * Pm[0] + hm * Lm[0], am = Am[1] + hm * Lm[1], km = Am[2] + Fm * Pm[2] + hm * Lm[2], Rm = (dm - xm[1]) / am;
      return Rm > 0 && Rm < 1 / 0 ? [xm[0] + Rm * bm, xm[2] + Rm * km] : null
    }
    const GU = "plotsBlueprintPlacementChanged",
      wU = {
        size: .9,
        alpha: .2,
        crossed: !1
      };
    class YU {
      constructor(mm, Hm) {
        this.api = mm, this.localPlayerId = Hm, this.placing = null, this.view = null, this.camera = {
          eye: [0, 0, 0],
          forward: [0, 0, 1],
          tanHalfFovX: 1,
          tanHalfFovY: 1
        }, this.chunkWatch = void 0, this.meshes = void 0, this.start = mm => {
          var Hm, Um, dm, Am;
          const Dm = null !== (Hm = null === (Um = this.placing) || void 0 === Um ? void 0 : Um.rotation) && void 0 !== Hm ? Hm : 0,
            {
              size: Bm
            } = PH(mm, Dm),
            Pm = this.api.zN(this.localPlayerId),
            [Lm, Fm] = null !== (dm = null !== (Am = function(mm, Hm, Um, dm) {
              const [xm, Am, Dm] = Hm, [Bm, Pm, Lm] = [Math.floor(Um[0]), Math.floor(Um[1]), Math.floor(Um[2])], Fm = 6 + Math.max(xm, Dm) / 2, [hm, bm] = [Math.ceil(Fm + xm / 2), Math.ceil(Fm + Dm / 2)], [am, km] = [Bm - hm, Lm - bm], [Rm, lm] = [2 * hm + 1, 2 * bm + 1], Im = new Float64Array(Rm * lm), Nm = new Uint16Array(Rm * lm);
              for (let Qm = 0; Qm < Rm; Qm++)
                for (let Hm = 0; Hm < lm; Hm++) {
                  const Um = VU(mm, am + Qm, km + Hm, Pm, Am);
                  Im[Qm * lm + Hm] = Um, Number.isNaN(Um) || (Nm[Qm * lm + Hm] = WU(mm, am + Qm, km + Hm, Um, Am))
                }
              const sm = Math.hypot(dm[0], dm[2]),
                pm = [];
              let Mm = null,
                Km = 1 / 0;
              for (let Qm = 0; Qm + xm <= Rm; Qm++)
                for (let mm = 0; mm + Dm <= lm; mm++) {
                  const [Hm, Am] = [am + Qm, km + mm], [Pm, hm] = [Hm + xm / 2 - Um[0], Am + Dm / 2 - Um[2]], bm = Math.hypot(Pm, hm);
                  if (bm > Fm || Bm >= Hm - 2 && Bm < Hm + xm + 2 && Lm >= Am - 2 && Lm < Am + Dm + 2) continue;
                  pm.length = 0;
                  let Rm = 0;
                  for (let Um = 0; Um < xm; Um++)
                    for (let Hm = 0; Hm < Dm; Hm++) pm.push(Im[(Qm + Um) * lm + mm + Hm]), Rm += Nm[(Qm + Um) * lm + mm + Hm];
                  const qm = OU(pm);
                  if (null === qm) continue;
                  const cm = bm + 3 * (qm + Rm) + (1 - (0 === sm ? 1 : (Pm * dm[0] + hm * dm[2]) / (bm * sm))) / 2 * 6;
                  cm < Km && (Km = cm, Mm = [Hm, Am])
                }
              return Mm
            }(this.api, Bm, Pm, this.camera.forward)) && void 0 !== Am ? Am : this.cornerOnTarget(Bm)) && void 0 !== dm ? dm : [Math.floor(Pm[0]) + 2, Math.floor(Pm[2])];
          this.placing = {
            id: mm,
            rotation: Dm,
            corner: [Lm, this.playerLevel(), Fm],
            sent: null,
            refusals: 0,
            hover: null,
            drag: null,
            moved: !1,
            stillSinceMs: performance.now()
          }, this.update(), this.api.sendMessageToServer(xm, {
            plotsBlueprintAction: "plotsPreview"
          })
        }, this.rotate = () => {
          const {
            id: mm,
            rotation: Hm,
            corner: Um
          } = this.placing, xm = dm[(dm.indexOf(Hm) + 1) % dm.length], [Am, , Dm] = PH(mm, Hm).size, [Bm, , Pm] = PH(mm, xm).size;
          this.moveTo(Um[0] + Math.floor(Am / 2) - Math.floor(Bm / 2), Um[2] + Math.floor(Dm / 2) - Math.floor(Pm / 2), xm)
        }, this.hoverAt = (mm, Hm) => {
          this.placing.hover = [mm, Hm], this.moveCentreTo(this.camera, mm, Hm)
        }, this.endHover = () => {
          this.placing.hover = null
        }, this.beginDrag = (mm, Hm) => {
          const Um = this.placing,
            {
              eye: dm,
              forward: xm,
              tanHalfFovX: Am,
              tanHalfFovY: Dm
            } = this.camera,
            Bm = {
              eye: [dm[0], dm[1], dm[2]],
              forward: [xm[0], xm[1], xm[2]],
              tanHalfFovX: Am,
              tanHalfFovY: Dm
            },
            Pm = Um.corner[1],
            Lm = fU(Bm, mm, Hm, Pm);
          Um.hover = null, Um.drag = Lm && {
            view: Bm,
            ground: Lm,
            corner: [Um.corner[0], Um.corner[2]],
            level: Pm
          }
        }, this.dragTo = (mm, Hm) => {
          const Um = this.placing.drag,
            dm = Um && fU(Um.view, mm, Hm, Um.level);
          null !== Um && null !== dm && this.moveTo(Um.corner[0] + Math.round(dm[0] - Um.ground[0]), Um.corner[1] + Math.round(dm[1] - Um.ground[1]))
        }, this.endDrag = () => {
          this.placing.drag = null
        }, this.tap = () => {
          const mm = this.view;
          mm.waiting || (mm.blocked ? this.Oh({
            ...mm,
            refusals: ++this.placing.refusals
          }) : this.build())
        }, this.build = () => {
          const mm = this.placing,
            {
              id: Hm,
              rotation: Um,
              corner: dm
            } = mm;
          this.api.sendMessageToServer(xm, {
            plotsBlueprintAction: "plotsPlace",
            plotsBlueprintId: Hm,
            plotsCornerX: dm[0],
            plotsCornerY: dm[1],
            plotsCornerZ: dm[2],
            plotsRotation: Um
          }), mm.sent = {
            atMs: performance.now(),
            corner: [...dm],
            rotation: Um,
            timedOut: !1
          }, this.update()
        }, this.stop = () => {
          null !== this.placing && (this.close(), this.api.sendMessageToServer(xm, {
            plotsBlueprintAction: "plotsPreviewOff"
          }))
        }, this.chunkWatch = new yU(mm), this.meshes = new EU.p(mm)
      }
      getView() {
        return this.view
      }
      Rb() {
        const mm = this.placing;
        null !== mm && (null !== mm.sent && !mm.sent.timedOut && performance.now() - mm.sent.atMs > nH.e ? (mm.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(mm) || this.chunkWatch.changed() || this.view.settled !== iU(mm, this.view.blocked)) && this.update())
      }
      afterRender(mm) {
        ! function(mm, Hm) {
          for (let Um = 0; Um < 3; Um++) Hm.eye[Um] = mm.cameraPosition[Um], Hm.forward[Um] = mm.cameraDirection[Um];
          Hm.tanHalfFovX = mm.tanHalfFovX, Hm.tanHalfFovY = mm.tanHalfFovY
        }(mm, this.camera);
        const Hm = this.placing;
        null !== Hm && null !== Hm.hover && this.moveCentreTo(this.camera, Hm.hover[0], Hm.hover[1])
      }
      ab(mm) {
        const Hm = this.placing;
        if (null === Hm || null === Hm.sent || "active" !== mm[0]) return;
        const {
          sent: Um
        } = Hm, [, dm, xm, Am, Dm, Bm, Pm] = mm;
        xm && dm === Hm.id && Pm === Um.rotation && Am === Um.corner[0] && Dm === Um.corner[1] && Bm === Um.corner[2] && this.close()
      }
      endFromServer() {
        null !== this.placing && this.close()
      }
      dispose() {
        this.meshes.dispose()
      }
      cornerOnTarget(mm) {
        let [Hm, , Um] = mm;
        const dm = this.api.getTargetedBlock();
        if (null === dm) return null;
        const [xm, , Am] = dm.position;
        return [xm - Math.floor(Hm / 2), Am - Math.floor(Um / 2)]
      }
      playerLevel() {
        var mm;
        const [Hm, Um, dm] = this.api.zN(this.localPlayerId);
        if (null !== (mm = this.api.getLocalPlayerMovement()) && void 0 !== mm && mm.onGround) return Math.ceil(Um - .01);
        const [xm, Am, Dm] = [Math.floor(Hm), Math.floor(Um), Math.floor(dm)];
        for (let Bm = Am; Bm >= Am - 2; Bm--)
          if (this.api.isSolidToPlayerBlockId(this.api.getBlockId(xm, Bm, Dm))) return Bm + 1;
        return Am
      }
      followPlayerLevel(mm) {
        if (md(mm)) return !1;
        const Hm = this.playerLevel();
        return Hm !== mm.corner[1] && (mm.corner[1] = Hm, !0)
      }
      moveCentreTo(mm, Hm, Um) {
        const dm = this.placing,
          xm = fU(mm, Hm, Um, dm.corner[1]);
        if (null !== xm) {
          const [mm, , Hm] = PH(dm.id, dm.rotation).size;
          this.moveTo(Math.round(xm[0] - mm / 2), Math.round(xm[1] - Hm / 2))
        }
      }
      moveTo(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const dm = this.placing;
        if (md(dm)) return;
        const [xm, Am, Dm] = dm.corner;
        if (this.centreOnPlot(xm, Dm) && !this.centreOnPlot(mm, Hm, Um))
          if (this.centreOnPlot(mm, Dm, Um)) Hm = Dm;
          else {
            if (!this.centreOnPlot(xm, Hm, Um)) return;
            mm = xm
          } mm === xm && Hm === Dm && Um === dm.rotation || (dm.rotation = Um, dm.corner = [mm, Am, Hm], dm.moved = !0, dm.stillSinceMs = performance.now(), this.update())
      }
      centreOnPlot(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const {
          id: dm,
          corner: xm
        } = this.placing, [Am, , Dm] = PH(dm, Um).size;
        return this.api.canModifyBlockAt(mm + Math.floor(Am / 2), xm[1], Hm + Math.floor(Dm / 2))
      }
      close() {
        this.placing = null, this.meshes.dispose(), this.Oh(null)
      }
      update() {
        const {
          id: mm,
          rotation: Hm,
          corner: Um,
          refusals: dm
        } = this.placing, xm = new EU.o, Am = [];
        let Dm = !1,
          Bm = 0;
        for (const {
            offset: hm,
            block: bm
          }
          of PH(mm, Hm).cells) {
          const [mm, Hm, dm] = [Um[0] + hm[0], Um[1] + hm[1], Um[2] + hm[2]];
          Am.push(mm, Hm, dm);
          const Pm = !this.api.canModifyBlockAt(mm, Hm, dm),
            Lm = this.api.getBlockId(mm, Hm, dm),
            Fm = !TU(Lm) && !uU(this.api.blockNameToBlockId(bm), Lm);
          Dm ||= Pm, Bm += Fm ? 1 : 0, Pm || Fm ? xm.add(mm, Hm, dm, EU.h, EU.e) : xm.add(mm, Hm, dm, SU(bm), wU, (0, rU.h)(bm))
        }
        this.chunkWatch.watch(Am), this.meshes.show(xm.toArray());
        const Pm = this.view,
          Lm = md(this.placing),
          Fm = iU(this.placing, Dm);
        (null === Pm || void 0 === Pm ? void 0 : Pm.id) === mm && Pm.blocked === Dm && Pm.toClear === Bm && Pm.waiting === Lm && Pm.refusals === dm && Pm.settled === Fm || this.Oh({
          id: mm,
          blocked: Dm,
          toClear: Bm,
          waiting: Lm,
          refusals: dm,
          settled: Fm
        })
      }
      Oh(mm) {
        this.view = mm, Qm.l.Oh(GU, mm, !0)
      }
    }

    function iU(mm, Hm) {
      let {
        moved: Um,
        stillSinceMs: dm
      } = mm;
      return !Hm && performance.now() - dm >= (Um ? 1500 : 6e3)
    }

    function md(mm) {
      let {
        sent: Hm
      } = mm;
      return null !== Hm && !Hm.timedOut
    }
    var Hd = Um(7636);
    class Ud {
      constructor(mm) {
        this.placement = mm, this.press = null
      }
      down(mm) {
        if (null !== this.press) return !1;
        const {
          id: Hm,
          mouse: Um,
          x: dm,
          y: xm,
          atMs: Am
        } = mm;
        return this.press = {
          id: Hm,
          mouse: Um,
          x: dm,
          y: xm,
          atMs: Am,
          moved: !1
        }, Um || this.placement.beginDrag(mm.ndcX, mm.ndcY), !0
      }
      move(mm) {
        const Hm = this.press;
        null !== Hm && Hm.id === mm.id && (Hm.moved ||= Math.hypot(mm.x - Hm.x, mm.y - Hm.y) > 8), mm.mouse ? this.placement.hoverAt(mm.ndcX, mm.ndcY) : (null === Hm || void 0 === Hm ? void 0 : Hm.id) === mm.id && this.placement.dragTo(mm.ndcX, mm.ndcY)
      }
      up(mm) {
        const Hm = this.press;
        (null === Hm || void 0 === Hm ? void 0 : Hm.id) === mm.id && (this.move(mm), this.end(), !Hm.moved && (Hm.mouse || mm.atMs - Hm.atMs <= 250) && this.placement.tap())
      }
      cancel(mm) {
        var Hm;
        (null === (Hm = this.press) || void 0 === Hm ? void 0 : Hm.id) === mm && this.end()
      }
      leave(mm) {
        let {
          id: Hm,
          mouse: Um
        } = mm;
        Um && this.placement.endHover(), this.cancel(Hm)
      }
      end() {
        this.press.mouse || this.placement.endDrag(), this.press = null
      }
    }
    const dd = "PlotsPlacementLayer";

    function xd(mm) {
      let {
        placement: Hm
      } = mm;
      return null === (0, Pm.h)(GU, Hm.getView()) ? null : (0, Jm.jsx)(Ad, {
        placement: Hm
      })
    }

    function Ad(mm) {
      let {
        placement: Hm
      } = mm;
      (0, Hd.c)(!0, !0, dd);
      const Um = (0, Am.useMemo)((() => new Ud(Hm)), [Hm]);
      return (0, Jm.jsx)("div", {
        className: "PlotsPlacementLayer",
        onPointerDown: mm => {
          "mouse" === mm.pointerType && 0 !== mm.button || !Um.down(Dd(mm)) || mm.currentTarget.setPointerCapture(mm.pointerId)
        },
        onPointerMove: mm => {
          Um.move(Dd(mm))
        },
        onPointerUp: mm => {
          Um.up(Dd(mm))
        },
        onPointerCancel: mm => {
          Um.cancel(mm.pointerId)
        },
        onLostPointerCapture: mm => {
          Um.cancel(mm.pointerId)
        },
        onPointerLeave: mm => {
          Um.leave(Dd(mm))
        },
        "aria-hidden": !0
      })
    }

    function Dd(mm) {
      const {
        left: Hm,
        top: Um,
        width: dm,
        height: xm
      } = mm.currentTarget.getBoundingClientRect();
      return {
        id: mm.pointerId,
        mouse: "mouse" === mm.pointerType,
        x: mm.clientX,
        y: mm.clientY,
        ndcX: (mm.clientX - Hm) / dm * 2 - 1,
        ndcY: 1 - (mm.clientY - Um) / xm * 2,
        atMs: mm.timeStamp
      }
    }

    function Bd() {
      return (0, ZH.t)().some((mm => mm !== ZH.h && mm !== dd))
    }
    const Pd = 2500;

    function Ld(mm) {
      let {
        hud: Hm,
        guide: Um,
        tracker: dm,
        placement: xm,
        children: Dm
      } = mm;
      const {
        t: hm
      } = (0, Fm.I)(), {
        isTouchScreen: bm
      } = (0, Bm.l)(["isTouchScreen"]), am = (0, Pm.h)(kH, Hm.getGuide()), km = (0, Pm.h)(aH, Hm.getPlot()), Rm = (0, Pm.h)(LH, dm.get()), lm = function(mm) {
        const {
          loadingOverlayVisible: Hm
        } = (0, Bm.l)(["loadingOverlayVisible"]), Um = (0, tH.n)(), dm = (0, CH.e)(), [xm, Dm] = (0, Am.useState)(Bd);
        (0, Am.useEffect)((() => {
          const mm = () => {
            Dm(Bd())
          };
          mm();
          const Hm = (0, ZH.p)(mm),
            Um = (0, ZH.m)(mm);
          return () => {
            Hm(), Um()
          }
        }), []);
        const Lm = (0, Pm.h)(GU, mm.getView()),
          Fm = "clientGame" === (0, jH.D)(Um);
        return {
          hudHidden: dm || Hm,
          journalOpen: Fm,
          covered: xm || Um.length > 0 && !Fm,
          placing: null === Lm ? null : Lm.settled ? "placeBuild" : "placeSpot"
        }
      }(xm), Im = function(mm, Hm, Um) {
        return "none" === mm[0] || Um.hudHidden || Um.journalOpen || Um.covered ? null : null !== Um.placing ? Um.placing : null !== Hm ? "build" : "choose" === mm[1] ? "openJournal" : null
      }(am, null === Rm ? null : Rm.id, lm), Nm = function() {
        const [mm, Hm] = (0, Am.useState)(null), [Um, dm] = (0, Am.useState)(!1);
        return (0, Pm.e)(RH, (() => {
          Hm(performance.now())
        })), (0, Am.useEffect)((() => {
          if (null === mm) return;
          const Hm = window.setTimeout((() => {
              dm(!0)
            }), Pd),
            Um = window.setTimeout((() => {
              dm(!1)
            }), 7500);
          return () => {
            window.clearTimeout(Hm), window.clearTimeout(Um)
          }
        }), [mm]), Um
      }() && !lm.hudHidden && !lm.covered && !lm.journalOpen && null === lm.placing, [sm, pm] = (0, Am.useState)(!1);
      (0, Am.useEffect)((() => {
        lm.journalOpen && pm(!0)
      }), [lm.journalOpen]);
      const [Mm, Qm] = (0, Am.useState)(null), [qm, cm] = (0, Am.useState)(null), [Xm, tm] = (0, Am.useState)(null), jm = (0, Am.useMemo)((() => ({
        hint: Im,
        journalRef: Qm,
        placementCardRef: cm,
        buildRef: tm
      })), [Im]), Zm = "plot" === km[0] && "own" === km[5], Cm = bm && !sm && Zm ? {
        onSkip: Um.skip
      } : null;
      return (0, Jm.jsxs)(Km.Provider, {
        value: jm,
        children: [Dm, "openJournal" === Im && null !== Mm && (0, Jm.jsx)(KH, {
          target: Mm,
          placement: "left",
          spotlight: Cm,
          children: bm ? hm("plotsGame:guideOpenJournal") : hm("plotsGame:guideOpenJournalKeys", {
            key: (0, Lm.m)(um)
          })
        }), "placeSpot" === Im && null !== qm && (0, Jm.jsxs)(Jm.Fragment, {
          children: [bm && (0, Jm.jsx)(XH, {}), (0, Jm.jsx)(KH, {
            target: qm,
            placement: "top",
            children: hm(bm ? "plotsGame:guidePlaceSpotTouch" : "plotsGame:guidePlaceSpotMouse")
          })]
        }), "placeBuild" === Im && null !== Xm && null !== qm && (0, Jm.jsx)(KH, {
          target: bm ? Xm : qm,
          placement: "top",
          children: hm(bm ? "plotsGame:guidePlaceBuildTouch" : "plotsGame:guidePlaceBuildMouse")
        }), "build" === Im && null !== Rm && (0, Jm.jsx)(cH, {
          progress: Rm,
          guide: Um
        }), Nm && null !== Mm && (0, Jm.jsx)(KH, {
          target: Mm,
          placement: "left",
          children: hm("plotsGame:guideMoreBuilds")
        })]
      })
    }
    var Fd = Um(66236),
      hd = Um(66243);
    class bd {
      constructor(mm, Hm, Um) {
        this.api = mm, this.localPlayerId = Hm, this.nextCell = Um, this.hand = null, this.skip = () => {
          this.api.sendMessageToServer("plotsGuideSkip", null)
        }, this.bindHand = mm => {
          this.hand = mm
        }
      }
      afterRender(mm) {
        const Hm = this.hand;
        if (null === Hm) return;
        const Um = this.nextCell.get();
        if (null === Um) return void(0, Fd.d)(Hm, !0);
        const dm = (0, hd.b)(Hm, mm, this.api.getPositionView(this.localPlayerId), Um, 1, 40);
        null !== dm && (0, Fd.b)(Hm, Math.round(100 * dm.x) / 100, Math.round(100 * dm.y) / 100)
      }
    }
    var kd = Um(1946),
      Rd = Um(7639),
      ld = Um(1140);
    const Id = {
        farm_hut: Um.p + "static/media/farm_hut.6896d8a2c96c4aa7f2fd.webp",
        farm_house: Um.p + "static/media/farm_house.cec7df65d0fe7e2bda7f.webp",
        farm_barn: Um.p + "static/media/farm_barn.be0d2b53d8dee46c2a20.webp",
        rusticHome_tent: Um.p + "static/media/rusticHome_tent.e0c857b94eb15660ffce.webp",
        rusticHome_cabin: Um.p + "static/media/rusticHome_cabin.d6d2030fc12c0f2f3bdd.webp",
        rusticHome_house: Um.p + "static/media/rusticHome_house.4e3af79cf97326dfd0f6.webp",
        market_stand: Um.p + "static/media/market_stand.945ed55a5fced389f3f2.webp",
        market_stall: Um.p + "static/media/market_stall.9a562807f9dff591618a.webp",
        market_shop: Um.p + "static/media/market_shop.190d8a0a0ea37a0db19e.webp",
        castle_wall: Um.p + "static/media/castle_wall.a836dd2c0361ad566caa.webp",
        castle_gate: Um.p + "static/media/castle_gate.84f01ebbd69b2fa991ce.webp",
        castle_tower: Um.p + "static/media/castle_tower.f93382e3a0eeb3089817.webp"
      },
      Nd = ["plotsGame:guideEffortQuick", "plotsGame:guideEffortMedium", "plotsGame:guideEffortBigger"],
      sd = ["market_stand", "rusticHome_tent", "farm_hut"].map((mm => ({
        id: mm,
        blocks: PH(mm, 0).cells.length
      }))).sort(((mm, Hm) => mm.blocks - Hm.blocks)).map(((mm, Hm) => ({
        ...mm,
        effortKey: Nd[Hm]
      })));

    function pd(mm) {
      let {
        onBuild: Hm
      } = mm;
      const {
        t: Um
      } = (0, Fm.I)();
      return (0, Jm.jsx)("div", {
        className: "PlotsJournalBookPages PlotsGuideChooserCover",
        children: (0, Jm.jsxs)("div", {
          className: "PlotsGuideChooser",
          children: [(0, Jm.jsx)("h3", {
            className: "PlotsGuideChooserTitle",
            children: Um("plotsGame:guidePickTitle")
          }), (0, Jm.jsxs)("p", {
            className: "PlotsGuideChooserNote",
            children: [(0, Jm.jsx)("img", {
              src: NH,
              alt: "",
              draggable: !1
            }), Um("plotsGame:guidePickNote")]
          }), (0, Jm.jsx)("div", {
            className: "PlotsGuideChooserStarters",
            children: sd.map((mm => {
              let {
                id: dm,
                blocks: xm,
                effortKey: Am
              } = mm;
              return (0, Jm.jsxs)("article", {
                className: "PlotsGuideStarter",
                children: [(0, Jm.jsx)("button", {
                  type: "button",
                  className: "PlotsGuideStarterSketch",
                  tabIndex: -1,
                  "aria-hidden": !0,
                  "data-pad-ignore": !0,
                  onClick: () => {
                    Hm(dm)
                  },
                  children: (0, Jm.jsx)("img", {
                    src: Id[dm],
                    alt: "",
                    draggable: !1
                  })
                }), (0, Jm.jsxs)("div", {
                  className: "PlotsGuideStarterInfo",
                  children: [(0, Jm.jsxs)("span", {
                    className: "PlotsGuideStarterText",
                    children: [(0, Jm.jsx)("span", {
                      className: "PlotsGuideStarterName",
                      children: Um(tm(dm).displayName.translationKey)
                    }), (0, Jm.jsx)("span", {
                      className: "PlotsGuideStarterEffort",
                      children: Um(Am)
                    }), (0, Jm.jsx)("span", {
                      className: "PlotsGuideStarterBlocks",
                      children: Um("plotsGame:journalBlocks", {
                        blocks: String(xm)
                      })
                    })]
                  }), (0, Jm.jsx)(kd.h, {
                    onClick: () => {
                      Hm(dm)
                    },
                    children: Um("plotsGame:placementBuild")
                  })]
                })]
              }, dm)
            }))
          })]
        })
      })
    }

    function Md(mm) {
      let {
        direction: Hm,
        disabled: Um,
        onTurn: dm
      } = mm;
      const {
        t: xm
      } = (0, Fm.I)();
      return (0, Jm.jsx)("div", {
        className: bm()("PlotsJournalArrow", Hm),
        children: (0, Jm.jsx)(kd.d, {
          disabled: Um,
          ariaLabel: xm("Forward" === Hm ? "plotsGame:journalNextPage" : "plotsGame:journalPreviousPage"),
          onClick: () => {
            dm(Hm)
          },
          children: (0, Jm.jsx)(lm.d, {
            name: "angle-up"
          })
        })
      })
    }
    var Kd = Um(6311);
    const Qd = {
      small: "plotsGame:journalTierSmall",
      medium: "plotsGame:journalTierMedium",
      large: "plotsGame:journalTierLarge"
    };

    function qd(mm) {
      let {
        page: Hm,
        building: Um,
        onBuild: dm,
        onPutAway: xm
      } = mm;
      const {
        t: Am
      } = (0, Fm.I)(), {
        displayName: Dm,
        tier: Bm
      } = tm(Hm.id), Pm = PH(Hm.id, 0).cells.length, Lm = "locked" === Hm.state, hm = Um ? kd.d : kd.h;
      return (0, Jm.jsxs)("article", {
        className: bm()("PlotsJournalPage", {
          Locked: Lm
        }),
        children: [(0, Jm.jsx)("h3", {
          className: "PlotsJournalPageName",
          children: Am(Dm.translationKey)
        }), (0, Jm.jsxs)("div", {
          className: "PlotsJournalPageMeta",
          children: [Am(Qd[Bm]), " \xb7 ", Am("plotsGame:journalBlocks", {
            blocks: String(Pm)
          })]
        }), (0, Jm.jsxs)("div", {
          className: "PlotsJournalSketch",
          children: [Xm.map((mm => (0, Jm.jsx)("img", {
            className: bm()({
              Shown: mm === Hm.id
            }),
            src: Id[mm],
            alt: "",
            draggable: !1
          }, mm))), "completed" === Hm.state && (0, Jm.jsx)("span", {
            className: "PlotsJournalStamp",
            children: Am("plotsGame:journalBuilt")
          }), Lm && (0, Jm.jsx)("span", {
            className: "PlotsJournalLock",
            children: (0, Jm.jsx)(lm.d, {
              name: "lock"
            })
          })]
        }), null !== Hm.note && (0, Jm.jsx)("p", {
          className: "PlotsJournalNote",
          children: Am(Hm.note)
        }), (0, Jm.jsxs)("div", {
          className: "PlotsJournalPageAction",
          children: ["locked" === Hm.state && (0, Jm.jsx)("p", {
            className: "PlotsJournalHint",
            children: Am("plotsGame:journalLocked", {
              name: Am(tm(Hm.unlockedBy).displayName.translationKey)
            })
          }), Hm.active && (0, Jm.jsxs)(Jm.Fragment, {
            children: [(0, Jm.jsx)("p", {
              className: "PlotsJournalHint Building",
              children: Am("plotsGame:journalBuilding")
            }), (0, Jm.jsx)(kd.e, {
              onClick: xm,
              children: Am("plotsGame:journalPutAway")
            })]
          }), !Lm && !Hm.active && (0, Jm.jsx)(hm, {
            onClick: () => {
              dm(Hm.id)
            },
            children: Am("plotsGame:placementBuild")
          })]
        })]
      })
    }

    function cd(mm) {
      let {
        className: Hm,
        page: Um,
        hidden: dm,
        building: xm,
        journal: Dm
      } = mm;
      const Bm = (0, Am.useRef)(null);
      return (0, Kd.e)(Bm, dm), (0, Jm.jsxs)("div", {
        ref: Bm,
        className: bm()("PlotsJournalSide", Hm),
        children: [void 0 !== Um && (0, Jm.jsx)(qd, {
          page: Um,
          building: xm,
          onBuild: Dm.build,
          onPutAway: Dm.putAway
        }), void 0 === Um && (0, Jm.jsx)("div", {
          className: "PlotsJournalPage"
        })]
      })
    }
    var vd = Um(2658);

    function Xd(mm) {
      return Math.cos((0, vd.i)(mm))
    }

    function td(mm) {
      return (0, vd.v)(Math.acos(XU.d.clamp(mm, -1, 1)))
    }

    function jd(mm, Hm, Um, dm, xm) {
      const Am = Math.abs(Hm - mm),
        Dm = (0, vd.v)(xm / (Um * Math.abs(Math.sin((0, vd.i)(mm))))),
        Bm = 450 * Math.min(1, Am / dm),
        Pm = Dm > 0 ? 3 * Am / Dm : 1 / 0;
      return Math.round(Math.max(120, Math.min(Bm, Pm)))
    }
    class Zd {
      constructor() {
        this.samples = []
      }
      add(mm, Hm) {
        for (this.samples.push({
            x: mm,
            at: Hm
          }); Hm - this.samples[0].at > 100;) this.samples.shift()
      }
      get() {
        const mm = this.samples[0],
          Hm = this.samples[this.samples.length - 1];
        return Hm.at > mm.at ? (Hm.x - mm.x) / (Hm.at - mm.at) : 0
      }
    }
    var Cd = Um(3805);

    function nd(mm) {
      return td(new DOMMatrixReadOnly(getComputedStyle(mm).transform).m11)
    }

    function od(mm, Hm) {
      mm.style.transform = `rotateY(${-Hm}deg)`, mm.classList.add("Turning")
    }

    function zd(mm, Hm, Um) {
      const [dm, xm] = (0, Am.useState)(Um), Dm = (0, Am.useRef)(null), Bm = (0, Am.useRef)(null), Pm = (0, Am.useRef)({
        Forward: null,
        Back: null
      }), Lm = Hm ? 2 : 1, Fm = Hm ? 180 : 90, hm = dm - dm % Lm, bm = hm > 0, am = hm + Lm < mm, km = (0, Am.useCallback)((() => {
        const mm = Bm.current;
        return null === mm ? hm : (Bm.current = null, mm.animation.cancel(), (Hm = Pm.current[mm.direction]).style.transform = "", Hm.classList.remove("Turning"), null === mm.next ? hm : (xm(mm.next), mm.next));
        var Hm
      }), [hm]), Rm = (0, Am.useCallback)(((mm, Hm, Um, dm) => {
        const xm = Pm.current[mm],
          Am = nd(xm),
          Dm = Hm === ("Forward" === mm) ? Fm : 0;
        od(xm, Dm);
        const hm = xm.animate([{
          transform: `rotateY(${-Am}deg)`
        }, {
          transform: `rotateY(${-Dm}deg)`
        }], {
          duration: (0, Cd.c)() ? 0 : jd(Am, Dm, xm.offsetWidth, Fm, Dm > Am ? -Um : Um),
          easing: "cubic-bezier(0.25, 0.75, 0.5, 1)"
        });
        Bm.current = {
          direction: mm,
          animation: hm,
          next: Hm ? dm + ("Forward" === mm ? Lm : -Lm) : null
        }, hm.onfinish = () => {
          var mm;
          (null === (mm = Bm.current) || void 0 === mm ? void 0 : mm.animation) === hm && km()
        }
      }), [Lm, Fm, km]), lm = (0, Am.useCallback)((Hm => {
        if (null !== Dm.current) return;
        const Um = km();
        ("Forward" === Hm ? Um + Lm < mm : Um > 0) && Rm(Hm, !0, 0, Um)
      }), [km, Rm, Lm, mm]);
      (0, Am.useEffect)((() => () => {
        var mm;
        null === (mm = Bm.current) || void 0 === mm || mm.animation.cancel()
      }), []), (0, Am.useEffect)((() => {
        const mm = mm => {
          var Hm;
          mm.pointerId !== (null === (Hm = Dm.current) || void 0 === Hm ? void 0 : Hm.pointerId) || Dm.current.following || (Dm.current = null)
        };
        return window.addEventListener("pointerup", mm), () => {
          window.removeEventListener("pointerup", mm)
        }
      }), []);
      const Im = (mm, Hm, Um) => {
          const dm = function(mm, Hm, Um, dm) {
            return (mm < 0 ? Um : dm) ? XU.d.clampAbs(mm, Hm) : Math.sign(mm) * Hm * (1 - 1 / (.55 * Math.abs(mm) / Hm + 1))
          }(mm.base + Um, Lm * mm.width, am, bm);
          return "Forward" === Hm ? Math.min(dm, 0) : Math.max(dm, 0)
        },
        Nm = (mm, Hm) => {
          const Um = Dm.current;
          if (Dm.current = null, null === Um.direction) return;
          Um.speed.add(mm, Hm);
          const dm = Um.speed.get(),
            xm = Im(Um, Um.direction, mm - Um.x);
          Rm(Um.direction, null !== function(mm, Hm, Um, dm, xm) {
            if (Math.abs(Hm) >= .3 ? Math.sign(Hm) !== Math.sign(mm) : Math.abs(mm) < .5 * Um) return null;
            const Am = mm < 0 ? "Forward" : "Back";
            return ("Forward" === Am ? dm : xm) ? Am : null
          }(xm, dm, Lm * Um.width, am, bm), dm, hm)
        },
        sm = {
          onPointerDown: mm => {
            var Hm;
            if (!mm.isPrimary || 0 !== mm.button || null !== Bm.current && null !== mm.target.closest("button")) return;
            const Um = new Zd;
            Um.add(mm.clientX, mm.timeStamp);
            const dm = Pm.current.Forward.offsetWidth,
              xm = Bm.current;
            Bm.current = null;
            let Am = 0;
            if (null !== xm) {
              const Hm = Pm.current[xm.direction],
                Um = nd(Hm);
              xm.animation.cancel(), od(Hm, Um), Am = function(mm, Hm, Um, dm) {
                return (mm < 0 ? Um : dm) ? mm : Math.sign(mm) * Hm * (1 / (1 - Math.min(Math.abs(mm) / Hm, .99)) - 1) / .55
              }(function(mm, Hm, Um, dm) {
                return Um * (Xd(Hm) - Xd("Forward" === mm ? 0 : dm))
              }(xm.direction, Um, dm, Fm), Lm * dm, am, bm), mm.currentTarget.setPointerCapture(mm.pointerId)
            }
            Dm.current = {
              pointerId: mm.pointerId,
              x: mm.clientX,
              y: mm.clientY,
              base: Am,
              width: dm,
              following: null !== xm,
              direction: null !== (Hm = null === xm || void 0 === xm ? void 0 : xm.direction) && void 0 !== Hm ? Hm : null,
              speed: Um
            }
          },
          onPointerMove: mm => {
            const Hm = Dm.current;
            if (null === Hm || mm.pointerId !== Hm.pointerId) return;
            if (0 === mm.buttons) return void Nm(mm.clientX, mm.timeStamp);
            const Um = mm.clientX - Hm.x;
            !Hm.following && function(mm, Hm) {
              return Math.abs(mm) > 8 && Math.abs(mm) > Math.abs(Hm)
            }(Um, mm.clientY - Hm.y) && (Hm.following = !0, Hm.direction = Um < 0 ? "Forward" : "Back", mm.currentTarget.setPointerCapture(mm.pointerId)), null !== Hm.direction && (Hm.speed.add(mm.clientX, mm.timeStamp), od(Pm.current[Hm.direction], function(mm, Hm, Um, dm) {
              const xm = Um * Xd("Forward" === mm ? 0 : dm) + Hm;
              return XU.d.clamp(td(xm / Um), 0, dm)
            }(Hm.direction, Im(Hm, Hm.direction, Um), Hm.width, Fm)))
          },
          onPointerUp: mm => {
            var Hm;
            mm.pointerId === (null === (Hm = Dm.current) || void 0 === Hm ? void 0 : Hm.pointerId) && Nm(mm.clientX, mm.timeStamp)
          },
          onPointerCancel: mm => {
            const Hm = Dm.current;
            mm.pointerId === (null === Hm || void 0 === Hm ? void 0 : Hm.pointerId) && (Dm.current = null, null !== Hm.direction && Rm(Hm.direction, !1, 0, hm))
          }
        };
      return {
        first: hm,
        step: Lm,
        canGoBack: bm,
        canGoForward: am,
        turnPage: lm,
        leaves: Pm,
        pagesHandlers: sm
      }
    }

    function Jd(mm, Hm) {
      return mm > Hm && mm >= 600
    }

    function ud(mm) {
      let {
        journal: Hm,
        hud: Um,
        guide: dm
      } = mm;
      const {
        t: xm
      } = (0, Fm.I)(), Bm = (0, Pm.h)(om, Hm.getPages()), Lm = (0, Pm.h)(kH, Um.getGuide()), hm = Bm.find((mm => mm.active)), am = (km = Lm, Rm = void 0 === hm ? null : hm.id, "active" === km[0] && null === Rm);
      var km, Rm;
      const lm = (0, ld.l)(Jd),
        {
          first: Im,
          step: Nm,
          canGoBack: Mm,
          canGoForward: Km,
          turnPage: Qm,
          leaves: qm,
          pagesHandlers: cm
        } = zd(Bm.length, lm, (() => function(mm) {
          const Hm = mm.findIndex((mm => mm.active));
          return -1 !== Hm ? Hm : Math.max(0, mm.findIndex((mm => "open" === mm.state)))
        }(Bm)));
      (0, Am.useEffect)((() => {
        Hm.onOpened()
      }), [Hm]), (0, sm.c)((mm => !am && ("ArrowLeft" === mm.code || "ArrowRight" === mm.code) && !(0, pm.isTypingInInput)()), (mm => {
        mm.stopPropagation(), Qm("ArrowLeft" === mm.code ? "Back" : "Forward")
      }));
      const Xm = void 0 !== hm,
        tm = (mm, Um, dm) => (0, Jm.jsx)(cd, {
          className: mm,
          page: Um >= 0 && Um < Bm.length ? Bm[Um] : void 0,
          hidden: dm,
          building: Xm,
          journal: Hm
        });
      return (0, Jm.jsx)(Rd.d, {
        close: Dm.p,
        togglePointerLock: !1,
        className: "PlotsJournalOverlay",
        closeClassnameList: ["PlotsJournal", "PlotsJournalArrow"],
        children: (0, Jm.jsxs)("section", {
          className: bm()("PlotsJournal", {
            Spread: lm
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": xm("plotsGame:journalTitle"),
          children: [(0, Jm.jsx)(kd.f, {
            className: "PlotsJournalClose",
            onClick: Dm.p
          }), "active" === Lm[0] && (0, Jm.jsx)(MH, {
            className: "PlotsJournalGuideSkip",
            onSkip: dm.skip
          }), am && (0, Jm.jsx)(pd, {
            onBuild: Hm.build
          }), !am && (0, Jm.jsx)(Md, {
            direction: "Back",
            disabled: !Mm,
            onTurn: Qm
          }), (0, Jm.jsx)("div", {
            hidden: am,
            className: "PlotsJournalBookPages",
            ...cm,
            children: (0, Jm.jsxs)("div", {
              className: "PlotsJournalSheet",
              children: [lm && tm("Left", Im - 2, !0), tm("Right", Im + 2 * Nm - 1, !0), (0, Jm.jsxs)("div", {
                ref: mm => {
                  qm.current.Back = mm
                },
                className: "PlotsJournalLeaf Back",
                children: [tm("Recto", Im - 1, !0), lm && tm("Verso", Im, !1)]
              }), (0, Jm.jsxs)("div", {
                ref: mm => {
                  qm.current.Forward = mm
                },
                className: "PlotsJournalLeaf Forward",
                children: [tm("Recto", Im + Nm - 1, !1), lm && tm("Verso", Im + Nm, !0)]
              })]
            })
          }), !am && (0, Jm.jsx)(Md, {
            direction: "Forward",
            disabled: !Km,
            onTurn: Qm
          })]
        })
      })
    }

    function Td(mm, Hm, Um, dm, xm) {
      const Am = Math.hypot(...Hm.dir);
      if (!Number.isFinite(Am) || 0 === Am) return -1;
      const {
        from: Dm,
        reach: Bm,
        solid: Pm
      } = Hm, Lm = [Hm.dir[0] / Am, Hm.dir[1] / Am, Hm.dir[2] / Am], Fm = null === Pm ? Bm : Math.min(Bm, function(mm, Hm, Um) {
        const dm = ed(mm, Hm, Um);
        if (dm !== 1 / 0) return dm;
        return (Um[0] + .5 - mm[0]) * Hm[0] + (Um[1] + .5 - mm[1]) * Hm[1] + (Um[2] + .5 - mm[2]) * Hm[2]
      }(Dm, Lm, Pm) + .75);
      let hm = -1,
        bm = 1 / 0,
        am = 1 / 0;
      for (let km = 0; km < mm.length; km += 4) {
        const Hm = [mm[km], mm[km + 1], mm[km + 2]],
          Am = xm(km) ? Bm : Fm;
        let Pm = -1,
          Rm = ed(Dm, Lm, Hm);
        if (Rm > Am) {
          const mm = [Hm[0] + .5 - Dm[0], Hm[1] + .5 - Dm[1], Hm[2] + .5 - Dm[2]];
          if (Rm = mm[0] * Lm[0] + mm[1] * Lm[1] + mm[2] * Lm[2], Rm <= 0 || Rm > Am) continue;
          if (Pm = Math.hypot(mm[0] - Rm * Lm[0], mm[1] - Rm * Lm[1], mm[2] - Rm * Lm[2]), Pm > .7 || !dm(km)) continue
        }(Pm < bm || Pm === bm && Rm < am) && Um(km) && (hm = km, bm = Pm, am = Rm)
      }
      return hm
    }

    function ed(mm, Hm, Um) {
      let dm = 0,
        xm = 1 / 0;
      for (let Am = 0; Am < 3; Am++) {
        const Dm = Um[Am] - mm[Am];
        if (0 === Hm[Am]) {
          if (Dm > 0 || Dm + 1 < 0) return 1 / 0;
          continue
        }
        const Bm = Dm / Hm[Am],
          Pm = (Dm + 1) / Hm[Am];
        dm = Math.max(dm, Math.min(Bm, Pm)), xm = Math.min(xm, Math.max(Bm, Pm))
      }
      return dm <= xm ? dm : 1 / 0
    }
    var Sd = Um(43365),
      rd = Um(66060),
      gd = Um(66069);
    const yd = [1, 1, 1];
    class Ed {
      constructor(mm) {
        this.api = mm, this.meshes = null, this.shown = null
      }
      show(mm) {
        if (!(0, Sd.d)(mm, this.shown))
          if (this.shown = null === mm ? null : [mm[0], mm[1], mm[2]], null !== this.meshes)
            for (const Hm of this.meshes) this.api.setGameMesh(Hm, null === mm ? {
              visible: !1
            } : {
              anchor: mm,
              visible: !0
            });
          else if (null !== mm) {
          const Hm = [rd.e, rd.e, rd.e, 0, 0, 0];
          this.meshes = [this.build([Hm], rd.f, mm), this.build((0, rd.d)(), rd.k, mm)]
        }
      }
      dispose() {
        for (const Hm of null !== (mm = this.meshes) && void 0 !== mm ? mm : []) {
          var mm;
          this.api.disposeGameMesh(Hm)
        }
        this.meshes = null, this.shown = null
      }
      build(mm, Hm, Um) {
        return (0, gd.l)(this.api, mm, {
          rgb: yd,
          alpha: Hm,
          onTop: !0
        }, Um)
      }
    }

    function Vd(mm, Hm) {
      const Um = gU.h.kk / 2;
      return mm[0] < Hm[0] + Um && mm[0] + 1 > Hm[0] - Um && mm[1] < Hm[1] + gU.h.Rk && mm[1] + 1 > Hm[1] && mm[2] < Hm[2] + Um && mm[2] + 1 > Hm[2] - Um
    }

    function Wd(mm, Hm) {
      return mm.getClientOption(Hm, "blockReach") + 1
    }
    class Od {
      constructor(mm, Hm, Um) {
        this.api = mm, this.localPlayerId = Hm, this.foreseen = Um, this.cells = [], this.playerCells = [], this.next = null
      }
      get() {
        return this.next
      }
      setCells(mm) {
        this.cells = mm
      }
      playerMoved() {
        return fd(this.api.getPositionView(this.localPlayerId)).some(((mm, Hm) => mm !== this.playerCells[Hm]))
      }
      Mk(mm) {
        const Hm = this.api.getPositionView(this.localPlayerId);
        return this.playerCells.splice(0, 1 / 0, ...fd(Hm)), this.next = this.pickFrom(null === mm ? [Hm[0], Hm[1] + 1, Hm[2]] : (0, Sd.c)(mm), (() => !1)), this.next
      }
      pickFrom(mm, Hm) {
        const Um = this.api.getPositionView(this.localPlayerId),
          dm = [Um[0], Um[1] + gU.h.Rk * gU.h.playerEyeToHeightRatio, Um[2]],
          xm = Wd(this.api, this.localPlayerId),
          {
            cells: Am
          } = this,
          Dm = mm => [Am[mm], Am[mm + 1], Am[mm + 2]],
          Bm = function(mm, Hm, Um, dm, xm, Am) {
            let Dm = -1,
              Bm = -1,
              Pm = 1 / 0;
            for (let Lm = 0; Lm < mm.length; Lm += Hm) {
              const Hm = (Am(Lm) ? 2 : 0) + (dm(Lm) ? 1 : 0);
              if (Hm < Bm || xm(Lm)) continue;
              const Fm = (mm[Lm] + .5 - Um[0]) ** 2 + (mm[Lm + 1] + .5 - Um[1]) ** 2 + (mm[Lm + 2] + .5 - Um[2]) ** 2;
              (Hm > Bm || Fm < Pm) && (Dm = Lm, Bm = Hm, Pm = Fm)
            }
            return Dm
          }(Am, 4, mm, (mm => 1 === Am[mm + 3]), (mm => {
            const dm = Dm(mm);
            return Vd(dm, Um) || this.foreseen.has(dm.join()) || Hm(dm)
          }), (mm => function(mm, Hm, Um) {
            return (Hm[0] + .5 - mm[0]) ** 2 + (Hm[1] + .5 - mm[1]) ** 2 + (Hm[2] + .5 - mm[2]) ** 2 <= Um ** 2
          }(dm, Dm(mm), xm)));
        return -1 === Bm ? null : Dm(Bm)
      }
    }

    function fd(mm) {
      let [Hm, Um, dm] = mm;
      const xm = gU.h.kk / 2;
      return [Math.floor(Hm), Math.floor(Um), Math.floor(dm), Math.floor(Hm - xm), Math.floor(Hm + xm), Math.floor(Um + gU.h.Rk), Math.floor(dm - xm), Math.floor(dm + xm)]
    }
    class Gd {
      constructor(mm, Hm, Um) {
        this.api = mm, this.localPlayerId = Hm, this.pickNext = Um, this.turning = null, this.pending = null, this.lastFillMs = -1 / 0, this.tap = null, this.heading = [0, 1]
      }
      look(mm) {
        const [Hm, , Um] = mm.cameraDirection, dm = Math.hypot(Hm, Um);
        dm > .001 && (this.heading = [Hm / dm, Um / dm])
      }
      tapped(mm, Hm, Um) {
        const dm = Wd(this.api, this.localPlayerId),
          {
            origin: xm,
            direction: Am
          } = this.api.getActionRay(),
          Dm = [...xm],
          Bm = [
            [Dm, [Dm[0] + Am[0] * dm, Dm[1] + Am[1] * dm, Dm[2] + Am[2] * dm]]
          ];
        null !== mm && Bm.push([Dm, (0, Sd.c)(mm)]), this.tap = {
          lines: Bm,
          next: Hm,
          ms: Um
        }
      }
      filled(mm, Hm) {
        this.tap = null, this.turnFrom(mm, Hm), this.retry(Hm)
      }
      arrived(mm, Hm) {
        const {
          tap: Um
        } = this;
        if (null === Um || Hm - Um.ms > 1500) return null;
        const dm = (0, Sd.c)(mm);
        return (0, Sd.d)(Um.next, mm) || Um.lines.some((mm => {
          let [Hm, Um] = mm;
          return function(mm, Hm, Um) {
            const dm = [Um[0] - Hm[0], Um[1] - Hm[1], Um[2] - Hm[2]],
              xm = [mm[0] - Hm[0], mm[1] - Hm[1], mm[2] - Hm[2]],
              Am = dm[0] ** 2 + dm[1] ** 2 + dm[2] ** 2,
              Dm = 0 === Am ? 0 : Math.min(1, Math.max(0, (xm[0] * dm[0] + xm[1] * dm[1] + xm[2] * dm[2]) / Am));
            return Math.hypot(xm[0] - dm[0] * Dm, xm[1] - dm[1] * Dm, xm[2] - dm[2] * Dm)
          }(dm, Hm, Um) <= .9
        })) ? (this.tap = null, this.turnFrom(mm, Hm), Um.ms) : null
      }
      turnFrom(mm, Hm) {
        this.pending = {
          from: mm,
          ms: Hm,
          turnMs: Math.max(50, Math.min(250, Hm - this.lastFillMs))
        }, this.lastFillMs = Hm
      }
      retry(mm) {
        const {
          pending: Hm
        } = this;
        if (null === Hm) return;
        if (mm - Hm.ms > 1500) return void(this.pending = null);
        const Um = this.pickNext((0, Sd.c)(Hm.from), (mm => (0, Sd.d)(mm, Hm.from)));
        if (null === Um) return;
        this.pending = null;
        const {
          turning: dm
        } = this;
        if (null !== dm && mm < dm.endMs && (0, Sd.d)(dm.to, Um)) return;
        const xm = this.api.getActionRay().origin,
          Am = [Um[0] + .5 - xm[0], Um[1] + .5 - xm[1], Um[2] + .5 - xm[2]],
          Dm = Math.hypot(Am[0], Am[2]);
        if (Dm < .3) {
          const mm = Math.max(Dm, .001);
          Am[0] = this.heading[0] * mm, Am[2] = this.heading[1] * mm
        }
        this.api.turnCamera(Am, Hm.turnMs), this.turning = {
          to: Um,
          endMs: mm + Hm.turnMs
        }
      }
    }
    class wd {
      constructor(mm, Hm, Um, dm) {
        this.api = mm, this.localPlayerId = Hm, this.juice = Um, this.tracker = dm, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this.lastFilled = null, this.lastSeenFilled = null, this.aimed = null, this.altMs = null, this.pressFilled = !1, this.foreseen = new Map, this.turn = void 0, this.nextCell = void 0, this.chunkWatch = void 0, this.meshes = void 0, this.outline = void 0, this.chunkWatch = new yU(mm), this.meshes = new EU.p(mm), this.outline = new Ed(mm), this.nextCell = new Od(mm, Hm, this.foreseen), this.turn = new Gd(mm, Hm, ((mm, Hm) => this.nextCell.pickFrom(mm, Hm)))
      }
      ab(mm) {
        const Hm = "active" === mm[0] ? `${mm[1]}|${mm[3]}|${mm[4]}|${mm[5]}|${mm[6]}` : "";
        if ("active" !== mm[0]) "built" === mm[0] && "" !== this.blueprint && this.finishLayer(1 / 0), this.ghostCells = [], this.palette = [], this.occupiedCells = [];
        else {
          const [, , , , , , , Um, dm, xm, Am] = mm;
          Hm !== this.blueprint ? (this.layerCells.clear(), this.topLayerY = Um) : Um === this.layerY ? this.burstUnlisted(dm) : Um > this.layerY && this.finishLayer(Um), this.layerY = Um, this.layerCells.has(Um) || this.layerCells.set(Um, dm.filter(Yd)), this.ghostCells = dm, this.palette = xm, this.occupiedCells = Am
        }
        Hm !== this.blueprint && (this.tracker.show("active" === mm[0] && mm[2] ? {
          id: mm[1],
          y: mm[4]
        } : null), this.blueprint = Hm, this.open.clear(), this.foreseen.clear(), this.lastFilled = null, this.lastSeenFilled = null), this.blockIds = this.palette.map((mm => this.api.blockNameToBlockId(mm))), this.chunkWatch.watch([...this.ghostCells.filter(Yd), ...this.occupiedCells]), this.refresh()
      }
      finishLayer(mm) {
        this.burstUnlisted([]), mm > this.topLayerY && (this.juice.layerDone(this.layerCells.get(this.topLayerY)), this.topLayerY = mm)
      }
      Rb() {
        if (this.chunkWatch.changed()) return void this.refresh();
        const mm = performance.now();
        let Hm = !1;
        for (const [dm, xm] of this.foreseen) {
          var Um;
          if (mm - xm > 1e3) this.foreseen.delete(dm), Hm = !0, (null === (Um = this.lastFilled) || void 0 === Um ? void 0 : Um.join()) === dm && (this.lastFilled = this.lastSeenFilled)
        }(Hm || this.nextCell.playerMoved()) && this.showNext()
      }
      dispose() {
        this.meshes.dispose(), this.outline.dispose()
      }
      burstUnlisted(mm) {
        const Hm = new Set;
        for (let xm = 0; xm < mm.length; xm += 4) Hm.add(`${mm[xm]},${mm[xm+1]},${mm[xm+2]}`);
        const Um = [],
          {
            ghostCells: dm
          } = this;
        for (let xm = 0; xm < dm.length; xm += 4) {
          const mm = `${dm[xm]},${dm[xm+1]},${dm[xm+2]}`;
          !Hm.has(mm) && this.open.delete(mm) && Um.push(this.filledCell(xm))
        }
        this.burst(Um)
      }
      refresh() {
        const {
          ghostCells: mm,
          palette: Hm,
          occupiedCells: Um
        } = this, dm = new EU.o, xm = new Set, Am = [], Dm = [];
        let Bm = 0;
        for (let Pm = 0; Pm < mm.length; Pm += 4) {
          const [Um, Lm, Fm, hm] = [mm[Pm], mm[Pm + 1], mm[Pm + 2], mm[Pm + 3]], bm = this.api.getBlockId(Um, Lm, Fm), am = `${Um},${Lm},${Fm}`, km = uU(this.blockIds[hm], bm);
          !km && TU(bm) ? dm.add(Um, Lm, Fm, SU(Hm[hm]), EU.l, (0, rU.h)(Hm[hm])) : km ? this.open.has(am) && Am.push(this.filledCell(Pm)) : dm.add(Um, Lm, Fm, EU.h, EU.e), km || Bm++, !km && this.api.isBlockInLoadedChunk(Um, Lm, Fm) && (xm.add(am), Dm.push(Um, Lm, Fm, TU(bm) ? 0 : 1))
        }
        this.open = xm, this.nextCell.setCells(Dm), this.tracker.update(this.layerY, this.topLayerY, Bm);
        for (let Pm = 0; Pm < Um.length; Pm += 3) {
          const [mm, Hm, xm] = [Um[Pm], Um[Pm + 1], Um[Pm + 2]];
          TU(this.api.getBlockId(mm, Hm, xm)) || dm.add(mm, Hm, xm, EU.h, EU.e)
        }
        this.meshes.show(dm.toArray()), this.burst(Am), this.showNext(), this.turn.retry(performance.now())
      }
      burst(mm) {
        const Hm = performance.now(),
          Um = [];
        for (const [xm, Am, Dm] of mm) {
          const mm = [xm, Am, Dm];
          this.lastSeenFilled = mm, this.foreseen.delete(mm.join()) || Um.push(mm)
        }
        const dm = this.isHolding(Hm);
        for (const xm of Um) {
          if (this.lastFilled = xm, dm && this.pressFilled) {
            this.turn.filled(xm, Hm);
            continue
          }
          const mm = this.turn.arrived(xm, Hm);
          if (null !== mm) {
            this.pressFilled = dm;
            for (const [Hm, Um] of this.foreseen) Um <= mm && this.foreseen.delete(Hm)
          }
        }
        this.juice.filled(mm)
      }
      showNext() {
        var mm;
        this.outline.show(null !== (mm = this.aimed) && void 0 !== mm ? mm : this.nextCell.Mk(this.lastFilled))
      }
      afterRender(mm) {
        var Hm;
        this.turn.look(mm);
        const Um = this.api.getTargetedBlock();
        this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === Um ? null : Um.position), this.outline.show(null !== (Hm = this.aimed) && void 0 !== Hm ? Hm : this.nextCell.get())
      }
      isHolding(mm) {
        return null !== this.altMs && mm - this.altMs <= 500
      }
      attemptAltAction(mm) {
        const Hm = performance.now();
        if (this.isHolding(Hm) || (this.pressFilled = !1), this.altMs = Hm, this.pressFilled) return "preventPlacement";
        const Um = this.findAimed(mm);
        if (null !== Um) return this.foreseen.set(Um.join(), Hm), this.lastFilled = Um, this.aimed = null, this.showNext(), this.turn.filled(Um, Hm), this.pressFilled = !0, "preventPlacement";
        {
          const Um = this.nextCell.get();
          null !== Um && this.turn.tapped(mm, Um, Hm)
        }
      }
      holdPressOnEntity() {
        const mm = performance.now();
        this.pressFilled && this.isHolding(mm) && (this.altMs = mm)
      }
      findAimed(mm) {
        return function(mm, Hm, Um, dm, xm, Am, Dm) {
          const Bm = mm.uE(Hm),
            Pm = null === Bm || null === mm.blockNameToBlockId(Bm.name, !0) ? null : Bm.name,
            Lm = mm.getPositionView(Hm),
            {
              origin: Fm,
              direction: hm
            } = mm.getActionRay(),
            bm = Td(dm, {
              from: Fm,
              dir: hm,
              reach: Wd(mm, Hm),
              solid: Um
            }, (Hm => {
              const Um = [dm[Hm], dm[Hm + 1], dm[Hm + 2]];
              return !uU(xm[dm[Hm + 3]], mm.getBlockId(...Um)) && !Dm.has(Um.join()) && mm.isBlockInLoadedChunk(...Um) && !Vd(Um, Lm)
            }), (mm => null === Pm || Pm === eU(xm[dm[mm + 3]])), (mm => null !== Am && dm[mm] === Am[0] && dm[mm + 1] === Am[1] && dm[mm + 2] === Am[2]));
          return -1 === bm ? null : [dm[bm], dm[bm + 1], dm[bm + 2]]
        }(this.api, this.localPlayerId, mm, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
      }
      endPress() {
        this.altMs = null, this.pressFilled = !1
      }
      filledCell(mm) {
        const {
          ghostCells: Hm
        } = this, [Um, dm, xm] = SU(this.palette[Hm[mm + 3]]);
        return [Hm[mm], Hm[mm + 1], Hm[mm + 2], Um, dm, xm]
      }
    }

    function Yd(mm, Hm) {
      return Hm % 4 !== 3
    }
    class mx {
      constructor(mm) {
        this.api = mm, this.sent = !1
      }
      Rb() {
        this.sent || Bm.d.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendMessageToServer("plotsEntered", null))
      }
    }
    var Hx = Um(4714),
      Ux = Um(66039);

    function dx(mm, Hm, Um) {
      const dm = [255 * mm, 255 * Hm, 255 * Um],
        [xm, Am, Dm] = dm.map((mm => mm + .4 * (255 - mm)));
      return {
        texture: "square_particle",
        capacity: 48,
        minLifeTime: .3 / Ux.d,
        maxLifeTime: .55 / Ux.d,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        gravity: [0, -14 * Ux.d * Ux.d, 0],
        colorGradients: [{
          timeFraction: 0,
          minColor: [...dm, 1],
          maxColor: [xm, Am, Dm, 1]
        }, {
          timeFraction: 1,
          minColor: [...dm, 0],
          maxColor: [xm, Am, Dm, 0]
        }],
        blendMode: Hx.d.Standard
      }
    }
    const xx = {
      texture: "glint",
      mipmaps: !1,
      capacity: 96,
      minLifeTime: .5 / Ux.d,
      maxLifeTime: .9 / Ux.d,
      minSize: .15,
      maxSize: .3,
      minEmitPower: 1,
      maxEmitPower: 1,
      emitRate: 0,
      gravity: [0, 2 * Ux.d * Ux.d, 0],
      colorGradients: [{
        timeFraction: 0,
        minColor: [255, 224, 97, 1],
        maxColor: [255, 166, 38, 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }],
      blendMode: Hx.d.OneOne
    };
    class Ax {
      constructor(mm, Hm) {
        this.api = mm, this.localPlayerId = Hm, this.chips = new Map, this.sparkles = null, this.points = new Float32Array(384)
      }
      filled(mm) {
        if (this.api.particlesEnabled())
          for (const [Hm, Um, dm, xm, Am, Dm] of mm.slice(0, 3)) {
            const mm = `${xm},${Am},${Dm}`;
            let Bm = this.chips.get(mm);
            void 0 === Bm && (Bm = this.api.createParticles(dx(xm, Am, Dm), {
              pos: [Hm + .5, Um + .5, dm + .5]
            }), this.chips.set(mm, Bm));
            for (let Hm = 0; Hm < 8; Hm++) this.setPoint(Hm, .9 * (Math.random() - .5), .9 * (Math.random() - .5), .9 * (Math.random() - .5), 1.5 + 1.5 * Math.random());
            Bm.emitPoints([Hm + .5, Um + .5, dm + .5], this.points, 8)
          }
      }
      layerDone(mm) {
        this.api.playSound(this.localPlayerId, "magicAccent2", .7, 1.1);
        const Hm = mm.length / 3;
        if (0 === Hm || !this.api.particlesEnabled()) return;
        const Um = Math.min(Hm, 48),
          [dm, xm, Am] = [mm[0] + .5, mm[1] + 1, mm[2] + .5];
        let Dm = 0;
        for (let Bm = 0; Bm < Um; Bm++) {
          const Pm = 3 * Math.floor(Bm * Hm / Um);
          for (let Hm = 0; Hm < 2; Hm++) this.setPoint(Dm++, mm[Pm] + Math.random() - dm, mm[Pm + 1] + 1 - xm, mm[Pm + 2] + Math.random() - Am, .6 + .8 * Math.random())
        }
        this.sparkles ??= this.api.createParticles(xx, {
          pos: [dm, xm, Am]
        }), this.sparkles.emitPoints([dm, xm, Am], this.points, Dm)
      }
      dispose() {
        var mm;
        for (const Hm of this.chips.values()) Hm.stop();
        this.chips.clear(), null === (mm = this.sparkles) || void 0 === mm || mm.stop(), this.sparkles = null
      }
      setPoint(mm, Hm, Um, dm, xm) {
        const Am = 4 * mm;
        this.points[Am] = Hm, this.points[Am + 1] = Um, this.points[Am + 2] = dm, this.points[Am + 3] = xm
      }
    }
    const Dx = "SpecialAction1",
      Bx = "KeyY",
      Px = "KeyX";

    function Lx(mm) {
      let {
        placement: Hm
      } = mm;
      const Um = (0, Pm.h)(GU, Hm.getView()),
        {
          t: dm
        } = (0, Fm.I)(),
        {
          isTouchScreen: xm
        } = (0, Bm.l)(["isTouchScreen"]),
        Dm = (0, Am.useContext)(Km),
        hm = null !== Um,
        km = hm && !Um.blocked && !Um.waiting;
      if ((0, sm.c)((mm => hm && !mm.repeat && !(0, pm.isTypingInInput)() && !(0, am.o)() && !xm), (mm => {
          const Um = function(mm, Hm, Um) {
            if (mm === Px) return Hm.stop;
            if (mm === Bx) return Um ? Hm.build : hx;
            return Lm.A[Dx].includes(mm) ? Hm.rotate : null
          }(mm.code, Hm, km);
          null !== Um && (mm.stopPropagation(), Um())
        })), !hm) return null;
      let lm = xm ? "plotsGame:placementHintTouch" : "plotsGame:placementHint";
      return Um.blocked ? lm = "plotsGame:placementOffPlot" : Um.toClear > 0 ? lm = "plotsGame:placementClear" : "placeSpot" !== Dm.hint && "placeBuild" !== Dm.hint || (lm = null), (0, Jm.jsx)(Rm.c, {
        placement: "bottom",
        children: (0, Jm.jsxs)("div", {
          ref: Dm.placementCardRef,
          className: "PlotsPlacementCard",
          children: [(0, Jm.jsx)("div", {
            className: "PlotsPlacementCardTitle SmallTextBold",
            children: dm(tm(Um.id).displayName.translationKey)
          }), null !== lm && (0, Jm.jsx)("div", {
            className: bm()("PlotsPlacementCardHint SmallTextLight", {
              Nudge: Um.refusals > 0
            }),
            children: dm(lm)
          }, Um.refusals), (0, Jm.jsxs)("div", {
            className: "PlotsPlacementCardButtons",
            children: [(0, Jm.jsxs)(kd.d, {
              onClick: Hm.rotate,
              children: [(0, Jm.jsx)(Fx, {
                noaAction: Dx
              }), dm("plotsGame:placementRotate")]
            }), (0, Jm.jsxs)(kd.N, {
              onClick: Hm.stop,
              children: [(0, Jm.jsx)(Fx, {
                keyCode: Px
              }), dm("general:cancel")]
            }), (0, Jm.jsx)("span", {
              ref: Dm.buildRef,
              className: bm()("PlotsPlacementBuild", {
                Pulse: "placeBuild" === Dm.hint && km && xm
              }),
              children: (0, Jm.jsxs)(kd.h, {
                disabled: !km,
                onClick: Hm.build,
                children: [(0, Jm.jsx)(Fx, {
                  keyCode: Bx
                }), dm("plotsGame:placementBuild")]
              })
            })]
          })]
        })
      })
    }

    function Fx(mm) {
      return (0, Jm.jsx)(Nm.e, {
        className: "PlotsPlacementKey",
        ...mm
      })
    }

    function hx() {}
    var bx = Um(3734),
      ax = Um(7279),
      kx = Um(2755),
      Rx = Um(1526);
    const lx = {
      own: "crown",
      shared: "user-group",
      other: "house"
    };

    function Ix(mm) {
      let {
        hud: Hm
      } = mm;
      const Um = (0, Pm.h)(aH, Hm.getPlot()),
        [dm, xm] = (0, Am.useState)(null),
        Dm = (0, ax.S)(dm);
      if ("none" === Um[0]) return null;
      const [, Bm, Lm, Fm, hm, am] = Um;
      return (0, Jm.jsx)("div", {
        className: bm()("PlotsPlotBannerContainer", {
          Below: Dm
        }),
        children: (0, Jm.jsx)(Nx, {
          plotX: Bm,
          plotZ: Lm,
          ownerName: Fm,
          ownerId: hm,
          relation: am,
          plaqueRef: xm
        }, `${Bm},${Lm}`)
      })
    }

    function Nx(mm) {
      var Hm, Um;
      let {
        plotX: dm,
        plotZ: xm,
        ownerName: Am,
        ownerId: Dm,
        relation: Bm,
        plaqueRef: Pm
      } = mm;
      const {
        t: Lm
      } = (0, Fm.I)(), hm = (0, kx.h)("hiddenPlayerNames"), am = (0, kx.h)("players"), km = null === Dm ? null : null !== (Hm = null === (Um = am.byId[Dm]) || void 0 === Um ? void 0 : Um.cosmetics) && void 0 !== Hm ? Hm : null, Rm = Lm("plotsGame:plotBannerCoords", {
        x: dm,
        z: xm
      }), Im = "own" === Bm || null !== Am;
      return (0, Jm.jsxs)("div", {
        ref: Pm,
        className: bm()("PlotsPlotBanner", {
          Own: "own" === Bm,
          Shared: "shared" === Bm
        }),
        role: "status",
        children: [(0, Jm.jsxs)("span", {
          className: bm()("PlotsPlotBannerSeal", {
            Face: null !== km
          }),
          children: [null !== km && (0, Jm.jsx)(bx.c, {
            cosmetics: km
          }), null === km && (0, Jm.jsx)(lm.d, {
            name: lx[Bm]
          })]
        }), (0, Jm.jsxs)("div", {
          className: "PlotsPlotBannerText",
          children: [(0, Jm.jsxs)("div", {
            className: "PlotsPlotBannerTitle SmallTextBold",
            children: ["own" === Bm && Lm("plotsGame:plotBannerYours"), "own" !== Bm && null !== Am && Lm("plotsGame:plotBannerOwner", {
              name: (0, Rx.f)(Am, hm)
            }), !Im && Rm]
          }), Im && (0, Jm.jsxs)("div", {
            className: "PlotsPlotBannerCoords SmallTextLight",
            children: [Rm, "shared" === Bm && (0, Jm.jsx)("span", {
              className: "PlotsPlotBannerBadge",
              children: Lm("plotsGame:plotBannerShared")
            })]
          })]
        })]
      })
    }
    const sx = function(mm, Hm, Um, dm) {
      let {
        localPlayerId: xm
      } = dm;
      const Bm = new lH;
      let Pm = null,
        Lm = null,
        Fm = null,
        hm = null,
        bm = null,
        am = null;
      const km = [];
      return {
        onCreate: mm => {
          Pm = new Ax(mm, xm);
          const Hm = new bH;
          Lm = new wd(mm, xm, Pm, Hm), Fm = new YU(mm, xm), hm = new zm(mm, Fm), bm = new bd(mm, xm, Lm.nextCell), am = new mx(mm), km.push((0, Dm.R)((0, Am.createElement)(Ld, {
            hud: Bm,
            guide: bm,
            tracker: Hm,
            placement: Fm
          }, (0, Am.createElement)(Ix, {
            hud: Bm
          }), (0, Am.createElement)(Tm, {
            journal: hm
          }), (0, Am.createElement)(xd, {
            placement: Fm
          }), (0, Am.createElement)(Lx, {
            placement: Fm
          })), {
            content: (0, Am.createElement)(ud, {
              journal: hm,
              hud: Bm,
              guide: bm
            })
          }))
        },
        Rb: () => {
          am.Rb(), Lm.Rb(), Fm.Rb(), hm.Rb()
        },
        onPlayerAttemptAltAction: (mm, Hm, Um, dm, xm, Am) => {
          if (null !== Am) return void Lm.holdPressOnEntity();
          const Dm = void 0 === Hm ? null : [Hm, Um, dm];
          return Lm.attemptAltAction(Dm)
        },
        onPlayerClickUp: () => {
          Lm.endPress()
        },
        onAfterRender: (mm, Hm) => {
          Fm.afterRender(Hm), Lm.afterRender(Hm), bm.afterRender(Hm)
        },
        onClose: () => {
          for (const mm of km) mm();
          Pm.dispose(), Lm.dispose(), Fm.dispose(), Pm = null, Lm = null, Fm = null, hm = null, bm = null, am = null
        },
        onReceivedMessageFromServer: (mm, Hm) => {
          if ("plotsPlot" === mm) Bm.receivePlot(Hm);
          else if ("plotsBlueprint" === mm) {
            const mm = Hm;
            Lm.ab(mm), Fm.ab(mm)
          } else "plotsJournal" === mm ? hm.ab(Hm) : "plotsJournalOpen" === mm ? hm.openFromServer(Hm) : "plotsPreviewEnd" === mm ? Fm.endFromServer() : "plotsGuide" === mm ? Bm.receiveGuide(Hm) : "plotsGuideDone" === mm && Bm.receiveGuideDone()
        }
      }
    }
  },
  66039: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => dm,
      h: () => Bm,
      l: () => xm
    });
    const dm = 1 / .6;

    function xm(mm, Hm, Um) {
      return {
        at: mm,
        colours: [Hm, Um],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const Am = {
      kind: "smokePuff"
    };

    function Dm(mm) {
      const [
        [Hm, Um, dm],
        [xm, Am, Dm]
      ] = mm.colours, [Bm, Pm] = "number" === typeof mm.alpha ? [mm.alpha, mm.alpha] : mm.alpha, Lm = {
        minColor: [Hm, Um, dm, Bm],
        maxColor: [xm, Am, Dm, Pm]
      }, Fm = [{
        timeFraction: 0,
        ...Lm
      }];
      return mm.hold && Fm.push({
        timeFraction: mm.hold,
        ...Lm
      }), Fm.push({
        timeFraction: 1,
        minColor: [Hm, Um, dm, 0],
        maxColor: [xm, Am, Dm, 0]
      }), Fm
    }
    class Bm {
      constructor(mm, Hm, Um) {
        this.style = mm, this.capacity = Hm, this.half = Um, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(mm, Hm, Um) {
        var dm;
        let xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (Um === this.lastFrame) return !1;
        if (this.lastFrame = Um, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const Am = null !== (dm = this.particles) && void 0 !== dm ? dm : this.make(mm, Hm, Um);
        return Am && (Am.moveTo(Hm, this.half), Am.emit(xm)), !0
      }
      make(mm, Hm, Um) {
        if (Um - this.failedFrame < this.retryFrames && Um >= this.failedFrame) return null;
        const xm = mm.createParticles(function(mm, Hm) {
          var Um, xm;
          return {
            texture: null !== (Um = mm.texture) && void 0 !== Um ? Um : mm.soft ? Am : "square_particle",
            capacity: Hm,
            minLifeTime: mm.life[0] / dm,
            maxLifeTime: mm.life[1] / dm,
            minEmitPower: mm.power[0] * dm,
            maxEmitPower: mm.power[1] * dm,
            minSize: mm.size[0],
            maxSize: mm.size[1],
            emitRate: 0,
            gravity: [0, mm.lift * dm * dm, 0],
            dir1: [-mm.spread, 1, -mm.spread],
            dir2: [mm.spread, 1, mm.spread],
            colorGradients: mm.ramp ? (xm = mm.ramp, xm.map((mm => {
              let {
                at: Hm,
                colours: [
                  [Um, dm, xm],
                  [Am, Dm, Bm]
                ],
                alpha: Pm
              } = mm;
              return {
                timeFraction: Hm,
                minColor: [Um, dm, xm, Pm],
                maxColor: [Am, Dm, Bm, Pm]
              }
            }))) : Dm(mm),
            blendMode: mm.blendMode,
            shrinkFrom: mm.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: Hm,
          half: this.half
        });
        return xm.isLive() ? (this.retryFrames = 0, this.particles = xm, xm) : (xm.dispose(), this.failedFrame = Um, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var mm;
        null === (mm = this.particles) || void 0 === mm || mm.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  43625: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Dm,
      f: () => Bm,
      h: () => Pm
    });
    const dm = new Map,
      xm = [];

    function Am() {
      for (const mm of xm) mm()
    }

    function Dm(mm) {
      var Hm;
      return dm.set(mm, (null !== (Hm = dm.get(mm)) && void 0 !== Hm ? Hm : 0) + 1), Am(), () => {
        const Hm = dm.get(mm) - 1;
        0 === Hm ? dm.delete(mm) : dm.set(mm, Hm), Am()
      }
    }

    function Bm() {
      return [...dm.keys()]
    }

    function Pm(mm) {
      xm.push(mm)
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
  66559: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Dm,
      h: () => hm
    });
    var dm = Um(10466),
      xm = Um(10496),
      Am = Um(10508);
    const Dm = [0, 0, 0, 1, 1, 1],
      Bm = (0, xm.e)([
        [2, 0, 2, 6, 6, 6]
      ]),
      Pm = (0, xm.e)([
        [3, 0, 3, 5, 5, 5]
      ]),
      Lm = (0, xm.e)([
        [3, 3, 3, 5, 8, 5]
      ]),
      Fm = [0, 1, 2, 3].map((mm => (0, xm.e)((0, xm.m)([
        [3, 2, 0, 5, 7, 3]
      ], mm))));

    function hm(mm) {
      const {
        jV: Hm,
        model: Um,
        blockModel: xm,
        meta: hm
      } = dm.k[mm];
      return void 0 !== Hm ? Hm : "CentreCross" === Um ? Bm : null !== xm && void 0 !== xm && xm.startsWith("torch") ? hm.halfblockPlacement === Am.e.side ? Fm[hm.rot - 1] : hm.halfblockPlacement === Am.e.top ? Lm : Pm : Dm
    }
  },
  66058: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Pm,
      c: () => Bm
    });
    var dm = Um(10466),
      xm = Um(10517),
      Am = Um(10522);
    const Dm = xm.r.map((mm => {
      let {
        dx: Hm,
        dz: Um
      } = mm;
      return [Hm, 0, Um]
    }));

    function Bm(mm) {
      const Hm = dm.k[mm];
      return !!Hm && mm !== dm.c && !Hm.model && !Hm.zb && !1 !== Hm.solid && !Hm.jV
    }
    class Pm {
      constructor(mm) {
        this.model = mm, this.reshapeOffsets = [...Dm, [0, -1, 0]]
      }
      handles(mm) {
        const Hm = dm.k[mm];
        return (null === Hm || void 0 === Hm ? void 0 : Hm.model) === this.model && void 0 !== Hm.attachedTop
      }
      affects(mm) {
        return this.handles(mm) || Bm(mm) || (0, Am.p)(dm.k[mm])
      }
      shape(mm, Hm, Um, Dm, Pm) {
        let Lm = this.handles(mm(Hm, Um + 1, Dm)) ? xm.l : 0;
        return xm.r.forEach(((Pm, Fm) => {
          let {
            dx: hm,
            dz: bm
          } = Pm;
          const am = mm(Hm + hm, Um, Dm + bm);
          (this.handles(am) || Bm(am) || function(mm, Hm) {
            const Um = dm.k[mm];
            return (0, Am.p)(Um) && (0, Am.j)(Um.meta.rot) === (0 !== xm.r[Hm].dx)
          }(am, Fm)) && (Lm |= 1 << Fm)
        })), (0, dm.m)((0, xm.o)(dm.k[Pm].meta.rootName, Lm))
      }
    }
  },
  43365: (mm, Hm, Um) => {
    function dm(mm, Hm) {
      return null === mm || null === Hm ? mm === Hm : mm[0] === Hm[0] && mm[1] === Hm[1] && mm[2] === Hm[2]
    }

    function xm(mm) {
      return [mm[0] + .5, mm[1] + .5, mm[2] + .5]
    }
    Um.d(Hm, {
      c: () => xm,
      d: () => dm
    })
  },
  43430: (mm, Hm, Um) => {
    function dm(mm) {
      return mm.includes("Leaf Bed")
    }

    function xm(mm) {
      return / Bed(?: Head)?(?:\||$)/.test(mm) && !dm(mm)
    }

    function Am(mm) {
      return mm.includes(" Strongbed")
    }

    function Dm(mm) {
      return dm(mm) || xm(mm) || Am(mm)
    }
    Um.d(Hm, {
      c: () => Dm,
      g: () => dm,
      k: () => Am,
      m: () => xm
    })
  },
  43426: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Bm
    });
    var dm = Um(43430),
      xm = Um(10466);
    let Am = null;

    function Dm() {
      if (null !== Am) return Am;
      const mm = [],
        Hm = [],
        Um = [],
        Dm = [];
      for (const Am of Object.keys(xm.q))(0, dm.g)(Am) ? mm.push(Am) : (0, dm.m)(Am) && Hm.push(Am), (0, dm.k)(Am) && Um.push(Am), (Am.includes(" Bed Head") || Am.includes(" Strongbed Head")) && Dm.push(Am);
      return Am = {
        leafBeds: mm,
        woolBeds: Hm,
        strongBeds: Um,
        beds: [...mm, ...Hm, ...Um],
        bedHeads: Dm
      }, Am
    }
    const Bm = {
      get leafBeds() {
        return Dm().leafBeds
      },
      get woolBeds() {
        return Dm().woolBeds
      },
      get strongBeds() {
        return Dm().strongBeds
      },
      get beds() {
        return Dm().beds
      },
      get bedHeads() {
        return Dm().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  66043: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => am,
      d: () => hm,
      f: () => bm,
      h: () => km,
      i: () => lm,
      k: () => Rm,
      m: () => Im,
      n: () => Nm,
      r: () => Fm,
      s: () => sm,
      u: () => pm
    });
    var dm = Um(10466),
      xm = Um(10568),
      Am = Um(10576),
      Dm = Um(10583);
    let Bm;

    function Pm(mm, Hm, Um) {
      return 64 * (mm - 1 + Number(mm === Am.o && void 0 !== Um && (0, Am.X)(Hm, Um))) + Hm
    }

    function Lm() {
      if (Bm) return Bm;
      let mm = 0;
      for (const xm of Object.keys(dm.k)) mm = Math.max(mm, dm.k[xm].id);
      const Hm = {
          rootOf: new Uint16Array(mm + 1),
          maskOf: new Int8Array(mm + 1).fill(-1),
          variants: new Map,
          joinableOf: new Uint8Array(mm + 1),
          fixedOf: new Uint8Array(mm + 1),
          paneAxisOf: new Uint8Array(mm + 1),
          paneRootOf: new Uint16Array(mm + 1),
          paneArmsOf: new Uint8Array(mm + 1),
          paneSheetOf: new Uint8Array(mm + 1),
          paneVariants: new Map,
          lookOf: new Uint16Array(mm + 1)
        },
        Um = (mm, Um, xm, Dm, Bm, Lm, Fm) => {
          const hm = (0, dm.m)(Bm);
          Hm.paneAxisOf[hm] = xm, Hm.paneRootOf[hm] = mm, xm === Am.o && (Hm.paneArmsOf[hm] = Dm & Am.c), Hm.paneSheetOf[hm] = null !== Fm && void 0 !== Fm ? Fm : 0, Hm.lookOf[hm] = Um, Lm && (Hm.rootOf[hm] = mm, Hm.maskOf[hm] = Dm, Hm.joinableOf[hm] = xm === Am.o ? 0 : (0, Am.L)(xm));
          let bm = Hm.paneVariants.get(mm);
          bm || (bm = [], Hm.paneVariants.set(mm, bm)), bm[Pm(xm, Dm, Fm)] = hm
        },
        Lm = (mm, Hm, dm, xm, Dm) => {
          const Bm = (0, Am.N)(dm);
          for (const Pm of (0, Am.Y)(dm) ? [Bm, (0, Am.ab)(Bm)] : [(0, Am.H)(dm)]) Um(mm, Hm, Am.o, dm, (0, Am.W)(xm, Am.o, dm, Pm), Dm, Pm)
        };
      for (const Dm of Object.keys(dm.k)) {
        const mm = dm.k[Dm];
        if (Number.isNaN(Number(Dm)) && "" === mm.meta.metaStr)
          if ((0, xm.s)(Dm, dm.k)) {
            const Bm = [];
            for (let Um = 0; Um <= xm.c; Um++) {
              const Am = (0, dm.m)((0, xm.r)(Dm, Um));
              Bm.push(Am), Hm.rootOf[Am] = mm.id, Hm.maskOf[Am] = Um, Hm.joinableOf[Am] = xm.c, Am !== mm.id && 0 !== Um && (Hm.lookOf[Am] = mm.id)
            }
            Hm.variants.set(mm.id, Bm);
            const Pm = (0, dm.m)((0, Am.R)(Dm), !0);
            if (null !== Pm) {
              for (const Hm of [Am.g, Am.d])
                for (const dm of (0, Am.Q)(Hm)) Um(Pm, mm.id, Hm, dm, (0, Am.W)((0, Am.R)(Dm), Hm, dm), !0, Hm);
              for (const Hm of Am.k)
                for (const Um of Am.s) Lm(Pm, mm.id, Hm | Um, (0, Am.R)(Dm), !0)
            }
          } else if ((0, Am.$)(Dm)) {
          const Hm = (0, Am.R)(Dm),
            xm = (0, dm.m)(Hm, !0);
          if (null !== xm) {
            for (const dm of [Am.g, Am.d]) Um(xm, mm.id, dm, 0, (0, Am.db)(Hm, dm), !1, dm);
            for (const Um of Am.k) Lm(xm, mm.id, Um, Hm, !1)
          }
        }
      }
      for (const Am of Object.keys(dm.k)) {
        var Fm;
        const mm = dm.k[Am];
        if (!Number.isNaN(Number(Am)) || !0 !== mm.connectedTexture || !((0, Dm.C)(Am) in dm.k)) continue;
        const Um = (0, Dm.x)(null !== (Fm = mm.texturePerSide) && void 0 !== Fm ? Fm : []),
          Bm = [];
        for (let Pm = 0; Pm < 16; Pm++) {
          const Lm = (0, Dm.y)(Um, Pm),
            Fm = (0, dm.m)((0, Dm.E)(Am, Lm, Um));
          Bm[Lm] = Fm, Hm.rootOf[Fm] = mm.id, Hm.maskOf[Fm] = Lm, Hm.joinableOf[Fm] = xm.c & ~Um, Hm.fixedOf[Fm] = Um
        }
        Hm.variants.set(mm.id, Bm)
      }
      return Bm = Hm, Hm
    }

    function Fm(mm) {
      return Lm().rootOf[mm] || void 0
    }

    function hm(mm) {
      var Hm;
      return null !== (Hm = Lm().maskOf[mm]) && void 0 !== Hm ? Hm : -1
    }

    function bm(mm) {
      var Hm;
      return null !== (Hm = Lm().joinableOf[mm]) && void 0 !== Hm ? Hm : 0
    }

    function am(mm) {
      var Hm;
      return null !== (Hm = Lm().fixedOf[mm]) && void 0 !== Hm ? Hm : 0
    }

    function km(mm) {
      var Hm;
      return null !== (Hm = Lm().paneAxisOf[mm]) && void 0 !== Hm ? Hm : 0
    }

    function Rm(mm) {
      return Lm().paneRootOf[mm] || void 0
    }

    function lm(mm) {
      var Hm;
      return null !== (Hm = Lm().paneArmsOf[mm]) && void 0 !== Hm ? Hm : 0
    }

    function Im(mm) {
      return Lm().paneSheetOf[mm] || void 0
    }

    function Nm(mm, Hm, Um, dm) {
      var xm;
      if (Hm === Am.o && (0, Am.Y)(Um) && void 0 === dm) throw new Error(`The L of ${mm} with joins ${Um} needs its sheet`);
      const Dm = 0 === (Um & ~(Hm === Am.o ? 63 : (0, Am.L)(Hm))) ? null === (xm = Lm().paneVariants.get(mm)) || void 0 === xm ? void 0 : xm[Pm(Hm, Um, dm)] : void 0;
      if (void 0 === Dm) throw new Error(`No glass pane variant of ${mm} across ${Hm} with joins ${Um}`);
      return Dm
    }

    function sm(mm, Hm) {
      const Um = Fm(mm),
        dm = km(mm);
      if (void 0 === Um) throw new Error(`${mm} is no connected glass`);
      return 0 === dm ? function(mm, Hm) {
        var Um;
        const dm = null === (Um = Lm().variants.get(mm)) || void 0 === Um ? void 0 : Um[Hm];
        if (void 0 === dm) throw new Error(`No connected glass variant of ${mm} with joins ${Hm}`);
        return dm
      }(Um, Hm) : Nm(Um, dm, Hm, Im(mm))
    }

    function pm(mm, Hm) {
      const Um = Fm(mm),
        dm = km(mm);
      return void 0 !== Um && dm !== Am.o && Fm(Hm) === Um && km(Hm) === dm
    }
  },
  66501: mm => {
    mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);