export const id = 28;
export const ids = [28];
export const modules = {
  40092: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => RU,
      f: () => qU,
      g: () => lU,
      j: () => MU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(76),
      dU = aU(89),
      HU = aU(1910),
      sU = aU(2018),
      hU = aU(1906),
      DU = aU(1673),
      vU = aU(1609),
      AU = aU(40095),
      nU = aU(1455);

    function MU(UU) {
      const [pU, aU] = (0, XU.useState)((() => (0, AU.m)(UU)));
      return (0, XU.useEffect)((() => (aU((0, AU.m)(UU)), (0, AU.O)((() => {
        aU((0, AU.m)(UU))
      })))), [UU]), pU
    }

    function KU(UU, pU) {
      "function" === typeof UU ? UU(pU) : UU && (UU.current = pU)
    }

    function VU(UU) {
      let {
        tutorial: pU,
        step: aU,
        enabled: EU = !0
      } = UU;
      const cU = MU(pU);
      return EU && cU === aU
    }

    function bU(UU, pU) {
      const aU = (0, AU.o)(UU),
        EU = aU.indexOf(pU);
      return !aU.slice(EU + 1).some((pU => (0, AU.y)(UU, pU)))
    }

    function CU(UU, pU, aU, EU) {
      let {
        tutorial: cU,
        step: XU,
        waitForClick: dU = !1,
        onPrevious: HU
      } = UU;
      const sU = pU && (0, AU.u)(cU, XU),
        hU = pU && !bU(cU, XU),
        vU = dU ? EU : aU;
      let nU = null;
      sU ? nU = () => {
        null === HU || void 0 === HU || HU(), (0, AU.s)(cU, XU)
      } : hU && (nU = () => {
        (0, AU.l)(cU)
      }), (0, DU.x)("popup", null !== vU && void 0 !== vU ? vU : aU, nU, pU && null !== vU, null, sU ? void 0 : "controller:menusSkipTutorial")
    }

    function rU(UU) {
      let {
        tutorial: pU,
        step: aU,
        text: EU,
        waitForClick: cU = !1,
        onPrevious: XU
      } = UU;
      const {
        t: dU
      } = (0, vU.J)(), HU = bU(pU, aU);
      return (0, nU.jsxs)(nU.Fragment, {
        children: [(0, nU.jsx)("div", {
          className: "TutorialStepText",
          children: EU
        }), (0, nU.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, AU.u)(pU, aU) && (0, nU.jsx)(sU.e, {
            className: "TutorialStepButton",
            onClick: () => {
              null === XU || void 0 === XU || XU(), (0, AU.s)(pU, aU)
            },
            children: dU("tutorial:back")
          }), !cU && (0, nU.jsx)(sU.c, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, AU.i)(aU)
            },
            padDefaultFocus: !0,
            children: dU(HU ? "tutorial:done" : "tutorial:next")
          }), !HU && (0, nU.jsx)(sU.e, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, AU.l)(pU)
            },
            children: dU("tutorial:skip")
          })]
        })]
      })
    }
    const TU = 6;

    function fU(UU, pU) {
      const [aU, EU] = (0, XU.useState)(null);
      return (0, XU.useEffect)((() => {
        if (!pU || !UU) return void EU(null);
        let aU = 0,
          cU = null;
        const XU = () => {
          const pU = UU.getBoundingClientRect();
          cU && pU.left === cU.left && pU.top === cU.top && pU.width === cU.width && pU.height === cU.height || (cU = pU, EU(pU)), aU = requestAnimationFrame(XU)
        };
        return XU(), () => {
          cancelAnimationFrame(aU)
        }
      }), [UU, pU]), aU
    }

    function WU(UU) {
      let {
        rect: pU,
        margin: aU
      } = UU;
      const EU = Math.max(0, pU.top - aU),
        cU = pU.bottom + aU,
        XU = Math.max(0, pU.left - aU),
        dU = pU.right + aU;
      return (0, nU.jsxs)(nU.Fragment, {
        children: [(0, nU.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: EU
          }
        }), (0, nU.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: cU,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, nU.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: EU,
            left: 0,
            width: XU,
            height: cU - EU
          }
        }), (0, nU.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: EU,
            left: dU,
            right: 0,
            height: cU - EU
          }
        })]
      })
    }

    function qU(UU) {
      let {
        target: pU,
        placement: aU,
        boxRef: EU,
        className: sU,
        spotlight: DU = !0,
        spotlightMargin: vU = TU,
        children: AU
      } = UU;
      const {
        getArrowProps: MU,
        getTooltipProps: KU,
        setTooltipRef: VU,
        setTriggerRef: bU,
        update: CU
      } = (0, HU.b)({
        placement: aU,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, vU]
      });
      (0, XU.useLayoutEffect)((() => {
        bU(pU)
      }), [pU, bU]);
      const rU = fU(pU, DU);
      (0, XU.useEffect)((() => {
        null === CU || void 0 === CU || CU()
      }), [rU, CU]), (0, XU.useEffect)((() => {
        if (DU || !pU || !CU) return;
        const UU = new ResizeObserver((() => {
          CU()
        }));
        return UU.observe(pU), pU.parentElement && UU.observe(pU.parentElement), () => {
          UU.disconnect()
        }
      }), [pU, DU, CU]), (0, XU.useEffect)((() => {
        DU && (null === pU || void 0 === pU || pU.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [pU, DU]);
      const qU = (0, XU.useCallback)((UU => {
        VU(UU), EU && (EU.current = UU)
      }), [VU, EU]);
      return (0, dU.createPortal)((0, nU.jsxs)(nU.Fragment, {
        children: [rU && (0, nU.jsx)(WU, {
          rect: rU,
          margin: vU
        }), (0, nU.jsxs)("div", {
          ref: qU,
          ...KU({
            className: cU()("tooltip-container SmallTextLight TutorialStep", sU)
          }),
          children: [AU, (0, nU.jsx)("div", {
            ...MU({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, hU.j)())
    }
    const lU = (0, XU.forwardRef)((function(UU, pU) {
      let {
        placement: aU = "right",
        children: EU,
        ...cU
      } = UU;
      const dU = VU(cU),
        HU = (0, XU.useRef)(null),
        sU = (0, XU.useRef)(null);
      CU(cU, dU, HU, sU);
      const [hU, DU] = (0, XU.useState)(null), vU = EU.ref, AU = (0, XU.useCallback)((UU => {
        sU.current = UU, DU(UU), KU(pU, UU), KU(vU, UU)
      }), [pU, vU]);
      return (0, nU.jsxs)(nU.Fragment, {
        children: [(0, XU.cloneElement)(EU, {
          ref: AU
        }), dU && (0, nU.jsx)(qU, {
          target: hU,
          placement: aU,
          boxRef: HU,
          children: (0, nU.jsx)(rU, {
            ...cU
          })
        })]
      })
    }));

    function RU(UU) {
      const pU = VU(UU),
        aU = (0, XU.useRef)(null);
      return CU(UU, pU, aU, null), pU ? (0, dU.createPortal)((0, nU.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, nU.jsx)("div", {
          ref: aU,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, nU.jsx)(rU, {
            ...UU
          })
        })
      }), (0, hU.j)()) : null
    }
  },
  66599: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => hU,
      g: () => EU,
      k: () => HU,
      l: () => cU,
      n: () => dU
    });
    const EU = 1.001,
      cU = .501,
      XU = .025,
      dU = .75;
    const HU = .08,
      sU = 4;

    function hU() {
      const UU = cU,
        pU = XU,
        aU = UU - pU / 2,
        EU = (2 * UU - 2 * pU) / (2 * sU - 1),
        dU = [];
      for (const cU of [-aU, aU])
        for (const XU of [-aU, aU])
          for (let aU = 0; aU < sU; aU++) {
            const HU = -UU + pU + EU * (2 * aU + .5);
            dU.push([EU, pU, pU, HU, cU, XU]), dU.push([pU, EU, pU, cU, HU, XU]), dU.push([pU, pU, EU, cU, XU, HU])
          }
      for (const cU of [-aU, aU])
        for (const UU of [-aU, aU])
          for (const EU of [-aU, aU]) dU.push([pU, pU, pU, cU, UU, EU]);
      return dU
    }
  },
  67209: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => HU,
      f: () => sU,
      h: () => dU,
      j: () => hU,
      l: () => DU
    });
    var EU = aU(67212),
      cU = aU(66608);
    const XU = .35,
      dU = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      HU = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      sU = [.95, .2, .15];
    class hU {
      constructor() {
        this.groups = []
      }
      add(UU, pU, aU, cU, XU) {
        let dU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : EU.b;
        for (const EU of this.groups)
          if (AU(EU, cU, XU)) return EU.cells.push(UU, pU, aU), void EU.boxes.push(dU);
        this.groups.push({
          rgb: cU,
          look: XU,
          cells: [UU, pU, aU],
          boxes: [dU]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class DU {
      constructor(UU) {
        this.api = UU, this.shown = []
      }
      show(UU) {
        const pU = [];
        for (const aU of UU) {
          const UU = this.shown.findIndex((UU => {
            let {
              group: pU
            } = UU;
            return AU(pU, aU.rgb, aU.look) && nU(pU, aU)
          })); - 1 === UU ? pU.push(this.build(aU)) : (pU.push(this.shown[UU]), this.shown.splice(UU, 1))
        }
        this.dispose(), this.shown = pU
      }
      dispose() {
        for (const {
            meshes: UU
          }
          of this.shown)
          for (const pU of UU) this.api.disposeGameMesh(pU);
        this.shown = []
      }
      build(UU) {
        const {
          rgb: pU,
          look: aU,
          boxes: EU
        } = UU, dU = [pU[0] + (1 - pU[0]) * XU, pU[1] + (1 - pU[1]) * XU, pU[2] + (1 - pU[2]) * XU], HU = [this.buildMesh(UU.cells, pU, aU.alpha, ((UU, pU, cU, XU) => {
          vU(UU, pU, cU, EU[XU], aU.size, !1)
        })), this.buildMesh(UU.cells, dU, aU.alpha, ((UU, pU, cU, XU) => {
          vU(UU, pU, cU, EU[XU], aU.size, !0)
        }))];
        return aU.crossed && HU.push(this.buildMesh(UU.cells, pU, .9, ((UU, pU, EU) => {
          (0, cU.g)(UU, pU, EU, aU.size + .01, .12)
        }))), {
          group: UU,
          meshes: HU
        }
      }
      buildMesh(UU, pU, aU, EU) {
        const cU = [UU[0], UU[1], UU[2]],
          XU = [],
          dU = [];
        for (let HU = 0; HU < UU.length; HU += 3) EU(XU, dU, [UU[HU] - cU[0] + .5, UU[HU + 1] - cU[1] + .5, UU[HU + 2] - cU[2] + .5], HU / 3);
        return this.api.createGameMesh({
          positions: XU,
          indices: dU
        }, {
          rgb: [pU[0], pU[1], pU[2]],
          alpha: aU
        }, cU)
      }
    }

    function vU(UU, pU, aU, EU, XU, dU) {
      for (let HU = 0; HU < EU.length; HU += 6) {
        const sU = [0, 0, 0],
          hU = [0, 0, 0];
        for (let UU = 0; UU < 3; UU++) sU[UU] = aU[UU] + ((EU[HU + UU] + EU[HU + UU + 3]) / 2 - .5) * XU, hU[UU] = (EU[HU + UU + 3] - EU[HU + UU]) * XU;
        (0, cU.e)(UU, pU, sU, hU, dU)
      }
    }

    function AU(UU, pU, aU) {
      return UU.rgb[0] === pU[0] && UU.rgb[1] === pU[1] && UU.rgb[2] === pU[2] && UU.look === aU
    }

    function nU(UU, pU) {
      if (UU.cells.length !== pU.cells.length) return !1;
      for (let aU = 0; aU < UU.cells.length; aU++)
        if (UU.cells[aU] !== pU.cells[aU]) return !1;
      return UU.boxes.every(((UU, aU) => UU === pU.boxes[aU]))
    }
  },
  67218: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      default: () => mc
    });
    const EU = [0, 90, 180, 270],
      cU = "plotsBlueprintRequest";
    var XU = aU(76),
      dU = aU(5128),
      HU = aU(28),
      sU = aU(2010),
      hU = aU(2728),
      DU = aU(1609),
      vU = aU(1423),
      AU = aU.n(vU),
      nU = aU(2231),
      MU = aU(43804),
      KU = aU(43370),
      VU = aU(1932),
      bU = aU(2926),
      CU = aU(2724),
      rU = aU(6925),
      TU = aU(2485);

    function fU() {}
    const WU = (0, XU.createContext)({
      hint: null,
      journalRef: fU,
      placementCardRef: fU,
      buildRef: fU
    });
    var qU = aU(31);
    const lU = [
        ["farm_hut", "farm_house", "farm_barn"],
        ["rusticHome_tent", "rusticHome_cabin", "rusticHome_house"],
        ["market_stand", "market_stall", "market_shop"],
        ["castle_wall", "castle_gate", "castle_tower"]
      ],
      RU = {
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
      FU = ["small", "medium", "large"].flatMap((UU => lU.flat().filter((pU => RU[pU].tier === UU))));

    function PU(UU) {
      return RU[UU]
    }
    const IU = new Map(lU.flatMap((UU => UU.slice(1).map(((pU, aU) => [pU, UU[aU]])))));

    function ZU(UU) {
      var pU;
      return null !== (pU = IU.get(UU)) && void 0 !== pU ? pU : null
    }

    function xU(UU) {
      const pU = new Set(UU);
      return new Set(FU.filter((UU => {
        const aU = ZU(UU);
        return null === aU || pU.has(aU)
      })))
    }
    const zU = {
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

    function BU(UU, pU) {
      const aU = new Set(UU),
        EU = xU(aU);
      return FU.map((UU => {
        const cU = UU === pU;
        if (aU.has(UU)) return {
          id: UU,
          active: cU,
          note: null,
          state: "completed",
          unlockedBy: null
        };
        const XU = zU[UU],
          dU = void 0 === XU || XU.firstBuild && aU.size > 0 ? null : XU.key;
        return EU.has(UU) ? {
          id: UU,
          active: cU,
          note: dU,
          state: "open",
          unlockedBy: null
        } : {
          id: UU,
          active: cU,
          note: dU,
          state: "locked",
          unlockedBy: ZU(UU)
        }
      }))
    }

    function uU(UU) {
      const pU = UU.findIndex((UU => UU.active));
      return -1 !== pU ? pU : Math.max(0, UU.findIndex((UU => "open" === UU.state)))
    }
    const YU = "plotsJournalChanged";
    class NU {
      constructor(UU, pU) {
        this.api = UU, this.placement = pU, this.pages = null, this.openRequested = null, this.openedOffered = !1, this.reported = new Set, this.onOpened = () => {
          this.placement.stop(), this.report(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
        }, this.build = UU => {
          this.placement.start(UU), (0, dU.n)()
        }, this.putAway = () => {
          this.api.sendMessageToServer(cU, {
            plotsBlueprintAction: "plotsCancel"
          })
        }
      }
      getPages() {
        return this.pages
      }
      bA(UU) {
        let [, pU, aU] = UU;
        this.pages = BU(pU, aU), qU.n.Ov(YU, this.pages, !0)
      }
      openFromServer(UU) {
        let [, pU] = UU;
        this.openRequested = pU, this.rA()
      }
      rA() {
        const UU = this.openRequested;
        null === UU || HU.e.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, nU.s)() || (0, TU.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = UU, (0, dU.D)()))
      }
      report(UU) {
        this.reported.has(UU) || (this.reported.add(UU), this.api.sendMessageToServer(cU, {
          plotsBlueprintAction: "plotsReport",
          plotsReportStep: UU
        }))
      }
    }
    var LU = aU(1455);
    const GU = "KeyJ";

    function SU(UU) {
      let {
        journal: pU
      } = UU;
      const aU = (0, sU.e)(YU, pU.getPages()),
        {
          isTouchScreen: EU
        } = (0, HU.o)(["isTouchScreen"]),
        {
          t: cU
        } = (0, DU.J)(),
        hU = (0, XU.useContext)(WU),
        vU = null !== aU;
      return (0, XU.useEffect)((() => vU ? (0, MU.c)(GU) : void 0), [vU]), (0, rU.c)((UU => vU && UU.code === GU && !UU.repeat && !(0, TU.isTypingInInput)()), (UU => {
        (0, nU.Z)(UU, !0, dU.D)
      })), null === aU ? null : (0, LU.jsx)(KU.d, {
        placement: "topRight",
        children: (0, LU.jsx)("div", {
          className: "PlotsJournalButtonContainer",
          children: (0, LU.jsxs)("button", {
            ref: hU.journalRef,
            type: "button",
            className: AU()("PlotsJournalButton SmallTextBold", {
              Touch: EU
            }),
            onClick: dU.D,
            children: [(0, LU.jsx)("span", {
              className: "PlotsJournalButtonIcon",
              children: (0, LU.jsx)(bU.d, {
                itemName: "Book",
                amount: 0
              })
            }), cU("plotsGame:journalButton"), !EU && (0, LU.jsx)(CU.e, {
              className: "PlotsJournalButtonKey",
              keyCode: GU
            }), "openJournal" === hU.hint && (0, LU.jsx)(VU.d, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon HandLeftAnim PlotsJournalButtonHand"
            })]
          })
        })
      })
    }
    var iU = aU(10610);
    const jU = [0, 90, 180, 270],
      eU = /^(meta\|rot\d)\|([lrud]+)$/,
      QU = "nesw",
      tU = /^meta\|([nesw]*)\|?(Stacked)?$/,
      JU = ["nx", "px", "ny", "py", "nz", "pz"],
      yU = [
        [-1, 0, 0],
        [1, 0, 0],
        [0, -1, 0],
        [0, 1, 0],
        [0, 0, -1],
        [0, 0, 1]
      ],
      kU = /^meta\|conn\|([a-z_]+)$/;

    function oU(UU, pU, aU) {
      const EU = new Set(UU.split("_").map((UU => {
        const [EU, cU, XU] = yU[JU.indexOf(UU)];
        let [dU, HU] = [EU, XU];
        aU && ([dU, HU] = [HU, dU]);
        for (let aU = 0; aU < pU; aU++)[dU, HU] = [-HU, dU];
        return yU.findIndex((UU => UU[0] === dU && UU[1] === cU && UU[2] === HU))
      })));
      return JU.filter(((UU, pU) => EU.has(pU))).join("_")
    }
    const gU = /^(meta\|rot\d(?:\|Up|\|Down)?)\|conn\|([a-z_]+)$/,
      mU = /(?:^| )Glass Pane$/,
      wU = /^Patterned .+ Glass Pane$/,
      OU = /^meta\|([xz])(?:\|([a-z_]+))?$/,
      Up = /^meta\|arms\|([a-z_]+)(?:\|([xz]))?$/,
      pp = {
        x: "ny_py_nz_pz",
        z: "nx_px_ny_py"
      };

    function ap(UU) {
      const pU = UU.split("_").filter((UU => !UU.endsWith("y")));
      return 2 !== pU.length ? void 0 : pU[0][0] === pU[1][0] ? "z" : "x"
    }

    function Ep(UU, pU, aU, EU) {
      var cU, XU;
      const dU = UU => (Number(EU) + aU) % 2 === 0 ? UU : "x" === UU ? "z" : "x",
        [, HU, sU] = null !== (cU = Up.exec(pU)) && void 0 !== cU ? cU : [];
      if (void 0 !== HU) {
        const pU = oU(HU, aU, EU),
          cU = null !== sU && void 0 !== sU ? sU : ap(HU),
          XU = cU && dU(cU);
        return `${UU}|meta|arms|${pU}${XU===ap(pU)?"":`|${XU}`}`
      }
      const [, hU = "z", DU] = null !== (XU = OU.exec(pU)) && void 0 !== XU ? XU : [], vU = dU(hU);
      if (wU.test(UU)) return "z" === vU ? UU : `${UU}|meta|x`;
      const AU = null !== DU && void 0 !== DU ? DU : pp[hU],
        nU = "none" === AU ? "" : oU(AU, aU, EU);
      return "z" === vU && nU === pp.z ? UU : `${UU}|meta|${vU}|${""===nU?"none":nU}`
    }
    const cp = function(UU) {
      const pU = new WeakMap;
      return (aU, EU) => {
        let cU = pU.get(aU);
        return void 0 === cU && (cU = UU(aU, EU), pU.set(aU, cU)), cU
      }
    }((UU => new Xp(UU)));
    class Xp {
      constructor(UU) {
        this.blockMetadata = UU, this.blockIdMappings = new Map, this.maxBlockId = void 0;
        const pU = new Set(Object.keys(UU).map((pU => UU[pU].id)));
        pU.add(0), this.maxBlockId = Math.max(...pU)
      }
      static
      for (UU) {
        return cp(UU)
      }
      getBlockIdMapping(UU, pU) {
        const aU = this.getBlockIdMappingKey(UU, pU);
        let EU = this.blockIdMappings.get(aU);
        return void 0 === EU && jU.includes(UU) && (EU = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, UU, pU), this.blockIdMappings.set(aU, EU)), EU
      }
      turnBlockId(UU, pU, aU) {
        return this.mapBlockId(this.blockMetadata[UU], pU, this.getRotationMapping(pU, aU), aU)
      }
      getBlockIdMappingKey(UU, pU) {
        return `r${UU}|m${Number(pU)}`
      }
      createBlockIdMapping(UU, pU, aU, EU) {
        const cU = new Uint16Array(pU + 1),
          XU = this.getRotationMapping(aU, EU);
        for (const dU in UU) {
          const pU = UU[dU];
          cU[pU.id] = this.mapBlockId(pU, aU, XU, EU)
        }
        return cU
      }
      getRotationMapping(UU, pU) {
        const aU = Math.round(UU / 90),
          EU = new Uint8Array(4);
        for (let cU = 0; cU < 4; cU++) EU[cU] = (4 + cU - aU) % 4;
        if (pU) {
          let UU = EU[0];
          EU[0] = EU[1], EU[1] = UU, UU = EU[2], EU[2] = EU[3], EU[3] = UU
        }
        return EU
      }
      mapBlockId(UU, pU, aU, EU) {
        var cU, XU, dU, HU;
        const {
          blockMetadata: sU
        } = this, hU = Math.round(pU / 90), {
          id: DU,
          meta: vU
        } = UU, {
          rot: AU,
          rootName: nU,
          metaStr: MU
        } = vU;
        let KU;
        const [, VU, bU] = null !== (cU = tU.exec(MU)) && void 0 !== cU ? cU : [], CU = !0 === (null === (XU = sU[nU]) || void 0 === XU ? void 0 : XU.connectedTexture) ? null === (dU = kU.exec(MU)) || void 0 === dU ? void 0 : dU[1] : void 0, rU = !0 === (null === (HU = sU[nU]) || void 0 === HU ? void 0 : HU.connectedTexture) ? gU.exec(MU) : null;
        if (null !== rU) {
          var TU, fU, WU;
          const [, UU, cU] = rU, XU = `${nU}|${UU}`, dU = sU[nU], HU = null !== (TU = sU[XU]) && void 0 !== TU ? TU : dU.rootMetaDesc === XU ? dU : void 0, vU = void 0 === HU ? void 0 : sU[this.mapBlockId(HU, pU, aU, EU)], AU = null === vU || void 0 === vU ? void 0 : vU.name;
          KU = null !== (fU = null === (WU = sU[`${void 0===AU||AU.includes("|meta|")?AU:`${AU}|meta|rot1`}|conn|${oU(cU,hU,EU)}`]) || void 0 === WU ? void 0 : WU.id) && void 0 !== fU ? fU : DU
        } else if (mU.test(nU)) {
          var qU, lU;
          KU = null !== (qU = null === (lU = sU[Ep(nU, MU, hU, EU)]) || void 0 === lU ? void 0 : lU.id) && void 0 !== qU ? qU : DU
        } else if (void 0 !== CU) {
          var RU, FU;
          KU = null !== (RU = null === (FU = sU[`${nU}|meta|conn|${oU(CU,hU,EU)}`]) || void 0 === FU ? void 0 : FU.id) && void 0 !== RU ? RU : DU
        } else if (void 0 !== VU) {
          var PU, IU;
          KU = null !== (PU = null === (IU = sU[`${nU}|meta|${[QU.split("").filter(((UU,pU)=>VU.split("").some((UU=>{const aU=QU.indexOf(UU);return((EU?3-aU:aU)+hU)%4===pU})))).join(""),bU].filter(Boolean).join("|")}`]) || void 0 === IU ? void 0 : IU.id) && void 0 !== PU ? PU : DU
        } else if (null === AU) KU = DU;
        else {
          var ZU, xU, zU;
          const UU = aU[AU - 1] + 1;
          let pU = MU.replace(`rot${AU}`, `rot${UU}`);
          EU && vU.stairsCorner && (pU = pU.replace(/(Left|Right)$/, (UU => "Left" === UU ? "Right" : "Left"))), EU && "Chest" === nU && (pU = pU.replace(/\|(left|right)$/, ((UU, pU) => "left" === pU ? "|right" : "|left"))), EU && "door" === (null === (ZU = sU[nU]) || void 0 === ZU ? void 0 : ZU.model) && (pU = pU.endsWith("|right") ? pU.slice(0, -6) : `${pU}|right`);
          const cU = eU.exec(pU);
          if (EU && null !== cU) {
            const UU = "lrud".split("").filter((UU => cU[2].includes("l" === UU ? "r" : "r" === UU ? "l" : UU)));
            pU = `${cU[1]}|${UU.join("")}`
          }
          const XU = `${nU}|${pU}`;
          if (KU = null !== (xU = null === (zU = sU[XU]) || void 0 === zU ? void 0 : zU.id) && void 0 !== xU ? xU : null, null === KU) {
            const UU = sU[nU];
            KU = UU.rootMetaDesc === XU ? UU.id : DU
          }
        }
        return KU
      }
    }

    function dp(UU, pU, aU) {
      let EU = null,
        cU = null,
        XU = !1;
      switch (UU) {
        case 0:
          break;
        case 90:
          EU = pU - 1, XU = !0;
          break;
        case 180:
          EU = pU - 1, cU = aU - 1;
          break;
        case 270:
          cU = aU - 1, XU = !0;
          break;
        default:
          throw new Error(`Invalid rotation: ${UU}`)
      }
      return {
        xRotationMappedOrigin: EU,
        zRotationMappedOrigin: cU,
        shouldSwapXZ: XU
      }
    }

    function Hp(UU, pU, aU) {
      let {
        xRotationMappedOrigin: EU,
        shouldSwapXZ: cU
      } = aU;
      const XU = cU ? pU : UU;
      return null === EU ? XU : EU - XU
    }

    function sp(UU, pU, aU) {
      let {
        zRotationMappedOrigin: EU,
        shouldSwapXZ: cU
      } = aU;
      const XU = cU ? UU : pU;
      return null === EU ? XU : EU - XU
    }
    const hp = {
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
      Dp = new Map;

    function vp(UU, pU) {
      const aU = `${UU}|${pU}`;
      let EU = Dp.get(aU);
      if (void 0 === EU) {
        const {
          size: cU,
          palette: XU,
          layers: dU
        } = hp[UU], HU = 90 === pU || 270 === pU, [sU, hU] = HU ? [cU[2], cU[0]] : [cU[0], cU[2]], DU = dp(pU, sU, hU), vU = Xp.for(iU.l), AU = XU.map((UU => (0, iU.i)(vU.turnBlockId((0, iU.n)(UU), pU, !1)))), nU = [];
        dU.forEach(((UU, pU) => {
          UU.split(" ").forEach(((UU, aU) => {
            for (let EU = 0; EU < UU.length; EU++)
              if ("." !== UU[EU]) {
                const cU = [Hp(EU, aU, DU), pU, sp(EU, aU, DU)];
                nU.push({
                  offset: cU,
                  block: AU[UU.charCodeAt(EU) - "a".charCodeAt(0)]
                })
              }
          }))
        })), EU = {
          size: [sU, cU[1], hU],
          cells: nU
        }, Dp.set(aU, EU)
      }
      return EU
    }
    const Ap = "plotsBuildProgressChanged",
      np = new Map;

    function Mp(UU) {
      let pU = np.get(UU);
      if (void 0 === pU) {
        const EU = [];
        for (const {
            offset: pU
          }
          of vp(UU, 0).cells) {
          var aU;
          EU[pU[1]] = (null !== (aU = EU[pU[1]]) && void 0 !== aU ? aU : 0) + 1
        }
        pU = EU, np.set(UU, pU)
      }
      return pU
    }

    function Kp(UU, pU, aU) {
      let EU = 0,
        cU = 0;
      return Mp(UU).forEach(((UU, aU) => {
        EU += UU, aU > pU && (cU += UU)
      })), {
        id: UU,
        filled: EU - cU - aU,
        total: EU
      }
    }
    class Vp {
      constructor() {
        this.shown = null, this.topOpen = 0, this.progress = null
      }
      get() {
        return this.progress
      }
      show(UU) {
        this.shown = UU, this.topOpen = 0, null === UU && this.Ov(null)
      }
      update(UU, pU, aU) {
        const EU = this.shown;
        null !== EU && (UU >= pU && (this.topOpen = aU), this.Ov(Kp(EU.id, pU - EU.y, UU >= pU ? aU : this.topOpen + aU)))
      }
      Ov(UU) {
        const pU = this.progress;
        (null === UU || void 0 === UU ? void 0 : UU.id) === (null === pU || void 0 === pU ? void 0 : pU.id) && (null === UU || void 0 === UU ? void 0 : UU.filled) === (null === pU || void 0 === pU ? void 0 : pU.filled) && (null === UU || void 0 === UU ? void 0 : UU.total) === (null === pU || void 0 === pU ? void 0 : pU.total) || (this.progress = UU, qU.n.Ov(Ap, UU, !0))
      }
    }
    const bp = "plotsPlotChanged",
      Cp = "plotsGuideChanged",
      rp = "plotsGuideDone";
    class Tp {
      constructor() {
        this.plot = ["none"], this.guide = ["none"]
      }
      getPlot() {
        return this.plot
      }
      receivePlot(UU) {
        this.plot = UU, qU.n.Ov(bp, UU, !0)
      }
      getGuide() {
        return this.guide
      }
      receiveGuide(UU) {
        this.guide = UU, qU.n.Ov(Cp, UU, !0)
      }
      receiveGuideDone() {
        qU.n.Ov(rp, void 0, !0)
      }
    }
    var fp = aU(1673),
      Wp = aU(67139),
      qp = aU(40092),
      lp = aU(2034);

    function Rp(UU) {
      let {
        onSkip: pU,
        className: aU
      } = UU;
      const {
        t: EU
      } = (0, DU.J)();
      return (0, LU.jsx)("button", {
        type: "button",
        className: AU()("PlotsGuideSkipButton", aU),
        ...(0, lp.f)(pU, "pointerup"),
        children: EU("tutorial:skip")
      })
    }

    function Fp(UU) {
      let {
        target: pU,
        placement: aU,
        spotlight: EU = null,
        children: cU
      } = UU;
      const {
        t: dU
      } = (0, DU.J)(), HU = (0, XU.useRef)(pU);
      return HU.current = pU, (0, fp.x)("popup", HU, null === EU ? null : EU.onSkip, null !== EU, null, "controller:menusSkipTutorial"), (0, LU.jsxs)(qp.f, {
        target: pU,
        placement: aU,
        className: AU()("PlotsGuideBubble", {
          Passive: null === EU
        }),
        spotlight: null !== EU,
        spotlightMargin: 30,
        children: [(0, LU.jsxs)("div", {
          className: "PlotsGuideBubbleHeader",
          children: [(0, LU.jsx)("img", {
            className: "PlotsGuideBubblePortrait",
            src: Wp,
            alt: "",
            draggable: !1
          }), (0, LU.jsx)("span", {
            className: "PlotsGuideBubbleSpeaker",
            children: dU("plotsGame:maverickName")
          }), null !== EU && (0, LU.jsx)(Rp, {
            onSkip: EU.onSkip
          })]
        }), (0, LU.jsx)("p", {
          className: "PlotsGuideBubbleText",
          children: cU
        })]
      })
    }

    function Pp(UU) {
      let {
        className: pU,
        icon: aU,
        title: EU,
        children: cU
      } = UU;
      return (0, LU.jsxs)("div", {
        className: AU()("PlotsCard", pU),
        role: "status",
        "data-passing-over-row": "",
        children: [(0, LU.jsx)("span", {
          className: "PlotsCardIcon",
          children: (0, LU.jsx)(VU.d, {
            name: aU
          })
        }), (0, LU.jsxs)("div", {
          className: "PlotsCardBody",
          children: [(0, LU.jsx)("div", {
            className: "PlotsCardTitle SmallTextBold",
            children: EU
          }), cU]
        })]
      })
    }

    function Ip(UU) {
      let {
        progress: pU,
        goal: aU
      } = UU;
      const EU = Math.min(pU, aU);
      return (0, LU.jsxs)("div", {
        className: "PlotsProgress",
        children: [(0, LU.jsx)("div", {
          className: "PlotsProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": aU,
          "aria-valuenow": EU,
          children: (0, LU.jsx)("div", {
            className: "PlotsProgressBarFill",
            style: {
              transform: `scaleX(${EU/aU})`
            }
          })
        }), (0, LU.jsxs)("span", {
          className: "PlotsProgressCount",
          children: [EU, "/", aU]
        })]
      })
    }

    function Zp(UU) {
      let {
        progress: pU,
        guide: aU
      } = UU;
      const {
        t: EU
      } = (0, DU.J)(), {
        isTouchScreen: cU
      } = (0, HU.o)(["isTouchScreen"]), XU = pU.filled < 5;
      return (0, LU.jsxs)(LU.Fragment, {
        children: [(XU || pU.total - pU.filled <= 5) && (0, LU.jsx)("div", {
          className: "PlotsGuideHandLayer",
          children: (0, LU.jsx)("div", {
            ref: aU.bindHand,
            className: "PlotsGuideHand",
            children: (0, LU.jsx)(VU.d, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon"
            })
          })
        }), (0, LU.jsx)(KU.d, {
          placement: "bottom",
          children: (0, LU.jsxs)(Pp, {
            icon: "hammer",
            title: EU(PU(pU.id).displayName.translationKey),
            children: [XU && (0, LU.jsx)("div", {
              className: "PlotsCardHint SmallTextLight",
              children: cU ? EU("plotsGame:guideBuildTouch") : xp(EU)
            }), (0, LU.jsx)(Ip, {
              progress: pU.filled,
              goal: pU.total
            })]
          })
        })]
      })
    }

    function xp(UU) {
      const pU = hU.D["alt-fire"][0];
      return "Mouse3" === pU ? UU("plotsGame:guideBuildRightClick") : UU("plotsGame:guideBuildKeys", {
        key: (0, hU.q)(pU)
      })
    }

    function zp() {
      return (0, LU.jsx)("div", {
        className: "PlotsGuideDragHand",
        children: (0, LU.jsx)(VU.d, {
          name: "hand-back-point-up",
          className: "SmallTextBold TouchTutorialIcon"
        })
      })
    }

    function Bp(UU, pU, aU) {
      return "none" === UU[0] || aU.hudHidden || aU.journalOpen || aU.covered ? null : null !== aU.placing ? aU.placing : null !== pU ? "build" : "choose" === UU[1] ? "openJournal" : null
    }
    var Yp = aU(1428),
      Np = aU(1436),
      Lp = aU(1705),
      Gp = aU(6291),
      Sp = aU(46357),
      ip = aU(10648);
    const jp = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0],
      [0, -1, 0]
    ];
    var ep = aU(10666),
      Qp = aU(66590),
      tp = aU(10663);
    const Jp = {
      1: [0, -1],
      2: [-1, 0],
      3: [0, 1],
      4: [1, 0]
    };

    function yp(UU) {
      let [pU, aU] = UU;
      return [-aU, pU]
    }

    function kp(UU, pU) {
      return UU[0] === pU[0] && UU[1] === pU[1]
    }

    function op(UU, pU) {
      return UU[0] * pU[0] + UU[1] * pU[1] === 0
    }
    const gp = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];
    var mp = aU(10689);

    function wp(UU, pU, aU, EU, cU) {
      return pU < mp.m || pU >= mp.m + mp.q || Math.floor(UU / mp.w) === Math.floor(EU / mp.w) && Math.floor(aU / mp.w) === Math.floor(cU / mp.w)
    }
    const Op = "Splitter",
      Ua = "Sorting Gate",
      pa = new Set(mp.L),
      aa = new Set([...mp.L, "Belt Loader", "Fast Loader", Ua]),
      Ea = new Set(mp.s),
      ca = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0],
        [0, -1, 0]
      ];

    function Xa(UU) {
      var pU, aU;
      return null !== (pU = null === (aU = iU.l[UU]) || void 0 === aU ? void 0 : aU.meta.rootName) && void 0 !== pU ? pU : ""
    }

    function da(UU) {
      return Xa(UU) === mp.e && (0, mp.T)(iU.l[UU].name)
    }

    function Ha(UU, pU, aU) {
      var EU;
      const cU = null === (EU = iU.l[UU]) || void 0 === EU ? void 0 : EU.meta;
      if (!cU) return !1;
      const XU = cU.rootName,
        dU = aa.has(XU) || da(UU);
      if (!dU && !Ea.has(XU) && XU !== Op) return !1;
      const [HU, sU] = mp.d[cU.rot - 1];
      if (dU && HU === -pU && sU === -aU) return !0;
      if (Ea.has(XU)) return HU === pU && sU === aU;
      const hU = iU.l[UU].name;
      return (XU === Op ? (0, mp.$)(hU, HU, sU) : XU === Ua ? [(0, mp.P)(hU, HU, sU)] : []).some((UU => {
        let [EU, cU] = UU;
        return EU === -pU && cU === -aU
      }))
    }

    function sa(UU, pU, aU, EU, cU) {
      const [XU, dU] = mp.d[cU - 1], HU = (cU, XU) => Ha(UU(pU + cU, aU, EU + XU), cU, XU), sU = UU(pU - XU, aU, EU - dU), hU = Xa(sU) === Op && iU.l[sU].meta.rot === cU;
      if (1 === mp.b[Xa(UU(pU, aU - 1, EU))] || -1 === mp.b[Xa(UU(pU, aU + 1, EU))] || hU || HU(-XU, -dU)) return null;
      const DU = HU(-dU, XU);
      return DU === HU(dU, -XU) ? null : DU ? "turnLeft" : "turnRight"
    }

    function ha(UU, pU, aU, EU, cU) {
      const [XU, dU] = mp.d[cU - 1];
      for (let HU = 1; HU <= mp.I; HU++) {
        const [sU, hU] = [pU - XU * HU, EU - dU * HU], DU = UU(sU, aU, hU);
        if (Xa(DU) === mp.e && iU.l[DU].meta.rot === cU && wp(pU, aU, EU, sU, hU)) return (0, iU.n)((0, mp.ab)(cU, !da(DU)))
      }
      return (0, iU.n)((0, mp.ab)(cU, !1))
    }
    var Da = aU(10654),
      va = aU(10677);
    const Aa = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function na(UU) {
      var pU, aU;
      const EU = null === (pU = iU.l[UU]) || void 0 === pU ? void 0 : pU.meta;
      return (null === EU || void 0 === EU ? void 0 : EU.rootName) !== va.j ? null : {
        rot: null !== (aU = EU.rot) && void 0 !== aU ? aU : 1,
        half: (0, va.f)(EU.rootName, EU.metaStr)
      }
    }

    function Ma(UU, pU, aU, EU) {
      return na(UU(pU, aU, EU))
    }

    function Ka(UU, pU) {
      return null !== pU ? (0, va.e)(va.j, UU, pU) : 1 === UU ? va.j : `${va.j}|meta|rot${UU}`
    }

    function Va(UU, pU, aU, EU, cU) {
      let {
        rot: XU,
        half: dU
      } = cU;
      const [HU, sU] = (0, va.i)(XU, dU), hU = Ma(UU, pU + HU, aU, EU + sU);
      return null !== hU && hU.rot === XU && hU.half === va.n[dU]
    }

    function ba(UU, pU, aU, EU, cU) {
      return null === cU.half || !Va(UU, pU, aU, EU, cU)
    }
    var Ca = aU(10713),
      ra = aU(66568),
      Ta = aU(10720);
    const fa = [0, 1, 4, 5];

    function Wa(UU, pU) {
      return pU === Ta.l || void 0 === (0, ra.w)(UU) || (0, ra.f)(UU) === (0, Ta.M)(pU)
    }

    function qa(UU, pU, aU, EU) {
      return 0 !== pU && (aU ? Wa(UU, pU) : !EU || void 0 === (0, ra.w)(UU) || pU === Ta.l)
    }

    function la(UU, pU, aU, EU, cU, XU) {
      let dU = 0;
      for (const HU of fa) {
        const [sU, hU, DU] = Ca.h[HU], vU = UU(pU + sU, aU + hU, EU + DU), AU = (0, ra.l)(vU);
        if (0 === AU || (0, ra.n)(vU) !== cU) continue;
        const nU = 1 << (1 ^ HU),
          MU = AU === Ta.l ? (0, ra.m)(vU) : (0, Ta.H)(AU, 0),
          KU = AU === Ta.l || void 0 === (0, ra.w)(vU) || 0 !== ((0, ra.f)(vU) & nU),
          VU = AU !== Ta.l || 0 !== (XU & 1 << HU);
        MU & nU && KU && VU && (dU |= 1 << HU)
      }
      return dU
    }

    function Ra(UU, pU, aU, EU, cU) {
      let XU = 0;
      for (const dU of fa) {
        if (0 === (cU & 1 << dU)) continue;
        const [HU, sU, hU] = Ca.h[dU], DU = UU(pU + HU, aU + sU, EU + hU), vU = (0, ra.l)(DU);
        if (0 === vU) continue;
        0 === ((vU === Ta.l ? (0, ra.m)(DU) : (0, Ta.H)(vU, 0)) & 1 << (1 ^ dU)) && (XU |= 1 << dU)
      }
      return XU
    }

    function Fa(UU) {
      return (0, ra.l)(UU) === Ta.l ? (0, ra.m)(UU) : 0
    }

    function Pa(UU, pU, aU, EU) {
      return UU.some((UU => {
        let {
          pos: [cU, XU, dU]
        } = UU;
        return XU === aU && Math.abs(cU - pU) + Math.abs(dU - EU) <= 1
      }))
    }

    function Ia(UU, pU, aU, EU) {
      return UU.find((UU => {
        let {
          pos: cU
        } = UU;
        return cU[0] === pU && cU[1] === aU && cU[2] === EU
      }))
    }

    function Za(UU, pU, aU, EU, cU, XU, dU, HU) {
      const sU = (0, ra.p)(cU),
        hU = void 0 === sU ? 0 : (0, Ta.H)(sU, 0);
      if (0 === hU || (dU & hU) !== hU || void 0 !== Ia(HU, pU, aU, EU)) return 0;
      const DU = la(((pU, aU, EU) => {
        var cU, XU;
        return null !== (cU = null === (XU = Ia(HU, pU, aU, EU)) || void 0 === XU ? void 0 : XU.fromBlock) && void 0 !== cU ? cU : UU(pU, aU, EU)
      }), pU, aU, EU, XU, dU);
      return (DU & hU) === hU ? DU & ~dU : 0
    }

    function xa(UU, pU, aU) {
      const EU = (0, ra.n)(UU);
      return 0 === (Ta.p & 1 << aU) && void 0 !== EU && (0, ra.n)(pU) === EU && 0 !== ((0, ra.m)(pU) & 1 << (0, Ca.q)(aU))
    }

    function za(UU, pU, aU, EU, cU) {
      const XU = (0, ra.f)(cU),
        dU = (0, ra.h)(cU);
      if ((XU & dU) === dU) return cU;
      let HU = XU;
      return Ca.h.forEach(((XU, sU) => {
        let [hU, DU, vU] = XU;
        if (0 === (HU & dU & 1 << sU)) return;
        const AU = UU(pU + hU, aU + DU, EU + vU);
        (0, ra.B)(AU, cU) || xa(cU, AU, sU) || (HU &= ~(1 << sU))
      })), HU === XU ? cU : (0, ra.x)(cU, HU)
    }
    var Ba = aU(66834),
      ua = aU(7017);

    function Ya(UU) {
      const pU = iU.l[UU];
      if (void 0 === pU || 0 === UU) return null;
      const {
        rootName: aU,
        rot: EU,
        open: cU,
        metaStr: XU
      } = pU.meta;
      return "door" !== iU.l[aU].model || aU.startsWith("_") || null === EU || null === cU ? null : {
        root: aU,
        rot: EU,
        open: cU,
        hingeRight: (0, ua.f)(XU)
      }
    }

    function Na(UU) {
      let {
        root: pU,
        rot: aU,
        open: EU,
        hingeRight: cU
      } = UU;
      return cU ? (0, iU.n)((0, ua.j)(pU, aU, EU)) : 1 !== aU || EU ? (0, iU.n)(`${pU}|meta|rot${aU}|${EU?"open":"closed"}`) : (0, iU.n)(pU)
    }
    const La = [new class {
      constructor() {
        this.reshapeOffsets = gp
      }
      handles(UU) {
        var pU;
        return "Stairs" === (null === (pU = iU.l[UU]) || void 0 === pU ? void 0 : pU.model)
      }
      affects(UU) {
        return this.handles(UU)
      }
      shape(UU, pU, aU, EU, cU) {
        const XU = this.stairsOf(cU),
          dU = this.cornerAt(UU, pU, aU, EU, XU),
          HU = XU.half === tp.b.top ? "top" : "bot";
        return (0, iU.n)(`${iU.l[cU].meta.rootName}|meta|rot${XU.rot}|${HU}${null===dU?"":`|${dU}`}`)
      }
      stairsOf(UU) {
        const {
          rot: pU,
          halfblockPlacement: aU
        } = iU.l[UU].meta;
        return {
          rot: pU,
          half: aU
        }
      }
      stairsAt(UU, pU, aU, EU) {
        const cU = UU(pU, aU, EU);
        return this.handles(cU) ? this.stairsOf(cU) : null
      }
      cornerAt(UU, pU, aU, EU, cU) {
        let {
          rot: XU,
          half: dU
        } = cU;
        const HU = Jp[XU],
          sU = cU => {
            let [HU, sU] = cU;
            const hU = this.stairsAt(UU, pU + HU, aU, EU + sU);
            return null !== hU && hU.rot === XU && hU.half === dU
          },
          hU = this.stairsAt(UU, pU + HU[0], aU, EU + HU[1]);
        if (null !== hU && hU.half === dU) {
          const UU = Jp[hU.rot];
          if (op(HU, UU) && !sU([-UU[0], -UU[1]])) return kp(UU, yp(HU)) ? "outerLeft" : "outerRight"
        }
        const DU = this.stairsAt(UU, pU - HU[0], aU, EU - HU[1]);
        if (null !== DU && DU.half === dU) {
          const UU = Jp[DU.rot];
          if (op(HU, UU) && !sU(UU)) return kp(UU, yp(HU)) ? "innerLeft" : "innerRight"
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = jp, this.rootIds = new Set(ip.f.map((UU => (0, iU.n)(UU))))
      }
      handles(UU) {
        var pU;
        const aU = null === (pU = iU.l[UU]) || void 0 === pU ? void 0 : pU.meta;
        return void 0 !== aU && this.rootIds.has(aU.rootId)
      }
      affects(UU) {
        return this.handles(UU)
      }
      placedBy(UU) {
        return iU.l[UU].meta.rootName === ip.l ? null : ip.l
      }
      shape(UU, pU, aU, EU, cU) {
        const {
          rootId: XU,
          rootName: dU,
          rot: HU
        } = iU.l[cU].meta;
        let sU = 0;
        return ip.r[HU].forEach(((cU, dU) => {
          var hU;
          let [DU, vU, AU] = cU;
          const nU = null === (hU = iU.l[UU(pU + DU, aU + vU, EU + AU)]) || void 0 === hU ? void 0 : hU.meta;
          (null === nU || void 0 === nU ? void 0 : nU.rootId) === XU && nU.rot === HU && (sU |= 1 << dU)
        })), (0, iU.n)((0, ip.c)(dU, HU, sU))
      }
    }, ...ep.e.map((UU => new Qp.d(UU))), new class {
      constructor() {
        this.reshapeOffsets = ca
      }
      handles(UU) {
        const pU = Xa(UU);
        return pa.has(pU) || pU === mp.e
      }
      affects(UU) {
        const pU = Xa(UU);
        return aa.has(pU) || Ea.has(pU) || pU === Op || pU === mp.e || void 0 !== mp.b[pU]
      }
      shape(UU, pU, aU, EU, cU, XU) {
        const {
          rootName: dU,
          rot: HU
        } = iU.l[cU].meta;
        return dU === mp.e ? XU ? cU : ha(UU, pU, aU, EU, HU) : (0, iU.n)((0, mp.M)(dU, HU, sa(UU, pU, aU, EU, HU)))
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = Aa, this.rootId = (0, iU.n)(va.j)
      }
      handles(UU) {
        var pU;
        return (null === (pU = iU.l[UU]) || void 0 === pU ? void 0 : pU.meta.rootId) === this.rootId
      }
      affects(UU) {
        return this.handles(UU)
      }
      shape(UU, pU, aU, EU, cU, XU, dU) {
        const HU = na(cU);
        return XU ? (0, iU.n)(Ka(HU.rot, this.reshapedHalf(UU, pU, aU, EU, HU))) : (0, iU.n)(Ka(HU.rot, dU ? null : this.placedHalf(UU, pU, aU, EU, HU.rot)))
      }
      placedHalf(UU, pU, aU, EU, cU) {
        const [XU, dU] = Da.c[cU];
        for (const [HU, sU] of [
            ["right", 1],
            ["left", -1]
          ]) {
          const hU = pU + sU * XU,
            DU = EU + sU * dU,
            vU = Ma(UU, hU, aU, DU);
          if (null !== vU && vU.rot === cU && ba(UU, hU, aU, DU, vU)) return HU
        }
        return null
      }
      reshapedHalf(UU, pU, aU, EU, cU) {
        if (null !== cU.half && Va(UU, pU, aU, EU, cU)) return cU.half;
        for (const XU of ["right", "left"]) {
          const [dU, HU] = (0, va.i)(cU.rot, XU), sU = Ma(UU, pU + dU, aU, EU + HU);
          if (null !== sU && sU.rot === cU.rot && sU.half === va.n[XU]) return XU
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = Ca.h
      }
      handles(UU) {
        return void 0 !== (0, ra.w)(UU) || 0 !== (0, ra.l)(UU)
      }
      affects(UU) {
        return this.handles(UU)
      }
      shape(UU, pU, aU, EU, cU, XU, dU, HU) {
        if (qa(cU, (0, ra.l)(cU), XU, dU)) return XU && void 0 !== HU && !Pa(HU, pU, aU, EU) ? cU : this.standingPane(UU, pU, aU, EU, cU, XU, HU);
        if (XU) return za(UU, pU, aU, EU, cU);
        const sU = (0, ra.c)(cU);
        return (0, ra.x)(cU, dU ? sU : sU | (0, ra.h)(cU))
      }
      standingPane(UU, pU, aU, EU, cU, XU, dU) {
        const HU = (0, ra.n)(cU);
        if (void 0 === HU) return cU;
        const sU = void 0 === (0, ra.w)(cU),
          hU = (0, ra.l)(cU),
          DU = 0 === hU ? 0 : hU === Ta.l ? (0, ra.m)(cU) : (0, Ta.H)(hU, 0),
          vU = XU && void 0 !== dU && !sU ? Za(UU, pU, aU, EU, cU, HU, DU, dU) : 0,
          AU = la(UU, pU, aU, EU, HU, DU) & ~vU,
          {
            kind: nU,
            arms: MU,
            sheet: KU
          } = (0, Ta.W)((0, ra.p)(cU), AU, Fa(cU), Ra(UU, pU, aU, EU, DU)),
          VU = sU ? 0 : XU ? (0, ra.f)(cU) & Ta.p : Ta.p;
        if (nU === Ta.l) return (0, ra.s)(HU, nU, MU | VU, KU);
        const bU = 0 !== vU && nU === (0, ra.p)(cU) ? MU & AU : MU;
        return (0, ra.s)(HU, nU, sU ? 0 : bU | VU)
      }
    }, new Ba.d, new class {
      constructor() {
        this.reshapeOffsets = []
      }
      handles(UU) {
        return null !== Ya(UU)
      }
      affects() {
        return !1
      }
      shape(UU, pU, aU, EU, cU, XU, dU) {
        const HU = Ya(cU);
        if (XU || null === HU) return cU;
        const [sU, hU] = Da.c[HU.rot], DU = Ya(UU(pU + sU, aU, EU + hU)), vU = !dU && null !== DU && DU.root === HU.root && DU.rot === HU.rot && !DU.hingeRight;
        return Na({
          ...HU,
          hingeRight: vU
        })
      }
    }];

    function Ga(UU) {
      for (const EU of La) {
        var pU, aU;
        if (EU.handles(UU)) return null !== (pU = null === (aU = EU.placedBy) || void 0 === aU ? void 0 : aU.call(EU, UU)) && void 0 !== pU ? pU : null
      }
      return null
    }
    const Sa = ["Chest", "Loot Chest", "Moonstone Chest"],
      ia = [{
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

    function ja(UU) {
      return ia.find((pU => pU.exactMatch ? UU === pU.name : UU.includes(pU.name)))
    }
    var ea = aU(43639),
      Qa = aU(153),
      ta = aU(55245);
    const Ja = new Map([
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
      ya = [...ea.d.blockRemoveActionRoots, ...Sa, ...ip.f, "Board", "Code Block", "Custom Lobby Block"],
      ka = /^(open|closed|(inner|outer)(Left|Right)|Stacked|books\d+|Roots|\w*GrassRoots|Growing|FreshlyGrown|empty|full|Lit)$/;
    let oa = null;

    function ga() {
      return oa ??= wa(), oa
    }

    function ma() {
      return Object.keys(iU.l).filter((UU => iU.l[UU].name === UU))
    }

    function wa() {
      const UU = ma(),
        pU = Math.max(...UU.map((UU => iU.l[UU].id))) + 1,
        aU = new Int32Array(pU),
        EU = new Int32Array(pU),
        cU = new Uint8Array(pU).fill(1),
        XU = new Uint8Array(pU),
        dU = new Uint8Array(pU),
        HU = new Array(pU).fill("Air"),
        sU = new Map,
        hU = UU => {
          let pU = sU.get(UU);
          return void 0 === pU && (pU = sU.size + 1, sU.set(UU, pU)), pU
        },
        DU = new Set(ya);
      for (const AU of UU) {
        var vU;
        const {
          id: UU,
          meta: pU,
          altActionable: sU,
          canBePlacedOver: nU
        } = iU.l[AU];
        aU[UU] = hU(Oa(AU));
        const MU = pU.stairsCorner;
        if (null === MU) EU[UU] = aU[UU];
        else {
          const aU = MU.endsWith("Right");
          EU[UU] = hU(`${pU.rootName}|rot${aU?pU.rot%4+1:pU.rot}|${pU.halfblockPlacement}|${MU.replace("Right","Left")}`)
        }
        cU[UU] = nU ? 1 : 0, XU[UU] = sU || null !== pU.open || AU in ta.d || DU.has(pU.rootName) || void 0 !== ja(pU.rootName) ? 1 : 0;
        const {
          rootName: KU
        } = pU;
        dU[UU] = null !== pU.open || Sa.includes(KU) || KU.includes("Bookshelf") || KU.includes("Mailbox") ? 1 : 0, HU[UU] = null !== (vU = Ga(UU)) && void 0 !== vU ? vU : KU
      }
      return {
        kinds: aU,
        shapes: EU,
        empty: cU,
        inUse: XU,
        ownAltActionMessage: dU,
        placingItems: HU
      }
    }

    function Oa(UU) {
      var pU;
      const aU = iU.l[UU],
        {
          rootName: EU,
          rot: cU
        } = aU.meta,
        XU = (0, ra.w)(aU.id);
      if (0 !== (0, ra.c)(aU.id)) {
        if (void 0 !== XU && XU !== aU.id) return Oa(iU.l[XU].name)
      } else if (void 0 !== XU || 0 !== (0, ra.l)(aU.id)) return EU;
      const [, ...dU] = (null !== (pU = aU.rootMetaDesc) && void 0 !== pU ? pU : UU).split("|"), HU = dU.filter((UU => !("meta" === UU || ka.test(UU) || (0, ep.t)(aU) && /^[nesw]+$/.test(UU) || ip.f.includes(EU) && /^[lrud]+$/.test(UU) || Qa.v.includes(EU) && /^(left|right)$/.test(UU))));
      return [EU, ...HU].map((UU => "fenceGate" === aU.model && UU === `rot${cU}` ? "rot" + ((cU - 1) % 2 + 1) : UU)).join("|")
    }

    function UE(UU, pU) {
      const {
        kinds: aU,
        shapes: EU
      } = ga();
      return aU[UU] === aU[pU] || EU[UU] === EU[pU]
    }

    function pE(UU) {
      return 1 === ga().empty[UU]
    }

    function aE(UU) {
      return ga().placingItems[UU]
    }

    function EE(UU) {
      return Ja.get(iU.l[UU].meta.rootName)
    }
    var cE = aU(67212),
      XE = aU(951);
    class dE {
      constructor(UU) {
        this.api = UU, this.chunks = [], this.versions = [], this.lastCheckMs = -1 / 0
      }
      watch(UU) {
        const pU = XE.f.vA;
        this.chunks = [];
        for (let aU = 0; aU < UU.length; aU += 3) {
          const EU = Math.floor(UU[aU] / pU),
            cU = Math.floor(UU[aU + 1] / pU),
            XU = Math.floor(UU[aU + 2] / pU);
          this.watches(EU, cU, XU) || this.chunks.push(EU, cU, XU)
        }
        this.versions = [], this.lastCheckMs = -1 / 0, this.changed()
      }
      changed() {
        const UU = performance.now();
        if (UU - this.lastCheckMs < 100) return !1;
        this.lastCheckMs = UU;
        let pU = !1;
        for (let aU = 0; aU < this.chunks.length; aU += 3) {
          const UU = this.api.getChunkVersion(this.chunks[aU], this.chunks[aU + 1], this.chunks[aU + 2]);
          this.versions[aU / 3] !== UU && (this.versions[aU / 3] = UU, pU = !0)
        }
        return pU
      }
      watches(UU, pU, aU) {
        for (let EU = 0; EU < this.chunks.length; EU += 3)
          if (this.chunks[EU] === UU && this.chunks[EU + 1] === pU && this.chunks[EU + 2] === aU) return !0;
        return !1
      }
    }
    var HE = aU(67209);

    function sE(UU, pU, aU, EU, cU) {
      if (!UU.isBlockInLoadedChunk(pU, EU - 6, aU) || !UU.isBlockInLoadedChunk(pU, EU + 6 + cU, aU) || !UU.canModifyBlockAt(pU, EU, aU)) return NaN;
      let XU = EU - 1;
      if (0 !== UU.getBlockId(pU, XU, aU)) {
        for (; XU < EU + 6 && 0 !== UU.getBlockId(pU, XU + 1, aU);) XU++;
        return XU
      }
      for (; XU > EU - 6;)
        if (XU--, 0 !== UU.getBlockId(pU, XU, aU)) return XU;
      return NaN
    }

    function hE(UU, pU, aU, EU, cU) {
      let XU = 0;
      for (let dU = EU + 1; dU <= EU + cU; dU++) 0 !== UU.getBlockId(pU, dU, aU) && XU++;
      return XU
    }

    function DE(UU) {
      const pU = new Map;
      for (const dU of UU) {
        var aU;
        if (Number.isNaN(dU)) return null;
        pU.set(dU, (null !== (aU = pU.get(dU)) && void 0 !== aU ? aU : 0) + 1)
      }
      let EU = NaN,
        cU = 0;
      for (const [dU, HU] of pU)(HU > cU || HU === cU && dU < EU) && (EU = dU, cU = HU);
      let XU = 0;
      for (const dU of UU) XU += Math.abs(dU - EU);
      return XU
    }

    function vE(UU, pU, aU, EU) {
      const [cU, XU, dU] = pU, [HU, sU, hU] = [Math.floor(aU[0]), Math.floor(aU[1]), Math.floor(aU[2])], DU = 6 + Math.max(cU, dU) / 2, [vU, AU] = [Math.ceil(DU + cU / 2), Math.ceil(DU + dU / 2)], [nU, MU] = [HU - vU, hU - AU], [KU, VU] = [2 * vU + 1, 2 * AU + 1], bU = new Float64Array(KU * VU), CU = new Uint16Array(KU * VU);
      for (let qU = 0; qU < KU; qU++)
        for (let pU = 0; pU < VU; pU++) {
          const aU = sE(UU, nU + qU, MU + pU, sU, XU);
          bU[qU * VU + pU] = aU, Number.isNaN(aU) || (CU[qU * VU + pU] = hE(UU, nU + qU, MU + pU, aU, XU))
        }
      const rU = Math.hypot(EU[0], EU[2]),
        TU = [];
      let fU = null,
        WU = 1 / 0;
      for (let qU = 0; qU + cU <= KU; qU++)
        for (let UU = 0; UU + dU <= VU; UU++) {
          const [pU, XU] = [nU + qU, MU + UU], [sU, vU] = [pU + cU / 2 - aU[0], XU + dU / 2 - aU[2]], AU = Math.hypot(sU, vU);
          if (AU > DU || HU >= pU - 2 && HU < pU + cU + 2 && hU >= XU - 2 && hU < XU + dU + 2) continue;
          TU.length = 0;
          let KU = 0;
          for (let aU = 0; aU < cU; aU++)
            for (let pU = 0; pU < dU; pU++) TU.push(bU[(qU + aU) * VU + UU + pU]), KU += CU[(qU + aU) * VU + UU + pU];
          const lU = DE(TU);
          if (null === lU) continue;
          const RU = AU + 3 * (lU + KU) + (1 - (0 === rU ? 1 : (sU * EU[0] + vU * EU[2]) / (AU * rU))) / 2 * 6;
          RU < WU && (WU = RU, fU = [pU, XU])
        }
      return fU
    }

    function AE(UU, pU) {
      for (let aU = 0; aU < 3; aU++) pU.eye[aU] = UU.cameraPosition[aU], pU.forward[aU] = UU.cameraDirection[aU];
      pU.tanHalfFovX = UU.tanHalfFovX, pU.tanHalfFovY = UU.tanHalfFovY
    }

    function nE(UU, pU, aU, EU) {
      const {
        eye: cU,
        forward: XU,
        tanHalfFovX: dU,
        tanHalfFovY: HU
      } = UU, [sU, hU] = ME(XU), [DU, vU] = [pU * dU, aU * HU], AU = XU[0] + DU * sU[0] + vU * hU[0], nU = XU[1] + vU * hU[1], MU = XU[2] + DU * sU[2] + vU * hU[2], KU = (EU - cU[1]) / nU;
      return KU > 0 && KU < 1 / 0 ? [cU[0] + KU * AU, cU[2] + KU * MU] : null
    }

    function ME(UU) {
      let [pU, aU, EU] = UU;
      const cU = Math.hypot(pU, EU),
        [XU, dU] = [EU / cU, -pU / cU];
      return [
        [XU, 0, dU],
        [aU * dU, EU * XU - pU * dU, -aU * XU]
      ]
    }
    const KE = "plotsBlueprintPlacementChanged",
      VE = {
        size: .9,
        alpha: .2,
        crossed: !1
      };
    class bE {
      constructor(UU, pU) {
        this.api = UU, this.localPlayerId = pU, this.placing = null, this.view = null, this.camera = {
          eye: [0, 0, 0],
          forward: [0, 0, 1],
          tanHalfFovX: 1,
          tanHalfFovY: 1
        }, this.chunkWatch = void 0, this.meshes = void 0, this.start = UU => {
          var pU, aU, EU, XU;
          const dU = null !== (pU = null === (aU = this.placing) || void 0 === aU ? void 0 : aU.rotation) && void 0 !== pU ? pU : 0,
            {
              size: HU
            } = vp(UU, dU),
            sU = this.api.uC(this.localPlayerId),
            [hU, DU] = null !== (EU = null !== (XU = vE(this.api, HU, sU, this.camera.forward)) && void 0 !== XU ? XU : this.cornerOnTarget(HU)) && void 0 !== EU ? EU : [Math.floor(sU[0]) + 2, Math.floor(sU[2])];
          this.placing = {
            id: UU,
            rotation: dU,
            corner: [hU, this.playerLevel(), DU],
            sent: null,
            refusals: 0,
            hover: null,
            drag: null,
            moved: !1,
            stillSinceMs: performance.now()
          }, this.update(), this.api.sendMessageToServer(cU, {
            plotsBlueprintAction: "plotsPreview"
          })
        }, this.rotate = () => {
          const {
            id: UU,
            rotation: pU,
            corner: aU
          } = this.placing, cU = EU[(EU.indexOf(pU) + 1) % EU.length], [XU, , dU] = vp(UU, pU).size, [HU, , sU] = vp(UU, cU).size;
          this.moveTo(aU[0] + Math.floor(XU / 2) - Math.floor(HU / 2), aU[2] + Math.floor(dU / 2) - Math.floor(sU / 2), cU)
        }, this.hoverAt = (UU, pU) => {
          this.placing.hover = [UU, pU], this.moveCentreTo(this.camera, UU, pU)
        }, this.endHover = () => {
          this.placing.hover = null
        }, this.beginDrag = (UU, pU) => {
          const aU = this.placing,
            {
              eye: EU,
              forward: cU,
              tanHalfFovX: XU,
              tanHalfFovY: dU
            } = this.camera,
            HU = {
              eye: [EU[0], EU[1], EU[2]],
              forward: [cU[0], cU[1], cU[2]],
              tanHalfFovX: XU,
              tanHalfFovY: dU
            },
            sU = aU.corner[1],
            hU = nE(HU, UU, pU, sU);
          aU.hover = null, aU.drag = hU && {
            view: HU,
            ground: hU,
            corner: [aU.corner[0], aU.corner[2]],
            level: sU
          }
        }, this.dragTo = (UU, pU) => {
          const aU = this.placing.drag,
            EU = aU && nE(aU.view, UU, pU, aU.level);
          null !== aU && null !== EU && this.moveTo(aU.corner[0] + Math.round(EU[0] - aU.ground[0]), aU.corner[1] + Math.round(EU[1] - aU.ground[1]))
        }, this.endDrag = () => {
          this.placing.drag = null
        }, this.tap = () => {
          const UU = this.view;
          UU.waiting || (UU.blocked ? this.Ov({
            ...UU,
            refusals: ++this.placing.refusals
          }) : this.build())
        }, this.build = () => {
          const UU = this.placing,
            {
              id: pU,
              rotation: aU,
              corner: EU
            } = UU;
          this.api.sendMessageToServer(cU, {
            plotsBlueprintAction: "plotsPlace",
            plotsBlueprintId: pU,
            plotsCornerX: EU[0],
            plotsCornerY: EU[1],
            plotsCornerZ: EU[2],
            plotsRotation: aU
          }), UU.sent = {
            atMs: performance.now(),
            corner: [...EU],
            rotation: aU,
            timedOut: !1
          }, this.update()
        }, this.stop = () => {
          null !== this.placing && (this.close(), this.api.sendMessageToServer(cU, {
            plotsBlueprintAction: "plotsPreviewOff"
          }))
        }, this.chunkWatch = new dE(UU), this.meshes = new HE.l(UU)
      }
      getView() {
        return this.view
      }
      rA() {
        const UU = this.placing;
        null !== UU && (null !== UU.sent && !UU.sent.timedOut && performance.now() - UU.sent.atMs > Sp.c ? (UU.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(UU) || this.chunkWatch.changed() || this.view.settled !== CE(UU, this.view.blocked)) && this.update())
      }
      afterRender(UU) {
        AE(UU, this.camera);
        const pU = this.placing;
        null !== pU && null !== pU.hover && this.moveCentreTo(this.camera, pU.hover[0], pU.hover[1])
      }
      bA(UU) {
        const pU = this.placing;
        if (null === pU || null === pU.sent || "active" !== UU[0]) return;
        const {
          sent: aU
        } = pU, [, EU, cU, XU, dU, HU, sU] = UU;
        cU && EU === pU.id && sU === aU.rotation && XU === aU.corner[0] && dU === aU.corner[1] && HU === aU.corner[2] && this.close()
      }
      endFromServer() {
        null !== this.placing && this.close()
      }
      dispose() {
        this.meshes.dispose()
      }
      cornerOnTarget(UU) {
        let [pU, , aU] = UU;
        const EU = this.api.getTargetedBlock();
        if (null === EU) return null;
        const [cU, , XU] = EU.position;
        return [cU - Math.floor(pU / 2), XU - Math.floor(aU / 2)]
      }
      playerLevel() {
        var UU;
        const [pU, aU, EU] = this.api.uC(this.localPlayerId);
        if (null !== (UU = this.api.getLocalPlayerMovement()) && void 0 !== UU && UU.onGround) return Math.ceil(aU - .01);
        const [cU, XU, dU] = [Math.floor(pU), Math.floor(aU), Math.floor(EU)];
        for (let HU = XU; HU >= XU - 2; HU--)
          if (this.api.isSolidToPlayerBlockId(this.api.getBlockId(cU, HU, dU))) return HU + 1;
        return XU
      }
      followPlayerLevel(UU) {
        if (rE(UU)) return !1;
        const pU = this.playerLevel();
        return pU !== UU.corner[1] && (UU.corner[1] = pU, !0)
      }
      moveCentreTo(UU, pU, aU) {
        const EU = this.placing,
          cU = nE(UU, pU, aU, EU.corner[1]);
        if (null !== cU) {
          const [UU, , pU] = vp(EU.id, EU.rotation).size;
          this.moveTo(Math.round(cU[0] - UU / 2), Math.round(cU[1] - pU / 2))
        }
      }
      moveTo(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const EU = this.placing;
        if (rE(EU)) return;
        const [cU, XU, dU] = EU.corner;
        if (this.centreOnPlot(cU, dU) && !this.centreOnPlot(UU, pU, aU))
          if (this.centreOnPlot(UU, dU, aU)) pU = dU;
          else {
            if (!this.centreOnPlot(cU, pU, aU)) return;
            UU = cU
          } UU === cU && pU === dU && aU === EU.rotation || (EU.rotation = aU, EU.corner = [UU, XU, pU], EU.moved = !0, EU.stillSinceMs = performance.now(), this.update())
      }
      centreOnPlot(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const {
          id: EU,
          corner: cU
        } = this.placing, [XU, , dU] = vp(EU, aU).size;
        return this.api.canModifyBlockAt(UU + Math.floor(XU / 2), cU[1], pU + Math.floor(dU / 2))
      }
      close() {
        this.placing = null, this.meshes.dispose(), this.Ov(null)
      }
      update() {
        const {
          id: UU,
          rotation: pU,
          corner: aU,
          refusals: EU
        } = this.placing, cU = new HE.j, XU = [];
        let dU = !1,
          HU = 0;
        for (const {
            offset: vU,
            block: AU
          }
          of vp(UU, pU).cells) {
          const [UU, pU, EU] = [aU[0] + vU[0], aU[1] + vU[1], aU[2] + vU[2]];
          XU.push(UU, pU, EU);
          const sU = !this.api.canModifyBlockAt(UU, pU, EU),
            hU = this.api.getBlockId(UU, pU, EU),
            DU = !pE(hU) && !UE(this.api.blockNameToBlockId(AU), hU);
          dU ||= sU, HU += DU ? 1 : 0, sU || DU ? cU.add(UU, pU, EU, HE.f, HE.e) : cU.add(UU, pU, EU, EE(AU), VE, (0, cE.c)(AU))
        }
        this.chunkWatch.watch(XU), this.meshes.show(cU.toArray());
        const sU = this.view,
          hU = rE(this.placing),
          DU = CE(this.placing, dU);
        (null === sU || void 0 === sU ? void 0 : sU.id) === UU && sU.blocked === dU && sU.toClear === HU && sU.waiting === hU && sU.refusals === EU && sU.settled === DU || this.Ov({
          id: UU,
          blocked: dU,
          toClear: HU,
          waiting: hU,
          refusals: EU,
          settled: DU
        })
      }
      Ov(UU) {
        this.view = UU, qU.n.Ov(KE, UU, !0)
      }
    }

    function CE(UU, pU) {
      let {
        moved: aU,
        stillSinceMs: EU
      } = UU;
      return !pU && performance.now() - EU >= (aU ? 1500 : 6e3)
    }

    function rE(UU) {
      let {
        sent: pU
      } = UU;
      return null !== pU && !pU.timedOut
    }
    var TE = aU(7807);
    class fE {
      constructor(UU) {
        this.placement = UU, this.press = null
      }
      down(UU) {
        if (null !== this.press) return !1;
        const {
          id: pU,
          mouse: aU,
          x: EU,
          y: cU,
          atMs: XU
        } = UU;
        return this.press = {
          id: pU,
          mouse: aU,
          x: EU,
          y: cU,
          atMs: XU,
          moved: !1
        }, aU || this.placement.beginDrag(UU.ndcX, UU.ndcY), !0
      }
      move(UU) {
        const pU = this.press;
        null !== pU && pU.id === UU.id && (pU.moved ||= Math.hypot(UU.x - pU.x, UU.y - pU.y) > 8), UU.mouse ? this.placement.hoverAt(UU.ndcX, UU.ndcY) : (null === pU || void 0 === pU ? void 0 : pU.id) === UU.id && this.placement.dragTo(UU.ndcX, UU.ndcY)
      }
      up(UU) {
        const pU = this.press;
        (null === pU || void 0 === pU ? void 0 : pU.id) === UU.id && (this.move(UU), this.end(), !pU.moved && (pU.mouse || UU.atMs - pU.atMs <= 250) && this.placement.tap())
      }
      cancel(UU) {
        var pU;
        (null === (pU = this.press) || void 0 === pU ? void 0 : pU.id) === UU && this.end()
      }
      leave(UU) {
        let {
          id: pU,
          mouse: aU
        } = UU;
        aU && this.placement.endHover(), this.cancel(pU)
      }
      end() {
        this.press.mouse || this.placement.endDrag(), this.press = null
      }
    }
    const WE = "PlotsPlacementLayer";

    function qE(UU) {
      let {
        placement: pU
      } = UU;
      return null === (0, sU.e)(KE, pU.getView()) ? null : (0, LU.jsx)(lE, {
        placement: pU
      })
    }

    function lE(UU) {
      let {
        placement: pU
      } = UU;
      (0, TE.e)(!0, !0, WE);
      const aU = (0, XU.useMemo)((() => new fE(pU)), [pU]);
      return (0, LU.jsx)("div", {
        className: "PlotsPlacementLayer",
        onPointerDown: UU => {
          "mouse" === UU.pointerType && 0 !== UU.button || !aU.down(RE(UU)) || UU.currentTarget.setPointerCapture(UU.pointerId)
        },
        onPointerMove: UU => {
          aU.move(RE(UU))
        },
        onPointerUp: UU => {
          aU.up(RE(UU))
        },
        onPointerCancel: UU => {
          aU.cancel(UU.pointerId)
        },
        onLostPointerCapture: UU => {
          aU.cancel(UU.pointerId)
        },
        onPointerLeave: UU => {
          aU.leave(RE(UU))
        },
        "aria-hidden": !0
      })
    }

    function RE(UU) {
      const {
        left: pU,
        top: aU,
        width: EU,
        height: cU
      } = UU.currentTarget.getBoundingClientRect();
      return {
        id: UU.pointerId,
        mouse: "mouse" === UU.pointerType,
        x: UU.clientX,
        y: UU.clientY,
        ndcX: (UU.clientX - pU) / EU * 2 - 1,
        ndcY: 1 - (UU.clientY - aU) / cU * 2,
        atMs: UU.timeStamp
      }
    }

    function FE() {
      return (0, Lp.t)().some((UU => UU !== Lp.h && UU !== WE))
    }

    function PE(UU) {
      const {
        loadingOverlayVisible: pU
      } = (0, HU.o)(["loadingOverlayVisible"]), aU = (0, Yp.n)(), EU = (0, Gp.b)(), [cU, dU] = (0, XU.useState)(FE);
      (0, XU.useEffect)((() => {
        const UU = () => {
          dU(FE())
        };
        UU();
        const pU = (0, Lp.s)(UU),
          aU = (0, Lp.o)(UU);
        return () => {
          pU(), aU()
        }
      }), []);
      const hU = (0, sU.e)(KE, UU.getView()),
        DU = "clientGame" === (0, Np.y)(aU);
      return {
        hudHidden: EU || pU,
        journalOpen: DU,
        covered: cU || aU.length > 0 && !DU,
        placing: null === hU ? null : hU.settled ? "placeBuild" : "placeSpot"
      }
    }

    function IE(UU) {
      let {
        hud: pU,
        guide: aU,
        tracker: EU,
        placement: cU,
        children: dU
      } = UU;
      const {
        t: vU
      } = (0, DU.J)(), {
        isTouchScreen: AU
      } = (0, HU.o)(["isTouchScreen"]), nU = (0, sU.e)(Cp, pU.getGuide()), MU = (0, sU.e)(bp, pU.getPlot()), KU = (0, sU.e)(Ap, EU.get()), VU = PE(cU), bU = Bp(nU, null === KU ? null : KU.id, VU), CU = ZE() && !VU.hudHidden && !VU.covered && !VU.journalOpen && null === VU.placing, [rU, TU] = (0, XU.useState)(!1);
      (0, XU.useEffect)((() => {
        VU.journalOpen && TU(!0)
      }), [VU.journalOpen]);
      const [fU, qU] = (0, XU.useState)(null), [lU, RU] = (0, XU.useState)(null), [FU, PU] = (0, XU.useState)(null), IU = (0, XU.useMemo)((() => ({
        hint: bU,
        journalRef: qU,
        placementCardRef: RU,
        buildRef: PU
      })), [bU]), ZU = "plot" === MU[0] && "own" === MU[5], xU = AU && !rU && ZU ? {
        onSkip: aU.skip
      } : null;
      return (0, LU.jsxs)(WU.Provider, {
        value: IU,
        children: [dU, "openJournal" === bU && null !== fU && (0, LU.jsx)(Fp, {
          target: fU,
          placement: "left",
          spotlight: xU,
          children: AU ? vU("plotsGame:guideOpenJournal") : vU("plotsGame:guideOpenJournalKeys", {
            key: (0, hU.q)(GU)
          })
        }), "placeSpot" === bU && null !== lU && (0, LU.jsxs)(LU.Fragment, {
          children: [AU && (0, LU.jsx)(zp, {}), (0, LU.jsx)(Fp, {
            target: lU,
            placement: "top",
            children: vU(AU ? "plotsGame:guidePlaceSpotTouch" : "plotsGame:guidePlaceSpotMouse")
          })]
        }), "placeBuild" === bU && null !== FU && null !== lU && (0, LU.jsx)(Fp, {
          target: AU ? FU : lU,
          placement: "top",
          children: vU(AU ? "plotsGame:guidePlaceBuildTouch" : "plotsGame:guidePlaceBuildMouse")
        }), "build" === bU && null !== KU && (0, LU.jsx)(Zp, {
          progress: KU,
          guide: aU
        }), CU && null !== fU && (0, LU.jsx)(Fp, {
          target: fU,
          placement: "left",
          children: vU("plotsGame:guideMoreBuilds")
        })]
      })
    }

    function ZE() {
      const [UU, pU] = (0, XU.useState)(null), [aU, EU] = (0, XU.useState)(!1);
      return (0, sU.c)(rp, (() => {
        pU(performance.now())
      })), (0, XU.useEffect)((() => {
        if (null === UU) return;
        const pU = window.setTimeout((() => {
            EU(!0)
          }), 2500),
          aU = window.setTimeout((() => {
            EU(!1)
          }), 7500);
        return () => {
          window.clearTimeout(pU), window.clearTimeout(aU)
        }
      }), [UU]), aU
    }
    var xE = aU(66812),
      zE = aU(66816);
    class BE {
      constructor(UU, pU, aU) {
        this.api = UU, this.localPlayerId = pU, this.nextCell = aU, this.hand = null, this.skip = () => {
          this.api.sendMessageToServer("plotsGuideSkip", null)
        }, this.bindHand = UU => {
          this.hand = UU
        }
      }
      afterRender(UU) {
        const pU = this.hand;
        if (null === pU) return;
        const aU = this.nextCell.get();
        if (null === aU) return void(0, xE.f)(pU, !0);
        const EU = (0, zE.c)(pU, UU, this.api.getPositionView(this.localPlayerId), aU, 1, 40);
        null !== EU && (0, xE.d)(pU, Math.round(100 * EU.x) / 100, Math.round(100 * EU.y) / 100)
      }
    }
    var uE = aU(2018),
      YE = aU(7812),
      NE = aU(1199);
    const LE = {
        farm_hut: aU.p + "static/media/farm_hut.6896d8a2c96c4aa7f2fd.webp",
        farm_house: aU.p + "static/media/farm_house.cec7df65d0fe7e2bda7f.webp",
        farm_barn: aU.p + "static/media/farm_barn.be0d2b53d8dee46c2a20.webp",
        rusticHome_tent: aU.p + "static/media/rusticHome_tent.e0c857b94eb15660ffce.webp",
        rusticHome_cabin: aU.p + "static/media/rusticHome_cabin.d6d2030fc12c0f2f3bdd.webp",
        rusticHome_house: aU.p + "static/media/rusticHome_house.4e3af79cf97326dfd0f6.webp",
        market_stand: aU.p + "static/media/market_stand.945ed55a5fced389f3f2.webp",
        market_stall: aU.p + "static/media/market_stall.9a562807f9dff591618a.webp",
        market_shop: aU.p + "static/media/market_shop.190d8a0a0ea37a0db19e.webp",
        castle_wall: aU.p + "static/media/castle_wall.a836dd2c0361ad566caa.webp",
        castle_gate: aU.p + "static/media/castle_gate.84f01ebbd69b2fa991ce.webp",
        castle_tower: aU.p + "static/media/castle_tower.f93382e3a0eeb3089817.webp"
      },
      GE = ["plotsGame:guideEffortQuick", "plotsGame:guideEffortMedium", "plotsGame:guideEffortBigger"],
      SE = ["market_stand", "rusticHome_tent", "farm_hut"].map((UU => ({
        id: UU,
        blocks: vp(UU, 0).cells.length
      }))).sort(((UU, pU) => UU.blocks - pU.blocks)).map(((UU, pU) => ({
        ...UU,
        effortKey: GE[pU]
      })));

    function iE(UU) {
      let {
        onBuild: pU
      } = UU;
      const {
        t: aU
      } = (0, DU.J)();
      return (0, LU.jsx)("div", {
        className: "PlotsJournalBookPages PlotsGuideChooserCover",
        children: (0, LU.jsxs)("div", {
          className: "PlotsGuideChooser",
          children: [(0, LU.jsx)("h3", {
            className: "PlotsGuideChooserTitle",
            children: aU("plotsGame:guidePickTitle")
          }), (0, LU.jsxs)("p", {
            className: "PlotsGuideChooserNote",
            children: [(0, LU.jsx)("img", {
              src: Wp,
              alt: "",
              draggable: !1
            }), aU("plotsGame:guidePickNote")]
          }), (0, LU.jsx)("div", {
            className: "PlotsGuideChooserStarters",
            children: SE.map((UU => {
              let {
                id: EU,
                blocks: cU,
                effortKey: XU
              } = UU;
              return (0, LU.jsxs)("article", {
                className: "PlotsGuideStarter",
                children: [(0, LU.jsx)("button", {
                  type: "button",
                  className: "PlotsGuideStarterSketch",
                  tabIndex: -1,
                  "aria-hidden": !0,
                  "data-pad-ignore": !0,
                  onClick: () => {
                    pU(EU)
                  },
                  children: (0, LU.jsx)("img", {
                    src: LE[EU],
                    alt: "",
                    draggable: !1
                  })
                }), (0, LU.jsxs)("div", {
                  className: "PlotsGuideStarterInfo",
                  children: [(0, LU.jsxs)("span", {
                    className: "PlotsGuideStarterText",
                    children: [(0, LU.jsx)("span", {
                      className: "PlotsGuideStarterName",
                      children: aU(PU(EU).displayName.translationKey)
                    }), (0, LU.jsx)("span", {
                      className: "PlotsGuideStarterEffort",
                      children: aU(XU)
                    }), (0, LU.jsx)("span", {
                      className: "PlotsGuideStarterBlocks",
                      children: aU("plotsGame:journalBlocks", {
                        blocks: String(cU)
                      })
                    })]
                  }), (0, LU.jsx)(uE.j, {
                    onClick: () => {
                      pU(EU)
                    },
                    children: aU("plotsGame:placementBuild")
                  })]
                })]
              }, EU)
            }))
          })]
        })
      })
    }

    function jE(UU) {
      let {
        direction: pU,
        disabled: aU,
        onTurn: EU
      } = UU;
      const {
        t: cU
      } = (0, DU.J)();
      return (0, LU.jsx)("div", {
        className: AU()("PlotsJournalArrow", pU),
        children: (0, LU.jsx)(uE.c, {
          disabled: aU,
          ariaLabel: cU("Forward" === pU ? "plotsGame:journalNextPage" : "plotsGame:journalPreviousPage"),
          onClick: () => {
            EU(pU)
          },
          children: (0, LU.jsx)(VU.d, {
            name: "angle-up"
          })
        })
      })
    }
    var eE = aU(6514);
    const QE = {
      small: "plotsGame:journalTierSmall",
      medium: "plotsGame:journalTierMedium",
      large: "plotsGame:journalTierLarge"
    };

    function tE(UU) {
      let {
        page: pU,
        building: aU,
        onBuild: EU,
        onPutAway: cU
      } = UU;
      const {
        t: XU
      } = (0, DU.J)(), {
        displayName: dU,
        tier: HU
      } = PU(pU.id), sU = vp(pU.id, 0).cells.length, hU = "locked" === pU.state, vU = aU ? uE.c : uE.j;
      return (0, LU.jsxs)("article", {
        className: AU()("PlotsJournalPage", {
          Locked: hU
        }),
        children: [(0, LU.jsx)("h3", {
          className: "PlotsJournalPageName",
          children: XU(dU.translationKey)
        }), (0, LU.jsxs)("div", {
          className: "PlotsJournalPageMeta",
          children: [XU(QE[HU]), " \xb7 ", XU("plotsGame:journalBlocks", {
            blocks: String(sU)
          })]
        }), (0, LU.jsxs)("div", {
          className: "PlotsJournalSketch",
          children: [FU.map((UU => (0, LU.jsx)("img", {
            className: AU()({
              Shown: UU === pU.id
            }),
            src: LE[UU],
            alt: "",
            draggable: !1
          }, UU))), "completed" === pU.state && (0, LU.jsx)("span", {
            className: "PlotsJournalStamp",
            children: XU("plotsGame:journalBuilt")
          }), hU && (0, LU.jsx)("span", {
            className: "PlotsJournalLock",
            children: (0, LU.jsx)(VU.d, {
              name: "lock"
            })
          })]
        }), null !== pU.note && (0, LU.jsx)("p", {
          className: "PlotsJournalNote",
          children: XU(pU.note)
        }), (0, LU.jsxs)("div", {
          className: "PlotsJournalPageAction",
          children: ["locked" === pU.state && (0, LU.jsx)("p", {
            className: "PlotsJournalHint",
            children: XU("plotsGame:journalLocked", {
              name: XU(PU(pU.unlockedBy).displayName.translationKey)
            })
          }), pU.active && (0, LU.jsxs)(LU.Fragment, {
            children: [(0, LU.jsx)("p", {
              className: "PlotsJournalHint Building",
              children: XU("plotsGame:journalBuilding")
            }), (0, LU.jsx)(uE.e, {
              onClick: cU,
              children: XU("plotsGame:journalPutAway")
            })]
          }), !hU && !pU.active && (0, LU.jsx)(vU, {
            onClick: () => {
              EU(pU.id)
            },
            children: XU("plotsGame:placementBuild")
          })]
        })]
      })
    }

    function JE(UU) {
      let {
        className: pU,
        page: aU,
        hidden: EU,
        building: cU,
        journal: dU
      } = UU;
      const HU = (0, XU.useRef)(null);
      return (0, eE.d)(HU, EU), (0, LU.jsxs)("div", {
        ref: HU,
        className: AU()("PlotsJournalSide", pU),
        children: [void 0 !== aU && (0, LU.jsx)(tE, {
          page: aU,
          building: cU,
          onBuild: dU.build,
          onPutAway: dU.putAway
        }), void 0 === aU && (0, LU.jsx)("div", {
          className: "PlotsJournalPage"
        })]
      })
    }
    var yE = aU(2708);

    function kE(UU, pU) {
      return Math.abs(UU) > 8 && Math.abs(UU) > Math.abs(pU)
    }

    function oE(UU, pU, aU, EU) {
      return (UU < 0 ? aU : EU) ? Qa.e.clampAbs(UU, pU) : Math.sign(UU) * pU * (1 - 1 / (.55 * Math.abs(UU) / pU + 1))
    }

    function gE(UU, pU, aU, EU) {
      return (UU < 0 ? aU : EU) ? UU : Math.sign(UU) * pU * (1 / (1 - Math.min(Math.abs(UU) / pU, .99)) - 1) / .55
    }

    function mE(UU, pU, aU, EU, cU) {
      if (Math.abs(pU) >= .3 ? Math.sign(pU) !== Math.sign(UU) : Math.abs(UU) < .5 * aU) return null;
      const XU = UU < 0 ? "Forward" : "Back";
      return ("Forward" === XU ? EU : cU) ? XU : null
    }

    function wE(UU) {
      return Math.cos((0, yE.m)(UU))
    }

    function OE(UU) {
      return (0, yE.B)(Math.acos(Qa.e.clamp(UU, -1, 1)))
    }

    function Uc(UU, pU, aU, EU) {
      const cU = aU * wE("Forward" === UU ? 0 : EU) + pU;
      return Qa.e.clamp(OE(cU / aU), 0, EU)
    }

    function pc(UU, pU, aU, EU) {
      return aU * (wE(pU) - wE("Forward" === UU ? 0 : EU))
    }

    function ac(UU, pU, aU, EU, cU) {
      const XU = Math.abs(pU - UU),
        dU = (0, yE.B)(cU / (aU * Math.abs(Math.sin((0, yE.m)(UU))))),
        HU = 450 * Math.min(1, XU / EU),
        sU = dU > 0 ? 3 * XU / dU : 1 / 0;
      return Math.round(Math.max(120, Math.min(HU, sU)))
    }
    class Ec {
      constructor() {
        this.samples = []
      }
      add(UU, pU) {
        for (this.samples.push({
            x: UU,
            at: pU
          }); pU - this.samples[0].at > 100;) this.samples.shift()
      }
      get() {
        const UU = this.samples[0],
          pU = this.samples[this.samples.length - 1];
        return pU.at > UU.at ? (pU.x - UU.x) / (pU.at - UU.at) : 0
      }
    }
    var cc = aU(3847);

    function Xc(UU) {
      return OE(new DOMMatrixReadOnly(getComputedStyle(UU).transform).m11)
    }

    function dc(UU, pU) {
      UU.style.transform = `rotateY(${-pU}deg)`, UU.classList.add("Turning")
    }

    function Hc(UU, pU, aU) {
      const [EU, cU] = (0, XU.useState)(aU), dU = (0, XU.useRef)(null), HU = (0, XU.useRef)(null), sU = (0, XU.useRef)({
        Forward: null,
        Back: null
      }), hU = pU ? 2 : 1, DU = pU ? 180 : 90, vU = EU - EU % hU, AU = vU > 0, nU = vU + hU < UU, MU = (0, XU.useCallback)((() => {
        const UU = HU.current;
        return null === UU ? vU : (HU.current = null, UU.animation.cancel(), (pU = sU.current[UU.direction]).style.transform = "", pU.classList.remove("Turning"), null === UU.next ? vU : (cU(UU.next), UU.next));
        var pU
      }), [vU]), KU = (0, XU.useCallback)(((UU, pU, aU, EU) => {
        const cU = sU.current[UU],
          XU = Xc(cU),
          dU = pU === ("Forward" === UU) ? DU : 0;
        dc(cU, dU);
        const vU = cU.animate([{
          transform: `rotateY(${-XU}deg)`
        }, {
          transform: `rotateY(${-dU}deg)`
        }], {
          duration: (0, cc.b)() ? 0 : ac(XU, dU, cU.offsetWidth, DU, dU > XU ? -aU : aU),
          easing: "cubic-bezier(0.25, 0.75, 0.5, 1)"
        });
        HU.current = {
          direction: UU,
          animation: vU,
          next: pU ? EU + ("Forward" === UU ? hU : -hU) : null
        }, vU.onfinish = () => {
          var UU;
          (null === (UU = HU.current) || void 0 === UU ? void 0 : UU.animation) === vU && MU()
        }
      }), [hU, DU, MU]), VU = (0, XU.useCallback)((pU => {
        if (null !== dU.current) return;
        const aU = MU();
        ("Forward" === pU ? aU + hU < UU : aU > 0) && KU(pU, !0, 0, aU)
      }), [MU, KU, hU, UU]);
      (0, XU.useEffect)((() => () => {
        var UU;
        null === (UU = HU.current) || void 0 === UU || UU.animation.cancel()
      }), []), (0, XU.useEffect)((() => {
        const UU = UU => {
          var pU;
          UU.pointerId !== (null === (pU = dU.current) || void 0 === pU ? void 0 : pU.pointerId) || dU.current.following || (dU.current = null)
        };
        return window.addEventListener("pointerup", UU), () => {
          window.removeEventListener("pointerup", UU)
        }
      }), []);
      const bU = (UU, pU, aU) => {
          const EU = oE(UU.base + aU, hU * UU.width, nU, AU);
          return "Forward" === pU ? Math.min(EU, 0) : Math.max(EU, 0)
        },
        CU = (UU, pU) => {
          const aU = dU.current;
          if (dU.current = null, null === aU.direction) return;
          aU.speed.add(UU, pU);
          const EU = aU.speed.get(),
            cU = bU(aU, aU.direction, UU - aU.x);
          KU(aU.direction, null !== mE(cU, EU, hU * aU.width, nU, AU), EU, vU)
        };
      return {
        first: vU,
        step: hU,
        canGoBack: AU,
        canGoForward: nU,
        turnPage: VU,
        leaves: sU,
        pagesHandlers: {
          onPointerDown: UU => {
            var pU;
            if (!UU.isPrimary || 0 !== UU.button || null !== HU.current && null !== UU.target.closest("button")) return;
            const aU = new Ec;
            aU.add(UU.clientX, UU.timeStamp);
            const EU = sU.current.Forward.offsetWidth,
              cU = HU.current;
            HU.current = null;
            let XU = 0;
            if (null !== cU) {
              const pU = sU.current[cU.direction],
                aU = Xc(pU);
              cU.animation.cancel(), dc(pU, aU), XU = gE(pc(cU.direction, aU, EU, DU), hU * EU, nU, AU), UU.currentTarget.setPointerCapture(UU.pointerId)
            }
            dU.current = {
              pointerId: UU.pointerId,
              x: UU.clientX,
              y: UU.clientY,
              base: XU,
              width: EU,
              following: null !== cU,
              direction: null !== (pU = null === cU || void 0 === cU ? void 0 : cU.direction) && void 0 !== pU ? pU : null,
              speed: aU
            }
          },
          onPointerMove: UU => {
            const pU = dU.current;
            if (null === pU || UU.pointerId !== pU.pointerId) return;
            if (0 === UU.buttons) return void CU(UU.clientX, UU.timeStamp);
            const aU = UU.clientX - pU.x;
            !pU.following && kE(aU, UU.clientY - pU.y) && (pU.following = !0, pU.direction = aU < 0 ? "Forward" : "Back", UU.currentTarget.setPointerCapture(UU.pointerId)), null !== pU.direction && (pU.speed.add(UU.clientX, UU.timeStamp), dc(sU.current[pU.direction], Uc(pU.direction, bU(pU, pU.direction, aU), pU.width, DU)))
          },
          onPointerUp: UU => {
            var pU;
            UU.pointerId === (null === (pU = dU.current) || void 0 === pU ? void 0 : pU.pointerId) && CU(UU.clientX, UU.timeStamp)
          },
          onPointerCancel: UU => {
            const pU = dU.current;
            UU.pointerId === (null === pU || void 0 === pU ? void 0 : pU.pointerId) && (dU.current = null, null !== pU.direction && KU(pU.direction, !1, 0, vU))
          }
        }
      }
    }

    function sc(UU, pU) {
      return UU > pU && UU >= 600
    }

    function hc(UU) {
      let {
        journal: pU,
        hud: aU,
        guide: EU
      } = UU;
      const {
        t: cU
      } = (0, DU.J)(), HU = (0, sU.e)(YU, pU.getPages()), hU = (0, sU.e)(Cp, aU.getGuide()), vU = HU.find((UU => UU.active)), nU = (MU = hU, KU = void 0 === vU ? null : vU.id, "active" === MU[0] && null === KU);
      var MU, KU;
      const VU = (0, NE.m)(sc),
        {
          first: bU,
          step: CU,
          canGoBack: fU,
          canGoForward: WU,
          turnPage: qU,
          leaves: lU,
          pagesHandlers: RU
        } = Hc(HU.length, VU, (() => uU(HU)));
      (0, XU.useEffect)((() => {
        pU.onOpened()
      }), [pU]), (0, rU.c)((UU => !nU && ("ArrowLeft" === UU.code || "ArrowRight" === UU.code) && !(0, TU.isTypingInInput)()), (UU => {
        UU.stopPropagation(), qU("ArrowLeft" === UU.code ? "Back" : "Forward")
      }));
      const FU = void 0 !== vU,
        PU = (UU, aU, EU) => (0, LU.jsx)(JE, {
          className: UU,
          page: aU >= 0 && aU < HU.length ? HU[aU] : void 0,
          hidden: EU,
          building: FU,
          journal: pU
        });
      return (0, LU.jsx)(YE.e, {
        close: dU.p,
        togglePointerLock: !1,
        className: "PlotsJournalOverlay",
        closeClassnameList: ["PlotsJournal", "PlotsJournalArrow"],
        children: (0, LU.jsxs)("section", {
          className: AU()("PlotsJournal", {
            Spread: VU
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": cU("plotsGame:journalTitle"),
          children: [(0, LU.jsx)(uE.f, {
            className: "PlotsJournalClose",
            onClick: dU.p
          }), "active" === hU[0] && (0, LU.jsx)(Rp, {
            className: "PlotsJournalGuideSkip",
            onSkip: EU.skip
          }), nU && (0, LU.jsx)(iE, {
            onBuild: pU.build
          }), !nU && (0, LU.jsx)(jE, {
            direction: "Back",
            disabled: !fU,
            onTurn: qU
          }), (0, LU.jsx)("div", {
            hidden: nU,
            className: "PlotsJournalBookPages",
            ...RU,
            children: (0, LU.jsxs)("div", {
              className: "PlotsJournalSheet",
              children: [VU && PU("Left", bU - 2, !0), PU("Right", bU + 2 * CU - 1, !0), (0, LU.jsxs)("div", {
                ref: UU => {
                  lU.current.Back = UU
                },
                className: "PlotsJournalLeaf Back",
                children: [PU("Recto", bU - 1, !0), VU && PU("Verso", bU, !1)]
              }), (0, LU.jsxs)("div", {
                ref: UU => {
                  lU.current.Forward = UU
                },
                className: "PlotsJournalLeaf Forward",
                children: [PU("Recto", bU + CU - 1, !1), VU && PU("Verso", bU + CU, !0)]
              })]
            })
          }), !nU && (0, LU.jsx)(jE, {
            direction: "Forward",
            disabled: !WU,
            onTurn: qU
          })]
        })
      })
    }

    function Dc(UU, pU, aU, EU, cU) {
      const XU = Math.hypot(...pU.dir);
      if (!Number.isFinite(XU) || 0 === XU) return -1;
      const {
        from: dU,
        reach: HU,
        solid: sU
      } = pU, hU = [pU.dir[0] / XU, pU.dir[1] / XU, pU.dir[2] / XU], DU = null === sU ? HU : Math.min(HU, vc(dU, hU, sU) + .75);
      let vU = -1,
        AU = 1 / 0,
        nU = 1 / 0;
      for (let MU = 0; MU < UU.length; MU += 4) {
        const pU = [UU[MU], UU[MU + 1], UU[MU + 2]],
          XU = cU(MU) ? HU : DU;
        let sU = -1,
          KU = Ac(dU, hU, pU);
        if (KU > XU) {
          const UU = [pU[0] + .5 - dU[0], pU[1] + .5 - dU[1], pU[2] + .5 - dU[2]];
          if (KU = UU[0] * hU[0] + UU[1] * hU[1] + UU[2] * hU[2], KU <= 0 || KU > XU) continue;
          if (sU = Math.hypot(UU[0] - KU * hU[0], UU[1] - KU * hU[1], UU[2] - KU * hU[2]), sU > .7 || !EU(MU)) continue
        }(sU < AU || sU === AU && KU < nU) && aU(MU) && (vU = MU, AU = sU, nU = KU)
      }
      return vU
    }

    function vc(UU, pU, aU) {
      const EU = Ac(UU, pU, aU);
      return EU !== 1 / 0 ? EU : (aU[0] + .5 - UU[0]) * pU[0] + (aU[1] + .5 - UU[1]) * pU[1] + (aU[2] + .5 - UU[2]) * pU[2]
    }

    function Ac(UU, pU, aU) {
      let EU = 0,
        cU = 1 / 0;
      for (let XU = 0; XU < 3; XU++) {
        const dU = aU[XU] - UU[XU];
        if (0 === pU[XU]) {
          if (dU > 0 || dU + 1 < 0) return 1 / 0;
          continue
        }
        const HU = dU / pU[XU],
          sU = (dU + 1) / pU[XU];
        EU = Math.max(EU, Math.min(HU, sU)), cU = Math.min(cU, Math.max(HU, sU))
      }
      return EU <= cU ? EU : 1 / 0
    }
    var nc = aU(43585),
      Mc = aU(66599),
      Kc = aU(66608);
    const Vc = [1, 1, 1];
    class bc {
      constructor(UU) {
        this.api = UU, this.meshes = null, this.shown = null
      }
      show(UU) {
        if (!(0, nc.e)(UU, this.shown))
          if (this.shown = null === UU ? null : [UU[0], UU[1], UU[2]], null !== this.meshes)
            for (const pU of this.meshes) this.api.setGameMesh(pU, null === UU ? {
              visible: !1
            } : {
              anchor: UU,
              visible: !0
            });
          else if (null !== UU) {
          const pU = [Mc.g, Mc.g, Mc.g, 0, 0, 0];
          this.meshes = [this.build([pU], Mc.k, UU), this.build((0, Mc.c)(), Mc.n, UU)]
        }
      }
      dispose() {
        for (const pU of null !== (UU = this.meshes) && void 0 !== UU ? UU : []) {
          var UU;
          this.api.disposeGameMesh(pU)
        }
        this.meshes = null, this.shown = null
      }
      build(UU, pU, aU) {
        return (0, Kc.j)(this.api, UU, {
          rgb: Vc,
          alpha: pU,
          onTop: !0
        }, aU)
      }
    }

    function Cc(UU, pU) {
      const aU = XE.f.eM / 2;
      return UU[0] < pU[0] + aU && UU[0] + 1 > pU[0] - aU && UU[1] < pU[1] + XE.f.QM && UU[1] + 1 > pU[1] && UU[2] < pU[2] + aU && UU[2] + 1 > pU[2] - aU
    }

    function rc(UU, pU, aU, EU, cU, XU, dU) {
      const HU = UU.rY(pU),
        sU = null === HU || null === UU.blockNameToBlockId(HU.name, !0) ? null : HU.name,
        hU = UU.getPositionView(pU),
        {
          origin: DU,
          direction: vU
        } = UU.getActionRay(),
        AU = Dc(EU, {
          from: DU,
          dir: vU,
          reach: Tc(UU, pU),
          solid: aU
        }, (pU => {
          const aU = [EU[pU], EU[pU + 1], EU[pU + 2]];
          return !UE(cU[EU[pU + 3]], UU.getBlockId(...aU)) && !dU.has(aU.join()) && UU.isBlockInLoadedChunk(...aU) && !Cc(aU, hU)
        }), (UU => null === sU || sU === aE(cU[EU[UU + 3]])), (UU => null !== XU && EU[UU] === XU[0] && EU[UU + 1] === XU[1] && EU[UU + 2] === XU[2]));
      return -1 === AU ? null : [EU[AU], EU[AU + 1], EU[AU + 2]]
    }

    function Tc(UU, pU) {
      return UU.getClientOption(pU, "blockReach") + 1
    }

    function fc(UU, pU, aU, EU, cU, XU) {
      let dU = -1,
        HU = -1,
        sU = 1 / 0;
      for (let hU = 0; hU < UU.length; hU += pU) {
        const pU = (XU(hU) ? 2 : 0) + (EU(hU) ? 1 : 0);
        if (pU < HU || cU(hU)) continue;
        const DU = (UU[hU] + .5 - aU[0]) ** 2 + (UU[hU + 1] + .5 - aU[1]) ** 2 + (UU[hU + 2] + .5 - aU[2]) ** 2;
        (pU > HU || DU < sU) && (dU = hU, HU = pU, sU = DU)
      }
      return dU
    }

    function Wc(UU, pU, aU) {
      return (pU[0] + .5 - UU[0]) ** 2 + (pU[1] + .5 - UU[1]) ** 2 + (pU[2] + .5 - UU[2]) ** 2 <= aU ** 2
    }
    class qc {
      constructor(UU, pU, aU) {
        this.api = UU, this.localPlayerId = pU, this.foreseen = aU, this.cells = [], this.playerCells = [], this.next = null
      }
      get() {
        return this.next
      }
      setCells(UU) {
        this.cells = UU
      }
      playerMoved() {
        return lc(this.api.getPositionView(this.localPlayerId)).some(((UU, pU) => UU !== this.playerCells[pU]))
      }
      mM(UU) {
        const pU = this.api.getPositionView(this.localPlayerId);
        return this.playerCells.splice(0, 1 / 0, ...lc(pU)), this.next = this.pickFrom(null === UU ? [pU[0], pU[1] + 1, pU[2]] : (0, nc.b)(UU), (() => !1)), this.next
      }
      pickFrom(UU, pU) {
        const aU = this.api.getPositionView(this.localPlayerId),
          EU = [aU[0], aU[1] + XE.f.QM * XE.f.playerEyeToHeightRatio, aU[2]],
          cU = Tc(this.api, this.localPlayerId),
          {
            cells: XU
          } = this,
          dU = UU => [XU[UU], XU[UU + 1], XU[UU + 2]],
          HU = fc(XU, 4, UU, (UU => 1 === XU[UU + 3]), (UU => {
            const EU = dU(UU);
            return Cc(EU, aU) || this.foreseen.has(EU.join()) || pU(EU)
          }), (UU => Wc(EU, dU(UU), cU)));
        return -1 === HU ? null : dU(HU)
      }
    }

    function lc(UU) {
      let [pU, aU, EU] = UU;
      const cU = XE.f.eM / 2;
      return [Math.floor(pU), Math.floor(aU), Math.floor(EU), Math.floor(pU - cU), Math.floor(pU + cU), Math.floor(aU + XE.f.QM), Math.floor(EU - cU), Math.floor(EU + cU)]
    }
    class Rc {
      constructor(UU, pU, aU) {
        this.api = UU, this.localPlayerId = pU, this.pickNext = aU, this.turning = null, this.pending = null, this.lastFillMs = -1 / 0, this.tap = null, this.heading = [0, 1]
      }
      look(UU) {
        const [pU, , aU] = UU.cameraDirection, EU = Math.hypot(pU, aU);
        EU > .001 && (this.heading = [pU / EU, aU / EU])
      }
      tapped(UU, pU, aU) {
        const EU = Tc(this.api, this.localPlayerId),
          {
            origin: cU,
            direction: XU
          } = this.api.getActionRay(),
          dU = [...cU],
          HU = [
            [dU, [dU[0] + XU[0] * EU, dU[1] + XU[1] * EU, dU[2] + XU[2] * EU]]
          ];
        null !== UU && HU.push([dU, (0, nc.b)(UU)]), this.tap = {
          lines: HU,
          next: pU,
          ms: aU
        }
      }
      filled(UU, pU) {
        this.tap = null, this.turnFrom(UU, pU), this.retry(pU)
      }
      arrived(UU, pU) {
        const {
          tap: aU
        } = this;
        if (null === aU || pU - aU.ms > 1500) return null;
        const EU = (0, nc.b)(UU);
        return (0, nc.e)(aU.next, UU) || aU.lines.some((UU => {
          let [pU, aU] = UU;
          return Fc(EU, pU, aU) <= .9
        })) ? (this.tap = null, this.turnFrom(UU, pU), aU.ms) : null
      }
      turnFrom(UU, pU) {
        this.pending = {
          from: UU,
          ms: pU,
          turnMs: Math.max(50, Math.min(250, pU - this.lastFillMs))
        }, this.lastFillMs = pU
      }
      retry(UU) {
        const {
          pending: pU
        } = this;
        if (null === pU) return;
        if (UU - pU.ms > 1500) return void(this.pending = null);
        const aU = this.pickNext((0, nc.b)(pU.from), (UU => (0, nc.e)(UU, pU.from)));
        if (null === aU) return;
        this.pending = null;
        const {
          turning: EU
        } = this;
        if (null !== EU && UU < EU.endMs && (0, nc.e)(EU.to, aU)) return;
        const cU = this.api.getActionRay().origin,
          XU = [aU[0] + .5 - cU[0], aU[1] + .5 - cU[1], aU[2] + .5 - cU[2]],
          dU = Math.hypot(XU[0], XU[2]);
        if (dU < .3) {
          const UU = Math.max(dU, .001);
          XU[0] = this.heading[0] * UU, XU[2] = this.heading[1] * UU
        }
        this.api.turnCamera(XU, pU.turnMs), this.turning = {
          to: aU,
          endMs: UU + pU.turnMs
        }
      }
    }

    function Fc(UU, pU, aU) {
      const EU = [aU[0] - pU[0], aU[1] - pU[1], aU[2] - pU[2]],
        cU = [UU[0] - pU[0], UU[1] - pU[1], UU[2] - pU[2]],
        XU = EU[0] ** 2 + EU[1] ** 2 + EU[2] ** 2,
        dU = 0 === XU ? 0 : Math.min(1, Math.max(0, (cU[0] * EU[0] + cU[1] * EU[1] + cU[2] * EU[2]) / XU));
      return Math.hypot(cU[0] - EU[0] * dU, cU[1] - EU[1] * dU, cU[2] - EU[2] * dU)
    }
    class Pc {
      constructor(UU, pU, aU, EU) {
        this.api = UU, this.localPlayerId = pU, this.juice = aU, this.tracker = EU, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this.lastFilled = null, this.lastSeenFilled = null, this.aimed = null, this.altMs = null, this.pressFilled = !1, this.foreseen = new Map, this.turn = void 0, this.nextCell = void 0, this.chunkWatch = void 0, this.meshes = void 0, this.outline = void 0, this.chunkWatch = new dE(UU), this.meshes = new HE.l(UU), this.outline = new bc(UU), this.nextCell = new qc(UU, pU, this.foreseen), this.turn = new Rc(UU, pU, ((UU, pU) => this.nextCell.pickFrom(UU, pU)))
      }
      bA(UU) {
        const pU = "active" === UU[0] ? `${UU[1]}|${UU[3]}|${UU[4]}|${UU[5]}|${UU[6]}` : "";
        if ("active" !== UU[0]) "built" === UU[0] && "" !== this.blueprint && this.finishLayer(1 / 0), this.ghostCells = [], this.palette = [], this.occupiedCells = [];
        else {
          const [, , , , , , , aU, EU, cU, XU] = UU;
          pU !== this.blueprint ? (this.layerCells.clear(), this.topLayerY = aU) : aU === this.layerY ? this.burstUnlisted(EU) : aU > this.layerY && this.finishLayer(aU), this.layerY = aU, this.layerCells.has(aU) || this.layerCells.set(aU, EU.filter(Ic)), this.ghostCells = EU, this.palette = cU, this.occupiedCells = XU
        }
        pU !== this.blueprint && (this.tracker.show("active" === UU[0] && UU[2] ? {
          id: UU[1],
          y: UU[4]
        } : null), this.blueprint = pU, this.open.clear(), this.foreseen.clear(), this.lastFilled = null, this.lastSeenFilled = null), this.blockIds = this.palette.map((UU => this.api.blockNameToBlockId(UU))), this.chunkWatch.watch([...this.ghostCells.filter(Ic), ...this.occupiedCells]), this.refresh()
      }
      finishLayer(UU) {
        this.burstUnlisted([]), UU > this.topLayerY && (this.juice.layerDone(this.layerCells.get(this.topLayerY)), this.topLayerY = UU)
      }
      rA() {
        if (this.chunkWatch.changed()) return void this.refresh();
        const UU = performance.now();
        let pU = !1;
        for (const [EU, cU] of this.foreseen) {
          var aU;
          if (UU - cU > 1e3) this.foreseen.delete(EU), pU = !0, (null === (aU = this.lastFilled) || void 0 === aU ? void 0 : aU.join()) === EU && (this.lastFilled = this.lastSeenFilled)
        }(pU || this.nextCell.playerMoved()) && this.showNext()
      }
      dispose() {
        this.meshes.dispose(), this.outline.dispose()
      }
      burstUnlisted(UU) {
        const pU = new Set;
        for (let cU = 0; cU < UU.length; cU += 4) pU.add(`${UU[cU]},${UU[cU+1]},${UU[cU+2]}`);
        const aU = [],
          {
            ghostCells: EU
          } = this;
        for (let cU = 0; cU < EU.length; cU += 4) {
          const UU = `${EU[cU]},${EU[cU+1]},${EU[cU+2]}`;
          !pU.has(UU) && this.open.delete(UU) && aU.push(this.filledCell(cU))
        }
        this.burst(aU)
      }
      refresh() {
        const {
          ghostCells: UU,
          palette: pU,
          occupiedCells: aU
        } = this, EU = new HE.j, cU = new Set, XU = [], dU = [];
        let HU = 0;
        for (let sU = 0; sU < UU.length; sU += 4) {
          const [aU, hU, DU, vU] = [UU[sU], UU[sU + 1], UU[sU + 2], UU[sU + 3]], AU = this.api.getBlockId(aU, hU, DU), nU = `${aU},${hU},${DU}`, MU = UE(this.blockIds[vU], AU);
          !MU && pE(AU) ? EU.add(aU, hU, DU, EE(pU[vU]), HE.h, (0, cE.c)(pU[vU])) : MU ? this.open.has(nU) && XU.push(this.filledCell(sU)) : EU.add(aU, hU, DU, HE.f, HE.e), MU || HU++, !MU && this.api.isBlockInLoadedChunk(aU, hU, DU) && (cU.add(nU), dU.push(aU, hU, DU, pE(AU) ? 0 : 1))
        }
        this.open = cU, this.nextCell.setCells(dU), this.tracker.update(this.layerY, this.topLayerY, HU);
        for (let sU = 0; sU < aU.length; sU += 3) {
          const [UU, pU, cU] = [aU[sU], aU[sU + 1], aU[sU + 2]];
          pE(this.api.getBlockId(UU, pU, cU)) || EU.add(UU, pU, cU, HE.f, HE.e)
        }
        this.meshes.show(EU.toArray()), this.burst(XU), this.showNext(), this.turn.retry(performance.now())
      }
      burst(UU) {
        const pU = performance.now(),
          aU = [];
        for (const [cU, XU, dU] of UU) {
          const UU = [cU, XU, dU];
          this.lastSeenFilled = UU, this.foreseen.delete(UU.join()) || aU.push(UU)
        }
        const EU = this.isHolding(pU);
        for (const cU of aU) {
          if (this.lastFilled = cU, EU && this.pressFilled) {
            this.turn.filled(cU, pU);
            continue
          }
          const UU = this.turn.arrived(cU, pU);
          if (null !== UU) {
            this.pressFilled = EU;
            for (const [pU, aU] of this.foreseen) aU <= UU && this.foreseen.delete(pU)
          }
        }
        this.juice.filled(UU)
      }
      showNext() {
        var UU;
        this.outline.show(null !== (UU = this.aimed) && void 0 !== UU ? UU : this.nextCell.mM(this.lastFilled))
      }
      afterRender(UU) {
        var pU;
        this.turn.look(UU);
        const aU = this.api.getTargetedBlock();
        this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === aU ? null : aU.position), this.outline.show(null !== (pU = this.aimed) && void 0 !== pU ? pU : this.nextCell.get())
      }
      isHolding(UU) {
        return null !== this.altMs && UU - this.altMs <= 500
      }
      attemptAltAction(UU) {
        const pU = performance.now();
        if (this.isHolding(pU) || (this.pressFilled = !1), this.altMs = pU, this.pressFilled) return "preventPlacement";
        const aU = this.findAimed(UU);
        if (null !== aU) return this.foreseen.set(aU.join(), pU), this.lastFilled = aU, this.aimed = null, this.showNext(), this.turn.filled(aU, pU), this.pressFilled = !0, "preventPlacement";
        {
          const aU = this.nextCell.get();
          null !== aU && this.turn.tapped(UU, aU, pU)
        }
      }
      holdPressOnEntity() {
        const UU = performance.now();
        this.pressFilled && this.isHolding(UU) && (this.altMs = UU)
      }
      findAimed(UU) {
        return rc(this.api, this.localPlayerId, UU, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
      }
      endPress() {
        this.altMs = null, this.pressFilled = !1
      }
      filledCell(UU) {
        const {
          ghostCells: pU
        } = this, [aU, EU, cU] = EE(this.palette[pU[UU + 3]]);
        return [pU[UU], pU[UU + 1], pU[UU + 2], aU, EU, cU]
      }
    }

    function Ic(UU, pU) {
      return pU % 4 !== 3
    }
    class Zc {
      constructor(UU) {
        this.api = UU, this.sent = !1
      }
      rA() {
        this.sent || HU.e.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendMessageToServer("plotsEntered", null))
      }
    }
    var xc = aU(4816),
      zc = aU(66559);

    function Bc(UU, pU, aU) {
      const EU = [255 * UU, 255 * pU, 255 * aU],
        [cU, XU, dU] = EU.map((UU => UU + .4 * (255 - UU)));
      return {
        texture: "square_particle",
        capacity: 48,
        minLifeTime: .3 / zc.c,
        maxLifeTime: .55 / zc.c,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        gravity: [0, -14 * zc.c * zc.c, 0],
        colorGradients: [{
          timeFraction: 0,
          minColor: [...EU, 1],
          maxColor: [cU, XU, dU, 1]
        }, {
          timeFraction: 1,
          minColor: [...EU, 0],
          maxColor: [cU, XU, dU, 0]
        }],
        blendMode: xc.e.Standard
      }
    }
    const uc = {
      texture: "glint",
      mipmaps: !1,
      capacity: 96,
      minLifeTime: .5 / zc.c,
      maxLifeTime: .9 / zc.c,
      minSize: .15,
      maxSize: .3,
      minEmitPower: 1,
      maxEmitPower: 1,
      emitRate: 0,
      gravity: [0, 2 * zc.c * zc.c, 0],
      colorGradients: [{
        timeFraction: 0,
        minColor: [255, 224, 97, 1],
        maxColor: [255, 166, 38, 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }],
      blendMode: xc.e.OneOne
    };
    class Yc {
      constructor(UU, pU) {
        this.api = UU, this.localPlayerId = pU, this.chips = new Map, this.sparkles = null, this.points = new Float32Array(384)
      }
      filled(UU) {
        if (this.api.particlesEnabled())
          for (const [pU, aU, EU, cU, XU, dU] of UU.slice(0, 3)) {
            const UU = `${cU},${XU},${dU}`;
            let HU = this.chips.get(UU);
            void 0 === HU && (HU = this.api.createParticles(Bc(cU, XU, dU), {
              pos: [pU + .5, aU + .5, EU + .5]
            }), this.chips.set(UU, HU));
            for (let pU = 0; pU < 8; pU++) this.setPoint(pU, .9 * (Math.random() - .5), .9 * (Math.random() - .5), .9 * (Math.random() - .5), 1.5 + 1.5 * Math.random());
            HU.emitPoints([pU + .5, aU + .5, EU + .5], this.points, 8)
          }
      }
      layerDone(UU) {
        this.api.playSound(this.localPlayerId, "magicAccent2", .7, 1.1);
        const pU = UU.length / 3;
        if (0 === pU || !this.api.particlesEnabled()) return;
        const aU = Math.min(pU, 48),
          [EU, cU, XU] = [UU[0] + .5, UU[1] + 1, UU[2] + .5];
        let dU = 0;
        for (let HU = 0; HU < aU; HU++) {
          const sU = 3 * Math.floor(HU * pU / aU);
          for (let pU = 0; pU < 2; pU++) this.setPoint(dU++, UU[sU] + Math.random() - EU, UU[sU + 1] + 1 - cU, UU[sU + 2] + Math.random() - XU, .6 + .8 * Math.random())
        }
        this.sparkles ??= this.api.createParticles(uc, {
          pos: [EU, cU, XU]
        }), this.sparkles.emitPoints([EU, cU, XU], this.points, dU)
      }
      dispose() {
        var UU;
        for (const pU of this.chips.values()) pU.stop();
        this.chips.clear(), null === (UU = this.sparkles) || void 0 === UU || UU.stop(), this.sparkles = null
      }
      setPoint(UU, pU, aU, EU, cU) {
        const XU = 4 * UU;
        this.points[XU] = pU, this.points[XU + 1] = aU, this.points[XU + 2] = EU, this.points[XU + 3] = cU
      }
    }
    const Nc = "SpecialAction1",
      Lc = "KeyY",
      Gc = "KeyX";

    function Sc(UU) {
      let {
        placement: pU
      } = UU;
      const aU = (0, sU.e)(KE, pU.getView()),
        {
          t: EU
        } = (0, DU.J)(),
        {
          isTouchScreen: cU
        } = (0, HU.o)(["isTouchScreen"]),
        dU = (0, XU.useContext)(WU),
        hU = null !== aU,
        vU = hU && !aU.blocked && !aU.waiting;
      if ((0, rU.c)((UU => hU && !UU.repeat && !(0, TU.isTypingInInput)() && !(0, nU.s)() && !cU), (UU => {
          const aU = jc(UU.code, pU, vU);
          null !== aU && (UU.stopPropagation(), aU())
        })), !hU) return null;
      let MU = cU ? "plotsGame:placementHintTouch" : "plotsGame:placementHint";
      return aU.blocked ? MU = "plotsGame:placementOffPlot" : aU.toClear > 0 ? MU = "plotsGame:placementClear" : "placeSpot" !== dU.hint && "placeBuild" !== dU.hint || (MU = null), (0, LU.jsx)(KU.d, {
        placement: "bottom",
        children: (0, LU.jsxs)("div", {
          ref: dU.placementCardRef,
          className: "PlotsPlacementCard",
          children: [(0, LU.jsx)("div", {
            className: "PlotsPlacementCardTitle SmallTextBold",
            children: EU(PU(aU.id).displayName.translationKey)
          }), null !== MU && (0, LU.jsx)("div", {
            className: AU()("PlotsPlacementCardHint SmallTextLight", {
              Nudge: aU.refusals > 0
            }),
            children: EU(MU)
          }, aU.refusals), (0, LU.jsxs)("div", {
            className: "PlotsPlacementCardButtons",
            children: [(0, LU.jsxs)(uE.c, {
              onClick: pU.rotate,
              children: [(0, LU.jsx)(ic, {
                noaAction: Nc
              }), EU("plotsGame:placementRotate")]
            }), (0, LU.jsxs)(uE.K, {
              onClick: pU.stop,
              children: [(0, LU.jsx)(ic, {
                keyCode: Gc
              }), EU("general:cancel")]
            }), (0, LU.jsx)("span", {
              ref: dU.buildRef,
              className: AU()("PlotsPlacementBuild", {
                Pulse: "placeBuild" === dU.hint && vU && cU
              }),
              children: (0, LU.jsxs)(uE.j, {
                disabled: !vU,
                onClick: pU.build,
                children: [(0, LU.jsx)(ic, {
                  keyCode: Lc
                }), EU("plotsGame:placementBuild")]
              })
            })]
          })]
        })
      })
    }

    function ic(UU) {
      return (0, LU.jsx)(CU.e, {
        className: "PlotsPlacementKey",
        ...UU
      })
    }

    function jc(UU, pU, aU) {
      return UU === Gc ? pU.stop : UU === Lc ? aU ? pU.build : ec : hU.D[Nc].includes(UU) ? pU.rotate : null
    }

    function ec() {}
    var Qc = aU(3787),
      tc = aU(7462),
      Jc = aU(2820),
      yc = aU(1639);
    const kc = {
      own: "crown",
      shared: "user-group",
      other: "house"
    };

    function oc(UU) {
      let {
        hud: pU
      } = UU;
      const aU = (0, sU.e)(bp, pU.getPlot()),
        [EU, cU] = (0, XU.useState)(null),
        dU = (0, tc.J)(EU);
      if ("none" === aU[0]) return null;
      const [, HU, hU, DU, vU, nU] = aU;
      return (0, LU.jsx)("div", {
        className: AU()("PlotsPlotBannerContainer", {
          Below: dU
        }),
        children: (0, LU.jsx)(gc, {
          plotX: HU,
          plotZ: hU,
          ownerName: DU,
          ownerId: vU,
          relation: nU,
          plaqueRef: cU
        }, `${HU},${hU}`)
      })
    }

    function gc(UU) {
      var pU, aU;
      let {
        plotX: EU,
        plotZ: cU,
        ownerName: XU,
        ownerId: dU,
        relation: HU,
        plaqueRef: sU
      } = UU;
      const {
        t: hU
      } = (0, DU.J)(), vU = (0, Jc.l)("hiddenPlayerNames"), nU = (0, Jc.l)("players"), MU = null === dU ? null : null !== (pU = null === (aU = nU.byId[dU]) || void 0 === aU ? void 0 : aU.cosmetics) && void 0 !== pU ? pU : null, KU = hU("plotsGame:plotBannerCoords", {
        x: EU,
        z: cU
      }), bU = "own" === HU || null !== XU;
      return (0, LU.jsxs)("div", {
        ref: sU,
        className: AU()("PlotsPlotBanner", {
          Own: "own" === HU,
          Shared: "shared" === HU
        }),
        role: "status",
        children: [(0, LU.jsxs)("span", {
          className: AU()("PlotsPlotBannerSeal", {
            Face: null !== MU
          }),
          children: [null !== MU && (0, LU.jsx)(Qc.e, {
            cosmetics: MU
          }), null === MU && (0, LU.jsx)(VU.d, {
            name: kc[HU]
          })]
        }), (0, LU.jsxs)("div", {
          className: "PlotsPlotBannerText",
          children: [(0, LU.jsxs)("div", {
            className: "PlotsPlotBannerTitle SmallTextBold",
            children: ["own" === HU && hU("plotsGame:plotBannerYours"), "own" !== HU && null !== XU && hU("plotsGame:plotBannerOwner", {
              name: (0, yc.d)(XU, vU)
            }), !bU && KU]
          }), bU && (0, LU.jsxs)("div", {
            className: "PlotsPlotBannerCoords SmallTextLight",
            children: [KU, "shared" === HU && (0, LU.jsx)("span", {
              className: "PlotsPlotBannerBadge",
              children: hU("plotsGame:plotBannerShared")
            })]
          })]
        })]
      })
    }
    const mc = function(UU, pU, aU, EU) {
      let {
        localPlayerId: cU
      } = EU;
      const HU = new Tp;
      let sU = null,
        hU = null,
        DU = null,
        vU = null,
        AU = null,
        nU = null;
      const MU = [];
      return {
        onCreate: UU => {
          sU = new Yc(UU, cU);
          const pU = new Vp;
          hU = new Pc(UU, cU, sU, pU), DU = new bE(UU, cU), vU = new NU(UU, DU), AU = new BE(UU, cU, hU.nextCell), nU = new Zc(UU), MU.push((0, dU.R)((0, XU.createElement)(IE, {
            hud: HU,
            guide: AU,
            tracker: pU,
            placement: DU
          }, (0, XU.createElement)(oc, {
            hud: HU
          }), (0, XU.createElement)(SU, {
            journal: vU
          }), (0, XU.createElement)(qE, {
            placement: DU
          }), (0, XU.createElement)(Sc, {
            placement: DU
          })), {
            content: (0, XU.createElement)(hc, {
              journal: vU,
              hud: HU,
              guide: AU
            })
          }))
        },
        rA: () => {
          nU.rA(), hU.rA(), DU.rA(), vU.rA()
        },
        onPlayerAttemptAltAction: (UU, pU, aU, EU, cU, XU) => {
          if (null !== XU) return void hU.holdPressOnEntity();
          const dU = void 0 === pU ? null : [pU, aU, EU];
          return hU.attemptAltAction(dU)
        },
        onPlayerClickUp: () => {
          hU.endPress()
        },
        onAfterRender: (UU, pU) => {
          DU.afterRender(pU), hU.afterRender(pU), AU.afterRender(pU)
        },
        onClose: () => {
          for (const UU of MU) UU();
          sU.dispose(), hU.dispose(), DU.dispose(), sU = null, hU = null, DU = null, vU = null, AU = null, nU = null
        },
        onReceivedMessageFromServer: (UU, pU) => {
          if ("plotsPlot" === UU) HU.receivePlot(pU);
          else if ("plotsBlueprint" === UU) {
            const UU = pU;
            hU.bA(UU), DU.bA(UU)
          } else "plotsJournal" === UU ? vU.bA(pU) : "plotsJournalOpen" === UU ? vU.openFromServer(pU) : "plotsPreviewEnd" === UU ? DU.endFromServer() : "plotsGuide" === UU ? HU.receiveGuide(pU) : "plotsGuideDone" === UU && HU.receiveGuideDone()
        }
      }
    }
  },
  66559: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => EU,
      f: () => sU,
      h: () => cU
    });
    const EU = 1 / .6;

    function cU(UU, pU, aU) {
      return {
        at: UU,
        colours: [pU, aU],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const XU = {
      kind: "smokePuff"
    };

    function dU(UU, pU) {
      var aU, cU;
      return {
        texture: null !== (aU = UU.texture) && void 0 !== aU ? aU : UU.soft ? XU : "square_particle",
        capacity: pU,
        minLifeTime: UU.life[0] / EU,
        maxLifeTime: UU.life[1] / EU,
        minEmitPower: UU.power[0] * EU,
        maxEmitPower: UU.power[1] * EU,
        minSize: UU.size[0],
        maxSize: UU.size[1],
        emitRate: 0,
        gravity: [0, UU.lift * EU * EU, 0],
        dir1: [-UU.spread, 1, -UU.spread],
        dir2: [UU.spread, 1, UU.spread],
        colorGradients: UU.ramp ? (cU = UU.ramp, cU.map((UU => {
          let {
            at: pU,
            colours: [
              [aU, EU, cU],
              [XU, dU, HU]
            ],
            alpha: sU
          } = UU;
          return {
            timeFraction: pU,
            minColor: [aU, EU, cU, sU],
            maxColor: [XU, dU, HU, sU]
          }
        }))) : HU(UU),
        blendMode: UU.blendMode,
        shrinkFrom: UU.shrinkFrom
      }
    }

    function HU(UU) {
      const [
        [pU, aU, EU],
        [cU, XU, dU]
      ] = UU.colours, [HU, sU] = "number" === typeof UU.alpha ? [UU.alpha, UU.alpha] : UU.alpha, hU = {
        minColor: [pU, aU, EU, HU],
        maxColor: [cU, XU, dU, sU]
      }, DU = [{
        timeFraction: 0,
        ...hU
      }];
      return UU.hold && DU.push({
        timeFraction: UU.hold,
        ...hU
      }), DU.push({
        timeFraction: 1,
        minColor: [pU, aU, EU, 0],
        maxColor: [cU, XU, dU, 0]
      }), DU
    }
    class sU {
      constructor(UU, pU, aU) {
        this.style = UU, this.capacity = pU, this.half = aU, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(UU, pU, aU) {
        var EU;
        let cU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (aU === this.lastFrame) return !1;
        if (this.lastFrame = aU, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const XU = null !== (EU = this.particles) && void 0 !== EU ? EU : this.make(UU, pU, aU);
        return XU && (XU.moveTo(pU, this.half), XU.emit(cU)), !0
      }
      make(UU, pU, aU) {
        if (aU - this.failedFrame < this.retryFrames && aU >= this.failedFrame) return null;
        const EU = UU.createParticles(dU(this.style, this.capacity), {
          pos: pU,
          half: this.half
        });
        return EU.isLive() ? (this.retryFrames = 0, this.particles = EU, EU) : (EU.dispose(), this.failedFrame = aU, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var UU;
        null === (UU = this.particles) || void 0 === UU || UU.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  43804: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => dU,
      e: () => HU,
      f: () => sU
    });
    const EU = new Map,
      cU = [];

    function XU() {
      for (const UU of cU) UU()
    }

    function dU(UU) {
      var pU;
      return EU.set(UU, (null !== (pU = EU.get(UU)) && void 0 !== pU ? pU : 0) + 1), XU(), () => {
        const pU = EU.get(UU) - 1;
        0 === pU ? EU.delete(UU) : EU.set(UU, pU), XU()
      }
    }

    function HU() {
      return [...EU.keys()]
    }

    function sU(UU) {
      cU.push(UU)
    }
  },
  40095: (UU, pU, aU) => {
    aU.d(pU, {
      A: () => NU,
      D: () => LU,
      G: () => GU,
      K: () => YU,
      O: () => SU,
      e: () => sU,
      i: () => ZU,
      j: () => HU,
      l: () => uU,
      m: () => PU,
      o: () => WU,
      s: () => BU,
      u: () => zU,
      y: () => FU
    });
    var EU = aU(43);
    const cU = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      XU = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      dU = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      HU = XU.filter((UU => "docsButton" !== UU)),
      sU = dU.filter((UU => "aiHelperButton" !== UU)),
      hU = "codeEditorTutorials",
      DU = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      vU = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let AU = null,
      nU = null;
    const MU = new Set,
      KU = new Set;
    let VU = null;
    const bU = new Set,
      CU = new Set;

    function rU() {
      CU.forEach((UU => {
        UU()
      }))
    }

    function TU() {
      if (!AU) {
        const UU = EU.g.getItem(hU);
        AU = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof UU && null !== UU ? UU : {}
        }
      }
      return AU
    }

    function fU(UU) {
      const pU = TU();
      pU[UU] || (AU = {
        ...pU,
        [UU]: !0
      }, EU.g.setItem(hU, AU))
    }

    function WU(UU) {
      return "docsOverview" === UU ? XU : "aiHelperOverview" === UU ? dU : nU ? cU[nU] : []
    }

    function qU(UU) {
      return ("worldCodeButton" !== UU || !TU().worldCodeIntroShown) && !bU.has(UU)
    }

    function lU(UU) {
      return VU ? VU.name === UU : "welcome" === UU
    }

    function RU(UU) {
      var pU;
      return (null === (pU = VU) || void 0 === pU ? void 0 : pU.name) === UU ? VU.stepsDone : MU
    }

    function FU(UU, pU) {
      if (!lU(UU) || !qU(pU) || RU(UU).has(pU)) return !1;
      if (VU) return !0;
      const aU = DU[pU];
      return aU ? !TU()[aU] || KU.has(pU) : !TU()[vU[UU]]
    }

    function PU(UU) {
      var pU;
      return null !== (pU = WU(UU).find((pU => FU(UU, pU)))) && void 0 !== pU ? pU : null
    }

    function IU(UU) {
      var pU;
      fU(vU[UU]), (null === (pU = VU) || void 0 === pU ? void 0 : pU.name) === UU && (VU = null)
    }

    function ZU(UU) {
      const pU = (VU ? [VU.name] : ["welcome", "docsOverview"]).find((pU => PU(pU) === UU));
      if (!pU) return;
      RU(pU).add(UU);
      const aU = DU[UU];
      aU && (fU(aU), VU || KU.add(UU)), null === PU(pU) && IU(pU), rU()
    }

    function xU(UU, pU) {
      const aU = WU(UU),
        EU = RU(UU);
      for (let cU = aU.indexOf(pU) - 1; cU >= 0; cU--)
        if (EU.has(aU[cU]) && qU(aU[cU])) return aU[cU];
      return null
    }

    function zU(UU, pU) {
      return null !== xU(UU, pU)
    }

    function BU(UU, pU) {
      const aU = xU(UU, pU);
      aU && (RU(UU).delete(aU), rU())
    }

    function uU(UU) {
      IU(UU), "welcome" === UU && WU("welcome").forEach((UU => {
        const pU = DU[UU];
        pU && fU(pU)
      })), rU()
    }

    function YU(UU) {
      VU = {
        name: UU,
        stepsDone: new Set
      }, rU()
    }

    function NU() {
      (VU || 0 !== MU.size || 0 !== KU.size) && (VU = null, MU.clear(), KU.clear(), rU())
    }

    function LU(UU, pU) {
      const aU = pU ? UU : nU === UU ? null : nU;
      aU !== nU && (nU = aU, rU())
    }

    function GU(UU, pU) {
      bU.has(UU) === pU && (pU ? bU.delete(UU) : bU.add(UU), rU())
    }

    function SU(UU) {
      return CU.add(UU), () => {
        CU.delete(UU)
      }
    }
  },
  67212: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => dU,
      c: () => vU
    });
    var EU = aU(10610),
      cU = aU(10639),
      XU = aU(10663);
    const dU = [0, 0, 0, 1, 1, 1],
      HU = (0, cU.b)([
        [2, 0, 2, 6, 6, 6]
      ]),
      sU = (0, cU.b)([
        [3, 0, 3, 5, 5, 5]
      ]),
      hU = (0, cU.b)([
        [3, 3, 3, 5, 8, 5]
      ]),
      DU = [0, 1, 2, 3].map((UU => (0, cU.b)((0, cU.o)([
        [3, 2, 0, 5, 7, 3]
      ], UU))));

    function vU(UU) {
      const {
        lN: pU,
        model: aU,
        blockModel: cU,
        meta: vU
      } = EU.l[UU];
      return void 0 !== pU ? pU : "CentreCross" === aU ? HU : null !== cU && void 0 !== cU && cU.startsWith("torch") ? vU.halfblockPlacement === XU.b.side ? DU[vU.rot - 1] : vU.halfblockPlacement === XU.b.top ? hU : sU : dU
    }
  },
  66590: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => hU,
      g: () => HU
    });
    var EU = aU(10610),
      cU = aU(10666),
      XU = aU(10673);
    const dU = cU.n.map((UU => {
      let {
        dx: pU,
        dz: aU
      } = UU;
      return [pU, 0, aU]
    }));

    function HU(UU) {
      const pU = EU.l[UU];
      return !!pU && UU !== EU.e && !pU.model && !pU.YA && !1 !== pU.solid && !pU.lN
    }

    function sU(UU, pU) {
      const aU = EU.l[UU];
      return (0, XU.r)(aU) && (0, XU.p)(aU.meta.rot) === (0 !== cU.n[pU].dx)
    }
    class hU {
      constructor(UU) {
        this.model = UU, this.reshapeOffsets = [...dU, [0, -1, 0]]
      }
      handles(UU) {
        const pU = EU.l[UU];
        return (null === pU || void 0 === pU ? void 0 : pU.model) === this.model && void 0 !== pU.attachedTop
      }
      affects(UU) {
        return this.handles(UU) || HU(UU) || (0, XU.r)(EU.l[UU])
      }
      shape(UU, pU, aU, XU, dU) {
        let hU = this.handles(UU(pU, aU + 1, XU)) ? cU.i : 0;
        return cU.n.forEach(((EU, cU) => {
          let {
            dx: dU,
            dz: DU
          } = EU;
          const vU = UU(pU + dU, aU, XU + DU);
          (this.handles(vU) || HU(vU) || sU(vU, cU)) && (hU |= 1 << cU)
        })), (0, EU.n)((0, cU.m)(EU.l[dU].meta.rootName, hU))
      }
    }
  },
  43585: (UU, pU, aU) => {
    function EU(UU, pU) {
      return null === UU || null === pU ? UU === pU : UU[0] === pU[0] && UU[1] === pU[1] && UU[2] === pU[2]
    }

    function cU(UU) {
      return [UU[0] + .5, UU[1] + .5, UU[2] + .5]
    }
    aU.d(pU, {
      b: () => cU,
      e: () => EU
    })
  },
  43643: (UU, pU, aU) => {
    function EU(UU) {
      return UU.includes("Leaf Bed")
    }

    function cU(UU) {
      return / Bed(?: Head)?(?:\||$)/.test(UU) && !EU(UU)
    }

    function XU(UU) {
      return UU.includes(" Strongbed")
    }

    function dU(UU) {
      return EU(UU) || cU(UU) || XU(UU)
    }
    aU.d(pU, {
      b: () => dU,
      e: () => EU,
      g: () => XU,
      h: () => cU
    })
  },
  43639: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => HU
    });
    var EU = aU(43643),
      cU = aU(10610);
    let XU = null;

    function dU() {
      if (null !== XU) return XU;
      const UU = [],
        pU = [],
        aU = [],
        dU = [];
      for (const XU of Object.keys(cU.p))(0, EU.e)(XU) ? UU.push(XU) : (0, EU.h)(XU) && pU.push(XU), (0, EU.g)(XU) && aU.push(XU), (XU.includes(" Bed Head") || XU.includes(" Strongbed Head")) && dU.push(XU);
      return XU = {
        leafBeds: UU,
        woolBeds: pU,
        strongBeds: aU,
        beds: [...UU, ...pU, ...aU],
        bedHeads: dU
      }, XU
    }
    const HU = {
      get leafBeds() {
        return dU().leafBeds
      },
      get woolBeds() {
        return dU().woolBeds
      },
      get strongBeds() {
        return dU().strongBeds
      },
      get beds() {
        return dU().beds
      },
      get bedHeads() {
        return dU().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  66568: (UU, pU, aU) => {
    aU.d(pU, {
      B: () => fU,
      c: () => MU,
      f: () => vU,
      h: () => nU,
      l: () => KU,
      m: () => bU,
      n: () => VU,
      p: () => CU,
      s: () => rU,
      w: () => DU,
      x: () => TU
    });
    var EU = aU(10610),
      cU = aU(10713),
      XU = aU(10720),
      dU = aU(10728);
    let HU;

    function sU(UU, pU, aU) {
      return 64 * (UU - 1 + Number(UU === XU.l && void 0 !== aU && (0, XU.Z)(pU, aU))) + pU
    }

    function hU() {
      if (HU) return HU;
      let UU = 0;
      for (const cU of Object.keys(EU.l)) UU = Math.max(UU, EU.l[cU].id);
      const pU = {
          rootOf: new Uint16Array(UU + 1),
          maskOf: new Int8Array(UU + 1).fill(-1),
          variants: new Map,
          joinableOf: new Uint8Array(UU + 1),
          fixedOf: new Uint8Array(UU + 1),
          paneAxisOf: new Uint8Array(UU + 1),
          paneRootOf: new Uint16Array(UU + 1),
          paneArmsOf: new Uint8Array(UU + 1),
          paneSheetOf: new Uint8Array(UU + 1),
          paneVariants: new Map,
          lookOf: new Uint16Array(UU + 1)
        },
        aU = (UU, aU, cU, dU, HU, hU, DU) => {
          const vU = (0, EU.n)(HU);
          pU.paneAxisOf[vU] = cU, pU.paneRootOf[vU] = UU, cU === XU.l && (pU.paneArmsOf[vU] = dU & XU.b), pU.paneSheetOf[vU] = null !== DU && void 0 !== DU ? DU : 0, pU.lookOf[vU] = aU, hU && (pU.rootOf[vU] = UU, pU.maskOf[vU] = dU, pU.joinableOf[vU] = cU === XU.l ? 0 : (0, XU.M)(cU));
          let AU = pU.paneVariants.get(UU);
          AU || (AU = [], pU.paneVariants.set(UU, AU)), AU[sU(cU, dU, DU)] = vU
        },
        hU = (UU, pU, EU, cU, dU) => {
          const HU = (0, XU.Q)(EU);
          for (const sU of (0, XU._)(EU) ? [HU, (0, XU.eb)(HU)] : [(0, XU.I)(EU)]) aU(UU, pU, XU.l, EU, (0, XU.Y)(cU, XU.l, EU, sU), dU, sU)
        };
      for (const dU of Object.keys(EU.l)) {
        const UU = EU.l[dU];
        if (Number.isNaN(Number(dU)) && "" === UU.meta.metaStr)
          if ((0, cU.s)(dU, EU.l)) {
            const HU = [];
            for (let aU = 0; aU <= cU.b; aU++) {
              const XU = (0, EU.n)((0, cU.r)(dU, aU));
              HU.push(XU), pU.rootOf[XU] = UU.id, pU.maskOf[XU] = aU, pU.joinableOf[XU] = cU.b, XU !== UU.id && 0 !== aU && (pU.lookOf[XU] = UU.id)
            }
            pU.variants.set(UU.id, HU);
            const sU = (0, EU.n)((0, XU.U)(dU), !0);
            if (null !== sU) {
              for (const pU of [XU.f, XU.e])
                for (const EU of (0, XU.T)(pU)) aU(sU, UU.id, pU, EU, (0, XU.Y)((0, XU.U)(dU), pU, EU), !0, pU);
              for (const pU of XU.i)
                for (const aU of XU.s) hU(sU, UU.id, pU | aU, (0, XU.U)(dU), !0)
            }
          } else if ((0, XU.$)(dU)) {
          const pU = (0, XU.U)(dU),
            cU = (0, EU.n)(pU, !0);
          if (null !== cU) {
            for (const EU of [XU.f, XU.e]) aU(cU, UU.id, EU, 0, (0, XU.gb)(pU, EU), !1, EU);
            for (const aU of XU.i) hU(cU, UU.id, aU, pU, !1)
          }
        }
      }
      for (const XU of Object.keys(EU.l)) {
        var DU;
        const UU = EU.l[XU];
        if (!Number.isNaN(Number(XU)) || !0 !== UU.connectedTexture || !((0, dU.x)(XU) in EU.l)) continue;
        const aU = (0, dU.p)(null !== (DU = UU.texturePerSide) && void 0 !== DU ? DU : []),
          HU = [];
        for (let sU = 0; sU < 16; sU++) {
          const hU = (0, dU.t)(aU, sU),
            DU = (0, EU.n)((0, dU.z)(XU, hU, aU));
          HU[hU] = DU, pU.rootOf[DU] = UU.id, pU.maskOf[DU] = hU, pU.joinableOf[DU] = cU.b & ~aU, pU.fixedOf[DU] = aU
        }
        pU.variants.set(UU.id, HU)
      }
      return HU = pU, pU
    }

    function DU(UU) {
      return hU().rootOf[UU] || void 0
    }

    function vU(UU) {
      var pU;
      return null !== (pU = hU().maskOf[UU]) && void 0 !== pU ? pU : -1
    }

    function AU(UU, pU) {
      var aU;
      const EU = null === (aU = hU().variants.get(UU)) || void 0 === aU ? void 0 : aU[pU];
      if (void 0 === EU) throw new Error(`No connected glass variant of ${UU} with joins ${pU}`);
      return EU
    }

    function nU(UU) {
      var pU;
      return null !== (pU = hU().joinableOf[UU]) && void 0 !== pU ? pU : 0
    }

    function MU(UU) {
      var pU;
      return null !== (pU = hU().fixedOf[UU]) && void 0 !== pU ? pU : 0
    }

    function KU(UU) {
      var pU;
      return null !== (pU = hU().paneAxisOf[UU]) && void 0 !== pU ? pU : 0
    }

    function VU(UU) {
      return hU().paneRootOf[UU] || void 0
    }

    function bU(UU) {
      var pU;
      return null !== (pU = hU().paneArmsOf[UU]) && void 0 !== pU ? pU : 0
    }

    function CU(UU) {
      return hU().paneSheetOf[UU] || void 0
    }

    function rU(UU, pU, aU, EU) {
      var cU;
      if (pU === XU.l && (0, XU._)(aU) && void 0 === EU) throw new Error(`The L of ${UU} with joins ${aU} needs its sheet`);
      const dU = 0 === (aU & ~(pU === XU.l ? 63 : (0, XU.M)(pU))) ? null === (cU = hU().paneVariants.get(UU)) || void 0 === cU ? void 0 : cU[sU(pU, aU, EU)] : void 0;
      if (void 0 === dU) throw new Error(`No glass pane variant of ${UU} across ${pU} with joins ${aU}`);
      return dU
    }

    function TU(UU, pU) {
      const aU = DU(UU),
        EU = KU(UU);
      if (void 0 === aU) throw new Error(`${UU} is no connected glass`);
      return 0 === EU ? AU(aU, pU) : rU(aU, EU, pU, CU(UU))
    }

    function fU(UU, pU) {
      const aU = DU(UU),
        EU = KU(UU);
      return void 0 !== aU && EU !== XU.l && DU(pU) === aU && KU(pU) === EU
    }
  },
  67139: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);