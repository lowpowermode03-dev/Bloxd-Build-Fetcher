export const id = 28;
export const ids = [28];
export const modules = {
  39026: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => AV,
      h: () => tV,
      i: () => qV,
      k: () => jV
    });
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(76),
      fV = FV(89),
      KV = FV(1880),
      yV = FV(1979),
      IV = FV(1878),
      dV = FV(1664),
      XV = FV(1565),
      MV = FV(39031),
      LV = FV(1444);

    function jV(VV) {
      const [GV, FV] = (0, lV.useState)((() => (0, MV.r)(VV)));
      return (0, lV.useEffect)((() => (FV((0, MV.r)(VV)), (0, MV.Q)((() => {
        FV((0, MV.r)(VV))
      })))), [VV]), GV
    }

    function RV(VV, GV) {
      "function" === typeof VV ? VV(GV) : VV && (VV.current = GV)
    }

    function eV(VV) {
      let {
        tutorial: GV,
        step: FV,
        enabled: kV = !0
      } = VV;
      const iV = jV(GV);
      return kV && iV === FV
    }

    function gV(VV, GV) {
      const FV = (0, MV.u)(VV),
        kV = FV.indexOf(GV);
      return !FV.slice(kV + 1).some((GV => (0, MV.D)(VV, GV)))
    }

    function YV(VV, GV, FV, kV) {
      let {
        tutorial: iV,
        step: lV,
        waitForClick: fV = !1,
        onPrevious: KV
      } = VV;
      const yV = GV && (0, MV.z)(iV, lV),
        IV = GV && !gV(iV, lV),
        XV = fV ? kV : FV;
      let LV = null;
      yV ? LV = () => {
        null === KV || void 0 === KV || KV(), (0, MV.w)(iV, lV)
      } : IV && (LV = () => {
        (0, MV.n)(iV)
      }), (0, dV.v)("popup", null !== XV && void 0 !== XV ? XV : FV, LV, GV && null !== XV, null, yV ? void 0 : "controller:menusSkipTutorial")
    }

    function wV(VV) {
      let {
        tutorial: GV,
        step: FV,
        text: kV,
        waitForClick: iV = !1,
        onPrevious: lV
      } = VV;
      const {
        t: fV
      } = (0, XV.D)(), KV = gV(GV, FV);
      return (0, LV.jsxs)(LV.Fragment, {
        children: [(0, LV.jsx)("div", {
          className: "TutorialStepText",
          children: kV
        }), (0, LV.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, MV.z)(GV, FV) && (0, LV.jsx)(yV.e, {
            className: "TutorialStepButton",
            onClick: () => {
              null === lV || void 0 === lV || lV(), (0, MV.w)(GV, FV)
            },
            children: fV("tutorial:back")
          }), !iV && (0, LV.jsx)(yV.d, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, MV.i)(FV)
            },
            padDefaultFocus: !0,
            children: fV(KV ? "tutorial:done" : "tutorial:next")
          }), !KV && (0, LV.jsx)(yV.e, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, MV.n)(GV)
            },
            children: fV("tutorial:skip")
          })]
        })]
      })
    }
    const oV = 6;

    function OV(VV) {
      let {
        rect: GV,
        margin: FV
      } = VV;
      const kV = Math.max(0, GV.top - FV),
        iV = GV.bottom + FV,
        lV = Math.max(0, GV.left - FV),
        fV = GV.right + FV;
      return (0, LV.jsxs)(LV.Fragment, {
        children: [(0, LV.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: kV
          }
        }), (0, LV.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: iV,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, LV.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: kV,
            left: 0,
            width: lV,
            height: iV - kV
          }
        }), (0, LV.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: kV,
            left: fV,
            right: 0,
            height: iV - kV
          }
        })]
      })
    }

    function tV(VV) {
      let {
        target: GV,
        placement: FV,
        boxRef: kV,
        className: yV,
        spotlight: dV = !0,
        spotlightMargin: XV = oV,
        children: MV
      } = VV;
      const {
        getArrowProps: jV,
        getTooltipProps: RV,
        setTooltipRef: eV,
        setTriggerRef: gV,
        update: YV
      } = (0, KV.c)({
        placement: FV,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, XV]
      });
      (0, lV.useLayoutEffect)((() => {
        gV(GV)
      }), [GV, gV]);
      const wV = function(VV, GV) {
        const [FV, kV] = (0, lV.useState)(null);
        return (0, lV.useEffect)((() => {
          if (!GV || !VV) return void kV(null);
          let FV = 0,
            iV = null;
          const lV = () => {
            const GV = VV.getBoundingClientRect();
            iV && GV.left === iV.left && GV.top === iV.top && GV.width === iV.width && GV.height === iV.height || (iV = GV, kV(GV)), FV = requestAnimationFrame(lV)
          };
          return lV(), () => {
            cancelAnimationFrame(FV)
          }
        }), [VV, GV]), FV
      }(GV, dV);
      (0, lV.useEffect)((() => {
        null === YV || void 0 === YV || YV()
      }), [wV, YV]), (0, lV.useEffect)((() => {
        if (dV || !GV || !YV) return;
        const VV = new ResizeObserver((() => {
          YV()
        }));
        return VV.observe(GV), GV.parentElement && VV.observe(GV.parentElement), () => {
          VV.disconnect()
        }
      }), [GV, dV, YV]), (0, lV.useEffect)((() => {
        dV && (null === GV || void 0 === GV || GV.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [GV, dV]);
      const tV = (0, lV.useCallback)((VV => {
        eV(VV), kV && (kV.current = VV)
      }), [eV, kV]);
      return (0, fV.createPortal)((0, LV.jsxs)(LV.Fragment, {
        children: [wV && (0, LV.jsx)(OV, {
          rect: wV,
          margin: XV
        }), (0, LV.jsxs)("div", {
          ref: tV,
          ...RV({
            className: iV()("tooltip-container SmallTextLight TutorialStep", yV)
          }),
          children: [MV, (0, LV.jsx)("div", {
            ...jV({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, IV.n)())
    }
    const qV = (0, lV.forwardRef)((function(VV, GV) {
      let {
        placement: FV = "right",
        children: kV,
        ...iV
      } = VV;
      const fV = eV(iV),
        KV = (0, lV.useRef)(null),
        yV = (0, lV.useRef)(null);
      YV(iV, fV, KV, yV);
      const [IV, dV] = (0, lV.useState)(null), XV = kV.ref, MV = (0, lV.useCallback)((VV => {
        yV.current = VV, dV(VV), RV(GV, VV), RV(XV, VV)
      }), [GV, XV]);
      return (0, LV.jsxs)(LV.Fragment, {
        children: [(0, lV.cloneElement)(kV, {
          ref: MV
        }), fV && (0, LV.jsx)(tV, {
          target: IV,
          placement: FV,
          boxRef: KV,
          children: (0, LV.jsx)(wV, {
            ...iV
          })
        })]
      })
    }));

    function AV(VV) {
      const GV = eV(VV),
        FV = (0, lV.useRef)(null);
      return YV(VV, GV, FV, null), GV ? (0, fV.createPortal)((0, LV.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, LV.jsx)("div", {
          ref: FV,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, LV.jsx)(wV, {
            ...VV
          })
        })
      }), (0, IV.n)()) : null
    }
  },
  65215: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => IV,
      f: () => kV,
      g: () => KV,
      k: () => iV,
      o: () => fV
    });
    const kV = 1.001,
      iV = .501,
      lV = .025,
      fV = .75;
    const KV = .08,
      yV = 4;

    function IV() {
      const VV = iV,
        GV = lV,
        FV = VV - GV / 2,
        kV = (2 * VV - 2 * GV) / (2 * yV - 1),
        fV = [];
      for (const iV of [-FV, FV])
        for (const lV of [-FV, FV])
          for (let FV = 0; FV < yV; FV++) {
            const KV = -VV + GV + kV * (2 * FV + .5);
            fV.push([kV, GV, GV, KV, iV, lV]), fV.push([GV, kV, GV, iV, KV, lV]), fV.push([GV, GV, kV, iV, lV, KV])
          }
      for (const iV of [-FV, FV])
        for (const VV of [-FV, FV])
          for (const kV of [-FV, FV]) fV.push([GV, GV, GV, iV, VV, kV]);
      return fV
    }
  },
  65748: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => KV,
      i: () => yV,
      l: () => fV,
      n: () => IV,
      o: () => dV
    });
    var kV = FV(65751),
      iV = FV(65217);
    const lV = .35,
      fV = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      KV = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      yV = [.95, .2, .15];
    class IV {
      constructor() {
        this.groups = []
      }
      add(VV, GV, FV, iV, lV) {
        let fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : kV.e;
        for (const kV of this.groups)
          if (MV(kV, iV, lV)) return kV.cells.push(VV, GV, FV), void kV.boxes.push(fV);
        this.groups.push({
          rgb: iV,
          look: lV,
          cells: [VV, GV, FV],
          boxes: [fV]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class dV {
      constructor(VV) {
        this.api = VV, this.shown = []
      }
      show(VV) {
        const GV = [];
        for (const FV of VV) {
          const VV = this.shown.findIndex((VV => {
            let {
              group: GV
            } = VV;
            return MV(GV, FV.rgb, FV.look) && LV(GV, FV)
          })); - 1 === VV ? GV.push(this.build(FV)) : (GV.push(this.shown[VV]), this.shown.splice(VV, 1))
        }
        this.dispose(), this.shown = GV
      }
      dispose() {
        for (const {
            meshes: VV
          }
          of this.shown)
          for (const GV of VV) this.api.disposeGameMesh(GV);
        this.shown = []
      }
      build(VV) {
        const {
          rgb: GV,
          look: FV,
          boxes: kV
        } = VV, fV = [GV[0] + (1 - GV[0]) * lV, GV[1] + (1 - GV[1]) * lV, GV[2] + (1 - GV[2]) * lV], KV = [this.buildMesh(VV.cells, GV, FV.alpha, ((VV, GV, iV, lV) => {
          XV(VV, GV, iV, kV[lV], FV.size, !1)
        })), this.buildMesh(VV.cells, fV, FV.alpha, ((VV, GV, iV, lV) => {
          XV(VV, GV, iV, kV[lV], FV.size, !0)
        }))];
        return FV.crossed && KV.push(this.buildMesh(VV.cells, GV, .9, ((VV, GV, kV) => {
          (0, iV.l)(VV, GV, kV, FV.size + .01, .12)
        }))), {
          group: VV,
          meshes: KV
        }
      }
      buildMesh(VV, GV, FV, kV) {
        const iV = [VV[0], VV[1], VV[2]],
          lV = [],
          fV = [];
        for (let KV = 0; KV < VV.length; KV += 3) kV(lV, fV, [VV[KV] - iV[0] + .5, VV[KV + 1] - iV[1] + .5, VV[KV + 2] - iV[2] + .5], KV / 3);
        return this.api.createGameMesh({
          positions: lV,
          indices: fV
        }, {
          rgb: [GV[0], GV[1], GV[2]],
          alpha: FV
        }, iV)
      }
    }

    function XV(VV, GV, FV, kV, lV, fV) {
      for (let KV = 0; KV < kV.length; KV += 6) {
        const yV = [0, 0, 0],
          IV = [0, 0, 0];
        for (let VV = 0; VV < 3; VV++) yV[VV] = FV[VV] + ((kV[KV + VV] + kV[KV + VV + 3]) / 2 - .5) * lV, IV[VV] = (kV[KV + VV + 3] - kV[KV + VV]) * lV;
        (0, iV.g)(VV, GV, yV, IV, fV)
      }
    }

    function MV(VV, GV, FV) {
      return VV.rgb[0] === GV[0] && VV.rgb[1] === GV[1] && VV.rgb[2] === GV[2] && VV.look === FV
    }

    function LV(VV, GV) {
      if (VV.cells.length !== GV.cells.length) return !1;
      for (let FV = 0; FV < VV.cells.length; FV++)
        if (VV.cells[FV] !== GV.cells[FV]) return !1;
      return VV.boxes.every(((VV, FV) => VV === GV.boxes[FV]))
    }
  },
  65759: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      default: () => Ri
    });
    const kV = [0, 90, 180, 270],
      iV = "plotsBlueprintRequest";
    var lV = FV(76),
      fV = FV(4327),
      KV = FV(21),
      yV = FV(1966),
      IV = FV(2619),
      dV = FV(1565),
      XV = FV(1414),
      MV = FV.n(XV),
      LV = FV(2208),
      jV = FV(42809),
      RV = FV(42367),
      eV = FV(1897),
      gV = FV(2812),
      YV = FV(2612),
      wV = FV(6121),
      oV = FV(2423);

    function OV() {}
    const tV = (0, lV.createContext)({
      hint: null,
      journalRef: OV,
      placementCardRef: OV,
      buildRef: OV
    });
    var qV = FV(27);
    const AV = [
        ["farm_hut", "farm_house", "farm_barn"],
        ["rusticHome_tent", "rusticHome_cabin", "rusticHome_house"],
        ["market_stand", "market_stall", "market_shop"],
        ["castle_wall", "castle_gate", "castle_tower"]
      ],
      TV = {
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
      cV = ["small", "medium", "large"].flatMap((VV => AV.flat().filter((GV => TV[GV].tier === VV))));

    function pV(VV) {
      return TV[VV]
    }
    const aV = new Map(AV.flatMap((VV => VV.slice(1).map(((GV, FV) => [GV, VV[FV]])))));

    function BV(VV) {
      var GV;
      return null !== (GV = aV.get(VV)) && void 0 !== GV ? GV : null
    }
    const mV = {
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

    function DV(VV, GV) {
      const FV = new Set(VV),
        kV = function(VV) {
          const GV = new Set(VV);
          return new Set(cV.filter((VV => {
            const FV = BV(VV);
            return null === FV || GV.has(FV)
          })))
        }(FV);
      return cV.map((VV => {
        const iV = VV === GV;
        if (FV.has(VV)) return {
          id: VV,
          active: iV,
          note: null,
          state: "completed",
          unlockedBy: null
        };
        const lV = mV[VV],
          fV = void 0 === lV || lV.firstBuild && FV.size > 0 ? null : lV.key;
        return kV.has(VV) ? {
          id: VV,
          active: iV,
          note: fV,
          state: "open",
          unlockedBy: null
        } : {
          id: VV,
          active: iV,
          note: fV,
          state: "locked",
          unlockedBy: BV(VV)
        }
      }))
    }
    const CV = "plotsJournalChanged";
    class UV {
      constructor(VV, GV) {
        this.api = VV, this.placement = GV, this.pages = null, this.openRequested = null, this.openedOffered = !1, this.reported = new Set, this.onOpened = () => {
          this.placement.stop(), this.report(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
        }, this.build = VV => {
          this.placement.start(VV), (0, fV.m)()
        }, this.putAway = () => {
          this.api.sendMessageToServer(iV, {
            plotsBlueprintAction: "plotsCancel"
          })
        }
      }
      getPages() {
        return this.pages
      }
      WX(VV) {
        let [, GV, FV] = VV;
        this.pages = DV(GV, FV), qV.i.wX(CV, this.pages, !0)
      }
      openFromServer(VV) {
        let [, GV] = VV;
        this.openRequested = GV, this.PX()
      }
      PX() {
        const VV = this.openRequested;
        null === VV || KV.e.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, LV.n)() || (0, oV.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = VV, (0, fV.C)()))
      }
      report(VV) {
        this.reported.has(VV) || (this.reported.add(VV), this.api.sendMessageToServer(iV, {
          plotsBlueprintAction: "plotsReport",
          plotsReportStep: VV
        }))
      }
    }
    var JV = FV(1444);
    const EV = "KeyJ";

    function uV(VV) {
      let {
        journal: GV
      } = VV;
      const FV = (0, yV.f)(CV, GV.getPages()),
        {
          isTouchScreen: kV
        } = (0, KV.l)(["isTouchScreen"]),
        {
          t: iV
        } = (0, dV.D)(),
        IV = (0, lV.useContext)(tV),
        XV = null !== FV;
      return (0, lV.useEffect)((() => XV ? (0, jV.c)(EV) : void 0), [XV]), (0, wV.c)((VV => XV && VV.code === EV && !VV.repeat && !(0, oV.isTypingInInput)()), (VV => {
        (0, LV.T)(VV, !0, fV.C)
      })), null === FV ? null : (0, JV.jsx)(RV.f, {
        placement: "topRight",
        children: (0, JV.jsx)("div", {
          className: "PlotsJournalButtonContainer",
          children: (0, JV.jsxs)("button", {
            ref: IV.journalRef,
            type: "button",
            className: MV()("PlotsJournalButton SmallTextBold", {
              Touch: kV
            }),
            onClick: fV.C,
            children: [(0, JV.jsx)("span", {
              className: "PlotsJournalButtonIcon",
              children: (0, JV.jsx)(gV.e, {
                itemName: "Book",
                amount: 0
              })
            }), iV("plotsGame:journalButton"), !kV && (0, JV.jsx)(YV.e, {
              className: "PlotsJournalButtonKey",
              keyCode: EV
            }), "openJournal" === IV.hint && (0, JV.jsx)(eV.e, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon HandLeftAnim PlotsJournalButtonHand"
            })]
          })
        })
      })
    }
    var rV = FV(9799);
    const ZV = [0, 90, 180, 270],
      WV = /^(meta\|rot\d)\|([lrud]+)$/,
      vV = "nesw",
      SV = /^meta\|([nesw]*)\|?(Stacked)?$/,
      PV = ["nx", "px", "ny", "py", "nz", "pz"],
      HV = [
        [-1, 0, 0],
        [1, 0, 0],
        [0, -1, 0],
        [0, 1, 0],
        [0, 0, -1],
        [0, 0, 1]
      ],
      nV = /^meta\|conn\|([a-z_]+)$/;

    function xV(VV, GV, FV) {
      const kV = new Set(VV.split("_").map((VV => {
        const [kV, iV, lV] = HV[PV.indexOf(VV)];
        let [fV, KV] = [kV, lV];
        FV && ([fV, KV] = [KV, fV]);
        for (let FV = 0; FV < GV; FV++)[fV, KV] = [-KV, fV];
        return HV.findIndex((VV => VV[0] === fV && VV[1] === iV && VV[2] === KV))
      })));
      return PV.filter(((VV, GV) => kV.has(GV))).join("_")
    }
    const sV = /^(meta\|rot\d(?:\|Up|\|Down)?)\|conn\|([a-z_]+)$/,
      NV = /(?:^| )Glass Pane$/,
      zV = /^Patterned .+ Glass Pane$/,
      bV = /^meta\|([xz])(?:\|([a-z_]+))?$/,
      hV = /^meta\|arms\|([a-z_]+)(?:\|([xz]))?$/,
      QV = {
        x: "ny_py_nz_pz",
        z: "nx_px_ny_py"
      };

    function VG(VV) {
      const GV = VV.split("_").filter((VV => !VV.endsWith("y")));
      return 2 !== GV.length ? void 0 : GV[0][0] === GV[1][0] ? "z" : "x"
    }
    const GG = function(VV) {
      const GV = new WeakMap;
      return (FV, kV) => {
        let iV = GV.get(FV);
        return void 0 === iV && (iV = VV(FV, kV), GV.set(FV, iV)), iV
      }
    }((VV => new FG(VV)));
    class FG {
      constructor(VV) {
        this.blockMetadata = VV, this.blockIdMappings = new Map, this.maxBlockId = void 0;
        const GV = new Set(Object.keys(VV).map((GV => VV[GV].id)));
        GV.add(0), this.maxBlockId = Math.max(...GV)
      }
      static
      for (VV) {
        return GG(VV)
      }
      getBlockIdMapping(VV, GV) {
        const FV = this.getBlockIdMappingKey(VV, GV);
        let kV = this.blockIdMappings.get(FV);
        return void 0 === kV && ZV.includes(VV) && (kV = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, VV, GV), this.blockIdMappings.set(FV, kV)), kV
      }
      turnBlockId(VV, GV, FV) {
        return this.mapBlockId(this.blockMetadata[VV], GV, this.getRotationMapping(GV, FV), FV)
      }
      getBlockIdMappingKey(VV, GV) {
        return `r${VV}|m${Number(GV)}`
      }
      createBlockIdMapping(VV, GV, FV, kV) {
        const iV = new Uint16Array(GV + 1),
          lV = this.getRotationMapping(FV, kV);
        for (const fV in VV) {
          const GV = VV[fV];
          iV[GV.id] = this.mapBlockId(GV, FV, lV, kV)
        }
        return iV
      }
      getRotationMapping(VV, GV) {
        const FV = Math.round(VV / 90),
          kV = new Uint8Array(4);
        for (let iV = 0; iV < 4; iV++) kV[iV] = (4 + iV - FV) % 4;
        if (GV) {
          let VV = kV[0];
          kV[0] = kV[1], kV[1] = VV, VV = kV[2], kV[2] = kV[3], kV[3] = VV
        }
        return kV
      }
      mapBlockId(VV, GV, FV, kV) {
        var iV, lV, fV, KV;
        const {
          blockMetadata: yV
        } = this, IV = Math.round(GV / 90), {
          id: dV,
          meta: XV
        } = VV, {
          rot: MV,
          rootName: LV,
          metaStr: jV
        } = XV;
        let RV;
        const [, eV, gV] = null !== (iV = SV.exec(jV)) && void 0 !== iV ? iV : [], YV = !0 === (null === (lV = yV[LV]) || void 0 === lV ? void 0 : lV.connectedTexture) ? null === (fV = nV.exec(jV)) || void 0 === fV ? void 0 : fV[1] : void 0, wV = !0 === (null === (KV = yV[LV]) || void 0 === KV ? void 0 : KV.connectedTexture) ? sV.exec(jV) : null;
        if (null !== wV) {
          var oV, OV, tV;
          const [, VV, iV] = wV, lV = `${LV}|${VV}`, fV = yV[LV], KV = null !== (oV = yV[lV]) && void 0 !== oV ? oV : fV.rootMetaDesc === lV ? fV : void 0, XV = void 0 === KV ? void 0 : yV[this.mapBlockId(KV, GV, FV, kV)], MV = null === XV || void 0 === XV ? void 0 : XV.name;
          RV = null !== (OV = null === (tV = yV[`${void 0===MV||MV.includes("|meta|")?MV:`${MV}|meta|rot1`}|conn|${xV(iV,IV,kV)}`]) || void 0 === tV ? void 0 : tV.id) && void 0 !== OV ? OV : dV
        } else if (NV.test(LV)) {
          var qV, AV;
          RV = null !== (qV = null === (AV = yV[function(VV, GV, FV, kV) {
            var iV, lV;
            const fV = VV => (Number(kV) + FV) % 2 === 0 ? VV : "x" === VV ? "z" : "x",
              [, KV, yV] = null !== (iV = hV.exec(GV)) && void 0 !== iV ? iV : [];
            if (void 0 !== KV) {
              const GV = xV(KV, FV, kV),
                iV = null !== yV && void 0 !== yV ? yV : VG(KV),
                lV = iV && fV(iV);
              return `${VV}|meta|arms|${GV}${lV===VG(GV)?"":`|${lV}`}`
            }
            const [, IV = "z", dV] = null !== (lV = bV.exec(GV)) && void 0 !== lV ? lV : [], XV = fV(IV);
            if (zV.test(VV)) return "z" === XV ? VV : `${VV}|meta|x`;
            const MV = null !== dV && void 0 !== dV ? dV : QV[IV],
              LV = "none" === MV ? "" : xV(MV, FV, kV);
            return "z" === XV && LV === QV.z ? VV : `${VV}|meta|${XV}|${""===LV?"none":LV}`
          }(LV, jV, IV, kV)]) || void 0 === AV ? void 0 : AV.id) && void 0 !== qV ? qV : dV
        } else if (void 0 !== YV) {
          var TV, cV;
          RV = null !== (TV = null === (cV = yV[`${LV}|meta|conn|${xV(YV,IV,kV)}`]) || void 0 === cV ? void 0 : cV.id) && void 0 !== TV ? TV : dV
        } else if (void 0 !== eV) {
          var pV, aV;
          RV = null !== (pV = null === (aV = yV[`${LV}|meta|${[vV.split("").filter(((VV,GV)=>eV.split("").some((VV=>{const FV=vV.indexOf(VV);return((kV?3-FV:FV)+IV)%4===GV})))).join(""),gV].filter(Boolean).join("|")}`]) || void 0 === aV ? void 0 : aV.id) && void 0 !== pV ? pV : dV
        } else if (null === MV) RV = dV;
        else {
          var BV, mV, DV;
          const VV = FV[MV - 1] + 1;
          let GV = jV.replace(`rot${MV}`, `rot${VV}`);
          kV && XV.stairsCorner && (GV = GV.replace(/(Left|Right)$/, (VV => "Left" === VV ? "Right" : "Left"))), kV && "Chest" === LV && (GV = GV.replace(/\|(left|right)$/, ((VV, GV) => "left" === GV ? "|right" : "|left"))), kV && "door" === (null === (BV = yV[LV]) || void 0 === BV ? void 0 : BV.model) && (GV = GV.endsWith("|right") ? GV.slice(0, -6) : `${GV}|right`);
          const iV = WV.exec(GV);
          if (kV && null !== iV) {
            const VV = "lrud".split("").filter((VV => iV[2].includes("l" === VV ? "r" : "r" === VV ? "l" : VV)));
            GV = `${iV[1]}|${VV.join("")}`
          }
          const lV = `${LV}|${GV}`;
          if (RV = null !== (mV = null === (DV = yV[lV]) || void 0 === DV ? void 0 : DV.id) && void 0 !== mV ? mV : null, null === RV) {
            const VV = yV[LV];
            RV = VV.rootMetaDesc === lV ? VV.id : dV
          }
        }
        return RV
      }
    }

    function kG(VV, GV, FV) {
      let {
        xRotationMappedOrigin: kV,
        shouldSwapXZ: iV
      } = FV;
      const lV = iV ? GV : VV;
      return null === kV ? lV : kV - lV
    }

    function iG(VV, GV, FV) {
      let {
        zRotationMappedOrigin: kV,
        shouldSwapXZ: iV
      } = FV;
      const lV = iV ? VV : GV;
      return null === kV ? lV : kV - lV
    }
    const lG = {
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
      fG = new Map;

    function KG(VV, GV) {
      const FV = `${VV}|${GV}`;
      let kV = fG.get(FV);
      if (void 0 === kV) {
        const {
          size: iV,
          palette: lV,
          layers: fV
        } = lG[VV], KV = 90 === GV || 270 === GV, [yV, IV] = KV ? [iV[2], iV[0]] : [iV[0], iV[2]], dV = function(VV, GV, FV) {
          let kV = null,
            iV = null,
            lV = !1;
          switch (VV) {
            case 0:
              break;
            case 90:
              kV = GV - 1, lV = !0;
              break;
            case 180:
              kV = GV - 1, iV = FV - 1;
              break;
            case 270:
              iV = FV - 1, lV = !0;
              break;
            default:
              throw new Error(`Invalid rotation: ${VV}`)
          }
          return {
            xRotationMappedOrigin: kV,
            zRotationMappedOrigin: iV,
            shouldSwapXZ: lV
          }
        }(GV, yV, IV), XV = FG.for(rV.l), MV = lV.map((VV => (0, rV.j)(XV.turnBlockId((0, rV.n)(VV), GV, !1)))), LV = [];
        fV.forEach(((VV, GV) => {
          VV.split(" ").forEach(((VV, FV) => {
            for (let kV = 0; kV < VV.length; kV++)
              if ("." !== VV[kV]) {
                const iV = [kG(kV, FV, dV), GV, iG(kV, FV, dV)];
                LV.push({
                  offset: iV,
                  block: MV[VV.charCodeAt(kV) - "a".charCodeAt(0)]
                })
              }
          }))
        })), kV = {
          size: [yV, iV[1], IV],
          cells: LV
        }, fG.set(FV, kV)
      }
      return kV
    }
    const yG = "plotsBuildProgressChanged",
      IG = new Map;

    function dG(VV, GV, FV) {
      let kV = 0,
        iV = 0;
      return function(VV) {
        let GV = IG.get(VV);
        if (void 0 === GV) {
          const kV = [];
          for (const {
              offset: GV
            }
            of KG(VV, 0).cells) {
            var FV;
            kV[GV[1]] = (null !== (FV = kV[GV[1]]) && void 0 !== FV ? FV : 0) + 1
          }
          GV = kV, IG.set(VV, GV)
        }
        return GV
      }(VV).forEach(((VV, FV) => {
        kV += VV, FV > GV && (iV += VV)
      })), {
        id: VV,
        filled: kV - iV - FV,
        total: kV
      }
    }
    class XG {
      constructor() {
        this.shown = null, this.topOpen = 0, this.progress = null
      }
      get() {
        return this.progress
      }
      show(VV) {
        this.shown = VV, this.topOpen = 0, null === VV && this.wX(null)
      }
      update(VV, GV, FV) {
        const kV = this.shown;
        null !== kV && (VV >= GV && (this.topOpen = FV), this.wX(dG(kV.id, GV - kV.y, VV >= GV ? FV : this.topOpen + FV)))
      }
      wX(VV) {
        const GV = this.progress;
        (null === VV || void 0 === VV ? void 0 : VV.id) === (null === GV || void 0 === GV ? void 0 : GV.id) && (null === VV || void 0 === VV ? void 0 : VV.filled) === (null === GV || void 0 === GV ? void 0 : GV.filled) && (null === VV || void 0 === VV ? void 0 : VV.total) === (null === GV || void 0 === GV ? void 0 : GV.total) || (this.progress = VV, qV.i.wX(yG, VV, !0))
      }
    }
    const MG = "plotsPlotChanged",
      LG = "plotsGuideChanged",
      jG = "plotsGuideDone";
    class RG {
      constructor() {
        this.plot = ["none"], this.guide = ["none"]
      }
      getPlot() {
        return this.plot
      }
      receivePlot(VV) {
        this.plot = VV, qV.i.wX(MG, VV, !0)
      }
      getGuide() {
        return this.guide
      }
      receiveGuide(VV) {
        this.guide = VV, qV.i.wX(LG, VV, !0)
      }
      receiveGuideDone() {
        qV.i.wX(jG, void 0, !0)
      }
    }
    var eG = FV(1664),
      gG = FV(65695),
      YG = FV(39026),
      wG = FV(1992);

    function oG(VV) {
      let {
        onSkip: GV,
        className: FV
      } = VV;
      const {
        t: kV
      } = (0, dV.D)();
      return (0, JV.jsx)("button", {
        type: "button",
        className: MV()("PlotsGuideSkipButton", FV),
        ...(0, wG.i)(GV, "pointerup"),
        children: kV("tutorial:skip")
      })
    }

    function OG(VV) {
      let {
        target: GV,
        placement: FV,
        spotlight: kV = null,
        children: iV
      } = VV;
      const {
        t: fV
      } = (0, dV.D)(), KV = (0, lV.useRef)(GV);
      return KV.current = GV, (0, eG.v)("popup", KV, null === kV ? null : kV.onSkip, null !== kV, null, "controller:menusSkipTutorial"), (0, JV.jsxs)(YG.h, {
        target: GV,
        placement: FV,
        className: MV()("PlotsGuideBubble", {
          Passive: null === kV
        }),
        spotlight: null !== kV,
        spotlightMargin: 30,
        children: [(0, JV.jsxs)("div", {
          className: "PlotsGuideBubbleHeader",
          children: [(0, JV.jsx)("img", {
            className: "PlotsGuideBubblePortrait",
            src: gG,
            alt: "",
            draggable: !1
          }), (0, JV.jsx)("span", {
            className: "PlotsGuideBubbleSpeaker",
            children: fV("plotsGame:maverickName")
          }), null !== kV && (0, JV.jsx)(oG, {
            onSkip: kV.onSkip
          })]
        }), (0, JV.jsx)("p", {
          className: "PlotsGuideBubbleText",
          children: iV
        })]
      })
    }

    function tG(VV) {
      let {
        className: GV,
        icon: FV,
        title: kV,
        children: iV
      } = VV;
      return (0, JV.jsxs)("div", {
        className: MV()("PlotsCard", GV),
        role: "status",
        "data-passing-over-row": "",
        children: [(0, JV.jsx)("span", {
          className: "PlotsCardIcon",
          children: (0, JV.jsx)(eV.e, {
            name: FV
          })
        }), (0, JV.jsxs)("div", {
          className: "PlotsCardBody",
          children: [(0, JV.jsx)("div", {
            className: "PlotsCardTitle SmallTextBold",
            children: kV
          }), iV]
        })]
      })
    }

    function qG(VV) {
      let {
        progress: GV,
        goal: FV
      } = VV;
      const kV = Math.min(GV, FV);
      return (0, JV.jsxs)("div", {
        className: "PlotsProgress",
        children: [(0, JV.jsx)("div", {
          className: "PlotsProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": FV,
          "aria-valuenow": kV,
          children: (0, JV.jsx)("div", {
            className: "PlotsProgressBarFill",
            style: {
              transform: `scaleX(${kV/FV})`
            }
          })
        }), (0, JV.jsxs)("span", {
          className: "PlotsProgressCount",
          children: [kV, "/", FV]
        })]
      })
    }

    function AG(VV) {
      let {
        progress: GV,
        guide: FV
      } = VV;
      const {
        t: kV
      } = (0, dV.D)(), {
        isTouchScreen: iV
      } = (0, KV.l)(["isTouchScreen"]), lV = GV.filled < 5;
      return (0, JV.jsxs)(JV.Fragment, {
        children: [(lV || GV.total - GV.filled <= 5) && (0, JV.jsx)("div", {
          className: "PlotsGuideHandLayer",
          children: (0, JV.jsx)("div", {
            ref: FV.bindHand,
            className: "PlotsGuideHand",
            children: (0, JV.jsx)(eV.e, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon"
            })
          })
        }), (0, JV.jsx)(RV.f, {
          placement: "bottom",
          children: (0, JV.jsxs)(tG, {
            icon: "hammer",
            title: kV(pV(GV.id).displayName.translationKey),
            children: [lV && (0, JV.jsx)("div", {
              className: "PlotsCardHint SmallTextLight",
              children: iV ? kV("plotsGame:guideBuildTouch") : TG(kV)
            }), (0, JV.jsx)(qG, {
              progress: GV.filled,
              goal: GV.total
            })]
          })
        })]
      })
    }

    function TG(VV) {
      const GV = IV.y["alt-fire"][0];
      return "Mouse3" === GV ? VV("plotsGame:guideBuildRightClick") : VV("plotsGame:guideBuildKeys", {
        key: (0, IV.n)(GV)
      })
    }

    function cG() {
      return (0, JV.jsx)("div", {
        className: "PlotsGuideDragHand",
        children: (0, JV.jsx)(eV.e, {
          name: "hand-back-point-up",
          className: "SmallTextBold TouchTutorialIcon"
        })
      })
    }
    var pG = FV(1422),
      aG = FV(1428),
      BG = FV(1690),
      mG = FV(5400),
      DG = FV(45286),
      CG = FV(9831);
    const UG = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0],
      [0, -1, 0]
    ];
    var JG = FV(9853),
      EG = FV(65208),
      uG = FV(9845);
    const rG = {
      1: [0, -1],
      2: [-1, 0],
      3: [0, 1],
      4: [1, 0]
    };

    function ZG(VV) {
      let [GV, FV] = VV;
      return [-FV, GV]
    }

    function WG(VV, GV) {
      return VV[0] === GV[0] && VV[1] === GV[1]
    }

    function vG(VV, GV) {
      return VV[0] * GV[0] + VV[1] * GV[1] === 0
    }
    const SG = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];
    var PG = FV(9872);

    function HG(VV, GV, FV, kV, iV) {
      return GV < PG.o || GV >= PG.o + PG.s || Math.floor(VV / PG.u) === Math.floor(kV / PG.u) && Math.floor(FV / PG.u) === Math.floor(iV / PG.u)
    }
    const nG = "Splitter",
      xG = "Sorting Gate",
      sG = new Set(PG.J),
      NG = new Set([...PG.J, "Belt Loader", "Fast Loader", xG]),
      zG = new Set(PG.t),
      bG = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0],
        [0, -1, 0]
      ];

    function hG(VV) {
      var GV, FV;
      return null !== (GV = null === (FV = rV.l[VV]) || void 0 === FV ? void 0 : FV.meta.rootName) && void 0 !== GV ? GV : ""
    }

    function QG(VV) {
      return hG(VV) === PG.h && (0, PG.Q)(rV.l[VV].name)
    }
    var VF = FV(9838),
      GF = FV(9858);
    const FF = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function kF(VV) {
      var GV, FV;
      const kV = null === (GV = rV.l[VV]) || void 0 === GV ? void 0 : GV.meta;
      return (null === kV || void 0 === kV ? void 0 : kV.rootName) !== GF.k ? null : {
        rot: null !== (FV = kV.rot) && void 0 !== FV ? FV : 1,
        half: (0, GF.d)(kV.rootName, kV.metaStr)
      }
    }

    function iF(VV, GV, FV, kV) {
      return kF(VV(GV, FV, kV))
    }

    function lF(VV, GV) {
      return null !== GV ? (0, GF.b)(GF.k, VV, GV) : 1 === VV ? GF.k : `${GF.k}|meta|rot${VV}`
    }

    function fF(VV, GV, FV, kV, iV) {
      let {
        rot: lV,
        half: fV
      } = iV;
      const [KV, yV] = (0, GF.h)(lV, fV), IV = iF(VV, GV + KV, FV, kV + yV);
      return null !== IV && IV.rot === lV && IV.half === GF.o[fV]
    }

    function KF(VV, GV, FV, kV, iV) {
      return null === iV.half || !fF(VV, GV, FV, kV, iV)
    }
    var yF = FV(9886),
      IF = FV(65193),
      dF = FV(9895);
    const XF = [0, 1, 4, 5];

    function MF(VV, GV, FV, kV) {
      return 0 !== GV && (FV ? function(VV, GV) {
        return GV === dF.m || void 0 === (0, IF.D)(VV) || (0, IF.i)(VV) === (0, dF.I)(GV)
      }(VV, GV) : !kV || void 0 === (0, IF.D)(VV) || GV === dF.m)
    }

    function LF(VV, GV, FV, kV, iV) {
      const lV = (0, IF.i)(iV),
        fV = (0, IF.m)(iV);
      if ((lV & fV) === fV) return iV;
      let KV = lV;
      return yF.h.forEach(((lV, yV) => {
        let [IV, dV, XV] = lV;
        if (0 === (KV & fV & 1 << yV)) return;
        const MV = VV(GV + IV, FV + dV, kV + XV);
        (0, IF.I)(MV, iV) || function(VV, GV, FV) {
          const kV = (0, IF.u)(VV);
          return 0 === (dF.o & 1 << FV) && void 0 !== kV && (0, IF.u)(GV) === kV && 0 !== ((0, IF.q)(GV) & 1 << (0, yF.p)(FV))
        }(iV, MV, yV) || (KV &= ~(1 << yV))
      })), KV === lV ? iV : (0, IF.G)(iV, KV)
    }
    var jF = FV(65395),
      RF = FV(6231);

    function eF(VV) {
      const GV = rV.l[VV];
      if (void 0 === GV || 0 === VV) return null;
      const {
        rootName: FV,
        rot: kV,
        open: iV,
        metaStr: lV
      } = GV.meta;
      return "door" !== rV.l[FV].model || FV.startsWith("_") || null === kV || null === iV ? null : {
        root: FV,
        rot: kV,
        open: iV,
        hingeRight: (0, RF.j)(lV)
      }
    }

    function gF(VV) {
      let {
        root: GV,
        rot: FV,
        open: kV,
        hingeRight: iV
      } = VV;
      return iV ? (0, rV.n)((0, RF.p)(GV, FV, kV)) : 1 !== FV || kV ? (0, rV.n)(`${GV}|meta|rot${FV}|${kV?"open":"closed"}`) : (0, rV.n)(GV)
    }
    const YF = [new class {
      constructor() {
        this.reshapeOffsets = SG
      }
      handles(VV) {
        var GV;
        return "Stairs" === (null === (GV = rV.l[VV]) || void 0 === GV ? void 0 : GV.model)
      }
      affects(VV) {
        return this.handles(VV)
      }
      shape(VV, GV, FV, kV, iV) {
        const lV = this.stairsOf(iV),
          fV = this.cornerAt(VV, GV, FV, kV, lV),
          KV = lV.half === uG.e.top ? "top" : "bot";
        return (0, rV.n)(`${rV.l[iV].meta.rootName}|meta|rot${lV.rot}|${KV}${null===fV?"":`|${fV}`}`)
      }
      stairsOf(VV) {
        const {
          rot: GV,
          halfblockPlacement: FV
        } = rV.l[VV].meta;
        return {
          rot: GV,
          half: FV
        }
      }
      stairsAt(VV, GV, FV, kV) {
        const iV = VV(GV, FV, kV);
        return this.handles(iV) ? this.stairsOf(iV) : null
      }
      cornerAt(VV, GV, FV, kV, iV) {
        let {
          rot: lV,
          half: fV
        } = iV;
        const KV = rG[lV],
          yV = iV => {
            let [KV, yV] = iV;
            const IV = this.stairsAt(VV, GV + KV, FV, kV + yV);
            return null !== IV && IV.rot === lV && IV.half === fV
          },
          IV = this.stairsAt(VV, GV + KV[0], FV, kV + KV[1]);
        if (null !== IV && IV.half === fV) {
          const VV = rG[IV.rot];
          if (vG(KV, VV) && !yV([-VV[0], -VV[1]])) return WG(VV, ZG(KV)) ? "outerLeft" : "outerRight"
        }
        const dV = this.stairsAt(VV, GV - KV[0], FV, kV - KV[1]);
        if (null !== dV && dV.half === fV) {
          const VV = rG[dV.rot];
          if (vG(KV, VV) && !yV(VV)) return WG(VV, ZG(KV)) ? "innerLeft" : "innerRight"
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = UG, this.rootIds = new Set(CG.h.map((VV => (0, rV.n)(VV))))
      }
      handles(VV) {
        var GV;
        const FV = null === (GV = rV.l[VV]) || void 0 === GV ? void 0 : GV.meta;
        return void 0 !== FV && this.rootIds.has(FV.rootId)
      }
      affects(VV) {
        return this.handles(VV)
      }
      placedBy(VV) {
        return rV.l[VV].meta.rootName === CG.o ? null : CG.o
      }
      shape(VV, GV, FV, kV, iV) {
        const {
          rootId: lV,
          rootName: fV,
          rot: KV
        } = rV.l[iV].meta;
        let yV = 0;
        return CG.x[KV].forEach(((iV, fV) => {
          var IV;
          let [dV, XV, MV] = iV;
          const LV = null === (IV = rV.l[VV(GV + dV, FV + XV, kV + MV)]) || void 0 === IV ? void 0 : IV.meta;
          (null === LV || void 0 === LV ? void 0 : LV.rootId) === lV && LV.rot === KV && (yV |= 1 << fV)
        })), (0, rV.n)((0, CG.e)(fV, KV, yV))
      }
    }, ...JG.e.map((VV => new EG.c(VV))), new class {
      constructor() {
        this.reshapeOffsets = bG
      }
      handles(VV) {
        const GV = hG(VV);
        return sG.has(GV) || GV === PG.h
      }
      affects(VV) {
        const GV = hG(VV);
        return NG.has(GV) || zG.has(GV) || GV === nG || GV === PG.h || void 0 !== PG.e[GV]
      }
      shape(VV, GV, FV, kV, iV, lV) {
        const {
          rootName: fV,
          rot: KV
        } = rV.l[iV].meta;
        return fV === PG.h ? lV ? iV : function(VV, GV, FV, kV, iV) {
          const [lV, fV] = PG.g[iV - 1];
          for (let KV = 1; KV <= PG.H; KV++) {
            const [yV, IV] = [GV - lV * KV, kV - fV * KV], dV = VV(yV, FV, IV);
            if (hG(dV) === PG.h && rV.l[dV].meta.rot === iV && HG(GV, FV, kV, yV, IV)) return (0, rV.n)((0, PG.Y)(iV, !QG(dV)))
          }
          return (0, rV.n)((0, PG.Y)(iV, !1))
        }(VV, GV, FV, kV, KV) : (0, rV.n)((0, PG.L)(fV, KV, function(VV, GV, FV, kV, iV) {
          const [lV, fV] = PG.g[iV - 1], KV = (iV, lV) => function(VV, GV, FV) {
            var kV;
            const iV = null === (kV = rV.l[VV]) || void 0 === kV ? void 0 : kV.meta;
            if (!iV) return !1;
            const lV = iV.rootName,
              fV = NG.has(lV) || QG(VV);
            if (!fV && !zG.has(lV) && lV !== nG) return !1;
            const [KV, yV] = PG.g[iV.rot - 1];
            if (fV && KV === -GV && yV === -FV) return !0;
            if (zG.has(lV)) return KV === GV && yV === FV;
            const IV = rV.l[VV].name;
            return (lV === nG ? (0, PG.V)(IV, KV, yV) : lV === xG ? [(0, PG.M)(IV, KV, yV)] : []).some((VV => {
              let [kV, iV] = VV;
              return kV === -GV && iV === -FV
            }))
          }(VV(GV + iV, FV, kV + lV), iV, lV), yV = VV(GV - lV, FV, kV - fV), IV = hG(yV) === nG && rV.l[yV].meta.rot === iV, dV = 1 === PG.e[hG(VV(GV, FV - 1, kV))] || -1 === PG.e[hG(VV(GV, FV + 1, kV))];
          if (dV || IV || KV(-lV, -fV)) return null;
          const XV = KV(-fV, lV),
            MV = KV(fV, -lV);
          if (XV === MV) return null;
          return XV ? "turnLeft" : "turnRight"
        }(VV, GV, FV, kV, KV)))
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = FF, this.rootId = (0, rV.n)(GF.k)
      }
      handles(VV) {
        var GV;
        return (null === (GV = rV.l[VV]) || void 0 === GV ? void 0 : GV.meta.rootId) === this.rootId
      }
      affects(VV) {
        return this.handles(VV)
      }
      shape(VV, GV, FV, kV, iV, lV, fV) {
        const KV = kF(iV);
        return lV ? (0, rV.n)(lF(KV.rot, this.reshapedHalf(VV, GV, FV, kV, KV))) : (0, rV.n)(lF(KV.rot, fV ? null : this.placedHalf(VV, GV, FV, kV, KV.rot)))
      }
      placedHalf(VV, GV, FV, kV, iV) {
        const [lV, fV] = VF.b[iV];
        for (const [KV, yV] of [
            ["right", 1],
            ["left", -1]
          ]) {
          const IV = GV + yV * lV,
            dV = kV + yV * fV,
            XV = iF(VV, IV, FV, dV);
          if (null !== XV && XV.rot === iV && KF(VV, IV, FV, dV, XV)) return KV
        }
        return null
      }
      reshapedHalf(VV, GV, FV, kV, iV) {
        if (null !== iV.half && fF(VV, GV, FV, kV, iV)) return iV.half;
        for (const lV of ["right", "left"]) {
          const [fV, KV] = (0, GF.h)(iV.rot, lV), yV = iF(VV, GV + fV, FV, kV + KV);
          if (null !== yV && yV.rot === iV.rot && yV.half === GF.o[lV]) return lV
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = yF.h
      }
      handles(VV) {
        return void 0 !== (0, IF.D)(VV) || 0 !== (0, IF.p)(VV)
      }
      affects(VV) {
        return this.handles(VV)
      }
      shape(VV, GV, FV, kV, iV, lV, fV, KV) {
        if (MF(iV, (0, IF.p)(iV), lV, fV)) return lV && void 0 !== KV && ! function(VV, GV, FV, kV) {
          return VV.some((VV => {
            let [iV, lV, fV] = VV;
            return lV === FV && Math.abs(iV - GV) + Math.abs(fV - kV) <= 1
          }))
        }(KV, GV, FV, kV) ? iV : this.standingPane(VV, GV, FV, kV, iV, lV);
        if (lV) return LF(VV, GV, FV, kV, iV);
        const yV = (0, IF.e)(iV);
        return (0, IF.G)(iV, fV ? yV : yV | (0, IF.m)(iV))
      }
      standingPane(VV, GV, FV, kV, iV, lV) {
        const fV = (0, IF.u)(iV);
        if (void 0 === fV) return iV;
        const KV = void 0 === (0, IF.D)(iV),
          yV = (0, IF.p)(iV),
          IV = 0 === yV ? 0 : yV === dF.m ? (0, IF.q)(iV) : (0, dF.B)(yV, 0),
          dV = function(VV, GV, FV, kV, iV, lV) {
            let fV = 0;
            for (const KV of XF) {
              const [yV, IV, dV] = yF.h[KV], XV = VV(GV + yV, FV + IV, kV + dV), MV = (0, IF.p)(XV);
              if (0 === MV || (0, IF.u)(XV) !== iV) continue;
              const LV = 1 << (1 ^ KV),
                jV = MV === dF.m ? (0, IF.q)(XV) : (0, dF.B)(MV, 0),
                RV = MV === dF.m || void 0 === (0, IF.D)(XV) || 0 !== ((0, IF.i)(XV) & LV),
                eV = MV !== dF.m || 0 !== (lV & 1 << KV);
              jV & LV && RV && eV && (fV |= 1 << KV)
            }
            return fV
          }(VV, GV, FV, kV, fV, IV),
          {
            kind: XV,
            arms: MV,
            sheet: LV
          } = (0, dF.O)((0, IF.y)(iV), dV, function(VV) {
            return (0, IF.p)(VV) === dF.m ? (0, IF.q)(VV) : 0
          }(iV), function(VV, GV, FV, kV, iV) {
            let lV = 0;
            for (const fV of XF) {
              if (0 === (iV & 1 << fV)) continue;
              const [KV, yV, IV] = yF.h[fV], dV = VV(GV + KV, FV + yV, kV + IV), XV = (0, IF.p)(dV);
              0 !== XV && (0 === ((XV === dF.m ? (0, IF.q)(dV) : (0, dF.B)(XV, 0)) & 1 << (1 ^ fV)) && (lV |= 1 << fV))
            }
            return lV
          }(VV, GV, FV, kV, IV)),
          jV = KV ? 0 : lV ? (0, IF.i)(iV) & dF.o : dF.o;
        return XV === dF.m ? (0, IF.B)(fV, XV, MV | jV, LV) : (0, IF.B)(fV, XV, KV ? 0 : MV | jV)
      }
    }, new jF.c, new class {
      constructor() {
        this.reshapeOffsets = []
      }
      handles(VV) {
        return null !== eF(VV)
      }
      affects() {
        return !1
      }
      shape(VV, GV, FV, kV, iV, lV, fV) {
        const KV = eF(iV);
        if (lV || null === KV) return iV;
        const [yV, IV] = VF.b[KV.rot], dV = eF(VV(GV + yV, FV, kV + IV)), XV = !fV && null !== dV && dV.root === KV.root && dV.rot === KV.rot && !dV.hingeRight;
        return gF({
          ...KV,
          hingeRight: XV
        })
      }
    }];

    function wF(VV) {
      for (const kV of YF) {
        var GV, FV;
        if (kV.handles(VV)) return null !== (GV = null === (FV = kV.placedBy) || void 0 === FV ? void 0 : FV.call(kV, VV)) && void 0 !== GV ? GV : null
      }
      return null
    }
    const oF = ["Chest", "Loot Chest", "Moonstone Chest"],
      OF = [{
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

    function tF(VV) {
      return OF.find((GV => GV.exactMatch ? VV === GV.name : VV.includes(GV.name)))
    }
    var qF = FV(42632),
      AF = FV(169),
      TF = FV(53997);
    const cF = new Map([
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
      pF = [...qF.b.blockRemoveActionRoots, ...oF, ...CG.h, "Board", "Code Block", "Custom Lobby Block"],
      aF = /^(open|closed|(inner|outer)(Left|Right)|Stacked|books\d+|Roots|\w*GrassRoots|Growing|FreshlyGrown|empty|full|Lit)$/;
    let BF = null;

    function mF() {
      return BF ??= function() {
        const VV = DF(),
          GV = Math.max(...VV.map((VV => rV.l[VV].id))) + 1,
          FV = new Int32Array(GV),
          kV = new Int32Array(GV),
          iV = new Uint8Array(GV).fill(1),
          lV = new Uint8Array(GV),
          fV = new Uint8Array(GV),
          KV = new Array(GV).fill("Air"),
          yV = new Map,
          IV = VV => {
            let GV = yV.get(VV);
            return void 0 === GV && (GV = yV.size + 1, yV.set(VV, GV)), GV
          },
          dV = new Set(pF);
        for (const MV of VV) {
          var XV;
          const {
            id: VV,
            meta: GV,
            altActionable: yV,
            canBePlacedOver: LV
          } = rV.l[MV];
          FV[VV] = IV(CF(MV));
          const jV = GV.stairsCorner;
          if (null === jV) kV[VV] = FV[VV];
          else {
            const FV = jV.endsWith("Right");
            kV[VV] = IV(`${GV.rootName}|rot${FV?GV.rot%4+1:GV.rot}|${GV.halfblockPlacement}|${jV.replace("Right","Left")}`)
          }
          iV[VV] = LV ? 1 : 0, lV[VV] = yV || null !== GV.open || MV in TF.e || dV.has(GV.rootName) || void 0 !== tF(GV.rootName) ? 1 : 0;
          const {
            rootName: RV
          } = GV;
          fV[VV] = null !== GV.open || oF.includes(RV) || RV.includes("Bookshelf") || RV.includes("Mailbox") ? 1 : 0, KV[VV] = null !== (XV = wF(VV)) && void 0 !== XV ? XV : RV
        }
        return {
          kinds: FV,
          shapes: kV,
          empty: iV,
          inUse: lV,
          ownAltActionMessage: fV,
          placingItems: KV
        }
      }(), BF
    }

    function DF() {
      return Object.keys(rV.l).filter((VV => rV.l[VV].name === VV))
    }

    function CF(VV) {
      var GV;
      const FV = rV.l[VV],
        {
          rootName: kV,
          rot: iV
        } = FV.meta,
        lV = (0, IF.D)(FV.id);
      if (0 !== (0, IF.e)(FV.id)) {
        if (void 0 !== lV && lV !== FV.id) return CF(rV.l[lV].name)
      } else if (void 0 !== lV || 0 !== (0, IF.p)(FV.id)) return kV;
      const [, ...fV] = (null !== (GV = FV.rootMetaDesc) && void 0 !== GV ? GV : VV).split("|"), KV = fV.filter((VV => !("meta" === VV || aF.test(VV) || (0, JG.y)(FV) && /^[nesw]+$/.test(VV) || CG.h.includes(kV) && /^[lrud]+$/.test(VV) || AF.r.includes(kV) && /^(left|right)$/.test(VV))));
      return [kV, ...KV].map((VV => "fenceGate" === FV.model && VV === `rot${iV}` ? "rot" + ((iV - 1) % 2 + 1) : VV)).join("|")
    }

    function UF(VV, GV) {
      const {
        kinds: FV,
        shapes: kV
      } = mF();
      return FV[VV] === FV[GV] || kV[VV] === kV[GV]
    }

    function JF(VV) {
      return 1 === mF().empty[VV]
    }

    function EF(VV) {
      return mF().placingItems[VV]
    }

    function uF(VV) {
      return cF.get(rV.l[VV].meta.rootName)
    }
    var rF = FV(65751),
      ZF = FV(948);
    class WF {
      constructor(VV) {
        this.api = VV, this.chunks = [], this.versions = [], this.lastCheckMs = -1 / 0
      }
      watch(VV) {
        const GV = ZF.h.UX;
        this.chunks = [];
        for (let FV = 0; FV < VV.length; FV += 3) {
          const kV = Math.floor(VV[FV] / GV),
            iV = Math.floor(VV[FV + 1] / GV),
            lV = Math.floor(VV[FV + 2] / GV);
          this.watches(kV, iV, lV) || this.chunks.push(kV, iV, lV)
        }
        this.versions = [], this.lastCheckMs = -1 / 0, this.changed()
      }
      changed() {
        const VV = performance.now();
        if (VV - this.lastCheckMs < 100) return !1;
        this.lastCheckMs = VV;
        let GV = !1;
        for (let FV = 0; FV < this.chunks.length; FV += 3) {
          const VV = this.api.getChunkVersion(this.chunks[FV], this.chunks[FV + 1], this.chunks[FV + 2]);
          this.versions[FV / 3] !== VV && (this.versions[FV / 3] = VV, GV = !0)
        }
        return GV
      }
      watches(VV, GV, FV) {
        for (let kV = 0; kV < this.chunks.length; kV += 3)
          if (this.chunks[kV] === VV && this.chunks[kV + 1] === GV && this.chunks[kV + 2] === FV) return !0;
        return !1
      }
    }
    var vF = FV(65748);

    function SF(VV, GV, FV, kV, iV) {
      if (!VV.isBlockInLoadedChunk(GV, kV - 6, FV) || !VV.isBlockInLoadedChunk(GV, kV + 6 + iV, FV) || !VV.canModifyBlockAt(GV, kV, FV)) return NaN;
      let lV = kV - 1;
      if (0 !== VV.getBlockId(GV, lV, FV)) {
        for (; lV < kV + 6 && 0 !== VV.getBlockId(GV, lV + 1, FV);) lV++;
        return lV
      }
      for (; lV > kV - 6;)
        if (lV--, 0 !== VV.getBlockId(GV, lV, FV)) return lV;
      return NaN
    }

    function PF(VV, GV, FV, kV, iV) {
      let lV = 0;
      for (let fV = kV + 1; fV <= kV + iV; fV++) 0 !== VV.getBlockId(GV, fV, FV) && lV++;
      return lV
    }

    function HF(VV) {
      const GV = new Map;
      for (const fV of VV) {
        var FV;
        if (Number.isNaN(fV)) return null;
        GV.set(fV, (null !== (FV = GV.get(fV)) && void 0 !== FV ? FV : 0) + 1)
      }
      let kV = NaN,
        iV = 0;
      for (const [fV, KV] of GV)(KV > iV || KV === iV && fV < kV) && (kV = fV, iV = KV);
      let lV = 0;
      for (const fV of VV) lV += Math.abs(fV - kV);
      return lV
    }

    function nF(VV, GV, FV, kV) {
      const {
        eye: iV,
        forward: lV,
        tanHalfFovX: fV,
        tanHalfFovY: KV
      } = VV, [yV, IV] = function(VV) {
        let [GV, FV, kV] = VV;
        const iV = Math.hypot(GV, kV),
          [lV, fV] = [kV / iV, -GV / iV];
        return [
          [lV, 0, fV],
          [FV * fV, kV * lV - GV * fV, -FV * lV]
        ]
      }(lV), [dV, XV] = [GV * fV, FV * KV], MV = lV[0] + dV * yV[0] + XV * IV[0], LV = lV[1] + XV * IV[1], jV = lV[2] + dV * yV[2] + XV * IV[2], RV = (kV - iV[1]) / LV;
      return RV > 0 && RV < 1 / 0 ? [iV[0] + RV * MV, iV[2] + RV * jV] : null
    }
    const xF = "plotsBlueprintPlacementChanged",
      sF = {
        size: .9,
        alpha: .2,
        crossed: !1
      };
    class NF {
      constructor(VV, GV) {
        this.api = VV, this.localPlayerId = GV, this.placing = null, this.view = null, this.camera = {
          eye: [0, 0, 0],
          forward: [0, 0, 1],
          tanHalfFovX: 1,
          tanHalfFovY: 1
        }, this.chunkWatch = void 0, this.meshes = void 0, this.start = VV => {
          var GV, FV, kV, lV;
          const fV = null !== (GV = null === (FV = this.placing) || void 0 === FV ? void 0 : FV.rotation) && void 0 !== GV ? GV : 0,
            {
              size: KV
            } = KG(VV, fV),
            yV = this.api.Yq(this.localPlayerId),
            [IV, dV] = null !== (kV = null !== (lV = function(VV, GV, FV, kV) {
              const [iV, lV, fV] = GV, [KV, yV, IV] = [Math.floor(FV[0]), Math.floor(FV[1]), Math.floor(FV[2])], dV = 6 + Math.max(iV, fV) / 2, [XV, MV] = [Math.ceil(dV + iV / 2), Math.ceil(dV + fV / 2)], [LV, jV] = [KV - XV, IV - MV], [RV, eV] = [2 * XV + 1, 2 * MV + 1], gV = new Float64Array(RV * eV), YV = new Uint16Array(RV * eV);
              for (let qV = 0; qV < RV; qV++)
                for (let GV = 0; GV < eV; GV++) {
                  const FV = SF(VV, LV + qV, jV + GV, yV, lV);
                  gV[qV * eV + GV] = FV, Number.isNaN(FV) || (YV[qV * eV + GV] = PF(VV, LV + qV, jV + GV, FV, lV))
                }
              const wV = Math.hypot(kV[0], kV[2]),
                oV = [];
              let OV = null,
                tV = 1 / 0;
              for (let qV = 0; qV + iV <= RV; qV++)
                for (let VV = 0; VV + fV <= eV; VV++) {
                  const [GV, lV] = [LV + qV, jV + VV], [yV, XV] = [GV + iV / 2 - FV[0], lV + fV / 2 - FV[2]], MV = Math.hypot(yV, XV);
                  if (MV > dV || KV >= GV - 2 && KV < GV + iV + 2 && IV >= lV - 2 && IV < lV + fV + 2) continue;
                  oV.length = 0;
                  let RV = 0;
                  for (let FV = 0; FV < iV; FV++)
                    for (let GV = 0; GV < fV; GV++) oV.push(gV[(qV + FV) * eV + VV + GV]), RV += YV[(qV + FV) * eV + VV + GV];
                  const AV = HF(oV);
                  if (null === AV) continue;
                  const TV = MV + 3 * (AV + RV) + (1 - (0 === wV ? 1 : (yV * kV[0] + XV * kV[2]) / (MV * wV))) / 2 * 6;
                  TV < tV && (tV = TV, OV = [GV, lV])
                }
              return OV
            }(this.api, KV, yV, this.camera.forward)) && void 0 !== lV ? lV : this.cornerOnTarget(KV)) && void 0 !== kV ? kV : [Math.floor(yV[0]) + 2, Math.floor(yV[2])];
          this.placing = {
            id: VV,
            rotation: fV,
            corner: [IV, this.playerLevel(), dV],
            sent: null,
            refusals: 0,
            hover: null,
            drag: null,
            moved: !1,
            stillSinceMs: performance.now()
          }, this.update(), this.api.sendMessageToServer(iV, {
            plotsBlueprintAction: "plotsPreview"
          })
        }, this.rotate = () => {
          const {
            id: VV,
            rotation: GV,
            corner: FV
          } = this.placing, iV = kV[(kV.indexOf(GV) + 1) % kV.length], [lV, , fV] = KG(VV, GV).size, [KV, , yV] = KG(VV, iV).size;
          this.moveTo(FV[0] + Math.floor(lV / 2) - Math.floor(KV / 2), FV[2] + Math.floor(fV / 2) - Math.floor(yV / 2), iV)
        }, this.hoverAt = (VV, GV) => {
          this.placing.hover = [VV, GV], this.moveCentreTo(this.camera, VV, GV)
        }, this.endHover = () => {
          this.placing.hover = null
        }, this.beginDrag = (VV, GV) => {
          const FV = this.placing,
            {
              eye: kV,
              forward: iV,
              tanHalfFovX: lV,
              tanHalfFovY: fV
            } = this.camera,
            KV = {
              eye: [kV[0], kV[1], kV[2]],
              forward: [iV[0], iV[1], iV[2]],
              tanHalfFovX: lV,
              tanHalfFovY: fV
            },
            yV = FV.corner[1],
            IV = nF(KV, VV, GV, yV);
          FV.hover = null, FV.drag = IV && {
            view: KV,
            ground: IV,
            corner: [FV.corner[0], FV.corner[2]],
            level: yV
          }
        }, this.dragTo = (VV, GV) => {
          const FV = this.placing.drag,
            kV = FV && nF(FV.view, VV, GV, FV.level);
          null !== FV && null !== kV && this.moveTo(FV.corner[0] + Math.round(kV[0] - FV.ground[0]), FV.corner[1] + Math.round(kV[1] - FV.ground[1]))
        }, this.endDrag = () => {
          this.placing.drag = null
        }, this.tap = () => {
          const VV = this.view;
          VV.waiting || (VV.blocked ? this.wX({
            ...VV,
            refusals: ++this.placing.refusals
          }) : this.build())
        }, this.build = () => {
          const VV = this.placing,
            {
              id: GV,
              rotation: FV,
              corner: kV
            } = VV;
          this.api.sendMessageToServer(iV, {
            plotsBlueprintAction: "plotsPlace",
            plotsBlueprintId: GV,
            plotsCornerX: kV[0],
            plotsCornerY: kV[1],
            plotsCornerZ: kV[2],
            plotsRotation: FV
          }), VV.sent = {
            atMs: performance.now(),
            corner: [...kV],
            rotation: FV,
            timedOut: !1
          }, this.update()
        }, this.stop = () => {
          null !== this.placing && (this.close(), this.api.sendMessageToServer(iV, {
            plotsBlueprintAction: "plotsPreviewOff"
          }))
        }, this.chunkWatch = new WF(VV), this.meshes = new vF.o(VV)
      }
      getView() {
        return this.view
      }
      PX() {
        const VV = this.placing;
        null !== VV && (null !== VV.sent && !VV.sent.timedOut && performance.now() - VV.sent.atMs > DG.b ? (VV.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(VV) || this.chunkWatch.changed() || this.view.settled !== zF(VV, this.view.blocked)) && this.update())
      }
      afterRender(VV) {
        ! function(VV, GV) {
          for (let FV = 0; FV < 3; FV++) GV.eye[FV] = VV.cameraPosition[FV], GV.forward[FV] = VV.cameraDirection[FV];
          GV.tanHalfFovX = VV.tanHalfFovX, GV.tanHalfFovY = VV.tanHalfFovY
        }(VV, this.camera);
        const GV = this.placing;
        null !== GV && null !== GV.hover && this.moveCentreTo(this.camera, GV.hover[0], GV.hover[1])
      }
      WX(VV) {
        const GV = this.placing;
        if (null === GV || null === GV.sent || "active" !== VV[0]) return;
        const {
          sent: FV
        } = GV, [, kV, iV, lV, fV, KV, yV] = VV;
        iV && kV === GV.id && yV === FV.rotation && lV === FV.corner[0] && fV === FV.corner[1] && KV === FV.corner[2] && this.close()
      }
      endFromServer() {
        null !== this.placing && this.close()
      }
      dispose() {
        this.meshes.dispose()
      }
      cornerOnTarget(VV) {
        let [GV, , FV] = VV;
        const kV = this.api.getTargetedBlock();
        if (null === kV) return null;
        const [iV, , lV] = kV.position;
        return [iV - Math.floor(GV / 2), lV - Math.floor(FV / 2)]
      }
      playerLevel() {
        var VV;
        const [GV, FV, kV] = this.api.Yq(this.localPlayerId);
        if (null !== (VV = this.api.getLocalPlayerMovement()) && void 0 !== VV && VV.onGround) return Math.ceil(FV - .01);
        const [iV, lV, fV] = [Math.floor(GV), Math.floor(FV), Math.floor(kV)];
        for (let KV = lV; KV >= lV - 2; KV--)
          if (this.api.isSolidToPlayerBlockId(this.api.getBlockId(iV, KV, fV))) return KV + 1;
        return lV
      }
      followPlayerLevel(VV) {
        if (bF(VV)) return !1;
        const GV = this.playerLevel();
        return GV !== VV.corner[1] && (VV.corner[1] = GV, !0)
      }
      moveCentreTo(VV, GV, FV) {
        const kV = this.placing,
          iV = nF(VV, GV, FV, kV.corner[1]);
        if (null !== iV) {
          const [VV, , GV] = KG(kV.id, kV.rotation).size;
          this.moveTo(Math.round(iV[0] - VV / 2), Math.round(iV[1] - GV / 2))
        }
      }
      moveTo(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const kV = this.placing;
        if (bF(kV)) return;
        const [iV, lV, fV] = kV.corner;
        if (this.centreOnPlot(iV, fV) && !this.centreOnPlot(VV, GV, FV))
          if (this.centreOnPlot(VV, fV, FV)) GV = fV;
          else {
            if (!this.centreOnPlot(iV, GV, FV)) return;
            VV = iV
          } VV === iV && GV === fV && FV === kV.rotation || (kV.rotation = FV, kV.corner = [VV, lV, GV], kV.moved = !0, kV.stillSinceMs = performance.now(), this.update())
      }
      centreOnPlot(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const {
          id: kV,
          corner: iV
        } = this.placing, [lV, , fV] = KG(kV, FV).size;
        return this.api.canModifyBlockAt(VV + Math.floor(lV / 2), iV[1], GV + Math.floor(fV / 2))
      }
      close() {
        this.placing = null, this.meshes.dispose(), this.wX(null)
      }
      update() {
        const {
          id: VV,
          rotation: GV,
          corner: FV,
          refusals: kV
        } = this.placing, iV = new vF.n, lV = [];
        let fV = !1,
          KV = 0;
        for (const {
            offset: XV,
            block: MV
          }
          of KG(VV, GV).cells) {
          const [VV, GV, kV] = [FV[0] + XV[0], FV[1] + XV[1], FV[2] + XV[2]];
          lV.push(VV, GV, kV);
          const yV = !this.api.canModifyBlockAt(VV, GV, kV),
            IV = this.api.getBlockId(VV, GV, kV),
            dV = !JF(IV) && !UF(this.api.blockNameToBlockId(MV), IV);
          fV ||= yV, KV += dV ? 1 : 0, yV || dV ? iV.add(VV, GV, kV, vF.i, vF.e) : iV.add(VV, GV, kV, uF(MV), sF, (0, rF.i)(MV))
        }
        this.chunkWatch.watch(lV), this.meshes.show(iV.toArray());
        const yV = this.view,
          IV = bF(this.placing),
          dV = zF(this.placing, fV);
        (null === yV || void 0 === yV ? void 0 : yV.id) === VV && yV.blocked === fV && yV.toClear === KV && yV.waiting === IV && yV.refusals === kV && yV.settled === dV || this.wX({
          id: VV,
          blocked: fV,
          toClear: KV,
          waiting: IV,
          refusals: kV,
          settled: dV
        })
      }
      wX(VV) {
        this.view = VV, qV.i.wX(xF, VV, !0)
      }
    }

    function zF(VV, GV) {
      let {
        moved: FV,
        stillSinceMs: kV
      } = VV;
      return !GV && performance.now() - kV >= (FV ? 1500 : 6e3)
    }

    function bF(VV) {
      let {
        sent: GV
      } = VV;
      return null !== GV && !GV.timedOut
    }
    var hF = FV(7008);
    class QF {
      constructor(VV) {
        this.placement = VV, this.press = null
      }
      down(VV) {
        if (null !== this.press) return !1;
        const {
          id: GV,
          mouse: FV,
          x: kV,
          y: iV,
          atMs: lV
        } = VV;
        return this.press = {
          id: GV,
          mouse: FV,
          x: kV,
          y: iV,
          atMs: lV,
          moved: !1
        }, FV || this.placement.beginDrag(VV.ndcX, VV.ndcY), !0
      }
      move(VV) {
        const GV = this.press;
        null !== GV && GV.id === VV.id && (GV.moved ||= Math.hypot(VV.x - GV.x, VV.y - GV.y) > 8), VV.mouse ? this.placement.hoverAt(VV.ndcX, VV.ndcY) : (null === GV || void 0 === GV ? void 0 : GV.id) === VV.id && this.placement.dragTo(VV.ndcX, VV.ndcY)
      }
      up(VV) {
        const GV = this.press;
        (null === GV || void 0 === GV ? void 0 : GV.id) === VV.id && (this.move(VV), this.end(), !GV.moved && (GV.mouse || VV.atMs - GV.atMs <= 250) && this.placement.tap())
      }
      cancel(VV) {
        var GV;
        (null === (GV = this.press) || void 0 === GV ? void 0 : GV.id) === VV && this.end()
      }
      leave(VV) {
        let {
          id: GV,
          mouse: FV
        } = VV;
        FV && this.placement.endHover(), this.cancel(GV)
      }
      end() {
        this.press.mouse || this.placement.endDrag(), this.press = null
      }
    }
    const Vk = "PlotsPlacementLayer";

    function Gk(VV) {
      let {
        placement: GV
      } = VV;
      return null === (0, yV.f)(xF, GV.getView()) ? null : (0, JV.jsx)(Fk, {
        placement: GV
      })
    }

    function Fk(VV) {
      let {
        placement: GV
      } = VV;
      (0, hF.e)(!0, !0, Vk);
      const FV = (0, lV.useMemo)((() => new QF(GV)), [GV]);
      return (0, JV.jsx)("div", {
        className: "PlotsPlacementLayer",
        onPointerDown: VV => {
          "mouse" === VV.pointerType && 0 !== VV.button || !FV.down(kk(VV)) || VV.currentTarget.setPointerCapture(VV.pointerId)
        },
        onPointerMove: VV => {
          FV.move(kk(VV))
        },
        onPointerUp: VV => {
          FV.up(kk(VV))
        },
        onPointerCancel: VV => {
          FV.cancel(VV.pointerId)
        },
        onLostPointerCapture: VV => {
          FV.cancel(VV.pointerId)
        },
        onPointerLeave: VV => {
          FV.leave(kk(VV))
        },
        "aria-hidden": !0
      })
    }

    function kk(VV) {
      const {
        left: GV,
        top: FV,
        width: kV,
        height: iV
      } = VV.currentTarget.getBoundingClientRect();
      return {
        id: VV.pointerId,
        mouse: "mouse" === VV.pointerType,
        x: VV.clientX,
        y: VV.clientY,
        ndcX: (VV.clientX - GV) / kV * 2 - 1,
        ndcY: 1 - (VV.clientY - FV) / iV * 2,
        atMs: VV.timeStamp
      }
    }

    function ik() {
      return (0, BG.q)().some((VV => VV !== BG.e && VV !== Vk))
    }
    const lk = 2500;

    function fk(VV) {
      let {
        hud: GV,
        guide: FV,
        tracker: kV,
        placement: iV,
        children: fV
      } = VV;
      const {
        t: XV
      } = (0, dV.D)(), {
        isTouchScreen: MV
      } = (0, KV.l)(["isTouchScreen"]), LV = (0, yV.f)(LG, GV.getGuide()), jV = (0, yV.f)(MG, GV.getPlot()), RV = (0, yV.f)(yG, kV.get()), eV = function(VV) {
        const {
          loadingOverlayVisible: GV
        } = (0, KV.l)(["loadingOverlayVisible"]), FV = (0, pG.k)(), kV = (0, mG.d)(), [iV, fV] = (0, lV.useState)(ik);
        (0, lV.useEffect)((() => {
          const VV = () => {
            fV(ik())
          };
          VV();
          const GV = (0, BG.o)(VV),
            FV = (0, BG.k)(VV);
          return () => {
            GV(), FV()
          }
        }), []);
        const IV = (0, yV.f)(xF, VV.getView()),
          dV = "clientGame" === (0, aG.x)(FV);
        return {
          hudHidden: kV || GV,
          journalOpen: dV,
          covered: iV || FV.length > 0 && !dV,
          placing: null === IV ? null : IV.settled ? "placeBuild" : "placeSpot"
        }
      }(iV), gV = function(VV, GV, FV) {
        return "none" === VV[0] || FV.hudHidden || FV.journalOpen || FV.covered ? null : null !== FV.placing ? FV.placing : null !== GV ? "build" : "choose" === VV[1] ? "openJournal" : null
      }(LV, null === RV ? null : RV.id, eV), YV = function() {
        const [VV, GV] = (0, lV.useState)(null), [FV, kV] = (0, lV.useState)(!1);
        return (0, yV.d)(jG, (() => {
          GV(performance.now())
        })), (0, lV.useEffect)((() => {
          if (null === VV) return;
          const GV = window.setTimeout((() => {
              kV(!0)
            }), lk),
            FV = window.setTimeout((() => {
              kV(!1)
            }), 7500);
          return () => {
            window.clearTimeout(GV), window.clearTimeout(FV)
          }
        }), [VV]), FV
      }() && !eV.hudHidden && !eV.covered && !eV.journalOpen && null === eV.placing, [wV, oV] = (0, lV.useState)(!1);
      (0, lV.useEffect)((() => {
        eV.journalOpen && oV(!0)
      }), [eV.journalOpen]);
      const [OV, qV] = (0, lV.useState)(null), [AV, TV] = (0, lV.useState)(null), [cV, pV] = (0, lV.useState)(null), aV = (0, lV.useMemo)((() => ({
        hint: gV,
        journalRef: qV,
        placementCardRef: TV,
        buildRef: pV
      })), [gV]), BV = "plot" === jV[0] && "own" === jV[5], mV = MV && !wV && BV ? {
        onSkip: FV.skip
      } : null;
      return (0, JV.jsxs)(tV.Provider, {
        value: aV,
        children: [fV, "openJournal" === gV && null !== OV && (0, JV.jsx)(OG, {
          target: OV,
          placement: "left",
          spotlight: mV,
          children: MV ? XV("plotsGame:guideOpenJournal") : XV("plotsGame:guideOpenJournalKeys", {
            key: (0, IV.n)(EV)
          })
        }), "placeSpot" === gV && null !== AV && (0, JV.jsxs)(JV.Fragment, {
          children: [MV && (0, JV.jsx)(cG, {}), (0, JV.jsx)(OG, {
            target: AV,
            placement: "top",
            children: XV(MV ? "plotsGame:guidePlaceSpotTouch" : "plotsGame:guidePlaceSpotMouse")
          })]
        }), "placeBuild" === gV && null !== cV && null !== AV && (0, JV.jsx)(OG, {
          target: MV ? cV : AV,
          placement: "top",
          children: XV(MV ? "plotsGame:guidePlaceBuildTouch" : "plotsGame:guidePlaceBuildMouse")
        }), "build" === gV && null !== RV && (0, JV.jsx)(AG, {
          progress: RV,
          guide: FV
        }), YV && null !== OV && (0, JV.jsx)(OG, {
          target: OV,
          placement: "left",
          children: XV("plotsGame:guideMoreBuilds")
        })]
      })
    }
    var Kk = FV(65374),
      yk = FV(65376);
    class Ik {
      constructor(VV, GV, FV) {
        this.api = VV, this.localPlayerId = GV, this.nextCell = FV, this.hand = null, this.skip = () => {
          this.api.sendMessageToServer("plotsGuideSkip", null)
        }, this.bindHand = VV => {
          this.hand = VV
        }
      }
      afterRender(VV) {
        const GV = this.hand;
        if (null === GV) return;
        const FV = this.nextCell.get();
        if (null === FV) return void(0, Kk.f)(GV, !0);
        const kV = (0, yk.e)(GV, VV, this.api.getPositionView(this.localPlayerId), FV, 1, 40);
        null !== kV && (0, Kk.e)(GV, Math.round(100 * kV.x) / 100, Math.round(100 * kV.y) / 100)
      }
    }
    var dk = FV(1979),
      Xk = FV(7017),
      Mk = FV(1186);
    const Lk = {
        farm_hut: FV.p + "static/media/farm_hut.6896d8a2c96c4aa7f2fd.webp",
        farm_house: FV.p + "static/media/farm_house.cec7df65d0fe7e2bda7f.webp",
        farm_barn: FV.p + "static/media/farm_barn.be0d2b53d8dee46c2a20.webp",
        rusticHome_tent: FV.p + "static/media/rusticHome_tent.e0c857b94eb15660ffce.webp",
        rusticHome_cabin: FV.p + "static/media/rusticHome_cabin.d6d2030fc12c0f2f3bdd.webp",
        rusticHome_house: FV.p + "static/media/rusticHome_house.4e3af79cf97326dfd0f6.webp",
        market_stand: FV.p + "static/media/market_stand.945ed55a5fced389f3f2.webp",
        market_stall: FV.p + "static/media/market_stall.9a562807f9dff591618a.webp",
        market_shop: FV.p + "static/media/market_shop.190d8a0a0ea37a0db19e.webp",
        castle_wall: FV.p + "static/media/castle_wall.a836dd2c0361ad566caa.webp",
        castle_gate: FV.p + "static/media/castle_gate.84f01ebbd69b2fa991ce.webp",
        castle_tower: FV.p + "static/media/castle_tower.f93382e3a0eeb3089817.webp"
      },
      jk = ["plotsGame:guideEffortQuick", "plotsGame:guideEffortMedium", "plotsGame:guideEffortBigger"],
      Rk = ["market_stand", "rusticHome_tent", "farm_hut"].map((VV => ({
        id: VV,
        blocks: KG(VV, 0).cells.length
      }))).sort(((VV, GV) => VV.blocks - GV.blocks)).map(((VV, GV) => ({
        ...VV,
        effortKey: jk[GV]
      })));

    function ek(VV) {
      let {
        onBuild: GV
      } = VV;
      const {
        t: FV
      } = (0, dV.D)();
      return (0, JV.jsx)("div", {
        className: "PlotsJournalBookPages PlotsGuideChooserCover",
        children: (0, JV.jsxs)("div", {
          className: "PlotsGuideChooser",
          children: [(0, JV.jsx)("h3", {
            className: "PlotsGuideChooserTitle",
            children: FV("plotsGame:guidePickTitle")
          }), (0, JV.jsxs)("p", {
            className: "PlotsGuideChooserNote",
            children: [(0, JV.jsx)("img", {
              src: gG,
              alt: "",
              draggable: !1
            }), FV("plotsGame:guidePickNote")]
          }), (0, JV.jsx)("div", {
            className: "PlotsGuideChooserStarters",
            children: Rk.map((VV => {
              let {
                id: kV,
                blocks: iV,
                effortKey: lV
              } = VV;
              return (0, JV.jsxs)("article", {
                className: "PlotsGuideStarter",
                children: [(0, JV.jsx)("button", {
                  type: "button",
                  className: "PlotsGuideStarterSketch",
                  tabIndex: -1,
                  "aria-hidden": !0,
                  "data-pad-ignore": !0,
                  onClick: () => {
                    GV(kV)
                  },
                  children: (0, JV.jsx)("img", {
                    src: Lk[kV],
                    alt: "",
                    draggable: !1
                  })
                }), (0, JV.jsxs)("div", {
                  className: "PlotsGuideStarterInfo",
                  children: [(0, JV.jsxs)("span", {
                    className: "PlotsGuideStarterText",
                    children: [(0, JV.jsx)("span", {
                      className: "PlotsGuideStarterName",
                      children: FV(pV(kV).displayName.translationKey)
                    }), (0, JV.jsx)("span", {
                      className: "PlotsGuideStarterEffort",
                      children: FV(lV)
                    }), (0, JV.jsx)("span", {
                      className: "PlotsGuideStarterBlocks",
                      children: FV("plotsGame:journalBlocks", {
                        blocks: String(iV)
                      })
                    })]
                  }), (0, JV.jsx)(dk.h, {
                    onClick: () => {
                      GV(kV)
                    },
                    children: FV("plotsGame:placementBuild")
                  })]
                })]
              }, kV)
            }))
          })]
        })
      })
    }

    function gk(VV) {
      let {
        direction: GV,
        disabled: FV,
        onTurn: kV
      } = VV;
      const {
        t: iV
      } = (0, dV.D)();
      return (0, JV.jsx)("div", {
        className: MV()("PlotsJournalArrow", GV),
        children: (0, JV.jsx)(dk.d, {
          disabled: FV,
          ariaLabel: iV("Forward" === GV ? "plotsGame:journalNextPage" : "plotsGame:journalPreviousPage"),
          onClick: () => {
            kV(GV)
          },
          children: (0, JV.jsx)(eV.e, {
            name: "angle-up"
          })
        })
      })
    }
    var Yk = FV(5755);
    const wk = {
      small: "plotsGame:journalTierSmall",
      medium: "plotsGame:journalTierMedium",
      large: "plotsGame:journalTierLarge"
    };

    function Ok(VV) {
      let {
        page: GV,
        building: FV,
        onBuild: kV,
        onPutAway: iV
      } = VV;
      const {
        t: lV
      } = (0, dV.D)(), {
        displayName: fV,
        tier: KV
      } = pV(GV.id), yV = KG(GV.id, 0).cells.length, IV = "locked" === GV.state, XV = FV ? dk.d : dk.h;
      return (0, JV.jsxs)("article", {
        className: MV()("PlotsJournalPage", {
          Locked: IV
        }),
        children: [(0, JV.jsx)("h3", {
          className: "PlotsJournalPageName",
          children: lV(fV.translationKey)
        }), (0, JV.jsxs)("div", {
          className: "PlotsJournalPageMeta",
          children: [lV(wk[KV]), " \xb7 ", lV("plotsGame:journalBlocks", {
            blocks: String(yV)
          })]
        }), (0, JV.jsxs)("div", {
          className: "PlotsJournalSketch",
          children: [cV.map((VV => (0, JV.jsx)("img", {
            className: MV()({
              Shown: VV === GV.id
            }),
            src: Lk[VV],
            alt: "",
            draggable: !1
          }, VV))), "completed" === GV.state && (0, JV.jsx)("span", {
            className: "PlotsJournalStamp",
            children: lV("plotsGame:journalBuilt")
          }), IV && (0, JV.jsx)("span", {
            className: "PlotsJournalLock",
            children: (0, JV.jsx)(eV.e, {
              name: "lock"
            })
          })]
        }), null !== GV.note && (0, JV.jsx)("p", {
          className: "PlotsJournalNote",
          children: lV(GV.note)
        }), (0, JV.jsxs)("div", {
          className: "PlotsJournalPageAction",
          children: ["locked" === GV.state && (0, JV.jsx)("p", {
            className: "PlotsJournalHint",
            children: lV("plotsGame:journalLocked", {
              name: lV(pV(GV.unlockedBy).displayName.translationKey)
            })
          }), GV.active && (0, JV.jsxs)(JV.Fragment, {
            children: [(0, JV.jsx)("p", {
              className: "PlotsJournalHint Building",
              children: lV("plotsGame:journalBuilding")
            }), (0, JV.jsx)(dk.e, {
              onClick: iV,
              children: lV("plotsGame:journalPutAway")
            })]
          }), !IV && !GV.active && (0, JV.jsx)(XV, {
            onClick: () => {
              kV(GV.id)
            },
            children: lV("plotsGame:placementBuild")
          })]
        })]
      })
    }

    function tk(VV) {
      let {
        className: GV,
        page: FV,
        hidden: kV,
        building: iV,
        journal: fV
      } = VV;
      const KV = (0, lV.useRef)(null);
      return (0, Yk.e)(KV, kV), (0, JV.jsxs)("div", {
        ref: KV,
        className: MV()("PlotsJournalSide", GV),
        children: [void 0 !== FV && (0, JV.jsx)(Ok, {
          page: FV,
          building: iV,
          onBuild: fV.build,
          onPutAway: fV.putAway
        }), void 0 === FV && (0, JV.jsx)("div", {
          className: "PlotsJournalPage"
        })]
      })
    }
    var qk = FV(2603);

    function Ak(VV) {
      return Math.cos((0, qk.k)(VV))
    }

    function Tk(VV) {
      return (0, qk.A)(Math.acos(AF.b.clamp(VV, -1, 1)))
    }

    function ck(VV, GV, FV, kV, iV) {
      const lV = Math.abs(GV - VV),
        fV = (0, qk.A)(iV / (FV * Math.abs(Math.sin((0, qk.k)(VV))))),
        KV = 450 * Math.min(1, lV / kV),
        yV = fV > 0 ? 3 * lV / fV : 1 / 0;
      return Math.round(Math.max(120, Math.min(KV, yV)))
    }
    class pk {
      constructor() {
        this.samples = []
      }
      add(VV, GV) {
        for (this.samples.push({
            x: VV,
            at: GV
          }); GV - this.samples[0].at > 100;) this.samples.shift()
      }
      get() {
        const VV = this.samples[0],
          GV = this.samples[this.samples.length - 1];
        return GV.at > VV.at ? (GV.x - VV.x) / (GV.at - VV.at) : 0
      }
    }
    var ak = FV(4576);

    function Bk(VV) {
      return Tk(new DOMMatrixReadOnly(getComputedStyle(VV).transform).m11)
    }

    function mk(VV, GV) {
      VV.style.transform = `rotateY(${-GV}deg)`, VV.classList.add("Turning")
    }

    function Dk(VV, GV, FV) {
      const [kV, iV] = (0, lV.useState)(FV), fV = (0, lV.useRef)(null), KV = (0, lV.useRef)(null), yV = (0, lV.useRef)({
        Forward: null,
        Back: null
      }), IV = GV ? 2 : 1, dV = GV ? 180 : 90, XV = kV - kV % IV, MV = XV > 0, LV = XV + IV < VV, jV = (0, lV.useCallback)((() => {
        const VV = KV.current;
        return null === VV ? XV : (KV.current = null, VV.animation.cancel(), (GV = yV.current[VV.direction]).style.transform = "", GV.classList.remove("Turning"), null === VV.next ? XV : (iV(VV.next), VV.next));
        var GV
      }), [XV]), RV = (0, lV.useCallback)(((VV, GV, FV, kV) => {
        const iV = yV.current[VV],
          lV = Bk(iV),
          fV = GV === ("Forward" === VV) ? dV : 0;
        mk(iV, fV);
        const XV = iV.animate([{
          transform: `rotateY(${-lV}deg)`
        }, {
          transform: `rotateY(${-fV}deg)`
        }], {
          duration: (0, ak.e)() ? 0 : ck(lV, fV, iV.offsetWidth, dV, fV > lV ? -FV : FV),
          easing: "cubic-bezier(0.25, 0.75, 0.5, 1)"
        });
        KV.current = {
          direction: VV,
          animation: XV,
          next: GV ? kV + ("Forward" === VV ? IV : -IV) : null
        }, XV.onfinish = () => {
          var VV;
          (null === (VV = KV.current) || void 0 === VV ? void 0 : VV.animation) === XV && jV()
        }
      }), [IV, dV, jV]), eV = (0, lV.useCallback)((GV => {
        if (null !== fV.current) return;
        const FV = jV();
        ("Forward" === GV ? FV + IV < VV : FV > 0) && RV(GV, !0, 0, FV)
      }), [jV, RV, IV, VV]);
      (0, lV.useEffect)((() => () => {
        var VV;
        null === (VV = KV.current) || void 0 === VV || VV.animation.cancel()
      }), []), (0, lV.useEffect)((() => {
        const VV = VV => {
          var GV;
          VV.pointerId !== (null === (GV = fV.current) || void 0 === GV ? void 0 : GV.pointerId) || fV.current.following || (fV.current = null)
        };
        return window.addEventListener("pointerup", VV), () => {
          window.removeEventListener("pointerup", VV)
        }
      }), []);
      const gV = (VV, GV, FV) => {
          const kV = function(VV, GV, FV, kV) {
            return (VV < 0 ? FV : kV) ? AF.b.clampAbs(VV, GV) : Math.sign(VV) * GV * (1 - 1 / (.55 * Math.abs(VV) / GV + 1))
          }(VV.base + FV, IV * VV.width, LV, MV);
          return "Forward" === GV ? Math.min(kV, 0) : Math.max(kV, 0)
        },
        YV = (VV, GV) => {
          const FV = fV.current;
          if (fV.current = null, null === FV.direction) return;
          FV.speed.add(VV, GV);
          const kV = FV.speed.get(),
            iV = gV(FV, FV.direction, VV - FV.x);
          RV(FV.direction, null !== function(VV, GV, FV, kV, iV) {
            if (Math.abs(GV) >= .3 ? Math.sign(GV) !== Math.sign(VV) : Math.abs(VV) < .5 * FV) return null;
            const lV = VV < 0 ? "Forward" : "Back";
            return ("Forward" === lV ? kV : iV) ? lV : null
          }(iV, kV, IV * FV.width, LV, MV), kV, XV)
        },
        wV = {
          onPointerDown: VV => {
            var GV;
            if (!VV.isPrimary || 0 !== VV.button || null !== KV.current && null !== VV.target.closest("button")) return;
            const FV = new pk;
            FV.add(VV.clientX, VV.timeStamp);
            const kV = yV.current.Forward.offsetWidth,
              iV = KV.current;
            KV.current = null;
            let lV = 0;
            if (null !== iV) {
              const GV = yV.current[iV.direction],
                FV = Bk(GV);
              iV.animation.cancel(), mk(GV, FV), lV = function(VV, GV, FV, kV) {
                return (VV < 0 ? FV : kV) ? VV : Math.sign(VV) * GV * (1 / (1 - Math.min(Math.abs(VV) / GV, .99)) - 1) / .55
              }(function(VV, GV, FV, kV) {
                return FV * (Ak(GV) - Ak("Forward" === VV ? 0 : kV))
              }(iV.direction, FV, kV, dV), IV * kV, LV, MV), VV.currentTarget.setPointerCapture(VV.pointerId)
            }
            fV.current = {
              pointerId: VV.pointerId,
              x: VV.clientX,
              y: VV.clientY,
              base: lV,
              width: kV,
              following: null !== iV,
              direction: null !== (GV = null === iV || void 0 === iV ? void 0 : iV.direction) && void 0 !== GV ? GV : null,
              speed: FV
            }
          },
          onPointerMove: VV => {
            const GV = fV.current;
            if (null === GV || VV.pointerId !== GV.pointerId) return;
            if (0 === VV.buttons) return void YV(VV.clientX, VV.timeStamp);
            const FV = VV.clientX - GV.x;
            !GV.following && function(VV, GV) {
              return Math.abs(VV) > 8 && Math.abs(VV) > Math.abs(GV)
            }(FV, VV.clientY - GV.y) && (GV.following = !0, GV.direction = FV < 0 ? "Forward" : "Back", VV.currentTarget.setPointerCapture(VV.pointerId)), null !== GV.direction && (GV.speed.add(VV.clientX, VV.timeStamp), mk(yV.current[GV.direction], function(VV, GV, FV, kV) {
              const iV = FV * Ak("Forward" === VV ? 0 : kV) + GV;
              return AF.b.clamp(Tk(iV / FV), 0, kV)
            }(GV.direction, gV(GV, GV.direction, FV), GV.width, dV)))
          },
          onPointerUp: VV => {
            var GV;
            VV.pointerId === (null === (GV = fV.current) || void 0 === GV ? void 0 : GV.pointerId) && YV(VV.clientX, VV.timeStamp)
          },
          onPointerCancel: VV => {
            const GV = fV.current;
            VV.pointerId === (null === GV || void 0 === GV ? void 0 : GV.pointerId) && (fV.current = null, null !== GV.direction && RV(GV.direction, !1, 0, XV))
          }
        };
      return {
        first: XV,
        step: IV,
        canGoBack: MV,
        canGoForward: LV,
        turnPage: eV,
        leaves: yV,
        pagesHandlers: wV
      }
    }

    function Ck(VV, GV) {
      return VV > GV && VV >= 600
    }

    function Uk(VV) {
      let {
        journal: GV,
        hud: FV,
        guide: kV
      } = VV;
      const {
        t: iV
      } = (0, dV.D)(), KV = (0, yV.f)(CV, GV.getPages()), IV = (0, yV.f)(LG, FV.getGuide()), XV = KV.find((VV => VV.active)), LV = (jV = IV, RV = void 0 === XV ? null : XV.id, "active" === jV[0] && null === RV);
      var jV, RV;
      const eV = (0, Mk.g)(Ck),
        {
          first: gV,
          step: YV,
          canGoBack: OV,
          canGoForward: tV,
          turnPage: qV,
          leaves: AV,
          pagesHandlers: TV
        } = Dk(KV.length, eV, (() => function(VV) {
          const GV = VV.findIndex((VV => VV.active));
          return -1 !== GV ? GV : Math.max(0, VV.findIndex((VV => "open" === VV.state)))
        }(KV)));
      (0, lV.useEffect)((() => {
        GV.onOpened()
      }), [GV]), (0, wV.c)((VV => !LV && ("ArrowLeft" === VV.code || "ArrowRight" === VV.code) && !(0, oV.isTypingInInput)()), (VV => {
        VV.stopPropagation(), qV("ArrowLeft" === VV.code ? "Back" : "Forward")
      }));
      const cV = void 0 !== XV,
        pV = (VV, FV, kV) => (0, JV.jsx)(tk, {
          className: VV,
          page: FV >= 0 && FV < KV.length ? KV[FV] : void 0,
          hidden: kV,
          building: cV,
          journal: GV
        });
      return (0, JV.jsx)(Xk.d, {
        close: fV.o,
        togglePointerLock: !1,
        className: "PlotsJournalOverlay",
        closeClassnameList: ["PlotsJournal", "PlotsJournalArrow"],
        children: (0, JV.jsxs)("section", {
          className: MV()("PlotsJournal", {
            Spread: eV
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": iV("plotsGame:journalTitle"),
          children: [(0, JV.jsx)(dk.g, {
            className: "PlotsJournalClose",
            onClick: fV.o
          }), "active" === IV[0] && (0, JV.jsx)(oG, {
            className: "PlotsJournalGuideSkip",
            onSkip: kV.skip
          }), LV && (0, JV.jsx)(ek, {
            onBuild: GV.build
          }), !LV && (0, JV.jsx)(gk, {
            direction: "Back",
            disabled: !OV,
            onTurn: qV
          }), (0, JV.jsx)("div", {
            hidden: LV,
            className: "PlotsJournalBookPages",
            ...TV,
            children: (0, JV.jsxs)("div", {
              className: "PlotsJournalSheet",
              children: [eV && pV("Left", gV - 2, !0), pV("Right", gV + 2 * YV - 1, !0), (0, JV.jsxs)("div", {
                ref: VV => {
                  AV.current.Back = VV
                },
                className: "PlotsJournalLeaf Back",
                children: [pV("Recto", gV - 1, !0), eV && pV("Verso", gV, !1)]
              }), (0, JV.jsxs)("div", {
                ref: VV => {
                  AV.current.Forward = VV
                },
                className: "PlotsJournalLeaf Forward",
                children: [pV("Recto", gV + YV - 1, !1), eV && pV("Verso", gV + YV, !0)]
              })]
            })
          }), !LV && (0, JV.jsx)(gk, {
            direction: "Forward",
            disabled: !tV,
            onTurn: qV
          })]
        })
      })
    }

    function Jk(VV, GV, FV, kV, iV) {
      const lV = Math.hypot(...GV.dir);
      if (!Number.isFinite(lV) || 0 === lV) return -1;
      const {
        from: fV,
        reach: KV,
        solid: yV
      } = GV, IV = [GV.dir[0] / lV, GV.dir[1] / lV, GV.dir[2] / lV], dV = null === yV ? KV : Math.min(KV, function(VV, GV, FV) {
        const kV = Ek(VV, GV, FV);
        if (kV !== 1 / 0) return kV;
        return (FV[0] + .5 - VV[0]) * GV[0] + (FV[1] + .5 - VV[1]) * GV[1] + (FV[2] + .5 - VV[2]) * GV[2]
      }(fV, IV, yV) + .75);
      let XV = -1,
        MV = 1 / 0,
        LV = 1 / 0;
      for (let jV = 0; jV < VV.length; jV += 4) {
        const GV = [VV[jV], VV[jV + 1], VV[jV + 2]],
          lV = iV(jV) ? KV : dV;
        let yV = -1,
          RV = Ek(fV, IV, GV);
        if (RV > lV) {
          const VV = [GV[0] + .5 - fV[0], GV[1] + .5 - fV[1], GV[2] + .5 - fV[2]];
          if (RV = VV[0] * IV[0] + VV[1] * IV[1] + VV[2] * IV[2], RV <= 0 || RV > lV) continue;
          if (yV = Math.hypot(VV[0] - RV * IV[0], VV[1] - RV * IV[1], VV[2] - RV * IV[2]), yV > .7 || !kV(jV)) continue
        }(yV < MV || yV === MV && RV < LV) && FV(jV) && (XV = jV, MV = yV, LV = RV)
      }
      return XV
    }

    function Ek(VV, GV, FV) {
      let kV = 0,
        iV = 1 / 0;
      for (let lV = 0; lV < 3; lV++) {
        const fV = FV[lV] - VV[lV];
        if (0 === GV[lV]) {
          if (fV > 0 || fV + 1 < 0) return 1 / 0;
          continue
        }
        const KV = fV / GV[lV],
          yV = (fV + 1) / GV[lV];
        kV = Math.max(kV, Math.min(KV, yV)), iV = Math.min(iV, Math.max(KV, yV))
      }
      return kV <= iV ? kV : 1 / 0
    }
    var uk = FV(42579),
      rk = FV(65215),
      Zk = FV(65217);
    const Wk = [1, 1, 1];
    class vk {
      constructor(VV) {
        this.api = VV, this.meshes = null, this.shown = null
      }
      show(VV) {
        if (!(0, uk.f)(VV, this.shown))
          if (this.shown = null === VV ? null : [VV[0], VV[1], VV[2]], null !== this.meshes)
            for (const GV of this.meshes) this.api.setGameMesh(GV, null === VV ? {
              visible: !1
            } : {
              anchor: VV,
              visible: !0
            });
          else if (null !== VV) {
          const GV = [rk.f, rk.f, rk.f, 0, 0, 0];
          this.meshes = [this.build([GV], rk.g, VV), this.build((0, rk.b)(), rk.o, VV)]
        }
      }
      dispose() {
        for (const GV of null !== (VV = this.meshes) && void 0 !== VV ? VV : []) {
          var VV;
          this.api.disposeGameMesh(GV)
        }
        this.meshes = null, this.shown = null
      }
      build(VV, GV, FV) {
        return (0, Zk.p)(this.api, VV, {
          rgb: Wk,
          alpha: GV,
          onTop: !0
        }, FV)
      }
    }

    function Sk(VV, GV) {
      const FV = ZF.h.yj / 2;
      return VV[0] < GV[0] + FV && VV[0] + 1 > GV[0] - FV && VV[1] < GV[1] + ZF.h.Ij && VV[1] + 1 > GV[1] && VV[2] < GV[2] + FV && VV[2] + 1 > GV[2] - FV
    }

    function Pk(VV, GV) {
      return VV.getClientOption(GV, "blockReach") + 1
    }
    class Hk {
      constructor(VV, GV, FV) {
        this.api = VV, this.localPlayerId = GV, this.foreseen = FV, this.cells = [], this.playerCells = [], this.next = null
      }
      get() {
        return this.next
      }
      setCells(VV) {
        this.cells = VV
      }
      playerMoved() {
        return nk(this.api.getPositionView(this.localPlayerId)).some(((VV, GV) => VV !== this.playerCells[GV]))
      }
      Rj(VV) {
        const GV = this.api.getPositionView(this.localPlayerId);
        return this.playerCells.splice(0, 1 / 0, ...nk(GV)), this.next = this.pickFrom(null === VV ? [GV[0], GV[1] + 1, GV[2]] : (0, uk.e)(VV), (() => !1)), this.next
      }
      pickFrom(VV, GV) {
        const FV = this.api.getPositionView(this.localPlayerId),
          kV = [FV[0], FV[1] + ZF.h.Ij * ZF.h.playerEyeToHeightRatio, FV[2]],
          iV = Pk(this.api, this.localPlayerId),
          {
            cells: lV
          } = this,
          fV = VV => [lV[VV], lV[VV + 1], lV[VV + 2]],
          KV = function(VV, GV, FV, kV, iV, lV) {
            let fV = -1,
              KV = -1,
              yV = 1 / 0;
            for (let IV = 0; IV < VV.length; IV += GV) {
              const GV = (lV(IV) ? 2 : 0) + (kV(IV) ? 1 : 0);
              if (GV < KV || iV(IV)) continue;
              const dV = (VV[IV] + .5 - FV[0]) ** 2 + (VV[IV + 1] + .5 - FV[1]) ** 2 + (VV[IV + 2] + .5 - FV[2]) ** 2;
              (GV > KV || dV < yV) && (fV = IV, KV = GV, yV = dV)
            }
            return fV
          }(lV, 4, VV, (VV => 1 === lV[VV + 3]), (VV => {
            const kV = fV(VV);
            return Sk(kV, FV) || this.foreseen.has(kV.join()) || GV(kV)
          }), (VV => function(VV, GV, FV) {
            return (GV[0] + .5 - VV[0]) ** 2 + (GV[1] + .5 - VV[1]) ** 2 + (GV[2] + .5 - VV[2]) ** 2 <= FV ** 2
          }(kV, fV(VV), iV)));
        return -1 === KV ? null : fV(KV)
      }
    }

    function nk(VV) {
      let [GV, FV, kV] = VV;
      const iV = ZF.h.yj / 2;
      return [Math.floor(GV), Math.floor(FV), Math.floor(kV), Math.floor(GV - iV), Math.floor(GV + iV), Math.floor(FV + ZF.h.Ij), Math.floor(kV - iV), Math.floor(kV + iV)]
    }
    class xk {
      constructor(VV, GV, FV) {
        this.api = VV, this.localPlayerId = GV, this.pickNext = FV, this.turning = null, this.pending = null, this.lastFillMs = -1 / 0, this.tap = null, this.heading = [0, 1]
      }
      look(VV) {
        const [GV, , FV] = VV.cameraDirection, kV = Math.hypot(GV, FV);
        kV > .001 && (this.heading = [GV / kV, FV / kV])
      }
      tapped(VV, GV, FV) {
        const kV = Pk(this.api, this.localPlayerId),
          {
            origin: iV,
            direction: lV
          } = this.api.getActionRay(),
          fV = [...iV],
          KV = [
            [fV, [fV[0] + lV[0] * kV, fV[1] + lV[1] * kV, fV[2] + lV[2] * kV]]
          ];
        null !== VV && KV.push([fV, (0, uk.e)(VV)]), this.tap = {
          lines: KV,
          next: GV,
          ms: FV
        }
      }
      filled(VV, GV) {
        this.tap = null, this.turnFrom(VV, GV), this.retry(GV)
      }
      arrived(VV, GV) {
        const {
          tap: FV
        } = this;
        if (null === FV || GV - FV.ms > 1500) return null;
        const kV = (0, uk.e)(VV);
        return (0, uk.f)(FV.next, VV) || FV.lines.some((VV => {
          let [GV, FV] = VV;
          return function(VV, GV, FV) {
            const kV = [FV[0] - GV[0], FV[1] - GV[1], FV[2] - GV[2]],
              iV = [VV[0] - GV[0], VV[1] - GV[1], VV[2] - GV[2]],
              lV = kV[0] ** 2 + kV[1] ** 2 + kV[2] ** 2,
              fV = 0 === lV ? 0 : Math.min(1, Math.max(0, (iV[0] * kV[0] + iV[1] * kV[1] + iV[2] * kV[2]) / lV));
            return Math.hypot(iV[0] - kV[0] * fV, iV[1] - kV[1] * fV, iV[2] - kV[2] * fV)
          }(kV, GV, FV) <= .9
        })) ? (this.tap = null, this.turnFrom(VV, GV), FV.ms) : null
      }
      turnFrom(VV, GV) {
        this.pending = {
          from: VV,
          ms: GV,
          turnMs: Math.max(50, Math.min(250, GV - this.lastFillMs))
        }, this.lastFillMs = GV
      }
      retry(VV) {
        const {
          pending: GV
        } = this;
        if (null === GV) return;
        if (VV - GV.ms > 1500) return void(this.pending = null);
        const FV = this.pickNext((0, uk.e)(GV.from), (VV => (0, uk.f)(VV, GV.from)));
        if (null === FV) return;
        this.pending = null;
        const {
          turning: kV
        } = this;
        if (null !== kV && VV < kV.endMs && (0, uk.f)(kV.to, FV)) return;
        const iV = this.api.getActionRay().origin,
          lV = [FV[0] + .5 - iV[0], FV[1] + .5 - iV[1], FV[2] + .5 - iV[2]],
          fV = Math.hypot(lV[0], lV[2]);
        if (fV < .3) {
          const VV = Math.max(fV, .001);
          lV[0] = this.heading[0] * VV, lV[2] = this.heading[1] * VV
        }
        this.api.turnCamera(lV, GV.turnMs), this.turning = {
          to: FV,
          endMs: VV + GV.turnMs
        }
      }
    }
    class sk {
      constructor(VV, GV, FV, kV) {
        this.api = VV, this.localPlayerId = GV, this.juice = FV, this.tracker = kV, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this.lastFilled = null, this.lastSeenFilled = null, this.aimed = null, this.altMs = null, this.pressFilled = !1, this.foreseen = new Map, this.turn = void 0, this.nextCell = void 0, this.chunkWatch = void 0, this.meshes = void 0, this.outline = void 0, this.chunkWatch = new WF(VV), this.meshes = new vF.o(VV), this.outline = new vk(VV), this.nextCell = new Hk(VV, GV, this.foreseen), this.turn = new xk(VV, GV, ((VV, GV) => this.nextCell.pickFrom(VV, GV)))
      }
      WX(VV) {
        const GV = "active" === VV[0] ? `${VV[1]}|${VV[3]}|${VV[4]}|${VV[5]}|${VV[6]}` : "";
        if ("active" !== VV[0]) "built" === VV[0] && "" !== this.blueprint && this.finishLayer(1 / 0), this.ghostCells = [], this.palette = [], this.occupiedCells = [];
        else {
          const [, , , , , , , FV, kV, iV, lV] = VV;
          GV !== this.blueprint ? (this.layerCells.clear(), this.topLayerY = FV) : FV === this.layerY ? this.burstUnlisted(kV) : FV > this.layerY && this.finishLayer(FV), this.layerY = FV, this.layerCells.has(FV) || this.layerCells.set(FV, kV.filter(Nk)), this.ghostCells = kV, this.palette = iV, this.occupiedCells = lV
        }
        GV !== this.blueprint && (this.tracker.show("active" === VV[0] && VV[2] ? {
          id: VV[1],
          y: VV[4]
        } : null), this.blueprint = GV, this.open.clear(), this.foreseen.clear(), this.lastFilled = null, this.lastSeenFilled = null), this.blockIds = this.palette.map((VV => this.api.blockNameToBlockId(VV))), this.chunkWatch.watch([...this.ghostCells.filter(Nk), ...this.occupiedCells]), this.refresh()
      }
      finishLayer(VV) {
        this.burstUnlisted([]), VV > this.topLayerY && (this.juice.layerDone(this.layerCells.get(this.topLayerY)), this.topLayerY = VV)
      }
      PX() {
        if (this.chunkWatch.changed()) return void this.refresh();
        const VV = performance.now();
        let GV = !1;
        for (const [kV, iV] of this.foreseen) {
          var FV;
          if (VV - iV > 1e3) this.foreseen.delete(kV), GV = !0, (null === (FV = this.lastFilled) || void 0 === FV ? void 0 : FV.join()) === kV && (this.lastFilled = this.lastSeenFilled)
        }(GV || this.nextCell.playerMoved()) && this.showNext()
      }
      dispose() {
        this.meshes.dispose(), this.outline.dispose()
      }
      burstUnlisted(VV) {
        const GV = new Set;
        for (let iV = 0; iV < VV.length; iV += 4) GV.add(`${VV[iV]},${VV[iV+1]},${VV[iV+2]}`);
        const FV = [],
          {
            ghostCells: kV
          } = this;
        for (let iV = 0; iV < kV.length; iV += 4) {
          const VV = `${kV[iV]},${kV[iV+1]},${kV[iV+2]}`;
          !GV.has(VV) && this.open.delete(VV) && FV.push(this.filledCell(iV))
        }
        this.burst(FV)
      }
      refresh() {
        const {
          ghostCells: VV,
          palette: GV,
          occupiedCells: FV
        } = this, kV = new vF.n, iV = new Set, lV = [], fV = [];
        let KV = 0;
        for (let yV = 0; yV < VV.length; yV += 4) {
          const [FV, IV, dV, XV] = [VV[yV], VV[yV + 1], VV[yV + 2], VV[yV + 3]], MV = this.api.getBlockId(FV, IV, dV), LV = `${FV},${IV},${dV}`, jV = UF(this.blockIds[XV], MV);
          !jV && JF(MV) ? kV.add(FV, IV, dV, uF(GV[XV]), vF.l, (0, rF.i)(GV[XV])) : jV ? this.open.has(LV) && lV.push(this.filledCell(yV)) : kV.add(FV, IV, dV, vF.i, vF.e), jV || KV++, !jV && this.api.isBlockInLoadedChunk(FV, IV, dV) && (iV.add(LV), fV.push(FV, IV, dV, JF(MV) ? 0 : 1))
        }
        this.open = iV, this.nextCell.setCells(fV), this.tracker.update(this.layerY, this.topLayerY, KV);
        for (let yV = 0; yV < FV.length; yV += 3) {
          const [VV, GV, iV] = [FV[yV], FV[yV + 1], FV[yV + 2]];
          JF(this.api.getBlockId(VV, GV, iV)) || kV.add(VV, GV, iV, vF.i, vF.e)
        }
        this.meshes.show(kV.toArray()), this.burst(lV), this.showNext(), this.turn.retry(performance.now())
      }
      burst(VV) {
        const GV = performance.now(),
          FV = [];
        for (const [iV, lV, fV] of VV) {
          const VV = [iV, lV, fV];
          this.lastSeenFilled = VV, this.foreseen.delete(VV.join()) || FV.push(VV)
        }
        const kV = this.isHolding(GV);
        for (const iV of FV) {
          if (this.lastFilled = iV, kV && this.pressFilled) {
            this.turn.filled(iV, GV);
            continue
          }
          const VV = this.turn.arrived(iV, GV);
          if (null !== VV) {
            this.pressFilled = kV;
            for (const [GV, FV] of this.foreseen) FV <= VV && this.foreseen.delete(GV)
          }
        }
        this.juice.filled(VV)
      }
      showNext() {
        var VV;
        this.outline.show(null !== (VV = this.aimed) && void 0 !== VV ? VV : this.nextCell.Rj(this.lastFilled))
      }
      afterRender(VV) {
        var GV;
        this.turn.look(VV);
        const FV = this.api.getTargetedBlock();
        this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === FV ? null : FV.position), this.outline.show(null !== (GV = this.aimed) && void 0 !== GV ? GV : this.nextCell.get())
      }
      isHolding(VV) {
        return null !== this.altMs && VV - this.altMs <= 500
      }
      attemptAltAction(VV) {
        const GV = performance.now();
        if (this.isHolding(GV) || (this.pressFilled = !1), this.altMs = GV, this.pressFilled) return "preventPlacement";
        const FV = this.findAimed(VV);
        if (null !== FV) return this.foreseen.set(FV.join(), GV), this.lastFilled = FV, this.aimed = null, this.showNext(), this.turn.filled(FV, GV), this.pressFilled = !0, "preventPlacement";
        {
          const FV = this.nextCell.get();
          null !== FV && this.turn.tapped(VV, FV, GV)
        }
      }
      holdPressOnEntity() {
        const VV = performance.now();
        this.pressFilled && this.isHolding(VV) && (this.altMs = VV)
      }
      findAimed(VV) {
        return function(VV, GV, FV, kV, iV, lV, fV) {
          const KV = VV.uE(GV),
            yV = null === KV || null === VV.blockNameToBlockId(KV.name, !0) ? null : KV.name,
            IV = VV.getPositionView(GV),
            {
              origin: dV,
              direction: XV
            } = VV.getActionRay(),
            MV = Jk(kV, {
              from: dV,
              dir: XV,
              reach: Pk(VV, GV),
              solid: FV
            }, (GV => {
              const FV = [kV[GV], kV[GV + 1], kV[GV + 2]];
              return !UF(iV[kV[GV + 3]], VV.getBlockId(...FV)) && !fV.has(FV.join()) && VV.isBlockInLoadedChunk(...FV) && !Sk(FV, IV)
            }), (VV => null === yV || yV === EF(iV[kV[VV + 3]])), (VV => null !== lV && kV[VV] === lV[0] && kV[VV + 1] === lV[1] && kV[VV + 2] === lV[2]));
          return -1 === MV ? null : [kV[MV], kV[MV + 1], kV[MV + 2]]
        }(this.api, this.localPlayerId, VV, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
      }
      endPress() {
        this.altMs = null, this.pressFilled = !1
      }
      filledCell(VV) {
        const {
          ghostCells: GV
        } = this, [FV, kV, iV] = uF(this.palette[GV[VV + 3]]);
        return [GV[VV], GV[VV + 1], GV[VV + 2], FV, kV, iV]
      }
    }

    function Nk(VV, GV) {
      return GV % 4 !== 3
    }
    class zk {
      constructor(VV) {
        this.api = VV, this.sent = !1
      }
      PX() {
        this.sent || KV.e.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendMessageToServer("plotsEntered", null))
      }
    }
    var bk = FV(3972),
      hk = FV(65188);

    function Qk(VV, GV, FV) {
      const kV = [255 * VV, 255 * GV, 255 * FV],
        [iV, lV, fV] = kV.map((VV => VV + .4 * (255 - VV)));
      return {
        texture: "square_particle",
        capacity: 48,
        minLifeTime: .3 / hk.d,
        maxLifeTime: .55 / hk.d,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        gravity: [0, -14 * hk.d * hk.d, 0],
        colorGradients: [{
          timeFraction: 0,
          minColor: [...kV, 1],
          maxColor: [iV, lV, fV, 1]
        }, {
          timeFraction: 1,
          minColor: [...kV, 0],
          maxColor: [iV, lV, fV, 0]
        }],
        blendMode: bk.b.Standard
      }
    }
    const Vi = {
      texture: "glint",
      mipmaps: !1,
      capacity: 96,
      minLifeTime: .5 / hk.d,
      maxLifeTime: .9 / hk.d,
      minSize: .15,
      maxSize: .3,
      minEmitPower: 1,
      maxEmitPower: 1,
      emitRate: 0,
      gravity: [0, 2 * hk.d * hk.d, 0],
      colorGradients: [{
        timeFraction: 0,
        minColor: [255, 224, 97, 1],
        maxColor: [255, 166, 38, 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }],
      blendMode: bk.b.OneOne
    };
    class Gi {
      constructor(VV, GV) {
        this.api = VV, this.localPlayerId = GV, this.chips = new Map, this.sparkles = null, this.points = new Float32Array(384)
      }
      filled(VV) {
        if (this.api.particlesEnabled())
          for (const [GV, FV, kV, iV, lV, fV] of VV.slice(0, 3)) {
            const VV = `${iV},${lV},${fV}`;
            let KV = this.chips.get(VV);
            void 0 === KV && (KV = this.api.createParticles(Qk(iV, lV, fV), {
              pos: [GV + .5, FV + .5, kV + .5]
            }), this.chips.set(VV, KV));
            for (let GV = 0; GV < 8; GV++) this.setPoint(GV, .9 * (Math.random() - .5), .9 * (Math.random() - .5), .9 * (Math.random() - .5), 1.5 + 1.5 * Math.random());
            KV.emitPoints([GV + .5, FV + .5, kV + .5], this.points, 8)
          }
      }
      layerDone(VV) {
        this.api.playSound(this.localPlayerId, "magicAccent2", .7, 1.1);
        const GV = VV.length / 3;
        if (0 === GV || !this.api.particlesEnabled()) return;
        const FV = Math.min(GV, 48),
          [kV, iV, lV] = [VV[0] + .5, VV[1] + 1, VV[2] + .5];
        let fV = 0;
        for (let KV = 0; KV < FV; KV++) {
          const yV = 3 * Math.floor(KV * GV / FV);
          for (let GV = 0; GV < 2; GV++) this.setPoint(fV++, VV[yV] + Math.random() - kV, VV[yV + 1] + 1 - iV, VV[yV + 2] + Math.random() - lV, .6 + .8 * Math.random())
        }
        this.sparkles ??= this.api.createParticles(Vi, {
          pos: [kV, iV, lV]
        }), this.sparkles.emitPoints([kV, iV, lV], this.points, fV)
      }
      dispose() {
        var VV;
        for (const GV of this.chips.values()) GV.stop();
        this.chips.clear(), null === (VV = this.sparkles) || void 0 === VV || VV.stop(), this.sparkles = null
      }
      setPoint(VV, GV, FV, kV, iV) {
        const lV = 4 * VV;
        this.points[lV] = GV, this.points[lV + 1] = FV, this.points[lV + 2] = kV, this.points[lV + 3] = iV
      }
    }
    const Fi = "SpecialAction1",
      ki = "KeyY",
      ii = "KeyX";

    function li(VV) {
      let {
        placement: GV
      } = VV;
      const FV = (0, yV.f)(xF, GV.getView()),
        {
          t: kV
        } = (0, dV.D)(),
        {
          isTouchScreen: iV
        } = (0, KV.l)(["isTouchScreen"]),
        fV = (0, lV.useContext)(tV),
        XV = null !== FV,
        jV = XV && !FV.blocked && !FV.waiting;
      if ((0, wV.c)((VV => XV && !VV.repeat && !(0, oV.isTypingInInput)() && !(0, LV.n)() && !iV), (VV => {
          const FV = function(VV, GV, FV) {
            if (VV === ii) return GV.stop;
            if (VV === ki) return FV ? GV.build : Ki;
            return IV.y[Fi].includes(VV) ? GV.rotate : null
          }(VV.code, GV, jV);
          null !== FV && (VV.stopPropagation(), FV())
        })), !XV) return null;
      let eV = iV ? "plotsGame:placementHintTouch" : "plotsGame:placementHint";
      return FV.blocked ? eV = "plotsGame:placementOffPlot" : FV.toClear > 0 ? eV = "plotsGame:placementClear" : "placeSpot" !== fV.hint && "placeBuild" !== fV.hint || (eV = null), (0, JV.jsx)(RV.f, {
        placement: "bottom",
        children: (0, JV.jsxs)("div", {
          ref: fV.placementCardRef,
          className: "PlotsPlacementCard",
          children: [(0, JV.jsx)("div", {
            className: "PlotsPlacementCardTitle SmallTextBold",
            children: kV(pV(FV.id).displayName.translationKey)
          }), null !== eV && (0, JV.jsx)("div", {
            className: MV()("PlotsPlacementCardHint SmallTextLight", {
              Nudge: FV.refusals > 0
            }),
            children: kV(eV)
          }, FV.refusals), (0, JV.jsxs)("div", {
            className: "PlotsPlacementCardButtons",
            children: [(0, JV.jsxs)(dk.d, {
              onClick: GV.rotate,
              children: [(0, JV.jsx)(fi, {
                noaAction: Fi
              }), kV("plotsGame:placementRotate")]
            }), (0, JV.jsxs)(dk.N, {
              onClick: GV.stop,
              children: [(0, JV.jsx)(fi, {
                keyCode: ii
              }), kV("general:cancel")]
            }), (0, JV.jsx)("span", {
              ref: fV.buildRef,
              className: MV()("PlotsPlacementBuild", {
                Pulse: "placeBuild" === fV.hint && jV && iV
              }),
              children: (0, JV.jsxs)(dk.h, {
                disabled: !jV,
                onClick: GV.build,
                children: [(0, JV.jsx)(fi, {
                  keyCode: ki
                }), kV("plotsGame:placementBuild")]
              })
            })]
          })]
        })
      })
    }

    function fi(VV) {
      return (0, JV.jsx)(YV.e, {
        className: "PlotsPlacementKey",
        ...VV
      })
    }

    function Ki() {}
    var yi = FV(4254),
      Ii = FV(6669),
      di = FV(2696),
      Xi = FV(1628);
    const Mi = {
      own: "crown",
      shared: "user-group",
      other: "house"
    };

    function Li(VV) {
      let {
        hud: GV
      } = VV;
      const FV = (0, yV.f)(MG, GV.getPlot()),
        [kV, iV] = (0, lV.useState)(null),
        fV = (0, Ii.F)(kV);
      if ("none" === FV[0]) return null;
      const [, KV, IV, dV, XV, LV] = FV;
      return (0, JV.jsx)("div", {
        className: MV()("PlotsPlotBannerContainer", {
          Below: fV
        }),
        children: (0, JV.jsx)(ji, {
          plotX: KV,
          plotZ: IV,
          ownerName: dV,
          ownerId: XV,
          relation: LV,
          plaqueRef: iV
        }, `${KV},${IV}`)
      })
    }

    function ji(VV) {
      var GV, FV;
      let {
        plotX: kV,
        plotZ: iV,
        ownerName: lV,
        ownerId: fV,
        relation: KV,
        plaqueRef: yV
      } = VV;
      const {
        t: IV
      } = (0, dV.D)(), XV = (0, di.i)("hiddenPlayerNames"), LV = (0, di.i)("players"), jV = null === fV ? null : null !== (GV = null === (FV = LV.byId[fV]) || void 0 === FV ? void 0 : FV.cosmetics) && void 0 !== GV ? GV : null, RV = IV("plotsGame:plotBannerCoords", {
        x: kV,
        z: iV
      }), gV = "own" === KV || null !== lV;
      return (0, JV.jsxs)("div", {
        ref: yV,
        className: MV()("PlotsPlotBanner", {
          Own: "own" === KV,
          Shared: "shared" === KV
        }),
        role: "status",
        children: [(0, JV.jsxs)("span", {
          className: MV()("PlotsPlotBannerSeal", {
            Face: null !== jV
          }),
          children: [null !== jV && (0, JV.jsx)(yi.d, {
            cosmetics: jV
          }), null === jV && (0, JV.jsx)(eV.e, {
            name: Mi[KV]
          })]
        }), (0, JV.jsxs)("div", {
          className: "PlotsPlotBannerText",
          children: [(0, JV.jsxs)("div", {
            className: "PlotsPlotBannerTitle SmallTextBold",
            children: ["own" === KV && IV("plotsGame:plotBannerYours"), "own" !== KV && null !== lV && IV("plotsGame:plotBannerOwner", {
              name: (0, Xi.g)(lV, XV)
            }), !gV && RV]
          }), gV && (0, JV.jsxs)("div", {
            className: "PlotsPlotBannerCoords SmallTextLight",
            children: [RV, "shared" === KV && (0, JV.jsx)("span", {
              className: "PlotsPlotBannerBadge",
              children: IV("plotsGame:plotBannerShared")
            })]
          })]
        })]
      })
    }
    const Ri = function(VV, GV, FV, kV) {
      let {
        localPlayerId: iV
      } = kV;
      const KV = new RG;
      let yV = null,
        IV = null,
        dV = null,
        XV = null,
        MV = null,
        LV = null;
      const jV = [];
      return {
        onCreate: VV => {
          yV = new Gi(VV, iV);
          const GV = new XG;
          IV = new sk(VV, iV, yV, GV), dV = new NF(VV, iV), XV = new UV(VV, dV), MV = new Ik(VV, iV, IV.nextCell), LV = new zk(VV), jV.push((0, fV.Q)((0, lV.createElement)(fk, {
            hud: KV,
            guide: MV,
            tracker: GV,
            placement: dV
          }, (0, lV.createElement)(Li, {
            hud: KV
          }), (0, lV.createElement)(uV, {
            journal: XV
          }), (0, lV.createElement)(Gk, {
            placement: dV
          }), (0, lV.createElement)(li, {
            placement: dV
          })), {
            content: (0, lV.createElement)(Uk, {
              journal: XV,
              hud: KV,
              guide: MV
            })
          }))
        },
        PX: () => {
          LV.PX(), IV.PX(), dV.PX(), XV.PX()
        },
        onPlayerAttemptAltAction: (VV, GV, FV, kV, iV, lV) => {
          if (null !== lV) return void IV.holdPressOnEntity();
          const fV = void 0 === GV ? null : [GV, FV, kV];
          return IV.attemptAltAction(fV)
        },
        onPlayerClickUp: () => {
          IV.endPress()
        },
        onAfterRender: (VV, GV) => {
          dV.afterRender(GV), IV.afterRender(GV), MV.afterRender(GV)
        },
        onClose: () => {
          for (const VV of jV) VV();
          yV.dispose(), IV.dispose(), dV.dispose(), yV = null, IV = null, dV = null, XV = null, MV = null, LV = null
        },
        onReceivedMessageFromServer: (VV, GV) => {
          if ("plotsPlot" === VV) KV.receivePlot(GV);
          else if ("plotsBlueprint" === VV) {
            const VV = GV;
            IV.WX(VV), dV.WX(VV)
          } else "plotsJournal" === VV ? XV.WX(GV) : "plotsJournalOpen" === VV ? XV.openFromServer(GV) : "plotsPreviewEnd" === VV ? dV.endFromServer() : "plotsGuide" === VV ? KV.receiveGuide(GV) : "plotsGuideDone" === VV && KV.receiveGuideDone()
        }
      }
    }
  },
  65188: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => kV,
      h: () => KV,
      j: () => iV
    });
    const kV = 1 / .6;

    function iV(VV, GV, FV) {
      return {
        at: VV,
        colours: [GV, FV],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const lV = {
      kind: "smokePuff"
    };

    function fV(VV) {
      const [
        [GV, FV, kV],
        [iV, lV, fV]
      ] = VV.colours, [KV, yV] = "number" === typeof VV.alpha ? [VV.alpha, VV.alpha] : VV.alpha, IV = {
        minColor: [GV, FV, kV, KV],
        maxColor: [iV, lV, fV, yV]
      }, dV = [{
        timeFraction: 0,
        ...IV
      }];
      return VV.hold && dV.push({
        timeFraction: VV.hold,
        ...IV
      }), dV.push({
        timeFraction: 1,
        minColor: [GV, FV, kV, 0],
        maxColor: [iV, lV, fV, 0]
      }), dV
    }
    class KV {
      constructor(VV, GV, FV) {
        this.style = VV, this.capacity = GV, this.half = FV, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(VV, GV, FV) {
        var kV;
        let iV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (FV === this.lastFrame) return !1;
        if (this.lastFrame = FV, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const lV = null !== (kV = this.particles) && void 0 !== kV ? kV : this.make(VV, GV, FV);
        return lV && (lV.moveTo(GV, this.half), lV.emit(iV)), !0
      }
      make(VV, GV, FV) {
        if (FV - this.failedFrame < this.retryFrames && FV >= this.failedFrame) return null;
        const iV = VV.createParticles(function(VV, GV) {
          var FV, iV;
          return {
            texture: null !== (FV = VV.texture) && void 0 !== FV ? FV : VV.soft ? lV : "square_particle",
            capacity: GV,
            minLifeTime: VV.life[0] / kV,
            maxLifeTime: VV.life[1] / kV,
            minEmitPower: VV.power[0] * kV,
            maxEmitPower: VV.power[1] * kV,
            minSize: VV.size[0],
            maxSize: VV.size[1],
            emitRate: 0,
            gravity: [0, VV.lift * kV * kV, 0],
            dir1: [-VV.spread, 1, -VV.spread],
            dir2: [VV.spread, 1, VV.spread],
            colorGradients: VV.ramp ? (iV = VV.ramp, iV.map((VV => {
              let {
                at: GV,
                colours: [
                  [FV, kV, iV],
                  [lV, fV, KV]
                ],
                alpha: yV
              } = VV;
              return {
                timeFraction: GV,
                minColor: [FV, kV, iV, yV],
                maxColor: [lV, fV, KV, yV]
              }
            }))) : fV(VV),
            blendMode: VV.blendMode,
            shrinkFrom: VV.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: GV,
          half: this.half
        });
        return iV.isLive() ? (this.retryFrames = 0, this.particles = iV, iV) : (iV.dispose(), this.failedFrame = FV, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var VV;
        null === (VV = this.particles) || void 0 === VV || VV.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  42809: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => fV,
      g: () => KV,
      i: () => yV
    });
    const kV = new Map,
      iV = [];

    function lV() {
      for (const VV of iV) VV()
    }

    function fV(VV) {
      var GV;
      return kV.set(VV, (null !== (GV = kV.get(VV)) && void 0 !== GV ? GV : 0) + 1), lV(), () => {
        const GV = kV.get(VV) - 1;
        0 === GV ? kV.delete(VV) : kV.set(VV, GV), lV()
      }
    }

    function KV() {
      return [...kV.keys()]
    }

    function yV(VV) {
      iV.push(VV)
    }
  },
  39031: (VV, GV, FV) => {
    FV.d(GV, {
      D: () => TV,
      F: () => JV,
      I: () => EV,
      L: () => uV,
      O: () => UV,
      Q: () => rV,
      e: () => yV,
      i: () => aV,
      m: () => KV,
      n: () => CV,
      r: () => cV,
      u: () => tV,
      w: () => DV,
      z: () => mV
    });
    var kV = FV(36);
    const iV = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      lV = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      fV = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      KV = lV.filter((VV => "docsButton" !== VV)),
      yV = fV.filter((VV => "aiHelperButton" !== VV)),
      IV = "codeEditorTutorials",
      dV = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      XV = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let MV = null,
      LV = null;
    const jV = new Set,
      RV = new Set;
    let eV = null;
    const gV = new Set,
      YV = new Set;

    function wV() {
      YV.forEach((VV => {
        VV()
      }))
    }

    function oV() {
      if (!MV) {
        const VV = kV.j.getItem(IV);
        MV = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof VV && null !== VV ? VV : {}
        }
      }
      return MV
    }

    function OV(VV) {
      const GV = oV();
      GV[VV] || (MV = {
        ...GV,
        [VV]: !0
      }, kV.j.setItem(IV, MV))
    }

    function tV(VV) {
      return "docsOverview" === VV ? lV : "aiHelperOverview" === VV ? fV : LV ? iV[LV] : []
    }

    function qV(VV) {
      return ("worldCodeButton" !== VV || !oV().worldCodeIntroShown) && !gV.has(VV)
    }

    function AV(VV) {
      var GV;
      return (null === (GV = eV) || void 0 === GV ? void 0 : GV.name) === VV ? eV.stepsDone : jV
    }

    function TV(VV, GV) {
      if (! function(VV) {
          return eV ? eV.name === VV : "welcome" === VV
        }(VV) || !qV(GV) || AV(VV).has(GV)) return !1;
      if (eV) return !0;
      const FV = dV[GV];
      return FV ? !oV()[FV] || RV.has(GV) : !oV()[XV[VV]]
    }

    function cV(VV) {
      var GV;
      return null !== (GV = tV(VV).find((GV => TV(VV, GV)))) && void 0 !== GV ? GV : null
    }

    function pV(VV) {
      var GV;
      OV(XV[VV]), (null === (GV = eV) || void 0 === GV ? void 0 : GV.name) === VV && (eV = null)
    }

    function aV(VV) {
      const GV = (eV ? [eV.name] : ["welcome", "docsOverview"]).find((GV => cV(GV) === VV));
      if (!GV) return;
      AV(GV).add(VV);
      const FV = dV[VV];
      FV && (OV(FV), eV || RV.add(VV)), null === cV(GV) && pV(GV), wV()
    }

    function BV(VV, GV) {
      const FV = tV(VV),
        kV = AV(VV);
      for (let iV = FV.indexOf(GV) - 1; iV >= 0; iV--)
        if (kV.has(FV[iV]) && qV(FV[iV])) return FV[iV];
      return null
    }

    function mV(VV, GV) {
      return null !== BV(VV, GV)
    }

    function DV(VV, GV) {
      const FV = BV(VV, GV);
      FV && (AV(VV).delete(FV), wV())
    }

    function CV(VV) {
      pV(VV), "welcome" === VV && tV("welcome").forEach((VV => {
        const GV = dV[VV];
        GV && OV(GV)
      })), wV()
    }

    function UV(VV) {
      eV = {
        name: VV,
        stepsDone: new Set
      }, wV()
    }

    function JV() {
      (eV || 0 !== jV.size || 0 !== RV.size) && (eV = null, jV.clear(), RV.clear(), wV())
    }

    function EV(VV, GV) {
      const FV = GV ? VV : LV === VV ? null : LV;
      FV !== LV && (LV = FV, wV())
    }

    function uV(VV, GV) {
      gV.has(VV) === GV && (GV ? gV.delete(VV) : gV.add(VV), wV())
    }

    function rV(VV) {
      return YV.add(VV), () => {
        YV.delete(VV)
      }
    }
  },
  65751: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => fV,
      i: () => XV
    });
    var kV = FV(9799),
      iV = FV(9829),
      lV = FV(9845);
    const fV = [0, 0, 0, 1, 1, 1],
      KV = (0, iV.e)([
        [2, 0, 2, 6, 6, 6]
      ]),
      yV = (0, iV.e)([
        [3, 0, 3, 5, 5, 5]
      ]),
      IV = (0, iV.e)([
        [3, 3, 3, 5, 8, 5]
      ]),
      dV = [0, 1, 2, 3].map((VV => (0, iV.e)((0, iV.n)([
        [3, 2, 0, 5, 7, 3]
      ], VV))));

    function XV(VV) {
      const {
        fW: GV,
        model: FV,
        blockModel: iV,
        meta: XV
      } = kV.l[VV];
      return void 0 !== GV ? GV : "CentreCross" === FV ? KV : null !== iV && void 0 !== iV && iV.startsWith("torch") ? XV.halfblockPlacement === lV.e.side ? dV[XV.rot - 1] : XV.halfblockPlacement === lV.e.top ? IV : yV : fV
    }
  },
  65208: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => yV,
      d: () => KV
    });
    var kV = FV(9799),
      iV = FV(9853),
      lV = FV(9855);
    const fV = iV.o.map((VV => {
      let {
        dx: GV,
        dz: FV
      } = VV;
      return [GV, 0, FV]
    }));

    function KV(VV) {
      const GV = kV.l[VV];
      return !!GV && VV !== kV.c && !GV.model && !GV.gM && !1 !== GV.solid && !GV.fW
    }
    class yV {
      constructor(VV) {
        this.model = VV, this.reshapeOffsets = [...fV, [0, -1, 0]]
      }
      handles(VV) {
        const GV = kV.l[VV];
        return (null === GV || void 0 === GV ? void 0 : GV.model) === this.model && void 0 !== GV.attachedTop
      }
      affects(VV) {
        return this.handles(VV) || KV(VV) || (0, lV.o)(kV.l[VV])
      }
      shape(VV, GV, FV, fV, yV) {
        let IV = this.handles(VV(GV, FV + 1, fV)) ? iV.j : 0;
        return iV.o.forEach(((yV, dV) => {
          let {
            dx: XV,
            dz: MV
          } = yV;
          const LV = VV(GV + XV, FV, fV + MV);
          (this.handles(LV) || KV(LV) || function(VV, GV) {
            const FV = kV.l[VV];
            return (0, lV.o)(FV) && (0, lV.i)(FV.meta.rot) === (0 !== iV.o[GV].dx)
          }(LV, dV)) && (IV |= 1 << dV)
        })), (0, kV.n)((0, iV.k)(kV.l[yV].meta.rootName, IV))
      }
    }
  },
  42579: (VV, GV, FV) => {
    function kV(VV, GV) {
      return null === VV || null === GV ? VV === GV : VV[0] === GV[0] && VV[1] === GV[1] && VV[2] === GV[2]
    }

    function iV(VV) {
      return [VV[0] + .5, VV[1] + .5, VV[2] + .5]
    }
    FV.d(GV, {
      e: () => iV,
      f: () => kV
    })
  },
  42640: (VV, GV, FV) => {
    function kV(VV) {
      return VV.includes("Leaf Bed")
    }

    function iV(VV) {
      return / Bed(?: Head)?(?:\||$)/.test(VV) && !kV(VV)
    }

    function lV(VV) {
      return VV.includes(" Strongbed")
    }

    function fV(VV) {
      return kV(VV) || iV(VV) || lV(VV)
    }
    FV.d(GV, {
      b: () => fV,
      f: () => kV,
      h: () => lV,
      k: () => iV
    })
  },
  42632: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => KV
    });
    var kV = FV(42640),
      iV = FV(9799);
    let lV = null;

    function fV() {
      if (null !== lV) return lV;
      const VV = [],
        GV = [],
        FV = [],
        fV = [];
      for (const lV of Object.keys(iV.r))(0, kV.f)(lV) ? VV.push(lV) : (0, kV.k)(lV) && GV.push(lV), (0, kV.h)(lV) && FV.push(lV), (lV.includes(" Bed Head") || lV.includes(" Strongbed Head")) && fV.push(lV);
      return lV = {
        leafBeds: VV,
        woolBeds: GV,
        strongBeds: FV,
        beds: [...VV, ...GV, ...FV],
        bedHeads: fV
      }, lV
    }
    const KV = {
      get leafBeds() {
        return fV().leafBeds
      },
      get woolBeds() {
        return fV().woolBeds
      },
      get strongBeds() {
        return fV().strongBeds
      },
      get beds() {
        return fV().beds
      },
      get bedHeads() {
        return fV().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  65193: (VV, GV, FV) => {
    FV.d(GV, {
      B: () => YV,
      D: () => dV,
      G: () => wV,
      I: () => oV,
      e: () => LV,
      i: () => XV,
      m: () => MV,
      p: () => jV,
      q: () => eV,
      u: () => RV,
      y: () => gV
    });
    var kV = FV(9799),
      iV = FV(9886),
      lV = FV(9895),
      fV = FV(9904);
    let KV;

    function yV(VV, GV, FV) {
      return 64 * (VV - 1 + Number(VV === lV.m && void 0 !== FV && (0, lV.V)(GV, FV))) + GV
    }

    function IV() {
      if (KV) return KV;
      let VV = 0;
      for (const iV of Object.keys(kV.l)) VV = Math.max(VV, kV.l[iV].id);
      const GV = {
          rootOf: new Uint16Array(VV + 1),
          maskOf: new Int8Array(VV + 1).fill(-1),
          variants: new Map,
          joinableOf: new Uint8Array(VV + 1),
          fixedOf: new Uint8Array(VV + 1),
          paneAxisOf: new Uint8Array(VV + 1),
          paneRootOf: new Uint16Array(VV + 1),
          paneArmsOf: new Uint8Array(VV + 1),
          paneSheetOf: new Uint8Array(VV + 1),
          paneVariants: new Map,
          lookOf: new Uint16Array(VV + 1)
        },
        FV = (VV, FV, iV, fV, KV, IV, dV) => {
          const XV = (0, kV.n)(KV);
          GV.paneAxisOf[XV] = iV, GV.paneRootOf[XV] = VV, iV === lV.m && (GV.paneArmsOf[XV] = fV & lV.c), GV.paneSheetOf[XV] = null !== dV && void 0 !== dV ? dV : 0, GV.lookOf[XV] = FV, IV && (GV.rootOf[XV] = VV, GV.maskOf[XV] = fV, GV.joinableOf[XV] = iV === lV.m ? 0 : (0, lV.I)(iV));
          let MV = GV.paneVariants.get(VV);
          MV || (MV = [], GV.paneVariants.set(VV, MV)), MV[yV(iV, fV, dV)] = XV
        },
        IV = (VV, GV, kV, iV, fV) => {
          const KV = (0, lV.K)(kV);
          for (const yV of (0, lV.Y)(kV) ? [KV, (0, lV._)(KV)] : [(0, lV.F)(kV)]) FV(VV, GV, lV.m, kV, (0, lV.R)(iV, lV.m, kV, yV), fV, yV)
        };
      for (const fV of Object.keys(kV.l)) {
        const VV = kV.l[fV];
        if (Number.isNaN(Number(fV)) && "" === VV.meta.metaStr)
          if ((0, iV.u)(fV, kV.l)) {
            const KV = [];
            for (let FV = 0; FV <= iV.e; FV++) {
              const lV = (0, kV.n)((0, iV.t)(fV, FV));
              KV.push(lV), GV.rootOf[lV] = VV.id, GV.maskOf[lV] = FV, GV.joinableOf[lV] = iV.e, lV !== VV.id && 0 !== FV && (GV.lookOf[lV] = VV.id)
            }
            GV.variants.set(VV.id, KV);
            const yV = (0, kV.n)((0, lV.N)(fV), !0);
            if (null !== yV) {
              for (const GV of [lV.i, lV.f])
                for (const kV of (0, lV.M)(GV)) FV(yV, VV.id, GV, kV, (0, lV.R)((0, lV.N)(fV), GV, kV), !0, GV);
              for (const GV of lV.l)
                for (const FV of lV.s) IV(yV, VV.id, GV | FV, (0, lV.N)(fV), !0)
            }
          } else if ((0, lV.Z)(fV)) {
          const GV = (0, lV.N)(fV),
            iV = (0, kV.n)(GV, !0);
          if (null !== iV) {
            for (const kV of [lV.i, lV.f]) FV(iV, VV.id, kV, 0, (0, lV.ab)(GV, kV), !1, kV);
            for (const FV of lV.l) IV(iV, VV.id, FV, GV, !1)
          }
        }
      }
      for (const lV of Object.keys(kV.l)) {
        var dV;
        const VV = kV.l[lV];
        if (!Number.isNaN(Number(lV)) || !0 !== VV.connectedTexture || !((0, fV.v)(lV) in kV.l)) continue;
        const FV = (0, fV.p)(null !== (dV = VV.texturePerSide) && void 0 !== dV ? dV : []),
          KV = [];
        for (let yV = 0; yV < 16; yV++) {
          const IV = (0, fV.s)(FV, yV),
            dV = (0, kV.n)((0, fV.y)(lV, IV, FV));
          KV[IV] = dV, GV.rootOf[dV] = VV.id, GV.maskOf[dV] = IV, GV.joinableOf[dV] = iV.e & ~FV, GV.fixedOf[dV] = FV
        }
        GV.variants.set(VV.id, KV)
      }
      return KV = GV, GV
    }

    function dV(VV) {
      return IV().rootOf[VV] || void 0
    }

    function XV(VV) {
      var GV;
      return null !== (GV = IV().maskOf[VV]) && void 0 !== GV ? GV : -1
    }

    function MV(VV) {
      var GV;
      return null !== (GV = IV().joinableOf[VV]) && void 0 !== GV ? GV : 0
    }

    function LV(VV) {
      var GV;
      return null !== (GV = IV().fixedOf[VV]) && void 0 !== GV ? GV : 0
    }

    function jV(VV) {
      var GV;
      return null !== (GV = IV().paneAxisOf[VV]) && void 0 !== GV ? GV : 0
    }

    function RV(VV) {
      return IV().paneRootOf[VV] || void 0
    }

    function eV(VV) {
      var GV;
      return null !== (GV = IV().paneArmsOf[VV]) && void 0 !== GV ? GV : 0
    }

    function gV(VV) {
      return IV().paneSheetOf[VV] || void 0
    }

    function YV(VV, GV, FV, kV) {
      var iV;
      if (GV === lV.m && (0, lV.Y)(FV) && void 0 === kV) throw new Error(`The L of ${VV} with joins ${FV} needs its sheet`);
      const fV = 0 === (FV & ~(GV === lV.m ? 63 : (0, lV.I)(GV))) ? null === (iV = IV().paneVariants.get(VV)) || void 0 === iV ? void 0 : iV[yV(GV, FV, kV)] : void 0;
      if (void 0 === fV) throw new Error(`No glass pane variant of ${VV} across ${GV} with joins ${FV}`);
      return fV
    }

    function wV(VV, GV) {
      const FV = dV(VV),
        kV = jV(VV);
      if (void 0 === FV) throw new Error(`${VV} is no connected glass`);
      return 0 === kV ? function(VV, GV) {
        var FV;
        const kV = null === (FV = IV().variants.get(VV)) || void 0 === FV ? void 0 : FV[GV];
        if (void 0 === kV) throw new Error(`No connected glass variant of ${VV} with joins ${GV}`);
        return kV
      }(FV, GV) : YV(FV, kV, GV, gV(VV))
    }

    function oV(VV, GV) {
      const FV = dV(VV),
        kV = jV(VV);
      return void 0 !== FV && kV !== lV.m && dV(GV) === FV && jV(GV) === kV
    }
  },
  65695: VV => {
    VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);