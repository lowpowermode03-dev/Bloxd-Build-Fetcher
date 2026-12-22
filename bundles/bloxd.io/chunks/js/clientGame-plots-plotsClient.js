export const id = 28;
export const ids = [28];
export const modules = {
  38957: (II, LI, eI) => {
    eI.d(LI, {
      e: () => mI,
      i: () => CI,
      m: () => wI,
      o: () => vI
    });
    var AI = eI(1309),
      XI = eI.n(AI),
      aI = eI(73),
      KI = eI(97),
      SI = eI(1750),
      fI = eI(1853),
      GI = eI(1745),
      uI = eI(1543),
      yI = eI(1438),
      TI = eI(38961),
      HI = eI(1336);

    function vI(II) {
      const [LI, eI] = (0, aI.useState)((() => (0, TI.m)(II)));
      return (0, aI.useEffect)((() => (eI((0, TI.m)(II)), (0, TI.F)((() => {
        eI((0, TI.m)(II))
      })))), [II]), LI
    }

    function cI(II, LI) {
      "function" === typeof II ? II(LI) : II && (II.current = LI)
    }

    function JI(II) {
      let {
        tutorial: LI,
        step: eI,
        enabled: AI = !0
      } = II;
      const XI = vI(LI);
      return AI && XI === eI
    }

    function BI(II, LI) {
      const eI = (0, TI.o)(II),
        AI = eI.indexOf(LI);
      return !eI.slice(AI + 1).some((LI => (0, TI.t)(II, LI)))
    }

    function hI(II, LI, eI, AI) {
      let {
        tutorial: XI,
        step: aI,
        waitForClick: KI = !1,
        onPrevious: SI
      } = II;
      const fI = LI && (0, TI.r)(XI, aI),
        GI = LI && !BI(XI, aI),
        yI = KI ? AI : eI;
      let HI = null;
      fI ? HI = () => {
        null === SI || void 0 === SI || SI(), (0, TI.p)(XI, aI)
      } : GI && (HI = () => {
        (0, TI.l)(XI)
      }), (0, uI.p)("popup", null !== yI && void 0 !== yI ? yI : eI, HI, LI && null !== yI, null, fI ? void 0 : "controller:menusSkipTutorial")
    }

    function pI(II) {
      let {
        tutorial: LI,
        step: eI,
        text: AI,
        waitForClick: XI = !1,
        onPrevious: aI
      } = II;
      const {
        t: KI
      } = (0, yI.C)(), SI = BI(LI, eI);
      return (0, HI.jsxs)(HI.Fragment, {
        children: [(0, HI.jsx)("div", {
          className: "TutorialStepText",
          children: AI
        }), (0, HI.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, TI.r)(LI, eI) && (0, HI.jsx)(fI.g, {
            className: "TutorialStepButton",
            onClick: () => {
              null === aI || void 0 === aI || aI(), (0, TI.p)(LI, eI)
            },
            children: KI("tutorial:back")
          }), !XI && (0, HI.jsx)(fI.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, TI.f)(eI)
            },
            padDefaultFocus: !0,
            children: KI(SI ? "tutorial:done" : "tutorial:next")
          }), !SI && (0, HI.jsx)(fI.g, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, TI.l)(LI)
            },
            children: KI("tutorial:skip")
          })]
        })]
      })
    }
    const zI = 6;

    function dI(II) {
      let {
        rect: LI,
        margin: eI
      } = II;
      const AI = Math.max(0, LI.top - eI),
        XI = LI.bottom + eI,
        aI = Math.max(0, LI.left - eI),
        KI = LI.right + eI;
      return (0, HI.jsxs)(HI.Fragment, {
        children: [(0, HI.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: AI
          }
        }), (0, HI.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: XI,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, HI.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: AI,
            left: 0,
            width: aI,
            height: XI - AI
          }
        }), (0, HI.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: AI,
            left: KI,
            right: 0,
            height: XI - AI
          }
        })]
      })
    }

    function CI(II) {
      let {
        target: LI,
        placement: eI,
        boxRef: AI,
        className: fI,
        spotlight: uI = !0,
        spotlightMargin: yI = zI,
        children: TI
      } = II;
      const {
        getArrowProps: vI,
        getTooltipProps: cI,
        setTooltipRef: JI,
        setTriggerRef: BI,
        update: hI
      } = (0, SI.e)({
        placement: eI,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, yI]
      });
      (0, aI.useLayoutEffect)((() => {
        BI(LI)
      }), [LI, BI]);
      const pI = function(II, LI) {
        const [eI, AI] = (0, aI.useState)(null);
        return (0, aI.useEffect)((() => {
          if (!LI || !II) return void AI(null);
          let eI = 0,
            XI = null;
          const aI = () => {
            const LI = II.getBoundingClientRect();
            XI && LI.left === XI.left && LI.top === XI.top && LI.width === XI.width && LI.height === XI.height || (XI = LI, AI(LI)), eI = requestAnimationFrame(aI)
          };
          return aI(), () => {
            cancelAnimationFrame(eI)
          }
        }), [II, LI]), eI
      }(LI, uI);
      (0, aI.useEffect)((() => {
        null === hI || void 0 === hI || hI()
      }), [pI, hI]), (0, aI.useEffect)((() => {
        if (uI || !LI || !hI) return;
        const II = new ResizeObserver((() => {
          hI()
        }));
        return II.observe(LI), LI.parentElement && II.observe(LI.parentElement), () => {
          II.disconnect()
        }
      }), [LI, uI, hI]), (0, aI.useEffect)((() => {
        uI && (null === LI || void 0 === LI || LI.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [LI, uI]);
      const CI = (0, aI.useCallback)((II => {
        JI(II), AI && (AI.current = II)
      }), [JI, AI]);
      return (0, KI.createPortal)((0, HI.jsxs)(HI.Fragment, {
        children: [pI && (0, HI.jsx)(dI, {
          rect: pI,
          margin: yI
        }), (0, HI.jsxs)("div", {
          ref: CI,
          ...cI({
            className: XI()("tooltip-container SmallTextLight TutorialStep", fI)
          }),
          children: [TI, (0, HI.jsx)("div", {
            ...vI({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, GI.h)())
    }
    const wI = (0, aI.forwardRef)((function(II, LI) {
      let {
        placement: eI = "right",
        children: AI,
        ...XI
      } = II;
      const KI = JI(XI),
        SI = (0, aI.useRef)(null),
        fI = (0, aI.useRef)(null);
      hI(XI, KI, SI, fI);
      const [GI, uI] = (0, aI.useState)(null), yI = AI.ref, TI = (0, aI.useCallback)((II => {
        fI.current = II, uI(II), cI(LI, II), cI(yI, II)
      }), [LI, yI]);
      return (0, HI.jsxs)(HI.Fragment, {
        children: [(0, aI.cloneElement)(AI, {
          ref: TI
        }), KI && (0, HI.jsx)(CI, {
          target: GI,
          placement: eI,
          boxRef: SI,
          children: (0, HI.jsx)(pI, {
            ...XI
          })
        })]
      })
    }));

    function mI(II) {
      const LI = JI(II),
        eI = (0, aI.useRef)(null);
      return hI(II, LI, eI, null), LI ? (0, KI.createPortal)((0, HI.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, HI.jsx)("div", {
          ref: eI,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, HI.jsx)(pI, {
            ...II
          })
        })
      }), (0, GI.h)()) : null
    }
  },
  65367: (II, LI, eI) => {
    eI.d(LI, {
      c: () => GI,
      f: () => AI,
      g: () => SI,
      i: () => XI,
      l: () => KI
    });
    const AI = 1.001,
      XI = .501,
      aI = .025,
      KI = .75;
    const SI = .08,
      fI = 4;

    function GI() {
      const II = XI,
        LI = aI,
        eI = II - LI / 2,
        AI = (2 * II - 2 * LI) / (2 * fI - 1),
        KI = [];
      for (const XI of [-eI, eI])
        for (const aI of [-eI, eI])
          for (let eI = 0; eI < fI; eI++) {
            const SI = -II + LI + AI * (2 * eI + .5);
            KI.push([AI, LI, LI, SI, XI, aI]), KI.push([LI, AI, LI, XI, SI, aI]), KI.push([LI, LI, AI, XI, aI, SI])
          }
      for (const XI of [-eI, eI])
        for (const II of [-eI, eI])
          for (const AI of [-eI, eI]) KI.push([LI, LI, LI, XI, II, AI]);
      return KI
    }
  },
  65978: (II, LI, eI) => {
    eI.d(LI, {
      c: () => SI,
      d: () => fI,
      e: () => KI,
      i: () => GI,
      k: () => uI
    });
    var AI = eI(65981),
      XI = eI(65373);
    const aI = .35,
      KI = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      SI = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      fI = [.95, .2, .15];
    class GI {
      constructor() {
        this.groups = []
      }
      add(II, LI, eI, XI, aI) {
        let KI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : AI.b;
        for (const AI of this.groups)
          if (TI(AI, XI, aI)) return AI.cells.push(II, LI, eI), void AI.boxes.push(KI);
        this.groups.push({
          rgb: XI,
          look: aI,
          cells: [II, LI, eI],
          boxes: [KI]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class uI {
      constructor(II) {
        this.api = II, this.shown = []
      }
      show(II) {
        const LI = [];
        for (const eI of II) {
          const II = this.shown.findIndex((II => {
            let {
              group: LI
            } = II;
            return TI(LI, eI.rgb, eI.look) && HI(LI, eI)
          })); - 1 === II ? LI.push(this.build(eI)) : (LI.push(this.shown[II]), this.shown.splice(II, 1))
        }
        this.dispose(), this.shown = LI
      }
      dispose() {
        for (const {
            meshes: II
          }
          of this.shown)
          for (const LI of II) this.api.disposeGameMesh(LI);
        this.shown = []
      }
      build(II) {
        const {
          rgb: LI,
          look: eI,
          boxes: AI
        } = II, KI = [LI[0] + (1 - LI[0]) * aI, LI[1] + (1 - LI[1]) * aI, LI[2] + (1 - LI[2]) * aI], SI = [this.buildMesh(II.cells, LI, eI.alpha, ((II, LI, XI, aI) => {
          yI(II, LI, XI, AI[aI], eI.size, !1)
        })), this.buildMesh(II.cells, KI, eI.alpha, ((II, LI, XI, aI) => {
          yI(II, LI, XI, AI[aI], eI.size, !0)
        }))];
        return eI.crossed && SI.push(this.buildMesh(II.cells, LI, .9, ((II, LI, AI) => {
          (0, XI.l)(II, LI, AI, eI.size + .01, .12)
        }))), {
          group: II,
          meshes: SI
        }
      }
      buildMesh(II, LI, eI, AI) {
        const XI = [II[0], II[1], II[2]],
          aI = [],
          KI = [];
        for (let SI = 0; SI < II.length; SI += 3) AI(aI, KI, [II[SI] - XI[0] + .5, II[SI + 1] - XI[1] + .5, II[SI + 2] - XI[2] + .5], SI / 3);
        return this.api.createGameMesh({
          positions: aI,
          indices: KI
        }, {
          rgb: [LI[0], LI[1], LI[2]],
          alpha: eI
        }, XI)
      }
    }

    function yI(II, LI, eI, AI, aI, KI) {
      for (let SI = 0; SI < AI.length; SI += 6) {
        const fI = [0, 0, 0],
          GI = [0, 0, 0];
        for (let II = 0; II < 3; II++) fI[II] = eI[II] + ((AI[SI + II] + AI[SI + II + 3]) / 2 - .5) * aI, GI[II] = (AI[SI + II + 3] - AI[SI + II]) * aI;
        (0, XI.g)(II, LI, fI, GI, KI)
      }
    }

    function TI(II, LI, eI) {
      return II.rgb[0] === LI[0] && II.rgb[1] === LI[1] && II.rgb[2] === LI[2] && II.look === eI
    }

    function HI(II, LI) {
      if (II.cells.length !== LI.cells.length) return !1;
      for (let eI = 0; eI < II.cells.length; eI++)
        if (II.cells[eI] !== LI.cells[eI]) return !1;
      return II.boxes.every(((II, eI) => II === LI.boxes[eI]))
    }
  },
  65987: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      default: () => TX
    });
    const AI = [0, 90, 180, 270],
      XI = "plotsBlueprintRequest";
    var aI = eI(73),
      KI = eI(4155),
      SI = eI(26),
      fI = eI(1840),
      GI = eI(2502),
      uI = eI(1438),
      yI = eI(1309),
      TI = eI.n(yI),
      HI = eI(2089),
      vI = eI(42838),
      cI = eI(42380),
      JI = eI(1771),
      BI = eI(2706),
      hI = eI(2494),
      pI = eI(5952),
      zI = eI(2294);

    function dI() {}
    const CI = (0, aI.createContext)({
      hint: null,
      journalRef: dI,
      placementCardRef: dI,
      buildRef: dI
    });
    var wI = eI(29);
    const mI = [
        ["farm_hut", "farm_house", "farm_barn"],
        ["rusticHome_tent", "rusticHome_cabin", "rusticHome_house"],
        ["market_stand", "market_stall", "market_shop"],
        ["castle_wall", "castle_gate", "castle_tower"]
      ],
      UI = {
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
      sI = ["small", "medium", "large"].flatMap((II => mI.flat().filter((LI => UI[LI].tier === II))));

    function WI(II) {
      return UI[II]
    }
    const FI = new Map(mI.flatMap((II => II.slice(1).map(((LI, eI) => [LI, II[eI]])))));

    function lI(II) {
      var LI;
      return null !== (LI = FI.get(II)) && void 0 !== LI ? LI : null
    }
    const nI = {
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

    function DI(II, LI) {
      const eI = new Set(II),
        AI = function(II) {
          const LI = new Set(II);
          return new Set(sI.filter((II => {
            const eI = lI(II);
            return null === eI || LI.has(eI)
          })))
        }(eI);
      return sI.map((II => {
        const XI = II === LI;
        if (eI.has(II)) return {
          id: II,
          active: XI,
          note: null,
          state: "completed",
          unlockedBy: null
        };
        const aI = nI[II],
          KI = void 0 === aI || aI.firstBuild && eI.size > 0 ? null : aI.key;
        return AI.has(II) ? {
          id: II,
          active: XI,
          note: KI,
          state: "open",
          unlockedBy: null
        } : {
          id: II,
          active: XI,
          note: KI,
          state: "locked",
          unlockedBy: lI(II)
        }
      }))
    }
    const OI = "plotsJournalChanged";
    class MI {
      constructor(II, LI) {
        this.api = II, this.placement = LI, this.pages = null, this.openRequested = null, this.openedOffered = !1, this.reported = new Set, this.onOpened = () => {
          this.placement.stop(), this.report(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
        }, this.build = II => {
          this.placement.start(II), (0, KI.m)()
        }, this.putAway = () => {
          this.api.sendMessageToServer(XI, {
            plotsBlueprintAction: "plotsCancel"
          })
        }
      }
      getPages() {
        return this.pages
      }
      Ry(II) {
        let [, LI, eI] = II;
        this.pages = DI(LI, eI), wI.i.zy(OI, this.pages, !0)
      }
      openFromServer(II) {
        let [, LI] = II;
        this.openRequested = LI, this.gy()
      }
      gy() {
        const II = this.openRequested;
        null === II || SI.e.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, HI.x)() || (0, zI.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = II, (0, KI.x)()))
      }
      report(II) {
        this.reported.has(II) || (this.reported.add(II), this.api.sendMessageToServer(XI, {
          plotsBlueprintAction: "plotsReport",
          plotsReportStep: II
        }))
      }
    }
    var NI = eI(1336);
    const ZI = "KeyJ";

    function jI(II) {
      let {
        journal: LI
      } = II;
      const eI = (0, fI.m)(OI, LI.getPages()),
        {
          isTouchScreen: AI
        } = (0, SI.n)(["isTouchScreen"]),
        {
          t: XI
        } = (0, uI.C)(),
        GI = (0, aI.useContext)(CI),
        yI = null !== eI;
      return (0, aI.useEffect)((() => yI ? (0, vI.c)(ZI) : void 0), [yI]), (0, pI.c)((II => yI && II.code === ZI && !II.repeat && !(0, zI.isTypingInInput)()), (II => {
        (0, HI.eb)(II, !0, KI.x)
      })), null === eI ? null : (0, NI.jsx)(cI.h, {
        placement: "topRight",
        children: (0, NI.jsx)("div", {
          className: "PlotsJournalButtonContainer",
          children: (0, NI.jsxs)("button", {
            ref: GI.journalRef,
            type: "button",
            className: TI()("PlotsJournalButton SmallTextBold", {
              Touch: AI
            }),
            onClick: KI.x,
            children: [(0, NI.jsx)("span", {
              className: "PlotsJournalButtonIcon",
              children: (0, NI.jsx)(BI.b, {
                itemName: "Book",
                amount: 0
              })
            }), XI("plotsGame:journalButton"), !AI && (0, NI.jsx)(hI.d, {
              className: "PlotsJournalButtonKey",
              keyCode: ZI
            }), "openJournal" === GI.hint && (0, NI.jsx)(JI.d, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon HandLeftAnim PlotsJournalButtonHand"
            })]
          })
        })
      })
    }
    var QI = eI(9539);
    const iI = [0, 90, 180, 270],
      VI = /^(meta\|rot\d)\|([lrud]+)$/,
      EI = "nesw",
      xI = /^meta\|([nesw]*)\|?(Stacked)?$/,
      YI = ["nx", "px", "ny", "py", "nz", "pz"],
      rI = [
        [-1, 0, 0],
        [1, 0, 0],
        [0, -1, 0],
        [0, 1, 0],
        [0, 0, -1],
        [0, 0, 1]
      ],
      RI = /^meta\|conn\|([a-z_]+)$/;

    function qI(II, LI, eI) {
      const AI = new Set(II.split("_").map((II => {
        const [AI, XI, aI] = rI[YI.indexOf(II)];
        let [KI, SI] = [AI, aI];
        eI && ([KI, SI] = [SI, KI]);
        for (let eI = 0; eI < LI; eI++)[KI, SI] = [-SI, KI];
        return rI.findIndex((II => II[0] === KI && II[1] === XI && II[2] === SI))
      })));
      return YI.filter(((II, LI) => AI.has(LI))).join("_")
    }
    const tI = /(?:^| )Glass Pane$/,
      gI = /^Patterned .+ Glass Pane$/,
      PI = /^meta\|([xz])(?:\|([a-z_]+))?$/,
      bI = /^meta\|arms\|([a-z_]+)$/,
      kI = {
        x: "ny_py_nz_pz",
        z: "nx_px_ny_py"
      };
    const oI = function(II) {
      const LI = new WeakMap;
      return (eI, AI) => {
        let XI = LI.get(eI);
        return void 0 === XI && (XI = II(eI, AI), LI.set(eI, XI)), XI
      }
    }((II => new IL(II)));
    class IL {
      constructor(II) {
        this.blockMetadata = II, this.blockIdMappings = new Map, this.maxBlockId = void 0;
        const LI = new Set(Object.keys(II).map((LI => II[LI].id)));
        LI.add(0), this.maxBlockId = Math.max(...LI)
      }
      static
      for (II) {
        return oI(II)
      }
      getBlockIdMapping(II, LI) {
        const eI = this.getBlockIdMappingKey(II, LI);
        let AI = this.blockIdMappings.get(eI);
        return void 0 === AI && iI.includes(II) && (AI = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, II, LI), this.blockIdMappings.set(eI, AI)), AI
      }
      turnBlockId(II, LI, eI) {
        return this.mapBlockId(this.blockMetadata[II], LI, this.getRotationMapping(LI, eI), eI)
      }
      getBlockIdMappingKey(II, LI) {
        return `r${II}|m${Number(LI)}`
      }
      createBlockIdMapping(II, LI, eI, AI) {
        const XI = new Uint16Array(LI + 1),
          aI = this.getRotationMapping(eI, AI);
        for (const KI in II) {
          const LI = II[KI];
          XI[LI.id] = this.mapBlockId(LI, eI, aI, AI)
        }
        return XI
      }
      getRotationMapping(II, LI) {
        const eI = Math.round(II / 90),
          AI = new Uint8Array(4);
        for (let XI = 0; XI < 4; XI++) AI[XI] = (4 + XI - eI) % 4;
        if (LI) {
          let II = AI[0];
          AI[0] = AI[1], AI[1] = II, II = AI[2], AI[2] = AI[3], AI[3] = II
        }
        return AI
      }
      mapBlockId(II, LI, eI, AI) {
        var XI, aI, KI;
        const {
          blockMetadata: SI
        } = this, fI = Math.round(LI / 90), {
          id: GI,
          meta: uI
        } = II, {
          rot: yI,
          rootName: TI,
          metaStr: HI
        } = uI;
        let vI;
        const [, cI, JI] = null !== (XI = xI.exec(HI)) && void 0 !== XI ? XI : [], BI = !0 === (null === (aI = SI[TI]) || void 0 === aI ? void 0 : aI.connectedTexture) ? null === (KI = RI.exec(HI)) || void 0 === KI ? void 0 : KI[1] : void 0;
        var hI, pI;
        if (tI.test(TI)) vI = null !== (hI = null === (pI = SI[function(II, LI, eI, AI) {
          var XI, aI;
          const KI = null === (XI = bI.exec(LI)) || void 0 === XI ? void 0 : XI[1];
          if (void 0 !== KI) return `${II}|meta|arms|${qI(KI,eI,AI)}`;
          const [, SI = "z", fI] = null !== (aI = PI.exec(LI)) && void 0 !== aI ? aI : [], GI = (Number(AI) + eI) % 2 === 0 ? SI : "x" === SI ? "z" : "x";
          if (gI.test(II)) return "z" === GI ? II : `${II}|meta|x`;
          const uI = null !== fI && void 0 !== fI ? fI : kI[SI],
            yI = "none" === uI ? "" : qI(uI, eI, AI);
          return "z" === GI && yI === kI.z ? II : `${II}|meta|${GI}|${""===yI?"none":yI}`
        }(TI, HI, fI, AI)]) || void 0 === pI ? void 0 : pI.id) && void 0 !== hI ? hI : GI;
        else if (void 0 !== BI) {
          var zI, dI;
          vI = null !== (zI = null === (dI = SI[`${TI}|meta|conn|${qI(BI,fI,AI)}`]) || void 0 === dI ? void 0 : dI.id) && void 0 !== zI ? zI : GI
        } else if (void 0 !== cI) {
          var CI, wI;
          vI = null !== (CI = null === (wI = SI[`${TI}|meta|${[EI.split("").filter(((II,LI)=>cI.split("").some((II=>{const eI=EI.indexOf(II);return((AI?3-eI:eI)+fI)%4===LI})))).join(""),JI].filter(Boolean).join("|")}`]) || void 0 === wI ? void 0 : wI.id) && void 0 !== CI ? CI : GI
        } else if (null === yI) vI = GI;
        else {
          var mI, UI, sI;
          const II = eI[yI - 1] + 1;
          let LI = HI.replace(`rot${yI}`, `rot${II}`);
          AI && uI.stairsCorner && (LI = LI.replace(/(Left|Right)$/, (II => "Left" === II ? "Right" : "Left"))), AI && "Chest" === TI && (LI = LI.replace(/\|(left|right)$/, ((II, LI) => "left" === LI ? "|right" : "|left"))), AI && "door" === (null === (mI = SI[TI]) || void 0 === mI ? void 0 : mI.model) && (LI = LI.endsWith("|right") ? LI.slice(0, -6) : `${LI}|right`);
          const XI = VI.exec(LI);
          if (AI && null !== XI) {
            const II = "lrud".split("").filter((II => XI[2].includes("l" === II ? "r" : "r" === II ? "l" : II)));
            LI = `${XI[1]}|${II.join("")}`
          }
          const aI = `${TI}|${LI}`;
          if (vI = null !== (UI = null === (sI = SI[aI]) || void 0 === sI ? void 0 : sI.id) && void 0 !== UI ? UI : null, null === vI) {
            const II = SI[TI];
            vI = II.rootMetaDesc === aI ? II.id : GI
          }
        }
        return vI
      }
    }

    function LL(II, LI, eI) {
      let {
        xRotationMappedOrigin: AI,
        shouldSwapXZ: XI
      } = eI;
      const aI = XI ? LI : II;
      return null === AI ? aI : AI - aI
    }

    function eL(II, LI, eI) {
      let {
        zRotationMappedOrigin: AI,
        shouldSwapXZ: XI
      } = eI;
      const aI = XI ? II : LI;
      return null === AI ? aI : AI - aI
    }
    const AL = {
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
      XL = new Map;

    function aL(II, LI) {
      const eI = `${II}|${LI}`;
      let AI = XL.get(eI);
      if (void 0 === AI) {
        const {
          size: XI,
          palette: aI,
          layers: KI
        } = AL[II], SI = 90 === LI || 270 === LI, [fI, GI] = SI ? [XI[2], XI[0]] : [XI[0], XI[2]], uI = function(II, LI, eI) {
          let AI = null,
            XI = null,
            aI = !1;
          switch (II) {
            case 0:
              break;
            case 90:
              AI = LI - 1, aI = !0;
              break;
            case 180:
              AI = LI - 1, XI = eI - 1;
              break;
            case 270:
              XI = eI - 1, aI = !0;
              break;
            default:
              throw new Error(`Invalid rotation: ${II}`)
          }
          return {
            xRotationMappedOrigin: AI,
            zRotationMappedOrigin: XI,
            shouldSwapXZ: aI
          }
        }(LI, fI, GI), yI = IL.for(QI.j), TI = aI.map((II => (0, QI.g)(yI.turnBlockId((0, QI.k)(II), LI, !1)))), HI = [];
        KI.forEach(((II, LI) => {
          II.split(" ").forEach(((II, eI) => {
            for (let AI = 0; AI < II.length; AI++)
              if ("." !== II[AI]) {
                const XI = [LL(AI, eI, uI), LI, eL(AI, eI, uI)];
                HI.push({
                  offset: XI,
                  block: TI[II.charCodeAt(AI) - "a".charCodeAt(0)]
                })
              }
          }))
        })), AI = {
          size: [fI, XI[1], GI],
          cells: HI
        }, XL.set(eI, AI)
      }
      return AI
    }
    const KL = "plotsBuildProgressChanged",
      SL = new Map;

    function fL(II, LI, eI) {
      let AI = 0,
        XI = 0;
      return function(II) {
        let LI = SL.get(II);
        if (void 0 === LI) {
          const AI = [];
          for (const {
              offset: LI
            }
            of aL(II, 0).cells) {
            var eI;
            AI[LI[1]] = (null !== (eI = AI[LI[1]]) && void 0 !== eI ? eI : 0) + 1
          }
          LI = AI, SL.set(II, LI)
        }
        return LI
      }(II).forEach(((II, eI) => {
        AI += II, eI > LI && (XI += II)
      })), {
        id: II,
        filled: AI - XI - eI,
        total: AI
      }
    }
    class GL {
      constructor() {
        this.shown = null, this.topOpen = 0, this.progress = null
      }
      get() {
        return this.progress
      }
      show(II) {
        this.shown = II, this.topOpen = 0, null === II && this.zy(null)
      }
      update(II, LI, eI) {
        const AI = this.shown;
        null !== AI && (II >= LI && (this.topOpen = eI), this.zy(fL(AI.id, LI - AI.y, II >= LI ? eI : this.topOpen + eI)))
      }
      zy(II) {
        const LI = this.progress;
        (null === II || void 0 === II ? void 0 : II.id) === (null === LI || void 0 === LI ? void 0 : LI.id) && (null === II || void 0 === II ? void 0 : II.filled) === (null === LI || void 0 === LI ? void 0 : LI.filled) && (null === II || void 0 === II ? void 0 : II.total) === (null === LI || void 0 === LI ? void 0 : LI.total) || (this.progress = II, wI.i.zy(KL, II, !0))
      }
    }
    const uL = "plotsPlotChanged",
      yL = "plotsGuideChanged",
      TL = "plotsGuideDone";
    class HL {
      constructor() {
        this.plot = ["none"], this.guide = ["none"]
      }
      getPlot() {
        return this.plot
      }
      receivePlot(II) {
        this.plot = II, wI.i.zy(uL, II, !0)
      }
      getGuide() {
        return this.guide
      }
      receiveGuide(II) {
        this.guide = II, wI.i.zy(yL, II, !0)
      }
      receiveGuideDone() {
        wI.i.zy(TL, void 0, !0)
      }
    }
    var vL = eI(1543),
      cL = eI(65895),
      JL = eI(38957),
      BL = eI(1880);

    function hL(II) {
      let {
        onSkip: LI,
        className: eI
      } = II;
      const {
        t: AI
      } = (0, uI.C)();
      return (0, NI.jsx)("button", {
        type: "button",
        className: TI()("PlotsGuideSkipButton", eI),
        ...(0, BL.c)(LI, "pointerup"),
        children: AI("tutorial:skip")
      })
    }

    function pL(II) {
      let {
        target: LI,
        placement: eI,
        spotlight: AI = null,
        children: XI
      } = II;
      const {
        t: KI
      } = (0, uI.C)(), SI = (0, aI.useRef)(LI);
      return SI.current = LI, (0, vL.p)("popup", SI, null === AI ? null : AI.onSkip, null !== AI, null, "controller:menusSkipTutorial"), (0, NI.jsxs)(JL.i, {
        target: LI,
        placement: eI,
        className: TI()("PlotsGuideBubble", {
          Passive: null === AI
        }),
        spotlight: null !== AI,
        spotlightMargin: 30,
        children: [(0, NI.jsxs)("div", {
          className: "PlotsGuideBubbleHeader",
          children: [(0, NI.jsx)("img", {
            className: "PlotsGuideBubblePortrait",
            src: cL,
            alt: "",
            draggable: !1
          }), (0, NI.jsx)("span", {
            className: "PlotsGuideBubbleSpeaker",
            children: KI("plotsGame:maverickName")
          }), null !== AI && (0, NI.jsx)(hL, {
            onSkip: AI.onSkip
          })]
        }), (0, NI.jsx)("p", {
          className: "PlotsGuideBubbleText",
          children: XI
        })]
      })
    }

    function zL(II) {
      let {
        className: LI,
        icon: eI,
        title: AI,
        children: XI
      } = II;
      return (0, NI.jsxs)("div", {
        className: TI()("PlotsCard", LI),
        role: "status",
        "data-passing-over-row": "",
        children: [(0, NI.jsx)("span", {
          className: "PlotsCardIcon",
          children: (0, NI.jsx)(JI.d, {
            name: eI
          })
        }), (0, NI.jsxs)("div", {
          className: "PlotsCardBody",
          children: [(0, NI.jsx)("div", {
            className: "PlotsCardTitle SmallTextBold",
            children: AI
          }), XI]
        })]
      })
    }

    function dL(II) {
      let {
        progress: LI,
        goal: eI
      } = II;
      const AI = Math.min(LI, eI);
      return (0, NI.jsxs)("div", {
        className: "PlotsProgress",
        children: [(0, NI.jsx)("div", {
          className: "PlotsProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": eI,
          "aria-valuenow": AI,
          children: (0, NI.jsx)("div", {
            className: "PlotsProgressBarFill",
            style: {
              transform: `scaleX(${AI/eI})`
            }
          })
        }), (0, NI.jsxs)("span", {
          className: "PlotsProgressCount",
          children: [AI, "/", eI]
        })]
      })
    }

    function CL(II) {
      let {
        progress: LI,
        guide: eI
      } = II;
      const {
        t: AI
      } = (0, uI.C)(), {
        isTouchScreen: XI
      } = (0, SI.n)(["isTouchScreen"]), aI = LI.filled < 5;
      return (0, NI.jsxs)(NI.Fragment, {
        children: [(aI || LI.total - LI.filled <= 5) && (0, NI.jsx)("div", {
          className: "PlotsGuideHandLayer",
          children: (0, NI.jsx)("div", {
            ref: eI.bindHand,
            className: "PlotsGuideHand",
            children: (0, NI.jsx)(JI.d, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon"
            })
          })
        }), (0, NI.jsx)(cI.h, {
          placement: "bottom",
          children: (0, NI.jsxs)(zL, {
            icon: "hammer",
            title: AI(WI(LI.id).displayName.translationKey),
            children: [aI && (0, NI.jsx)("div", {
              className: "PlotsCardHint SmallTextLight",
              children: XI ? AI("plotsGame:guideBuildTouch") : wL(AI)
            }), (0, NI.jsx)(dL, {
              progress: LI.filled,
              goal: LI.total
            })]
          })
        })]
      })
    }

    function wL(II) {
      const LI = GI.y["alt-fire"][0];
      return "Mouse3" === LI ? II("plotsGame:guideBuildRightClick") : II("plotsGame:guideBuildKeys", {
        key: (0, GI.o)(LI)
      })
    }

    function mL() {
      return (0, NI.jsx)("div", {
        className: "PlotsGuideDragHand",
        children: (0, NI.jsx)(JI.d, {
          name: "hand-back-point-up",
          className: "SmallTextBold TouchTutorialIcon"
        })
      })
    }
    var UL = eI(1315),
      sL = eI(1326),
      WL = eI(1565),
      FL = eI(5250),
      lL = eI(45216),
      nL = eI(9567);
    const DL = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0],
      [0, -1, 0]
    ];
    var OL = eI(9585),
      ML = eI(65362),
      NL = eI(9580);
    const ZL = {
      1: [0, -1],
      2: [-1, 0],
      3: [0, 1],
      4: [1, 0]
    };

    function jL(II) {
      let [LI, eI] = II;
      return [-eI, LI]
    }

    function QL(II, LI) {
      return II[0] === LI[0] && II[1] === LI[1]
    }

    function iL(II, LI) {
      return II[0] * LI[0] + II[1] * LI[1] === 0
    }
    const VL = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];
    var EL = eI(9619);

    function xL(II, LI, eI, AI, XI) {
      return LI < EL.j || LI >= EL.j + EL.m || Math.floor(II / EL.r) === Math.floor(AI / EL.r) && Math.floor(eI / EL.r) === Math.floor(XI / EL.r)
    }
    const YL = "Splitter",
      rL = "Sorting Gate",
      RL = new Set(EL.D),
      qL = new Set([...EL.D, "Belt Loader", "Fast Loader", rL]),
      tL = new Set(EL.q),
      gL = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0],
        [0, -1, 0]
      ];

    function PL(II) {
      var LI, eI;
      return null !== (LI = null === (eI = QI.j[II]) || void 0 === eI ? void 0 : eI.meta.rootName) && void 0 !== LI ? LI : ""
    }

    function bL(II) {
      return PL(II) === EL.f && (0, EL.M)(QI.j[II].name)
    }
    var kL = eI(9574),
      oL = eI(9601);
    const Ie = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Le(II) {
      var LI, eI;
      const AI = null === (LI = QI.j[II]) || void 0 === LI ? void 0 : LI.meta;
      return (null === AI || void 0 === AI ? void 0 : AI.rootName) !== oL.n ? null : {
        rot: null !== (eI = AI.rot) && void 0 !== eI ? eI : 1,
        half: (0, oL.g)(AI.rootName, AI.metaStr)
      }
    }

    function ee(II, LI, eI, AI) {
      return Le(II(LI, eI, AI))
    }

    function Ae(II, LI) {
      return null !== LI ? (0, oL.d)(oL.n, II, LI) : 1 === II ? oL.n : `${oL.n}|meta|rot${II}`
    }

    function Xe(II, LI, eI, AI, XI) {
      let {
        rot: aI,
        half: KI
      } = XI;
      const [SI, fI] = (0, oL.j)(aI, KI), GI = ee(II, LI + SI, eI, AI + fI);
      return null !== GI && GI.rot === aI && GI.half === oL.r[KI]
    }

    function ae(II, LI, eI, AI, XI) {
      return null === XI.half || !Xe(II, LI, eI, AI, XI)
    }
    var Ke = eI(9647),
      Se = eI(65345),
      fe = eI(9651);
    const Ge = [0, 1, 4, 5];

    function ue(II, LI, eI, AI) {
      return 0 !== LI && (eI ? function(II, LI) {
        return LI === fe.n || void 0 === (0, Se.p)(II) || (0, Se.c)(II) === (0, fe.I)(LI)
      }(II, LI) : !AI || void 0 === (0, Se.p)(II) || LI === fe.n)
    }

    function ye(II, LI, eI, AI, XI, aI) {
      const KI = (0, Se.c)(XI);
      if (KI === aI) return XI;
      let SI = KI;
      return Ke.e.forEach(((aI, KI) => {
        let [fI, GI, uI] = aI;
        if (0 === (SI & 1 << KI)) return;
        const yI = II(LI + fI, eI + GI, AI + uI);
        (0, Se.u)(yI, XI) || function(II, LI, eI) {
          const AI = (0, Se.i)(II);
          return 0 === (fe.p & 1 << eI) && void 0 !== AI && (0, Se.i)(LI) === AI && 0 !== ((0, Se.h)(LI) & 1 << (0, Ke.j)(eI))
        }(XI, yI, KI) || (SI &= ~(1 << KI))
      })), SI === KI ? XI : (0, Se.r)(XI, SI)
    }
    var Te = eI(65616),
      He = eI(6051);

    function ve(II) {
      const LI = QI.j[II];
      if (void 0 === LI || 0 === II) return null;
      const {
        rootName: eI,
        rot: AI,
        open: XI,
        metaStr: aI
      } = LI.meta;
      return "door" !== QI.j[eI].model || eI.startsWith("_") || null === AI || null === XI ? null : {
        root: eI,
        rot: AI,
        open: XI,
        hingeRight: (0, He.i)(aI)
      }
    }

    function ce(II) {
      let {
        root: LI,
        rot: eI,
        open: AI,
        hingeRight: XI
      } = II;
      return XI ? (0, QI.k)((0, He.n)(LI, eI, AI)) : 1 !== eI || AI ? (0, QI.k)(`${LI}|meta|rot${eI}|${AI?"open":"closed"}`) : (0, QI.k)(LI)
    }
    const Je = [new class {
      constructor() {
        this.reshapeOffsets = VL
      }
      handles(II) {
        var LI;
        return "Stairs" === (null === (LI = QI.j[II]) || void 0 === LI ? void 0 : LI.model)
      }
      affects(II) {
        return this.handles(II)
      }
      shape(II, LI, eI, AI, XI) {
        const aI = this.stairsOf(XI),
          KI = this.cornerAt(II, LI, eI, AI, aI),
          SI = aI.half === NL.c.top ? "top" : "bot";
        return (0, QI.k)(`${QI.j[XI].meta.rootName}|meta|rot${aI.rot}|${SI}${null===KI?"":`|${KI}`}`)
      }
      stairsOf(II) {
        const {
          rot: LI,
          halfblockPlacement: eI
        } = QI.j[II].meta;
        return {
          rot: LI,
          half: eI
        }
      }
      stairsAt(II, LI, eI, AI) {
        const XI = II(LI, eI, AI);
        return this.handles(XI) ? this.stairsOf(XI) : null
      }
      cornerAt(II, LI, eI, AI, XI) {
        let {
          rot: aI,
          half: KI
        } = XI;
        const SI = ZL[aI],
          fI = XI => {
            let [SI, fI] = XI;
            const GI = this.stairsAt(II, LI + SI, eI, AI + fI);
            return null !== GI && GI.rot === aI && GI.half === KI
          },
          GI = this.stairsAt(II, LI + SI[0], eI, AI + SI[1]);
        if (null !== GI && GI.half === KI) {
          const II = ZL[GI.rot];
          if (iL(SI, II) && !fI([-II[0], -II[1]])) return QL(II, jL(SI)) ? "outerLeft" : "outerRight"
        }
        const uI = this.stairsAt(II, LI - SI[0], eI, AI - SI[1]);
        if (null !== uI && uI.half === KI) {
          const II = ZL[uI.rot];
          if (iL(SI, II) && !fI(II)) return QL(II, jL(SI)) ? "innerLeft" : "innerRight"
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = DL, this.rootIds = new Set(nL.l.map((II => (0, QI.k)(II))))
      }
      handles(II) {
        var LI;
        const eI = null === (LI = QI.j[II]) || void 0 === LI ? void 0 : LI.meta;
        return void 0 !== eI && this.rootIds.has(eI.rootId)
      }
      affects(II) {
        return this.handles(II)
      }
      placedBy(II) {
        return QI.j[II].meta.rootName === nL.o ? null : nL.o
      }
      shape(II, LI, eI, AI, XI) {
        const {
          rootId: aI,
          rootName: KI,
          rot: SI
        } = QI.j[XI].meta;
        let fI = 0;
        return nL.u[SI].forEach(((XI, KI) => {
          var GI;
          let [uI, yI, TI] = XI;
          const HI = null === (GI = QI.j[II(LI + uI, eI + yI, AI + TI)]) || void 0 === GI ? void 0 : GI.meta;
          (null === HI || void 0 === HI ? void 0 : HI.rootId) === aI && HI.rot === SI && (fI |= 1 << KI)
        })), (0, QI.k)((0, nL.h)(KI, SI, fI))
      }
    }, ...OL.b.map((II => new ML.b(II))), new class {
      constructor() {
        this.reshapeOffsets = gL
      }
      handles(II) {
        const LI = PL(II);
        return RL.has(LI) || LI === EL.f
      }
      affects(II) {
        const LI = PL(II);
        return qL.has(LI) || tL.has(LI) || LI === YL || LI === EL.f || void 0 !== EL.b[LI]
      }
      shape(II, LI, eI, AI, XI, aI) {
        const {
          rootName: KI,
          rot: SI
        } = QI.j[XI].meta;
        return KI === EL.f ? aI ? XI : function(II, LI, eI, AI, XI) {
          const [aI, KI] = EL.c[XI - 1];
          for (let SI = 1; SI <= EL.B; SI++) {
            const [fI, GI] = [LI - aI * SI, AI - KI * SI], uI = II(fI, eI, GI);
            if (PL(uI) === EL.f && QI.j[uI].meta.rot === XI && xL(LI, eI, AI, fI, GI)) return (0, QI.k)((0, EL.Q)(XI, !bL(uI)))
          }
          return (0, QI.k)((0, EL.Q)(XI, !1))
        }(II, LI, eI, AI, SI) : (0, QI.k)((0, EL.E)(KI, SI, function(II, LI, eI, AI, XI) {
          const [aI, KI] = EL.c[XI - 1], SI = (XI, aI) => function(II, LI, eI) {
            var AI;
            const XI = null === (AI = QI.j[II]) || void 0 === AI ? void 0 : AI.meta;
            if (!XI) return !1;
            const aI = XI.rootName,
              KI = qL.has(aI) || bL(II);
            if (!KI && !tL.has(aI) && aI !== YL) return !1;
            const [SI, fI] = EL.c[XI.rot - 1];
            if (KI && SI === -LI && fI === -eI) return !0;
            if (tL.has(aI)) return SI === LI && fI === eI;
            const GI = QI.j[II].name;
            return (aI === YL ? (0, EL.O)(GI, SI, fI) : aI === rL ? [(0, EL.F)(GI, SI, fI)] : []).some((II => {
              let [AI, XI] = II;
              return AI === -LI && XI === -eI
            }))
          }(II(LI + XI, eI, AI + aI), XI, aI), fI = II(LI - aI, eI, AI - KI), GI = PL(fI) === YL && QI.j[fI].meta.rot === XI, uI = 1 === EL.b[PL(II(LI, eI - 1, AI))] || -1 === EL.b[PL(II(LI, eI + 1, AI))];
          if (uI || GI || SI(-aI, -KI)) return null;
          const yI = SI(-KI, aI),
            TI = SI(KI, -aI);
          if (yI === TI) return null;
          return yI ? "turnLeft" : "turnRight"
        }(II, LI, eI, AI, SI)))
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = Ie, this.rootId = (0, QI.k)(oL.n)
      }
      handles(II) {
        var LI;
        return (null === (LI = QI.j[II]) || void 0 === LI ? void 0 : LI.meta.rootId) === this.rootId
      }
      affects(II) {
        return this.handles(II)
      }
      shape(II, LI, eI, AI, XI, aI, KI) {
        const SI = Le(XI);
        return aI ? (0, QI.k)(Ae(SI.rot, this.reshapedHalf(II, LI, eI, AI, SI))) : (0, QI.k)(Ae(SI.rot, KI ? null : this.placedHalf(II, LI, eI, AI, SI.rot)))
      }
      placedHalf(II, LI, eI, AI, XI) {
        const [aI, KI] = kL.d[XI];
        for (const [SI, fI] of [
            ["right", 1],
            ["left", -1]
          ]) {
          const GI = LI + fI * aI,
            uI = AI + fI * KI,
            yI = ee(II, GI, eI, uI);
          if (null !== yI && yI.rot === XI && ae(II, GI, eI, uI, yI)) return SI
        }
        return null
      }
      reshapedHalf(II, LI, eI, AI, XI) {
        if (null !== XI.half && Xe(II, LI, eI, AI, XI)) return XI.half;
        for (const aI of ["right", "left"]) {
          const [KI, SI] = (0, oL.j)(XI.rot, aI), fI = ee(II, LI + KI, eI, AI + SI);
          if (null !== fI && fI.rot === XI.rot && fI.half === oL.r[aI]) return aI
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = Ke.e
      }
      handles(II) {
        return void 0 !== (0, Se.p)(II) || 0 !== (0, Se.f)(II)
      }
      affects(II) {
        return this.handles(II)
      }
      shape(II, LI, eI, AI, XI, aI, KI) {
        const SI = (0, Se.f)(XI);
        if (ue(XI, SI, aI, KI)) return this.standingPane(II, LI, eI, AI, XI, aI);
        const fI = 0 === SI ? Ke.c : (0, fe.I)(SI);
        return aI ? ye(II, LI, eI, AI, XI, fI) : (0, Se.r)(XI, KI ? 0 : fI)
      }
      standingPane(II, LI, eI, AI, XI, aI) {
        const KI = (0, Se.i)(XI);
        if (void 0 === KI) return XI;
        const SI = void 0 === (0, Se.p)(XI),
          fI = (0, Se.f)(XI),
          GI = 0 === fI ? 0 : fI === fe.n ? (0, Se.h)(XI) : (0, fe.A)(fI, 0),
          uI = function(II, LI, eI, AI, XI, aI) {
            let KI = 0;
            for (const SI of Ge) {
              const [fI, GI, uI] = Ke.e[SI], yI = II(LI + fI, eI + GI, AI + uI), TI = (0, Se.f)(yI);
              if (0 === TI || (0, Se.i)(yI) !== XI) continue;
              const HI = 1 << (1 ^ SI),
                vI = TI === fe.n ? (0, Se.h)(yI) : (0, fe.A)(TI, 0),
                cI = TI === fe.n || void 0 === (0, Se.p)(yI) || 0 !== ((0, Se.c)(yI) & HI),
                JI = TI !== fe.n || 0 !== (aI & 1 << SI);
              vI & HI && cI && JI && (KI |= 1 << SI)
            }
            return KI
          }(II, LI, eI, AI, KI, GI),
          {
            kind: yI,
            arms: TI
          } = (0, fe.P)(function(II) {
            const LI = (0, Se.f)(II);
            if (0 !== LI) return LI === fe.n ? (0, fe.E)((0, Se.h)(II)) : LI
          }(XI), uI, function(II) {
            return (0, Se.f)(II) === fe.n ? (0, Se.h)(II) : 0
          }(XI), function(II, LI, eI, AI, XI) {
            let aI = 0;
            for (const KI of Ge) {
              if (0 === (XI & 1 << KI)) continue;
              const [SI, fI, GI] = Ke.e[KI], uI = II(LI + SI, eI + fI, AI + GI), yI = (0, Se.f)(uI);
              0 !== yI && (0 === ((yI === fe.n ? (0, Se.h)(uI) : (0, fe.A)(yI, 0)) & 1 << (1 ^ KI)) && (aI |= 1 << KI))
            }
            return aI
          }(II, LI, eI, AI, GI)),
          HI = SI ? 0 : aI ? (0, Se.c)(XI) & fe.p : fe.p;
        return yI === fe.n ? (0, Se.m)(KI, yI, TI | HI) : (0, Se.m)(KI, yI, SI ? 0 : TI | HI)
      }
    }, new Te.b, new class {
      constructor() {
        this.reshapeOffsets = []
      }
      handles(II) {
        return null !== ve(II)
      }
      affects() {
        return !1
      }
      shape(II, LI, eI, AI, XI, aI, KI) {
        const SI = ve(XI);
        if (aI || null === SI) return XI;
        const [fI, GI] = kL.d[SI.rot], uI = ve(II(LI + fI, eI, AI + GI)), yI = !KI && null !== uI && uI.root === SI.root && uI.rot === SI.rot && !uI.hingeRight;
        return ce({
          ...SI,
          hingeRight: yI
        })
      }
    }];

    function Be(II) {
      for (const AI of Je) {
        var LI, eI;
        if (AI.handles(II)) return null !== (LI = null === (eI = AI.placedBy) || void 0 === eI ? void 0 : eI.call(AI, II)) && void 0 !== LI ? LI : null
      }
      return null
    }
    const he = ["Chest", "Loot Chest", "Moonstone Chest"],
      pe = [{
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

    function ze(II) {
      return pe.find((LI => LI.exactMatch ? II === LI.name : II.includes(LI.name)))
    }
    var de = eI(42643),
      Ce = eI(441),
      we = eI(54245);
    const me = new Map([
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
      Ue = [...de.b.blockRemoveActionRoots, ...he, ...nL.l, "Board", "Code Block", "Custom Lobby Block"],
      se = /^(open|closed|(inner|outer)(Left|Right)|Stacked|books\d+|Roots|\w*GrassRoots|Growing|FreshlyGrown|empty|full|Lit)$/;
    let We = null;

    function Fe() {
      return We ??= function() {
        const II = le(),
          LI = Math.max(...II.map((II => QI.j[II].id))) + 1,
          eI = new Int32Array(LI),
          AI = new Int32Array(LI),
          XI = new Uint8Array(LI).fill(1),
          aI = new Uint8Array(LI),
          KI = new Uint8Array(LI),
          SI = new Array(LI).fill("Air"),
          fI = new Map,
          GI = II => {
            let LI = fI.get(II);
            return void 0 === LI && (LI = fI.size + 1, fI.set(II, LI)), LI
          },
          uI = new Set(Ue);
        for (const TI of II) {
          var yI;
          const {
            id: II,
            meta: LI,
            altActionable: fI,
            canBePlacedOver: HI
          } = QI.j[TI];
          eI[II] = GI(ne(TI));
          const vI = LI.stairsCorner;
          if (null === vI) AI[II] = eI[II];
          else {
            const eI = vI.endsWith("Right");
            AI[II] = GI(`${LI.rootName}|rot${eI?LI.rot%4+1:LI.rot}|${LI.halfblockPlacement}|${vI.replace("Right","Left")}`)
          }
          XI[II] = HI ? 1 : 0, aI[II] = fI || null !== LI.open || TI in we.c || uI.has(LI.rootName) || void 0 !== ze(LI.rootName) ? 1 : 0;
          const {
            rootName: cI
          } = LI;
          KI[II] = null !== LI.open || he.includes(cI) || cI.includes("Bookshelf") || cI.includes("Mailbox") ? 1 : 0, SI[II] = null !== (yI = Be(II)) && void 0 !== yI ? yI : cI
        }
        return {
          kinds: eI,
          shapes: AI,
          empty: XI,
          inUse: aI,
          ownAltActionMessage: KI,
          placingItems: SI
        }
      }(), We
    }

    function le() {
      return Object.keys(QI.j).filter((II => QI.j[II].name === II))
    }

    function ne(II) {
      var LI;
      const eI = QI.j[II],
        {
          rootName: AI,
          rot: XI
        } = eI.meta;
      if (void 0 !== (0, Se.p)(eI.id) || 0 !== (0, Se.f)(eI.id)) return AI;
      const [, ...aI] = (null !== (LI = eI.rootMetaDesc) && void 0 !== LI ? LI : II).split("|"), KI = aI.filter((II => !("meta" === II || se.test(II) || (0, OL.s)(eI) && /^[nesw]+$/.test(II) || nL.l.includes(AI) && /^[lrud]+$/.test(II) || Ce.u.includes(AI) && /^(left|right)$/.test(II))));
      return [AI, ...KI].map((II => "fenceGate" === eI.model && II === `rot${XI}` ? "rot" + ((XI - 1) % 2 + 1) : II)).join("|")
    }

    function De(II, LI) {
      const {
        kinds: eI,
        shapes: AI
      } = Fe();
      return eI[II] === eI[LI] || AI[II] === AI[LI]
    }

    function Oe(II) {
      return 1 === Fe().empty[II]
    }

    function Me(II) {
      return Fe().placingItems[II]
    }

    function Ne(II) {
      return me.get(QI.j[II].meta.rootName)
    }
    var Ze = eI(65981),
      je = eI(896);
    class Qe {
      constructor(II) {
        this.api = II, this.chunks = [], this.versions = [], this.lastCheckMs = -1 / 0
      }
      watch(II) {
        const LI = je.i.jy;
        this.chunks = [];
        for (let eI = 0; eI < II.length; eI += 3) {
          const AI = Math.floor(II[eI] / LI),
            XI = Math.floor(II[eI + 1] / LI),
            aI = Math.floor(II[eI + 2] / LI);
          this.watches(AI, XI, aI) || this.chunks.push(AI, XI, aI)
        }
        this.versions = [], this.lastCheckMs = -1 / 0, this.changed()
      }
      changed() {
        const II = performance.now();
        if (II - this.lastCheckMs < 100) return !1;
        this.lastCheckMs = II;
        let LI = !1;
        for (let eI = 0; eI < this.chunks.length; eI += 3) {
          const II = this.api.getChunkVersion(this.chunks[eI], this.chunks[eI + 1], this.chunks[eI + 2]);
          this.versions[eI / 3] !== II && (this.versions[eI / 3] = II, LI = !0)
        }
        return LI
      }
      watches(II, LI, eI) {
        for (let AI = 0; AI < this.chunks.length; AI += 3)
          if (this.chunks[AI] === II && this.chunks[AI + 1] === LI && this.chunks[AI + 2] === eI) return !0;
        return !1
      }
    }
    var ie = eI(65978);

    function Ve(II, LI, eI, AI, XI) {
      if (!II.isBlockInLoadedChunk(LI, AI - 6, eI) || !II.isBlockInLoadedChunk(LI, AI + 6 + XI, eI) || !II.canModifyBlockAt(LI, AI, eI)) return NaN;
      let aI = AI - 1;
      if (0 !== II.getBlockId(LI, aI, eI)) {
        for (; aI < AI + 6 && 0 !== II.getBlockId(LI, aI + 1, eI);) aI++;
        return aI
      }
      for (; aI > AI - 6;)
        if (aI--, 0 !== II.getBlockId(LI, aI, eI)) return aI;
      return NaN
    }

    function Ee(II, LI, eI, AI, XI) {
      let aI = 0;
      for (let KI = AI + 1; KI <= AI + XI; KI++) 0 !== II.getBlockId(LI, KI, eI) && aI++;
      return aI
    }

    function xe(II) {
      const LI = new Map;
      for (const KI of II) {
        var eI;
        if (Number.isNaN(KI)) return null;
        LI.set(KI, (null !== (eI = LI.get(KI)) && void 0 !== eI ? eI : 0) + 1)
      }
      let AI = NaN,
        XI = 0;
      for (const [KI, SI] of LI)(SI > XI || SI === XI && KI < AI) && (AI = KI, XI = SI);
      let aI = 0;
      for (const KI of II) aI += Math.abs(KI - AI);
      return aI
    }

    function Ye(II, LI, eI, AI) {
      const {
        eye: XI,
        forward: aI,
        tanHalfFovX: KI,
        tanHalfFovY: SI
      } = II, [fI, GI] = function(II) {
        let [LI, eI, AI] = II;
        const XI = Math.hypot(LI, AI),
          [aI, KI] = [AI / XI, -LI / XI];
        return [
          [aI, 0, KI],
          [eI * KI, AI * aI - LI * KI, -eI * aI]
        ]
      }(aI), [uI, yI] = [LI * KI, eI * SI], TI = aI[0] + uI * fI[0] + yI * GI[0], HI = aI[1] + yI * GI[1], vI = aI[2] + uI * fI[2] + yI * GI[2], cI = (AI - XI[1]) / HI;
      return cI > 0 && cI < 1 / 0 ? [XI[0] + cI * TI, XI[2] + cI * vI] : null
    }
    const re = "plotsBlueprintPlacementChanged",
      Re = {
        size: .9,
        alpha: .2,
        crossed: !1
      };
    class qe {
      constructor(II, LI) {
        this.api = II, this.localPlayerId = LI, this.placing = null, this.view = null, this.camera = {
          eye: [0, 0, 0],
          forward: [0, 0, 1],
          tanHalfFovX: 1,
          tanHalfFovY: 1
        }, this.chunkWatch = void 0, this.meshes = void 0, this.start = II => {
          var LI, eI, AI, aI;
          const KI = null !== (LI = null === (eI = this.placing) || void 0 === eI ? void 0 : eI.rotation) && void 0 !== LI ? LI : 0,
            {
              size: SI
            } = aL(II, KI),
            fI = this.api.uC(this.localPlayerId),
            [GI, uI] = null !== (AI = null !== (aI = function(II, LI, eI, AI) {
              const [XI, aI, KI] = LI, [SI, fI, GI] = [Math.floor(eI[0]), Math.floor(eI[1]), Math.floor(eI[2])], uI = 6 + Math.max(XI, KI) / 2, [yI, TI] = [Math.ceil(uI + XI / 2), Math.ceil(uI + KI / 2)], [HI, vI] = [SI - yI, GI - TI], [cI, JI] = [2 * yI + 1, 2 * TI + 1], BI = new Float64Array(cI * JI), hI = new Uint16Array(cI * JI);
              for (let wI = 0; wI < cI; wI++)
                for (let LI = 0; LI < JI; LI++) {
                  const eI = Ve(II, HI + wI, vI + LI, fI, aI);
                  BI[wI * JI + LI] = eI, Number.isNaN(eI) || (hI[wI * JI + LI] = Ee(II, HI + wI, vI + LI, eI, aI))
                }
              const pI = Math.hypot(AI[0], AI[2]),
                zI = [];
              let dI = null,
                CI = 1 / 0;
              for (let wI = 0; wI + XI <= cI; wI++)
                for (let II = 0; II + KI <= JI; II++) {
                  const [LI, aI] = [HI + wI, vI + II], [fI, yI] = [LI + XI / 2 - eI[0], aI + KI / 2 - eI[2]], TI = Math.hypot(fI, yI);
                  if (TI > uI || SI >= LI - 2 && SI < LI + XI + 2 && GI >= aI - 2 && GI < aI + KI + 2) continue;
                  zI.length = 0;
                  let cI = 0;
                  for (let eI = 0; eI < XI; eI++)
                    for (let LI = 0; LI < KI; LI++) zI.push(BI[(wI + eI) * JI + II + LI]), cI += hI[(wI + eI) * JI + II + LI];
                  const mI = xe(zI);
                  if (null === mI) continue;
                  const UI = TI + 3 * (mI + cI) + (1 - (0 === pI ? 1 : (fI * AI[0] + yI * AI[2]) / (TI * pI))) / 2 * 6;
                  UI < CI && (CI = UI, dI = [LI, aI])
                }
              return dI
            }(this.api, SI, fI, this.camera.forward)) && void 0 !== aI ? aI : this.cornerOnTarget(SI)) && void 0 !== AI ? AI : [Math.floor(fI[0]) + 2, Math.floor(fI[2])];
          this.placing = {
            id: II,
            rotation: KI,
            corner: [GI, this.playerLevel(), uI],
            sent: null,
            refusals: 0,
            hover: null,
            drag: null,
            moved: !1,
            stillSinceMs: performance.now()
          }, this.update(), this.api.sendMessageToServer(XI, {
            plotsBlueprintAction: "plotsPreview"
          })
        }, this.rotate = () => {
          const {
            id: II,
            rotation: LI,
            corner: eI
          } = this.placing, XI = AI[(AI.indexOf(LI) + 1) % AI.length], [aI, , KI] = aL(II, LI).size, [SI, , fI] = aL(II, XI).size;
          this.moveTo(eI[0] + Math.floor(aI / 2) - Math.floor(SI / 2), eI[2] + Math.floor(KI / 2) - Math.floor(fI / 2), XI)
        }, this.hoverAt = (II, LI) => {
          this.placing.hover = [II, LI], this.moveCentreTo(this.camera, II, LI)
        }, this.endHover = () => {
          this.placing.hover = null
        }, this.beginDrag = (II, LI) => {
          const eI = this.placing,
            {
              eye: AI,
              forward: XI,
              tanHalfFovX: aI,
              tanHalfFovY: KI
            } = this.camera,
            SI = {
              eye: [AI[0], AI[1], AI[2]],
              forward: [XI[0], XI[1], XI[2]],
              tanHalfFovX: aI,
              tanHalfFovY: KI
            },
            fI = eI.corner[1],
            GI = Ye(SI, II, LI, fI);
          eI.hover = null, eI.drag = GI && {
            view: SI,
            ground: GI,
            corner: [eI.corner[0], eI.corner[2]],
            level: fI
          }
        }, this.dragTo = (II, LI) => {
          const eI = this.placing.drag,
            AI = eI && Ye(eI.view, II, LI, eI.level);
          null !== eI && null !== AI && this.moveTo(eI.corner[0] + Math.round(AI[0] - eI.ground[0]), eI.corner[1] + Math.round(AI[1] - eI.ground[1]))
        }, this.endDrag = () => {
          this.placing.drag = null
        }, this.tap = () => {
          const II = this.view;
          II.waiting || (II.blocked ? this.zy({
            ...II,
            refusals: ++this.placing.refusals
          }) : this.build())
        }, this.build = () => {
          const II = this.placing,
            {
              id: LI,
              rotation: eI,
              corner: AI
            } = II;
          this.api.sendMessageToServer(XI, {
            plotsBlueprintAction: "plotsPlace",
            plotsBlueprintId: LI,
            plotsCornerX: AI[0],
            plotsCornerY: AI[1],
            plotsCornerZ: AI[2],
            plotsRotation: eI
          }), II.sent = {
            atMs: performance.now(),
            corner: [...AI],
            rotation: eI,
            timedOut: !1
          }, this.update()
        }, this.stop = () => {
          null !== this.placing && (this.close(), this.api.sendMessageToServer(XI, {
            plotsBlueprintAction: "plotsPreviewOff"
          }))
        }, this.chunkWatch = new Qe(II), this.meshes = new ie.k(II)
      }
      getView() {
        return this.view
      }
      gy() {
        const II = this.placing;
        null !== II && (null !== II.sent && !II.sent.timedOut && performance.now() - II.sent.atMs > lL.b ? (II.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(II) || this.chunkWatch.changed() || this.view.settled !== te(II, this.view.blocked)) && this.update())
      }
      afterRender(II) {
        ! function(II, LI) {
          for (let eI = 0; eI < 3; eI++) LI.eye[eI] = II.cameraPosition[eI], LI.forward[eI] = II.cameraDirection[eI];
          LI.tanHalfFovX = II.tanHalfFovX, LI.tanHalfFovY = II.tanHalfFovY
        }(II, this.camera);
        const LI = this.placing;
        null !== LI && null !== LI.hover && this.moveCentreTo(this.camera, LI.hover[0], LI.hover[1])
      }
      Ry(II) {
        const LI = this.placing;
        if (null === LI || null === LI.sent || "active" !== II[0]) return;
        const {
          sent: eI
        } = LI, [, AI, XI, aI, KI, SI, fI] = II;
        XI && AI === LI.id && fI === eI.rotation && aI === eI.corner[0] && KI === eI.corner[1] && SI === eI.corner[2] && this.close()
      }
      endFromServer() {
        null !== this.placing && this.close()
      }
      dispose() {
        this.meshes.dispose()
      }
      cornerOnTarget(II) {
        let [LI, , eI] = II;
        const AI = this.api.getTargetedBlock();
        if (null === AI) return null;
        const [XI, , aI] = AI.position;
        return [XI - Math.floor(LI / 2), aI - Math.floor(eI / 2)]
      }
      playerLevel() {
        var II;
        const [LI, eI, AI] = this.api.uC(this.localPlayerId);
        if (null !== (II = this.api.getLocalPlayerMovement()) && void 0 !== II && II.onGround) return Math.ceil(eI - .01);
        const [XI, aI, KI] = [Math.floor(LI), Math.floor(eI), Math.floor(AI)];
        for (let SI = aI; SI >= aI - 2; SI--)
          if (this.api.isSolidToPlayerBlockId(this.api.getBlockId(XI, SI, KI))) return SI + 1;
        return aI
      }
      followPlayerLevel(II) {
        if (ge(II)) return !1;
        const LI = this.playerLevel();
        return LI !== II.corner[1] && (II.corner[1] = LI, !0)
      }
      moveCentreTo(II, LI, eI) {
        const AI = this.placing,
          XI = Ye(II, LI, eI, AI.corner[1]);
        if (null !== XI) {
          const [II, , LI] = aL(AI.id, AI.rotation).size;
          this.moveTo(Math.round(XI[0] - II / 2), Math.round(XI[1] - LI / 2))
        }
      }
      moveTo(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const AI = this.placing;
        if (ge(AI)) return;
        const [XI, aI, KI] = AI.corner;
        if (this.centreOnPlot(XI, KI) && !this.centreOnPlot(II, LI, eI))
          if (this.centreOnPlot(II, KI, eI)) LI = KI;
          else {
            if (!this.centreOnPlot(XI, LI, eI)) return;
            II = XI
          } II === XI && LI === KI && eI === AI.rotation || (AI.rotation = eI, AI.corner = [II, aI, LI], AI.moved = !0, AI.stillSinceMs = performance.now(), this.update())
      }
      centreOnPlot(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const {
          id: AI,
          corner: XI
        } = this.placing, [aI, , KI] = aL(AI, eI).size;
        return this.api.canModifyBlockAt(II + Math.floor(aI / 2), XI[1], LI + Math.floor(KI / 2))
      }
      close() {
        this.placing = null, this.meshes.dispose(), this.zy(null)
      }
      update() {
        const {
          id: II,
          rotation: LI,
          corner: eI,
          refusals: AI
        } = this.placing, XI = new ie.i, aI = [];
        let KI = !1,
          SI = 0;
        for (const {
            offset: yI,
            block: TI
          }
          of aL(II, LI).cells) {
          const [II, LI, AI] = [eI[0] + yI[0], eI[1] + yI[1], eI[2] + yI[2]];
          aI.push(II, LI, AI);
          const fI = !this.api.canModifyBlockAt(II, LI, AI),
            GI = this.api.getBlockId(II, LI, AI),
            uI = !Oe(GI) && !De(this.api.blockNameToBlockId(TI), GI);
          KI ||= fI, SI += uI ? 1 : 0, fI || uI ? XI.add(II, LI, AI, ie.d, ie.c) : XI.add(II, LI, AI, Ne(TI), Re, (0, Ze.f)(TI))
        }
        this.chunkWatch.watch(aI), this.meshes.show(XI.toArray());
        const fI = this.view,
          GI = ge(this.placing),
          uI = te(this.placing, KI);
        (null === fI || void 0 === fI ? void 0 : fI.id) === II && fI.blocked === KI && fI.toClear === SI && fI.waiting === GI && fI.refusals === AI && fI.settled === uI || this.zy({
          id: II,
          blocked: KI,
          toClear: SI,
          waiting: GI,
          refusals: AI,
          settled: uI
        })
      }
      zy(II) {
        this.view = II, wI.i.zy(re, II, !0)
      }
    }

    function te(II, LI) {
      let {
        moved: eI,
        stillSinceMs: AI
      } = II;
      return !LI && performance.now() - AI >= (eI ? 1500 : 6e3)
    }

    function ge(II) {
      let {
        sent: LI
      } = II;
      return null !== LI && !LI.timedOut
    }
    var Pe = eI(6826);
    class be {
      constructor(II) {
        this.placement = II, this.press = null
      }
      down(II) {
        if (null !== this.press) return !1;
        const {
          id: LI,
          mouse: eI,
          x: AI,
          y: XI,
          atMs: aI
        } = II;
        return this.press = {
          id: LI,
          mouse: eI,
          x: AI,
          y: XI,
          atMs: aI,
          moved: !1
        }, eI || this.placement.beginDrag(II.ndcX, II.ndcY), !0
      }
      move(II) {
        const LI = this.press;
        null !== LI && LI.id === II.id && (LI.moved ||= Math.hypot(II.x - LI.x, II.y - LI.y) > 8), II.mouse ? this.placement.hoverAt(II.ndcX, II.ndcY) : (null === LI || void 0 === LI ? void 0 : LI.id) === II.id && this.placement.dragTo(II.ndcX, II.ndcY)
      }
      up(II) {
        const LI = this.press;
        (null === LI || void 0 === LI ? void 0 : LI.id) === II.id && (this.move(II), this.end(), !LI.moved && (LI.mouse || II.atMs - LI.atMs <= 250) && this.placement.tap())
      }
      cancel(II) {
        var LI;
        (null === (LI = this.press) || void 0 === LI ? void 0 : LI.id) === II && this.end()
      }
      leave(II) {
        let {
          id: LI,
          mouse: eI
        } = II;
        eI && this.placement.endHover(), this.cancel(LI)
      }
      end() {
        this.press.mouse || this.placement.endDrag(), this.press = null
      }
    }
    const ke = "PlotsPlacementLayer";

    function oe(II) {
      let {
        placement: LI
      } = II;
      return null === (0, fI.m)(re, LI.getView()) ? null : (0, NI.jsx)(IA, {
        placement: LI
      })
    }

    function IA(II) {
      let {
        placement: LI
      } = II;
      (0, Pe.d)(!0, !0, ke);
      const eI = (0, aI.useMemo)((() => new be(LI)), [LI]);
      return (0, NI.jsx)("div", {
        className: "PlotsPlacementLayer",
        onPointerDown: II => {
          "mouse" === II.pointerType && 0 !== II.button || !eI.down(LA(II)) || II.currentTarget.setPointerCapture(II.pointerId)
        },
        onPointerMove: II => {
          eI.move(LA(II))
        },
        onPointerUp: II => {
          eI.up(LA(II))
        },
        onPointerCancel: II => {
          eI.cancel(II.pointerId)
        },
        onLostPointerCapture: II => {
          eI.cancel(II.pointerId)
        },
        onPointerLeave: II => {
          eI.leave(LA(II))
        },
        "aria-hidden": !0
      })
    }

    function LA(II) {
      const {
        left: LI,
        top: eI,
        width: AI,
        height: XI
      } = II.currentTarget.getBoundingClientRect();
      return {
        id: II.pointerId,
        mouse: "mouse" === II.pointerType,
        x: II.clientX,
        y: II.clientY,
        ndcX: (II.clientX - LI) / AI * 2 - 1,
        ndcY: 1 - (II.clientY - eI) / XI * 2,
        atMs: II.timeStamp
      }
    }

    function eA() {
      return (0, WL.s)().some((II => II !== WL.e && II !== ke))
    }
    const AA = 2500;

    function XA(II) {
      let {
        hud: LI,
        guide: eI,
        tracker: AI,
        placement: XI,
        children: KI
      } = II;
      const {
        t: yI
      } = (0, uI.C)(), {
        isTouchScreen: TI
      } = (0, SI.n)(["isTouchScreen"]), HI = (0, fI.m)(yL, LI.getGuide()), vI = (0, fI.m)(uL, LI.getPlot()), cI = (0, fI.m)(KL, AI.get()), JI = function(II) {
        const {
          loadingOverlayVisible: LI
        } = (0, SI.n)(["loadingOverlayVisible"]), eI = (0, UL.l)(), AI = (0, FL.c)(), [XI, KI] = (0, aI.useState)(eA);
        (0, aI.useEffect)((() => {
          const II = () => {
            KI(eA())
          };
          II();
          const LI = (0, WL.o)(II),
            eI = (0, WL.m)(II);
          return () => {
            LI(), eI()
          }
        }), []);
        const GI = (0, fI.m)(re, II.getView()),
          uI = "clientGame" === (0, sL.t)(eI);
        return {
          hudHidden: AI || LI,
          journalOpen: uI,
          covered: XI || eI.length > 0 && !uI,
          placing: null === GI ? null : GI.settled ? "placeBuild" : "placeSpot"
        }
      }(XI), BI = function(II, LI, eI) {
        return "none" === II[0] || eI.hudHidden || eI.journalOpen || eI.covered ? null : null !== eI.placing ? eI.placing : null !== LI ? "build" : "choose" === II[1] ? "openJournal" : null
      }(HI, null === cI ? null : cI.id, JI), hI = function() {
        const [II, LI] = (0, aI.useState)(null), [eI, AI] = (0, aI.useState)(!1);
        return (0, fI.i)(TL, (() => {
          LI(performance.now())
        })), (0, aI.useEffect)((() => {
          if (null === II) return;
          const LI = window.setTimeout((() => {
              AI(!0)
            }), AA),
            eI = window.setTimeout((() => {
              AI(!1)
            }), 7500);
          return () => {
            window.clearTimeout(LI), window.clearTimeout(eI)
          }
        }), [II]), eI
      }() && !JI.hudHidden && !JI.covered && !JI.journalOpen && null === JI.placing, [pI, zI] = (0, aI.useState)(!1);
      (0, aI.useEffect)((() => {
        JI.journalOpen && zI(!0)
      }), [JI.journalOpen]);
      const [dI, wI] = (0, aI.useState)(null), [mI, UI] = (0, aI.useState)(null), [sI, WI] = (0, aI.useState)(null), FI = (0, aI.useMemo)((() => ({
        hint: BI,
        journalRef: wI,
        placementCardRef: UI,
        buildRef: WI
      })), [BI]), lI = "plot" === vI[0] && "own" === vI[5], nI = TI && !pI && lI ? {
        onSkip: eI.skip
      } : null;
      return (0, NI.jsxs)(CI.Provider, {
        value: FI,
        children: [KI, "openJournal" === BI && null !== dI && (0, NI.jsx)(pL, {
          target: dI,
          placement: "left",
          spotlight: nI,
          children: TI ? yI("plotsGame:guideOpenJournal") : yI("plotsGame:guideOpenJournalKeys", {
            key: (0, GI.o)(ZI)
          })
        }), "placeSpot" === BI && null !== mI && (0, NI.jsxs)(NI.Fragment, {
          children: [TI && (0, NI.jsx)(mL, {}), (0, NI.jsx)(pL, {
            target: mI,
            placement: "top",
            children: yI(TI ? "plotsGame:guidePlaceSpotTouch" : "plotsGame:guidePlaceSpotMouse")
          })]
        }), "placeBuild" === BI && null !== sI && null !== mI && (0, NI.jsx)(pL, {
          target: TI ? sI : mI,
          placement: "top",
          children: yI(TI ? "plotsGame:guidePlaceBuildTouch" : "plotsGame:guidePlaceBuildMouse")
        }), "build" === BI && null !== cI && (0, NI.jsx)(CL, {
          progress: cI,
          guide: eI
        }), hI && null !== dI && (0, NI.jsx)(pL, {
          target: dI,
          placement: "left",
          children: yI("plotsGame:guideMoreBuilds")
        })]
      })
    }
    var aA = eI(65578),
      KA = eI(65586);
    class SA {
      constructor(II, LI, eI) {
        this.api = II, this.localPlayerId = LI, this.nextCell = eI, this.hand = null, this.skip = () => {
          this.api.sendMessageToServer("plotsGuideSkip", null)
        }, this.bindHand = II => {
          this.hand = II
        }
      }
      afterRender(II) {
        const LI = this.hand;
        if (null === LI) return;
        const eI = this.nextCell.get();
        if (null === eI) return void(0, aA.d)(LI, !0);
        const AI = (0, KA.b)(LI, II, this.api.getPositionView(this.localPlayerId), eI, 1, 40);
        null !== AI && (0, aA.b)(LI, Math.round(100 * AI.x) / 100, Math.round(100 * AI.y) / 100)
      }
    }
    var fA = eI(1853),
      GA = eI(6828),
      uA = eI(1114);
    const yA = {
        farm_hut: eI.p + "static/media/farm_hut.6896d8a2c96c4aa7f2fd.webp",
        farm_house: eI.p + "static/media/farm_house.cec7df65d0fe7e2bda7f.webp",
        farm_barn: eI.p + "static/media/farm_barn.be0d2b53d8dee46c2a20.webp",
        rusticHome_tent: eI.p + "static/media/rusticHome_tent.e0c857b94eb15660ffce.webp",
        rusticHome_cabin: eI.p + "static/media/rusticHome_cabin.d6d2030fc12c0f2f3bdd.webp",
        rusticHome_house: eI.p + "static/media/rusticHome_house.4e3af79cf97326dfd0f6.webp",
        market_stand: eI.p + "static/media/market_stand.945ed55a5fced389f3f2.webp",
        market_stall: eI.p + "static/media/market_stall.9a562807f9dff591618a.webp",
        market_shop: eI.p + "static/media/market_shop.190d8a0a0ea37a0db19e.webp",
        castle_wall: eI.p + "static/media/castle_wall.a836dd2c0361ad566caa.webp",
        castle_gate: eI.p + "static/media/castle_gate.84f01ebbd69b2fa991ce.webp",
        castle_tower: eI.p + "static/media/castle_tower.f93382e3a0eeb3089817.webp"
      },
      TA = ["plotsGame:guideEffortQuick", "plotsGame:guideEffortMedium", "plotsGame:guideEffortBigger"],
      HA = ["market_stand", "rusticHome_tent", "farm_hut"].map((II => ({
        id: II,
        blocks: aL(II, 0).cells.length
      }))).sort(((II, LI) => II.blocks - LI.blocks)).map(((II, LI) => ({
        ...II,
        effortKey: TA[LI]
      })));

    function vA(II) {
      let {
        onBuild: LI
      } = II;
      const {
        t: eI
      } = (0, uI.C)();
      return (0, NI.jsx)("div", {
        className: "PlotsJournalBookPages PlotsGuideChooserCover",
        children: (0, NI.jsxs)("div", {
          className: "PlotsGuideChooser",
          children: [(0, NI.jsx)("h3", {
            className: "PlotsGuideChooserTitle",
            children: eI("plotsGame:guidePickTitle")
          }), (0, NI.jsxs)("p", {
            className: "PlotsGuideChooserNote",
            children: [(0, NI.jsx)("img", {
              src: cL,
              alt: "",
              draggable: !1
            }), eI("plotsGame:guidePickNote")]
          }), (0, NI.jsx)("div", {
            className: "PlotsGuideChooserStarters",
            children: HA.map((II => {
              let {
                id: AI,
                blocks: XI,
                effortKey: aI
              } = II;
              return (0, NI.jsxs)("article", {
                className: "PlotsGuideStarter",
                children: [(0, NI.jsx)("button", {
                  type: "button",
                  className: "PlotsGuideStarterSketch",
                  tabIndex: -1,
                  "aria-hidden": !0,
                  "data-pad-ignore": !0,
                  onClick: () => {
                    LI(AI)
                  },
                  children: (0, NI.jsx)("img", {
                    src: yA[AI],
                    alt: "",
                    draggable: !1
                  })
                }), (0, NI.jsxs)("div", {
                  className: "PlotsGuideStarterInfo",
                  children: [(0, NI.jsxs)("span", {
                    className: "PlotsGuideStarterText",
                    children: [(0, NI.jsx)("span", {
                      className: "PlotsGuideStarterName",
                      children: eI(WI(AI).displayName.translationKey)
                    }), (0, NI.jsx)("span", {
                      className: "PlotsGuideStarterEffort",
                      children: eI(aI)
                    }), (0, NI.jsx)("span", {
                      className: "PlotsGuideStarterBlocks",
                      children: eI("plotsGame:journalBlocks", {
                        blocks: String(XI)
                      })
                    })]
                  }), (0, NI.jsx)(fA.k, {
                    onClick: () => {
                      LI(AI)
                    },
                    children: eI("plotsGame:placementBuild")
                  })]
                })]
              }, AI)
            }))
          })]
        })
      })
    }

    function cA(II) {
      let {
        direction: LI,
        disabled: eI,
        onTurn: AI
      } = II;
      const {
        t: XI
      } = (0, uI.C)();
      return (0, NI.jsx)("div", {
        className: TI()("PlotsJournalArrow", LI),
        children: (0, NI.jsx)(fA.f, {
          disabled: eI,
          ariaLabel: XI("Forward" === LI ? "plotsGame:journalNextPage" : "plotsGame:journalPreviousPage"),
          onClick: () => {
            AI(LI)
          },
          children: (0, NI.jsx)(JI.d, {
            name: "angle-up"
          })
        })
      })
    }
    var JA = eI(5600);
    const BA = {
      small: "plotsGame:journalTierSmall",
      medium: "plotsGame:journalTierMedium",
      large: "plotsGame:journalTierLarge"
    };

    function hA(II) {
      let {
        page: LI,
        building: eI,
        onBuild: AI,
        onPutAway: XI
      } = II;
      const {
        t: aI
      } = (0, uI.C)(), {
        displayName: KI,
        tier: SI
      } = WI(LI.id), fI = aL(LI.id, 0).cells.length, GI = "locked" === LI.state, yI = eI ? fA.f : fA.k;
      return (0, NI.jsxs)("article", {
        className: TI()("PlotsJournalPage", {
          Locked: GI
        }),
        children: [(0, NI.jsx)("h3", {
          className: "PlotsJournalPageName",
          children: aI(KI.translationKey)
        }), (0, NI.jsxs)("div", {
          className: "PlotsJournalPageMeta",
          children: [aI(BA[SI]), " \xb7 ", aI("plotsGame:journalBlocks", {
            blocks: String(fI)
          })]
        }), (0, NI.jsxs)("div", {
          className: "PlotsJournalSketch",
          children: [sI.map((II => (0, NI.jsx)("img", {
            className: TI()({
              Shown: II === LI.id
            }),
            src: yA[II],
            alt: "",
            draggable: !1
          }, II))), "completed" === LI.state && (0, NI.jsx)("span", {
            className: "PlotsJournalStamp",
            children: aI("plotsGame:journalBuilt")
          }), GI && (0, NI.jsx)("span", {
            className: "PlotsJournalLock",
            children: (0, NI.jsx)(JI.d, {
              name: "lock"
            })
          })]
        }), null !== LI.note && (0, NI.jsx)("p", {
          className: "PlotsJournalNote",
          children: aI(LI.note)
        }), (0, NI.jsxs)("div", {
          className: "PlotsJournalPageAction",
          children: ["locked" === LI.state && (0, NI.jsx)("p", {
            className: "PlotsJournalHint",
            children: aI("plotsGame:journalLocked", {
              name: aI(WI(LI.unlockedBy).displayName.translationKey)
            })
          }), LI.active && (0, NI.jsxs)(NI.Fragment, {
            children: [(0, NI.jsx)("p", {
              className: "PlotsJournalHint Building",
              children: aI("plotsGame:journalBuilding")
            }), (0, NI.jsx)(fA.g, {
              onClick: XI,
              children: aI("plotsGame:journalPutAway")
            })]
          }), !GI && !LI.active && (0, NI.jsx)(yI, {
            onClick: () => {
              AI(LI.id)
            },
            children: aI("plotsGame:placementBuild")
          })]
        })]
      })
    }

    function pA(II) {
      let {
        className: LI,
        page: eI,
        hidden: AI,
        building: XI,
        journal: KI
      } = II;
      const SI = (0, aI.useRef)(null);
      return (0, JA.c)(SI, AI), (0, NI.jsxs)("div", {
        ref: SI,
        className: TI()("PlotsJournalSide", LI),
        children: [void 0 !== eI && (0, NI.jsx)(hA, {
          page: eI,
          building: XI,
          onBuild: KI.build,
          onPutAway: KI.putAway
        }), void 0 === eI && (0, NI.jsx)("div", {
          className: "PlotsJournalPage"
        })]
      })
    }
    var zA = eI(2487);

    function dA(II) {
      return Math.cos((0, zA.f)(II))
    }

    function CA(II) {
      return (0, zA.r)(Math.acos(Ce.d.clamp(II, -1, 1)))
    }

    function wA(II, LI, eI, AI, XI) {
      const aI = Math.abs(LI - II),
        KI = (0, zA.r)(XI / (eI * Math.abs(Math.sin((0, zA.f)(II))))),
        SI = 450 * Math.min(1, aI / AI),
        fI = KI > 0 ? 3 * aI / KI : 1 / 0;
      return Math.round(Math.max(120, Math.min(SI, fI)))
    }
    class mA {
      constructor() {
        this.samples = []
      }
      add(II, LI) {
        for (this.samples.push({
            x: II,
            at: LI
          }); LI - this.samples[0].at > 100;) this.samples.shift()
      }
      get() {
        const II = this.samples[0],
          LI = this.samples[this.samples.length - 1];
        return LI.at > II.at ? (LI.x - II.x) / (LI.at - II.at) : 0
      }
    }
    var UA = eI(4409);

    function sA(II) {
      return CA(new DOMMatrixReadOnly(getComputedStyle(II).transform).m11)
    }

    function WA(II, LI) {
      II.style.transform = `rotateY(${-LI}deg)`, II.classList.add("Turning")
    }

    function FA(II, LI, eI) {
      const [AI, XI] = (0, aI.useState)(eI), KI = (0, aI.useRef)(null), SI = (0, aI.useRef)(null), fI = (0, aI.useRef)({
        Forward: null,
        Back: null
      }), GI = LI ? 2 : 1, uI = LI ? 180 : 90, yI = AI - AI % GI, TI = yI > 0, HI = yI + GI < II, vI = (0, aI.useCallback)((() => {
        const II = SI.current;
        return null === II ? yI : (SI.current = null, II.animation.cancel(), (LI = fI.current[II.direction]).style.transform = "", LI.classList.remove("Turning"), null === II.next ? yI : (XI(II.next), II.next));
        var LI
      }), [yI]), cI = (0, aI.useCallback)(((II, LI, eI, AI) => {
        const XI = fI.current[II],
          aI = sA(XI),
          KI = LI === ("Forward" === II) ? uI : 0;
        WA(XI, KI);
        const yI = XI.animate([{
          transform: `rotateY(${-aI}deg)`
        }, {
          transform: `rotateY(${-KI}deg)`
        }], {
          duration: (0, UA.e)() ? 0 : wA(aI, KI, XI.offsetWidth, uI, KI > aI ? -eI : eI),
          easing: "cubic-bezier(0.25, 0.75, 0.5, 1)"
        });
        SI.current = {
          direction: II,
          animation: yI,
          next: LI ? AI + ("Forward" === II ? GI : -GI) : null
        }, yI.onfinish = () => {
          var II;
          (null === (II = SI.current) || void 0 === II ? void 0 : II.animation) === yI && vI()
        }
      }), [GI, uI, vI]), JI = (0, aI.useCallback)((LI => {
        if (null !== KI.current) return;
        const eI = vI();
        ("Forward" === LI ? eI + GI < II : eI > 0) && cI(LI, !0, 0, eI)
      }), [vI, cI, GI, II]);
      (0, aI.useEffect)((() => () => {
        var II;
        null === (II = SI.current) || void 0 === II || II.animation.cancel()
      }), []), (0, aI.useEffect)((() => {
        const II = II => {
          var LI;
          II.pointerId !== (null === (LI = KI.current) || void 0 === LI ? void 0 : LI.pointerId) || KI.current.following || (KI.current = null)
        };
        return window.addEventListener("pointerup", II), () => {
          window.removeEventListener("pointerup", II)
        }
      }), []);
      const BI = (II, LI, eI) => {
          const AI = function(II, LI, eI, AI) {
            return (II < 0 ? eI : AI) ? Ce.d.clampAbs(II, LI) : Math.sign(II) * LI * (1 - 1 / (.55 * Math.abs(II) / LI + 1))
          }(II.base + eI, GI * II.width, HI, TI);
          return "Forward" === LI ? Math.min(AI, 0) : Math.max(AI, 0)
        },
        hI = (II, LI) => {
          const eI = KI.current;
          if (KI.current = null, null === eI.direction) return;
          eI.speed.add(II, LI);
          const AI = eI.speed.get(),
            XI = BI(eI, eI.direction, II - eI.x);
          cI(eI.direction, null !== function(II, LI, eI, AI, XI) {
            if (Math.abs(LI) >= .3 ? Math.sign(LI) !== Math.sign(II) : Math.abs(II) < .5 * eI) return null;
            const aI = II < 0 ? "Forward" : "Back";
            return ("Forward" === aI ? AI : XI) ? aI : null
          }(XI, AI, GI * eI.width, HI, TI), AI, yI)
        },
        pI = {
          onPointerDown: II => {
            var LI;
            if (!II.isPrimary || 0 !== II.button || null !== SI.current && null !== II.target.closest("button")) return;
            const eI = new mA;
            eI.add(II.clientX, II.timeStamp);
            const AI = fI.current.Forward.offsetWidth,
              XI = SI.current;
            SI.current = null;
            let aI = 0;
            if (null !== XI) {
              const LI = fI.current[XI.direction],
                eI = sA(LI);
              XI.animation.cancel(), WA(LI, eI), aI = function(II, LI, eI, AI) {
                return (II < 0 ? eI : AI) ? II : Math.sign(II) * LI * (1 / (1 - Math.min(Math.abs(II) / LI, .99)) - 1) / .55
              }(function(II, LI, eI, AI) {
                return eI * (dA(LI) - dA("Forward" === II ? 0 : AI))
              }(XI.direction, eI, AI, uI), GI * AI, HI, TI), II.currentTarget.setPointerCapture(II.pointerId)
            }
            KI.current = {
              pointerId: II.pointerId,
              x: II.clientX,
              y: II.clientY,
              base: aI,
              width: AI,
              following: null !== XI,
              direction: null !== (LI = null === XI || void 0 === XI ? void 0 : XI.direction) && void 0 !== LI ? LI : null,
              speed: eI
            }
          },
          onPointerMove: II => {
            const LI = KI.current;
            if (null === LI || II.pointerId !== LI.pointerId) return;
            if (0 === II.buttons) return void hI(II.clientX, II.timeStamp);
            const eI = II.clientX - LI.x;
            !LI.following && function(II, LI) {
              return Math.abs(II) > 8 && Math.abs(II) > Math.abs(LI)
            }(eI, II.clientY - LI.y) && (LI.following = !0, LI.direction = eI < 0 ? "Forward" : "Back", II.currentTarget.setPointerCapture(II.pointerId)), null !== LI.direction && (LI.speed.add(II.clientX, II.timeStamp), WA(fI.current[LI.direction], function(II, LI, eI, AI) {
              const XI = eI * dA("Forward" === II ? 0 : AI) + LI;
              return Ce.d.clamp(CA(XI / eI), 0, AI)
            }(LI.direction, BI(LI, LI.direction, eI), LI.width, uI)))
          },
          onPointerUp: II => {
            var LI;
            II.pointerId === (null === (LI = KI.current) || void 0 === LI ? void 0 : LI.pointerId) && hI(II.clientX, II.timeStamp)
          },
          onPointerCancel: II => {
            const LI = KI.current;
            II.pointerId === (null === LI || void 0 === LI ? void 0 : LI.pointerId) && (KI.current = null, null !== LI.direction && cI(LI.direction, !1, 0, yI))
          }
        };
      return {
        first: yI,
        step: GI,
        canGoBack: TI,
        canGoForward: HI,
        turnPage: JI,
        leaves: fI,
        pagesHandlers: pI
      }
    }

    function lA(II, LI) {
      return II > LI && II >= 600
    }

    function nA(II) {
      let {
        journal: LI,
        hud: eI,
        guide: AI
      } = II;
      const {
        t: XI
      } = (0, uI.C)(), SI = (0, fI.m)(OI, LI.getPages()), GI = (0, fI.m)(yL, eI.getGuide()), yI = SI.find((II => II.active)), HI = (vI = GI, cI = void 0 === yI ? null : yI.id, "active" === vI[0] && null === cI);
      var vI, cI;
      const JI = (0, uA.m)(lA),
        {
          first: BI,
          step: hI,
          canGoBack: dI,
          canGoForward: CI,
          turnPage: wI,
          leaves: mI,
          pagesHandlers: UI
        } = FA(SI.length, JI, (() => function(II) {
          const LI = II.findIndex((II => II.active));
          return -1 !== LI ? LI : Math.max(0, II.findIndex((II => "open" === II.state)))
        }(SI)));
      (0, aI.useEffect)((() => {
        LI.onOpened()
      }), [LI]), (0, pI.c)((II => !HI && ("ArrowLeft" === II.code || "ArrowRight" === II.code) && !(0, zI.isTypingInInput)()), (II => {
        II.stopPropagation(), wI("ArrowLeft" === II.code ? "Back" : "Forward")
      }));
      const sI = void 0 !== yI,
        WI = (II, eI, AI) => (0, NI.jsx)(pA, {
          className: II,
          page: eI >= 0 && eI < SI.length ? SI[eI] : void 0,
          hidden: AI,
          building: sI,
          journal: LI
        });
      return (0, NI.jsx)(GA.b, {
        close: KI.o,
        togglePointerLock: !1,
        className: "PlotsJournalOverlay",
        closeClassnameList: ["PlotsJournal", "PlotsJournalArrow"],
        children: (0, NI.jsxs)("section", {
          className: TI()("PlotsJournal", {
            Spread: JI
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": XI("plotsGame:journalTitle"),
          children: [(0, NI.jsx)(fA.i, {
            className: "PlotsJournalClose",
            onClick: KI.o
          }), "active" === GI[0] && (0, NI.jsx)(hL, {
            className: "PlotsJournalGuideSkip",
            onSkip: AI.skip
          }), HI && (0, NI.jsx)(vA, {
            onBuild: LI.build
          }), !HI && (0, NI.jsx)(cA, {
            direction: "Back",
            disabled: !dI,
            onTurn: wI
          }), (0, NI.jsx)("div", {
            hidden: HI,
            className: "PlotsJournalBookPages",
            ...UI,
            children: (0, NI.jsxs)("div", {
              className: "PlotsJournalSheet",
              children: [JI && WI("Left", BI - 2, !0), WI("Right", BI + 2 * hI - 1, !0), (0, NI.jsxs)("div", {
                ref: II => {
                  mI.current.Back = II
                },
                className: "PlotsJournalLeaf Back",
                children: [WI("Recto", BI - 1, !0), JI && WI("Verso", BI, !1)]
              }), (0, NI.jsxs)("div", {
                ref: II => {
                  mI.current.Forward = II
                },
                className: "PlotsJournalLeaf Forward",
                children: [WI("Recto", BI + hI - 1, !1), JI && WI("Verso", BI + hI, !0)]
              })]
            })
          }), !HI && (0, NI.jsx)(cA, {
            direction: "Forward",
            disabled: !CI,
            onTurn: wI
          })]
        })
      })
    }

    function DA(II, LI, eI, AI, XI) {
      const aI = Math.hypot(...LI.dir);
      if (!Number.isFinite(aI) || 0 === aI) return -1;
      const {
        from: KI,
        reach: SI,
        solid: fI
      } = LI, GI = [LI.dir[0] / aI, LI.dir[1] / aI, LI.dir[2] / aI], uI = null === fI ? SI : Math.min(SI, function(II, LI, eI) {
        const AI = OA(II, LI, eI);
        if (AI !== 1 / 0) return AI;
        return (eI[0] + .5 - II[0]) * LI[0] + (eI[1] + .5 - II[1]) * LI[1] + (eI[2] + .5 - II[2]) * LI[2]
      }(KI, GI, fI) + .75);
      let yI = -1,
        TI = 1 / 0,
        HI = 1 / 0;
      for (let vI = 0; vI < II.length; vI += 4) {
        const LI = [II[vI], II[vI + 1], II[vI + 2]],
          aI = XI(vI) ? SI : uI;
        let fI = -1,
          cI = OA(KI, GI, LI);
        if (cI > aI) {
          const II = [LI[0] + .5 - KI[0], LI[1] + .5 - KI[1], LI[2] + .5 - KI[2]];
          if (cI = II[0] * GI[0] + II[1] * GI[1] + II[2] * GI[2], cI <= 0 || cI > aI) continue;
          if (fI = Math.hypot(II[0] - cI * GI[0], II[1] - cI * GI[1], II[2] - cI * GI[2]), fI > .7 || !AI(vI)) continue
        }(fI < TI || fI === TI && cI < HI) && eI(vI) && (yI = vI, TI = fI, HI = cI)
      }
      return yI
    }

    function OA(II, LI, eI) {
      let AI = 0,
        XI = 1 / 0;
      for (let aI = 0; aI < 3; aI++) {
        const KI = eI[aI] - II[aI];
        if (0 === LI[aI]) {
          if (KI > 0 || KI + 1 < 0) return 1 / 0;
          continue
        }
        const SI = KI / LI[aI],
          fI = (KI + 1) / LI[aI];
        AI = Math.max(AI, Math.min(SI, fI)), XI = Math.min(XI, Math.max(SI, fI))
      }
      return AI <= XI ? AI : 1 / 0
    }
    var MA = eI(42591),
      NA = eI(65367),
      ZA = eI(65373);
    const jA = [1, 1, 1];
    class QA {
      constructor(II) {
        this.api = II, this.meshes = null, this.shown = null
      }
      show(II) {
        if (!(0, MA.g)(II, this.shown))
          if (this.shown = null === II ? null : [II[0], II[1], II[2]], null !== this.meshes)
            for (const LI of this.meshes) this.api.setGameMesh(LI, null === II ? {
              visible: !1
            } : {
              anchor: II,
              visible: !0
            });
          else if (null !== II) {
          const LI = [NA.f, NA.f, NA.f, 0, 0, 0];
          this.meshes = [this.build([LI], NA.g, II), this.build((0, NA.c)(), NA.l, II)]
        }
      }
      dispose() {
        for (const LI of null !== (II = this.meshes) && void 0 !== II ? II : []) {
          var II;
          this.api.disposeGameMesh(LI)
        }
        this.meshes = null, this.shown = null
      }
      build(II, LI, eI) {
        return (0, ZA.p)(this.api, II, {
          rgb: jA,
          alpha: LI,
          onTop: !0
        }, eI)
      }
    }

    function iA(II, LI) {
      const eI = je.i.bH / 2;
      return II[0] < LI[0] + eI && II[0] + 1 > LI[0] - eI && II[1] < LI[1] + je.i.kH && II[1] + 1 > LI[1] && II[2] < LI[2] + eI && II[2] + 1 > LI[2] - eI
    }

    function VA(II, LI) {
      return II.getClientOption(LI, "blockReach") + 1
    }
    class EA {
      constructor(II, LI, eI) {
        this.api = II, this.localPlayerId = LI, this.foreseen = eI, this.cells = [], this.playerCells = [], this.next = null
      }
      get() {
        return this.next
      }
      setCells(II) {
        this.cells = II
      }
      playerMoved() {
        return xA(this.api.getPositionView(this.localPlayerId)).some(((II, LI) => II !== this.playerCells[LI]))
      }
      Xv(II) {
        const LI = this.api.getPositionView(this.localPlayerId);
        return this.playerCells.splice(0, 1 / 0, ...xA(LI)), this.next = this.pickFrom(null === II ? [LI[0], LI[1] + 1, LI[2]] : (0, MA.e)(II), (() => !1)), this.next
      }
      pickFrom(II, LI) {
        const eI = this.api.getPositionView(this.localPlayerId),
          AI = [eI[0], eI[1] + je.i.kH * je.i.playerEyeToHeightRatio, eI[2]],
          XI = VA(this.api, this.localPlayerId),
          {
            cells: aI
          } = this,
          KI = II => [aI[II], aI[II + 1], aI[II + 2]],
          SI = function(II, LI, eI, AI, XI, aI) {
            let KI = -1,
              SI = -1,
              fI = 1 / 0;
            for (let GI = 0; GI < II.length; GI += LI) {
              const LI = (aI(GI) ? 2 : 0) + (AI(GI) ? 1 : 0);
              if (LI < SI || XI(GI)) continue;
              const uI = (II[GI] + .5 - eI[0]) ** 2 + (II[GI + 1] + .5 - eI[1]) ** 2 + (II[GI + 2] + .5 - eI[2]) ** 2;
              (LI > SI || uI < fI) && (KI = GI, SI = LI, fI = uI)
            }
            return KI
          }(aI, 4, II, (II => 1 === aI[II + 3]), (II => {
            const AI = KI(II);
            return iA(AI, eI) || this.foreseen.has(AI.join()) || LI(AI)
          }), (II => function(II, LI, eI) {
            return (LI[0] + .5 - II[0]) ** 2 + (LI[1] + .5 - II[1]) ** 2 + (LI[2] + .5 - II[2]) ** 2 <= eI ** 2
          }(AI, KI(II), XI)));
        return -1 === SI ? null : KI(SI)
      }
    }

    function xA(II) {
      let [LI, eI, AI] = II;
      const XI = je.i.bH / 2;
      return [Math.floor(LI), Math.floor(eI), Math.floor(AI), Math.floor(LI - XI), Math.floor(LI + XI), Math.floor(eI + je.i.kH), Math.floor(AI - XI), Math.floor(AI + XI)]
    }
    class YA {
      constructor(II, LI, eI) {
        this.api = II, this.localPlayerId = LI, this.pickNext = eI, this.turning = null, this.pending = null, this.lastFillMs = -1 / 0, this.tap = null, this.heading = [0, 1]
      }
      look(II) {
        const [LI, , eI] = II.cameraDirection, AI = Math.hypot(LI, eI);
        AI > .001 && (this.heading = [LI / AI, eI / AI])
      }
      tapped(II, LI, eI) {
        const AI = VA(this.api, this.localPlayerId),
          {
            origin: XI,
            direction: aI
          } = this.api.getActionRay(),
          KI = [...XI],
          SI = [
            [KI, [KI[0] + aI[0] * AI, KI[1] + aI[1] * AI, KI[2] + aI[2] * AI]]
          ];
        null !== II && SI.push([KI, (0, MA.e)(II)]), this.tap = {
          lines: SI,
          next: LI,
          ms: eI
        }
      }
      filled(II, LI) {
        this.tap = null, this.turnFrom(II, LI), this.retry(LI)
      }
      arrived(II, LI) {
        const {
          tap: eI
        } = this;
        if (null === eI || LI - eI.ms > 1500) return null;
        const AI = (0, MA.e)(II);
        return (0, MA.g)(eI.next, II) || eI.lines.some((II => {
          let [LI, eI] = II;
          return function(II, LI, eI) {
            const AI = [eI[0] - LI[0], eI[1] - LI[1], eI[2] - LI[2]],
              XI = [II[0] - LI[0], II[1] - LI[1], II[2] - LI[2]],
              aI = AI[0] ** 2 + AI[1] ** 2 + AI[2] ** 2,
              KI = 0 === aI ? 0 : Math.min(1, Math.max(0, (XI[0] * AI[0] + XI[1] * AI[1] + XI[2] * AI[2]) / aI));
            return Math.hypot(XI[0] - AI[0] * KI, XI[1] - AI[1] * KI, XI[2] - AI[2] * KI)
          }(AI, LI, eI) <= .9
        })) ? (this.tap = null, this.turnFrom(II, LI), eI.ms) : null
      }
      turnFrom(II, LI) {
        this.pending = {
          from: II,
          ms: LI,
          turnMs: Math.max(50, Math.min(250, LI - this.lastFillMs))
        }, this.lastFillMs = LI
      }
      retry(II) {
        const {
          pending: LI
        } = this;
        if (null === LI) return;
        if (II - LI.ms > 1500) return void(this.pending = null);
        const eI = this.pickNext((0, MA.e)(LI.from), (II => (0, MA.g)(II, LI.from)));
        if (null === eI) return;
        this.pending = null;
        const {
          turning: AI
        } = this;
        if (null !== AI && II < AI.endMs && (0, MA.g)(AI.to, eI)) return;
        const XI = this.api.getActionRay().origin,
          aI = [eI[0] + .5 - XI[0], eI[1] + .5 - XI[1], eI[2] + .5 - XI[2]],
          KI = Math.hypot(aI[0], aI[2]);
        if (KI < .3) {
          const II = Math.max(KI, .001);
          aI[0] = this.heading[0] * II, aI[2] = this.heading[1] * II
        }
        this.api.turnCamera(aI, LI.turnMs), this.turning = {
          to: eI,
          endMs: II + LI.turnMs
        }
      }
    }
    class rA {
      constructor(II, LI, eI, AI) {
        this.api = II, this.localPlayerId = LI, this.juice = eI, this.tracker = AI, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this.lastFilled = null, this.lastSeenFilled = null, this.aimed = null, this.altMs = null, this.pressFilled = !1, this.foreseen = new Map, this.turn = void 0, this.nextCell = void 0, this.chunkWatch = void 0, this.meshes = void 0, this.outline = void 0, this.chunkWatch = new Qe(II), this.meshes = new ie.k(II), this.outline = new QA(II), this.nextCell = new EA(II, LI, this.foreseen), this.turn = new YA(II, LI, ((II, LI) => this.nextCell.pickFrom(II, LI)))
      }
      Ry(II) {
        const LI = "active" === II[0] ? `${II[1]}|${II[3]}|${II[4]}|${II[5]}|${II[6]}` : "";
        if ("active" !== II[0]) "built" === II[0] && "" !== this.blueprint && this.finishLayer(1 / 0), this.ghostCells = [], this.palette = [], this.occupiedCells = [];
        else {
          const [, , , , , , , eI, AI, XI, aI] = II;
          LI !== this.blueprint ? (this.layerCells.clear(), this.topLayerY = eI) : eI === this.layerY ? this.burstUnlisted(AI) : eI > this.layerY && this.finishLayer(eI), this.layerY = eI, this.layerCells.has(eI) || this.layerCells.set(eI, AI.filter(RA)), this.ghostCells = AI, this.palette = XI, this.occupiedCells = aI
        }
        LI !== this.blueprint && (this.tracker.show("active" === II[0] && II[2] ? {
          id: II[1],
          y: II[4]
        } : null), this.blueprint = LI, this.open.clear(), this.foreseen.clear(), this.lastFilled = null, this.lastSeenFilled = null), this.blockIds = this.palette.map((II => this.api.blockNameToBlockId(II))), this.chunkWatch.watch([...this.ghostCells.filter(RA), ...this.occupiedCells]), this.refresh()
      }
      finishLayer(II) {
        this.burstUnlisted([]), II > this.topLayerY && (this.juice.layerDone(this.layerCells.get(this.topLayerY)), this.topLayerY = II)
      }
      gy() {
        if (this.chunkWatch.changed()) return void this.refresh();
        const II = performance.now();
        let LI = !1;
        for (const [AI, XI] of this.foreseen) {
          var eI;
          if (II - XI > 1e3) this.foreseen.delete(AI), LI = !0, (null === (eI = this.lastFilled) || void 0 === eI ? void 0 : eI.join()) === AI && (this.lastFilled = this.lastSeenFilled)
        }(LI || this.nextCell.playerMoved()) && this.showNext()
      }
      dispose() {
        this.meshes.dispose(), this.outline.dispose()
      }
      burstUnlisted(II) {
        const LI = new Set;
        for (let XI = 0; XI < II.length; XI += 4) LI.add(`${II[XI]},${II[XI+1]},${II[XI+2]}`);
        const eI = [],
          {
            ghostCells: AI
          } = this;
        for (let XI = 0; XI < AI.length; XI += 4) {
          const II = `${AI[XI]},${AI[XI+1]},${AI[XI+2]}`;
          !LI.has(II) && this.open.delete(II) && eI.push(this.filledCell(XI))
        }
        this.burst(eI)
      }
      refresh() {
        const {
          ghostCells: II,
          palette: LI,
          occupiedCells: eI
        } = this, AI = new ie.i, XI = new Set, aI = [], KI = [];
        let SI = 0;
        for (let fI = 0; fI < II.length; fI += 4) {
          const [eI, GI, uI, yI] = [II[fI], II[fI + 1], II[fI + 2], II[fI + 3]], TI = this.api.getBlockId(eI, GI, uI), HI = `${eI},${GI},${uI}`, vI = De(this.blockIds[yI], TI);
          !vI && Oe(TI) ? AI.add(eI, GI, uI, Ne(LI[yI]), ie.e, (0, Ze.f)(LI[yI])) : vI ? this.open.has(HI) && aI.push(this.filledCell(fI)) : AI.add(eI, GI, uI, ie.d, ie.c), vI || SI++, !vI && this.api.isBlockInLoadedChunk(eI, GI, uI) && (XI.add(HI), KI.push(eI, GI, uI, Oe(TI) ? 0 : 1))
        }
        this.open = XI, this.nextCell.setCells(KI), this.tracker.update(this.layerY, this.topLayerY, SI);
        for (let fI = 0; fI < eI.length; fI += 3) {
          const [II, LI, XI] = [eI[fI], eI[fI + 1], eI[fI + 2]];
          Oe(this.api.getBlockId(II, LI, XI)) || AI.add(II, LI, XI, ie.d, ie.c)
        }
        this.meshes.show(AI.toArray()), this.burst(aI), this.showNext(), this.turn.retry(performance.now())
      }
      burst(II) {
        const LI = performance.now(),
          eI = [];
        for (const [XI, aI, KI] of II) {
          const II = [XI, aI, KI];
          this.lastSeenFilled = II, this.foreseen.delete(II.join()) || eI.push(II)
        }
        const AI = this.isHolding(LI);
        for (const XI of eI) {
          if (this.lastFilled = XI, AI && this.pressFilled) {
            this.turn.filled(XI, LI);
            continue
          }
          const II = this.turn.arrived(XI, LI);
          if (null !== II) {
            this.pressFilled = AI;
            for (const [LI, eI] of this.foreseen) eI <= II && this.foreseen.delete(LI)
          }
        }
        this.juice.filled(II)
      }
      showNext() {
        var II;
        this.outline.show(null !== (II = this.aimed) && void 0 !== II ? II : this.nextCell.Xv(this.lastFilled))
      }
      afterRender(II) {
        var LI;
        this.turn.look(II);
        const eI = this.api.getTargetedBlock();
        this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === eI ? null : eI.position), this.outline.show(null !== (LI = this.aimed) && void 0 !== LI ? LI : this.nextCell.get())
      }
      isHolding(II) {
        return null !== this.altMs && II - this.altMs <= 500
      }
      attemptAltAction(II) {
        const LI = performance.now();
        if (this.isHolding(LI) || (this.pressFilled = !1), this.altMs = LI, this.pressFilled) return "preventPlacement";
        const eI = this.findAimed(II);
        if (null !== eI) return this.foreseen.set(eI.join(), LI), this.lastFilled = eI, this.aimed = null, this.showNext(), this.turn.filled(eI, LI), this.pressFilled = !0, "preventPlacement";
        {
          const eI = this.nextCell.get();
          null !== eI && this.turn.tapped(II, eI, LI)
        }
      }
      holdPressOnEntity() {
        const II = performance.now();
        this.pressFilled && this.isHolding(II) && (this.altMs = II)
      }
      findAimed(II) {
        return function(II, LI, eI, AI, XI, aI, KI) {
          const SI = II.tV(LI),
            fI = null === SI || null === II.blockNameToBlockId(SI.name, !0) ? null : SI.name,
            GI = II.getPositionView(LI),
            {
              origin: uI,
              direction: yI
            } = II.getActionRay(),
            TI = DA(AI, {
              from: uI,
              dir: yI,
              reach: VA(II, LI),
              solid: eI
            }, (LI => {
              const eI = [AI[LI], AI[LI + 1], AI[LI + 2]];
              return !De(XI[AI[LI + 3]], II.getBlockId(...eI)) && !KI.has(eI.join()) && II.isBlockInLoadedChunk(...eI) && !iA(eI, GI)
            }), (II => null === fI || fI === Me(XI[AI[II + 3]])), (II => null !== aI && AI[II] === aI[0] && AI[II + 1] === aI[1] && AI[II + 2] === aI[2]));
          return -1 === TI ? null : [AI[TI], AI[TI + 1], AI[TI + 2]]
        }(this.api, this.localPlayerId, II, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
      }
      endPress() {
        this.altMs = null, this.pressFilled = !1
      }
      filledCell(II) {
        const {
          ghostCells: LI
        } = this, [eI, AI, XI] = Ne(this.palette[LI[II + 3]]);
        return [LI[II], LI[II + 1], LI[II + 2], eI, AI, XI]
      }
    }

    function RA(II, LI) {
      return LI % 4 !== 3
    }
    class qA {
      constructor(II) {
        this.api = II, this.sent = !1
      }
      gy() {
        this.sent || SI.e.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendMessageToServer("plotsEntered", null))
      }
    }
    var tA = eI(3831),
      gA = eI(65343);

    function PA(II, LI, eI) {
      const AI = [255 * II, 255 * LI, 255 * eI],
        [XI, aI, KI] = AI.map((II => II + .4 * (255 - II)));
      return {
        texture: "square_particle",
        capacity: 48,
        minLifeTime: .3 / gA.d,
        maxLifeTime: .55 / gA.d,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        gravity: [0, -14 * gA.d * gA.d, 0],
        colorGradients: [{
          timeFraction: 0,
          minColor: [...AI, 1],
          maxColor: [XI, aI, KI, 1]
        }, {
          timeFraction: 1,
          minColor: [...AI, 0],
          maxColor: [XI, aI, KI, 0]
        }],
        blendMode: tA.d.Standard
      }
    }
    const bA = {
      texture: "glint",
      mipmaps: !1,
      capacity: 96,
      minLifeTime: .5 / gA.d,
      maxLifeTime: .9 / gA.d,
      minSize: .15,
      maxSize: .3,
      minEmitPower: 1,
      maxEmitPower: 1,
      emitRate: 0,
      gravity: [0, 2 * gA.d * gA.d, 0],
      colorGradients: [{
        timeFraction: 0,
        minColor: [255, 224, 97, 1],
        maxColor: [255, 166, 38, 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }],
      blendMode: tA.d.OneOne
    };
    class kA {
      constructor(II, LI) {
        this.api = II, this.localPlayerId = LI, this.chips = new Map, this.sparkles = null, this.points = new Float32Array(384)
      }
      filled(II) {
        if (this.api.particlesEnabled())
          for (const [LI, eI, AI, XI, aI, KI] of II.slice(0, 3)) {
            const II = `${XI},${aI},${KI}`;
            let SI = this.chips.get(II);
            void 0 === SI && (SI = this.api.createParticles(PA(XI, aI, KI), {
              pos: [LI + .5, eI + .5, AI + .5]
            }), this.chips.set(II, SI));
            for (let LI = 0; LI < 8; LI++) this.setPoint(LI, .9 * (Math.random() - .5), .9 * (Math.random() - .5), .9 * (Math.random() - .5), 1.5 + 1.5 * Math.random());
            SI.emitPoints([LI + .5, eI + .5, AI + .5], this.points, 8)
          }
      }
      layerDone(II) {
        this.api.playSound(this.localPlayerId, "magicAccent2", .7, 1.1);
        const LI = II.length / 3;
        if (0 === LI || !this.api.particlesEnabled()) return;
        const eI = Math.min(LI, 48),
          [AI, XI, aI] = [II[0] + .5, II[1] + 1, II[2] + .5];
        let KI = 0;
        for (let SI = 0; SI < eI; SI++) {
          const fI = 3 * Math.floor(SI * LI / eI);
          for (let LI = 0; LI < 2; LI++) this.setPoint(KI++, II[fI] + Math.random() - AI, II[fI + 1] + 1 - XI, II[fI + 2] + Math.random() - aI, .6 + .8 * Math.random())
        }
        this.sparkles ??= this.api.createParticles(bA, {
          pos: [AI, XI, aI]
        }), this.sparkles.emitPoints([AI, XI, aI], this.points, KI)
      }
      dispose() {
        var II;
        for (const LI of this.chips.values()) LI.stop();
        this.chips.clear(), null === (II = this.sparkles) || void 0 === II || II.stop(), this.sparkles = null
      }
      setPoint(II, LI, eI, AI, XI) {
        const aI = 4 * II;
        this.points[aI] = LI, this.points[aI + 1] = eI, this.points[aI + 2] = AI, this.points[aI + 3] = XI
      }
    }
    const oA = "SpecialAction1",
      IX = "KeyY",
      LX = "KeyX";

    function eX(II) {
      let {
        placement: LI
      } = II;
      const eI = (0, fI.m)(re, LI.getView()),
        {
          t: AI
        } = (0, uI.C)(),
        {
          isTouchScreen: XI
        } = (0, SI.n)(["isTouchScreen"]),
        KI = (0, aI.useContext)(CI),
        yI = null !== eI,
        vI = yI && !eI.blocked && !eI.waiting;
      if ((0, pI.c)((II => yI && !II.repeat && !(0, zI.isTypingInInput)() && !(0, HI.x)() && !XI), (II => {
          const eI = function(II, LI, eI) {
            if (II === LX) return LI.stop;
            if (II === IX) return eI ? LI.build : XX;
            return GI.y[oA].includes(II) ? LI.rotate : null
          }(II.code, LI, vI);
          null !== eI && (II.stopPropagation(), eI())
        })), !yI) return null;
      let JI = XI ? "plotsGame:placementHintTouch" : "plotsGame:placementHint";
      return eI.blocked ? JI = "plotsGame:placementOffPlot" : eI.toClear > 0 ? JI = "plotsGame:placementClear" : "placeSpot" !== KI.hint && "placeBuild" !== KI.hint || (JI = null), (0, NI.jsx)(cI.h, {
        placement: "bottom",
        children: (0, NI.jsxs)("div", {
          ref: KI.placementCardRef,
          className: "PlotsPlacementCard",
          children: [(0, NI.jsx)("div", {
            className: "PlotsPlacementCardTitle SmallTextBold",
            children: AI(WI(eI.id).displayName.translationKey)
          }), null !== JI && (0, NI.jsx)("div", {
            className: TI()("PlotsPlacementCardHint SmallTextLight", {
              Nudge: eI.refusals > 0
            }),
            children: AI(JI)
          }, eI.refusals), (0, NI.jsxs)("div", {
            className: "PlotsPlacementCardButtons",
            children: [(0, NI.jsxs)(fA.f, {
              onClick: LI.rotate,
              children: [(0, NI.jsx)(AX, {
                noaAction: oA
              }), AI("plotsGame:placementRotate")]
            }), (0, NI.jsxs)(fA.N, {
              onClick: LI.stop,
              children: [(0, NI.jsx)(AX, {
                keyCode: LX
              }), AI("general:cancel")]
            }), (0, NI.jsx)("span", {
              ref: KI.buildRef,
              className: TI()("PlotsPlacementBuild", {
                Pulse: "placeBuild" === KI.hint && vI && XI
              }),
              children: (0, NI.jsxs)(fA.k, {
                disabled: !vI,
                onClick: LI.build,
                children: [(0, NI.jsx)(AX, {
                  keyCode: IX
                }), AI("plotsGame:placementBuild")]
              })
            })]
          })]
        })
      })
    }

    function AX(II) {
      return (0, NI.jsx)(hI.d, {
        className: "PlotsPlacementKey",
        ...II
      })
    }

    function XX() {}
    var aX = eI(4081),
      KX = eI(12858),
      SX = eI(2593),
      fX = eI(1509);
    const GX = {
      own: "crown",
      shared: "user-group",
      other: "house"
    };

    function uX(II) {
      let {
        hud: LI
      } = II;
      const eI = (0, fI.m)(uL, LI.getPlot()),
        [AI, XI] = (0, aI.useState)(null),
        KI = (0, KX.C)(AI);
      if ("none" === eI[0]) return null;
      const [, SI, GI, uI, yI, HI] = eI;
      return (0, NI.jsx)("div", {
        className: TI()("PlotsPlotBannerContainer", {
          Below: KI
        }),
        children: (0, NI.jsx)(yX, {
          plotX: SI,
          plotZ: GI,
          ownerName: uI,
          ownerId: yI,
          relation: HI,
          plaqueRef: XI
        }, `${SI},${GI}`)
      })
    }

    function yX(II) {
      var LI, eI;
      let {
        plotX: AI,
        plotZ: XI,
        ownerName: aI,
        ownerId: KI,
        relation: SI,
        plaqueRef: fI
      } = II;
      const {
        t: GI
      } = (0, uI.C)(), yI = (0, SX.m)("hiddenPlayerNames"), HI = (0, SX.m)("players"), vI = null === KI ? null : null !== (LI = null === (eI = HI.byId[KI]) || void 0 === eI ? void 0 : eI.cosmetics) && void 0 !== LI ? LI : null, cI = GI("plotsGame:plotBannerCoords", {
        x: AI,
        z: XI
      }), BI = "own" === SI || null !== aI;
      return (0, NI.jsxs)("div", {
        ref: fI,
        className: TI()("PlotsPlotBanner", {
          Own: "own" === SI,
          Shared: "shared" === SI
        }),
        role: "status",
        children: [(0, NI.jsxs)("span", {
          className: TI()("PlotsPlotBannerSeal", {
            Face: null !== vI
          }),
          children: [null !== vI && (0, NI.jsx)(aX.c, {
            cosmetics: vI
          }), null === vI && (0, NI.jsx)(JI.d, {
            name: GX[SI]
          })]
        }), (0, NI.jsxs)("div", {
          className: "PlotsPlotBannerText",
          children: [(0, NI.jsxs)("div", {
            className: "PlotsPlotBannerTitle SmallTextBold",
            children: ["own" === SI && GI("plotsGame:plotBannerYours"), "own" !== SI && null !== aI && GI("plotsGame:plotBannerOwner", {
              name: (0, fX.e)(aI, yI)
            }), !BI && cI]
          }), BI && (0, NI.jsxs)("div", {
            className: "PlotsPlotBannerCoords SmallTextLight",
            children: [cI, "shared" === SI && (0, NI.jsx)("span", {
              className: "PlotsPlotBannerBadge",
              children: GI("plotsGame:plotBannerShared")
            })]
          })]
        })]
      })
    }
    const TX = function(II, LI, eI, AI) {
      let {
        localPlayerId: XI
      } = AI;
      const SI = new HL;
      let fI = null,
        GI = null,
        uI = null,
        yI = null,
        TI = null,
        HI = null;
      const vI = [];
      return {
        onCreate: II => {
          fI = new kA(II, XI);
          const LI = new GL;
          GI = new rA(II, XI, fI, LI), uI = new qe(II, XI), yI = new MI(II, uI), TI = new SA(II, XI, GI.nextCell), HI = new qA(II), vI.push((0, KI.I)((0, aI.createElement)(XA, {
            hud: SI,
            guide: TI,
            tracker: LI,
            placement: uI
          }, (0, aI.createElement)(uX, {
            hud: SI
          }), (0, aI.createElement)(jI, {
            journal: yI
          }), (0, aI.createElement)(oe, {
            placement: uI
          }), (0, aI.createElement)(eX, {
            placement: uI
          })), {
            content: (0, aI.createElement)(nA, {
              journal: yI,
              hud: SI,
              guide: TI
            })
          }))
        },
        gy: () => {
          HI.gy(), GI.gy(), uI.gy(), yI.gy()
        },
        onPlayerAttemptAltAction: (II, LI, eI, AI, XI, aI) => {
          if (null !== aI) return void GI.holdPressOnEntity();
          const KI = void 0 === LI ? null : [LI, eI, AI];
          return GI.attemptAltAction(KI)
        },
        onPlayerClickUp: () => {
          GI.endPress()
        },
        onAfterRender: (II, LI) => {
          uI.afterRender(LI), GI.afterRender(LI), TI.afterRender(LI)
        },
        onClose: () => {
          for (const II of vI) II();
          fI.dispose(), GI.dispose(), uI.dispose(), fI = null, GI = null, uI = null, yI = null, TI = null, HI = null
        },
        onReceivedMessageFromServer: (II, LI) => {
          if ("plotsPlot" === II) SI.receivePlot(LI);
          else if ("plotsBlueprint" === II) {
            const II = LI;
            GI.Ry(II), uI.Ry(II)
          } else "plotsJournal" === II ? yI.Ry(LI) : "plotsJournalOpen" === II ? yI.openFromServer(LI) : "plotsPreviewEnd" === II ? uI.endFromServer() : "plotsGuide" === II ? SI.receiveGuide(LI) : "plotsGuideDone" === II && SI.receiveGuideDone()
        }
      }
    }
  },
  65343: (II, LI, eI) => {
    eI.d(LI, {
      d: () => AI,
      e: () => SI,
      h: () => XI
    });
    const AI = 1 / .6;

    function XI(II, LI, eI) {
      return {
        at: II,
        colours: [LI, eI],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const aI = {
      kind: "smokePuff"
    };

    function KI(II) {
      const [
        [LI, eI, AI],
        [XI, aI, KI]
      ] = II.colours, [SI, fI] = "number" === typeof II.alpha ? [II.alpha, II.alpha] : II.alpha, GI = {
        minColor: [LI, eI, AI, SI],
        maxColor: [XI, aI, KI, fI]
      }, uI = [{
        timeFraction: 0,
        ...GI
      }];
      return II.hold && uI.push({
        timeFraction: II.hold,
        ...GI
      }), uI.push({
        timeFraction: 1,
        minColor: [LI, eI, AI, 0],
        maxColor: [XI, aI, KI, 0]
      }), uI
    }
    class SI {
      constructor(II, LI, eI) {
        this.style = II, this.capacity = LI, this.half = eI, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(II, LI, eI) {
        var AI;
        let XI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (eI === this.lastFrame) return !1;
        if (this.lastFrame = eI, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const aI = null !== (AI = this.particles) && void 0 !== AI ? AI : this.make(II, LI, eI);
        return aI && (aI.moveTo(LI, this.half), aI.emit(XI)), !0
      }
      make(II, LI, eI) {
        if (eI - this.failedFrame < this.retryFrames && eI >= this.failedFrame) return null;
        const XI = II.createParticles(function(II, LI) {
          var eI, XI;
          return {
            texture: null !== (eI = II.texture) && void 0 !== eI ? eI : II.soft ? aI : "square_particle",
            capacity: LI,
            minLifeTime: II.life[0] / AI,
            maxLifeTime: II.life[1] / AI,
            minEmitPower: II.power[0] * AI,
            maxEmitPower: II.power[1] * AI,
            minSize: II.size[0],
            maxSize: II.size[1],
            emitRate: 0,
            gravity: [0, II.lift * AI * AI, 0],
            dir1: [-II.spread, 1, -II.spread],
            dir2: [II.spread, 1, II.spread],
            colorGradients: II.ramp ? (XI = II.ramp, XI.map((II => {
              let {
                at: LI,
                colours: [
                  [eI, AI, XI],
                  [aI, KI, SI]
                ],
                alpha: fI
              } = II;
              return {
                timeFraction: LI,
                minColor: [eI, AI, XI, fI],
                maxColor: [aI, KI, SI, fI]
              }
            }))) : KI(II),
            blendMode: II.blendMode,
            shrinkFrom: II.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: LI,
          half: this.half
        });
        return XI.isLive() ? (this.retryFrames = 0, this.particles = XI, XI) : (XI.dispose(), this.failedFrame = eI, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var II;
        null === (II = this.particles) || void 0 === II || II.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  42838: (II, LI, eI) => {
    eI.d(LI, {
      c: () => KI,
      d: () => SI,
      g: () => fI
    });
    const AI = new Map,
      XI = [];

    function aI() {
      for (const II of XI) II()
    }

    function KI(II) {
      var LI;
      return AI.set(II, (null !== (LI = AI.get(II)) && void 0 !== LI ? LI : 0) + 1), aI(), () => {
        const LI = AI.get(II) - 1;
        0 === LI ? AI.delete(II) : AI.set(II, LI), aI()
      }
    }

    function SI() {
      return [...AI.keys()]
    }

    function fI(II) {
      XI.push(II)
    }
  },
  38961: (II, LI, eI) => {
    eI.d(LI, {
      A: () => ZI,
      B: () => jI,
      E: () => MI,
      F: () => QI,
      b: () => fI,
      f: () => FI,
      h: () => SI,
      l: () => OI,
      m: () => sI,
      o: () => CI,
      p: () => DI,
      r: () => nI,
      t: () => UI,
      w: () => NI
    });
    var AI = eI(42);
    const XI = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      aI = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      KI = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      SI = aI.filter((II => "docsButton" !== II)),
      fI = KI.filter((II => "aiHelperButton" !== II)),
      GI = "codeEditorTutorials",
      uI = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      yI = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let TI = null,
      HI = null;
    const vI = new Set,
      cI = new Set;
    let JI = null;
    const BI = new Set,
      hI = new Set;

    function pI() {
      hI.forEach((II => {
        II()
      }))
    }

    function zI() {
      if (!TI) {
        const II = AI.g.getItem(GI);
        TI = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof II && null !== II ? II : {}
        }
      }
      return TI
    }

    function dI(II) {
      const LI = zI();
      LI[II] || (TI = {
        ...LI,
        [II]: !0
      }, AI.g.setItem(GI, TI))
    }

    function CI(II) {
      return "docsOverview" === II ? aI : "aiHelperOverview" === II ? KI : HI ? XI[HI] : []
    }

    function wI(II) {
      return ("worldCodeButton" !== II || !zI().worldCodeIntroShown) && !BI.has(II)
    }

    function mI(II) {
      var LI;
      return (null === (LI = JI) || void 0 === LI ? void 0 : LI.name) === II ? JI.stepsDone : vI
    }

    function UI(II, LI) {
      if (! function(II) {
          return JI ? JI.name === II : "welcome" === II
        }(II) || !wI(LI) || mI(II).has(LI)) return !1;
      if (JI) return !0;
      const eI = uI[LI];
      return eI ? !zI()[eI] || cI.has(LI) : !zI()[yI[II]]
    }

    function sI(II) {
      var LI;
      return null !== (LI = CI(II).find((LI => UI(II, LI)))) && void 0 !== LI ? LI : null
    }

    function WI(II) {
      var LI;
      dI(yI[II]), (null === (LI = JI) || void 0 === LI ? void 0 : LI.name) === II && (JI = null)
    }

    function FI(II) {
      const LI = (JI ? [JI.name] : ["welcome", "docsOverview"]).find((LI => sI(LI) === II));
      if (!LI) return;
      mI(LI).add(II);
      const eI = uI[II];
      eI && (dI(eI), JI || cI.add(II)), null === sI(LI) && WI(LI), pI()
    }

    function lI(II, LI) {
      const eI = CI(II),
        AI = mI(II);
      for (let XI = eI.indexOf(LI) - 1; XI >= 0; XI--)
        if (AI.has(eI[XI]) && wI(eI[XI])) return eI[XI];
      return null
    }

    function nI(II, LI) {
      return null !== lI(II, LI)
    }

    function DI(II, LI) {
      const eI = lI(II, LI);
      eI && (mI(II).delete(eI), pI())
    }

    function OI(II) {
      WI(II), "welcome" === II && CI("welcome").forEach((II => {
        const LI = uI[II];
        LI && dI(LI)
      })), pI()
    }

    function MI(II) {
      JI = {
        name: II,
        stepsDone: new Set
      }, pI()
    }

    function NI() {
      (JI || 0 !== vI.size || 0 !== cI.size) && (JI = null, vI.clear(), cI.clear(), pI())
    }

    function ZI(II, LI) {
      const eI = LI ? II : HI === II ? null : HI;
      eI !== HI && (HI = eI, pI())
    }

    function jI(II, LI) {
      BI.has(II) === LI && (LI ? BI.delete(II) : BI.add(II), pI())
    }

    function QI(II) {
      return hI.add(II), () => {
        hI.delete(II)
      }
    }
  },
  65981: (II, LI, eI) => {
    eI.d(LI, {
      b: () => KI,
      f: () => yI
    });
    var AI = eI(9539),
      XI = eI(9565),
      aI = eI(9580);
    const KI = [0, 0, 0, 1, 1, 1],
      SI = (0, XI.b)([
        [2, 0, 2, 6, 6, 6]
      ]),
      fI = (0, XI.b)([
        [3, 0, 3, 5, 5, 5]
      ]),
      GI = (0, XI.b)([
        [3, 3, 3, 5, 8, 5]
      ]),
      uI = [0, 1, 2, 3].map((II => (0, XI.b)((0, XI.l)([
        [3, 2, 0, 5, 7, 3]
      ], II))));

    function yI(II) {
      const {
        Ix: LI,
        model: eI,
        blockModel: XI,
        meta: yI
      } = AI.j[II];
      return void 0 !== LI ? LI : "CentreCross" === eI ? SI : null !== XI && void 0 !== XI && XI.startsWith("torch") ? yI.halfblockPlacement === aI.c.side ? uI[yI.rot - 1] : yI.halfblockPlacement === aI.c.top ? GI : fI : KI
    }
  },
  65362: (II, LI, eI) => {
    eI.d(LI, {
      b: () => fI,
      c: () => SI
    });
    var AI = eI(9539),
      XI = eI(9585),
      aI = eI(9593);
    const KI = XI.j.map((II => {
      let {
        dx: LI,
        dz: eI
      } = II;
      return [LI, 0, eI]
    }));

    function SI(II) {
      const LI = AI.j[II];
      return !!LI && II !== AI.e && !LI.model && !LI.HT && !1 !== LI.solid && !LI.Ix
    }
    class fI {
      constructor(II) {
        this.model = II, this.reshapeOffsets = [...KI, [0, -1, 0]]
      }
      handles(II) {
        const LI = AI.j[II];
        return (null === LI || void 0 === LI ? void 0 : LI.model) === this.model && void 0 !== LI.attachedTop
      }
      affects(II) {
        return this.handles(II) || SI(II) || (0, aI.n)(AI.j[II])
      }
      shape(II, LI, eI, KI, fI) {
        let GI = this.handles(II(LI, eI + 1, KI)) ? XI.d : 0;
        return XI.j.forEach(((fI, uI) => {
          let {
            dx: yI,
            dz: TI
          } = fI;
          const HI = II(LI + yI, eI, KI + TI);
          (this.handles(HI) || SI(HI) || function(II, LI) {
            const eI = AI.j[II];
            return (0, aI.n)(eI) && (0, aI.i)(eI.meta.rot) === (0 !== XI.j[LI].dx)
          }(HI, uI)) && (GI |= 1 << uI)
        })), (0, AI.k)((0, XI.h)(AI.j[fI].meta.rootName, GI))
      }
    }
  },
  42591: (II, LI, eI) => {
    function AI(II, LI) {
      return null === II || null === LI ? II === LI : II[0] === LI[0] && II[1] === LI[1] && II[2] === LI[2]
    }

    function XI(II) {
      return [II[0] + .5, II[1] + .5, II[2] + .5]
    }
    eI.d(LI, {
      e: () => XI,
      g: () => AI
    })
  },
  42647: (II, LI, eI) => {
    function AI(II) {
      return II.includes("Leaf Bed")
    }

    function XI(II) {
      return / Bed(?: Head)?(?:\||$)/.test(II) && !AI(II)
    }

    function aI(II) {
      return II.includes(" Strongbed")
    }

    function KI(II) {
      return AI(II) || XI(II) || aI(II)
    }
    eI.d(LI, {
      e: () => KI,
      h: () => AI,
      l: () => aI,
      m: () => XI
    })
  },
  42643: (II, LI, eI) => {
    eI.d(LI, {
      b: () => SI
    });
    var AI = eI(42647),
      XI = eI(9539);
    let aI = null;

    function KI() {
      if (null !== aI) return aI;
      const II = [],
        LI = [],
        eI = [],
        KI = [];
      for (const aI of Object.keys(XI.m))(0, AI.h)(aI) ? II.push(aI) : (0, AI.m)(aI) && LI.push(aI), (0, AI.l)(aI) && eI.push(aI), (aI.includes(" Bed Head") || aI.includes(" Strongbed Head")) && KI.push(aI);
      return aI = {
        leafBeds: II,
        woolBeds: LI,
        strongBeds: eI,
        beds: [...II, ...LI, ...eI],
        bedHeads: KI
      }, aI
    }
    const SI = {
      get leafBeds() {
        return KI().leafBeds
      },
      get woolBeds() {
        return KI().woolBeds
      },
      get strongBeds() {
        return KI().strongBeds
      },
      get beds() {
        return KI().beds
      },
      get bedHeads() {
        return KI().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  65345: (II, LI, eI) => {
    eI.d(LI, {
      c: () => GI,
      f: () => uI,
      h: () => TI,
      i: () => yI,
      m: () => HI,
      p: () => fI,
      r: () => vI,
      u: () => cI
    });
    var AI = eI(9539),
      XI = eI(9647),
      aI = eI(9651);
    let KI;

    function SI() {
      if (KI) return KI;
      let II = 0;
      for (const XI of Object.keys(AI.j)) II = Math.max(II, AI.j[XI].id);
      const LI = {
          rootOf: new Uint16Array(II + 1),
          maskOf: new Int8Array(II + 1).fill(-1),
          variants: new Map,
          paneAxisOf: new Uint8Array(II + 1),
          paneRootOf: new Uint16Array(II + 1),
          paneArmsOf: new Uint8Array(II + 1),
          paneVariants: new Map,
          lookOf: new Uint16Array(II + 1)
        },
        eI = (II, eI, XI, KI, SI, fI) => {
          const GI = (0, AI.k)(SI);
          LI.paneAxisOf[GI] = XI, LI.paneRootOf[GI] = II, XI === aI.n && (LI.paneArmsOf[GI] = KI & aI.d), LI.lookOf[GI] = eI, fI && (LI.rootOf[GI] = II, LI.maskOf[GI] = KI);
          let uI = LI.paneVariants.get(II);
          uI || (uI = [], LI.paneVariants.set(II, uI)), uI[64 * (XI - 1) + KI] = GI
        };
      for (const KI of Object.keys(AI.j)) {
        const II = AI.j[KI];
        if (Number.isNaN(Number(KI)) && "" === II.meta.metaStr)
          if ((0, XI.l)(KI, AI.j)) {
            const SI = [];
            for (let eI = 0; eI <= XI.c; eI++) {
              const aI = (0, AI.k)((0, XI.k)(KI, eI));
              SI.push(aI), LI.rootOf[aI] = II.id, LI.maskOf[aI] = eI, aI !== II.id && 0 !== eI && (LI.lookOf[aI] = II.id)
            }
            LI.variants.set(II.id, SI);
            const fI = (0, AI.k)((0, aI.O)(KI), !0);
            if (null !== fI) {
              for (const LI of [aI.i, aI.f])
                for (const AI of (0, aI.K)(LI)) eI(fI, II.id, LI, AI, (0, aI.T)((0, aI.O)(KI), LI, AI), !0);
              for (const LI of aI.l)
                for (const AI of aI.r) {
                  const XI = LI | AI;
                  eI(fI, II.id, aI.n, XI, (0, aI.T)((0, aI.O)(KI), aI.n, XI), !0)
                }
            }
          } else if ((0, aI.V)(KI)) {
          const LI = (0, aI.O)(KI),
            XI = (0, AI.k)(LI, !0);
          if (null !== XI) {
            for (const AI of [aI.i, aI.f]) eI(XI, II.id, AI, 0, (0, aI.Z)(LI, AI), !1);
            for (const AI of aI.l) {
              const KI = (0, aI.Z)(LI, aI.n, AI);
              eI(XI, II.id, aI.n, AI, KI, !1)
            }
          }
        }
      }
      return KI = LI, LI
    }

    function fI(II) {
      return SI().rootOf[II] || void 0
    }

    function GI(II) {
      var LI;
      return null !== (LI = SI().maskOf[II]) && void 0 !== LI ? LI : -1
    }

    function uI(II) {
      var LI;
      return null !== (LI = SI().paneAxisOf[II]) && void 0 !== LI ? LI : 0
    }

    function yI(II) {
      return SI().paneRootOf[II] || void 0
    }

    function TI(II) {
      var LI;
      return null !== (LI = SI().paneArmsOf[II]) && void 0 !== LI ? LI : 0
    }

    function HI(II, LI, eI) {
      var AI;
      const XI = 0 === (eI & ~(LI === aI.n ? 63 : (0, aI.I)(LI))) ? null === (AI = SI().paneVariants.get(II)) || void 0 === AI ? void 0 : AI[64 * (LI - 1) + eI] : void 0;
      if (void 0 === XI) throw new Error(`No glass pane variant of ${II} across ${LI} with joins ${eI}`);
      return XI
    }

    function vI(II, LI) {
      const eI = fI(II),
        AI = uI(II);
      if (void 0 === eI) throw new Error(`${II} is no connected glass`);
      return 0 === AI ? function(II, LI) {
        var eI;
        const AI = null === (eI = SI().variants.get(II)) || void 0 === eI ? void 0 : eI[LI];
        if (void 0 === AI) throw new Error(`No connected glass variant of ${II} with joins ${LI}`);
        return AI
      }(eI, LI) : HI(eI, AI, LI)
    }

    function cI(II, LI) {
      const eI = fI(II),
        AI = uI(II);
      return void 0 !== eI && AI !== aI.n && fI(LI) === eI && uI(LI) === AI
    }
  },
  65895: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);