export const id = 28;
export const ids = [28];
export const modules = {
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
  65780: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => cm,
      f: () => am,
      h: () => gm,
      i: () => Xm,
      m: () => nm
    });
    const am = 1.001,
      Xm = .501,
      Om = .025,
      nm = .75;
    const gm = .08,
      Ym = 4;

    function cm() {
      const mm = Xm,
        xm = Om,
        Qm = mm - xm / 2,
        am = (2 * mm - 2 * xm) / (2 * Ym - 1),
        nm = [];
      for (const Xm of [-Qm, Qm])
        for (const Om of [-Qm, Qm])
          for (let Qm = 0; Qm < Ym; Qm++) {
            const gm = -mm + xm + am * (2 * Qm + .5);
            nm.push([am, xm, xm, gm, Xm, Om]), nm.push([xm, am, xm, Xm, gm, Om]), nm.push([xm, xm, am, Xm, Om, gm])
          }
      for (const Xm of [-Qm, Qm])
        for (const mm of [-Qm, Qm])
          for (const am of [-Qm, Qm]) nm.push([xm, xm, xm, Xm, mm, am]);
      return nm
    }
  },
  66320: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => gm,
      f: () => Ym,
      g: () => nm,
      k: () => cm,
      l: () => Km
    });
    var am = Qm(66325),
      Xm = Qm(65784);
    const Om = .35,
      nm = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      gm = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      Ym = [.95, .2, .15];
    class cm {
      constructor() {
        this.groups = []
      }
      add(mm, xm, Qm, Xm, Om) {
        let nm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : am.d;
        for (const am of this.groups)
          if (em(am, Xm, Om)) return am.cells.push(mm, xm, Qm), void am.boxes.push(nm);
        this.groups.push({
          rgb: Xm,
          look: Om,
          cells: [mm, xm, Qm],
          boxes: [nm]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class Km {
      constructor(mm) {
        this.api = mm, this.shown = []
      }
      show(mm) {
        const xm = [];
        for (const Qm of mm) {
          const mm = this.shown.findIndex((mm => {
            let {
              group: xm
            } = mm;
            return em(xm, Qm.rgb, Qm.look) && Fm(xm, Qm)
          })); - 1 === mm ? xm.push(this.build(Qm)) : (xm.push(this.shown[mm]), this.shown.splice(mm, 1))
        }
        this.dispose(), this.shown = xm
      }
      dispose() {
        for (const {
            meshes: mm
          }
          of this.shown)
          for (const xm of mm) this.api.disposeGameMesh(xm);
        this.shown = []
      }
      build(mm) {
        const {
          rgb: xm,
          look: Qm,
          boxes: am
        } = mm, nm = [xm[0] + (1 - xm[0]) * Om, xm[1] + (1 - xm[1]) * Om, xm[2] + (1 - xm[2]) * Om], gm = [this.buildMesh(mm.cells, xm, Qm.alpha, ((mm, xm, Xm, Om) => {
          ym(mm, xm, Xm, am[Om], Qm.size, !1)
        })), this.buildMesh(mm.cells, nm, Qm.alpha, ((mm, xm, Xm, Om) => {
          ym(mm, xm, Xm, am[Om], Qm.size, !0)
        }))];
        return Qm.crossed && gm.push(this.buildMesh(mm.cells, xm, .9, ((mm, xm, am) => {
          (0, Xm.o)(mm, xm, am, Qm.size + .01, .12)
        }))), {
          group: mm,
          meshes: gm
        }
      }
      buildMesh(mm, xm, Qm, am) {
        const Xm = [mm[0], mm[1], mm[2]],
          Om = [],
          nm = [];
        for (let gm = 0; gm < mm.length; gm += 3) am(Om, nm, [mm[gm] - Xm[0] + .5, mm[gm + 1] - Xm[1] + .5, mm[gm + 2] - Xm[2] + .5], gm / 3);
        return this.api.createGameMesh({
          positions: Om,
          indices: nm
        }, {
          rgb: [xm[0], xm[1], xm[2]],
          alpha: Qm
        }, Xm)
      }
    }

    function ym(mm, xm, Qm, am, Om, nm) {
      for (let gm = 0; gm < am.length; gm += 6) {
        const Ym = [0, 0, 0],
          cm = [0, 0, 0];
        for (let mm = 0; mm < 3; mm++) Ym[mm] = Qm[mm] + ((am[gm + mm] + am[gm + mm + 3]) / 2 - .5) * Om, cm[mm] = (am[gm + mm + 3] - am[gm + mm]) * Om;
        (0, Xm.i)(mm, xm, Ym, cm, nm)
      }
    }

    function em(mm, xm, Qm) {
      return mm.rgb[0] === xm[0] && mm.rgb[1] === xm[1] && mm.rgb[2] === xm[2] && mm.look === Qm
    }

    function Fm(mm, xm) {
      if (mm.cells.length !== xm.cells.length) return !1;
      for (let Qm = 0; Qm < mm.cells.length; Qm++)
        if (mm.cells[Qm] !== xm.cells[Qm]) return !1;
      return mm.boxes.every(((mm, Qm) => mm === xm.boxes[Qm]))
    }
  },
  66331: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      default: () => DX
    });
    const am = [0, 90, 180, 270],
      Xm = "plotsBlueprintRequest";
    var Om = Qm(54),
      nm = Qm(5094),
      gm = Qm(16),
      Ym = Qm(1920),
      cm = Qm(2662),
      Km = Qm(1469),
      ym = Qm(1349),
      em = Qm.n(ym),
      Fm = Qm(2162),
      bm = Qm(43266),
      Vm = Qm(42764),
      Dm = Qm(1835),
      um = Qm(2873),
      Pm = Qm(2659),
      tm = Qm(6771),
      Jm = Qm(2403);

    function Am() {}
    const Zm = (0, Om.createContext)({
      hint: null,
      journalRef: Am,
      placementCardRef: Am,
      buildRef: Am
    });
    var km = Qm(23);
    const om = [
        ["farm_hut", "farm_house", "farm_barn"],
        ["rusticHome_tent", "rusticHome_cabin", "rusticHome_house"],
        ["market_stand", "market_stall", "market_shop"],
        ["castle_wall", "castle_gate", "castle_tower"]
      ],
      Sm = {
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
      Tm = ["small", "medium", "large"].flatMap((mm => om.flat().filter((xm => Sm[xm].tier === mm))));

    function rm(mm) {
      return Sm[mm]
    }
    const dm = new Map(om.flatMap((mm => mm.slice(1).map(((xm, Qm) => [xm, mm[Qm]])))));

    function sm(mm) {
      var xm;
      return null !== (xm = dm.get(mm)) && void 0 !== xm ? xm : null
    }
    const Gm = {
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

    function fm(mm, xm) {
      const Qm = new Set(mm),
        am = function(mm) {
          const xm = new Set(mm);
          return new Set(Tm.filter((mm => {
            const Qm = sm(mm);
            return null === Qm || xm.has(Qm)
          })))
        }(Qm);
      return Tm.map((mm => {
        const Xm = mm === xm;
        if (Qm.has(mm)) return {
          id: mm,
          active: Xm,
          note: null,
          state: "completed",
          unlockedBy: null
        };
        const Om = Gm[mm],
          nm = void 0 === Om || Om.firstBuild && Qm.size > 0 ? null : Om.key;
        return am.has(mm) ? {
          id: mm,
          active: Xm,
          note: nm,
          state: "open",
          unlockedBy: null
        } : {
          id: mm,
          active: Xm,
          note: nm,
          state: "locked",
          unlockedBy: sm(mm)
        }
      }))
    }
    const hm = "plotsJournalChanged";
    class Um {
      constructor(mm, xm) {
        this.api = mm, this.placement = xm, this.pages = null, this.openRequested = null, this.openedOffered = !1, this.reported = new Set, this.onOpened = () => {
          this.placement.stop(), this.report(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
        }, this.build = mm => {
          this.placement.start(mm), (0, nm.p)()
        }, this.putAway = () => {
          this.api.sendMessageToServer(Xm, {
            plotsBlueprintAction: "plotsCancel"
          })
        }
      }
      getPages() {
        return this.pages
      }
      Dy(mm) {
        let [, xm, Qm] = mm;
        this.pages = fm(xm, Qm), km.k.LK(hm, this.pages, !0)
      }
      openFromServer(mm) {
        let [, xm] = mm;
        this.openRequested = xm, this.Py()
      }
      Py() {
        const mm = this.openRequested;
        null === mm || gm.e.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, Fm.s)() || (0, Jm.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = mm, (0, nm.G)()))
      }
      report(mm) {
        this.reported.has(mm) || (this.reported.add(mm), this.api.sendMessageToServer(Xm, {
          plotsBlueprintAction: "plotsReport",
          plotsReportStep: mm
        }))
      }
    }
    var Nm = Qm(1375);
    const wm = "KeyJ";

    function Im(mm) {
      let {
        journal: xm
      } = mm;
      const Qm = (0, Ym.h)(hm, xm.getPages()),
        {
          isTouchScreen: am
        } = (0, gm.s)(["isTouchScreen"]),
        {
          t: Xm
        } = (0, Km.A)(),
        cm = (0, Om.useContext)(Zm),
        ym = null !== Qm;
      return (0, Om.useEffect)((() => ym ? (0, bm.c)(wm) : void 0), [ym]), (0, tm.c)((mm => ym && mm.code === wm && !mm.repeat && !(0, Jm.isTypingInInput)()), (mm => {
        (0, Fm.S)(mm, !0, nm.G)
      })), null === Qm ? null : (0, Nm.jsx)(Vm.c, {
        placement: "topRight",
        children: (0, Nm.jsx)("div", {
          className: "PlotsJournalButtonContainer",
          children: (0, Nm.jsxs)("button", {
            ref: cm.journalRef,
            type: "button",
            className: em()("PlotsJournalButton SmallTextBold", {
              Touch: am
            }),
            onClick: nm.G,
            children: [(0, Nm.jsx)("span", {
              className: "PlotsJournalButtonIcon",
              children: (0, Nm.jsx)(um.d, {
                itemName: "Book",
                amount: 0
              })
            }), Xm("plotsGame:journalButton"), !am && (0, Nm.jsx)(Pm.d, {
              className: "PlotsJournalButtonKey",
              keyCode: wm
            }), "openJournal" === cm.hint && (0, Nm.jsx)(Dm.d, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon HandLeftAnim PlotsJournalButtonHand"
            })]
          })
        })
      })
    }
    var Em = Qm(10442);
    const Bm = [0, 90, 180, 270],
      pm = /^(meta\|rot\d)\|([lrud]+)$/,
      lm = "nesw",
      Mm = /^meta\|([nesw]*)\|?(Stacked)?$/,
      im = ["nx", "px", "ny", "py", "nz", "pz"],
      Wm = [
        [-1, 0, 0],
        [1, 0, 0],
        [0, -1, 0],
        [0, 1, 0],
        [0, 0, -1],
        [0, 0, 1]
      ],
      jm = /^meta\|conn\|([a-z_]+)$/;

    function qm(mm, xm, Qm) {
      const am = new Set(mm.split("_").map((mm => {
        const [am, Xm, Om] = Wm[im.indexOf(mm)];
        let [nm, gm] = [am, Om];
        Qm && ([nm, gm] = [gm, nm]);
        for (let Qm = 0; Qm < xm; Qm++)[nm, gm] = [-gm, nm];
        return Wm.findIndex((mm => mm[0] === nm && mm[1] === Xm && mm[2] === gm))
      })));
      return im.filter(((mm, xm) => am.has(xm))).join("_")
    }
    const zm = /^(meta\|rot\d(?:\|Up|\|Down)?)\|conn\|([a-z_]+)$/,
      Lm = /(?:^| )Glass Pane$/,
      Cm = /^Patterned .+ Glass Pane$/,
      Rm = /^meta\|([xz])(?:\|([a-z_]+))?$/,
      Hm = /^meta\|arms\|([a-z_]+)(?:\|([xz]))?$/,
      mx = {
        x: "ny_py_nz_pz",
        z: "nx_px_ny_py"
      };

    function xx(mm) {
      const xm = mm.split("_").filter((mm => !mm.endsWith("y")));
      return 2 !== xm.length ? void 0 : xm[0][0] === xm[1][0] ? "z" : "x"
    }
    const Qx = function(mm) {
      const xm = new WeakMap;
      return (Qm, am) => {
        let Xm = xm.get(Qm);
        return void 0 === Xm && (Xm = mm(Qm, am), xm.set(Qm, Xm)), Xm
      }
    }((mm => new ax(mm)));
    class ax {
      constructor(mm) {
        this.blockMetadata = mm, this.blockIdMappings = new Map, this.maxBlockId = void 0;
        const xm = new Set(Object.keys(mm).map((xm => mm[xm].id)));
        xm.add(0), this.maxBlockId = Math.max(...xm)
      }
      static
      for (mm) {
        return Qx(mm)
      }
      getBlockIdMapping(mm, xm) {
        const Qm = this.getBlockIdMappingKey(mm, xm);
        let am = this.blockIdMappings.get(Qm);
        return void 0 === am && Bm.includes(mm) && (am = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, mm, xm), this.blockIdMappings.set(Qm, am)), am
      }
      turnBlockId(mm, xm, Qm) {
        return this.mapBlockId(this.blockMetadata[mm], xm, this.getRotationMapping(xm, Qm), Qm)
      }
      getBlockIdMappingKey(mm, xm) {
        return `r${mm}|m${Number(xm)}`
      }
      createBlockIdMapping(mm, xm, Qm, am) {
        const Xm = new Uint16Array(xm + 1),
          Om = this.getRotationMapping(Qm, am);
        for (const nm in mm) {
          const xm = mm[nm];
          Xm[xm.id] = this.mapBlockId(xm, Qm, Om, am)
        }
        return Xm
      }
      getRotationMapping(mm, xm) {
        const Qm = Math.round(mm / 90),
          am = new Uint8Array(4);
        for (let Xm = 0; Xm < 4; Xm++) am[Xm] = (4 + Xm - Qm) % 4;
        if (xm) {
          let mm = am[0];
          am[0] = am[1], am[1] = mm, mm = am[2], am[2] = am[3], am[3] = mm
        }
        return am
      }
      mapBlockId(mm, xm, Qm, am) {
        var Xm, Om, nm, gm;
        const {
          blockMetadata: Ym
        } = this, cm = Math.round(xm / 90), {
          id: Km,
          meta: ym
        } = mm, {
          rot: em,
          rootName: Fm,
          metaStr: bm
        } = ym;
        let Vm;
        const [, Dm, um] = null !== (Xm = Mm.exec(bm)) && void 0 !== Xm ? Xm : [], Pm = !0 === (null === (Om = Ym[Fm]) || void 0 === Om ? void 0 : Om.connectedTexture) ? null === (nm = jm.exec(bm)) || void 0 === nm ? void 0 : nm[1] : void 0, tm = !0 === (null === (gm = Ym[Fm]) || void 0 === gm ? void 0 : gm.connectedTexture) ? zm.exec(bm) : null;
        if (null !== tm) {
          var Jm, Am, Zm;
          const [, mm, Xm] = tm, Om = `${Fm}|${mm}`, nm = Ym[Fm], gm = null !== (Jm = Ym[Om]) && void 0 !== Jm ? Jm : nm.rootMetaDesc === Om ? nm : void 0, ym = void 0 === gm ? void 0 : Ym[this.mapBlockId(gm, xm, Qm, am)], em = null === ym || void 0 === ym ? void 0 : ym.name;
          Vm = null !== (Am = null === (Zm = Ym[`${void 0===em||em.includes("|meta|")?em:`${em}|meta|rot1`}|conn|${qm(Xm,cm,am)}`]) || void 0 === Zm ? void 0 : Zm.id) && void 0 !== Am ? Am : Km
        } else if (Lm.test(Fm)) {
          var km, om;
          Vm = null !== (km = null === (om = Ym[function(mm, xm, Qm, am) {
            var Xm, Om;
            const nm = mm => (Number(am) + Qm) % 2 === 0 ? mm : "x" === mm ? "z" : "x",
              [, gm, Ym] = null !== (Xm = Hm.exec(xm)) && void 0 !== Xm ? Xm : [];
            if (void 0 !== gm) {
              const xm = qm(gm, Qm, am),
                Xm = null !== Ym && void 0 !== Ym ? Ym : xx(gm),
                Om = Xm && nm(Xm);
              return `${mm}|meta|arms|${xm}${Om===xx(xm)?"":`|${Om}`}`
            }
            const [, cm = "z", Km] = null !== (Om = Rm.exec(xm)) && void 0 !== Om ? Om : [], ym = nm(cm);
            if (Cm.test(mm)) return "z" === ym ? mm : `${mm}|meta|x`;
            const em = null !== Km && void 0 !== Km ? Km : mx[cm],
              Fm = "none" === em ? "" : qm(em, Qm, am);
            return "z" === ym && Fm === mx.z ? mm : `${mm}|meta|${ym}|${""===Fm?"none":Fm}`
          }(Fm, bm, cm, am)]) || void 0 === om ? void 0 : om.id) && void 0 !== km ? km : Km
        } else if (void 0 !== Pm) {
          var Sm, Tm;
          Vm = null !== (Sm = null === (Tm = Ym[`${Fm}|meta|conn|${qm(Pm,cm,am)}`]) || void 0 === Tm ? void 0 : Tm.id) && void 0 !== Sm ? Sm : Km
        } else if (void 0 !== Dm) {
          var rm, dm;
          Vm = null !== (rm = null === (dm = Ym[`${Fm}|meta|${[lm.split("").filter(((mm,xm)=>Dm.split("").some((mm=>{const Qm=lm.indexOf(mm);return((am?3-Qm:Qm)+cm)%4===xm})))).join(""),um].filter(Boolean).join("|")}`]) || void 0 === dm ? void 0 : dm.id) && void 0 !== rm ? rm : Km
        } else if (null === em) Vm = Km;
        else {
          var sm, Gm, fm;
          const mm = Qm[em - 1] + 1;
          let xm = bm.replace(`rot${em}`, `rot${mm}`);
          am && ym.stairsCorner && (xm = xm.replace(/(Left|Right)$/, (mm => "Left" === mm ? "Right" : "Left"))), am && "Chest" === Fm && (xm = xm.replace(/\|(left|right)$/, ((mm, xm) => "left" === xm ? "|right" : "|left"))), am && "door" === (null === (sm = Ym[Fm]) || void 0 === sm ? void 0 : sm.model) && (xm = xm.endsWith("|right") ? xm.slice(0, -6) : `${xm}|right`);
          const Xm = pm.exec(xm);
          if (am && null !== Xm) {
            const mm = "lrud".split("").filter((mm => Xm[2].includes("l" === mm ? "r" : "r" === mm ? "l" : mm)));
            xm = `${Xm[1]}|${mm.join("")}`
          }
          const Om = `${Fm}|${xm}`;
          if (Vm = null !== (Gm = null === (fm = Ym[Om]) || void 0 === fm ? void 0 : fm.id) && void 0 !== Gm ? Gm : null, null === Vm) {
            const mm = Ym[Fm];
            Vm = mm.rootMetaDesc === Om ? mm.id : Km
          }
        }
        return Vm
      }
    }

    function Xx(mm, xm, Qm) {
      let {
        xRotationMappedOrigin: am,
        shouldSwapXZ: Xm
      } = Qm;
      const Om = Xm ? xm : mm;
      return null === am ? Om : am - Om
    }

    function Ox(mm, xm, Qm) {
      let {
        zRotationMappedOrigin: am,
        shouldSwapXZ: Xm
      } = Qm;
      const Om = Xm ? mm : xm;
      return null === am ? Om : am - Om
    }
    const nx = {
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
      gx = new Map;

    function Yx(mm, xm) {
      const Qm = `${mm}|${xm}`;
      let am = gx.get(Qm);
      if (void 0 === am) {
        const {
          size: Xm,
          palette: Om,
          layers: nm
        } = nx[mm], gm = 90 === xm || 270 === xm, [Ym, cm] = gm ? [Xm[2], Xm[0]] : [Xm[0], Xm[2]], Km = function(mm, xm, Qm) {
          let am = null,
            Xm = null,
            Om = !1;
          switch (mm) {
            case 0:
              break;
            case 90:
              am = xm - 1, Om = !0;
              break;
            case 180:
              am = xm - 1, Xm = Qm - 1;
              break;
            case 270:
              Xm = Qm - 1, Om = !0;
              break;
            default:
              throw new Error(`Invalid rotation: ${mm}`)
          }
          return {
            xRotationMappedOrigin: am,
            zRotationMappedOrigin: Xm,
            shouldSwapXZ: Om
          }
        }(xm, Ym, cm), ym = ax.for(Em.k), em = Om.map((mm => (0, Em.j)(ym.turnBlockId((0, Em.l)(mm), xm, !1)))), Fm = [];
        nm.forEach(((mm, xm) => {
          mm.split(" ").forEach(((mm, Qm) => {
            for (let am = 0; am < mm.length; am++)
              if ("." !== mm[am]) {
                const Xm = [Xx(am, Qm, Km), xm, Ox(am, Qm, Km)];
                Fm.push({
                  offset: Xm,
                  block: em[mm.charCodeAt(am) - "a".charCodeAt(0)]
                })
              }
          }))
        })), am = {
          size: [Ym, Xm[1], cm],
          cells: Fm
        }, gx.set(Qm, am)
      }
      return am
    }
    const vx = "plotsBuildProgressChanged",
      cx = new Map;

    function Kx(mm, xm, Qm) {
      let am = 0,
        Xm = 0;
      return function(mm) {
        let xm = cx.get(mm);
        if (void 0 === xm) {
          const am = [];
          for (const {
              offset: xm
            }
            of Yx(mm, 0).cells) {
            var Qm;
            am[xm[1]] = (null !== (Qm = am[xm[1]]) && void 0 !== Qm ? Qm : 0) + 1
          }
          xm = am, cx.set(mm, xm)
        }
        return xm
      }(mm).forEach(((mm, Qm) => {
        am += mm, Qm > xm && (Xm += mm)
      })), {
        id: mm,
        filled: am - Xm - Qm,
        total: am
      }
    }
    class yx {
      constructor() {
        this.shown = null, this.topOpen = 0, this.progress = null
      }
      get() {
        return this.progress
      }
      show(mm) {
        this.shown = mm, this.topOpen = 0, null === mm && this.LK(null)
      }
      update(mm, xm, Qm) {
        const am = this.shown;
        null !== am && (mm >= xm && (this.topOpen = Qm), this.LK(Kx(am.id, xm - am.y, mm >= xm ? Qm : this.topOpen + Qm)))
      }
      LK(mm) {
        const xm = this.progress;
        (null === mm || void 0 === mm ? void 0 : mm.id) === (null === xm || void 0 === xm ? void 0 : xm.id) && (null === mm || void 0 === mm ? void 0 : mm.filled) === (null === xm || void 0 === xm ? void 0 : xm.filled) && (null === mm || void 0 === mm ? void 0 : mm.total) === (null === xm || void 0 === xm ? void 0 : xm.total) || (this.progress = mm, km.k.LK(vx, mm, !0))
      }
    }
    const ex = "plotsPlotChanged",
      Fx = "plotsGuideChanged",
      bx = "plotsGuideDone";
    class Vx {
      constructor() {
        this.plot = ["none"], this.guide = ["none"]
      }
      getPlot() {
        return this.plot
      }
      receivePlot(mm) {
        this.plot = mm, km.k.LK(ex, mm, !0)
      }
      getGuide() {
        return this.guide
      }
      receiveGuide(mm) {
        this.guide = mm, km.k.LK(Fx, mm, !0)
      }
      receiveGuideDone() {
        km.k.LK(bx, void 0, !0)
      }
    }
    var Dx = Qm(1541),
      ux = Qm(66269),
      Px = Qm(39508),
      tx = Qm(1963);

    function Jx(mm) {
      let {
        onSkip: xm,
        className: Qm
      } = mm;
      const {
        t: am
      } = (0, Km.A)();
      return (0, Nm.jsx)("button", {
        type: "button",
        className: em()("PlotsGuideSkipButton", Qm),
        ...(0, tx.e)(xm, "pointerup"),
        children: am("tutorial:skip")
      })
    }

    function Ax(mm) {
      let {
        target: xm,
        placement: Qm,
        spotlight: am = null,
        children: Xm
      } = mm;
      const {
        t: nm
      } = (0, Km.A)(), gm = (0, Om.useRef)(xm);
      return gm.current = xm, (0, Dx.w)("popup", gm, null === am ? null : am.onSkip, null !== am, null, "controller:menusSkipTutorial"), (0, Nm.jsxs)(Px.f, {
        target: xm,
        placement: Qm,
        className: em()("PlotsGuideBubble", {
          Passive: null === am
        }),
        spotlight: null !== am,
        spotlightMargin: 30,
        children: [(0, Nm.jsxs)("div", {
          className: "PlotsGuideBubbleHeader",
          children: [(0, Nm.jsx)("img", {
            className: "PlotsGuideBubblePortrait",
            src: ux,
            alt: "",
            draggable: !1
          }), (0, Nm.jsx)("span", {
            className: "PlotsGuideBubbleSpeaker",
            children: nm("plotsGame:maverickName")
          }), null !== am && (0, Nm.jsx)(Jx, {
            onSkip: am.onSkip
          })]
        }), (0, Nm.jsx)("p", {
          className: "PlotsGuideBubbleText",
          children: Xm
        })]
      })
    }

    function Zx(mm) {
      let {
        className: xm,
        icon: Qm,
        title: am,
        children: Xm
      } = mm;
      return (0, Nm.jsxs)("div", {
        className: em()("PlotsCard", xm),
        role: "status",
        "data-passing-over-row": "",
        children: [(0, Nm.jsx)("span", {
          className: "PlotsCardIcon",
          children: (0, Nm.jsx)(Dm.d, {
            name: Qm
          })
        }), (0, Nm.jsxs)("div", {
          className: "PlotsCardBody",
          children: [(0, Nm.jsx)("div", {
            className: "PlotsCardTitle SmallTextBold",
            children: am
          }), Xm]
        })]
      })
    }

    function kx(mm) {
      let {
        progress: xm,
        goal: Qm
      } = mm;
      const am = Math.min(xm, Qm);
      return (0, Nm.jsxs)("div", {
        className: "PlotsProgress",
        children: [(0, Nm.jsx)("div", {
          className: "PlotsProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": Qm,
          "aria-valuenow": am,
          children: (0, Nm.jsx)("div", {
            className: "PlotsProgressBarFill",
            style: {
              transform: `scaleX(${am/Qm})`
            }
          })
        }), (0, Nm.jsxs)("span", {
          className: "PlotsProgressCount",
          children: [am, "/", Qm]
        })]
      })
    }

    function ox(mm) {
      let {
        progress: xm,
        guide: Qm
      } = mm;
      const {
        t: am
      } = (0, Km.A)(), {
        isTouchScreen: Xm
      } = (0, gm.s)(["isTouchScreen"]), Om = xm.filled < 5;
      return (0, Nm.jsxs)(Nm.Fragment, {
        children: [(Om || xm.total - xm.filled <= 5) && (0, Nm.jsx)("div", {
          className: "PlotsGuideHandLayer",
          children: (0, Nm.jsx)("div", {
            ref: Qm.bindHand,
            className: "PlotsGuideHand",
            children: (0, Nm.jsx)(Dm.d, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon"
            })
          })
        }), (0, Nm.jsx)(Vm.c, {
          placement: "bottom",
          children: (0, Nm.jsxs)(Zx, {
            icon: "hammer",
            title: am(rm(xm.id).displayName.translationKey),
            children: [Om && (0, Nm.jsx)("div", {
              className: "PlotsCardHint SmallTextLight",
              children: Xm ? am("plotsGame:guideBuildTouch") : Sx(am)
            }), (0, Nm.jsx)(kx, {
              progress: xm.filled,
              goal: xm.total
            })]
          })
        })]
      })
    }

    function Sx(mm) {
      const xm = cm.t["alt-fire"][0];
      return "Mouse3" === xm ? mm("plotsGame:guideBuildRightClick") : mm("plotsGame:guideBuildKeys", {
        key: (0, cm.k)(xm)
      })
    }

    function Tx() {
      return (0, Nm.jsx)("div", {
        className: "PlotsGuideDragHand",
        children: (0, Nm.jsx)(Dm.d, {
          name: "hand-back-point-up",
          className: "SmallTextBold TouchTutorialIcon"
        })
      })
    }
    var rx = Qm(1351),
      dx = Qm(1361),
      sx = Qm(1582),
      Gx = Qm(6199),
      fx = Qm(45703),
      hx = Qm(10470);
    const Ux = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0],
      [0, -1, 0]
    ];
    var Nx = Qm(10482),
      wx = Qm(65775),
      Ix = Qm(10480);
    const Ex = {
      1: [0, -1],
      2: [-1, 0],
      3: [0, 1],
      4: [1, 0]
    };

    function Bx(mm) {
      let [xm, Qm] = mm;
      return [-Qm, xm]
    }

    function px(mm, xm) {
      return mm[0] === xm[0] && mm[1] === xm[1]
    }

    function lx(mm, xm) {
      return mm[0] * xm[0] + mm[1] * xm[1] === 0
    }
    const Mx = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];
    var ix = Qm(10515);

    function Wx(mm, xm, Qm, am, Xm) {
      return xm < ix.s || xm >= ix.s + ix.w || Math.floor(mm / ix.A) === Math.floor(am / ix.A) && Math.floor(Qm / ix.A) === Math.floor(Xm / ix.A)
    }
    const jx = "Splitter",
      qx = "Sorting Gate",
      zx = new Set(ix.K),
      Lx = new Set([...ix.K, "Belt Loader", "Fast Loader", qx]),
      Cx = new Set(ix.y),
      Rx = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0],
        [0, -1, 0]
      ];

    function Hx(mm) {
      var xm, Qm;
      return null !== (xm = null === (Qm = Em.k[mm]) || void 0 === Qm ? void 0 : Qm.meta.rootName) && void 0 !== xm ? xm : ""
    }

    function mQ(mm) {
      return Hx(mm) === ix.j && (0, ix.S)(Em.k[mm].name)
    }
    var xQ = Qm(10476),
      QQ = Qm(10497);
    const aQ = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function XQ(mm) {
      var xm, Qm;
      const am = null === (xm = Em.k[mm]) || void 0 === xm ? void 0 : xm.meta;
      return (null === am || void 0 === am ? void 0 : am.rootName) !== QQ.q ? null : {
        rot: null !== (Qm = am.rot) && void 0 !== Qm ? Qm : 1,
        half: (0, QQ.i)(am.rootName, am.metaStr)
      }
    }

    function OQ(mm, xm, Qm, am) {
      return XQ(mm(xm, Qm, am))
    }

    function nQ(mm, xm) {
      return null !== xm ? (0, QQ.e)(QQ.q, mm, xm) : 1 === mm ? QQ.q : `${QQ.q}|meta|rot${mm}`
    }

    function gQ(mm, xm, Qm, am, Xm) {
      let {
        rot: Om,
        half: nm
      } = Xm;
      const [gm, Ym] = (0, QQ.o)(Om, nm), cm = OQ(mm, xm + gm, Qm, am + Ym);
      return null !== cm && cm.rot === Om && cm.half === QQ.s[nm]
    }

    function YQ(mm, xm, Qm, am, Xm) {
      return null === Xm.half || !gQ(mm, xm, Qm, am, Xm)
    }
    var vQ = Qm(10542),
      cQ = Qm(65755),
      KQ = Qm(10546);
    const yQ = [0, 1, 4, 5];

    function eQ(mm, xm, Qm, am) {
      return 0 !== xm && (Qm ? function(mm, xm) {
        return xm === KQ.n || void 0 === (0, cQ.u)(mm) || (0, cQ.c)(mm) === (0, KQ.N)(xm)
      }(mm, xm) : !am || void 0 === (0, cQ.u)(mm) || xm === KQ.n)
    }

    function FQ(mm, xm, Qm, am, Xm, Om) {
      let nm = 0;
      for (const gm of yQ) {
        const [Ym, cm, Km] = vQ.h[gm], ym = mm(xm + Ym, Qm + cm, am + Km), em = (0, cQ.h)(ym);
        if (0 === em || (0, cQ.o)(ym) !== Xm) continue;
        const Fm = 1 << (1 ^ gm),
          bm = em === KQ.n ? (0, cQ.k)(ym) : (0, KQ.J)(em, 0),
          Vm = em === KQ.n || void 0 === (0, cQ.u)(ym) || 0 !== ((0, cQ.c)(ym) & Fm),
          Dm = em !== KQ.n || 0 !== (Om & 1 << gm);
        bm & Fm && Vm && Dm && (nm |= 1 << gm)
      }
      return nm
    }

    function bQ(mm, xm, Qm, am) {
      return mm.find((mm => {
        let {
          pos: Xm
        } = mm;
        return Xm[0] === xm && Xm[1] === Qm && Xm[2] === am
      }))
    }

    function VQ(mm, xm, Qm, am, Xm) {
      const Om = (0, cQ.c)(Xm),
        nm = (0, cQ.g)(Xm);
      if ((Om & nm) === nm) return Xm;
      let gm = Om;
      return vQ.h.forEach(((Om, Ym) => {
        let [cm, Km, ym] = Om;
        if (0 === (gm & nm & 1 << Ym)) return;
        const em = mm(xm + cm, Qm + Km, am + ym);
        (0, cQ.y)(em, Xm) || function(mm, xm, Qm) {
          const am = (0, cQ.o)(mm);
          return 0 === (KQ.o & 1 << Qm) && void 0 !== am && (0, cQ.o)(xm) === am && 0 !== ((0, cQ.k)(xm) & 1 << (0, vQ.l)(Qm))
        }(Xm, em, Ym) || (gm &= ~(1 << Ym))
      })), gm === Om ? Xm : (0, cQ.v)(Xm, gm)
    }
    var DQ = Qm(65984),
      uQ = Qm(6877);

    function PQ(mm) {
      const xm = Em.k[mm];
      if (void 0 === xm || 0 === mm) return null;
      const {
        rootName: Qm,
        rot: am,
        open: Xm,
        metaStr: Om
      } = xm.meta;
      return "door" !== Em.k[Qm].model || Qm.startsWith("_") || null === am || null === Xm ? null : {
        root: Qm,
        rot: am,
        open: Xm,
        hingeRight: (0, uQ.e)(Om)
      }
    }

    function tQ(mm) {
      let {
        root: xm,
        rot: Qm,
        open: am,
        hingeRight: Xm
      } = mm;
      return Xm ? (0, Em.l)((0, uQ.k)(xm, Qm, am)) : 1 !== Qm || am ? (0, Em.l)(`${xm}|meta|rot${Qm}|${am?"open":"closed"}`) : (0, Em.l)(xm)
    }
    const JQ = [new class {
      constructor() {
        this.reshapeOffsets = Mx
      }
      handles(mm) {
        var xm;
        return "Stairs" === (null === (xm = Em.k[mm]) || void 0 === xm ? void 0 : xm.model)
      }
      affects(mm) {
        return this.handles(mm)
      }
      shape(mm, xm, Qm, am, Xm) {
        const Om = this.stairsOf(Xm),
          nm = this.cornerAt(mm, xm, Qm, am, Om),
          gm = Om.half === Ix.e.top ? "top" : "bot";
        return (0, Em.l)(`${Em.k[Xm].meta.rootName}|meta|rot${Om.rot}|${gm}${null===nm?"":`|${nm}`}`)
      }
      stairsOf(mm) {
        const {
          rot: xm,
          halfblockPlacement: Qm
        } = Em.k[mm].meta;
        return {
          rot: xm,
          half: Qm
        }
      }
      stairsAt(mm, xm, Qm, am) {
        const Xm = mm(xm, Qm, am);
        return this.handles(Xm) ? this.stairsOf(Xm) : null
      }
      cornerAt(mm, xm, Qm, am, Xm) {
        let {
          rot: Om,
          half: nm
        } = Xm;
        const gm = Ex[Om],
          Ym = Xm => {
            let [gm, Ym] = Xm;
            const cm = this.stairsAt(mm, xm + gm, Qm, am + Ym);
            return null !== cm && cm.rot === Om && cm.half === nm
          },
          cm = this.stairsAt(mm, xm + gm[0], Qm, am + gm[1]);
        if (null !== cm && cm.half === nm) {
          const mm = Ex[cm.rot];
          if (lx(gm, mm) && !Ym([-mm[0], -mm[1]])) return px(mm, Bx(gm)) ? "outerLeft" : "outerRight"
        }
        const Km = this.stairsAt(mm, xm - gm[0], Qm, am - gm[1]);
        if (null !== Km && Km.half === nm) {
          const mm = Ex[Km.rot];
          if (lx(gm, mm) && !Ym(mm)) return px(mm, Bx(gm)) ? "innerLeft" : "innerRight"
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = Ux, this.rootIds = new Set(hx.j.map((mm => (0, Em.l)(mm))))
      }
      handles(mm) {
        var xm;
        const Qm = null === (xm = Em.k[mm]) || void 0 === xm ? void 0 : xm.meta;
        return void 0 !== Qm && this.rootIds.has(Qm.rootId)
      }
      affects(mm) {
        return this.handles(mm)
      }
      placedBy(mm) {
        return Em.k[mm].meta.rootName === hx.m ? null : hx.m
      }
      shape(mm, xm, Qm, am, Xm) {
        const {
          rootId: Om,
          rootName: nm,
          rot: gm
        } = Em.k[Xm].meta;
        let Ym = 0;
        return hx.u[gm].forEach(((Xm, nm) => {
          var cm;
          let [Km, ym, em] = Xm;
          const Fm = null === (cm = Em.k[mm(xm + Km, Qm + ym, am + em)]) || void 0 === cm ? void 0 : cm.meta;
          (null === Fm || void 0 === Fm ? void 0 : Fm.rootId) === Om && Fm.rot === gm && (Ym |= 1 << nm)
        })), (0, Em.l)((0, hx.g)(nm, gm, Ym))
      }
    }, ...Nx.c.map((mm => new wx.c(mm))), new class {
      constructor() {
        this.reshapeOffsets = Rx
      }
      handles(mm) {
        const xm = Hx(mm);
        return zx.has(xm) || xm === ix.j
      }
      affects(mm) {
        const xm = Hx(mm);
        return Lx.has(xm) || Cx.has(xm) || xm === jx || xm === ix.j || void 0 !== ix.c[xm]
      }
      shape(mm, xm, Qm, am, Xm, Om) {
        const {
          rootName: nm,
          rot: gm
        } = Em.k[Xm].meta;
        return nm === ix.j ? Om ? Xm : function(mm, xm, Qm, am, Xm) {
          const [Om, nm] = ix.g[Xm - 1];
          for (let gm = 1; gm <= ix.H; gm++) {
            const [Ym, cm] = [xm - Om * gm, am - nm * gm], Km = mm(Ym, Qm, cm);
            if (Hx(Km) === ix.j && Em.k[Km].meta.rot === Xm && Wx(xm, Qm, am, Ym, cm)) return (0, Em.l)((0, ix.Z)(Xm, !mQ(Km)))
          }
          return (0, Em.l)((0, ix.Z)(Xm, !1))
        }(mm, xm, Qm, am, gm) : (0, Em.l)((0, ix.L)(nm, gm, function(mm, xm, Qm, am, Xm) {
          const [Om, nm] = ix.g[Xm - 1], gm = (Xm, Om) => function(mm, xm, Qm) {
            var am;
            const Xm = null === (am = Em.k[mm]) || void 0 === am ? void 0 : am.meta;
            if (!Xm) return !1;
            const Om = Xm.rootName,
              nm = Lx.has(Om) || mQ(mm);
            if (!nm && !Cx.has(Om) && Om !== jx) return !1;
            const [gm, Ym] = ix.g[Xm.rot - 1];
            if (nm && gm === -xm && Ym === -Qm) return !0;
            if (Cx.has(Om)) return gm === xm && Ym === Qm;
            const cm = Em.k[mm].name;
            return (Om === jx ? (0, ix.X)(cm, gm, Ym) : Om === qx ? [(0, ix.O)(cm, gm, Ym)] : []).some((mm => {
              let [am, Xm] = mm;
              return am === -xm && Xm === -Qm
            }))
          }(mm(xm + Xm, Qm, am + Om), Xm, Om), Ym = mm(xm - Om, Qm, am - nm), cm = Hx(Ym) === jx && Em.k[Ym].meta.rot === Xm, Km = 1 === ix.c[Hx(mm(xm, Qm - 1, am))] || -1 === ix.c[Hx(mm(xm, Qm + 1, am))];
          if (Km || cm || gm(-Om, -nm)) return null;
          const ym = gm(-nm, Om),
            em = gm(nm, -Om);
          if (ym === em) return null;
          return ym ? "turnLeft" : "turnRight"
        }(mm, xm, Qm, am, gm)))
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = aQ, this.rootId = (0, Em.l)(QQ.q)
      }
      handles(mm) {
        var xm;
        return (null === (xm = Em.k[mm]) || void 0 === xm ? void 0 : xm.meta.rootId) === this.rootId
      }
      affects(mm) {
        return this.handles(mm)
      }
      shape(mm, xm, Qm, am, Xm, Om, nm) {
        const gm = XQ(Xm);
        return Om ? (0, Em.l)(nQ(gm.rot, this.reshapedHalf(mm, xm, Qm, am, gm))) : (0, Em.l)(nQ(gm.rot, nm ? null : this.placedHalf(mm, xm, Qm, am, gm.rot)))
      }
      placedHalf(mm, xm, Qm, am, Xm) {
        const [Om, nm] = xQ.e[Xm];
        for (const [gm, Ym] of [
            ["right", 1],
            ["left", -1]
          ]) {
          const cm = xm + Ym * Om,
            Km = am + Ym * nm,
            ym = OQ(mm, cm, Qm, Km);
          if (null !== ym && ym.rot === Xm && YQ(mm, cm, Qm, Km, ym)) return gm
        }
        return null
      }
      reshapedHalf(mm, xm, Qm, am, Xm) {
        if (null !== Xm.half && gQ(mm, xm, Qm, am, Xm)) return Xm.half;
        for (const Om of ["right", "left"]) {
          const [nm, gm] = (0, QQ.o)(Xm.rot, Om), Ym = OQ(mm, xm + nm, Qm, am + gm);
          if (null !== Ym && Ym.rot === Xm.rot && Ym.half === QQ.s[Om]) return Om
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = vQ.h
      }
      handles(mm) {
        return void 0 !== (0, cQ.u)(mm) || 0 !== (0, cQ.h)(mm)
      }
      affects(mm) {
        return this.handles(mm)
      }
      shape(mm, xm, Qm, am, Xm, Om, nm, gm) {
        if (eQ(Xm, (0, cQ.h)(Xm), Om, nm)) return Om && void 0 !== gm && ! function(mm, xm, Qm, am) {
          return mm.some((mm => {
            let {
              pos: [Xm, Om, nm]
            } = mm;
            return Om === Qm && Math.abs(Xm - xm) + Math.abs(nm - am) <= 1
          }))
        }(gm, xm, Qm, am) ? Xm : this.standingPane(mm, xm, Qm, am, Xm, Om, gm);
        if (Om) return VQ(mm, xm, Qm, am, Xm);
        const Ym = (0, cQ.b)(Xm);
        return (0, cQ.v)(Xm, nm ? Ym : Ym | (0, cQ.g)(Xm))
      }
      standingPane(mm, xm, Qm, am, Xm, Om, nm) {
        const gm = (0, cQ.o)(Xm);
        if (void 0 === gm) return Xm;
        const Ym = void 0 === (0, cQ.u)(Xm),
          cm = (0, cQ.h)(Xm),
          Km = 0 === cm ? 0 : cm === KQ.n ? (0, cQ.k)(Xm) : (0, KQ.J)(cm, 0),
          ym = Om && void 0 !== nm && !Ym ? function(mm, xm, Qm, am, Xm, Om, nm, gm) {
            const Ym = (0, cQ.q)(Xm),
              cm = void 0 === Ym ? 0 : (0, KQ.J)(Ym, 0);
            if (0 === cm || (nm & cm) !== cm || void 0 !== bQ(gm, xm, Qm, am)) return 0;
            const Km = FQ(((xm, Qm, am) => {
              var Xm, Om;
              return null !== (Xm = null === (Om = bQ(gm, xm, Qm, am)) || void 0 === Om ? void 0 : Om.fromBlock) && void 0 !== Xm ? Xm : mm(xm, Qm, am)
            }), xm, Qm, am, Om, nm);
            return (Km & cm) === cm ? Km & ~nm : 0
          }(mm, xm, Qm, am, Xm, gm, Km, nm) : 0,
          em = FQ(mm, xm, Qm, am, gm, Km) & ~ym,
          {
            kind: Fm,
            arms: bm,
            sheet: Vm
          } = (0, KQ.X)((0, cQ.q)(Xm), em, function(mm) {
            return (0, cQ.h)(mm) === KQ.n ? (0, cQ.k)(mm) : 0
          }(Xm), function(mm, xm, Qm, am, Xm) {
            let Om = 0;
            for (const nm of yQ) {
              if (0 === (Xm & 1 << nm)) continue;
              const [gm, Ym, cm] = vQ.h[nm], Km = mm(xm + gm, Qm + Ym, am + cm), ym = (0, cQ.h)(Km);
              0 !== ym && (0 === ((ym === KQ.n ? (0, cQ.k)(Km) : (0, KQ.J)(ym, 0)) & 1 << (1 ^ nm)) && (Om |= 1 << nm))
            }
            return Om
          }(mm, xm, Qm, am, Km)),
          Dm = Ym ? 0 : Om ? (0, cQ.c)(Xm) & KQ.o : KQ.o;
        if (Fm === KQ.n) return (0, cQ.s)(gm, Fm, bm | Dm, Vm);
        const um = 0 !== ym && Fm === (0, cQ.q)(Xm) ? bm & em : bm;
        return (0, cQ.s)(gm, Fm, Ym ? 0 : um | Dm)
      }
    }, new DQ.b, new class {
      constructor() {
        this.reshapeOffsets = []
      }
      handles(mm) {
        return null !== PQ(mm)
      }
      affects() {
        return !1
      }
      shape(mm, xm, Qm, am, Xm, Om, nm) {
        const gm = PQ(Xm);
        if (Om || null === gm) return Xm;
        const [Ym, cm] = xQ.e[gm.rot], Km = PQ(mm(xm + Ym, Qm, am + cm)), ym = !nm && null !== Km && Km.root === gm.root && Km.rot === gm.rot && !Km.hingeRight;
        return tQ({
          ...gm,
          hingeRight: ym
        })
      }
    }];

    function AQ(mm) {
      for (const am of JQ) {
        var xm, Qm;
        if (am.handles(mm)) return null !== (xm = null === (Qm = am.placedBy) || void 0 === Qm ? void 0 : Qm.call(am, mm)) && void 0 !== xm ? xm : null
      }
      return null
    }
    const ZQ = ["Chest", "Loot Chest", "Moonstone Chest"],
      kQ = [{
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

    function oQ(mm) {
      return kQ.find((xm => xm.exactMatch ? mm === xm.name : mm.includes(xm.name)))
    }
    var SQ = Qm(43046),
      TQ = Qm(135),
      rQ = Qm(54634);
    const dQ = new Map([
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
      sQ = [...SQ.b.blockRemoveActionRoots, ...ZQ, ...hx.j, "Board", "Code Block", "Custom Lobby Block"],
      GQ = /^(open|closed|(inner|outer)(Left|Right)|Stacked|books\d+|Roots|\w*GrassRoots|Growing|FreshlyGrown|empty|full|Lit)$/;
    let fQ = null;

    function hQ() {
      return fQ ??= function() {
        const mm = UQ(),
          xm = Math.max(...mm.map((mm => Em.k[mm].id))) + 1,
          Qm = new Int32Array(xm),
          am = new Int32Array(xm),
          Xm = new Uint8Array(xm).fill(1),
          Om = new Uint8Array(xm),
          nm = new Uint8Array(xm),
          gm = new Array(xm).fill("Air"),
          Ym = new Map,
          cm = mm => {
            let xm = Ym.get(mm);
            return void 0 === xm && (xm = Ym.size + 1, Ym.set(mm, xm)), xm
          },
          Km = new Set(sQ);
        for (const em of mm) {
          var ym;
          const {
            id: mm,
            meta: xm,
            altActionable: Ym,
            canBePlacedOver: Fm
          } = Em.k[em];
          Qm[mm] = cm(NQ(em));
          const bm = xm.stairsCorner;
          if (null === bm) am[mm] = Qm[mm];
          else {
            const Qm = bm.endsWith("Right");
            am[mm] = cm(`${xm.rootName}|rot${Qm?xm.rot%4+1:xm.rot}|${xm.halfblockPlacement}|${bm.replace("Right","Left")}`)
          }
          Xm[mm] = Fm ? 1 : 0, Om[mm] = Ym || null !== xm.open || em in rQ.d || Km.has(xm.rootName) || void 0 !== oQ(xm.rootName) ? 1 : 0;
          const {
            rootName: Vm
          } = xm;
          nm[mm] = null !== xm.open || ZQ.includes(Vm) || Vm.includes("Bookshelf") || Vm.includes("Mailbox") ? 1 : 0, gm[mm] = null !== (ym = AQ(mm)) && void 0 !== ym ? ym : Vm
        }
        return {
          kinds: Qm,
          shapes: am,
          empty: Xm,
          inUse: Om,
          ownAltActionMessage: nm,
          placingItems: gm
        }
      }(), fQ
    }

    function UQ() {
      return Object.keys(Em.k).filter((mm => Em.k[mm].name === mm))
    }

    function NQ(mm) {
      var xm;
      const Qm = Em.k[mm],
        {
          rootName: am,
          rot: Xm
        } = Qm.meta,
        Om = (0, cQ.u)(Qm.id);
      if (0 !== (0, cQ.b)(Qm.id)) {
        if (void 0 !== Om && Om !== Qm.id) return NQ(Em.k[Om].name)
      } else if (void 0 !== Om || 0 !== (0, cQ.h)(Qm.id)) return am;
      const [, ...nm] = (null !== (xm = Qm.rootMetaDesc) && void 0 !== xm ? xm : mm).split("|"), gm = nm.filter((mm => !("meta" === mm || GQ.test(mm) || (0, Nx.u)(Qm) && /^[nesw]+$/.test(mm) || hx.j.includes(am) && /^[lrud]+$/.test(mm) || TQ.o.includes(am) && /^(left|right)$/.test(mm))));
      return [am, ...gm].map((mm => "fenceGate" === Qm.model && mm === `rot${Xm}` ? "rot" + ((Xm - 1) % 2 + 1) : mm)).join("|")
    }

    function wQ(mm, xm) {
      const {
        kinds: Qm,
        shapes: am
      } = hQ();
      return Qm[mm] === Qm[xm] || am[mm] === am[xm]
    }

    function IQ(mm) {
      return 1 === hQ().empty[mm]
    }

    function EQ(mm) {
      return hQ().placingItems[mm]
    }

    function BQ(mm) {
      return dQ.get(Em.k[mm].meta.rootName)
    }
    var pQ = Qm(66325),
      lQ = Qm(898);
    class MQ {
      constructor(mm) {
        this.api = mm, this.chunks = [], this.versions = [], this.lastCheckMs = -1 / 0
      }
      watch(mm) {
        const xm = lQ.g.vy;
        this.chunks = [];
        for (let Qm = 0; Qm < mm.length; Qm += 3) {
          const am = Math.floor(mm[Qm] / xm),
            Xm = Math.floor(mm[Qm + 1] / xm),
            Om = Math.floor(mm[Qm + 2] / xm);
          this.watches(am, Xm, Om) || this.chunks.push(am, Xm, Om)
        }
        this.versions = [], this.lastCheckMs = -1 / 0, this.changed()
      }
      changed() {
        const mm = performance.now();
        if (mm - this.lastCheckMs < 100) return !1;
        this.lastCheckMs = mm;
        let xm = !1;
        for (let Qm = 0; Qm < this.chunks.length; Qm += 3) {
          const mm = this.api.getChunkVersion(this.chunks[Qm], this.chunks[Qm + 1], this.chunks[Qm + 2]);
          this.versions[Qm / 3] !== mm && (this.versions[Qm / 3] = mm, xm = !0)
        }
        return xm
      }
      watches(mm, xm, Qm) {
        for (let am = 0; am < this.chunks.length; am += 3)
          if (this.chunks[am] === mm && this.chunks[am + 1] === xm && this.chunks[am + 2] === Qm) return !0;
        return !1
      }
    }
    var iQ = Qm(66320);

    function WQ(mm, xm, Qm, am, Xm) {
      if (!mm.isBlockInLoadedChunk(xm, am - 6, Qm) || !mm.isBlockInLoadedChunk(xm, am + 6 + Xm, Qm) || !mm.canModifyBlockAt(xm, am, Qm)) return NaN;
      let Om = am - 1;
      if (0 !== mm.getBlockId(xm, Om, Qm)) {
        for (; Om < am + 6 && 0 !== mm.getBlockId(xm, Om + 1, Qm);) Om++;
        return Om
      }
      for (; Om > am - 6;)
        if (Om--, 0 !== mm.getBlockId(xm, Om, Qm)) return Om;
      return NaN
    }

    function jQ(mm, xm, Qm, am, Xm) {
      let Om = 0;
      for (let nm = am + 1; nm <= am + Xm; nm++) 0 !== mm.getBlockId(xm, nm, Qm) && Om++;
      return Om
    }

    function qQ(mm) {
      const xm = new Map;
      for (const nm of mm) {
        var Qm;
        if (Number.isNaN(nm)) return null;
        xm.set(nm, (null !== (Qm = xm.get(nm)) && void 0 !== Qm ? Qm : 0) + 1)
      }
      let am = NaN,
        Xm = 0;
      for (const [nm, gm] of xm)(gm > Xm || gm === Xm && nm < am) && (am = nm, Xm = gm);
      let Om = 0;
      for (const nm of mm) Om += Math.abs(nm - am);
      return Om
    }

    function zQ(mm, xm, Qm, am) {
      const {
        eye: Xm,
        forward: Om,
        tanHalfFovX: nm,
        tanHalfFovY: gm
      } = mm, [Ym, cm] = function(mm) {
        let [xm, Qm, am] = mm;
        const Xm = Math.hypot(xm, am),
          [Om, nm] = [am / Xm, -xm / Xm];
        return [
          [Om, 0, nm],
          [Qm * nm, am * Om - xm * nm, -Qm * Om]
        ]
      }(Om), [Km, ym] = [xm * nm, Qm * gm], em = Om[0] + Km * Ym[0] + ym * cm[0], Fm = Om[1] + ym * cm[1], bm = Om[2] + Km * Ym[2] + ym * cm[2], Vm = (am - Xm[1]) / Fm;
      return Vm > 0 && Vm < 1 / 0 ? [Xm[0] + Vm * em, Xm[2] + Vm * bm] : null
    }
    const LQ = "plotsBlueprintPlacementChanged",
      CQ = {
        size: .9,
        alpha: .2,
        crossed: !1
      };
    class RQ {
      constructor(mm, xm) {
        this.api = mm, this.localPlayerId = xm, this.placing = null, this.view = null, this.camera = {
          eye: [0, 0, 0],
          forward: [0, 0, 1],
          tanHalfFovX: 1,
          tanHalfFovY: 1
        }, this.chunkWatch = void 0, this.meshes = void 0, this.start = mm => {
          var xm, Qm, am, Om;
          const nm = null !== (xm = null === (Qm = this.placing) || void 0 === Qm ? void 0 : Qm.rotation) && void 0 !== xm ? xm : 0,
            {
              size: gm
            } = Yx(mm, nm),
            Ym = this.api.gJ(this.localPlayerId),
            [cm, Km] = null !== (am = null !== (Om = function(mm, xm, Qm, am) {
              const [Xm, Om, nm] = xm, [gm, Ym, cm] = [Math.floor(Qm[0]), Math.floor(Qm[1]), Math.floor(Qm[2])], Km = 6 + Math.max(Xm, nm) / 2, [ym, em] = [Math.ceil(Km + Xm / 2), Math.ceil(Km + nm / 2)], [Fm, bm] = [gm - ym, cm - em], [Vm, Dm] = [2 * ym + 1, 2 * em + 1], um = new Float64Array(Vm * Dm), Pm = new Uint16Array(Vm * Dm);
              for (let km = 0; km < Vm; km++)
                for (let xm = 0; xm < Dm; xm++) {
                  const Qm = WQ(mm, Fm + km, bm + xm, Ym, Om);
                  um[km * Dm + xm] = Qm, Number.isNaN(Qm) || (Pm[km * Dm + xm] = jQ(mm, Fm + km, bm + xm, Qm, Om))
                }
              const tm = Math.hypot(am[0], am[2]),
                Jm = [];
              let Am = null,
                Zm = 1 / 0;
              for (let km = 0; km + Xm <= Vm; km++)
                for (let mm = 0; mm + nm <= Dm; mm++) {
                  const [xm, Om] = [Fm + km, bm + mm], [Ym, ym] = [xm + Xm / 2 - Qm[0], Om + nm / 2 - Qm[2]], em = Math.hypot(Ym, ym);
                  if (em > Km || gm >= xm - 2 && gm < xm + Xm + 2 && cm >= Om - 2 && cm < Om + nm + 2) continue;
                  Jm.length = 0;
                  let Vm = 0;
                  for (let Qm = 0; Qm < Xm; Qm++)
                    for (let xm = 0; xm < nm; xm++) Jm.push(um[(km + Qm) * Dm + mm + xm]), Vm += Pm[(km + Qm) * Dm + mm + xm];
                  const om = qQ(Jm);
                  if (null === om) continue;
                  const Sm = em + 3 * (om + Vm) + (1 - (0 === tm ? 1 : (Ym * am[0] + ym * am[2]) / (em * tm))) / 2 * 6;
                  Sm < Zm && (Zm = Sm, Am = [xm, Om])
                }
              return Am
            }(this.api, gm, Ym, this.camera.forward)) && void 0 !== Om ? Om : this.cornerOnTarget(gm)) && void 0 !== am ? am : [Math.floor(Ym[0]) + 2, Math.floor(Ym[2])];
          this.placing = {
            id: mm,
            rotation: nm,
            corner: [cm, this.playerLevel(), Km],
            sent: null,
            refusals: 0,
            hover: null,
            drag: null,
            moved: !1,
            stillSinceMs: performance.now()
          }, this.update(), this.api.sendMessageToServer(Xm, {
            plotsBlueprintAction: "plotsPreview"
          })
        }, this.rotate = () => {
          const {
            id: mm,
            rotation: xm,
            corner: Qm
          } = this.placing, Xm = am[(am.indexOf(xm) + 1) % am.length], [Om, , nm] = Yx(mm, xm).size, [gm, , Ym] = Yx(mm, Xm).size;
          this.moveTo(Qm[0] + Math.floor(Om / 2) - Math.floor(gm / 2), Qm[2] + Math.floor(nm / 2) - Math.floor(Ym / 2), Xm)
        }, this.hoverAt = (mm, xm) => {
          this.placing.hover = [mm, xm], this.moveCentreTo(this.camera, mm, xm)
        }, this.endHover = () => {
          this.placing.hover = null
        }, this.beginDrag = (mm, xm) => {
          const Qm = this.placing,
            {
              eye: am,
              forward: Xm,
              tanHalfFovX: Om,
              tanHalfFovY: nm
            } = this.camera,
            gm = {
              eye: [am[0], am[1], am[2]],
              forward: [Xm[0], Xm[1], Xm[2]],
              tanHalfFovX: Om,
              tanHalfFovY: nm
            },
            Ym = Qm.corner[1],
            cm = zQ(gm, mm, xm, Ym);
          Qm.hover = null, Qm.drag = cm && {
            view: gm,
            ground: cm,
            corner: [Qm.corner[0], Qm.corner[2]],
            level: Ym
          }
        }, this.dragTo = (mm, xm) => {
          const Qm = this.placing.drag,
            am = Qm && zQ(Qm.view, mm, xm, Qm.level);
          null !== Qm && null !== am && this.moveTo(Qm.corner[0] + Math.round(am[0] - Qm.ground[0]), Qm.corner[1] + Math.round(am[1] - Qm.ground[1]))
        }, this.endDrag = () => {
          this.placing.drag = null
        }, this.tap = () => {
          const mm = this.view;
          mm.waiting || (mm.blocked ? this.LK({
            ...mm,
            refusals: ++this.placing.refusals
          }) : this.build())
        }, this.build = () => {
          const mm = this.placing,
            {
              id: xm,
              rotation: Qm,
              corner: am
            } = mm;
          this.api.sendMessageToServer(Xm, {
            plotsBlueprintAction: "plotsPlace",
            plotsBlueprintId: xm,
            plotsCornerX: am[0],
            plotsCornerY: am[1],
            plotsCornerZ: am[2],
            plotsRotation: Qm
          }), mm.sent = {
            atMs: performance.now(),
            corner: [...am],
            rotation: Qm,
            timedOut: !1
          }, this.update()
        }, this.stop = () => {
          null !== this.placing && (this.close(), this.api.sendMessageToServer(Xm, {
            plotsBlueprintAction: "plotsPreviewOff"
          }))
        }, this.chunkWatch = new MQ(mm), this.meshes = new iQ.l(mm)
      }
      getView() {
        return this.view
      }
      Py() {
        const mm = this.placing;
        null !== mm && (null !== mm.sent && !mm.sent.timedOut && performance.now() - mm.sent.atMs > fx.e ? (mm.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(mm) || this.chunkWatch.changed() || this.view.settled !== HQ(mm, this.view.blocked)) && this.update())
      }
      afterRender(mm) {
        ! function(mm, xm) {
          for (let Qm = 0; Qm < 3; Qm++) xm.eye[Qm] = mm.cameraPosition[Qm], xm.forward[Qm] = mm.cameraDirection[Qm];
          xm.tanHalfFovX = mm.tanHalfFovX, xm.tanHalfFovY = mm.tanHalfFovY
        }(mm, this.camera);
        const xm = this.placing;
        null !== xm && null !== xm.hover && this.moveCentreTo(this.camera, xm.hover[0], xm.hover[1])
      }
      Dy(mm) {
        const xm = this.placing;
        if (null === xm || null === xm.sent || "active" !== mm[0]) return;
        const {
          sent: Qm
        } = xm, [, am, Xm, Om, nm, gm, Ym] = mm;
        Xm && am === xm.id && Ym === Qm.rotation && Om === Qm.corner[0] && nm === Qm.corner[1] && gm === Qm.corner[2] && this.close()
      }
      endFromServer() {
        null !== this.placing && this.close()
      }
      dispose() {
        this.meshes.dispose()
      }
      cornerOnTarget(mm) {
        let [xm, , Qm] = mm;
        const am = this.api.getTargetedBlock();
        if (null === am) return null;
        const [Xm, , Om] = am.position;
        return [Xm - Math.floor(xm / 2), Om - Math.floor(Qm / 2)]
      }
      playerLevel() {
        var mm;
        const [xm, Qm, am] = this.api.gJ(this.localPlayerId);
        if (null !== (mm = this.api.getLocalPlayerMovement()) && void 0 !== mm && mm.onGround) return Math.ceil(Qm - .01);
        const [Xm, Om, nm] = [Math.floor(xm), Math.floor(Qm), Math.floor(am)];
        for (let gm = Om; gm >= Om - 2; gm--)
          if (this.api.isSolidToPlayerBlockId(this.api.getBlockId(Xm, gm, nm))) return gm + 1;
        return Om
      }
      followPlayerLevel(mm) {
        if (ma(mm)) return !1;
        const xm = this.playerLevel();
        return xm !== mm.corner[1] && (mm.corner[1] = xm, !0)
      }
      moveCentreTo(mm, xm, Qm) {
        const am = this.placing,
          Xm = zQ(mm, xm, Qm, am.corner[1]);
        if (null !== Xm) {
          const [mm, , xm] = Yx(am.id, am.rotation).size;
          this.moveTo(Math.round(Xm[0] - mm / 2), Math.round(Xm[1] - xm / 2))
        }
      }
      moveTo(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const am = this.placing;
        if (ma(am)) return;
        const [Xm, Om, nm] = am.corner;
        if (this.centreOnPlot(Xm, nm) && !this.centreOnPlot(mm, xm, Qm))
          if (this.centreOnPlot(mm, nm, Qm)) xm = nm;
          else {
            if (!this.centreOnPlot(Xm, xm, Qm)) return;
            mm = Xm
          } mm === Xm && xm === nm && Qm === am.rotation || (am.rotation = Qm, am.corner = [mm, Om, xm], am.moved = !0, am.stillSinceMs = performance.now(), this.update())
      }
      centreOnPlot(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const {
          id: am,
          corner: Xm
        } = this.placing, [Om, , nm] = Yx(am, Qm).size;
        return this.api.canModifyBlockAt(mm + Math.floor(Om / 2), Xm[1], xm + Math.floor(nm / 2))
      }
      close() {
        this.placing = null, this.meshes.dispose(), this.LK(null)
      }
      update() {
        const {
          id: mm,
          rotation: xm,
          corner: Qm,
          refusals: am
        } = this.placing, Xm = new iQ.k, Om = [];
        let nm = !1,
          gm = 0;
        for (const {
            offset: ym,
            block: em
          }
          of Yx(mm, xm).cells) {
          const [mm, xm, am] = [Qm[0] + ym[0], Qm[1] + ym[1], Qm[2] + ym[2]];
          Om.push(mm, xm, am);
          const Ym = !this.api.canModifyBlockAt(mm, xm, am),
            cm = this.api.getBlockId(mm, xm, am),
            Km = !IQ(cm) && !wQ(this.api.blockNameToBlockId(em), cm);
          nm ||= Ym, gm += Km ? 1 : 0, Ym || Km ? Xm.add(mm, xm, am, iQ.f, iQ.c) : Xm.add(mm, xm, am, BQ(em), CQ, (0, pQ.h)(em))
        }
        this.chunkWatch.watch(Om), this.meshes.show(Xm.toArray());
        const Ym = this.view,
          cm = ma(this.placing),
          Km = HQ(this.placing, nm);
        (null === Ym || void 0 === Ym ? void 0 : Ym.id) === mm && Ym.blocked === nm && Ym.toClear === gm && Ym.waiting === cm && Ym.refusals === am && Ym.settled === Km || this.LK({
          id: mm,
          blocked: nm,
          toClear: gm,
          waiting: cm,
          refusals: am,
          settled: Km
        })
      }
      LK(mm) {
        this.view = mm, km.k.LK(LQ, mm, !0)
      }
    }

    function HQ(mm, xm) {
      let {
        moved: Qm,
        stillSinceMs: am
      } = mm;
      return !xm && performance.now() - am >= (Qm ? 1500 : 6e3)
    }

    function ma(mm) {
      let {
        sent: xm
      } = mm;
      return null !== xm && !xm.timedOut
    }
    var xa = Qm(7656);
    class Qa {
      constructor(mm) {
        this.placement = mm, this.press = null
      }
      down(mm) {
        if (null !== this.press) return !1;
        const {
          id: xm,
          mouse: Qm,
          x: am,
          y: Xm,
          atMs: Om
        } = mm;
        return this.press = {
          id: xm,
          mouse: Qm,
          x: am,
          y: Xm,
          atMs: Om,
          moved: !1
        }, Qm || this.placement.beginDrag(mm.ndcX, mm.ndcY), !0
      }
      move(mm) {
        const xm = this.press;
        null !== xm && xm.id === mm.id && (xm.moved ||= Math.hypot(mm.x - xm.x, mm.y - xm.y) > 8), mm.mouse ? this.placement.hoverAt(mm.ndcX, mm.ndcY) : (null === xm || void 0 === xm ? void 0 : xm.id) === mm.id && this.placement.dragTo(mm.ndcX, mm.ndcY)
      }
      up(mm) {
        const xm = this.press;
        (null === xm || void 0 === xm ? void 0 : xm.id) === mm.id && (this.move(mm), this.end(), !xm.moved && (xm.mouse || mm.atMs - xm.atMs <= 250) && this.placement.tap())
      }
      cancel(mm) {
        var xm;
        (null === (xm = this.press) || void 0 === xm ? void 0 : xm.id) === mm && this.end()
      }
      leave(mm) {
        let {
          id: xm,
          mouse: Qm
        } = mm;
        Qm && this.placement.endHover(), this.cancel(xm)
      }
      end() {
        this.press.mouse || this.placement.endDrag(), this.press = null
      }
    }
    const aa = "PlotsPlacementLayer";

    function Xa(mm) {
      let {
        placement: xm
      } = mm;
      return null === (0, Ym.h)(LQ, xm.getView()) ? null : (0, Nm.jsx)(Oa, {
        placement: xm
      })
    }

    function Oa(mm) {
      let {
        placement: xm
      } = mm;
      (0, xa.e)(!0, !0, aa);
      const Qm = (0, Om.useMemo)((() => new Qa(xm)), [xm]);
      return (0, Nm.jsx)("div", {
        className: "PlotsPlacementLayer",
        onPointerDown: mm => {
          "mouse" === mm.pointerType && 0 !== mm.button || !Qm.down(na(mm)) || mm.currentTarget.setPointerCapture(mm.pointerId)
        },
        onPointerMove: mm => {
          Qm.move(na(mm))
        },
        onPointerUp: mm => {
          Qm.up(na(mm))
        },
        onPointerCancel: mm => {
          Qm.cancel(mm.pointerId)
        },
        onLostPointerCapture: mm => {
          Qm.cancel(mm.pointerId)
        },
        onPointerLeave: mm => {
          Qm.leave(na(mm))
        },
        "aria-hidden": !0
      })
    }

    function na(mm) {
      const {
        left: xm,
        top: Qm,
        width: am,
        height: Xm
      } = mm.currentTarget.getBoundingClientRect();
      return {
        id: mm.pointerId,
        mouse: "mouse" === mm.pointerType,
        x: mm.clientX,
        y: mm.clientY,
        ndcX: (mm.clientX - xm) / am * 2 - 1,
        ndcY: 1 - (mm.clientY - Qm) / Xm * 2,
        atMs: mm.timeStamp
      }
    }

    function ga() {
      return (0, sx.x)().some((mm => mm !== sx.f && mm !== aa))
    }
    const Ya = 2500;

    function va(mm) {
      let {
        hud: xm,
        guide: Qm,
        tracker: am,
        placement: Xm,
        children: nm
      } = mm;
      const {
        t: ym
      } = (0, Km.A)(), {
        isTouchScreen: em
      } = (0, gm.s)(["isTouchScreen"]), Fm = (0, Ym.h)(Fx, xm.getGuide()), bm = (0, Ym.h)(ex, xm.getPlot()), Vm = (0, Ym.h)(vx, am.get()), Dm = function(mm) {
        const {
          loadingOverlayVisible: xm
        } = (0, gm.s)(["loadingOverlayVisible"]), Qm = (0, rx.m)(), am = (0, Gx.b)(), [Xm, nm] = (0, Om.useState)(ga);
        (0, Om.useEffect)((() => {
          const mm = () => {
            nm(ga())
          };
          mm();
          const xm = (0, sx.u)(mm),
            Qm = (0, sx.q)(mm);
          return () => {
            xm(), Qm()
          }
        }), []);
        const cm = (0, Ym.h)(LQ, mm.getView()),
          Km = "clientGame" === (0, dx.B)(Qm);
        return {
          hudHidden: am || xm,
          journalOpen: Km,
          covered: Xm || Qm.length > 0 && !Km,
          placing: null === cm ? null : cm.settled ? "placeBuild" : "placeSpot"
        }
      }(Xm), um = function(mm, xm, Qm) {
        return "none" === mm[0] || Qm.hudHidden || Qm.journalOpen || Qm.covered ? null : null !== Qm.placing ? Qm.placing : null !== xm ? "build" : "choose" === mm[1] ? "openJournal" : null
      }(Fm, null === Vm ? null : Vm.id, Dm), Pm = function() {
        const [mm, xm] = (0, Om.useState)(null), [Qm, am] = (0, Om.useState)(!1);
        return (0, Ym.d)(bx, (() => {
          xm(performance.now())
        })), (0, Om.useEffect)((() => {
          if (null === mm) return;
          const xm = window.setTimeout((() => {
              am(!0)
            }), Ya),
            Qm = window.setTimeout((() => {
              am(!1)
            }), 7500);
          return () => {
            window.clearTimeout(xm), window.clearTimeout(Qm)
          }
        }), [mm]), Qm
      }() && !Dm.hudHidden && !Dm.covered && !Dm.journalOpen && null === Dm.placing, [tm, Jm] = (0, Om.useState)(!1);
      (0, Om.useEffect)((() => {
        Dm.journalOpen && Jm(!0)
      }), [Dm.journalOpen]);
      const [Am, km] = (0, Om.useState)(null), [om, Sm] = (0, Om.useState)(null), [Tm, rm] = (0, Om.useState)(null), dm = (0, Om.useMemo)((() => ({
        hint: um,
        journalRef: km,
        placementCardRef: Sm,
        buildRef: rm
      })), [um]), sm = "plot" === bm[0] && "own" === bm[5], Gm = em && !tm && sm ? {
        onSkip: Qm.skip
      } : null;
      return (0, Nm.jsxs)(Zm.Provider, {
        value: dm,
        children: [nm, "openJournal" === um && null !== Am && (0, Nm.jsx)(Ax, {
          target: Am,
          placement: "left",
          spotlight: Gm,
          children: em ? ym("plotsGame:guideOpenJournal") : ym("plotsGame:guideOpenJournalKeys", {
            key: (0, cm.k)(wm)
          })
        }), "placeSpot" === um && null !== om && (0, Nm.jsxs)(Nm.Fragment, {
          children: [em && (0, Nm.jsx)(Tx, {}), (0, Nm.jsx)(Ax, {
            target: om,
            placement: "top",
            children: ym(em ? "plotsGame:guidePlaceSpotTouch" : "plotsGame:guidePlaceSpotMouse")
          })]
        }), "placeBuild" === um && null !== Tm && null !== om && (0, Nm.jsx)(Ax, {
          target: em ? Tm : om,
          placement: "top",
          children: ym(em ? "plotsGame:guidePlaceBuildTouch" : "plotsGame:guidePlaceBuildMouse")
        }), "build" === um && null !== Vm && (0, Nm.jsx)(ox, {
          progress: Vm,
          guide: Qm
        }), Pm && null !== Am && (0, Nm.jsx)(Ax, {
          target: Am,
          placement: "left",
          children: ym("plotsGame:guideMoreBuilds")
        })]
      })
    }
    var ca = Qm(65959),
      Ka = Qm(65968);
    class ya {
      constructor(mm, xm, Qm) {
        this.api = mm, this.localPlayerId = xm, this.nextCell = Qm, this.hand = null, this.skip = () => {
          this.api.sendMessageToServer("plotsGuideSkip", null)
        }, this.bindHand = mm => {
          this.hand = mm
        }
      }
      afterRender(mm) {
        const xm = this.hand;
        if (null === xm) return;
        const Qm = this.nextCell.get();
        if (null === Qm) return void(0, ca.g)(xm, !0);
        const am = (0, Ka.e)(xm, mm, this.api.getPositionView(this.localPlayerId), Qm, 1, 40);
        null !== am && (0, ca.d)(xm, Math.round(100 * am.x) / 100, Math.round(100 * am.y) / 100)
      }
    }
    var ea = Qm(1934),
      Fa = Qm(7663),
      ba = Qm(1136);
    const Va = {
        farm_hut: Qm.p + "static/media/farm_hut.6896d8a2c96c4aa7f2fd.webp",
        farm_house: Qm.p + "static/media/farm_house.cec7df65d0fe7e2bda7f.webp",
        farm_barn: Qm.p + "static/media/farm_barn.be0d2b53d8dee46c2a20.webp",
        rusticHome_tent: Qm.p + "static/media/rusticHome_tent.e0c857b94eb15660ffce.webp",
        rusticHome_cabin: Qm.p + "static/media/rusticHome_cabin.d6d2030fc12c0f2f3bdd.webp",
        rusticHome_house: Qm.p + "static/media/rusticHome_house.4e3af79cf97326dfd0f6.webp",
        market_stand: Qm.p + "static/media/market_stand.945ed55a5fced389f3f2.webp",
        market_stall: Qm.p + "static/media/market_stall.9a562807f9dff591618a.webp",
        market_shop: Qm.p + "static/media/market_shop.190d8a0a0ea37a0db19e.webp",
        castle_wall: Qm.p + "static/media/castle_wall.a836dd2c0361ad566caa.webp",
        castle_gate: Qm.p + "static/media/castle_gate.84f01ebbd69b2fa991ce.webp",
        castle_tower: Qm.p + "static/media/castle_tower.f93382e3a0eeb3089817.webp"
      },
      Da = ["plotsGame:guideEffortQuick", "plotsGame:guideEffortMedium", "plotsGame:guideEffortBigger"],
      ua = ["market_stand", "rusticHome_tent", "farm_hut"].map((mm => ({
        id: mm,
        blocks: Yx(mm, 0).cells.length
      }))).sort(((mm, xm) => mm.blocks - xm.blocks)).map(((mm, xm) => ({
        ...mm,
        effortKey: Da[xm]
      })));

    function Pa(mm) {
      let {
        onBuild: xm
      } = mm;
      const {
        t: Qm
      } = (0, Km.A)();
      return (0, Nm.jsx)("div", {
        className: "PlotsJournalBookPages PlotsGuideChooserCover",
        children: (0, Nm.jsxs)("div", {
          className: "PlotsGuideChooser",
          children: [(0, Nm.jsx)("h3", {
            className: "PlotsGuideChooserTitle",
            children: Qm("plotsGame:guidePickTitle")
          }), (0, Nm.jsxs)("p", {
            className: "PlotsGuideChooserNote",
            children: [(0, Nm.jsx)("img", {
              src: ux,
              alt: "",
              draggable: !1
            }), Qm("plotsGame:guidePickNote")]
          }), (0, Nm.jsx)("div", {
            className: "PlotsGuideChooserStarters",
            children: ua.map((mm => {
              let {
                id: am,
                blocks: Xm,
                effortKey: Om
              } = mm;
              return (0, Nm.jsxs)("article", {
                className: "PlotsGuideStarter",
                children: [(0, Nm.jsx)("button", {
                  type: "button",
                  className: "PlotsGuideStarterSketch",
                  tabIndex: -1,
                  "aria-hidden": !0,
                  "data-pad-ignore": !0,
                  onClick: () => {
                    xm(am)
                  },
                  children: (0, Nm.jsx)("img", {
                    src: Va[am],
                    alt: "",
                    draggable: !1
                  })
                }), (0, Nm.jsxs)("div", {
                  className: "PlotsGuideStarterInfo",
                  children: [(0, Nm.jsxs)("span", {
                    className: "PlotsGuideStarterText",
                    children: [(0, Nm.jsx)("span", {
                      className: "PlotsGuideStarterName",
                      children: Qm(rm(am).displayName.translationKey)
                    }), (0, Nm.jsx)("span", {
                      className: "PlotsGuideStarterEffort",
                      children: Qm(Om)
                    }), (0, Nm.jsx)("span", {
                      className: "PlotsGuideStarterBlocks",
                      children: Qm("plotsGame:journalBlocks", {
                        blocks: String(Xm)
                      })
                    })]
                  }), (0, Nm.jsx)(ea.l, {
                    onClick: () => {
                      xm(am)
                    },
                    children: Qm("plotsGame:placementBuild")
                  })]
                })]
              }, am)
            }))
          })]
        })
      })
    }

    function ta(mm) {
      let {
        direction: xm,
        disabled: Qm,
        onTurn: am
      } = mm;
      const {
        t: Xm
      } = (0, Km.A)();
      return (0, Nm.jsx)("div", {
        className: em()("PlotsJournalArrow", xm),
        children: (0, Nm.jsx)(ea.f, {
          disabled: Qm,
          ariaLabel: Xm("Forward" === xm ? "plotsGame:journalNextPage" : "plotsGame:journalPreviousPage"),
          onClick: () => {
            am(xm)
          },
          children: (0, Nm.jsx)(Dm.d, {
            name: "angle-up"
          })
        })
      })
    }
    var Ja = Qm(6399);
    const Aa = {
      small: "plotsGame:journalTierSmall",
      medium: "plotsGame:journalTierMedium",
      large: "plotsGame:journalTierLarge"
    };

    function Za(mm) {
      let {
        page: xm,
        building: Qm,
        onBuild: am,
        onPutAway: Xm
      } = mm;
      const {
        t: Om
      } = (0, Km.A)(), {
        displayName: nm,
        tier: gm
      } = rm(xm.id), Ym = Yx(xm.id, 0).cells.length, cm = "locked" === xm.state, ym = Qm ? ea.f : ea.l;
      return (0, Nm.jsxs)("article", {
        className: em()("PlotsJournalPage", {
          Locked: cm
        }),
        children: [(0, Nm.jsx)("h3", {
          className: "PlotsJournalPageName",
          children: Om(nm.translationKey)
        }), (0, Nm.jsxs)("div", {
          className: "PlotsJournalPageMeta",
          children: [Om(Aa[gm]), " \xb7 ", Om("plotsGame:journalBlocks", {
            blocks: String(Ym)
          })]
        }), (0, Nm.jsxs)("div", {
          className: "PlotsJournalSketch",
          children: [Tm.map((mm => (0, Nm.jsx)("img", {
            className: em()({
              Shown: mm === xm.id
            }),
            src: Va[mm],
            alt: "",
            draggable: !1
          }, mm))), "completed" === xm.state && (0, Nm.jsx)("span", {
            className: "PlotsJournalStamp",
            children: Om("plotsGame:journalBuilt")
          }), cm && (0, Nm.jsx)("span", {
            className: "PlotsJournalLock",
            children: (0, Nm.jsx)(Dm.d, {
              name: "lock"
            })
          })]
        }), null !== xm.note && (0, Nm.jsx)("p", {
          className: "PlotsJournalNote",
          children: Om(xm.note)
        }), (0, Nm.jsxs)("div", {
          className: "PlotsJournalPageAction",
          children: ["locked" === xm.state && (0, Nm.jsx)("p", {
            className: "PlotsJournalHint",
            children: Om("plotsGame:journalLocked", {
              name: Om(rm(xm.unlockedBy).displayName.translationKey)
            })
          }), xm.active && (0, Nm.jsxs)(Nm.Fragment, {
            children: [(0, Nm.jsx)("p", {
              className: "PlotsJournalHint Building",
              children: Om("plotsGame:journalBuilding")
            }), (0, Nm.jsx)(ea.g, {
              onClick: Xm,
              children: Om("plotsGame:journalPutAway")
            })]
          }), !cm && !xm.active && (0, Nm.jsx)(ym, {
            onClick: () => {
              am(xm.id)
            },
            children: Om("plotsGame:placementBuild")
          })]
        })]
      })
    }

    function ka(mm) {
      let {
        className: xm,
        page: Qm,
        hidden: am,
        building: Xm,
        journal: nm
      } = mm;
      const gm = (0, Om.useRef)(null);
      return (0, Ja.c)(gm, am), (0, Nm.jsxs)("div", {
        ref: gm,
        className: em()("PlotsJournalSide", xm),
        children: [void 0 !== Qm && (0, Nm.jsx)(Za, {
          page: Qm,
          building: Xm,
          onBuild: nm.build,
          onPutAway: nm.putAway
        }), void 0 === Qm && (0, Nm.jsx)("div", {
          className: "PlotsJournalPage"
        })]
      })
    }
    var oa = Qm(2651);

    function Sa(mm) {
      return Math.cos((0, oa.g)(mm))
    }

    function Ta(mm) {
      return (0, oa.u)(Math.acos(TQ.c.clamp(mm, -1, 1)))
    }

    function ra(mm, xm, Qm, am, Xm) {
      const Om = Math.abs(xm - mm),
        nm = (0, oa.u)(Xm / (Qm * Math.abs(Math.sin((0, oa.g)(mm))))),
        gm = 450 * Math.min(1, Om / am),
        Ym = nm > 0 ? 3 * Om / nm : 1 / 0;
      return Math.round(Math.max(120, Math.min(gm, Ym)))
    }
    class da {
      constructor() {
        this.samples = []
      }
      add(mm, xm) {
        for (this.samples.push({
            x: mm,
            at: xm
          }); xm - this.samples[0].at > 100;) this.samples.shift()
      }
      get() {
        const mm = this.samples[0],
          xm = this.samples[this.samples.length - 1];
        return xm.at > mm.at ? (xm.x - mm.x) / (xm.at - mm.at) : 0
      }
    }
    var sa = Qm(3821);

    function Ga(mm) {
      return Ta(new DOMMatrixReadOnly(getComputedStyle(mm).transform).m11)
    }

    function fa(mm, xm) {
      mm.style.transform = `rotateY(${-xm}deg)`, mm.classList.add("Turning")
    }

    function ha(mm, xm, Qm) {
      const [am, Xm] = (0, Om.useState)(Qm), nm = (0, Om.useRef)(null), gm = (0, Om.useRef)(null), Ym = (0, Om.useRef)({
        Forward: null,
        Back: null
      }), cm = xm ? 2 : 1, Km = xm ? 180 : 90, ym = am - am % cm, em = ym > 0, Fm = ym + cm < mm, bm = (0, Om.useCallback)((() => {
        const mm = gm.current;
        return null === mm ? ym : (gm.current = null, mm.animation.cancel(), (xm = Ym.current[mm.direction]).style.transform = "", xm.classList.remove("Turning"), null === mm.next ? ym : (Xm(mm.next), mm.next));
        var xm
      }), [ym]), Vm = (0, Om.useCallback)(((mm, xm, Qm, am) => {
        const Xm = Ym.current[mm],
          Om = Ga(Xm),
          nm = xm === ("Forward" === mm) ? Km : 0;
        fa(Xm, nm);
        const ym = Xm.animate([{
          transform: `rotateY(${-Om}deg)`
        }, {
          transform: `rotateY(${-nm}deg)`
        }], {
          duration: (0, sa.d)() ? 0 : ra(Om, nm, Xm.offsetWidth, Km, nm > Om ? -Qm : Qm),
          easing: "cubic-bezier(0.25, 0.75, 0.5, 1)"
        });
        gm.current = {
          direction: mm,
          animation: ym,
          next: xm ? am + ("Forward" === mm ? cm : -cm) : null
        }, ym.onfinish = () => {
          var mm;
          (null === (mm = gm.current) || void 0 === mm ? void 0 : mm.animation) === ym && bm()
        }
      }), [cm, Km, bm]), Dm = (0, Om.useCallback)((xm => {
        if (null !== nm.current) return;
        const Qm = bm();
        ("Forward" === xm ? Qm + cm < mm : Qm > 0) && Vm(xm, !0, 0, Qm)
      }), [bm, Vm, cm, mm]);
      (0, Om.useEffect)((() => () => {
        var mm;
        null === (mm = gm.current) || void 0 === mm || mm.animation.cancel()
      }), []), (0, Om.useEffect)((() => {
        const mm = mm => {
          var xm;
          mm.pointerId !== (null === (xm = nm.current) || void 0 === xm ? void 0 : xm.pointerId) || nm.current.following || (nm.current = null)
        };
        return window.addEventListener("pointerup", mm), () => {
          window.removeEventListener("pointerup", mm)
        }
      }), []);
      const um = (mm, xm, Qm) => {
          const am = function(mm, xm, Qm, am) {
            return (mm < 0 ? Qm : am) ? TQ.c.clampAbs(mm, xm) : Math.sign(mm) * xm * (1 - 1 / (.55 * Math.abs(mm) / xm + 1))
          }(mm.base + Qm, cm * mm.width, Fm, em);
          return "Forward" === xm ? Math.min(am, 0) : Math.max(am, 0)
        },
        Pm = (mm, xm) => {
          const Qm = nm.current;
          if (nm.current = null, null === Qm.direction) return;
          Qm.speed.add(mm, xm);
          const am = Qm.speed.get(),
            Xm = um(Qm, Qm.direction, mm - Qm.x);
          Vm(Qm.direction, null !== function(mm, xm, Qm, am, Xm) {
            if (Math.abs(xm) >= .3 ? Math.sign(xm) !== Math.sign(mm) : Math.abs(mm) < .5 * Qm) return null;
            const Om = mm < 0 ? "Forward" : "Back";
            return ("Forward" === Om ? am : Xm) ? Om : null
          }(Xm, am, cm * Qm.width, Fm, em), am, ym)
        },
        tm = {
          onPointerDown: mm => {
            var xm;
            if (!mm.isPrimary || 0 !== mm.button || null !== gm.current && null !== mm.target.closest("button")) return;
            const Qm = new da;
            Qm.add(mm.clientX, mm.timeStamp);
            const am = Ym.current.Forward.offsetWidth,
              Xm = gm.current;
            gm.current = null;
            let Om = 0;
            if (null !== Xm) {
              const xm = Ym.current[Xm.direction],
                Qm = Ga(xm);
              Xm.animation.cancel(), fa(xm, Qm), Om = function(mm, xm, Qm, am) {
                return (mm < 0 ? Qm : am) ? mm : Math.sign(mm) * xm * (1 / (1 - Math.min(Math.abs(mm) / xm, .99)) - 1) / .55
              }(function(mm, xm, Qm, am) {
                return Qm * (Sa(xm) - Sa("Forward" === mm ? 0 : am))
              }(Xm.direction, Qm, am, Km), cm * am, Fm, em), mm.currentTarget.setPointerCapture(mm.pointerId)
            }
            nm.current = {
              pointerId: mm.pointerId,
              x: mm.clientX,
              y: mm.clientY,
              base: Om,
              width: am,
              following: null !== Xm,
              direction: null !== (xm = null === Xm || void 0 === Xm ? void 0 : Xm.direction) && void 0 !== xm ? xm : null,
              speed: Qm
            }
          },
          onPointerMove: mm => {
            const xm = nm.current;
            if (null === xm || mm.pointerId !== xm.pointerId) return;
            if (0 === mm.buttons) return void Pm(mm.clientX, mm.timeStamp);
            const Qm = mm.clientX - xm.x;
            !xm.following && function(mm, xm) {
              return Math.abs(mm) > 8 && Math.abs(mm) > Math.abs(xm)
            }(Qm, mm.clientY - xm.y) && (xm.following = !0, xm.direction = Qm < 0 ? "Forward" : "Back", mm.currentTarget.setPointerCapture(mm.pointerId)), null !== xm.direction && (xm.speed.add(mm.clientX, mm.timeStamp), fa(Ym.current[xm.direction], function(mm, xm, Qm, am) {
              const Xm = Qm * Sa("Forward" === mm ? 0 : am) + xm;
              return TQ.c.clamp(Ta(Xm / Qm), 0, am)
            }(xm.direction, um(xm, xm.direction, Qm), xm.width, Km)))
          },
          onPointerUp: mm => {
            var xm;
            mm.pointerId === (null === (xm = nm.current) || void 0 === xm ? void 0 : xm.pointerId) && Pm(mm.clientX, mm.timeStamp)
          },
          onPointerCancel: mm => {
            const xm = nm.current;
            mm.pointerId === (null === xm || void 0 === xm ? void 0 : xm.pointerId) && (nm.current = null, null !== xm.direction && Vm(xm.direction, !1, 0, ym))
          }
        };
      return {
        first: ym,
        step: cm,
        canGoBack: em,
        canGoForward: Fm,
        turnPage: Dm,
        leaves: Ym,
        pagesHandlers: tm
      }
    }

    function Ua(mm, xm) {
      return mm > xm && mm >= 600
    }

    function Na(mm) {
      let {
        journal: xm,
        hud: Qm,
        guide: am
      } = mm;
      const {
        t: Xm
      } = (0, Km.A)(), gm = (0, Ym.h)(hm, xm.getPages()), cm = (0, Ym.h)(Fx, Qm.getGuide()), ym = gm.find((mm => mm.active)), Fm = (bm = cm, Vm = void 0 === ym ? null : ym.id, "active" === bm[0] && null === Vm);
      var bm, Vm;
      const Dm = (0, ba.k)(Ua),
        {
          first: um,
          step: Pm,
          canGoBack: Am,
          canGoForward: Zm,
          turnPage: km,
          leaves: om,
          pagesHandlers: Sm
        } = ha(gm.length, Dm, (() => function(mm) {
          const xm = mm.findIndex((mm => mm.active));
          return -1 !== xm ? xm : Math.max(0, mm.findIndex((mm => "open" === mm.state)))
        }(gm)));
      (0, Om.useEffect)((() => {
        xm.onOpened()
      }), [xm]), (0, tm.c)((mm => !Fm && ("ArrowLeft" === mm.code || "ArrowRight" === mm.code) && !(0, Jm.isTypingInInput)()), (mm => {
        mm.stopPropagation(), km("ArrowLeft" === mm.code ? "Back" : "Forward")
      }));
      const Tm = void 0 !== ym,
        rm = (mm, Qm, am) => (0, Nm.jsx)(ka, {
          className: mm,
          page: Qm >= 0 && Qm < gm.length ? gm[Qm] : void 0,
          hidden: am,
          building: Tm,
          journal: xm
        });
      return (0, Nm.jsx)(Fa.e, {
        close: nm.s,
        togglePointerLock: !1,
        className: "PlotsJournalOverlay",
        closeClassnameList: ["PlotsJournal", "PlotsJournalArrow"],
        children: (0, Nm.jsxs)("section", {
          className: em()("PlotsJournal", {
            Spread: Dm
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": Xm("plotsGame:journalTitle"),
          children: [(0, Nm.jsx)(ea.h, {
            className: "PlotsJournalClose",
            onClick: nm.s
          }), "active" === cm[0] && (0, Nm.jsx)(Jx, {
            className: "PlotsJournalGuideSkip",
            onSkip: am.skip
          }), Fm && (0, Nm.jsx)(Pa, {
            onBuild: xm.build
          }), !Fm && (0, Nm.jsx)(ta, {
            direction: "Back",
            disabled: !Am,
            onTurn: km
          }), (0, Nm.jsx)("div", {
            hidden: Fm,
            className: "PlotsJournalBookPages",
            ...Sm,
            children: (0, Nm.jsxs)("div", {
              className: "PlotsJournalSheet",
              children: [Dm && rm("Left", um - 2, !0), rm("Right", um + 2 * Pm - 1, !0), (0, Nm.jsxs)("div", {
                ref: mm => {
                  om.current.Back = mm
                },
                className: "PlotsJournalLeaf Back",
                children: [rm("Recto", um - 1, !0), Dm && rm("Verso", um, !1)]
              }), (0, Nm.jsxs)("div", {
                ref: mm => {
                  om.current.Forward = mm
                },
                className: "PlotsJournalLeaf Forward",
                children: [rm("Recto", um + Pm - 1, !1), Dm && rm("Verso", um + Pm, !0)]
              })]
            })
          }), !Fm && (0, Nm.jsx)(ta, {
            direction: "Forward",
            disabled: !Zm,
            onTurn: km
          })]
        })
      })
    }

    function wa(mm, xm, Qm, am, Xm) {
      const Om = Math.hypot(...xm.dir);
      if (!Number.isFinite(Om) || 0 === Om) return -1;
      const {
        from: nm,
        reach: gm,
        solid: Ym
      } = xm, cm = [xm.dir[0] / Om, xm.dir[1] / Om, xm.dir[2] / Om], Km = null === Ym ? gm : Math.min(gm, function(mm, xm, Qm) {
        const am = Ia(mm, xm, Qm);
        if (am !== 1 / 0) return am;
        return (Qm[0] + .5 - mm[0]) * xm[0] + (Qm[1] + .5 - mm[1]) * xm[1] + (Qm[2] + .5 - mm[2]) * xm[2]
      }(nm, cm, Ym) + .75);
      let ym = -1,
        em = 1 / 0,
        Fm = 1 / 0;
      for (let bm = 0; bm < mm.length; bm += 4) {
        const xm = [mm[bm], mm[bm + 1], mm[bm + 2]],
          Om = Xm(bm) ? gm : Km;
        let Ym = -1,
          Vm = Ia(nm, cm, xm);
        if (Vm > Om) {
          const mm = [xm[0] + .5 - nm[0], xm[1] + .5 - nm[1], xm[2] + .5 - nm[2]];
          if (Vm = mm[0] * cm[0] + mm[1] * cm[1] + mm[2] * cm[2], Vm <= 0 || Vm > Om) continue;
          if (Ym = Math.hypot(mm[0] - Vm * cm[0], mm[1] - Vm * cm[1], mm[2] - Vm * cm[2]), Ym > .7 || !am(bm)) continue
        }(Ym < em || Ym === em && Vm < Fm) && Qm(bm) && (ym = bm, em = Ym, Fm = Vm)
      }
      return ym
    }

    function Ia(mm, xm, Qm) {
      let am = 0,
        Xm = 1 / 0;
      for (let Om = 0; Om < 3; Om++) {
        const nm = Qm[Om] - mm[Om];
        if (0 === xm[Om]) {
          if (nm > 0 || nm + 1 < 0) return 1 / 0;
          continue
        }
        const gm = nm / xm[Om],
          Ym = (nm + 1) / xm[Om];
        am = Math.max(am, Math.min(gm, Ym)), Xm = Math.min(Xm, Math.max(gm, Ym))
      }
      return am <= Xm ? am : 1 / 0
    }
    var Ea = Qm(42992),
      Ba = Qm(65780),
      pa = Qm(65784);
    const la = [1, 1, 1];
    class Ma {
      constructor(mm) {
        this.api = mm, this.meshes = null, this.shown = null
      }
      show(mm) {
        if (!(0, Ea.e)(mm, this.shown))
          if (this.shown = null === mm ? null : [mm[0], mm[1], mm[2]], null !== this.meshes)
            for (const xm of this.meshes) this.api.setGameMesh(xm, null === mm ? {
              visible: !1
            } : {
              anchor: mm,
              visible: !0
            });
          else if (null !== mm) {
          const xm = [Ba.f, Ba.f, Ba.f, 0, 0, 0];
          this.meshes = [this.build([xm], Ba.h, mm), this.build((0, Ba.c)(), Ba.m, mm)]
        }
      }
      dispose() {
        for (const xm of null !== (mm = this.meshes) && void 0 !== mm ? mm : []) {
          var mm;
          this.api.disposeGameMesh(xm)
        }
        this.meshes = null, this.shown = null
      }
      build(mm, xm, Qm) {
        return (0, pa.s)(this.api, mm, {
          rgb: la,
          alpha: xm,
          onTop: !0
        }, Qm)
      }
    }

    function ia(mm, xm) {
      const Qm = lQ.g.SF / 2;
      return mm[0] < xm[0] + Qm && mm[0] + 1 > xm[0] - Qm && mm[1] < xm[1] + lQ.g.rF && mm[1] + 1 > xm[1] && mm[2] < xm[2] + Qm && mm[2] + 1 > xm[2] - Qm
    }

    function Wa(mm, xm) {
      return mm.getClientOption(xm, "blockReach") + 1
    }
    class ja {
      constructor(mm, xm, Qm) {
        this.api = mm, this.localPlayerId = xm, this.foreseen = Qm, this.cells = [], this.playerCells = [], this.next = null
      }
      get() {
        return this.next
      }
      setCells(mm) {
        this.cells = mm
      }
      playerMoved() {
        return qa(this.api.getPositionView(this.localPlayerId)).some(((mm, xm) => mm !== this.playerCells[xm]))
      }
      wF(mm) {
        const xm = this.api.getPositionView(this.localPlayerId);
        return this.playerCells.splice(0, 1 / 0, ...qa(xm)), this.next = this.pickFrom(null === mm ? [xm[0], xm[1] + 1, xm[2]] : (0, Ea.c)(mm), (() => !1)), this.next
      }
      pickFrom(mm, xm) {
        const Qm = this.api.getPositionView(this.localPlayerId),
          am = [Qm[0], Qm[1] + lQ.g.rF * lQ.g.playerEyeToHeightRatio, Qm[2]],
          Xm = Wa(this.api, this.localPlayerId),
          {
            cells: Om
          } = this,
          nm = mm => [Om[mm], Om[mm + 1], Om[mm + 2]],
          gm = function(mm, xm, Qm, am, Xm, Om) {
            let nm = -1,
              gm = -1,
              Ym = 1 / 0;
            for (let cm = 0; cm < mm.length; cm += xm) {
              const xm = (Om(cm) ? 2 : 0) + (am(cm) ? 1 : 0);
              if (xm < gm || Xm(cm)) continue;
              const Km = (mm[cm] + .5 - Qm[0]) ** 2 + (mm[cm + 1] + .5 - Qm[1]) ** 2 + (mm[cm + 2] + .5 - Qm[2]) ** 2;
              (xm > gm || Km < Ym) && (nm = cm, gm = xm, Ym = Km)
            }
            return nm
          }(Om, 4, mm, (mm => 1 === Om[mm + 3]), (mm => {
            const am = nm(mm);
            return ia(am, Qm) || this.foreseen.has(am.join()) || xm(am)
          }), (mm => function(mm, xm, Qm) {
            return (xm[0] + .5 - mm[0]) ** 2 + (xm[1] + .5 - mm[1]) ** 2 + (xm[2] + .5 - mm[2]) ** 2 <= Qm ** 2
          }(am, nm(mm), Xm)));
        return -1 === gm ? null : nm(gm)
      }
    }

    function qa(mm) {
      let [xm, Qm, am] = mm;
      const Xm = lQ.g.SF / 2;
      return [Math.floor(xm), Math.floor(Qm), Math.floor(am), Math.floor(xm - Xm), Math.floor(xm + Xm), Math.floor(Qm + lQ.g.rF), Math.floor(am - Xm), Math.floor(am + Xm)]
    }
    class za {
      constructor(mm, xm, Qm) {
        this.api = mm, this.localPlayerId = xm, this.pickNext = Qm, this.turning = null, this.pending = null, this.lastFillMs = -1 / 0, this.tap = null, this.heading = [0, 1]
      }
      look(mm) {
        const [xm, , Qm] = mm.cameraDirection, am = Math.hypot(xm, Qm);
        am > .001 && (this.heading = [xm / am, Qm / am])
      }
      tapped(mm, xm, Qm) {
        const am = Wa(this.api, this.localPlayerId),
          {
            origin: Xm,
            direction: Om
          } = this.api.getActionRay(),
          nm = [...Xm],
          gm = [
            [nm, [nm[0] + Om[0] * am, nm[1] + Om[1] * am, nm[2] + Om[2] * am]]
          ];
        null !== mm && gm.push([nm, (0, Ea.c)(mm)]), this.tap = {
          lines: gm,
          next: xm,
          ms: Qm
        }
      }
      filled(mm, xm) {
        this.tap = null, this.turnFrom(mm, xm), this.retry(xm)
      }
      arrived(mm, xm) {
        const {
          tap: Qm
        } = this;
        if (null === Qm || xm - Qm.ms > 1500) return null;
        const am = (0, Ea.c)(mm);
        return (0, Ea.e)(Qm.next, mm) || Qm.lines.some((mm => {
          let [xm, Qm] = mm;
          return function(mm, xm, Qm) {
            const am = [Qm[0] - xm[0], Qm[1] - xm[1], Qm[2] - xm[2]],
              Xm = [mm[0] - xm[0], mm[1] - xm[1], mm[2] - xm[2]],
              Om = am[0] ** 2 + am[1] ** 2 + am[2] ** 2,
              nm = 0 === Om ? 0 : Math.min(1, Math.max(0, (Xm[0] * am[0] + Xm[1] * am[1] + Xm[2] * am[2]) / Om));
            return Math.hypot(Xm[0] - am[0] * nm, Xm[1] - am[1] * nm, Xm[2] - am[2] * nm)
          }(am, xm, Qm) <= .9
        })) ? (this.tap = null, this.turnFrom(mm, xm), Qm.ms) : null
      }
      turnFrom(mm, xm) {
        this.pending = {
          from: mm,
          ms: xm,
          turnMs: Math.max(50, Math.min(250, xm - this.lastFillMs))
        }, this.lastFillMs = xm
      }
      retry(mm) {
        const {
          pending: xm
        } = this;
        if (null === xm) return;
        if (mm - xm.ms > 1500) return void(this.pending = null);
        const Qm = this.pickNext((0, Ea.c)(xm.from), (mm => (0, Ea.e)(mm, xm.from)));
        if (null === Qm) return;
        this.pending = null;
        const {
          turning: am
        } = this;
        if (null !== am && mm < am.endMs && (0, Ea.e)(am.to, Qm)) return;
        const Xm = this.api.getActionRay().origin,
          Om = [Qm[0] + .5 - Xm[0], Qm[1] + .5 - Xm[1], Qm[2] + .5 - Xm[2]],
          nm = Math.hypot(Om[0], Om[2]);
        if (nm < .3) {
          const mm = Math.max(nm, .001);
          Om[0] = this.heading[0] * mm, Om[2] = this.heading[1] * mm
        }
        this.api.turnCamera(Om, xm.turnMs), this.turning = {
          to: Qm,
          endMs: mm + xm.turnMs
        }
      }
    }
    class La {
      constructor(mm, xm, Qm, am) {
        this.api = mm, this.localPlayerId = xm, this.juice = Qm, this.tracker = am, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this.lastFilled = null, this.lastSeenFilled = null, this.aimed = null, this.altMs = null, this.pressFilled = !1, this.foreseen = new Map, this.turn = void 0, this.nextCell = void 0, this.chunkWatch = void 0, this.meshes = void 0, this.outline = void 0, this.chunkWatch = new MQ(mm), this.meshes = new iQ.l(mm), this.outline = new Ma(mm), this.nextCell = new ja(mm, xm, this.foreseen), this.turn = new za(mm, xm, ((mm, xm) => this.nextCell.pickFrom(mm, xm)))
      }
      Dy(mm) {
        const xm = "active" === mm[0] ? `${mm[1]}|${mm[3]}|${mm[4]}|${mm[5]}|${mm[6]}` : "";
        if ("active" !== mm[0]) "built" === mm[0] && "" !== this.blueprint && this.finishLayer(1 / 0), this.ghostCells = [], this.palette = [], this.occupiedCells = [];
        else {
          const [, , , , , , , Qm, am, Xm, Om] = mm;
          xm !== this.blueprint ? (this.layerCells.clear(), this.topLayerY = Qm) : Qm === this.layerY ? this.burstUnlisted(am) : Qm > this.layerY && this.finishLayer(Qm), this.layerY = Qm, this.layerCells.has(Qm) || this.layerCells.set(Qm, am.filter(Ca)), this.ghostCells = am, this.palette = Xm, this.occupiedCells = Om
        }
        xm !== this.blueprint && (this.tracker.show("active" === mm[0] && mm[2] ? {
          id: mm[1],
          y: mm[4]
        } : null), this.blueprint = xm, this.open.clear(), this.foreseen.clear(), this.lastFilled = null, this.lastSeenFilled = null), this.blockIds = this.palette.map((mm => this.api.blockNameToBlockId(mm))), this.chunkWatch.watch([...this.ghostCells.filter(Ca), ...this.occupiedCells]), this.refresh()
      }
      finishLayer(mm) {
        this.burstUnlisted([]), mm > this.topLayerY && (this.juice.layerDone(this.layerCells.get(this.topLayerY)), this.topLayerY = mm)
      }
      Py() {
        if (this.chunkWatch.changed()) return void this.refresh();
        const mm = performance.now();
        let xm = !1;
        for (const [am, Xm] of this.foreseen) {
          var Qm;
          if (mm - Xm > 1e3) this.foreseen.delete(am), xm = !0, (null === (Qm = this.lastFilled) || void 0 === Qm ? void 0 : Qm.join()) === am && (this.lastFilled = this.lastSeenFilled)
        }(xm || this.nextCell.playerMoved()) && this.showNext()
      }
      dispose() {
        this.meshes.dispose(), this.outline.dispose()
      }
      burstUnlisted(mm) {
        const xm = new Set;
        for (let Xm = 0; Xm < mm.length; Xm += 4) xm.add(`${mm[Xm]},${mm[Xm+1]},${mm[Xm+2]}`);
        const Qm = [],
          {
            ghostCells: am
          } = this;
        for (let Xm = 0; Xm < am.length; Xm += 4) {
          const mm = `${am[Xm]},${am[Xm+1]},${am[Xm+2]}`;
          !xm.has(mm) && this.open.delete(mm) && Qm.push(this.filledCell(Xm))
        }
        this.burst(Qm)
      }
      refresh() {
        const {
          ghostCells: mm,
          palette: xm,
          occupiedCells: Qm
        } = this, am = new iQ.k, Xm = new Set, Om = [], nm = [];
        let gm = 0;
        for (let Ym = 0; Ym < mm.length; Ym += 4) {
          const [Qm, cm, Km, ym] = [mm[Ym], mm[Ym + 1], mm[Ym + 2], mm[Ym + 3]], em = this.api.getBlockId(Qm, cm, Km), Fm = `${Qm},${cm},${Km}`, bm = wQ(this.blockIds[ym], em);
          !bm && IQ(em) ? am.add(Qm, cm, Km, BQ(xm[ym]), iQ.g, (0, pQ.h)(xm[ym])) : bm ? this.open.has(Fm) && Om.push(this.filledCell(Ym)) : am.add(Qm, cm, Km, iQ.f, iQ.c), bm || gm++, !bm && this.api.isBlockInLoadedChunk(Qm, cm, Km) && (Xm.add(Fm), nm.push(Qm, cm, Km, IQ(em) ? 0 : 1))
        }
        this.open = Xm, this.nextCell.setCells(nm), this.tracker.update(this.layerY, this.topLayerY, gm);
        for (let Ym = 0; Ym < Qm.length; Ym += 3) {
          const [mm, xm, Xm] = [Qm[Ym], Qm[Ym + 1], Qm[Ym + 2]];
          IQ(this.api.getBlockId(mm, xm, Xm)) || am.add(mm, xm, Xm, iQ.f, iQ.c)
        }
        this.meshes.show(am.toArray()), this.burst(Om), this.showNext(), this.turn.retry(performance.now())
      }
      burst(mm) {
        const xm = performance.now(),
          Qm = [];
        for (const [Xm, Om, nm] of mm) {
          const mm = [Xm, Om, nm];
          this.lastSeenFilled = mm, this.foreseen.delete(mm.join()) || Qm.push(mm)
        }
        const am = this.isHolding(xm);
        for (const Xm of Qm) {
          if (this.lastFilled = Xm, am && this.pressFilled) {
            this.turn.filled(Xm, xm);
            continue
          }
          const mm = this.turn.arrived(Xm, xm);
          if (null !== mm) {
            this.pressFilled = am;
            for (const [xm, Qm] of this.foreseen) Qm <= mm && this.foreseen.delete(xm)
          }
        }
        this.juice.filled(mm)
      }
      showNext() {
        var mm;
        this.outline.show(null !== (mm = this.aimed) && void 0 !== mm ? mm : this.nextCell.wF(this.lastFilled))
      }
      afterRender(mm) {
        var xm;
        this.turn.look(mm);
        const Qm = this.api.getTargetedBlock();
        this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === Qm ? null : Qm.position), this.outline.show(null !== (xm = this.aimed) && void 0 !== xm ? xm : this.nextCell.get())
      }
      isHolding(mm) {
        return null !== this.altMs && mm - this.altMs <= 500
      }
      attemptAltAction(mm) {
        const xm = performance.now();
        if (this.isHolding(xm) || (this.pressFilled = !1), this.altMs = xm, this.pressFilled) return "preventPlacement";
        const Qm = this.findAimed(mm);
        if (null !== Qm) return this.foreseen.set(Qm.join(), xm), this.lastFilled = Qm, this.aimed = null, this.showNext(), this.turn.filled(Qm, xm), this.pressFilled = !0, "preventPlacement";
        {
          const Qm = this.nextCell.get();
          null !== Qm && this.turn.tapped(mm, Qm, xm)
        }
      }
      holdPressOnEntity() {
        const mm = performance.now();
        this.pressFilled && this.isHolding(mm) && (this.altMs = mm)
      }
      findAimed(mm) {
        return function(mm, xm, Qm, am, Xm, Om, nm) {
          const gm = mm.yI(xm),
            Ym = null === gm || null === mm.blockNameToBlockId(gm.name, !0) ? null : gm.name,
            cm = mm.getPositionView(xm),
            {
              origin: Km,
              direction: ym
            } = mm.getActionRay(),
            em = wa(am, {
              from: Km,
              dir: ym,
              reach: Wa(mm, xm),
              solid: Qm
            }, (xm => {
              const Qm = [am[xm], am[xm + 1], am[xm + 2]];
              return !wQ(Xm[am[xm + 3]], mm.getBlockId(...Qm)) && !nm.has(Qm.join()) && mm.isBlockInLoadedChunk(...Qm) && !ia(Qm, cm)
            }), (mm => null === Ym || Ym === EQ(Xm[am[mm + 3]])), (mm => null !== Om && am[mm] === Om[0] && am[mm + 1] === Om[1] && am[mm + 2] === Om[2]));
          return -1 === em ? null : [am[em], am[em + 1], am[em + 2]]
        }(this.api, this.localPlayerId, mm, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
      }
      endPress() {
        this.altMs = null, this.pressFilled = !1
      }
      filledCell(mm) {
        const {
          ghostCells: xm
        } = this, [Qm, am, Xm] = BQ(this.palette[xm[mm + 3]]);
        return [xm[mm], xm[mm + 1], xm[mm + 2], Qm, am, Xm]
      }
    }

    function Ca(mm, xm) {
      return xm % 4 !== 3
    }
    class Ra {
      constructor(mm) {
        this.api = mm, this.sent = !1
      }
      Py() {
        this.sent || gm.e.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendMessageToServer("plotsEntered", null))
      }
    }
    var Ha = Qm(4797),
      mX = Qm(65747);

    function xX(mm, xm, Qm) {
      const am = [255 * mm, 255 * xm, 255 * Qm],
        [Xm, Om, nm] = am.map((mm => mm + .4 * (255 - mm)));
      return {
        texture: "square_particle",
        capacity: 48,
        minLifeTime: .3 / mX.c,
        maxLifeTime: .55 / mX.c,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        gravity: [0, -14 * mX.c * mX.c, 0],
        colorGradients: [{
          timeFraction: 0,
          minColor: [...am, 1],
          maxColor: [Xm, Om, nm, 1]
        }, {
          timeFraction: 1,
          minColor: [...am, 0],
          maxColor: [Xm, Om, nm, 0]
        }],
        blendMode: Ha.d.Standard
      }
    }
    const QX = {
      texture: "glint",
      mipmaps: !1,
      capacity: 96,
      minLifeTime: .5 / mX.c,
      maxLifeTime: .9 / mX.c,
      minSize: .15,
      maxSize: .3,
      minEmitPower: 1,
      maxEmitPower: 1,
      emitRate: 0,
      gravity: [0, 2 * mX.c * mX.c, 0],
      colorGradients: [{
        timeFraction: 0,
        minColor: [255, 224, 97, 1],
        maxColor: [255, 166, 38, 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }],
      blendMode: Ha.d.OneOne
    };
    class aX {
      constructor(mm, xm) {
        this.api = mm, this.localPlayerId = xm, this.chips = new Map, this.sparkles = null, this.points = new Float32Array(384)
      }
      filled(mm) {
        if (this.api.particlesEnabled())
          for (const [xm, Qm, am, Xm, Om, nm] of mm.slice(0, 3)) {
            const mm = `${Xm},${Om},${nm}`;
            let gm = this.chips.get(mm);
            void 0 === gm && (gm = this.api.createParticles(xX(Xm, Om, nm), {
              pos: [xm + .5, Qm + .5, am + .5]
            }), this.chips.set(mm, gm));
            for (let xm = 0; xm < 8; xm++) this.setPoint(xm, .9 * (Math.random() - .5), .9 * (Math.random() - .5), .9 * (Math.random() - .5), 1.5 + 1.5 * Math.random());
            gm.emitPoints([xm + .5, Qm + .5, am + .5], this.points, 8)
          }
      }
      layerDone(mm) {
        this.api.playSound(this.localPlayerId, "magicAccent2", .7, 1.1);
        const xm = mm.length / 3;
        if (0 === xm || !this.api.particlesEnabled()) return;
        const Qm = Math.min(xm, 48),
          [am, Xm, Om] = [mm[0] + .5, mm[1] + 1, mm[2] + .5];
        let nm = 0;
        for (let gm = 0; gm < Qm; gm++) {
          const Ym = 3 * Math.floor(gm * xm / Qm);
          for (let xm = 0; xm < 2; xm++) this.setPoint(nm++, mm[Ym] + Math.random() - am, mm[Ym + 1] + 1 - Xm, mm[Ym + 2] + Math.random() - Om, .6 + .8 * Math.random())
        }
        this.sparkles ??= this.api.createParticles(QX, {
          pos: [am, Xm, Om]
        }), this.sparkles.emitPoints([am, Xm, Om], this.points, nm)
      }
      dispose() {
        var mm;
        for (const xm of this.chips.values()) xm.stop();
        this.chips.clear(), null === (mm = this.sparkles) || void 0 === mm || mm.stop(), this.sparkles = null
      }
      setPoint(mm, xm, Qm, am, Xm) {
        const Om = 4 * mm;
        this.points[Om] = xm, this.points[Om + 1] = Qm, this.points[Om + 2] = am, this.points[Om + 3] = Xm
      }
    }
    const XX = "SpecialAction1",
      OX = "KeyY",
      nX = "KeyX";

    function gX(mm) {
      let {
        placement: xm
      } = mm;
      const Qm = (0, Ym.h)(LQ, xm.getView()),
        {
          t: am
        } = (0, Km.A)(),
        {
          isTouchScreen: Xm
        } = (0, gm.s)(["isTouchScreen"]),
        nm = (0, Om.useContext)(Zm),
        ym = null !== Qm,
        bm = ym && !Qm.blocked && !Qm.waiting;
      if ((0, tm.c)((mm => ym && !mm.repeat && !(0, Jm.isTypingInInput)() && !(0, Fm.s)() && !Xm), (mm => {
          const Qm = function(mm, xm, Qm) {
            if (mm === nX) return xm.stop;
            if (mm === OX) return Qm ? xm.build : vX;
            return cm.t[XX].includes(mm) ? xm.rotate : null
          }(mm.code, xm, bm);
          null !== Qm && (mm.stopPropagation(), Qm())
        })), !ym) return null;
      let Dm = Xm ? "plotsGame:placementHintTouch" : "plotsGame:placementHint";
      return Qm.blocked ? Dm = "plotsGame:placementOffPlot" : Qm.toClear > 0 ? Dm = "plotsGame:placementClear" : "placeSpot" !== nm.hint && "placeBuild" !== nm.hint || (Dm = null), (0, Nm.jsx)(Vm.c, {
        placement: "bottom",
        children: (0, Nm.jsxs)("div", {
          ref: nm.placementCardRef,
          className: "PlotsPlacementCard",
          children: [(0, Nm.jsx)("div", {
            className: "PlotsPlacementCardTitle SmallTextBold",
            children: am(rm(Qm.id).displayName.translationKey)
          }), null !== Dm && (0, Nm.jsx)("div", {
            className: em()("PlotsPlacementCardHint SmallTextLight", {
              Nudge: Qm.refusals > 0
            }),
            children: am(Dm)
          }, Qm.refusals), (0, Nm.jsxs)("div", {
            className: "PlotsPlacementCardButtons",
            children: [(0, Nm.jsxs)(ea.f, {
              onClick: xm.rotate,
              children: [(0, Nm.jsx)(YX, {
                noaAction: XX
              }), am("plotsGame:placementRotate")]
            }), (0, Nm.jsxs)(ea.T, {
              onClick: xm.stop,
              children: [(0, Nm.jsx)(YX, {
                keyCode: nX
              }), am("general:cancel")]
            }), (0, Nm.jsx)("span", {
              ref: nm.buildRef,
              className: em()("PlotsPlacementBuild", {
                Pulse: "placeBuild" === nm.hint && bm && Xm
              }),
              children: (0, Nm.jsxs)(ea.l, {
                disabled: !bm,
                onClick: xm.build,
                children: [(0, Nm.jsx)(YX, {
                  keyCode: OX
                }), am("plotsGame:placementBuild")]
              })
            })]
          })]
        })
      })
    }

    function YX(mm) {
      return (0, Nm.jsx)(Pm.d, {
        className: "PlotsPlacementKey",
        ...mm
      })
    }

    function vX() {}
    var cX = Qm(3758),
      KX = Qm(7309),
      yX = Qm(2762),
      eX = Qm(1513);
    const FX = {
      own: "crown",
      shared: "user-group",
      other: "house"
    };

    function bX(mm) {
      let {
        hud: xm
      } = mm;
      const Qm = (0, Ym.h)(ex, xm.getPlot()),
        [am, Xm] = (0, Om.useState)(null),
        nm = (0, KX.J)(am);
      if ("none" === Qm[0]) return null;
      const [, gm, cm, Km, ym, Fm] = Qm;
      return (0, Nm.jsx)("div", {
        className: em()("PlotsPlotBannerContainer", {
          Below: nm
        }),
        children: (0, Nm.jsx)(VX, {
          plotX: gm,
          plotZ: cm,
          ownerName: Km,
          ownerId: ym,
          relation: Fm,
          plaqueRef: Xm
        }, `${gm},${cm}`)
      })
    }

    function VX(mm) {
      var xm, Qm;
      let {
        plotX: am,
        plotZ: Xm,
        ownerName: Om,
        ownerId: nm,
        relation: gm,
        plaqueRef: Ym
      } = mm;
      const {
        t: cm
      } = (0, Km.A)(), ym = (0, yX.k)("hiddenPlayerNames"), Fm = (0, yX.k)("players"), bm = null === nm ? null : null !== (xm = null === (Qm = Fm.byId[nm]) || void 0 === Qm ? void 0 : Qm.cosmetics) && void 0 !== xm ? xm : null, Vm = cm("plotsGame:plotBannerCoords", {
        x: am,
        z: Xm
      }), um = "own" === gm || null !== Om;
      return (0, Nm.jsxs)("div", {
        ref: Ym,
        className: em()("PlotsPlotBanner", {
          Own: "own" === gm,
          Shared: "shared" === gm
        }),
        role: "status",
        children: [(0, Nm.jsxs)("span", {
          className: em()("PlotsPlotBannerSeal", {
            Face: null !== bm
          }),
          children: [null !== bm && (0, Nm.jsx)(cX.d, {
            cosmetics: bm
          }), null === bm && (0, Nm.jsx)(Dm.d, {
            name: FX[gm]
          })]
        }), (0, Nm.jsxs)("div", {
          className: "PlotsPlotBannerText",
          children: [(0, Nm.jsxs)("div", {
            className: "PlotsPlotBannerTitle SmallTextBold",
            children: ["own" === gm && cm("plotsGame:plotBannerYours"), "own" !== gm && null !== Om && cm("plotsGame:plotBannerOwner", {
              name: (0, eX.h)(Om, ym)
            }), !um && Vm]
          }), um && (0, Nm.jsxs)("div", {
            className: "PlotsPlotBannerCoords SmallTextLight",
            children: [Vm, "shared" === gm && (0, Nm.jsx)("span", {
              className: "PlotsPlotBannerBadge",
              children: cm("plotsGame:plotBannerShared")
            })]
          })]
        })]
      })
    }
    const DX = function(mm, xm, Qm, am) {
      let {
        localPlayerId: Xm
      } = am;
      const gm = new Vx;
      let Ym = null,
        cm = null,
        Km = null,
        ym = null,
        em = null,
        Fm = null;
      const bm = [];
      return {
        onCreate: mm => {
          Ym = new aX(mm, Xm);
          const xm = new yx;
          cm = new La(mm, Xm, Ym, xm), Km = new RQ(mm, Xm), ym = new Um(mm, Km), em = new ya(mm, Xm, cm.nextCell), Fm = new Ra(mm), bm.push((0, nm.P)((0, Om.createElement)(va, {
            hud: gm,
            guide: em,
            tracker: xm,
            placement: Km
          }, (0, Om.createElement)(bX, {
            hud: gm
          }), (0, Om.createElement)(Im, {
            journal: ym
          }), (0, Om.createElement)(Xa, {
            placement: Km
          }), (0, Om.createElement)(gX, {
            placement: Km
          })), {
            content: (0, Om.createElement)(Na, {
              journal: ym,
              hud: gm,
              guide: em
            })
          }))
        },
        Py: () => {
          Fm.Py(), cm.Py(), Km.Py(), ym.Py()
        },
        onPlayerAttemptAltAction: (mm, xm, Qm, am, Xm, Om) => {
          if (null !== Om) return void cm.holdPressOnEntity();
          const nm = void 0 === xm ? null : [xm, Qm, am];
          return cm.attemptAltAction(nm)
        },
        onPlayerClickUp: () => {
          cm.endPress()
        },
        onAfterRender: (mm, xm) => {
          Km.afterRender(xm), cm.afterRender(xm), em.afterRender(xm)
        },
        onClose: () => {
          for (const mm of bm) mm();
          Ym.dispose(), cm.dispose(), Km.dispose(), Ym = null, cm = null, Km = null, ym = null, em = null, Fm = null
        },
        onReceivedMessageFromServer: (mm, xm) => {
          if ("plotsPlot" === mm) gm.receivePlot(xm);
          else if ("plotsBlueprint" === mm) {
            const mm = xm;
            cm.Dy(mm), Km.Dy(mm)
          } else "plotsJournal" === mm ? ym.Dy(xm) : "plotsJournalOpen" === mm ? ym.openFromServer(xm) : "plotsPreviewEnd" === mm ? Km.endFromServer() : "plotsGuide" === mm ? gm.receiveGuide(xm) : "plotsGuideDone" === mm && gm.receiveGuideDone()
        }
      }
    }
  },
  65747: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => am,
      g: () => gm,
      h: () => Xm
    });
    const am = 1 / .6;

    function Xm(mm, xm, Qm) {
      return {
        at: mm,
        colours: [xm, Qm],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const Om = {
      kind: "smokePuff"
    };

    function nm(mm) {
      const [
        [xm, Qm, am],
        [Xm, Om, nm]
      ] = mm.colours, [gm, Ym] = "number" === typeof mm.alpha ? [mm.alpha, mm.alpha] : mm.alpha, cm = {
        minColor: [xm, Qm, am, gm],
        maxColor: [Xm, Om, nm, Ym]
      }, Km = [{
        timeFraction: 0,
        ...cm
      }];
      return mm.hold && Km.push({
        timeFraction: mm.hold,
        ...cm
      }), Km.push({
        timeFraction: 1,
        minColor: [xm, Qm, am, 0],
        maxColor: [Xm, Om, nm, 0]
      }), Km
    }
    class gm {
      constructor(mm, xm, Qm) {
        this.style = mm, this.capacity = xm, this.half = Qm, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(mm, xm, Qm) {
        var am;
        let Xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (Qm === this.lastFrame) return !1;
        if (this.lastFrame = Qm, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const Om = null !== (am = this.particles) && void 0 !== am ? am : this.make(mm, xm, Qm);
        return Om && (Om.moveTo(xm, this.half), Om.emit(Xm)), !0
      }
      make(mm, xm, Qm) {
        if (Qm - this.failedFrame < this.retryFrames && Qm >= this.failedFrame) return null;
        const Xm = mm.createParticles(function(mm, xm) {
          var Qm, Xm;
          return {
            texture: null !== (Qm = mm.texture) && void 0 !== Qm ? Qm : mm.soft ? Om : "square_particle",
            capacity: xm,
            minLifeTime: mm.life[0] / am,
            maxLifeTime: mm.life[1] / am,
            minEmitPower: mm.power[0] * am,
            maxEmitPower: mm.power[1] * am,
            minSize: mm.size[0],
            maxSize: mm.size[1],
            emitRate: 0,
            gravity: [0, mm.lift * am * am, 0],
            dir1: [-mm.spread, 1, -mm.spread],
            dir2: [mm.spread, 1, mm.spread],
            colorGradients: mm.ramp ? (Xm = mm.ramp, Xm.map((mm => {
              let {
                at: xm,
                colours: [
                  [Qm, am, Xm],
                  [Om, nm, gm]
                ],
                alpha: Ym
              } = mm;
              return {
                timeFraction: xm,
                minColor: [Qm, am, Xm, Ym],
                maxColor: [Om, nm, gm, Ym]
              }
            }))) : nm(mm),
            blendMode: mm.blendMode,
            shrinkFrom: mm.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: xm,
          half: this.half
        });
        return Xm.isLive() ? (this.retryFrames = 0, this.particles = Xm, Xm) : (Xm.dispose(), this.failedFrame = Qm, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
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
  43266: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => nm,
      e: () => gm,
      f: () => Ym
    });
    const am = new Map,
      Xm = [];

    function Om() {
      for (const mm of Xm) mm()
    }

    function nm(mm) {
      var xm;
      return am.set(mm, (null !== (xm = am.get(mm)) && void 0 !== xm ? xm : 0) + 1), Om(), () => {
        const xm = am.get(mm) - 1;
        0 === xm ? am.delete(mm) : am.set(mm, xm), Om()
      }
    }

    function gm() {
      return [...am.keys()]
    }

    function Ym(mm) {
      Xm.push(mm)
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
  66325: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => nm,
      h: () => ym
    });
    var am = Qm(10442),
      Xm = Qm(10463),
      Om = Qm(10480);
    const nm = [0, 0, 0, 1, 1, 1],
      gm = (0, Xm.b)([
        [2, 0, 2, 6, 6, 6]
      ]),
      Ym = (0, Xm.b)([
        [3, 0, 3, 5, 5, 5]
      ]),
      cm = (0, Xm.b)([
        [3, 3, 3, 5, 8, 5]
      ]),
      Km = [0, 1, 2, 3].map((mm => (0, Xm.b)((0, Xm.m)([
        [3, 2, 0, 5, 7, 3]
      ], mm))));

    function ym(mm) {
      const {
        pE: xm,
        model: Qm,
        blockModel: Xm,
        meta: ym
      } = am.k[mm];
      return void 0 !== xm ? xm : "CentreCross" === Qm ? gm : null !== Xm && void 0 !== Xm && Xm.startsWith("torch") ? ym.halfblockPlacement === Om.e.side ? Km[ym.rot - 1] : ym.halfblockPlacement === Om.e.top ? cm : Ym : nm
    }
  },
  65775: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Ym,
      f: () => gm
    });
    var am = Qm(10442),
      Xm = Qm(10482),
      Om = Qm(10488);
    const nm = Xm.n.map((mm => {
      let {
        dx: xm,
        dz: Qm
      } = mm;
      return [xm, 0, Qm]
    }));

    function gm(mm) {
      const xm = am.k[mm];
      return !!xm && mm !== am.d && !xm.model && !xm.ly && !1 !== xm.solid && !xm.pE
    }
    class Ym {
      constructor(mm) {
        this.model = mm, this.reshapeOffsets = [...nm, [0, -1, 0]]
      }
      handles(mm) {
        const xm = am.k[mm];
        return (null === xm || void 0 === xm ? void 0 : xm.model) === this.model && void 0 !== xm.attachedTop
      }
      affects(mm) {
        return this.handles(mm) || gm(mm) || (0, Om.p)(am.k[mm])
      }
      shape(mm, xm, Qm, nm, Ym) {
        let cm = this.handles(mm(xm, Qm + 1, nm)) ? Xm.h : 0;
        return Xm.n.forEach(((Ym, Km) => {
          let {
            dx: ym,
            dz: em
          } = Ym;
          const Fm = mm(xm + ym, Qm, nm + em);
          (this.handles(Fm) || gm(Fm) || function(mm, xm) {
            const Qm = am.k[mm];
            return (0, Om.p)(Qm) && (0, Om.j)(Qm.meta.rot) === (0 !== Xm.n[xm].dx)
          }(Fm, Km)) && (cm |= 1 << Km)
        })), (0, am.l)((0, Xm.k)(am.k[Ym].meta.rootName, cm))
      }
    }
  },
  42992: (mm, xm, Qm) => {
    function am(mm, xm) {
      return null === mm || null === xm ? mm === xm : mm[0] === xm[0] && mm[1] === xm[1] && mm[2] === xm[2]
    }

    function Xm(mm) {
      return [mm[0] + .5, mm[1] + .5, mm[2] + .5]
    }
    Qm.d(xm, {
      c: () => Xm,
      e: () => am
    })
  },
  43048: (mm, xm, Qm) => {
    function am(mm) {
      return mm.includes("Leaf Bed")
    }

    function Xm(mm) {
      return / Bed(?: Head)?(?:\||$)/.test(mm) && !am(mm)
    }

    function Om(mm) {
      return mm.includes(" Strongbed")
    }

    function nm(mm) {
      return am(mm) || Xm(mm) || Om(mm)
    }
    Qm.d(xm, {
      d: () => nm,
      f: () => am,
      j: () => Om,
      k: () => Xm
    })
  },
  43046: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => gm
    });
    var am = Qm(43048),
      Xm = Qm(10442);
    let Om = null;

    function nm() {
      if (null !== Om) return Om;
      const mm = [],
        xm = [],
        Qm = [],
        nm = [];
      for (const Om of Object.keys(Xm.m))(0, am.f)(Om) ? mm.push(Om) : (0, am.k)(Om) && xm.push(Om), (0, am.j)(Om) && Qm.push(Om), (Om.includes(" Bed Head") || Om.includes(" Strongbed Head")) && nm.push(Om);
      return Om = {
        leafBeds: mm,
        woolBeds: xm,
        strongBeds: Qm,
        beds: [...mm, ...xm, ...Qm],
        bedHeads: nm
      }, Om
    }
    const gm = {
      get leafBeds() {
        return nm().leafBeds
      },
      get woolBeds() {
        return nm().woolBeds
      },
      get strongBeds() {
        return nm().strongBeds
      },
      get beds() {
        return nm().beds
      },
      get bedHeads() {
        return nm().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  65755: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Fm,
      c: () => ym,
      g: () => em,
      h: () => bm,
      k: () => Dm,
      o: () => Vm,
      q: () => um,
      s: () => Pm,
      u: () => Km,
      v: () => tm,
      y: () => Jm
    });
    var am = Qm(10442),
      Xm = Qm(10542),
      Om = Qm(10546),
      nm = Qm(10555);
    let gm;

    function Ym(mm, xm, Qm) {
      return 64 * (mm - 1 + Number(mm === Om.n && void 0 !== Qm && (0, Om._)(xm, Qm))) + xm
    }

    function cm() {
      if (gm) return gm;
      let mm = 0;
      for (const Xm of Object.keys(am.k)) mm = Math.max(mm, am.k[Xm].id);
      const xm = {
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
        Qm = (mm, Qm, Xm, nm, gm, cm, Km) => {
          const ym = (0, am.l)(gm);
          xm.paneAxisOf[ym] = Xm, xm.paneRootOf[ym] = mm, Xm === Om.n && (xm.paneArmsOf[ym] = nm & Om.b), xm.paneSheetOf[ym] = null !== Km && void 0 !== Km ? Km : 0, xm.lookOf[ym] = Qm, cm && (xm.rootOf[ym] = mm, xm.maskOf[ym] = nm, xm.joinableOf[ym] = Xm === Om.n ? 0 : (0, Om.N)(Xm));
          let em = xm.paneVariants.get(mm);
          em || (em = [], xm.paneVariants.set(mm, em)), em[Ym(Xm, nm, Km)] = ym
        },
        cm = (mm, xm, am, Xm, nm) => {
          const gm = (0, Om.Q)(am);
          for (const Ym of (0, Om.$)(am) ? [gm, (0, Om.hb)(gm)] : [(0, Om.L)(am)]) Qm(mm, xm, Om.n, am, (0, Om.Y)(Xm, Om.n, am, Ym), nm, Ym)
        };
      for (const nm of Object.keys(am.k)) {
        const mm = am.k[nm];
        if (Number.isNaN(Number(nm)) && "" === mm.meta.metaStr)
          if ((0, Xm.s)(nm, am.k)) {
            const gm = [];
            for (let Qm = 0; Qm <= Xm.b; Qm++) {
              const Om = (0, am.l)((0, Xm.o)(nm, Qm));
              gm.push(Om), xm.rootOf[Om] = mm.id, xm.maskOf[Om] = Qm, xm.joinableOf[Om] = Xm.b, Om !== mm.id && 0 !== Qm && (xm.lookOf[Om] = mm.id)
            }
            xm.variants.set(mm.id, gm);
            const Ym = (0, am.l)((0, Om.U)(nm), !0);
            if (null !== Ym) {
              for (const xm of [Om.i, Om.f])
                for (const am of (0, Om.T)(xm)) Qm(Ym, mm.id, xm, am, (0, Om.Y)((0, Om.U)(nm), xm, am), !0, xm);
              for (const xm of Om.l)
                for (const Qm of Om.r) cm(Ym, mm.id, xm | Qm, (0, Om.U)(nm), !0)
            }
          } else if ((0, Om.bb)(nm)) {
          const xm = (0, Om.U)(nm),
            Xm = (0, am.l)(xm, !0);
          if (null !== Xm) {
            for (const am of [Om.i, Om.f]) Qm(Xm, mm.id, am, 0, (0, Om.kb)(xm, am), !1, am);
            for (const Qm of Om.l) cm(Xm, mm.id, Qm, xm, !1)
          }
        }
      }
      for (const Om of Object.keys(am.k)) {
        var Km;
        const mm = am.k[Om];
        if (!Number.isNaN(Number(Om)) || !0 !== mm.connectedTexture || !((0, nm.o)(Om) in am.k)) continue;
        const Qm = (0, nm.m)(null !== (Km = mm.texturePerSide) && void 0 !== Km ? Km : []),
          gm = [];
        for (let Ym = 0; Ym < 16; Ym++) {
          const cm = (0, nm.n)(Qm, Ym),
            Km = (0, am.l)((0, nm.p)(Om, cm, Qm));
          gm[cm] = Km, xm.rootOf[Km] = mm.id, xm.maskOf[Km] = cm, xm.joinableOf[Km] = Xm.b & ~Qm, xm.fixedOf[Km] = Qm
        }
        xm.variants.set(mm.id, gm)
      }
      return gm = xm, xm
    }

    function Km(mm) {
      return cm().rootOf[mm] || void 0
    }

    function ym(mm) {
      var xm;
      return null !== (xm = cm().maskOf[mm]) && void 0 !== xm ? xm : -1
    }

    function em(mm) {
      var xm;
      return null !== (xm = cm().joinableOf[mm]) && void 0 !== xm ? xm : 0
    }

    function Fm(mm) {
      var xm;
      return null !== (xm = cm().fixedOf[mm]) && void 0 !== xm ? xm : 0
    }

    function bm(mm) {
      var xm;
      return null !== (xm = cm().paneAxisOf[mm]) && void 0 !== xm ? xm : 0
    }

    function Vm(mm) {
      return cm().paneRootOf[mm] || void 0
    }

    function Dm(mm) {
      var xm;
      return null !== (xm = cm().paneArmsOf[mm]) && void 0 !== xm ? xm : 0
    }

    function um(mm) {
      return cm().paneSheetOf[mm] || void 0
    }

    function Pm(mm, xm, Qm, am) {
      var Xm;
      if (xm === Om.n && (0, Om.$)(Qm) && void 0 === am) throw new Error(`The L of ${mm} with joins ${Qm} needs its sheet`);
      const nm = 0 === (Qm & ~(xm === Om.n ? 63 : (0, Om.N)(xm))) ? null === (Xm = cm().paneVariants.get(mm)) || void 0 === Xm ? void 0 : Xm[Ym(xm, Qm, am)] : void 0;
      if (void 0 === nm) throw new Error(`No glass pane variant of ${mm} across ${xm} with joins ${Qm}`);
      return nm
    }

    function tm(mm, xm) {
      const Qm = Km(mm),
        am = bm(mm);
      if (void 0 === Qm) throw new Error(`${mm} is no connected glass`);
      return 0 === am ? function(mm, xm) {
        var Qm;
        const am = null === (Qm = cm().variants.get(mm)) || void 0 === Qm ? void 0 : Qm[xm];
        if (void 0 === am) throw new Error(`No connected glass variant of ${mm} with joins ${xm}`);
        return am
      }(Qm, xm) : Pm(Qm, am, xm, um(mm))
    }

    function Jm(mm, xm) {
      const Qm = Km(mm),
        am = bm(mm);
      return void 0 !== Qm && am !== Om.n && Km(xm) === Qm && bm(xm) === am
    }
  },
  66269: mm => {
    mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);