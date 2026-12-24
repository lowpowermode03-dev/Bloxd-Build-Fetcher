export const id = 28;
export const ids = [28];
export const modules = {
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
  65265: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Ii,
      e: () => ei,
      f: () => li,
      j: () => Ri,
      m: () => mi
    });
    const ei = 1.001,
      Ri = .501,
      Wi = .025,
      mi = .75;
    const li = .08,
      Gi = 4;

    function Ii() {
      const ii = Ri,
        ui = Wi,
        Ui = ii - ui / 2,
        ei = (2 * ii - 2 * ui) / (2 * Gi - 1),
        mi = [];
      for (const Ri of [-Ui, Ui])
        for (const Wi of [-Ui, Ui])
          for (let Ui = 0; Ui < Gi; Ui++) {
            const li = -ii + ui + ei * (2 * Ui + .5);
            mi.push([ei, ui, ui, li, Ri, Wi]), mi.push([ui, ei, ui, Ri, li, Wi]), mi.push([ui, ui, ei, Ri, Wi, li])
          }
      for (const Ri of [-Ui, Ui])
        for (const ii of [-Ui, Ui])
          for (const ei of [-Ui, Ui]) mi.push([ui, ui, ui, Ri, ii, ei]);
      return mi
    }
  },
  65852: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => li,
      g: () => Gi,
      j: () => mi,
      n: () => Ii,
      o: () => vi
    });
    var ei = Ui(65860),
      Ri = Ui(65270);
    const Wi = .35,
      mi = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      li = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      Gi = [.95, .2, .15];
    class Ii {
      constructor() {
        this.groups = []
      }
      add(ii, ui, Ui, Ri, Wi) {
        let mi = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ei.e;
        for (const ei of this.groups)
          if (Pi(ei, Ri, Wi)) return ei.cells.push(ii, ui, Ui), void ei.boxes.push(mi);
        this.groups.push({
          rgb: Ri,
          look: Wi,
          cells: [ii, ui, Ui],
          boxes: [mi]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class vi {
      constructor(ii) {
        this.api = ii, this.shown = []
      }
      show(ii) {
        const ui = [];
        for (const Ui of ii) {
          const ii = this.shown.findIndex((ii => {
            let {
              group: ui
            } = ii;
            return Pi(ui, Ui.rgb, Ui.look) && Di(ui, Ui)
          })); - 1 === ii ? ui.push(this.build(Ui)) : (ui.push(this.shown[ii]), this.shown.splice(ii, 1))
        }
        this.dispose(), this.shown = ui
      }
      dispose() {
        for (const {
            meshes: ii
          }
          of this.shown)
          for (const ui of ii) this.api.disposeGameMesh(ui);
        this.shown = []
      }
      build(ii) {
        const {
          rgb: ui,
          look: Ui,
          boxes: ei
        } = ii, mi = [ui[0] + (1 - ui[0]) * Wi, ui[1] + (1 - ui[1]) * Wi, ui[2] + (1 - ui[2]) * Wi], li = [this.buildMesh(ii.cells, ui, Ui.alpha, ((ii, ui, Ri, Wi) => {
          Si(ii, ui, Ri, ei[Wi], Ui.size, !1)
        })), this.buildMesh(ii.cells, mi, Ui.alpha, ((ii, ui, Ri, Wi) => {
          Si(ii, ui, Ri, ei[Wi], Ui.size, !0)
        }))];
        return Ui.crossed && li.push(this.buildMesh(ii.cells, ui, .9, ((ii, ui, ei) => {
          (0, Ri.k)(ii, ui, ei, Ui.size + .01, .12)
        }))), {
          group: ii,
          meshes: li
        }
      }
      buildMesh(ii, ui, Ui, ei) {
        const Ri = [ii[0], ii[1], ii[2]],
          Wi = [],
          mi = [];
        for (let li = 0; li < ii.length; li += 3) ei(Wi, mi, [ii[li] - Ri[0] + .5, ii[li + 1] - Ri[1] + .5, ii[li + 2] - Ri[2] + .5], li / 3);
        return this.api.createGameMesh({
          positions: Wi,
          indices: mi
        }, {
          rgb: [ui[0], ui[1], ui[2]],
          alpha: Ui
        }, Ri)
      }
    }

    function Si(ii, ui, Ui, ei, Wi, mi) {
      for (let li = 0; li < ei.length; li += 6) {
        const Gi = [0, 0, 0],
          Ii = [0, 0, 0];
        for (let ii = 0; ii < 3; ii++) Gi[ii] = Ui[ii] + ((ei[li + ii] + ei[li + ii + 3]) / 2 - .5) * Wi, Ii[ii] = (ei[li + ii + 3] - ei[li + ii]) * Wi;
        (0, Ri.g)(ii, ui, Gi, Ii, mi)
      }
    }

    function Pi(ii, ui, Ui) {
      return ii.rgb[0] === ui[0] && ii.rgb[1] === ui[1] && ii.rgb[2] === ui[2] && ii.look === Ui
    }

    function Di(ii, ui) {
      if (ii.cells.length !== ui.cells.length) return !1;
      for (let Ui = 0; Ui < ii.cells.length; Ui++)
        if (ii.cells[Ui] !== ui.cells[Ui]) return !1;
      return ii.boxes.every(((ii, Ui) => ii === ui.boxes[Ui]))
    }
  },
  65866: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      default: () => YR
    });
    const ei = [0, 90, 180, 270],
      Ri = "plotsBlueprintRequest";
    var Wi = Ui(80),
      mi = Ui(4573),
      li = Ui(22),
      Gi = Ui(1928),
      Ii = Ui(2591),
      vi = Ui(1470),
      Si = Ui(1320),
      Pi = Ui.n(Si),
      Di = Ui(2190),
      Zi = Ui(42811),
      Xi = Ui(42352),
      Qi = Ui(1845),
      zi = Ui(2778),
      Yi = Ui(2586),
      di = Ui(6445),
      si = Ui(2365);

    function Oi() {}
    const ti = (0, Wi.createContext)({
      hint: null,
      journalRef: Oi,
      placementCardRef: Oi,
      buildRef: Oi
    });
    var Ti = Ui(31);
    const qi = [
        ["farm_hut", "farm_house", "farm_barn"],
        ["rusticHome_tent", "rusticHome_cabin", "rusticHome_house"],
        ["market_stand", "market_stall", "market_shop"],
        ["castle_wall", "castle_gate", "castle_tower"]
      ],
      gi = {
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
      ri = ["small", "medium", "large"].flatMap((ii => qi.flat().filter((ui => gi[ui].tier === ii))));

    function ki(ii) {
      return gi[ii]
    }
    const ji = new Map(qi.flatMap((ii => ii.slice(1).map(((ui, Ui) => [ui, ii[Ui]])))));

    function ni(ii) {
      var ui;
      return null !== (ui = ji.get(ii)) && void 0 !== ui ? ui : null
    }
    const Vi = {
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

    function Hi(ii, ui) {
      const Ui = new Set(ii),
        ei = function(ii) {
          const ui = new Set(ii);
          return new Set(ri.filter((ii => {
            const Ui = ni(ii);
            return null === Ui || ui.has(Ui)
          })))
        }(Ui);
      return ri.map((ii => {
        const Ri = ii === ui;
        if (Ui.has(ii)) return {
          id: ii,
          active: Ri,
          note: null,
          state: "completed",
          unlockedBy: null
        };
        const Wi = Vi[ii],
          mi = void 0 === Wi || Wi.firstBuild && Ui.size > 0 ? null : Wi.key;
        return ei.has(ii) ? {
          id: ii,
          active: Ri,
          note: mi,
          state: "open",
          unlockedBy: null
        } : {
          id: ii,
          active: Ri,
          note: mi,
          state: "locked",
          unlockedBy: ni(ii)
        }
      }))
    }
    const Ei = "plotsJournalChanged";
    class fi {
      constructor(ii, ui) {
        this.api = ii, this.placement = ui, this.pages = null, this.openRequested = null, this.openedOffered = !1, this.reported = new Set, this.onOpened = () => {
          this.placement.stop(), this.report(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
        }, this.build = ii => {
          this.placement.start(ii), (0, mi.i)()
        }, this.putAway = () => {
          this.api.sendMessageToServer(Ri, {
            plotsBlueprintAction: "plotsCancel"
          })
        }
      }
      getPages() {
        return this.pages
      }
      oS(ii) {
        let [, ui, Ui] = ii;
        this.pages = Hi(ui, Ui), Ti.h.dS(Ei, this.pages, !0)
      }
      openFromServer(ii) {
        let [, ui] = ii;
        this.openRequested = ui, this.xS()
      }
      xS() {
        const ii = this.openRequested;
        null === ii || li.c.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, Di.q)() || (0, si.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = ii, (0, mi.w)()))
      }
      report(ii) {
        this.reported.has(ii) || (this.reported.add(ii), this.api.sendMessageToServer(Ri, {
          plotsBlueprintAction: "plotsReport",
          plotsReportStep: ii
        }))
      }
    }
    var Ni = Ui(1366);
    const yi = "KeyJ";

    function Ki(ii) {
      let {
        journal: ui
      } = ii;
      const Ui = (0, Gi.i)(Ei, ui.getPages()),
        {
          isTouchScreen: ei
        } = (0, li.j)(["isTouchScreen"]),
        {
          t: Ri
        } = (0, vi.H)(),
        Ii = (0, Wi.useContext)(ti),
        Si = null !== Ui;
      return (0, Wi.useEffect)((() => Si ? (0, Zi.c)(yi) : void 0), [Si]), (0, di.d)((ii => Si && ii.code === yi && !ii.repeat && !(0, si.isTypingInInput)()), (ii => {
        (0, Di._)(ii, !0, mi.w)
      })), null === Ui ? null : (0, Ni.jsx)(Xi.g, {
        placement: "topRight",
        children: (0, Ni.jsx)("div", {
          className: "PlotsJournalButtonContainer",
          children: (0, Ni.jsxs)("button", {
            ref: Ii.journalRef,
            type: "button",
            className: Pi()("PlotsJournalButton SmallTextBold", {
              Touch: ei
            }),
            onClick: mi.w,
            children: [(0, Ni.jsx)("span", {
              className: "PlotsJournalButtonIcon",
              children: (0, Ni.jsx)(zi.c, {
                itemName: "Book",
                amount: 0
              })
            }), Ri("plotsGame:journalButton"), !ei && (0, Ni.jsx)(Yi.c, {
              className: "PlotsJournalButtonKey",
              keyCode: yi
            }), "openJournal" === Ii.hint && (0, Ni.jsx)(Qi.e, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon HandLeftAnim PlotsJournalButtonHand"
            })]
          })
        })
      })
    }
    var ci = Ui(10003);
    const oi = [0, 90, 180, 270],
      Fi = /^(meta\|rot\d)\|([lrud]+)$/,
      xi = "nesw",
      ai = /^meta\|([nesw]*)\|?(Stacked)?$/,
      Ai = ["nx", "px", "ny", "py", "nz", "pz"],
      Mi = [
        [-1, 0, 0],
        [1, 0, 0],
        [0, -1, 0],
        [0, 1, 0],
        [0, 0, -1],
        [0, 0, 1]
      ],
      bi = /^meta\|conn\|([a-z_]+)$/;

    function Ji(ii, ui, Ui) {
      const ei = new Set(ii.split("_").map((ii => {
        const [ei, Ri, Wi] = Mi[Ai.indexOf(ii)];
        let [mi, li] = [ei, Wi];
        Ui && ([mi, li] = [li, mi]);
        for (let Ui = 0; Ui < ui; Ui++)[mi, li] = [-li, mi];
        return Mi.findIndex((ii => ii[0] === mi && ii[1] === Ri && ii[2] === li))
      })));
      return Ai.filter(((ii, ui) => ei.has(ui))).join("_")
    }
    const wi = /^(meta\|rot\d(?:\|Up|\|Down)?)\|conn\|([a-z_]+)$/,
      Bi = /(?:^| )Glass Pane$/,
      Li = /^Patterned .+ Glass Pane$/,
      Ci = /^meta\|([xz])(?:\|([a-z_]+))?$/,
      iu = /^meta\|arms\|([a-z_]+)(?:\|([xz]))?$/,
      uu = {
        x: "ny_py_nz_pz",
        z: "nx_px_ny_py"
      };

    function Uu(ii) {
      const ui = ii.split("_").filter((ii => !ii.endsWith("y")));
      return 2 !== ui.length ? void 0 : ui[0][0] === ui[1][0] ? "z" : "x"
    }
    const eu = function(ii) {
      const ui = new WeakMap;
      return (Ui, ei) => {
        let Ri = ui.get(Ui);
        return void 0 === Ri && (Ri = ii(Ui, ei), ui.set(Ui, Ri)), Ri
      }
    }((ii => new Ru(ii)));
    class Ru {
      constructor(ii) {
        this.blockMetadata = ii, this.blockIdMappings = new Map, this.maxBlockId = void 0;
        const ui = new Set(Object.keys(ii).map((ui => ii[ui].id)));
        ui.add(0), this.maxBlockId = Math.max(...ui)
      }
      static
      for (ii) {
        return eu(ii)
      }
      getBlockIdMapping(ii, ui) {
        const Ui = this.getBlockIdMappingKey(ii, ui);
        let ei = this.blockIdMappings.get(Ui);
        return void 0 === ei && oi.includes(ii) && (ei = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, ii, ui), this.blockIdMappings.set(Ui, ei)), ei
      }
      turnBlockId(ii, ui, Ui) {
        return this.mapBlockId(this.blockMetadata[ii], ui, this.getRotationMapping(ui, Ui), Ui)
      }
      getBlockIdMappingKey(ii, ui) {
        return `r${ii}|m${Number(ui)}`
      }
      createBlockIdMapping(ii, ui, Ui, ei) {
        const Ri = new Uint16Array(ui + 1),
          Wi = this.getRotationMapping(Ui, ei);
        for (const mi in ii) {
          const ui = ii[mi];
          Ri[ui.id] = this.mapBlockId(ui, Ui, Wi, ei)
        }
        return Ri
      }
      getRotationMapping(ii, ui) {
        const Ui = Math.round(ii / 90),
          ei = new Uint8Array(4);
        for (let Ri = 0; Ri < 4; Ri++) ei[Ri] = (4 + Ri - Ui) % 4;
        if (ui) {
          let ii = ei[0];
          ei[0] = ei[1], ei[1] = ii, ii = ei[2], ei[2] = ei[3], ei[3] = ii
        }
        return ei
      }
      mapBlockId(ii, ui, Ui, ei) {
        var Ri, Wi, mi, li;
        const {
          blockMetadata: Gi
        } = this, Ii = Math.round(ui / 90), {
          id: vi,
          meta: Si
        } = ii, {
          rot: Pi,
          rootName: Di,
          metaStr: Zi
        } = Si;
        let Xi;
        const [, Qi, zi] = null !== (Ri = ai.exec(Zi)) && void 0 !== Ri ? Ri : [], Yi = !0 === (null === (Wi = Gi[Di]) || void 0 === Wi ? void 0 : Wi.connectedTexture) ? null === (mi = bi.exec(Zi)) || void 0 === mi ? void 0 : mi[1] : void 0, di = !0 === (null === (li = Gi[Di]) || void 0 === li ? void 0 : li.connectedTexture) ? wi.exec(Zi) : null;
        if (null !== di) {
          var si, Oi, ti;
          const [, ii, Ri] = di, Wi = `${Di}|${ii}`, mi = Gi[Di], li = null !== (si = Gi[Wi]) && void 0 !== si ? si : mi.rootMetaDesc === Wi ? mi : void 0, Si = void 0 === li ? void 0 : Gi[this.mapBlockId(li, ui, Ui, ei)], Pi = null === Si || void 0 === Si ? void 0 : Si.name;
          Xi = null !== (Oi = null === (ti = Gi[`${void 0===Pi||Pi.includes("|meta|")?Pi:`${Pi}|meta|rot1`}|conn|${Ji(Ri,Ii,ei)}`]) || void 0 === ti ? void 0 : ti.id) && void 0 !== Oi ? Oi : vi
        } else if (Bi.test(Di)) {
          var Ti, qi;
          Xi = null !== (Ti = null === (qi = Gi[function(ii, ui, Ui, ei) {
            var Ri, Wi;
            const mi = ii => (Number(ei) + Ui) % 2 === 0 ? ii : "x" === ii ? "z" : "x",
              [, li, Gi] = null !== (Ri = iu.exec(ui)) && void 0 !== Ri ? Ri : [];
            if (void 0 !== li) {
              const ui = Ji(li, Ui, ei),
                Ri = null !== Gi && void 0 !== Gi ? Gi : Uu(li),
                Wi = Ri && mi(Ri);
              return `${ii}|meta|arms|${ui}${Wi===Uu(ui)?"":`|${Wi}`}`
            }
            const [, Ii = "z", vi] = null !== (Wi = Ci.exec(ui)) && void 0 !== Wi ? Wi : [], Si = mi(Ii);
            if (Li.test(ii)) return "z" === Si ? ii : `${ii}|meta|x`;
            const Pi = null !== vi && void 0 !== vi ? vi : uu[Ii],
              Di = "none" === Pi ? "" : Ji(Pi, Ui, ei);
            return "z" === Si && Di === uu.z ? ii : `${ii}|meta|${Si}|${""===Di?"none":Di}`
          }(Di, Zi, Ii, ei)]) || void 0 === qi ? void 0 : qi.id) && void 0 !== Ti ? Ti : vi
        } else if (void 0 !== Yi) {
          var gi, ri;
          Xi = null !== (gi = null === (ri = Gi[`${Di}|meta|conn|${Ji(Yi,Ii,ei)}`]) || void 0 === ri ? void 0 : ri.id) && void 0 !== gi ? gi : vi
        } else if (void 0 !== Qi) {
          var ki, ji;
          Xi = null !== (ki = null === (ji = Gi[`${Di}|meta|${[xi.split("").filter(((ii,ui)=>Qi.split("").some((ii=>{const Ui=xi.indexOf(ii);return((ei?3-Ui:Ui)+Ii)%4===ui})))).join(""),zi].filter(Boolean).join("|")}`]) || void 0 === ji ? void 0 : ji.id) && void 0 !== ki ? ki : vi
        } else if (null === Pi) Xi = vi;
        else {
          var ni, Vi, Hi;
          const ii = Ui[Pi - 1] + 1;
          let ui = Zi.replace(`rot${Pi}`, `rot${ii}`);
          ei && Si.stairsCorner && (ui = ui.replace(/(Left|Right)$/, (ii => "Left" === ii ? "Right" : "Left"))), ei && "Chest" === Di && (ui = ui.replace(/\|(left|right)$/, ((ii, ui) => "left" === ui ? "|right" : "|left"))), ei && "door" === (null === (ni = Gi[Di]) || void 0 === ni ? void 0 : ni.model) && (ui = ui.endsWith("|right") ? ui.slice(0, -6) : `${ui}|right`);
          const Ri = Fi.exec(ui);
          if (ei && null !== Ri) {
            const ii = "lrud".split("").filter((ii => Ri[2].includes("l" === ii ? "r" : "r" === ii ? "l" : ii)));
            ui = `${Ri[1]}|${ii.join("")}`
          }
          const Wi = `${Di}|${ui}`;
          if (Xi = null !== (Vi = null === (Hi = Gi[Wi]) || void 0 === Hi ? void 0 : Hi.id) && void 0 !== Vi ? Vi : null, null === Xi) {
            const ii = Gi[Di];
            Xi = ii.rootMetaDesc === Wi ? ii.id : vi
          }
        }
        return Xi
      }
    }

    function Wu(ii, ui, Ui) {
      let {
        xRotationMappedOrigin: ei,
        shouldSwapXZ: Ri
      } = Ui;
      const Wi = Ri ? ui : ii;
      return null === ei ? Wi : ei - Wi
    }

    function mu(ii, ui, Ui) {
      let {
        zRotationMappedOrigin: ei,
        shouldSwapXZ: Ri
      } = Ui;
      const Wi = Ri ? ii : ui;
      return null === ei ? Wi : ei - Wi
    }
    const lu = {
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
      Gu = new Map;

    function Iu(ii, ui) {
      const Ui = `${ii}|${ui}`;
      let ei = Gu.get(Ui);
      if (void 0 === ei) {
        const {
          size: Ri,
          palette: Wi,
          layers: mi
        } = lu[ii], li = 90 === ui || 270 === ui, [Gi, Ii] = li ? [Ri[2], Ri[0]] : [Ri[0], Ri[2]], vi = function(ii, ui, Ui) {
          let ei = null,
            Ri = null,
            Wi = !1;
          switch (ii) {
            case 0:
              break;
            case 90:
              ei = ui - 1, Wi = !0;
              break;
            case 180:
              ei = ui - 1, Ri = Ui - 1;
              break;
            case 270:
              Ri = Ui - 1, Wi = !0;
              break;
            default:
              throw new Error(`Invalid rotation: ${ii}`)
          }
          return {
            xRotationMappedOrigin: ei,
            zRotationMappedOrigin: Ri,
            shouldSwapXZ: Wi
          }
        }(ui, Gi, Ii), Si = Ru.for(ci.n), Pi = Wi.map((ii => (0, ci.j)(Si.turnBlockId((0, ci.q)(ii), ui, !1)))), Di = [];
        mi.forEach(((ii, ui) => {
          ii.split(" ").forEach(((ii, Ui) => {
            for (let ei = 0; ei < ii.length; ei++)
              if ("." !== ii[ei]) {
                const Ri = [Wu(ei, Ui, vi), ui, mu(ei, Ui, vi)];
                Di.push({
                  offset: Ri,
                  block: Pi[ii.charCodeAt(ei) - "a".charCodeAt(0)]
                })
              }
          }))
        })), ei = {
          size: [Gi, Ri[1], Ii],
          cells: Di
        }, Gu.set(Ui, ei)
      }
      return ei
    }
    const vu = "plotsBuildProgressChanged",
      Su = new Map;

    function Pu(ii, ui, Ui) {
      let ei = 0,
        Ri = 0;
      return function(ii) {
        let ui = Su.get(ii);
        if (void 0 === ui) {
          const ei = [];
          for (const {
              offset: ui
            }
            of Iu(ii, 0).cells) {
            var Ui;
            ei[ui[1]] = (null !== (Ui = ei[ui[1]]) && void 0 !== Ui ? Ui : 0) + 1
          }
          ui = ei, Su.set(ii, ui)
        }
        return ui
      }(ii).forEach(((ii, Ui) => {
        ei += ii, Ui > ui && (Ri += ii)
      })), {
        id: ii,
        filled: ei - Ri - Ui,
        total: ei
      }
    }
    class Du {
      constructor() {
        this.shown = null, this.topOpen = 0, this.progress = null
      }
      get() {
        return this.progress
      }
      show(ii) {
        this.shown = ii, this.topOpen = 0, null === ii && this.dS(null)
      }
      update(ii, ui, Ui) {
        const ei = this.shown;
        null !== ei && (ii >= ui && (this.topOpen = Ui), this.dS(Pu(ei.id, ui - ei.y, ii >= ui ? Ui : this.topOpen + Ui)))
      }
      dS(ii) {
        const ui = this.progress;
        (null === ii || void 0 === ii ? void 0 : ii.id) === (null === ui || void 0 === ui ? void 0 : ui.id) && (null === ii || void 0 === ii ? void 0 : ii.filled) === (null === ui || void 0 === ui ? void 0 : ui.filled) && (null === ii || void 0 === ii ? void 0 : ii.total) === (null === ui || void 0 === ui ? void 0 : ui.total) || (this.progress = ii, Ti.h.dS(vu, ii, !0))
      }
    }
    const Zu = "plotsPlotChanged",
      Xu = "plotsGuideChanged",
      Qu = "plotsGuideDone";
    class zu {
      constructor() {
        this.plot = ["none"], this.guide = ["none"]
      }
      getPlot() {
        return this.plot
      }
      receivePlot(ii) {
        this.plot = ii, Ti.h.dS(Zu, ii, !0)
      }
      getGuide() {
        return this.guide
      }
      receiveGuide(ii) {
        this.guide = ii, Ti.h.dS(Xu, ii, !0)
      }
      receiveGuideDone() {
        Ti.h.dS(Qu, void 0, !0)
      }
    }
    var Yu = Ui(1569),
      du = Ui(65793),
      su = Ui(39059),
      Ou = Ui(1965);

    function tu(ii) {
      let {
        onSkip: ui,
        className: Ui
      } = ii;
      const {
        t: ei
      } = (0, vi.H)();
      return (0, Ni.jsx)("button", {
        type: "button",
        className: Pi()("PlotsGuideSkipButton", Ui),
        ...(0, Ou.h)(ui, "pointerup"),
        children: ei("tutorial:skip")
      })
    }

    function Tu(ii) {
      let {
        target: ui,
        placement: Ui,
        spotlight: ei = null,
        children: Ri
      } = ii;
      const {
        t: mi
      } = (0, vi.H)(), li = (0, Wi.useRef)(ui);
      return li.current = ui, (0, Yu.q)("popup", li, null === ei ? null : ei.onSkip, null !== ei, null, "controller:menusSkipTutorial"), (0, Ni.jsxs)(su.e, {
        target: ui,
        placement: Ui,
        className: Pi()("PlotsGuideBubble", {
          Passive: null === ei
        }),
        spotlight: null !== ei,
        spotlightMargin: 30,
        children: [(0, Ni.jsxs)("div", {
          className: "PlotsGuideBubbleHeader",
          children: [(0, Ni.jsx)("img", {
            className: "PlotsGuideBubblePortrait",
            src: du,
            alt: "",
            draggable: !1
          }), (0, Ni.jsx)("span", {
            className: "PlotsGuideBubbleSpeaker",
            children: mi("plotsGame:maverickName")
          }), null !== ei && (0, Ni.jsx)(tu, {
            onSkip: ei.onSkip
          })]
        }), (0, Ni.jsx)("p", {
          className: "PlotsGuideBubbleText",
          children: Ri
        })]
      })
    }

    function qu(ii) {
      let {
        className: ui,
        icon: Ui,
        title: ei,
        children: Ri
      } = ii;
      return (0, Ni.jsxs)("div", {
        className: Pi()("PlotsCard", ui),
        role: "status",
        "data-passing-over-row": "",
        children: [(0, Ni.jsx)("span", {
          className: "PlotsCardIcon",
          children: (0, Ni.jsx)(Qi.e, {
            name: Ui
          })
        }), (0, Ni.jsxs)("div", {
          className: "PlotsCardBody",
          children: [(0, Ni.jsx)("div", {
            className: "PlotsCardTitle SmallTextBold",
            children: ei
          }), Ri]
        })]
      })
    }

    function hu(ii) {
      let {
        progress: ui,
        goal: Ui
      } = ii;
      const ei = Math.min(ui, Ui);
      return (0, Ni.jsxs)("div", {
        className: "PlotsProgress",
        children: [(0, Ni.jsx)("div", {
          className: "PlotsProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": Ui,
          "aria-valuenow": ei,
          children: (0, Ni.jsx)("div", {
            className: "PlotsProgressBarFill",
            style: {
              transform: `scaleX(${ei/Ui})`
            }
          })
        }), (0, Ni.jsxs)("span", {
          className: "PlotsProgressCount",
          children: [ei, "/", Ui]
        })]
      })
    }

    function gu(ii) {
      let {
        progress: ui,
        guide: Ui
      } = ii;
      const {
        t: ei
      } = (0, vi.H)(), {
        isTouchScreen: Ri
      } = (0, li.j)(["isTouchScreen"]), Wi = ui.filled < 5;
      return (0, Ni.jsxs)(Ni.Fragment, {
        children: [(Wi || ui.total - ui.filled <= 5) && (0, Ni.jsx)("div", {
          className: "PlotsGuideHandLayer",
          children: (0, Ni.jsx)("div", {
            ref: Ui.bindHand,
            className: "PlotsGuideHand",
            children: (0, Ni.jsx)(Qi.e, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon"
            })
          })
        }), (0, Ni.jsx)(Xi.g, {
          placement: "bottom",
          children: (0, Ni.jsxs)(qu, {
            icon: "hammer",
            title: ei(ki(ui.id).displayName.translationKey),
            children: [Wi && (0, Ni.jsx)("div", {
              className: "PlotsCardHint SmallTextLight",
              children: Ri ? ei("plotsGame:guideBuildTouch") : ru(ei)
            }), (0, Ni.jsx)(hu, {
              progress: ui.filled,
              goal: ui.total
            })]
          })
        })]
      })
    }

    function ru(ii) {
      const ui = Ii.x["alt-fire"][0];
      return "Mouse3" === ui ? ii("plotsGame:guideBuildRightClick") : ii("plotsGame:guideBuildKeys", {
        key: (0, Ii.m)(ui)
      })
    }

    function ku() {
      return (0, Ni.jsx)("div", {
        className: "PlotsGuideDragHand",
        children: (0, Ni.jsx)(Qi.e, {
          name: "hand-back-point-up",
          className: "SmallTextBold TouchTutorialIcon"
        })
      })
    }
    var ju = Ui(1329),
      nu = Ui(1347),
      Vu = Ui(1598),
      Hu = Ui(5671),
      Eu = Ui(45332),
      fu = Ui(10036);
    const Nu = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0],
      [0, -1, 0]
    ];
    var yu = Ui(10045),
      Ku = Ui(65258),
      cu = Ui(10042);
    const ou = {
      1: [0, -1],
      2: [-1, 0],
      3: [0, 1],
      4: [1, 0]
    };

    function Fu(ii) {
      let [ui, Ui] = ii;
      return [-Ui, ui]
    }

    function xu(ii, ui) {
      return ii[0] === ui[0] && ii[1] === ui[1]
    }

    function au(ii, ui) {
      return ii[0] * ui[0] + ii[1] * ui[1] === 0
    }
    const Au = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];
    var Mu = Ui(10080);

    function bu(ii, ui, Ui, ei, Ri) {
      return ui < Mu.q || ui >= Mu.q + Mu.u || Math.floor(ii / Mu.A) === Math.floor(ei / Mu.A) && Math.floor(Ui / Mu.A) === Math.floor(Ri / Mu.A)
    }
    const Ju = "Splitter",
      wu = "Sorting Gate",
      Bu = new Set(Mu.P),
      pu = new Set([...Mu.P, "Belt Loader", "Fast Loader", wu]),
      Lu = new Set(Mu.x),
      Cu = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0],
        [0, -1, 0]
      ];

    function iU(ii) {
      var ui, Ui;
      return null !== (ui = null === (Ui = ci.n[ii]) || void 0 === Ui ? void 0 : Ui.meta.rootName) && void 0 !== ui ? ui : ""
    }

    function uU(ii) {
      return iU(ii) === Mu.h && (0, Mu.X)(ci.n[ii].name)
    }
    var UU = Ui(10038),
      eU = Ui(10060);
    const RU = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function WU(ii) {
      var ui, Ui;
      const ei = null === (ui = ci.n[ii]) || void 0 === ui ? void 0 : ui.meta;
      return (null === ei || void 0 === ei ? void 0 : ei.rootName) !== eU.q ? null : {
        rot: null !== (Ui = ei.rot) && void 0 !== Ui ? Ui : 1,
        half: (0, eU.i)(ei.rootName, ei.metaStr)
      }
    }

    function mU(ii, ui, Ui, ei) {
      return WU(ii(ui, Ui, ei))
    }

    function lU(ii, ui) {
      return null !== ui ? (0, eU.e)(eU.q, ii, ui) : 1 === ii ? eU.q : `${eU.q}|meta|rot${ii}`
    }

    function GU(ii, ui, Ui, ei, Ri) {
      let {
        rot: Wi,
        half: mi
      } = Ri;
      const [li, Gi] = (0, eU.o)(Wi, mi), Ii = mU(ii, ui + li, Ui, ei + Gi);
      return null !== Ii && Ii.rot === Wi && Ii.half === eU.r[mi]
    }

    function IU(ii, ui, Ui, ei, Ri) {
      return null === Ri.half || !GU(ii, ui, Ui, ei, Ri)
    }
    var vU = Ui(10103),
      SU = Ui(65248),
      PU = Ui(10108);
    const DU = [0, 1, 4, 5];

    function ZU(ii, ui, Ui, ei) {
      return 0 !== ui && (Ui ? function(ii, ui) {
        return ui === PU.m || void 0 === (0, SU.C)(ii) || (0, SU.g)(ii) === (0, PU.K)(ui)
      }(ii, ui) : !ei || void 0 === (0, SU.C)(ii) || ui === PU.m)
    }

    function XU(ii, ui, Ui, ei, Ri, Wi) {
      let mi = 0;
      for (const li of DU) {
        const [Gi, Ii, vi] = vU.j[li], Si = ii(ui + Gi, Ui + Ii, ei + vi), Pi = (0, SU.m)(Si);
        if (0 === Pi || (0, SU.t)(Si) !== Ri) continue;
        const Di = 1 << (1 ^ li),
          Zi = Pi === PU.m ? (0, SU.p)(Si) : (0, PU.E)(Pi, 0),
          Xi = Pi === PU.m || void 0 === (0, SU.C)(Si) || 0 !== ((0, SU.g)(Si) & Di),
          Qi = Pi !== PU.m || 0 !== (Wi & 1 << li);
        Zi & Di && Xi && Qi && (mi |= 1 << li)
      }
      return mi
    }

    function QU(ii, ui, Ui, ei) {
      return ii.find((ii => {
        let {
          pos: Ri
        } = ii;
        return Ri[0] === ui && Ri[1] === Ui && Ri[2] === ei
      }))
    }

    function zU(ii, ui, Ui, ei, Ri) {
      const Wi = (0, SU.g)(Ri),
        mi = (0, SU.j)(Ri);
      if ((Wi & mi) === mi) return Ri;
      let li = Wi;
      return vU.j.forEach(((Wi, Gi) => {
        let [Ii, vi, Si] = Wi;
        if (0 === (li & mi & 1 << Gi)) return;
        const Pi = ii(ui + Ii, Ui + vi, ei + Si);
        (0, SU.J)(Pi, Ri) || function(ii, ui, Ui) {
          const ei = (0, SU.t)(ii);
          return 0 === (PU.q & 1 << Ui) && void 0 !== ei && (0, SU.t)(ui) === ei && 0 !== ((0, SU.p)(ui) & 1 << (0, vU.q)(Ui))
        }(Ri, Pi, Gi) || (li &= ~(1 << Gi))
      })), li === Wi ? Ri : (0, SU.G)(Ri, li)
    }
    var YU = Ui(65508),
      dU = Ui(6528);

    function sU(ii) {
      const ui = ci.n[ii];
      if (void 0 === ui || 0 === ii) return null;
      const {
        rootName: Ui,
        rot: ei,
        open: Ri,
        metaStr: Wi
      } = ui.meta;
      return "door" !== ci.n[Ui].model || Ui.startsWith("_") || null === ei || null === Ri ? null : {
        root: Ui,
        rot: ei,
        open: Ri,
        hingeRight: (0, dU.e)(Wi)
      }
    }

    function OU(ii) {
      let {
        root: ui,
        rot: Ui,
        open: ei,
        hingeRight: Ri
      } = ii;
      return Ri ? (0, ci.q)((0, dU.j)(ui, Ui, ei)) : 1 !== Ui || ei ? (0, ci.q)(`${ui}|meta|rot${Ui}|${ei?"open":"closed"}`) : (0, ci.q)(ui)
    }
    const tU = [new class {
      constructor() {
        this.reshapeOffsets = Au
      }
      handles(ii) {
        var ui;
        return "Stairs" === (null === (ui = ci.n[ii]) || void 0 === ui ? void 0 : ui.model)
      }
      affects(ii) {
        return this.handles(ii)
      }
      shape(ii, ui, Ui, ei, Ri) {
        const Wi = this.stairsOf(Ri),
          mi = this.cornerAt(ii, ui, Ui, ei, Wi),
          li = Wi.half === cu.b.top ? "top" : "bot";
        return (0, ci.q)(`${ci.n[Ri].meta.rootName}|meta|rot${Wi.rot}|${li}${null===mi?"":`|${mi}`}`)
      }
      stairsOf(ii) {
        const {
          rot: ui,
          halfblockPlacement: Ui
        } = ci.n[ii].meta;
        return {
          rot: ui,
          half: Ui
        }
      }
      stairsAt(ii, ui, Ui, ei) {
        const Ri = ii(ui, Ui, ei);
        return this.handles(Ri) ? this.stairsOf(Ri) : null
      }
      cornerAt(ii, ui, Ui, ei, Ri) {
        let {
          rot: Wi,
          half: mi
        } = Ri;
        const li = ou[Wi],
          Gi = Ri => {
            let [li, Gi] = Ri;
            const Ii = this.stairsAt(ii, ui + li, Ui, ei + Gi);
            return null !== Ii && Ii.rot === Wi && Ii.half === mi
          },
          Ii = this.stairsAt(ii, ui + li[0], Ui, ei + li[1]);
        if (null !== Ii && Ii.half === mi) {
          const ii = ou[Ii.rot];
          if (au(li, ii) && !Gi([-ii[0], -ii[1]])) return xu(ii, Fu(li)) ? "outerLeft" : "outerRight"
        }
        const vi = this.stairsAt(ii, ui - li[0], Ui, ei - li[1]);
        if (null !== vi && vi.half === mi) {
          const ii = ou[vi.rot];
          if (au(li, ii) && !Gi(ii)) return xu(ii, Fu(li)) ? "innerLeft" : "innerRight"
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = Nu, this.rootIds = new Set(fu.f.map((ii => (0, ci.q)(ii))))
      }
      handles(ii) {
        var ui;
        const Ui = null === (ui = ci.n[ii]) || void 0 === ui ? void 0 : ui.meta;
        return void 0 !== Ui && this.rootIds.has(Ui.rootId)
      }
      affects(ii) {
        return this.handles(ii)
      }
      placedBy(ii) {
        return ci.n[ii].meta.rootName === fu.i ? null : fu.i
      }
      shape(ii, ui, Ui, ei, Ri) {
        const {
          rootId: Wi,
          rootName: mi,
          rot: li
        } = ci.n[Ri].meta;
        let Gi = 0;
        return fu.r[li].forEach(((Ri, mi) => {
          var Ii;
          let [vi, Si, Pi] = Ri;
          const Di = null === (Ii = ci.n[ii(ui + vi, Ui + Si, ei + Pi)]) || void 0 === Ii ? void 0 : Ii.meta;
          (null === Di || void 0 === Di ? void 0 : Di.rootId) === Wi && Di.rot === li && (Gi |= 1 << mi)
        })), (0, ci.q)((0, fu.d)(mi, li, Gi))
      }
    }, ...yu.e.map((ii => new Ku.e(ii))), new class {
      constructor() {
        this.reshapeOffsets = Cu
      }
      handles(ii) {
        const ui = iU(ii);
        return Bu.has(ui) || ui === Mu.h
      }
      affects(ii) {
        const ui = iU(ii);
        return pu.has(ui) || Lu.has(ui) || ui === Ju || ui === Mu.h || void 0 !== Mu.c[ui]
      }
      shape(ii, ui, Ui, ei, Ri, Wi) {
        const {
          rootName: mi,
          rot: li
        } = ci.n[Ri].meta;
        return mi === Mu.h ? Wi ? Ri : function(ii, ui, Ui, ei, Ri) {
          const [Wi, mi] = Mu.g[Ri - 1];
          for (let li = 1; li <= Mu.N; li++) {
            const [Gi, Ii] = [ui - Wi * li, ei - mi * li], vi = ii(Gi, Ui, Ii);
            if (iU(vi) === Mu.h && ci.n[vi].meta.rot === Ri && bu(ui, Ui, ei, Gi, Ii)) return (0, ci.q)((0, Mu.fb)(Ri, !uU(vi)))
          }
          return (0, ci.q)((0, Mu.fb)(Ri, !1))
        }(ii, ui, Ui, ei, li) : (0, ci.q)((0, Mu.Q)(mi, li, function(ii, ui, Ui, ei, Ri) {
          const [Wi, mi] = Mu.g[Ri - 1], li = (Ri, Wi) => function(ii, ui, Ui) {
            var ei;
            const Ri = null === (ei = ci.n[ii]) || void 0 === ei ? void 0 : ei.meta;
            if (!Ri) return !1;
            const Wi = Ri.rootName,
              mi = pu.has(Wi) || uU(ii);
            if (!mi && !Lu.has(Wi) && Wi !== Ju) return !1;
            const [li, Gi] = Mu.g[Ri.rot - 1];
            if (mi && li === -ui && Gi === -Ui) return !0;
            if (Lu.has(Wi)) return li === ui && Gi === Ui;
            const Ii = ci.n[ii].name;
            return (Wi === Ju ? (0, Mu.db)(Ii, li, Gi) : Wi === wu ? [(0, Mu.S)(Ii, li, Gi)] : []).some((ii => {
              let [ei, Ri] = ii;
              return ei === -ui && Ri === -Ui
            }))
          }(ii(ui + Ri, Ui, ei + Wi), Ri, Wi), Gi = ii(ui - Wi, Ui, ei - mi), Ii = iU(Gi) === Ju && ci.n[Gi].meta.rot === Ri, vi = 1 === Mu.c[iU(ii(ui, Ui - 1, ei))] || -1 === Mu.c[iU(ii(ui, Ui + 1, ei))];
          if (vi || Ii || li(-Wi, -mi)) return null;
          const Si = li(-mi, Wi),
            Pi = li(mi, -Wi);
          if (Si === Pi) return null;
          return Si ? "turnLeft" : "turnRight"
        }(ii, ui, Ui, ei, li)))
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = RU, this.rootId = (0, ci.q)(eU.q)
      }
      handles(ii) {
        var ui;
        return (null === (ui = ci.n[ii]) || void 0 === ui ? void 0 : ui.meta.rootId) === this.rootId
      }
      affects(ii) {
        return this.handles(ii)
      }
      shape(ii, ui, Ui, ei, Ri, Wi, mi) {
        const li = WU(Ri);
        return Wi ? (0, ci.q)(lU(li.rot, this.reshapedHalf(ii, ui, Ui, ei, li))) : (0, ci.q)(lU(li.rot, mi ? null : this.placedHalf(ii, ui, Ui, ei, li.rot)))
      }
      placedHalf(ii, ui, Ui, ei, Ri) {
        const [Wi, mi] = UU.d[Ri];
        for (const [li, Gi] of [
            ["right", 1],
            ["left", -1]
          ]) {
          const Ii = ui + Gi * Wi,
            vi = ei + Gi * mi,
            Si = mU(ii, Ii, Ui, vi);
          if (null !== Si && Si.rot === Ri && IU(ii, Ii, Ui, vi, Si)) return li
        }
        return null
      }
      reshapedHalf(ii, ui, Ui, ei, Ri) {
        if (null !== Ri.half && GU(ii, ui, Ui, ei, Ri)) return Ri.half;
        for (const Wi of ["right", "left"]) {
          const [mi, li] = (0, eU.o)(Ri.rot, Wi), Gi = mU(ii, ui + mi, Ui, ei + li);
          if (null !== Gi && Gi.rot === Ri.rot && Gi.half === eU.r[Wi]) return Wi
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = vU.j
      }
      handles(ii) {
        return void 0 !== (0, SU.C)(ii) || 0 !== (0, SU.m)(ii)
      }
      affects(ii) {
        return this.handles(ii)
      }
      shape(ii, ui, Ui, ei, Ri, Wi, mi, li) {
        if (ZU(Ri, (0, SU.m)(Ri), Wi, mi)) return Wi && void 0 !== li && ! function(ii, ui, Ui, ei) {
          return ii.some((ii => {
            let {
              pos: [Ri, Wi, mi]
            } = ii;
            return Wi === Ui && Math.abs(Ri - ui) + Math.abs(mi - ei) <= 1
          }))
        }(li, ui, Ui, ei) ? Ri : this.standingPane(ii, ui, Ui, ei, Ri, Wi, li);
        if (Wi) return zU(ii, ui, Ui, ei, Ri);
        const Gi = (0, SU.c)(Ri);
        return (0, SU.G)(Ri, mi ? Gi : Gi | (0, SU.j)(Ri))
      }
      standingPane(ii, ui, Ui, ei, Ri, Wi, mi) {
        const li = (0, SU.t)(Ri);
        if (void 0 === li) return Ri;
        const Gi = void 0 === (0, SU.C)(Ri),
          Ii = (0, SU.m)(Ri),
          vi = 0 === Ii ? 0 : Ii === PU.m ? (0, SU.p)(Ri) : (0, PU.E)(Ii, 0),
          Si = Wi && void 0 !== mi && !Gi ? function(ii, ui, Ui, ei, Ri, Wi, mi, li) {
            const Gi = (0, SU.w)(Ri),
              Ii = void 0 === Gi ? 0 : (0, PU.E)(Gi, 0);
            if (0 === Ii || (mi & Ii) !== Ii || void 0 !== QU(li, ui, Ui, ei)) return 0;
            const vi = XU(((ui, Ui, ei) => {
              var Ri, Wi;
              return null !== (Ri = null === (Wi = QU(li, ui, Ui, ei)) || void 0 === Wi ? void 0 : Wi.fromBlock) && void 0 !== Ri ? Ri : ii(ui, Ui, ei)
            }), ui, Ui, ei, Wi, mi);
            return (vi & Ii) === Ii ? vi & ~mi : 0
          }(ii, ui, Ui, ei, Ri, li, vi, mi) : 0,
          Pi = XU(ii, ui, Ui, ei, li, vi) & ~Si,
          {
            kind: Di,
            arms: Zi,
            sheet: Xi
          } = (0, PU._)((0, SU.w)(Ri), Pi, function(ii) {
            return (0, SU.m)(ii) === PU.m ? (0, SU.p)(ii) : 0
          }(Ri), function(ii, ui, Ui, ei, Ri) {
            let Wi = 0;
            for (const mi of DU) {
              if (0 === (Ri & 1 << mi)) continue;
              const [li, Gi, Ii] = vU.j[mi], vi = ii(ui + li, Ui + Gi, ei + Ii), Si = (0, SU.m)(vi);
              0 !== Si && (0 === ((Si === PU.m ? (0, SU.p)(vi) : (0, PU.E)(Si, 0)) & 1 << (1 ^ mi)) && (Wi |= 1 << mi))
            }
            return Wi
          }(ii, ui, Ui, ei, vi)),
          Qi = Gi ? 0 : Wi ? (0, SU.g)(Ri) & PU.q : PU.q;
        if (Di === PU.m) return (0, SU.A)(li, Di, Zi | Qi, Xi);
        const zi = 0 !== Si && Di === (0, SU.w)(Ri) ? Zi & Pi : Zi;
        return (0, SU.A)(li, Di, Gi ? 0 : zi | Qi)
      }
    }, new YU.c, new class {
      constructor() {
        this.reshapeOffsets = []
      }
      handles(ii) {
        return null !== sU(ii)
      }
      affects() {
        return !1
      }
      shape(ii, ui, Ui, ei, Ri, Wi, mi) {
        const li = sU(Ri);
        if (Wi || null === li) return Ri;
        const [Gi, Ii] = UU.d[li.rot], vi = sU(ii(ui + Gi, Ui, ei + Ii)), Si = !mi && null !== vi && vi.root === li.root && vi.rot === li.rot && !vi.hingeRight;
        return OU({
          ...li,
          hingeRight: Si
        })
      }
    }];

    function TU(ii) {
      for (const ei of tU) {
        var ui, Ui;
        if (ei.handles(ii)) return null !== (ui = null === (Ui = ei.placedBy) || void 0 === Ui ? void 0 : Ui.call(ei, ii)) && void 0 !== ui ? ui : null
      }
      return null
    }
    const qU = ["Chest", "Loot Chest", "Moonstone Chest"],
      hU = [{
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

    function gU(ii) {
      return hU.find((ui => ui.exactMatch ? ii === ui.name : ii.includes(ui.name)))
    }
    var rU = Ui(42613),
      kU = Ui(171),
      jU = Ui(54297);
    const nU = new Map([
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
      VU = [...rU.c.blockRemoveActionRoots, ...qU, ...fu.f, "Board", "Code Block", "Custom Lobby Block"],
      HU = /^(open|closed|(inner|outer)(Left|Right)|Stacked|books\d+|Roots|\w*GrassRoots|Growing|FreshlyGrown|empty|full|Lit)$/;
    let EU = null;

    function fU() {
      return EU ??= function() {
        const ii = NU(),
          ui = Math.max(...ii.map((ii => ci.n[ii].id))) + 1,
          Ui = new Int32Array(ui),
          ei = new Int32Array(ui),
          Ri = new Uint8Array(ui).fill(1),
          Wi = new Uint8Array(ui),
          mi = new Uint8Array(ui),
          li = new Array(ui).fill("Air"),
          Gi = new Map,
          Ii = ii => {
            let ui = Gi.get(ii);
            return void 0 === ui && (ui = Gi.size + 1, Gi.set(ii, ui)), ui
          },
          vi = new Set(VU);
        for (const Pi of ii) {
          var Si;
          const {
            id: ii,
            meta: ui,
            altActionable: Gi,
            canBePlacedOver: Di
          } = ci.n[Pi];
          Ui[ii] = Ii(yU(Pi));
          const Zi = ui.stairsCorner;
          if (null === Zi) ei[ii] = Ui[ii];
          else {
            const Ui = Zi.endsWith("Right");
            ei[ii] = Ii(`${ui.rootName}|rot${Ui?ui.rot%4+1:ui.rot}|${ui.halfblockPlacement}|${Zi.replace("Right","Left")}`)
          }
          Ri[ii] = Di ? 1 : 0, Wi[ii] = Gi || null !== ui.open || Pi in jU.d || vi.has(ui.rootName) || void 0 !== gU(ui.rootName) ? 1 : 0;
          const {
            rootName: Xi
          } = ui;
          mi[ii] = null !== ui.open || qU.includes(Xi) || Xi.includes("Bookshelf") || Xi.includes("Mailbox") ? 1 : 0, li[ii] = null !== (Si = TU(ii)) && void 0 !== Si ? Si : Xi
        }
        return {
          kinds: Ui,
          shapes: ei,
          empty: Ri,
          inUse: Wi,
          ownAltActionMessage: mi,
          placingItems: li
        }
      }(), EU
    }

    function NU() {
      return Object.keys(ci.n).filter((ii => ci.n[ii].name === ii))
    }

    function yU(ii) {
      var ui;
      const Ui = ci.n[ii],
        {
          rootName: ei,
          rot: Ri
        } = Ui.meta,
        Wi = (0, SU.C)(Ui.id);
      if (0 !== (0, SU.c)(Ui.id)) {
        if (void 0 !== Wi && Wi !== Ui.id) return yU(ci.n[Wi].name)
      } else if (void 0 !== Wi || 0 !== (0, SU.m)(Ui.id)) return ei;
      const [, ...mi] = (null !== (ui = Ui.rootMetaDesc) && void 0 !== ui ? ui : ii).split("|"), li = mi.filter((ii => !("meta" === ii || HU.test(ii) || (0, yu.w)(Ui) && /^[nesw]+$/.test(ii) || fu.f.includes(ei) && /^[lrud]+$/.test(ii) || kU.s.includes(ei) && /^(left|right)$/.test(ii))));
      return [ei, ...li].map((ii => "fenceGate" === Ui.model && ii === `rot${Ri}` ? "rot" + ((Ri - 1) % 2 + 1) : ii)).join("|")
    }

    function KU(ii, ui) {
      const {
        kinds: Ui,
        shapes: ei
      } = fU();
      return Ui[ii] === Ui[ui] || ei[ii] === ei[ui]
    }

    function cU(ii) {
      return 1 === fU().empty[ii]
    }

    function oU(ii) {
      return fU().placingItems[ii]
    }

    function FU(ii) {
      return nU.get(ci.n[ii].meta.rootName)
    }
    var xU = Ui(65860),
      aU = Ui(914);
    class AU {
      constructor(ii) {
        this.api = ii, this.chunks = [], this.versions = [], this.lastCheckMs = -1 / 0
      }
      watch(ii) {
        const ui = aU.e.HS;
        this.chunks = [];
        for (let Ui = 0; Ui < ii.length; Ui += 3) {
          const ei = Math.floor(ii[Ui] / ui),
            Ri = Math.floor(ii[Ui + 1] / ui),
            Wi = Math.floor(ii[Ui + 2] / ui);
          this.watches(ei, Ri, Wi) || this.chunks.push(ei, Ri, Wi)
        }
        this.versions = [], this.lastCheckMs = -1 / 0, this.changed()
      }
      changed() {
        const ii = performance.now();
        if (ii - this.lastCheckMs < 100) return !1;
        this.lastCheckMs = ii;
        let ui = !1;
        for (let Ui = 0; Ui < this.chunks.length; Ui += 3) {
          const ii = this.api.getChunkVersion(this.chunks[Ui], this.chunks[Ui + 1], this.chunks[Ui + 2]);
          this.versions[Ui / 3] !== ii && (this.versions[Ui / 3] = ii, ui = !0)
        }
        return ui
      }
      watches(ii, ui, Ui) {
        for (let ei = 0; ei < this.chunks.length; ei += 3)
          if (this.chunks[ei] === ii && this.chunks[ei + 1] === ui && this.chunks[ei + 2] === Ui) return !0;
        return !1
      }
    }
    var MU = Ui(65852);

    function bU(ii, ui, Ui, ei, Ri) {
      if (!ii.isBlockInLoadedChunk(ui, ei - 6, Ui) || !ii.isBlockInLoadedChunk(ui, ei + 6 + Ri, Ui) || !ii.canModifyBlockAt(ui, ei, Ui)) return NaN;
      let Wi = ei - 1;
      if (0 !== ii.getBlockId(ui, Wi, Ui)) {
        for (; Wi < ei + 6 && 0 !== ii.getBlockId(ui, Wi + 1, Ui);) Wi++;
        return Wi
      }
      for (; Wi > ei - 6;)
        if (Wi--, 0 !== ii.getBlockId(ui, Wi, Ui)) return Wi;
      return NaN
    }

    function JU(ii, ui, Ui, ei, Ri) {
      let Wi = 0;
      for (let mi = ei + 1; mi <= ei + Ri; mi++) 0 !== ii.getBlockId(ui, mi, Ui) && Wi++;
      return Wi
    }

    function wU(ii) {
      const ui = new Map;
      for (const mi of ii) {
        var Ui;
        if (Number.isNaN(mi)) return null;
        ui.set(mi, (null !== (Ui = ui.get(mi)) && void 0 !== Ui ? Ui : 0) + 1)
      }
      let ei = NaN,
        Ri = 0;
      for (const [mi, li] of ui)(li > Ri || li === Ri && mi < ei) && (ei = mi, Ri = li);
      let Wi = 0;
      for (const mi of ii) Wi += Math.abs(mi - ei);
      return Wi
    }

    function BU(ii, ui, Ui, ei) {
      const {
        eye: Ri,
        forward: Wi,
        tanHalfFovX: mi,
        tanHalfFovY: li
      } = ii, [Gi, Ii] = function(ii) {
        let [ui, Ui, ei] = ii;
        const Ri = Math.hypot(ui, ei),
          [Wi, mi] = [ei / Ri, -ui / Ri];
        return [
          [Wi, 0, mi],
          [Ui * mi, ei * Wi - ui * mi, -Ui * Wi]
        ]
      }(Wi), [vi, Si] = [ui * mi, Ui * li], Pi = Wi[0] + vi * Gi[0] + Si * Ii[0], Di = Wi[1] + Si * Ii[1], Zi = Wi[2] + vi * Gi[2] + Si * Ii[2], Xi = (ei - Ri[1]) / Di;
      return Xi > 0 && Xi < 1 / 0 ? [Ri[0] + Xi * Pi, Ri[2] + Xi * Zi] : null
    }
    const pU = "plotsBlueprintPlacementChanged",
      LU = {
        size: .9,
        alpha: .2,
        crossed: !1
      };
    class CU {
      constructor(ii, ui) {
        this.api = ii, this.localPlayerId = ui, this.placing = null, this.view = null, this.camera = {
          eye: [0, 0, 0],
          forward: [0, 0, 1],
          tanHalfFovX: 1,
          tanHalfFovY: 1
        }, this.chunkWatch = void 0, this.meshes = void 0, this.start = ii => {
          var ui, Ui, ei, Wi;
          const mi = null !== (ui = null === (Ui = this.placing) || void 0 === Ui ? void 0 : Ui.rotation) && void 0 !== ui ? ui : 0,
            {
              size: li
            } = Iu(ii, mi),
            Gi = this.api.bY(this.localPlayerId),
            [Ii, vi] = null !== (ei = null !== (Wi = function(ii, ui, Ui, ei) {
              const [Ri, Wi, mi] = ui, [li, Gi, Ii] = [Math.floor(Ui[0]), Math.floor(Ui[1]), Math.floor(Ui[2])], vi = 6 + Math.max(Ri, mi) / 2, [Si, Pi] = [Math.ceil(vi + Ri / 2), Math.ceil(vi + mi / 2)], [Di, Zi] = [li - Si, Ii - Pi], [Xi, Qi] = [2 * Si + 1, 2 * Pi + 1], zi = new Float64Array(Xi * Qi), Yi = new Uint16Array(Xi * Qi);
              for (let Ti = 0; Ti < Xi; Ti++)
                for (let ui = 0; ui < Qi; ui++) {
                  const Ui = bU(ii, Di + Ti, Zi + ui, Gi, Wi);
                  zi[Ti * Qi + ui] = Ui, Number.isNaN(Ui) || (Yi[Ti * Qi + ui] = JU(ii, Di + Ti, Zi + ui, Ui, Wi))
                }
              const di = Math.hypot(ei[0], ei[2]),
                si = [];
              let Oi = null,
                ti = 1 / 0;
              for (let Ti = 0; Ti + Ri <= Xi; Ti++)
                for (let ii = 0; ii + mi <= Qi; ii++) {
                  const [ui, Wi] = [Di + Ti, Zi + ii], [Gi, Si] = [ui + Ri / 2 - Ui[0], Wi + mi / 2 - Ui[2]], Pi = Math.hypot(Gi, Si);
                  if (Pi > vi || li >= ui - 2 && li < ui + Ri + 2 && Ii >= Wi - 2 && Ii < Wi + mi + 2) continue;
                  si.length = 0;
                  let Xi = 0;
                  for (let Ui = 0; Ui < Ri; Ui++)
                    for (let ui = 0; ui < mi; ui++) si.push(zi[(Ti + Ui) * Qi + ii + ui]), Xi += Yi[(Ti + Ui) * Qi + ii + ui];
                  const qi = wU(si);
                  if (null === qi) continue;
                  const gi = Pi + 3 * (qi + Xi) + (1 - (0 === di ? 1 : (Gi * ei[0] + Si * ei[2]) / (Pi * di))) / 2 * 6;
                  gi < ti && (ti = gi, Oi = [ui, Wi])
                }
              return Oi
            }(this.api, li, Gi, this.camera.forward)) && void 0 !== Wi ? Wi : this.cornerOnTarget(li)) && void 0 !== ei ? ei : [Math.floor(Gi[0]) + 2, Math.floor(Gi[2])];
          this.placing = {
            id: ii,
            rotation: mi,
            corner: [Ii, this.playerLevel(), vi],
            sent: null,
            refusals: 0,
            hover: null,
            drag: null,
            moved: !1,
            stillSinceMs: performance.now()
          }, this.update(), this.api.sendMessageToServer(Ri, {
            plotsBlueprintAction: "plotsPreview"
          })
        }, this.rotate = () => {
          const {
            id: ii,
            rotation: ui,
            corner: Ui
          } = this.placing, Ri = ei[(ei.indexOf(ui) + 1) % ei.length], [Wi, , mi] = Iu(ii, ui).size, [li, , Gi] = Iu(ii, Ri).size;
          this.moveTo(Ui[0] + Math.floor(Wi / 2) - Math.floor(li / 2), Ui[2] + Math.floor(mi / 2) - Math.floor(Gi / 2), Ri)
        }, this.hoverAt = (ii, ui) => {
          this.placing.hover = [ii, ui], this.moveCentreTo(this.camera, ii, ui)
        }, this.endHover = () => {
          this.placing.hover = null
        }, this.beginDrag = (ii, ui) => {
          const Ui = this.placing,
            {
              eye: ei,
              forward: Ri,
              tanHalfFovX: Wi,
              tanHalfFovY: mi
            } = this.camera,
            li = {
              eye: [ei[0], ei[1], ei[2]],
              forward: [Ri[0], Ri[1], Ri[2]],
              tanHalfFovX: Wi,
              tanHalfFovY: mi
            },
            Gi = Ui.corner[1],
            Ii = BU(li, ii, ui, Gi);
          Ui.hover = null, Ui.drag = Ii && {
            view: li,
            ground: Ii,
            corner: [Ui.corner[0], Ui.corner[2]],
            level: Gi
          }
        }, this.dragTo = (ii, ui) => {
          const Ui = this.placing.drag,
            ei = Ui && BU(Ui.view, ii, ui, Ui.level);
          null !== Ui && null !== ei && this.moveTo(Ui.corner[0] + Math.round(ei[0] - Ui.ground[0]), Ui.corner[1] + Math.round(ei[1] - Ui.ground[1]))
        }, this.endDrag = () => {
          this.placing.drag = null
        }, this.tap = () => {
          const ii = this.view;
          ii.waiting || (ii.blocked ? this.dS({
            ...ii,
            refusals: ++this.placing.refusals
          }) : this.build())
        }, this.build = () => {
          const ii = this.placing,
            {
              id: ui,
              rotation: Ui,
              corner: ei
            } = ii;
          this.api.sendMessageToServer(Ri, {
            plotsBlueprintAction: "plotsPlace",
            plotsBlueprintId: ui,
            plotsCornerX: ei[0],
            plotsCornerY: ei[1],
            plotsCornerZ: ei[2],
            plotsRotation: Ui
          }), ii.sent = {
            atMs: performance.now(),
            corner: [...ei],
            rotation: Ui,
            timedOut: !1
          }, this.update()
        }, this.stop = () => {
          null !== this.placing && (this.close(), this.api.sendMessageToServer(Ri, {
            plotsBlueprintAction: "plotsPreviewOff"
          }))
        }, this.chunkWatch = new AU(ii), this.meshes = new MU.o(ii)
      }
      getView() {
        return this.view
      }
      xS() {
        const ii = this.placing;
        null !== ii && (null !== ii.sent && !ii.sent.timedOut && performance.now() - ii.sent.atMs > Eu.d ? (ii.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(ii) || this.chunkWatch.changed() || this.view.settled !== ie(ii, this.view.blocked)) && this.update())
      }
      afterRender(ii) {
        ! function(ii, ui) {
          for (let Ui = 0; Ui < 3; Ui++) ui.eye[Ui] = ii.cameraPosition[Ui], ui.forward[Ui] = ii.cameraDirection[Ui];
          ui.tanHalfFovX = ii.tanHalfFovX, ui.tanHalfFovY = ii.tanHalfFovY
        }(ii, this.camera);
        const ui = this.placing;
        null !== ui && null !== ui.hover && this.moveCentreTo(this.camera, ui.hover[0], ui.hover[1])
      }
      oS(ii) {
        const ui = this.placing;
        if (null === ui || null === ui.sent || "active" !== ii[0]) return;
        const {
          sent: Ui
        } = ui, [, ei, Ri, Wi, mi, li, Gi] = ii;
        Ri && ei === ui.id && Gi === Ui.rotation && Wi === Ui.corner[0] && mi === Ui.corner[1] && li === Ui.corner[2] && this.close()
      }
      endFromServer() {
        null !== this.placing && this.close()
      }
      dispose() {
        this.meshes.dispose()
      }
      cornerOnTarget(ii) {
        let [ui, , Ui] = ii;
        const ei = this.api.getTargetedBlock();
        if (null === ei) return null;
        const [Ri, , Wi] = ei.position;
        return [Ri - Math.floor(ui / 2), Wi - Math.floor(Ui / 2)]
      }
      playerLevel() {
        var ii;
        const [ui, Ui, ei] = this.api.bY(this.localPlayerId);
        if (null !== (ii = this.api.getLocalPlayerMovement()) && void 0 !== ii && ii.onGround) return Math.ceil(Ui - .01);
        const [Ri, Wi, mi] = [Math.floor(ui), Math.floor(Ui), Math.floor(ei)];
        for (let li = Wi; li >= Wi - 2; li--)
          if (this.api.isSolidToPlayerBlockId(this.api.getBlockId(Ri, li, mi))) return li + 1;
        return Wi
      }
      followPlayerLevel(ii) {
        if (ue(ii)) return !1;
        const ui = this.playerLevel();
        return ui !== ii.corner[1] && (ii.corner[1] = ui, !0)
      }
      moveCentreTo(ii, ui, Ui) {
        const ei = this.placing,
          Ri = BU(ii, ui, Ui, ei.corner[1]);
        if (null !== Ri) {
          const [ii, , ui] = Iu(ei.id, ei.rotation).size;
          this.moveTo(Math.round(Ri[0] - ii / 2), Math.round(Ri[1] - ui / 2))
        }
      }
      moveTo(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const ei = this.placing;
        if (ue(ei)) return;
        const [Ri, Wi, mi] = ei.corner;
        if (this.centreOnPlot(Ri, mi) && !this.centreOnPlot(ii, ui, Ui))
          if (this.centreOnPlot(ii, mi, Ui)) ui = mi;
          else {
            if (!this.centreOnPlot(Ri, ui, Ui)) return;
            ii = Ri
          } ii === Ri && ui === mi && Ui === ei.rotation || (ei.rotation = Ui, ei.corner = [ii, Wi, ui], ei.moved = !0, ei.stillSinceMs = performance.now(), this.update())
      }
      centreOnPlot(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const {
          id: ei,
          corner: Ri
        } = this.placing, [Wi, , mi] = Iu(ei, Ui).size;
        return this.api.canModifyBlockAt(ii + Math.floor(Wi / 2), Ri[1], ui + Math.floor(mi / 2))
      }
      close() {
        this.placing = null, this.meshes.dispose(), this.dS(null)
      }
      update() {
        const {
          id: ii,
          rotation: ui,
          corner: Ui,
          refusals: ei
        } = this.placing, Ri = new MU.n, Wi = [];
        let mi = !1,
          li = 0;
        for (const {
            offset: Si,
            block: Pi
          }
          of Iu(ii, ui).cells) {
          const [ii, ui, ei] = [Ui[0] + Si[0], Ui[1] + Si[1], Ui[2] + Si[2]];
          Wi.push(ii, ui, ei);
          const Gi = !this.api.canModifyBlockAt(ii, ui, ei),
            Ii = this.api.getBlockId(ii, ui, ei),
            vi = !cU(Ii) && !KU(this.api.blockNameToBlockId(Pi), Ii);
          mi ||= Gi, li += vi ? 1 : 0, Gi || vi ? Ri.add(ii, ui, ei, MU.g, MU.c) : Ri.add(ii, ui, ei, FU(Pi), LU, (0, xU.i)(Pi))
        }
        this.chunkWatch.watch(Wi), this.meshes.show(Ri.toArray());
        const Gi = this.view,
          Ii = ue(this.placing),
          vi = ie(this.placing, mi);
        (null === Gi || void 0 === Gi ? void 0 : Gi.id) === ii && Gi.blocked === mi && Gi.toClear === li && Gi.waiting === Ii && Gi.refusals === ei && Gi.settled === vi || this.dS({
          id: ii,
          blocked: mi,
          toClear: li,
          waiting: Ii,
          refusals: ei,
          settled: vi
        })
      }
      dS(ii) {
        this.view = ii, Ti.h.dS(pU, ii, !0)
      }
    }

    function ie(ii, ui) {
      let {
        moved: Ui,
        stillSinceMs: ei
      } = ii;
      return !ui && performance.now() - ei >= (Ui ? 1500 : 6e3)
    }

    function ue(ii) {
      let {
        sent: ui
      } = ii;
      return null !== ui && !ui.timedOut
    }
    var Ue = Ui(7288);
    class ee {
      constructor(ii) {
        this.placement = ii, this.press = null
      }
      down(ii) {
        if (null !== this.press) return !1;
        const {
          id: ui,
          mouse: Ui,
          x: ei,
          y: Ri,
          atMs: Wi
        } = ii;
        return this.press = {
          id: ui,
          mouse: Ui,
          x: ei,
          y: Ri,
          atMs: Wi,
          moved: !1
        }, Ui || this.placement.beginDrag(ii.ndcX, ii.ndcY), !0
      }
      move(ii) {
        const ui = this.press;
        null !== ui && ui.id === ii.id && (ui.moved ||= Math.hypot(ii.x - ui.x, ii.y - ui.y) > 8), ii.mouse ? this.placement.hoverAt(ii.ndcX, ii.ndcY) : (null === ui || void 0 === ui ? void 0 : ui.id) === ii.id && this.placement.dragTo(ii.ndcX, ii.ndcY)
      }
      up(ii) {
        const ui = this.press;
        (null === ui || void 0 === ui ? void 0 : ui.id) === ii.id && (this.move(ii), this.end(), !ui.moved && (ui.mouse || ii.atMs - ui.atMs <= 250) && this.placement.tap())
      }
      cancel(ii) {
        var ui;
        (null === (ui = this.press) || void 0 === ui ? void 0 : ui.id) === ii && this.end()
      }
      leave(ii) {
        let {
          id: ui,
          mouse: Ui
        } = ii;
        Ui && this.placement.endHover(), this.cancel(ui)
      }
      end() {
        this.press.mouse || this.placement.endDrag(), this.press = null
      }
    }
    const Re = "PlotsPlacementLayer";

    function We(ii) {
      let {
        placement: ui
      } = ii;
      return null === (0, Gi.i)(pU, ui.getView()) ? null : (0, Ni.jsx)(me, {
        placement: ui
      })
    }

    function me(ii) {
      let {
        placement: ui
      } = ii;
      (0, Ue.b)(!0, !0, Re);
      const Ui = (0, Wi.useMemo)((() => new ee(ui)), [ui]);
      return (0, Ni.jsx)("div", {
        className: "PlotsPlacementLayer",
        onPointerDown: ii => {
          "mouse" === ii.pointerType && 0 !== ii.button || !Ui.down(le(ii)) || ii.currentTarget.setPointerCapture(ii.pointerId)
        },
        onPointerMove: ii => {
          Ui.move(le(ii))
        },
        onPointerUp: ii => {
          Ui.up(le(ii))
        },
        onPointerCancel: ii => {
          Ui.cancel(ii.pointerId)
        },
        onLostPointerCapture: ii => {
          Ui.cancel(ii.pointerId)
        },
        onPointerLeave: ii => {
          Ui.leave(le(ii))
        },
        "aria-hidden": !0
      })
    }

    function le(ii) {
      const {
        left: ui,
        top: Ui,
        width: ei,
        height: Ri
      } = ii.currentTarget.getBoundingClientRect();
      return {
        id: ii.pointerId,
        mouse: "mouse" === ii.pointerType,
        x: ii.clientX,
        y: ii.clientY,
        ndcX: (ii.clientX - ui) / ei * 2 - 1,
        ndcY: 1 - (ii.clientY - Ui) / Ri * 2,
        atMs: ii.timeStamp
      }
    }

    function Ge() {
      return (0, Vu.u)().some((ii => ii !== Vu.f && ii !== Re))
    }
    const Ie = 2500;

    function ve(ii) {
      let {
        hud: ui,
        guide: Ui,
        tracker: ei,
        placement: Ri,
        children: mi
      } = ii;
      const {
        t: Si
      } = (0, vi.H)(), {
        isTouchScreen: Pi
      } = (0, li.j)(["isTouchScreen"]), Di = (0, Gi.i)(Xu, ui.getGuide()), Zi = (0, Gi.i)(Zu, ui.getPlot()), Xi = (0, Gi.i)(vu, ei.get()), Qi = function(ii) {
        const {
          loadingOverlayVisible: ui
        } = (0, li.j)(["loadingOverlayVisible"]), Ui = (0, ju.l)(), ei = (0, Hu.c)(), [Ri, mi] = (0, Wi.useState)(Ge);
        (0, Wi.useEffect)((() => {
          const ii = () => {
            mi(Ge())
          };
          ii();
          const ui = (0, Vu.r)(ii),
            Ui = (0, Vu.n)(ii);
          return () => {
            ui(), Ui()
          }
        }), []);
        const Ii = (0, Gi.i)(pU, ii.getView()),
          vi = "clientGame" === (0, nu.w)(Ui);
        return {
          hudHidden: ei || ui,
          journalOpen: vi,
          covered: Ri || Ui.length > 0 && !vi,
          placing: null === Ii ? null : Ii.settled ? "placeBuild" : "placeSpot"
        }
      }(Ri), zi = function(ii, ui, Ui) {
        return "none" === ii[0] || Ui.hudHidden || Ui.journalOpen || Ui.covered ? null : null !== Ui.placing ? Ui.placing : null !== ui ? "build" : "choose" === ii[1] ? "openJournal" : null
      }(Di, null === Xi ? null : Xi.id, Qi), Yi = function() {
        const [ii, ui] = (0, Wi.useState)(null), [Ui, ei] = (0, Wi.useState)(!1);
        return (0, Gi.h)(Qu, (() => {
          ui(performance.now())
        })), (0, Wi.useEffect)((() => {
          if (null === ii) return;
          const ui = window.setTimeout((() => {
              ei(!0)
            }), Ie),
            Ui = window.setTimeout((() => {
              ei(!1)
            }), 7500);
          return () => {
            window.clearTimeout(ui), window.clearTimeout(Ui)
          }
        }), [ii]), Ui
      }() && !Qi.hudHidden && !Qi.covered && !Qi.journalOpen && null === Qi.placing, [di, si] = (0, Wi.useState)(!1);
      (0, Wi.useEffect)((() => {
        Qi.journalOpen && si(!0)
      }), [Qi.journalOpen]);
      const [Oi, Ti] = (0, Wi.useState)(null), [qi, gi] = (0, Wi.useState)(null), [ri, ki] = (0, Wi.useState)(null), ji = (0, Wi.useMemo)((() => ({
        hint: zi,
        journalRef: Ti,
        placementCardRef: gi,
        buildRef: ki
      })), [zi]), ni = "plot" === Zi[0] && "own" === Zi[5], Vi = Pi && !di && ni ? {
        onSkip: Ui.skip
      } : null;
      return (0, Ni.jsxs)(ti.Provider, {
        value: ji,
        children: [mi, "openJournal" === zi && null !== Oi && (0, Ni.jsx)(Tu, {
          target: Oi,
          placement: "left",
          spotlight: Vi,
          children: Pi ? Si("plotsGame:guideOpenJournal") : Si("plotsGame:guideOpenJournalKeys", {
            key: (0, Ii.m)(yi)
          })
        }), "placeSpot" === zi && null !== qi && (0, Ni.jsxs)(Ni.Fragment, {
          children: [Pi && (0, Ni.jsx)(ku, {}), (0, Ni.jsx)(Tu, {
            target: qi,
            placement: "top",
            children: Si(Pi ? "plotsGame:guidePlaceSpotTouch" : "plotsGame:guidePlaceSpotMouse")
          })]
        }), "placeBuild" === zi && null !== ri && null !== qi && (0, Ni.jsx)(Tu, {
          target: Pi ? ri : qi,
          placement: "top",
          children: Si(Pi ? "plotsGame:guidePlaceBuildTouch" : "plotsGame:guidePlaceBuildMouse")
        }), "build" === zi && null !== Xi && (0, Ni.jsx)(gu, {
          progress: Xi,
          guide: Ui
        }), Yi && null !== Oi && (0, Ni.jsx)(Tu, {
          target: Oi,
          placement: "left",
          children: Si("plotsGame:guideMoreBuilds")
        })]
      })
    }
    var Se = Ui(65478),
      Pe = Ui(65484);
    class De {
      constructor(ii, ui, Ui) {
        this.api = ii, this.localPlayerId = ui, this.nextCell = Ui, this.hand = null, this.skip = () => {
          this.api.sendMessageToServer("plotsGuideSkip", null)
        }, this.bindHand = ii => {
          this.hand = ii
        }
      }
      afterRender(ii) {
        const ui = this.hand;
        if (null === ui) return;
        const Ui = this.nextCell.get();
        if (null === Ui) return void(0, Se.c)(ui, !0);
        const ei = (0, Pe.d)(ui, ii, this.api.getPositionView(this.localPlayerId), Ui, 1, 40);
        null !== ei && (0, Se.b)(ui, Math.round(100 * ei.x) / 100, Math.round(100 * ei.y) / 100)
      }
    }
    var Ze = Ui(1939),
      Xe = Ui(7291),
      Qe = Ui(1148);
    const ze = {
        farm_hut: Ui.p + "static/media/farm_hut.6896d8a2c96c4aa7f2fd.webp",
        farm_house: Ui.p + "static/media/farm_house.cec7df65d0fe7e2bda7f.webp",
        farm_barn: Ui.p + "static/media/farm_barn.be0d2b53d8dee46c2a20.webp",
        rusticHome_tent: Ui.p + "static/media/rusticHome_tent.e0c857b94eb15660ffce.webp",
        rusticHome_cabin: Ui.p + "static/media/rusticHome_cabin.d6d2030fc12c0f2f3bdd.webp",
        rusticHome_house: Ui.p + "static/media/rusticHome_house.4e3af79cf97326dfd0f6.webp",
        market_stand: Ui.p + "static/media/market_stand.945ed55a5fced389f3f2.webp",
        market_stall: Ui.p + "static/media/market_stall.9a562807f9dff591618a.webp",
        market_shop: Ui.p + "static/media/market_shop.190d8a0a0ea37a0db19e.webp",
        castle_wall: Ui.p + "static/media/castle_wall.a836dd2c0361ad566caa.webp",
        castle_gate: Ui.p + "static/media/castle_gate.84f01ebbd69b2fa991ce.webp",
        castle_tower: Ui.p + "static/media/castle_tower.f93382e3a0eeb3089817.webp"
      },
      Ye = ["plotsGame:guideEffortQuick", "plotsGame:guideEffortMedium", "plotsGame:guideEffortBigger"],
      de = ["market_stand", "rusticHome_tent", "farm_hut"].map((ii => ({
        id: ii,
        blocks: Iu(ii, 0).cells.length
      }))).sort(((ii, ui) => ii.blocks - ui.blocks)).map(((ii, ui) => ({
        ...ii,
        effortKey: Ye[ui]
      })));

    function se(ii) {
      let {
        onBuild: ui
      } = ii;
      const {
        t: Ui
      } = (0, vi.H)();
      return (0, Ni.jsx)("div", {
        className: "PlotsJournalBookPages PlotsGuideChooserCover",
        children: (0, Ni.jsxs)("div", {
          className: "PlotsGuideChooser",
          children: [(0, Ni.jsx)("h3", {
            className: "PlotsGuideChooserTitle",
            children: Ui("plotsGame:guidePickTitle")
          }), (0, Ni.jsxs)("p", {
            className: "PlotsGuideChooserNote",
            children: [(0, Ni.jsx)("img", {
              src: du,
              alt: "",
              draggable: !1
            }), Ui("plotsGame:guidePickNote")]
          }), (0, Ni.jsx)("div", {
            className: "PlotsGuideChooserStarters",
            children: de.map((ii => {
              let {
                id: ei,
                blocks: Ri,
                effortKey: Wi
              } = ii;
              return (0, Ni.jsxs)("article", {
                className: "PlotsGuideStarter",
                children: [(0, Ni.jsx)("button", {
                  type: "button",
                  className: "PlotsGuideStarterSketch",
                  tabIndex: -1,
                  "aria-hidden": !0,
                  "data-pad-ignore": !0,
                  onClick: () => {
                    ui(ei)
                  },
                  children: (0, Ni.jsx)("img", {
                    src: ze[ei],
                    alt: "",
                    draggable: !1
                  })
                }), (0, Ni.jsxs)("div", {
                  className: "PlotsGuideStarterInfo",
                  children: [(0, Ni.jsxs)("span", {
                    className: "PlotsGuideStarterText",
                    children: [(0, Ni.jsx)("span", {
                      className: "PlotsGuideStarterName",
                      children: Ui(ki(ei).displayName.translationKey)
                    }), (0, Ni.jsx)("span", {
                      className: "PlotsGuideStarterEffort",
                      children: Ui(Wi)
                    }), (0, Ni.jsx)("span", {
                      className: "PlotsGuideStarterBlocks",
                      children: Ui("plotsGame:journalBlocks", {
                        blocks: String(Ri)
                      })
                    })]
                  }), (0, Ni.jsx)(Ze.j, {
                    onClick: () => {
                      ui(ei)
                    },
                    children: Ui("plotsGame:placementBuild")
                  })]
                })]
              }, ei)
            }))
          })]
        })
      })
    }

    function Oe(ii) {
      let {
        direction: ui,
        disabled: Ui,
        onTurn: ei
      } = ii;
      const {
        t: Ri
      } = (0, vi.H)();
      return (0, Ni.jsx)("div", {
        className: Pi()("PlotsJournalArrow", ui),
        children: (0, Ni.jsx)(Ze.e, {
          disabled: Ui,
          ariaLabel: Ri("Forward" === ui ? "plotsGame:journalNextPage" : "plotsGame:journalPreviousPage"),
          onClick: () => {
            ei(ui)
          },
          children: (0, Ni.jsx)(Qi.e, {
            name: "angle-up"
          })
        })
      })
    }
    var te = Ui(6043);
    const Te = {
      small: "plotsGame:journalTierSmall",
      medium: "plotsGame:journalTierMedium",
      large: "plotsGame:journalTierLarge"
    };

    function qe(ii) {
      let {
        page: ui,
        building: Ui,
        onBuild: ei,
        onPutAway: Ri
      } = ii;
      const {
        t: Wi
      } = (0, vi.H)(), {
        displayName: mi,
        tier: li
      } = ki(ui.id), Gi = Iu(ui.id, 0).cells.length, Ii = "locked" === ui.state, Si = Ui ? Ze.e : Ze.j;
      return (0, Ni.jsxs)("article", {
        className: Pi()("PlotsJournalPage", {
          Locked: Ii
        }),
        children: [(0, Ni.jsx)("h3", {
          className: "PlotsJournalPageName",
          children: Wi(mi.translationKey)
        }), (0, Ni.jsxs)("div", {
          className: "PlotsJournalPageMeta",
          children: [Wi(Te[li]), " \xb7 ", Wi("plotsGame:journalBlocks", {
            blocks: String(Gi)
          })]
        }), (0, Ni.jsxs)("div", {
          className: "PlotsJournalSketch",
          children: [ri.map((ii => (0, Ni.jsx)("img", {
            className: Pi()({
              Shown: ii === ui.id
            }),
            src: ze[ii],
            alt: "",
            draggable: !1
          }, ii))), "completed" === ui.state && (0, Ni.jsx)("span", {
            className: "PlotsJournalStamp",
            children: Wi("plotsGame:journalBuilt")
          }), Ii && (0, Ni.jsx)("span", {
            className: "PlotsJournalLock",
            children: (0, Ni.jsx)(Qi.e, {
              name: "lock"
            })
          })]
        }), null !== ui.note && (0, Ni.jsx)("p", {
          className: "PlotsJournalNote",
          children: Wi(ui.note)
        }), (0, Ni.jsxs)("div", {
          className: "PlotsJournalPageAction",
          children: ["locked" === ui.state && (0, Ni.jsx)("p", {
            className: "PlotsJournalHint",
            children: Wi("plotsGame:journalLocked", {
              name: Wi(ki(ui.unlockedBy).displayName.translationKey)
            })
          }), ui.active && (0, Ni.jsxs)(Ni.Fragment, {
            children: [(0, Ni.jsx)("p", {
              className: "PlotsJournalHint Building",
              children: Wi("plotsGame:journalBuilding")
            }), (0, Ni.jsx)(Ze.f, {
              onClick: Ri,
              children: Wi("plotsGame:journalPutAway")
            })]
          }), !Ii && !ui.active && (0, Ni.jsx)(Si, {
            onClick: () => {
              ei(ui.id)
            },
            children: Wi("plotsGame:placementBuild")
          })]
        })]
      })
    }

    function he(ii) {
      let {
        className: ui,
        page: Ui,
        hidden: ei,
        building: Ri,
        journal: mi
      } = ii;
      const li = (0, Wi.useRef)(null);
      return (0, te.d)(li, ei), (0, Ni.jsxs)("div", {
        ref: li,
        className: Pi()("PlotsJournalSide", ui),
        children: [void 0 !== Ui && (0, Ni.jsx)(qe, {
          page: Ui,
          building: Ri,
          onBuild: mi.build,
          onPutAway: mi.putAway
        }), void 0 === Ui && (0, Ni.jsx)("div", {
          className: "PlotsJournalPage"
        })]
      })
    }
    var ge = Ui(2573);

    function re(ii) {
      return Math.cos((0, ge.j)(ii))
    }

    function ke(ii) {
      return (0, ge.u)(Math.acos(kU.c.clamp(ii, -1, 1)))
    }

    function je(ii, ui, Ui, ei, Ri) {
      const Wi = Math.abs(ui - ii),
        mi = (0, ge.u)(Ri / (Ui * Math.abs(Math.sin((0, ge.j)(ii))))),
        li = 450 * Math.min(1, Wi / ei),
        Gi = mi > 0 ? 3 * Wi / mi : 1 / 0;
      return Math.round(Math.max(120, Math.min(li, Gi)))
    }
    class ne {
      constructor() {
        this.samples = []
      }
      add(ii, ui) {
        for (this.samples.push({
            x: ii,
            at: ui
          }); ui - this.samples[0].at > 100;) this.samples.shift()
      }
      get() {
        const ii = this.samples[0],
          ui = this.samples[this.samples.length - 1];
        return ui.at > ii.at ? (ui.x - ii.x) / (ui.at - ii.at) : 0
      }
    }
    var Ve = Ui(4800);

    function He(ii) {
      return ke(new DOMMatrixReadOnly(getComputedStyle(ii).transform).m11)
    }

    function Ee(ii, ui) {
      ii.style.transform = `rotateY(${-ui}deg)`, ii.classList.add("Turning")
    }

    function fe(ii, ui, Ui) {
      const [ei, Ri] = (0, Wi.useState)(Ui), mi = (0, Wi.useRef)(null), li = (0, Wi.useRef)(null), Gi = (0, Wi.useRef)({
        Forward: null,
        Back: null
      }), Ii = ui ? 2 : 1, vi = ui ? 180 : 90, Si = ei - ei % Ii, Pi = Si > 0, Di = Si + Ii < ii, Zi = (0, Wi.useCallback)((() => {
        const ii = li.current;
        return null === ii ? Si : (li.current = null, ii.animation.cancel(), (ui = Gi.current[ii.direction]).style.transform = "", ui.classList.remove("Turning"), null === ii.next ? Si : (Ri(ii.next), ii.next));
        var ui
      }), [Si]), Xi = (0, Wi.useCallback)(((ii, ui, Ui, ei) => {
        const Ri = Gi.current[ii],
          Wi = He(Ri),
          mi = ui === ("Forward" === ii) ? vi : 0;
        Ee(Ri, mi);
        const Si = Ri.animate([{
          transform: `rotateY(${-Wi}deg)`
        }, {
          transform: `rotateY(${-mi}deg)`
        }], {
          duration: (0, Ve.e)() ? 0 : je(Wi, mi, Ri.offsetWidth, vi, mi > Wi ? -Ui : Ui),
          easing: "cubic-bezier(0.25, 0.75, 0.5, 1)"
        });
        li.current = {
          direction: ii,
          animation: Si,
          next: ui ? ei + ("Forward" === ii ? Ii : -Ii) : null
        }, Si.onfinish = () => {
          var ii;
          (null === (ii = li.current) || void 0 === ii ? void 0 : ii.animation) === Si && Zi()
        }
      }), [Ii, vi, Zi]), Qi = (0, Wi.useCallback)((ui => {
        if (null !== mi.current) return;
        const Ui = Zi();
        ("Forward" === ui ? Ui + Ii < ii : Ui > 0) && Xi(ui, !0, 0, Ui)
      }), [Zi, Xi, Ii, ii]);
      (0, Wi.useEffect)((() => () => {
        var ii;
        null === (ii = li.current) || void 0 === ii || ii.animation.cancel()
      }), []), (0, Wi.useEffect)((() => {
        const ii = ii => {
          var ui;
          ii.pointerId !== (null === (ui = mi.current) || void 0 === ui ? void 0 : ui.pointerId) || mi.current.following || (mi.current = null)
        };
        return window.addEventListener("pointerup", ii), () => {
          window.removeEventListener("pointerup", ii)
        }
      }), []);
      const zi = (ii, ui, Ui) => {
          const ei = function(ii, ui, Ui, ei) {
            return (ii < 0 ? Ui : ei) ? kU.c.clampAbs(ii, ui) : Math.sign(ii) * ui * (1 - 1 / (.55 * Math.abs(ii) / ui + 1))
          }(ii.base + Ui, Ii * ii.width, Di, Pi);
          return "Forward" === ui ? Math.min(ei, 0) : Math.max(ei, 0)
        },
        Yi = (ii, ui) => {
          const Ui = mi.current;
          if (mi.current = null, null === Ui.direction) return;
          Ui.speed.add(ii, ui);
          const ei = Ui.speed.get(),
            Ri = zi(Ui, Ui.direction, ii - Ui.x);
          Xi(Ui.direction, null !== function(ii, ui, Ui, ei, Ri) {
            if (Math.abs(ui) >= .3 ? Math.sign(ui) !== Math.sign(ii) : Math.abs(ii) < .5 * Ui) return null;
            const Wi = ii < 0 ? "Forward" : "Back";
            return ("Forward" === Wi ? ei : Ri) ? Wi : null
          }(Ri, ei, Ii * Ui.width, Di, Pi), ei, Si)
        },
        di = {
          onPointerDown: ii => {
            var ui;
            if (!ii.isPrimary || 0 !== ii.button || null !== li.current && null !== ii.target.closest("button")) return;
            const Ui = new ne;
            Ui.add(ii.clientX, ii.timeStamp);
            const ei = Gi.current.Forward.offsetWidth,
              Ri = li.current;
            li.current = null;
            let Wi = 0;
            if (null !== Ri) {
              const ui = Gi.current[Ri.direction],
                Ui = He(ui);
              Ri.animation.cancel(), Ee(ui, Ui), Wi = function(ii, ui, Ui, ei) {
                return (ii < 0 ? Ui : ei) ? ii : Math.sign(ii) * ui * (1 / (1 - Math.min(Math.abs(ii) / ui, .99)) - 1) / .55
              }(function(ii, ui, Ui, ei) {
                return Ui * (re(ui) - re("Forward" === ii ? 0 : ei))
              }(Ri.direction, Ui, ei, vi), Ii * ei, Di, Pi), ii.currentTarget.setPointerCapture(ii.pointerId)
            }
            mi.current = {
              pointerId: ii.pointerId,
              x: ii.clientX,
              y: ii.clientY,
              base: Wi,
              width: ei,
              following: null !== Ri,
              direction: null !== (ui = null === Ri || void 0 === Ri ? void 0 : Ri.direction) && void 0 !== ui ? ui : null,
              speed: Ui
            }
          },
          onPointerMove: ii => {
            const ui = mi.current;
            if (null === ui || ii.pointerId !== ui.pointerId) return;
            if (0 === ii.buttons) return void Yi(ii.clientX, ii.timeStamp);
            const Ui = ii.clientX - ui.x;
            !ui.following && function(ii, ui) {
              return Math.abs(ii) > 8 && Math.abs(ii) > Math.abs(ui)
            }(Ui, ii.clientY - ui.y) && (ui.following = !0, ui.direction = Ui < 0 ? "Forward" : "Back", ii.currentTarget.setPointerCapture(ii.pointerId)), null !== ui.direction && (ui.speed.add(ii.clientX, ii.timeStamp), Ee(Gi.current[ui.direction], function(ii, ui, Ui, ei) {
              const Ri = Ui * re("Forward" === ii ? 0 : ei) + ui;
              return kU.c.clamp(ke(Ri / Ui), 0, ei)
            }(ui.direction, zi(ui, ui.direction, Ui), ui.width, vi)))
          },
          onPointerUp: ii => {
            var ui;
            ii.pointerId === (null === (ui = mi.current) || void 0 === ui ? void 0 : ui.pointerId) && Yi(ii.clientX, ii.timeStamp)
          },
          onPointerCancel: ii => {
            const ui = mi.current;
            ii.pointerId === (null === ui || void 0 === ui ? void 0 : ui.pointerId) && (mi.current = null, null !== ui.direction && Xi(ui.direction, !1, 0, Si))
          }
        };
      return {
        first: Si,
        step: Ii,
        canGoBack: Pi,
        canGoForward: Di,
        turnPage: Qi,
        leaves: Gi,
        pagesHandlers: di
      }
    }

    function Ne(ii, ui) {
      return ii > ui && ii >= 600
    }

    function ye(ii) {
      let {
        journal: ui,
        hud: Ui,
        guide: ei
      } = ii;
      const {
        t: Ri
      } = (0, vi.H)(), li = (0, Gi.i)(Ei, ui.getPages()), Ii = (0, Gi.i)(Xu, Ui.getGuide()), Si = li.find((ii => ii.active)), Di = (Zi = Ii, Xi = void 0 === Si ? null : Si.id, "active" === Zi[0] && null === Xi);
      var Zi, Xi;
      const Qi = (0, Qe.n)(Ne),
        {
          first: zi,
          step: Yi,
          canGoBack: Oi,
          canGoForward: ti,
          turnPage: Ti,
          leaves: qi,
          pagesHandlers: gi
        } = fe(li.length, Qi, (() => function(ii) {
          const ui = ii.findIndex((ii => ii.active));
          return -1 !== ui ? ui : Math.max(0, ii.findIndex((ii => "open" === ii.state)))
        }(li)));
      (0, Wi.useEffect)((() => {
        ui.onOpened()
      }), [ui]), (0, di.d)((ii => !Di && ("ArrowLeft" === ii.code || "ArrowRight" === ii.code) && !(0, si.isTypingInInput)()), (ii => {
        ii.stopPropagation(), Ti("ArrowLeft" === ii.code ? "Back" : "Forward")
      }));
      const ri = void 0 !== Si,
        ki = (ii, Ui, ei) => (0, Ni.jsx)(he, {
          className: ii,
          page: Ui >= 0 && Ui < li.length ? li[Ui] : void 0,
          hidden: ei,
          building: ri,
          journal: ui
        });
      return (0, Ni.jsx)(Xe.d, {
        close: mi.m,
        togglePointerLock: !1,
        className: "PlotsJournalOverlay",
        closeClassnameList: ["PlotsJournal", "PlotsJournalArrow"],
        children: (0, Ni.jsxs)("section", {
          className: Pi()("PlotsJournal", {
            Spread: Qi
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": Ri("plotsGame:journalTitle"),
          children: [(0, Ni.jsx)(Ze.h, {
            className: "PlotsJournalClose",
            onClick: mi.m
          }), "active" === Ii[0] && (0, Ni.jsx)(tu, {
            className: "PlotsJournalGuideSkip",
            onSkip: ei.skip
          }), Di && (0, Ni.jsx)(se, {
            onBuild: ui.build
          }), !Di && (0, Ni.jsx)(Oe, {
            direction: "Back",
            disabled: !Oi,
            onTurn: Ti
          }), (0, Ni.jsx)("div", {
            hidden: Di,
            className: "PlotsJournalBookPages",
            ...gi,
            children: (0, Ni.jsxs)("div", {
              className: "PlotsJournalSheet",
              children: [Qi && ki("Left", zi - 2, !0), ki("Right", zi + 2 * Yi - 1, !0), (0, Ni.jsxs)("div", {
                ref: ii => {
                  qi.current.Back = ii
                },
                className: "PlotsJournalLeaf Back",
                children: [ki("Recto", zi - 1, !0), Qi && ki("Verso", zi, !1)]
              }), (0, Ni.jsxs)("div", {
                ref: ii => {
                  qi.current.Forward = ii
                },
                className: "PlotsJournalLeaf Forward",
                children: [ki("Recto", zi + Yi - 1, !1), Qi && ki("Verso", zi + Yi, !0)]
              })]
            })
          }), !Di && (0, Ni.jsx)(Oe, {
            direction: "Forward",
            disabled: !ti,
            onTurn: Ti
          })]
        })
      })
    }

    function Ke(ii, ui, Ui, ei, Ri) {
      const Wi = Math.hypot(...ui.dir);
      if (!Number.isFinite(Wi) || 0 === Wi) return -1;
      const {
        from: mi,
        reach: li,
        solid: Gi
      } = ui, Ii = [ui.dir[0] / Wi, ui.dir[1] / Wi, ui.dir[2] / Wi], vi = null === Gi ? li : Math.min(li, function(ii, ui, Ui) {
        const ei = ce(ii, ui, Ui);
        if (ei !== 1 / 0) return ei;
        return (Ui[0] + .5 - ii[0]) * ui[0] + (Ui[1] + .5 - ii[1]) * ui[1] + (Ui[2] + .5 - ii[2]) * ui[2]
      }(mi, Ii, Gi) + .75);
      let Si = -1,
        Pi = 1 / 0,
        Di = 1 / 0;
      for (let Zi = 0; Zi < ii.length; Zi += 4) {
        const ui = [ii[Zi], ii[Zi + 1], ii[Zi + 2]],
          Wi = Ri(Zi) ? li : vi;
        let Gi = -1,
          Xi = ce(mi, Ii, ui);
        if (Xi > Wi) {
          const ii = [ui[0] + .5 - mi[0], ui[1] + .5 - mi[1], ui[2] + .5 - mi[2]];
          if (Xi = ii[0] * Ii[0] + ii[1] * Ii[1] + ii[2] * Ii[2], Xi <= 0 || Xi > Wi) continue;
          if (Gi = Math.hypot(ii[0] - Xi * Ii[0], ii[1] - Xi * Ii[1], ii[2] - Xi * Ii[2]), Gi > .7 || !ei(Zi)) continue
        }(Gi < Pi || Gi === Pi && Xi < Di) && Ui(Zi) && (Si = Zi, Pi = Gi, Di = Xi)
      }
      return Si
    }

    function ce(ii, ui, Ui) {
      let ei = 0,
        Ri = 1 / 0;
      for (let Wi = 0; Wi < 3; Wi++) {
        const mi = Ui[Wi] - ii[Wi];
        if (0 === ui[Wi]) {
          if (mi > 0 || mi + 1 < 0) return 1 / 0;
          continue
        }
        const li = mi / ui[Wi],
          Gi = (mi + 1) / ui[Wi];
        ei = Math.max(ei, Math.min(li, Gi)), Ri = Math.min(Ri, Math.max(li, Gi))
      }
      return ei <= Ri ? ei : 1 / 0
    }
    var oe = Ui(42545),
      Fe = Ui(65265),
      xe = Ui(65270);
    const ae = [1, 1, 1];
    class Ae {
      constructor(ii) {
        this.api = ii, this.meshes = null, this.shown = null
      }
      show(ii) {
        if (!(0, oe.g)(ii, this.shown))
          if (this.shown = null === ii ? null : [ii[0], ii[1], ii[2]], null !== this.meshes)
            for (const ui of this.meshes) this.api.setGameMesh(ui, null === ii ? {
              visible: !1
            } : {
              anchor: ii,
              visible: !0
            });
          else if (null !== ii) {
          const ui = [Fe.e, Fe.e, Fe.e, 0, 0, 0];
          this.meshes = [this.build([ui], Fe.f, ii), this.build((0, Fe.b)(), Fe.m, ii)]
        }
      }
      dispose() {
        for (const ui of null !== (ii = this.meshes) && void 0 !== ii ? ii : []) {
          var ii;
          this.api.disposeGameMesh(ui)
        }
        this.meshes = null, this.shown = null
      }
      build(ii, ui, Ui) {
        return (0, xe.p)(this.api, ii, {
          rgb: ae,
          alpha: ui,
          onTop: !0
        }, Ui)
      }
    }

    function Me(ii, ui) {
      const Ui = aU.e.cD / 2;
      return ii[0] < ui[0] + Ui && ii[0] + 1 > ui[0] - Ui && ii[1] < ui[1] + aU.e.oD && ii[1] + 1 > ui[1] && ii[2] < ui[2] + Ui && ii[2] + 1 > ui[2] - Ui
    }

    function be(ii, ui) {
      return ii.getClientOption(ui, "blockReach") + 1
    }
    class Je {
      constructor(ii, ui, Ui) {
        this.api = ii, this.localPlayerId = ui, this.foreseen = Ui, this.cells = [], this.playerCells = [], this.next = null
      }
      get() {
        return this.next
      }
      setCells(ii) {
        this.cells = ii
      }
      playerMoved() {
        return we(this.api.getPositionView(this.localPlayerId)).some(((ii, ui) => ii !== this.playerCells[ui]))
      }
      wD(ii) {
        const ui = this.api.getPositionView(this.localPlayerId);
        return this.playerCells.splice(0, 1 / 0, ...we(ui)), this.next = this.pickFrom(null === ii ? [ui[0], ui[1] + 1, ui[2]] : (0, oe.c)(ii), (() => !1)), this.next
      }
      pickFrom(ii, ui) {
        const Ui = this.api.getPositionView(this.localPlayerId),
          ei = [Ui[0], Ui[1] + aU.e.oD * aU.e.playerEyeToHeightRatio, Ui[2]],
          Ri = be(this.api, this.localPlayerId),
          {
            cells: Wi
          } = this,
          mi = ii => [Wi[ii], Wi[ii + 1], Wi[ii + 2]],
          li = function(ii, ui, Ui, ei, Ri, Wi) {
            let mi = -1,
              li = -1,
              Gi = 1 / 0;
            for (let Ii = 0; Ii < ii.length; Ii += ui) {
              const ui = (Wi(Ii) ? 2 : 0) + (ei(Ii) ? 1 : 0);
              if (ui < li || Ri(Ii)) continue;
              const vi = (ii[Ii] + .5 - Ui[0]) ** 2 + (ii[Ii + 1] + .5 - Ui[1]) ** 2 + (ii[Ii + 2] + .5 - Ui[2]) ** 2;
              (ui > li || vi < Gi) && (mi = Ii, li = ui, Gi = vi)
            }
            return mi
          }(Wi, 4, ii, (ii => 1 === Wi[ii + 3]), (ii => {
            const ei = mi(ii);
            return Me(ei, Ui) || this.foreseen.has(ei.join()) || ui(ei)
          }), (ii => function(ii, ui, Ui) {
            return (ui[0] + .5 - ii[0]) ** 2 + (ui[1] + .5 - ii[1]) ** 2 + (ui[2] + .5 - ii[2]) ** 2 <= Ui ** 2
          }(ei, mi(ii), Ri)));
        return -1 === li ? null : mi(li)
      }
    }

    function we(ii) {
      let [ui, Ui, ei] = ii;
      const Ri = aU.e.cD / 2;
      return [Math.floor(ui), Math.floor(Ui), Math.floor(ei), Math.floor(ui - Ri), Math.floor(ui + Ri), Math.floor(Ui + aU.e.oD), Math.floor(ei - Ri), Math.floor(ei + Ri)]
    }
    class Be {
      constructor(ii, ui, Ui) {
        this.api = ii, this.localPlayerId = ui, this.pickNext = Ui, this.turning = null, this.pending = null, this.lastFillMs = -1 / 0, this.tap = null, this.heading = [0, 1]
      }
      look(ii) {
        const [ui, , Ui] = ii.cameraDirection, ei = Math.hypot(ui, Ui);
        ei > .001 && (this.heading = [ui / ei, Ui / ei])
      }
      tapped(ii, ui, Ui) {
        const ei = be(this.api, this.localPlayerId),
          {
            origin: Ri,
            direction: Wi
          } = this.api.getActionRay(),
          mi = [...Ri],
          li = [
            [mi, [mi[0] + Wi[0] * ei, mi[1] + Wi[1] * ei, mi[2] + Wi[2] * ei]]
          ];
        null !== ii && li.push([mi, (0, oe.c)(ii)]), this.tap = {
          lines: li,
          next: ui,
          ms: Ui
        }
      }
      filled(ii, ui) {
        this.tap = null, this.turnFrom(ii, ui), this.retry(ui)
      }
      arrived(ii, ui) {
        const {
          tap: Ui
        } = this;
        if (null === Ui || ui - Ui.ms > 1500) return null;
        const ei = (0, oe.c)(ii);
        return (0, oe.g)(Ui.next, ii) || Ui.lines.some((ii => {
          let [ui, Ui] = ii;
          return function(ii, ui, Ui) {
            const ei = [Ui[0] - ui[0], Ui[1] - ui[1], Ui[2] - ui[2]],
              Ri = [ii[0] - ui[0], ii[1] - ui[1], ii[2] - ui[2]],
              Wi = ei[0] ** 2 + ei[1] ** 2 + ei[2] ** 2,
              mi = 0 === Wi ? 0 : Math.min(1, Math.max(0, (Ri[0] * ei[0] + Ri[1] * ei[1] + Ri[2] * ei[2]) / Wi));
            return Math.hypot(Ri[0] - ei[0] * mi, Ri[1] - ei[1] * mi, Ri[2] - ei[2] * mi)
          }(ei, ui, Ui) <= .9
        })) ? (this.tap = null, this.turnFrom(ii, ui), Ui.ms) : null
      }
      turnFrom(ii, ui) {
        this.pending = {
          from: ii,
          ms: ui,
          turnMs: Math.max(50, Math.min(250, ui - this.lastFillMs))
        }, this.lastFillMs = ui
      }
      retry(ii) {
        const {
          pending: ui
        } = this;
        if (null === ui) return;
        if (ii - ui.ms > 1500) return void(this.pending = null);
        const Ui = this.pickNext((0, oe.c)(ui.from), (ii => (0, oe.g)(ii, ui.from)));
        if (null === Ui) return;
        this.pending = null;
        const {
          turning: ei
        } = this;
        if (null !== ei && ii < ei.endMs && (0, oe.g)(ei.to, Ui)) return;
        const Ri = this.api.getActionRay().origin,
          Wi = [Ui[0] + .5 - Ri[0], Ui[1] + .5 - Ri[1], Ui[2] + .5 - Ri[2]],
          mi = Math.hypot(Wi[0], Wi[2]);
        if (mi < .3) {
          const ii = Math.max(mi, .001);
          Wi[0] = this.heading[0] * ii, Wi[2] = this.heading[1] * ii
        }
        this.api.turnCamera(Wi, ui.turnMs), this.turning = {
          to: Ui,
          endMs: ii + ui.turnMs
        }
      }
    }
    class pe {
      constructor(ii, ui, Ui, ei) {
        this.api = ii, this.localPlayerId = ui, this.juice = Ui, this.tracker = ei, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this.lastFilled = null, this.lastSeenFilled = null, this.aimed = null, this.altMs = null, this.pressFilled = !1, this.foreseen = new Map, this.turn = void 0, this.nextCell = void 0, this.chunkWatch = void 0, this.meshes = void 0, this.outline = void 0, this.chunkWatch = new AU(ii), this.meshes = new MU.o(ii), this.outline = new Ae(ii), this.nextCell = new Je(ii, ui, this.foreseen), this.turn = new Be(ii, ui, ((ii, ui) => this.nextCell.pickFrom(ii, ui)))
      }
      oS(ii) {
        const ui = "active" === ii[0] ? `${ii[1]}|${ii[3]}|${ii[4]}|${ii[5]}|${ii[6]}` : "";
        if ("active" !== ii[0]) "built" === ii[0] && "" !== this.blueprint && this.finishLayer(1 / 0), this.ghostCells = [], this.palette = [], this.occupiedCells = [];
        else {
          const [, , , , , , , Ui, ei, Ri, Wi] = ii;
          ui !== this.blueprint ? (this.layerCells.clear(), this.topLayerY = Ui) : Ui === this.layerY ? this.burstUnlisted(ei) : Ui > this.layerY && this.finishLayer(Ui), this.layerY = Ui, this.layerCells.has(Ui) || this.layerCells.set(Ui, ei.filter(Le)), this.ghostCells = ei, this.palette = Ri, this.occupiedCells = Wi
        }
        ui !== this.blueprint && (this.tracker.show("active" === ii[0] && ii[2] ? {
          id: ii[1],
          y: ii[4]
        } : null), this.blueprint = ui, this.open.clear(), this.foreseen.clear(), this.lastFilled = null, this.lastSeenFilled = null), this.blockIds = this.palette.map((ii => this.api.blockNameToBlockId(ii))), this.chunkWatch.watch([...this.ghostCells.filter(Le), ...this.occupiedCells]), this.refresh()
      }
      finishLayer(ii) {
        this.burstUnlisted([]), ii > this.topLayerY && (this.juice.layerDone(this.layerCells.get(this.topLayerY)), this.topLayerY = ii)
      }
      xS() {
        if (this.chunkWatch.changed()) return void this.refresh();
        const ii = performance.now();
        let ui = !1;
        for (const [ei, Ri] of this.foreseen) {
          var Ui;
          if (ii - Ri > 1e3) this.foreseen.delete(ei), ui = !0, (null === (Ui = this.lastFilled) || void 0 === Ui ? void 0 : Ui.join()) === ei && (this.lastFilled = this.lastSeenFilled)
        }(ui || this.nextCell.playerMoved()) && this.showNext()
      }
      dispose() {
        this.meshes.dispose(), this.outline.dispose()
      }
      burstUnlisted(ii) {
        const ui = new Set;
        for (let Ri = 0; Ri < ii.length; Ri += 4) ui.add(`${ii[Ri]},${ii[Ri+1]},${ii[Ri+2]}`);
        const Ui = [],
          {
            ghostCells: ei
          } = this;
        for (let Ri = 0; Ri < ei.length; Ri += 4) {
          const ii = `${ei[Ri]},${ei[Ri+1]},${ei[Ri+2]}`;
          !ui.has(ii) && this.open.delete(ii) && Ui.push(this.filledCell(Ri))
        }
        this.burst(Ui)
      }
      refresh() {
        const {
          ghostCells: ii,
          palette: ui,
          occupiedCells: Ui
        } = this, ei = new MU.n, Ri = new Set, Wi = [], mi = [];
        let li = 0;
        for (let Gi = 0; Gi < ii.length; Gi += 4) {
          const [Ui, Ii, vi, Si] = [ii[Gi], ii[Gi + 1], ii[Gi + 2], ii[Gi + 3]], Pi = this.api.getBlockId(Ui, Ii, vi), Di = `${Ui},${Ii},${vi}`, Zi = KU(this.blockIds[Si], Pi);
          !Zi && cU(Pi) ? ei.add(Ui, Ii, vi, FU(ui[Si]), MU.j, (0, xU.i)(ui[Si])) : Zi ? this.open.has(Di) && Wi.push(this.filledCell(Gi)) : ei.add(Ui, Ii, vi, MU.g, MU.c), Zi || li++, !Zi && this.api.isBlockInLoadedChunk(Ui, Ii, vi) && (Ri.add(Di), mi.push(Ui, Ii, vi, cU(Pi) ? 0 : 1))
        }
        this.open = Ri, this.nextCell.setCells(mi), this.tracker.update(this.layerY, this.topLayerY, li);
        for (let Gi = 0; Gi < Ui.length; Gi += 3) {
          const [ii, ui, Ri] = [Ui[Gi], Ui[Gi + 1], Ui[Gi + 2]];
          cU(this.api.getBlockId(ii, ui, Ri)) || ei.add(ii, ui, Ri, MU.g, MU.c)
        }
        this.meshes.show(ei.toArray()), this.burst(Wi), this.showNext(), this.turn.retry(performance.now())
      }
      burst(ii) {
        const ui = performance.now(),
          Ui = [];
        for (const [Ri, Wi, mi] of ii) {
          const ii = [Ri, Wi, mi];
          this.lastSeenFilled = ii, this.foreseen.delete(ii.join()) || Ui.push(ii)
        }
        const ei = this.isHolding(ui);
        for (const Ri of Ui) {
          if (this.lastFilled = Ri, ei && this.pressFilled) {
            this.turn.filled(Ri, ui);
            continue
          }
          const ii = this.turn.arrived(Ri, ui);
          if (null !== ii) {
            this.pressFilled = ei;
            for (const [ui, Ui] of this.foreseen) Ui <= ii && this.foreseen.delete(ui)
          }
        }
        this.juice.filled(ii)
      }
      showNext() {
        var ii;
        this.outline.show(null !== (ii = this.aimed) && void 0 !== ii ? ii : this.nextCell.wD(this.lastFilled))
      }
      afterRender(ii) {
        var ui;
        this.turn.look(ii);
        const Ui = this.api.getTargetedBlock();
        this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === Ui ? null : Ui.position), this.outline.show(null !== (ui = this.aimed) && void 0 !== ui ? ui : this.nextCell.get())
      }
      isHolding(ii) {
        return null !== this.altMs && ii - this.altMs <= 500
      }
      attemptAltAction(ii) {
        const ui = performance.now();
        if (this.isHolding(ui) || (this.pressFilled = !1), this.altMs = ui, this.pressFilled) return "preventPlacement";
        const Ui = this.findAimed(ii);
        if (null !== Ui) return this.foreseen.set(Ui.join(), ui), this.lastFilled = Ui, this.aimed = null, this.showNext(), this.turn.filled(Ui, ui), this.pressFilled = !0, "preventPlacement";
        {
          const Ui = this.nextCell.get();
          null !== Ui && this.turn.tapped(ii, Ui, ui)
        }
      }
      holdPressOnEntity() {
        const ii = performance.now();
        this.pressFilled && this.isHolding(ii) && (this.altMs = ii)
      }
      findAimed(ii) {
        return function(ii, ui, Ui, ei, Ri, Wi, mi) {
          const li = ii.jK(ui),
            Gi = null === li || null === ii.blockNameToBlockId(li.name, !0) ? null : li.name,
            Ii = ii.getPositionView(ui),
            {
              origin: vi,
              direction: Si
            } = ii.getActionRay(),
            Pi = Ke(ei, {
              from: vi,
              dir: Si,
              reach: be(ii, ui),
              solid: Ui
            }, (ui => {
              const Ui = [ei[ui], ei[ui + 1], ei[ui + 2]];
              return !KU(Ri[ei[ui + 3]], ii.getBlockId(...Ui)) && !mi.has(Ui.join()) && ii.isBlockInLoadedChunk(...Ui) && !Me(Ui, Ii)
            }), (ii => null === Gi || Gi === oU(Ri[ei[ii + 3]])), (ii => null !== Wi && ei[ii] === Wi[0] && ei[ii + 1] === Wi[1] && ei[ii + 2] === Wi[2]));
          return -1 === Pi ? null : [ei[Pi], ei[Pi + 1], ei[Pi + 2]]
        }(this.api, this.localPlayerId, ii, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
      }
      endPress() {
        this.altMs = null, this.pressFilled = !1
      }
      filledCell(ii) {
        const {
          ghostCells: ui
        } = this, [Ui, ei, Ri] = FU(this.palette[ui[ii + 3]]);
        return [ui[ii], ui[ii + 1], ui[ii + 2], Ui, ei, Ri]
      }
    }

    function Le(ii, ui) {
      return ui % 4 !== 3
    }
    class Ce {
      constructor(ii) {
        this.api = ii, this.sent = !1
      }
      xS() {
        this.sent || li.c.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendMessageToServer("plotsEntered", null))
      }
    }
    var iR = Ui(3983),
      uR = Ui(65245);

    function UR(ii, ui, Ui) {
      const ei = [255 * ii, 255 * ui, 255 * Ui],
        [Ri, Wi, mi] = ei.map((ii => ii + .4 * (255 - ii)));
      return {
        texture: "square_particle",
        capacity: 48,
        minLifeTime: .3 / uR.c,
        maxLifeTime: .55 / uR.c,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        gravity: [0, -14 * uR.c * uR.c, 0],
        colorGradients: [{
          timeFraction: 0,
          minColor: [...ei, 1],
          maxColor: [Ri, Wi, mi, 1]
        }, {
          timeFraction: 1,
          minColor: [...ei, 0],
          maxColor: [Ri, Wi, mi, 0]
        }],
        blendMode: iR.d.Standard
      }
    }
    const eR = {
      texture: "glint",
      mipmaps: !1,
      capacity: 96,
      minLifeTime: .5 / uR.c,
      maxLifeTime: .9 / uR.c,
      minSize: .15,
      maxSize: .3,
      minEmitPower: 1,
      maxEmitPower: 1,
      emitRate: 0,
      gravity: [0, 2 * uR.c * uR.c, 0],
      colorGradients: [{
        timeFraction: 0,
        minColor: [255, 224, 97, 1],
        maxColor: [255, 166, 38, 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }],
      blendMode: iR.d.OneOne
    };
    class RR {
      constructor(ii, ui) {
        this.api = ii, this.localPlayerId = ui, this.chips = new Map, this.sparkles = null, this.points = new Float32Array(384)
      }
      filled(ii) {
        if (this.api.particlesEnabled())
          for (const [ui, Ui, ei, Ri, Wi, mi] of ii.slice(0, 3)) {
            const ii = `${Ri},${Wi},${mi}`;
            let li = this.chips.get(ii);
            void 0 === li && (li = this.api.createParticles(UR(Ri, Wi, mi), {
              pos: [ui + .5, Ui + .5, ei + .5]
            }), this.chips.set(ii, li));
            for (let ui = 0; ui < 8; ui++) this.setPoint(ui, .9 * (Math.random() - .5), .9 * (Math.random() - .5), .9 * (Math.random() - .5), 1.5 + 1.5 * Math.random());
            li.emitPoints([ui + .5, Ui + .5, ei + .5], this.points, 8)
          }
      }
      layerDone(ii) {
        this.api.playSound(this.localPlayerId, "magicAccent2", .7, 1.1);
        const ui = ii.length / 3;
        if (0 === ui || !this.api.particlesEnabled()) return;
        const Ui = Math.min(ui, 48),
          [ei, Ri, Wi] = [ii[0] + .5, ii[1] + 1, ii[2] + .5];
        let mi = 0;
        for (let li = 0; li < Ui; li++) {
          const Gi = 3 * Math.floor(li * ui / Ui);
          for (let ui = 0; ui < 2; ui++) this.setPoint(mi++, ii[Gi] + Math.random() - ei, ii[Gi + 1] + 1 - Ri, ii[Gi + 2] + Math.random() - Wi, .6 + .8 * Math.random())
        }
        this.sparkles ??= this.api.createParticles(eR, {
          pos: [ei, Ri, Wi]
        }), this.sparkles.emitPoints([ei, Ri, Wi], this.points, mi)
      }
      dispose() {
        var ii;
        for (const ui of this.chips.values()) ui.stop();
        this.chips.clear(), null === (ii = this.sparkles) || void 0 === ii || ii.stop(), this.sparkles = null
      }
      setPoint(ii, ui, Ui, ei, Ri) {
        const Wi = 4 * ii;
        this.points[Wi] = ui, this.points[Wi + 1] = Ui, this.points[Wi + 2] = ei, this.points[Wi + 3] = Ri
      }
    }
    const WR = "SpecialAction1",
      mR = "KeyY",
      lR = "KeyX";

    function GR(ii) {
      let {
        placement: ui
      } = ii;
      const Ui = (0, Gi.i)(pU, ui.getView()),
        {
          t: ei
        } = (0, vi.H)(),
        {
          isTouchScreen: Ri
        } = (0, li.j)(["isTouchScreen"]),
        mi = (0, Wi.useContext)(ti),
        Si = null !== Ui,
        Zi = Si && !Ui.blocked && !Ui.waiting;
      if ((0, di.d)((ii => Si && !ii.repeat && !(0, si.isTypingInInput)() && !(0, Di.q)() && !Ri), (ii => {
          const Ui = function(ii, ui, Ui) {
            if (ii === lR) return ui.stop;
            if (ii === mR) return Ui ? ui.build : vR;
            return Ii.x[WR].includes(ii) ? ui.rotate : null
          }(ii.code, ui, Zi);
          null !== Ui && (ii.stopPropagation(), Ui())
        })), !Si) return null;
      let Qi = Ri ? "plotsGame:placementHintTouch" : "plotsGame:placementHint";
      return Ui.blocked ? Qi = "plotsGame:placementOffPlot" : Ui.toClear > 0 ? Qi = "plotsGame:placementClear" : "placeSpot" !== mi.hint && "placeBuild" !== mi.hint || (Qi = null), (0, Ni.jsx)(Xi.g, {
        placement: "bottom",
        children: (0, Ni.jsxs)("div", {
          ref: mi.placementCardRef,
          className: "PlotsPlacementCard",
          children: [(0, Ni.jsx)("div", {
            className: "PlotsPlacementCardTitle SmallTextBold",
            children: ei(ki(Ui.id).displayName.translationKey)
          }), null !== Qi && (0, Ni.jsx)("div", {
            className: Pi()("PlotsPlacementCardHint SmallTextLight", {
              Nudge: Ui.refusals > 0
            }),
            children: ei(Qi)
          }, Ui.refusals), (0, Ni.jsxs)("div", {
            className: "PlotsPlacementCardButtons",
            children: [(0, Ni.jsxs)(Ze.e, {
              onClick: ui.rotate,
              children: [(0, Ni.jsx)(IR, {
                noaAction: WR
              }), ei("plotsGame:placementRotate")]
            }), (0, Ni.jsxs)(Ze.N, {
              onClick: ui.stop,
              children: [(0, Ni.jsx)(IR, {
                keyCode: lR
              }), ei("general:cancel")]
            }), (0, Ni.jsx)("span", {
              ref: mi.buildRef,
              className: Pi()("PlotsPlacementBuild", {
                Pulse: "placeBuild" === mi.hint && Zi && Ri
              }),
              children: (0, Ni.jsxs)(Ze.j, {
                disabled: !Zi,
                onClick: ui.build,
                children: [(0, Ni.jsx)(IR, {
                  keyCode: mR
                }), ei("plotsGame:placementBuild")]
              })
            })]
          })]
        })
      })
    }

    function IR(ii) {
      return (0, Ni.jsx)(Yi.c, {
        className: "PlotsPlacementKey",
        ...ii
      })
    }

    function vR() {}
    var SR = Ui(4460),
      PR = Ui(6929),
      DR = Ui(2659),
      ZR = Ui(1537);
    const XR = {
      own: "crown",
      shared: "user-group",
      other: "house"
    };

    function QR(ii) {
      let {
        hud: ui
      } = ii;
      const Ui = (0, Gi.i)(Zu, ui.getPlot()),
        [ei, Ri] = (0, Wi.useState)(null),
        mi = (0, PR.J)(ei);
      if ("none" === Ui[0]) return null;
      const [, li, Ii, vi, Si, Di] = Ui;
      return (0, Ni.jsx)("div", {
        className: Pi()("PlotsPlotBannerContainer", {
          Below: mi
        }),
        children: (0, Ni.jsx)(zR, {
          plotX: li,
          plotZ: Ii,
          ownerName: vi,
          ownerId: Si,
          relation: Di,
          plaqueRef: Ri
        }, `${li},${Ii}`)
      })
    }

    function zR(ii) {
      var ui, Ui;
      let {
        plotX: ei,
        plotZ: Ri,
        ownerName: Wi,
        ownerId: mi,
        relation: li,
        plaqueRef: Gi
      } = ii;
      const {
        t: Ii
      } = (0, vi.H)(), Si = (0, DR.j)("hiddenPlayerNames"), Di = (0, DR.j)("players"), Zi = null === mi ? null : null !== (ui = null === (Ui = Di.byId[mi]) || void 0 === Ui ? void 0 : Ui.cosmetics) && void 0 !== ui ? ui : null, Xi = Ii("plotsGame:plotBannerCoords", {
        x: ei,
        z: Ri
      }), zi = "own" === li || null !== Wi;
      return (0, Ni.jsxs)("div", {
        ref: Gi,
        className: Pi()("PlotsPlotBanner", {
          Own: "own" === li,
          Shared: "shared" === li
        }),
        role: "status",
        children: [(0, Ni.jsxs)("span", {
          className: Pi()("PlotsPlotBannerSeal", {
            Face: null !== Zi
          }),
          children: [null !== Zi && (0, Ni.jsx)(SR.b, {
            cosmetics: Zi
          }), null === Zi && (0, Ni.jsx)(Qi.e, {
            name: XR[li]
          })]
        }), (0, Ni.jsxs)("div", {
          className: "PlotsPlotBannerText",
          children: [(0, Ni.jsxs)("div", {
            className: "PlotsPlotBannerTitle SmallTextBold",
            children: ["own" === li && Ii("plotsGame:plotBannerYours"), "own" !== li && null !== Wi && Ii("plotsGame:plotBannerOwner", {
              name: (0, ZR.i)(Wi, Si)
            }), !zi && Xi]
          }), zi && (0, Ni.jsxs)("div", {
            className: "PlotsPlotBannerCoords SmallTextLight",
            children: [Xi, "shared" === li && (0, Ni.jsx)("span", {
              className: "PlotsPlotBannerBadge",
              children: Ii("plotsGame:plotBannerShared")
            })]
          })]
        })]
      })
    }
    const YR = function(ii, ui, Ui, ei) {
      let {
        localPlayerId: Ri
      } = ei;
      const li = new zu;
      let Gi = null,
        Ii = null,
        vi = null,
        Si = null,
        Pi = null,
        Di = null;
      const Zi = [];
      return {
        onCreate: ii => {
          Gi = new RR(ii, Ri);
          const ui = new Du;
          Ii = new pe(ii, Ri, Gi, ui), vi = new CU(ii, Ri), Si = new fi(ii, vi), Pi = new De(ii, Ri, Ii.nextCell), Di = new Ce(ii), Zi.push((0, mi.J)((0, Wi.createElement)(ve, {
            hud: li,
            guide: Pi,
            tracker: ui,
            placement: vi
          }, (0, Wi.createElement)(QR, {
            hud: li
          }), (0, Wi.createElement)(Ki, {
            journal: Si
          }), (0, Wi.createElement)(We, {
            placement: vi
          }), (0, Wi.createElement)(GR, {
            placement: vi
          })), {
            content: (0, Wi.createElement)(ye, {
              journal: Si,
              hud: li,
              guide: Pi
            })
          }))
        },
        xS: () => {
          Di.xS(), Ii.xS(), vi.xS(), Si.xS()
        },
        onPlayerAttemptAltAction: (ii, ui, Ui, ei, Ri, Wi) => {
          if (null !== Wi) return void Ii.holdPressOnEntity();
          const mi = void 0 === ui ? null : [ui, Ui, ei];
          return Ii.attemptAltAction(mi)
        },
        onPlayerClickUp: () => {
          Ii.endPress()
        },
        onAfterRender: (ii, ui) => {
          vi.afterRender(ui), Ii.afterRender(ui), Pi.afterRender(ui)
        },
        onClose: () => {
          for (const ii of Zi) ii();
          Gi.dispose(), Ii.dispose(), vi.dispose(), Gi = null, Ii = null, vi = null, Si = null, Pi = null, Di = null
        },
        onReceivedMessageFromServer: (ii, ui) => {
          if ("plotsPlot" === ii) li.receivePlot(ui);
          else if ("plotsBlueprint" === ii) {
            const ii = ui;
            Ii.oS(ii), vi.oS(ii)
          } else "plotsJournal" === ii ? Si.oS(ui) : "plotsJournalOpen" === ii ? Si.openFromServer(ui) : "plotsPreviewEnd" === ii ? vi.endFromServer() : "plotsGuide" === ii ? li.receiveGuide(ui) : "plotsGuideDone" === ii && li.receiveGuideDone()
        }
      }
    }
  },
  65245: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => ei,
      e: () => li,
      f: () => Ri
    });
    const ei = 1 / .6;

    function Ri(ii, ui, Ui) {
      return {
        at: ii,
        colours: [ui, Ui],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const Wi = {
      kind: "smokePuff"
    };

    function mi(ii) {
      const [
        [ui, Ui, ei],
        [Ri, Wi, mi]
      ] = ii.colours, [li, Gi] = "number" === typeof ii.alpha ? [ii.alpha, ii.alpha] : ii.alpha, Ii = {
        minColor: [ui, Ui, ei, li],
        maxColor: [Ri, Wi, mi, Gi]
      }, vi = [{
        timeFraction: 0,
        ...Ii
      }];
      return ii.hold && vi.push({
        timeFraction: ii.hold,
        ...Ii
      }), vi.push({
        timeFraction: 1,
        minColor: [ui, Ui, ei, 0],
        maxColor: [Ri, Wi, mi, 0]
      }), vi
    }
    class li {
      constructor(ii, ui, Ui) {
        this.style = ii, this.capacity = ui, this.half = Ui, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(ii, ui, Ui) {
        var ei;
        let Ri = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (Ui === this.lastFrame) return !1;
        if (this.lastFrame = Ui, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const Wi = null !== (ei = this.particles) && void 0 !== ei ? ei : this.make(ii, ui, Ui);
        return Wi && (Wi.moveTo(ui, this.half), Wi.emit(Ri)), !0
      }
      make(ii, ui, Ui) {
        if (Ui - this.failedFrame < this.retryFrames && Ui >= this.failedFrame) return null;
        const Ri = ii.createParticles(function(ii, ui) {
          var Ui, Ri;
          return {
            texture: null !== (Ui = ii.texture) && void 0 !== Ui ? Ui : ii.soft ? Wi : "square_particle",
            capacity: ui,
            minLifeTime: ii.life[0] / ei,
            maxLifeTime: ii.life[1] / ei,
            minEmitPower: ii.power[0] * ei,
            maxEmitPower: ii.power[1] * ei,
            minSize: ii.size[0],
            maxSize: ii.size[1],
            emitRate: 0,
            gravity: [0, ii.lift * ei * ei, 0],
            dir1: [-ii.spread, 1, -ii.spread],
            dir2: [ii.spread, 1, ii.spread],
            colorGradients: ii.ramp ? (Ri = ii.ramp, Ri.map((ii => {
              let {
                at: ui,
                colours: [
                  [Ui, ei, Ri],
                  [Wi, mi, li]
                ],
                alpha: Gi
              } = ii;
              return {
                timeFraction: ui,
                minColor: [Ui, ei, Ri, Gi],
                maxColor: [Wi, mi, li, Gi]
              }
            }))) : mi(ii),
            blendMode: ii.blendMode,
            shrinkFrom: ii.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: ui,
          half: this.half
        });
        return Ri.isLive() ? (this.retryFrames = 0, this.particles = Ri, Ri) : (Ri.dispose(), this.failedFrame = Ui, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var ii;
        null === (ii = this.particles) || void 0 === ii || ii.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  42811: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => mi,
      f: () => li,
      g: () => Gi
    });
    const ei = new Map,
      Ri = [];

    function Wi() {
      for (const ii of Ri) ii()
    }

    function mi(ii) {
      var ui;
      return ei.set(ii, (null !== (ui = ei.get(ii)) && void 0 !== ui ? ui : 0) + 1), Wi(), () => {
        const ui = ei.get(ii) - 1;
        0 === ui ? ei.delete(ii) : ei.set(ii, ui), Wi()
      }
    }

    function li() {
      return [...ei.keys()]
    }

    function Gi(ii) {
      Ri.push(ii)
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
  65860: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => mi,
      i: () => Si
    });
    var ei = Ui(10003),
      Ri = Ui(10028),
      Wi = Ui(10042);
    const mi = [0, 0, 0, 1, 1, 1],
      li = (0, Ri.d)([
        [2, 0, 2, 6, 6, 6]
      ]),
      Gi = (0, Ri.d)([
        [3, 0, 3, 5, 5, 5]
      ]),
      Ii = (0, Ri.d)([
        [3, 3, 3, 5, 8, 5]
      ]),
      vi = [0, 1, 2, 3].map((ii => (0, Ri.d)((0, Ri.n)([
        [3, 2, 0, 5, 7, 3]
      ], ii))));

    function Si(ii) {
      const {
        dF: ui,
        model: Ui,
        blockModel: Ri,
        meta: Si
      } = ei.n[ii];
      return void 0 !== ui ? ui : "CentreCross" === Ui ? li : null !== Ri && void 0 !== Ri && Ri.startsWith("torch") ? Si.halfblockPlacement === Wi.b.side ? vi[Si.rot - 1] : Si.halfblockPlacement === Wi.b.top ? Ii : Gi : mi
    }
  },
  65258: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Gi,
      h: () => li
    });
    var ei = Ui(10003),
      Ri = Ui(10045),
      Wi = Ui(10052);
    const mi = Ri.o.map((ii => {
      let {
        dx: ui,
        dz: Ui
      } = ii;
      return [ui, 0, Ui]
    }));

    function li(ii) {
      const ui = ei.n[ii];
      return !!ui && ii !== ei.e && !ui.model && !ui.lP && !1 !== ui.solid && !ui.dF
    }
    class Gi {
      constructor(ii) {
        this.model = ii, this.reshapeOffsets = [...mi, [0, -1, 0]]
      }
      handles(ii) {
        const ui = ei.n[ii];
        return (null === ui || void 0 === ui ? void 0 : ui.model) === this.model && void 0 !== ui.attachedTop
      }
      affects(ii) {
        return this.handles(ii) || li(ii) || (0, Wi.l)(ei.n[ii])
      }
      shape(ii, ui, Ui, mi, Gi) {
        let Ii = this.handles(ii(ui, Ui + 1, mi)) ? Ri.i : 0;
        return Ri.o.forEach(((Gi, vi) => {
          let {
            dx: Si,
            dz: Pi
          } = Gi;
          const Di = ii(ui + Si, Ui, mi + Pi);
          (this.handles(Di) || li(Di) || function(ii, ui) {
            const Ui = ei.n[ii];
            return (0, Wi.l)(Ui) && (0, Wi.j)(Ui.meta.rot) === (0 !== Ri.o[ui].dx)
          }(Di, vi)) && (Ii |= 1 << vi)
        })), (0, ei.q)((0, Ri.l)(ei.n[Gi].meta.rootName, Ii))
      }
    }
  },
  42545: (ii, ui, Ui) => {
    function ei(ii, ui) {
      return null === ii || null === ui ? ii === ui : ii[0] === ui[0] && ii[1] === ui[1] && ii[2] === ui[2]
    }

    function Ri(ii) {
      return [ii[0] + .5, ii[1] + .5, ii[2] + .5]
    }
    Ui.d(ui, {
      c: () => Ri,
      g: () => ei
    })
  },
  42620: (ii, ui, Ui) => {
    function ei(ii) {
      return ii.includes("Leaf Bed")
    }

    function Ri(ii) {
      return / Bed(?: Head)?(?:\||$)/.test(ii) && !ei(ii)
    }

    function Wi(ii) {
      return ii.includes(" Strongbed")
    }

    function mi(ii) {
      return ei(ii) || Ri(ii) || Wi(ii)
    }
    Ui.d(ui, {
      e: () => mi,
      i: () => ei,
      l: () => Wi,
      p: () => Ri
    })
  },
  42613: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => li
    });
    var ei = Ui(42620),
      Ri = Ui(10003);
    let Wi = null;

    function mi() {
      if (null !== Wi) return Wi;
      const ii = [],
        ui = [],
        Ui = [],
        mi = [];
      for (const Wi of Object.keys(Ri.u))(0, ei.i)(Wi) ? ii.push(Wi) : (0, ei.p)(Wi) && ui.push(Wi), (0, ei.l)(Wi) && Ui.push(Wi), (Wi.includes(" Bed Head") || Wi.includes(" Strongbed Head")) && mi.push(Wi);
      return Wi = {
        leafBeds: ii,
        woolBeds: ui,
        strongBeds: Ui,
        beds: [...ii, ...ui, ...Ui],
        bedHeads: mi
      }, Wi
    }
    const li = {
      get leafBeds() {
        return mi().leafBeds
      },
      get woolBeds() {
        return mi().woolBeds
      },
      get strongBeds() {
        return mi().strongBeds
      },
      get beds() {
        return mi().beds
      },
      get bedHeads() {
        return mi().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  65248: (ii, ui, Ui) => {
    Ui.d(ui, {
      A: () => Yi,
      C: () => vi,
      G: () => di,
      J: () => si,
      c: () => Di,
      g: () => Si,
      j: () => Pi,
      m: () => Zi,
      p: () => Qi,
      t: () => Xi,
      w: () => zi
    });
    var ei = Ui(10003),
      Ri = Ui(10103),
      Wi = Ui(10108),
      mi = Ui(10115);
    let li;

    function Gi(ii, ui, Ui) {
      return 64 * (ii - 1 + Number(ii === Wi.m && void 0 !== Ui && (0, Wi.db)(ui, Ui))) + ui
    }

    function Ii() {
      if (li) return li;
      let ii = 0;
      for (const Ri of Object.keys(ei.n)) ii = Math.max(ii, ei.n[Ri].id);
      const ui = {
          rootOf: new Uint16Array(ii + 1),
          maskOf: new Int8Array(ii + 1).fill(-1),
          variants: new Map,
          joinableOf: new Uint8Array(ii + 1),
          fixedOf: new Uint8Array(ii + 1),
          paneAxisOf: new Uint8Array(ii + 1),
          paneRootOf: new Uint16Array(ii + 1),
          paneArmsOf: new Uint8Array(ii + 1),
          paneSheetOf: new Uint8Array(ii + 1),
          paneVariants: new Map,
          lookOf: new Uint16Array(ii + 1)
        },
        Ui = (ii, Ui, Ri, mi, li, Ii, vi) => {
          const Si = (0, ei.q)(li);
          ui.paneAxisOf[Si] = Ri, ui.paneRootOf[Si] = ii, Ri === Wi.m && (ui.paneArmsOf[Si] = mi & Wi.c), ui.paneSheetOf[Si] = null !== vi && void 0 !== vi ? vi : 0, ui.lookOf[Si] = Ui, Ii && (ui.rootOf[Si] = ii, ui.maskOf[Si] = mi, ui.joinableOf[Si] = Ri === Wi.m ? 0 : (0, Wi.K)(Ri));
          let Pi = ui.paneVariants.get(ii);
          Pi || (Pi = [], ui.paneVariants.set(ii, Pi)), Pi[Gi(Ri, mi, vi)] = Si
        },
        Ii = (ii, ui, ei, Ri, mi) => {
          const li = (0, Wi.O)(ei);
          for (const Gi of (0, Wi.hb)(ei) ? [li, (0, Wi.mb)(li)] : [(0, Wi.I)(ei)]) Ui(ii, ui, Wi.m, ei, (0, Wi.$)(Ri, Wi.m, ei, Gi), mi, Gi)
        };
      for (const mi of Object.keys(ei.n)) {
        const ii = ei.n[mi];
        if (Number.isNaN(Number(mi)) && "" === ii.meta.metaStr)
          if ((0, Ri.t)(mi, ei.n)) {
            const li = [];
            for (let Ui = 0; Ui <= Ri.b; Ui++) {
              const Wi = (0, ei.q)((0, Ri.s)(mi, Ui));
              li.push(Wi), ui.rootOf[Wi] = ii.id, ui.maskOf[Wi] = Ui, ui.joinableOf[Wi] = Ri.b, Wi !== ii.id && 0 !== Ui && (ui.lookOf[Wi] = ii.id)
            }
            ui.variants.set(ii.id, li);
            const Gi = (0, ei.q)((0, Wi.W)(mi), !0);
            if (null !== Gi) {
              for (const ui of [Wi.h, Wi.g])
                for (const ei of (0, Wi.S)(ui)) Ui(Gi, ii.id, ui, ei, (0, Wi.$)((0, Wi.W)(mi), ui, ei), !0, ui);
              for (const ui of Wi.l)
                for (const Ui of Wi.r) Ii(Gi, ii.id, ui | Ui, (0, Wi.W)(mi), !0)
            }
          } else if ((0, Wi.jb)(mi)) {
          const ui = (0, Wi.W)(mi),
            Ri = (0, ei.q)(ui, !0);
          if (null !== Ri) {
            for (const ei of [Wi.h, Wi.g]) Ui(Ri, ii.id, ei, 0, (0, Wi.pb)(ui, ei), !1, ei);
            for (const Ui of Wi.l) Ii(Ri, ii.id, Ui, ui, !1)
          }
        }
      }
      for (const Wi of Object.keys(ei.n)) {
        var vi;
        const ii = ei.n[Wi];
        if (!Number.isNaN(Number(Wi)) || !0 !== ii.connectedTexture || !((0, mi.u)(Wi) in ei.n)) continue;
        const Ui = (0, mi.r)(null !== (vi = ii.texturePerSide) && void 0 !== vi ? vi : []),
          li = [];
        for (let Gi = 0; Gi < 16; Gi++) {
          const Ii = (0, mi.t)(Ui, Gi),
            vi = (0, ei.q)((0, mi.v)(Wi, Ii, Ui));
          li[Ii] = vi, ui.rootOf[vi] = ii.id, ui.maskOf[vi] = Ii, ui.joinableOf[vi] = Ri.b & ~Ui, ui.fixedOf[vi] = Ui
        }
        ui.variants.set(ii.id, li)
      }
      return li = ui, ui
    }

    function vi(ii) {
      return Ii().rootOf[ii] || void 0
    }

    function Si(ii) {
      var ui;
      return null !== (ui = Ii().maskOf[ii]) && void 0 !== ui ? ui : -1
    }

    function Pi(ii) {
      var ui;
      return null !== (ui = Ii().joinableOf[ii]) && void 0 !== ui ? ui : 0
    }

    function Di(ii) {
      var ui;
      return null !== (ui = Ii().fixedOf[ii]) && void 0 !== ui ? ui : 0
    }

    function Zi(ii) {
      var ui;
      return null !== (ui = Ii().paneAxisOf[ii]) && void 0 !== ui ? ui : 0
    }

    function Xi(ii) {
      return Ii().paneRootOf[ii] || void 0
    }

    function Qi(ii) {
      var ui;
      return null !== (ui = Ii().paneArmsOf[ii]) && void 0 !== ui ? ui : 0
    }

    function zi(ii) {
      return Ii().paneSheetOf[ii] || void 0
    }

    function Yi(ii, ui, Ui, ei) {
      var Ri;
      if (ui === Wi.m && (0, Wi.hb)(Ui) && void 0 === ei) throw new Error(`The L of ${ii} with joins ${Ui} needs its sheet`);
      const mi = 0 === (Ui & ~(ui === Wi.m ? 63 : (0, Wi.K)(ui))) ? null === (Ri = Ii().paneVariants.get(ii)) || void 0 === Ri ? void 0 : Ri[Gi(ui, Ui, ei)] : void 0;
      if (void 0 === mi) throw new Error(`No glass pane variant of ${ii} across ${ui} with joins ${Ui}`);
      return mi
    }

    function di(ii, ui) {
      const Ui = vi(ii),
        ei = Zi(ii);
      if (void 0 === Ui) throw new Error(`${ii} is no connected glass`);
      return 0 === ei ? function(ii, ui) {
        var Ui;
        const ei = null === (Ui = Ii().variants.get(ii)) || void 0 === Ui ? void 0 : Ui[ui];
        if (void 0 === ei) throw new Error(`No connected glass variant of ${ii} with joins ${ui}`);
        return ei
      }(Ui, ui) : Yi(Ui, ei, ui, zi(ii))
    }

    function si(ii, ui) {
      const Ui = vi(ii),
        ei = Zi(ii);
      return void 0 !== Ui && ei !== Wi.m && vi(ui) === Ui && Zi(ui) === ei
    }
  },
  65793: ii => {
    ii.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);