export const id = 28;
export const ids = [28];
export const modules = {
  38560: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => hE,
      d: () => bE,
      f: () => HE,
      j: () => ME
    });
    var uE = XE(1392),
      OE = XE.n(uE),
      pE = XE(86),
      lE = XE(105),
      UE = XE(1870),
      DE = XE(1991),
      qE = XE(1865),
      CE = XE(1623),
      IE = XE(1530),
      cE = XE(38564),
      LE = XE(1412);

    function ME(EE) {
      const [mE, XE] = (0, pE.useState)((() => (0, cE.p)(EE)));
      return (0, pE.useEffect)((() => (XE((0, cE.p)(EE)), (0, cE.H)((() => {
        XE((0, cE.p)(EE))
      })))), [EE]), mE
    }

    function eE(EE, mE) {
      "function" === typeof EE ? EE(mE) : EE && (EE.current = mE)
    }

    function AE(EE) {
      let {
        tutorial: mE,
        step: XE,
        enabled: uE = !0
      } = EE;
      const OE = ME(mE);
      return uE && OE === XE
    }

    function PE(EE, mE) {
      const XE = (0, cE.s)(EE),
        uE = XE.indexOf(mE);
      return !XE.slice(uE + 1).some((mE => (0, cE.y)(EE, mE)))
    }

    function oE(EE, mE, XE, uE) {
      let {
        tutorial: OE,
        step: pE,
        waitForClick: lE = !1,
        onPrevious: UE
      } = EE;
      const DE = mE && (0, cE.v)(OE, pE),
        qE = mE && !PE(OE, pE),
        IE = lE ? uE : XE;
      let LE = null;
      DE ? LE = () => {
        null === UE || void 0 === UE || UE(), (0, cE.t)(OE, pE)
      } : qE && (LE = () => {
        (0, cE.l)(OE)
      }), (0, CE.q)("popup", null !== IE && void 0 !== IE ? IE : XE, LE, mE && null !== IE, null, DE ? void 0 : "controller:menusSkipTutorial")
    }

    function JE(EE) {
      let {
        tutorial: mE,
        step: XE,
        text: uE,
        waitForClick: OE = !1,
        onPrevious: pE
      } = EE;
      const {
        t: lE
      } = (0, IE.F)(), UE = PE(mE, XE);
      return (0, LE.jsxs)(LE.Fragment, {
        children: [(0, LE.jsx)("div", {
          className: "TutorialStepText",
          children: uE
        }), (0, LE.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, cE.v)(mE, XE) && (0, LE.jsx)(DE.j, {
            className: "TutorialStepButton",
            onClick: () => {
              null === pE || void 0 === pE || pE(), (0, cE.t)(mE, XE)
            },
            children: lE("tutorial:back")
          }), !OE && (0, LE.jsx)(DE.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, cE.f)(XE)
            },
            padDefaultFocus: !0,
            children: lE(UE ? "tutorial:done" : "tutorial:next")
          }), !UE && (0, LE.jsx)(DE.j, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, cE.l)(mE)
            },
            children: lE("tutorial:skip")
          })]
        })]
      })
    }
    const TE = 6;

    function yE(EE) {
      let {
        rect: mE,
        margin: XE
      } = EE;
      const uE = Math.max(0, mE.top - XE),
        OE = mE.bottom + XE,
        pE = Math.max(0, mE.left - XE),
        lE = mE.right + XE;
      return (0, LE.jsxs)(LE.Fragment, {
        children: [(0, LE.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: uE
          }
        }), (0, LE.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: OE,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, LE.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: uE,
            left: 0,
            width: pE,
            height: OE - uE
          }
        }), (0, LE.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: uE,
            left: lE,
            right: 0,
            height: OE - uE
          }
        })]
      })
    }

    function bE(EE) {
      let {
        target: mE,
        placement: XE,
        boxRef: uE,
        className: DE,
        spotlight: CE = !0,
        spotlightMargin: IE = TE,
        children: cE
      } = EE;
      const {
        getArrowProps: ME,
        getTooltipProps: eE,
        setTooltipRef: AE,
        setTriggerRef: PE,
        update: oE
      } = (0, UE.c)({
        placement: XE,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, IE]
      });
      (0, pE.useLayoutEffect)((() => {
        PE(mE)
      }), [mE, PE]);
      const JE = function(EE, mE) {
        const [XE, uE] = (0, pE.useState)(null);
        return (0, pE.useEffect)((() => {
          if (!mE || !EE) return void uE(null);
          let XE = 0,
            OE = null;
          const pE = () => {
            const mE = EE.getBoundingClientRect();
            OE && mE.left === OE.left && mE.top === OE.top && mE.width === OE.width && mE.height === OE.height || (OE = mE, uE(mE)), XE = requestAnimationFrame(pE)
          };
          return pE(), () => {
            cancelAnimationFrame(XE)
          }
        }), [EE, mE]), XE
      }(mE, CE);
      (0, pE.useEffect)((() => {
        null === oE || void 0 === oE || oE()
      }), [JE, oE]), (0, pE.useEffect)((() => {
        if (CE || !mE || !oE) return;
        const EE = new ResizeObserver((() => {
          oE()
        }));
        return EE.observe(mE), mE.parentElement && EE.observe(mE.parentElement), () => {
          EE.disconnect()
        }
      }), [mE, CE, oE]), (0, pE.useEffect)((() => {
        CE && (null === mE || void 0 === mE || mE.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [mE, CE]);
      const bE = (0, pE.useCallback)((EE => {
        AE(EE), uE && (uE.current = EE)
      }), [AE, uE]);
      return (0, lE.createPortal)((0, LE.jsxs)(LE.Fragment, {
        children: [JE && (0, LE.jsx)(yE, {
          rect: JE,
          margin: IE
        }), (0, LE.jsxs)("div", {
          ref: bE,
          ...eE({
            className: OE()("tooltip-container SmallTextLight TutorialStep", DE)
          }),
          children: [cE, (0, LE.jsx)("div", {
            ...ME({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, qE.k)())
    }
    const HE = (0, pE.forwardRef)((function(EE, mE) {
      let {
        placement: XE = "right",
        children: uE,
        ...OE
      } = EE;
      const lE = AE(OE),
        UE = (0, pE.useRef)(null),
        DE = (0, pE.useRef)(null);
      oE(OE, lE, UE, DE);
      const [qE, CE] = (0, pE.useState)(null), IE = uE.ref, cE = (0, pE.useCallback)((EE => {
        DE.current = EE, CE(EE), eE(mE, EE), eE(IE, EE)
      }), [mE, IE]);
      return (0, LE.jsxs)(LE.Fragment, {
        children: [(0, pE.cloneElement)(uE, {
          ref: cE
        }), lE && (0, LE.jsx)(bE, {
          target: qE,
          placement: XE,
          boxRef: UE,
          children: (0, LE.jsx)(JE, {
            ...OE
          })
        })]
      })
    }));

    function hE(EE) {
      const mE = AE(EE),
        XE = (0, pE.useRef)(null);
      return oE(EE, mE, XE, null), mE ? (0, lE.createPortal)((0, LE.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, LE.jsx)("div", {
          ref: XE,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, LE.jsx)(JE, {
            ...EE
          })
        })
      }), (0, qE.k)()) : null
    }
  },
  64415: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => qE,
      f: () => uE,
      g: () => UE,
      i: () => OE,
      k: () => lE
    });
    const uE = 1.001,
      OE = .501,
      pE = .025,
      lE = .75;
    const UE = .08,
      DE = 4;

    function qE() {
      const EE = OE,
        mE = pE,
        XE = EE - mE / 2,
        uE = (2 * EE - 2 * mE) / (2 * DE - 1),
        lE = [];
      for (const OE of [-XE, XE])
        for (const pE of [-XE, XE])
          for (let XE = 0; XE < DE; XE++) {
            const UE = -EE + mE + uE * (2 * XE + .5);
            lE.push([uE, mE, mE, UE, OE, pE]), lE.push([mE, uE, mE, OE, UE, pE]), lE.push([mE, mE, uE, OE, pE, UE])
          }
      for (const OE of [-XE, XE])
        for (const EE of [-XE, XE])
          for (const uE of [-XE, XE]) lE.push([mE, mE, mE, OE, EE, uE]);
      return lE
    }
  },
  64978: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => UE,
      e: () => DE,
      g: () => lE,
      h: () => qE,
      l: () => CE
    });
    var uE = XE(64986),
      OE = XE(64422);
    const pE = .35,
      lE = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      UE = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      DE = [.95, .2, .15];
    class qE {
      constructor() {
        this.groups = []
      }
      add(EE, mE, XE, OE, pE) {
        let lE = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : uE.d;
        for (const uE of this.groups)
          if (cE(uE, OE, pE)) return uE.cells.push(EE, mE, XE), void uE.boxes.push(lE);
        this.groups.push({
          rgb: OE,
          look: pE,
          cells: [EE, mE, XE],
          boxes: [lE]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class CE {
      constructor(EE) {
        this.api = EE, this.shown = []
      }
      show(EE) {
        const mE = [];
        for (const XE of EE) {
          const EE = this.shown.findIndex((EE => {
            let {
              group: mE
            } = EE;
            return cE(mE, XE.rgb, XE.look) && LE(mE, XE)
          })); - 1 === EE ? mE.push(this.build(XE)) : (mE.push(this.shown[EE]), this.shown.splice(EE, 1))
        }
        this.dispose(), this.shown = mE
      }
      dispose() {
        for (const {
            meshes: EE
          }
          of this.shown)
          for (const mE of EE) this.api.disposeGameMesh(mE);
        this.shown = []
      }
      build(EE) {
        const {
          rgb: mE,
          look: XE,
          boxes: uE
        } = EE, lE = [mE[0] + (1 - mE[0]) * pE, mE[1] + (1 - mE[1]) * pE, mE[2] + (1 - mE[2]) * pE], UE = [this.buildMesh(EE.cells, mE, XE.alpha, ((EE, mE, OE, pE) => {
          IE(EE, mE, OE, uE[pE], XE.size, !1)
        })), this.buildMesh(EE.cells, lE, XE.alpha, ((EE, mE, OE, pE) => {
          IE(EE, mE, OE, uE[pE], XE.size, !0)
        }))];
        return XE.crossed && UE.push(this.buildMesh(EE.cells, mE, .9, ((EE, mE, uE) => {
          (0, OE.i)(EE, mE, uE, XE.size + .01, .12)
        }))), {
          group: EE,
          meshes: UE
        }
      }
      buildMesh(EE, mE, XE, uE) {
        const OE = [EE[0], EE[1], EE[2]],
          pE = [],
          lE = [];
        for (let UE = 0; UE < EE.length; UE += 3) uE(pE, lE, [EE[UE] - OE[0] + .5, EE[UE + 1] - OE[1] + .5, EE[UE + 2] - OE[2] + .5], UE / 3);
        return this.api.createGameMesh({
          positions: pE,
          indices: lE
        }, {
          rgb: [mE[0], mE[1], mE[2]],
          alpha: XE
        }, OE)
      }
    }

    function IE(EE, mE, XE, uE, pE, lE) {
      for (let UE = 0; UE < uE.length; UE += 6) {
        const DE = [0, 0, 0],
          qE = [0, 0, 0];
        for (let EE = 0; EE < 3; EE++) DE[EE] = XE[EE] + ((uE[UE + EE] + uE[UE + EE + 3]) / 2 - .5) * pE, qE[EE] = (uE[UE + EE + 3] - uE[UE + EE]) * pE;
        (0, OE.d)(EE, mE, DE, qE, lE)
      }
    }

    function cE(EE, mE, XE) {
      return EE.rgb[0] === mE[0] && EE.rgb[1] === mE[1] && EE.rgb[2] === mE[2] && EE.look === XE
    }

    function LE(EE, mE) {
      if (EE.cells.length !== mE.cells.length) return !1;
      for (let XE = 0; XE < EE.cells.length; XE++)
        if (EE.cells[XE] !== mE.cells[XE]) return !1;
      return EE.boxes.every(((EE, XE) => EE === mE.boxes[XE]))
    }
  },
  64993: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      default: () => tu
    });
    const uE = [0, 90, 180, 270],
      OE = "plotsBlueprintRequest";
    var pE = XE(86),
      lE = XE(4274),
      UE = XE(25),
      DE = XE(1979),
      qE = XE(2605),
      CE = XE(1530),
      IE = XE(1392),
      cE = XE.n(IE),
      LE = XE(2200),
      ME = XE(42420),
      eE = XE(41932),
      AE = XE(1897),
      PE = XE(2778),
      oE = XE(2603),
      JE = XE(6151),
      TE = XE(2391);

    function yE() {}
    const bE = (0, pE.createContext)({
      hint: null,
      journalRef: yE,
      placementCardRef: yE,
      buildRef: yE
    });
    var HE = XE(33);
    const hE = [
        ["farm_hut", "farm_house", "farm_barn"],
        ["rusticHome_tent", "rusticHome_cabin", "rusticHome_house"],
        ["market_stand", "market_stall", "market_shop"],
        ["castle_wall", "castle_gate", "castle_tower"]
      ],
      jE = {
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
      zE = ["small", "medium", "large"].flatMap((EE => hE.flat().filter((mE => jE[mE].tier === EE))));

    function QE(EE) {
      return jE[EE]
    }
    const SE = new Map(hE.flatMap((EE => EE.slice(1).map(((mE, XE) => [mE, EE[XE]])))));

    function iE(EE) {
      var mE;
      return null !== (mE = SE.get(EE)) && void 0 !== mE ? mE : null
    }
    const sE = {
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

    function RE(EE, mE) {
      const XE = new Set(EE),
        uE = function(EE) {
          const mE = new Set(EE);
          return new Set(zE.filter((EE => {
            const XE = iE(EE);
            return null === XE || mE.has(XE)
          })))
        }(XE);
      return zE.map((EE => {
        const OE = EE === mE;
        if (XE.has(EE)) return {
          id: EE,
          active: OE,
          note: null,
          state: "completed",
          unlockedBy: null
        };
        const pE = sE[EE],
          lE = void 0 === pE || pE.firstBuild && XE.size > 0 ? null : pE.key;
        return uE.has(EE) ? {
          id: EE,
          active: OE,
          note: lE,
          state: "open",
          unlockedBy: null
        } : {
          id: EE,
          active: OE,
          note: lE,
          state: "locked",
          unlockedBy: iE(EE)
        }
      }))
    }
    const BE = "plotsJournalChanged";
    class fE {
      constructor(EE, mE) {
        this.api = EE, this.placement = mE, this.pages = null, this.openRequested = null, this.openedOffered = !1, this.reported = new Set, this.onOpened = () => {
          this.placement.stop(), this.AI(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
        }, this.build = EE => {
          this.placement.start(EE), (0, lE.q)()
        }, this.putAway = () => {
          this.api.sendMessageToServer(OE, {
            plotsBlueprintAction: "plotsCancel"
          })
        }
      }
      getPages() {
        return this.pages
      }
      RI(EE) {
        let [, mE, XE] = EE;
        this.pages = RE(mE, XE), HE.n.DI(BE, this.pages, !0)
      }
      openFromServer(EE) {
        let [, mE] = EE;
        this.openRequested = mE, this.KI()
      }
      KI() {
        const EE = this.openRequested;
        null === EE || UE.e.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, LE.v)() || (0, TE.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = EE, (0, lE.E)()))
      }
      AI(EE) {
        this.reported.has(EE) || (this.reported.add(EE), this.api.sendMessageToServer(OE, {
          plotsBlueprintAction: "plotsReport",
          plotsReportStep: EE
        }))
      }
    }
    var KE = XE(1412);
    const gE = "KeyJ";

    function WE(EE) {
      let {
        journal: mE
      } = EE;
      const XE = (0, DE.f)(BE, mE.getPages()),
        {
          isTouchScreen: uE
        } = (0, UE.m)(["isTouchScreen"]),
        {
          t: OE
        } = (0, CE.F)(),
        qE = (0, pE.useContext)(bE),
        IE = null !== XE;
      return (0, pE.useEffect)((() => IE ? (0, ME.b)(gE) : void 0), [IE]), (0, JE.e)((EE => IE && EE.code === gE && !EE.repeat && !(0, TE.isTypingInInput)()), (EE => {
        (0, LE.Z)(EE, !0, lE.E)
      })), null === XE ? null : (0, KE.jsx)(eE.g, {
        placement: "topRight",
        children: (0, KE.jsx)("div", {
          className: "PlotsJournalButtonContainer",
          children: (0, KE.jsxs)("button", {
            ref: qE.journalRef,
            type: "button",
            className: cE()("PlotsJournalButton SmallTextBold", {
              Touch: uE
            }),
            onClick: lE.E,
            children: [(0, KE.jsx)("span", {
              className: "PlotsJournalButtonIcon",
              children: (0, KE.jsx)(PE.e, {
                itemName: "Book",
                amount: 0
              })
            }), OE("plotsGame:journalButton"), !uE && (0, KE.jsx)(oE.c, {
              className: "PlotsJournalButtonKey",
              keyCode: gE
            }), "openJournal" === qE.hint && (0, KE.jsx)(AE.d, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon HandLeftAnim PlotsJournalButtonHand"
            })]
          })
        })
      })
    }
    var xE = XE(9704);
    const NE = [0, 90, 180, 270],
      FE = /^(meta\|rot\d)\|([lrud]+)$/,
      wE = "nesw",
      GE = /^meta\|([nesw]*)\|?(Stacked)?$/,
      vE = function(EE) {
        const mE = new WeakMap;
        return (XE, uE) => {
          let OE = mE.get(XE);
          return void 0 === OE && (OE = EE(XE, uE), mE.set(XE, OE)), OE
        }
      }((EE => new nE(EE)));
    class nE {
      constructor(EE) {
        this.blockMetadata = EE, this.blockIdMappings = new Map, this.maxBlockId = void 0;
        const mE = new Set(Object.keys(EE).map((mE => EE[mE].id)));
        mE.add(0), this.maxBlockId = Math.max(...mE)
      }
      static
      for (EE) {
        return vE(EE)
      }
      getBlockIdMapping(EE, mE) {
        const XE = this.getBlockIdMappingKey(EE, mE);
        let uE = this.blockIdMappings.get(XE);
        return void 0 === uE && NE.includes(EE) && (uE = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, EE, mE), this.blockIdMappings.set(XE, uE)), uE
      }
      turnBlockId(EE, mE, XE) {
        return this.mapBlockId(this.blockMetadata[EE], mE, this.getRotationMapping(mE, XE), XE)
      }
      getBlockIdMappingKey(EE, mE) {
        return `r${EE}|m${Number(mE)}`
      }
      createBlockIdMapping(EE, mE, XE, uE) {
        const OE = new Uint16Array(mE + 1),
          pE = this.getRotationMapping(XE, uE);
        for (const lE in EE) {
          const mE = EE[lE];
          OE[mE.id] = this.mapBlockId(mE, XE, pE, uE)
        }
        return OE
      }
      getRotationMapping(EE, mE) {
        const XE = Math.round(EE / 90),
          uE = new Uint8Array(4);
        for (let OE = 0; OE < 4; OE++) uE[OE] = (4 + OE - XE) % 4;
        if (mE) {
          let EE = uE[0];
          uE[0] = uE[1], uE[1] = EE, EE = uE[2], uE[2] = uE[3], uE[3] = EE
        }
        return uE
      }
      mapBlockId(EE, mE, XE, uE) {
        var OE;
        const {
          blockMetadata: pE
        } = this, lE = Math.round(mE / 90), {
          id: UE,
          meta: DE
        } = EE, {
          rot: qE,
          rootName: CE,
          metaStr: IE
        } = DE;
        let cE;
        const [, LE, ME] = null !== (OE = GE.exec(IE)) && void 0 !== OE ? OE : [];
        if (void 0 !== LE) {
          var eE, AE;
          cE = null !== (eE = null === (AE = pE[`${CE}|meta|${[wE.split("").filter(((EE,mE)=>LE.split("").some((EE=>{const XE=wE.indexOf(EE);return((uE?3-XE:XE)+lE)%4===mE})))).join(""),ME].filter(Boolean).join("|")}`]) || void 0 === AE ? void 0 : AE.id) && void 0 !== eE ? eE : UE
        } else if (null === qE) cE = UE;
        else {
          var PE, oE, JE;
          const EE = XE[qE - 1] + 1;
          let mE = IE.replace(`rot${qE}`, `rot${EE}`);
          uE && DE.stairsCorner && (mE = mE.replace(/(Left|Right)$/, (EE => "Left" === EE ? "Right" : "Left"))), uE && "Chest" === CE && (mE = mE.replace(/\|(left|right)$/, ((EE, mE) => "left" === mE ? "|right" : "|left"))), uE && "door" === (null === (PE = pE[CE]) || void 0 === PE ? void 0 : PE.model) && (mE = mE.endsWith("|right") ? mE.slice(0, -6) : `${mE}|right`);
          const OE = FE.exec(mE);
          if (uE && null !== OE) {
            const EE = "lrud".split("").filter((EE => OE[2].includes("l" === EE ? "r" : "r" === EE ? "l" : EE)));
            mE = `${OE[1]}|${EE.join("")}`
          }
          const lE = `${CE}|${mE}`;
          if (cE = null !== (oE = null === (JE = pE[lE]) || void 0 === JE ? void 0 : JE.id) && void 0 !== oE ? oE : null, null === cE) {
            const EE = pE[CE];
            cE = EE.rootMetaDesc === lE ? EE.id : UE
          }
        }
        return cE
      }
    }

    function VE(EE, mE, XE) {
      let {
        xRotationMappedOrigin: uE,
        shouldSwapXZ: OE
      } = XE;
      const pE = OE ? mE : EE;
      return null === uE ? pE : uE - pE
    }

    function YE(EE, mE, XE) {
      let {
        zRotationMappedOrigin: uE,
        shouldSwapXZ: OE
      } = XE;
      const pE = OE ? EE : mE;
      return null === uE ? pE : uE - pE
    }
    const kE = {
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
      rE = new Map;

    function ZE(EE, mE) {
      const XE = `${EE}|${mE}`;
      let uE = rE.get(XE);
      if (void 0 === uE) {
        const {
          size: OE,
          palette: pE,
          layers: lE
        } = kE[EE], UE = 90 === mE || 270 === mE, [DE, qE] = UE ? [OE[2], OE[0]] : [OE[0], OE[2]], CE = function(EE, mE, XE) {
          let uE = null,
            OE = null,
            pE = !1;
          switch (EE) {
            case 0:
              break;
            case 90:
              uE = mE - 1, pE = !0;
              break;
            case 180:
              uE = mE - 1, OE = XE - 1;
              break;
            case 270:
              OE = XE - 1, pE = !0;
              break;
            default:
              throw new Error(`Invalid rotation: ${EE}`)
          }
          return {
            xRotationMappedOrigin: uE,
            zRotationMappedOrigin: OE,
            shouldSwapXZ: pE
          }
        }(mE, DE, qE), IE = nE.for(xE.f), cE = pE.map((EE => (0, xE.d)(IE.turnBlockId((0, xE.j)(EE), mE, !1)))), LE = [];
        lE.forEach(((EE, mE) => {
          EE.split(" ").forEach(((EE, XE) => {
            for (let uE = 0; uE < EE.length; uE++)
              if ("." !== EE[uE]) {
                const OE = [VE(uE, XE, CE), mE, YE(uE, XE, CE)];
                LE.push({
                  offset: OE,
                  block: cE[EE.charCodeAt(uE) - "a".charCodeAt(0)]
                })
              }
          }))
        })), uE = {
          size: [DE, OE[1], qE],
          cells: LE
        }, rE.set(XE, uE)
      }
      return uE
    }
    const dE = "plotsBuildProgressChanged",
      aE = new Map;

    function tE(EE, mE, XE) {
      let uE = 0,
        OE = 0;
      return function(EE) {
        let mE = aE.get(EE);
        if (void 0 === mE) {
          const uE = [];
          for (const {
              offset: mE
            }
            of ZE(EE, 0).cells) {
            var XE;
            uE[mE[1]] = (null !== (XE = uE[mE[1]]) && void 0 !== XE ? XE : 0) + 1
          }
          mE = uE, aE.set(EE, mE)
        }
        return mE
      }(EE).forEach(((EE, XE) => {
        uE += EE, XE > mE && (OE += EE)
      })), {
        id: EE,
        filled: uE - OE - XE,
        total: uE
      }
    }
    class Em {
      constructor() {
        this.shown = null, this.topOpen = 0, this.progress = null
      }
      get() {
        return this.progress
      }
      show(EE) {
        this.shown = EE, this.topOpen = 0, null === EE && this.DI(null)
      }
      update(EE, mE, XE) {
        const uE = this.shown;
        null !== uE && (EE >= mE && (this.topOpen = XE), this.DI(tE(uE.id, mE - uE.y, EE >= mE ? XE : this.topOpen + XE)))
      }
      DI(EE) {
        const mE = this.progress;
        (null === EE || void 0 === EE ? void 0 : EE.id) === (null === mE || void 0 === mE ? void 0 : mE.id) && (null === EE || void 0 === EE ? void 0 : EE.filled) === (null === mE || void 0 === mE ? void 0 : mE.filled) && (null === EE || void 0 === EE ? void 0 : EE.total) === (null === mE || void 0 === mE ? void 0 : mE.total) || (this.progress = EE, HE.n.DI(dE, EE, !0))
      }
    }
    const mm = "plotsPlotChanged",
      Xm = "plotsGuideChanged",
      um = "plotsGuideDone";
    class Om {
      constructor() {
        this.plot = ["none"], this.guide = ["none"]
      }
      getPlot() {
        return this.plot
      }
      receivePlot(EE) {
        this.plot = EE, HE.n.DI(mm, EE, !0)
      }
      getGuide() {
        return this.guide
      }
      receiveGuide(EE) {
        this.guide = EE, HE.n.DI(Xm, EE, !0)
      }
      receiveGuideDone() {
        HE.n.DI(um, void 0, !0)
      }
    }
    var pm = XE(1623),
      lm = XE(64924),
      Um = XE(38560),
      Dm = XE(2015);

    function qm(EE) {
      let {
        onSkip: mE,
        className: XE
      } = EE;
      const {
        t: uE
      } = (0, CE.F)();
      return (0, KE.jsx)("button", {
        type: "button",
        className: cE()("PlotsGuideSkipButton", XE),
        ...(0, Dm.c)(mE, "pointerup"),
        children: uE("tutorial:skip")
      })
    }

    function Cm(EE) {
      let {
        target: mE,
        placement: XE,
        spotlight: uE = null,
        children: OE
      } = EE;
      const {
        t: lE
      } = (0, CE.F)(), UE = (0, pE.useRef)(mE);
      return UE.current = mE, (0, pm.q)("popup", UE, null === uE ? null : uE.onSkip, null !== uE, null, "controller:menusSkipTutorial"), (0, KE.jsxs)(Um.d, {
        target: mE,
        placement: XE,
        className: cE()("PlotsGuideBubble", {
          Passive: null === uE
        }),
        spotlight: null !== uE,
        spotlightMargin: 30,
        children: [(0, KE.jsxs)("div", {
          className: "PlotsGuideBubbleHeader",
          children: [(0, KE.jsx)("img", {
            className: "PlotsGuideBubblePortrait",
            src: lm,
            alt: "",
            draggable: !1
          }), (0, KE.jsx)("span", {
            className: "PlotsGuideBubbleSpeaker",
            children: lE("plotsGame:maverickName")
          }), null !== uE && (0, KE.jsx)(qm, {
            onSkip: uE.onSkip
          })]
        }), (0, KE.jsx)("p", {
          className: "PlotsGuideBubbleText",
          children: OE
        })]
      })
    }

    function Im(EE) {
      let {
        className: mE,
        icon: XE,
        title: uE,
        children: OE
      } = EE;
      return (0, KE.jsxs)("div", {
        className: cE()("PlotsCard", mE),
        role: "status",
        "data-passing-over-row": "",
        children: [(0, KE.jsx)("span", {
          className: "PlotsCardIcon",
          children: (0, KE.jsx)(AE.d, {
            name: XE
          })
        }), (0, KE.jsxs)("div", {
          className: "PlotsCardBody",
          children: [(0, KE.jsx)("div", {
            className: "PlotsCardTitle SmallTextBold",
            children: uE
          }), OE]
        })]
      })
    }

    function cm(EE) {
      let {
        progress: mE,
        goal: XE
      } = EE;
      const uE = Math.min(mE, XE);
      return (0, KE.jsxs)("div", {
        className: "PlotsProgress",
        children: [(0, KE.jsx)("div", {
          className: "PlotsProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": XE,
          "aria-valuenow": uE,
          children: (0, KE.jsx)("div", {
            className: "PlotsProgressBarFill",
            style: {
              transform: `scaleX(${uE/XE})`
            }
          })
        }), (0, KE.jsxs)("span", {
          className: "PlotsProgressCount",
          children: [uE, "/", XE]
        })]
      })
    }

    function Lm(EE) {
      let {
        progress: mE,
        guide: XE
      } = EE;
      const {
        t: uE
      } = (0, CE.F)(), {
        isTouchScreen: OE
      } = (0, UE.m)(["isTouchScreen"]), pE = mE.filled < 5;
      return (0, KE.jsxs)(KE.Fragment, {
        children: [(pE || mE.total - mE.filled <= 5) && (0, KE.jsx)("div", {
          className: "PlotsGuideHandLayer",
          children: (0, KE.jsx)("div", {
            ref: XE.bindHand,
            className: "PlotsGuideHand",
            children: (0, KE.jsx)(AE.d, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon"
            })
          })
        }), (0, KE.jsx)(eE.g, {
          placement: "bottom",
          children: (0, KE.jsxs)(Im, {
            icon: "hammer",
            title: uE(QE(mE.id).displayName.translationKey),
            children: [pE && (0, KE.jsx)("div", {
              className: "PlotsCardHint SmallTextLight",
              children: OE ? uE("plotsGame:guideBuildTouch") : Mm(uE)
            }), (0, KE.jsx)(cm, {
              progress: mE.filled,
              goal: mE.total
            })]
          })
        })]
      })
    }

    function Mm(EE) {
      const mE = qE.v["alt-fire"][0];
      return "Mouse3" === mE ? EE("plotsGame:guideBuildRightClick") : EE("plotsGame:guideBuildKeys", {
        key: (0, qE.l)(mE)
      })
    }

    function em() {
      return (0, KE.jsx)("div", {
        className: "PlotsGuideDragHand",
        children: (0, KE.jsx)(AE.d, {
          name: "hand-back-point-up",
          className: "SmallTextBold TouchTutorialIcon"
        })
      })
    }
    var Am = XE(1394),
      Pm = XE(1401),
      om = XE(1649),
      Jm = XE(5356),
      Tm = XE(44831),
      ym = XE(9731);
    const bm = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0],
      [0, -1, 0]
    ];
    var Hm = XE(9750),
      hm = XE(64408),
      jm = XE(9741);
    const zm = {
      1: [0, -1],
      2: [-1, 0],
      3: [0, 1],
      4: [1, 0]
    };

    function Qm(EE) {
      let [mE, XE] = EE;
      return [-XE, mE]
    }

    function Sm(EE, mE) {
      return EE[0] === mE[0] && EE[1] === mE[1]
    }

    function im(EE, mE) {
      return EE[0] * mE[0] + EE[1] * mE[1] === 0
    }
    const sm = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];
    var Rm = XE(9775);

    function Bm(EE, mE, XE, uE, OE) {
      return mE < Rm.p || mE >= Rm.p + Rm.r || Math.floor(EE / Rm.v) === Math.floor(uE / Rm.v) && Math.floor(XE / Rm.v) === Math.floor(OE / Rm.v)
    }
    const fm = "Splitter",
      Km = "Sorting Gate",
      gm = new Set(Rm.C),
      Wm = new Set([...Rm.C, "Belt Loader", "Fast Loader", Km]),
      xm = new Set(Rm.t),
      Nm = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0],
        [0, -1, 0]
      ];

    function Fm(EE) {
      var mE, XE;
      return null !== (mE = null === (XE = xE.f[EE]) || void 0 === XE ? void 0 : XE.meta.rootName) && void 0 !== mE ? mE : ""
    }

    function wm(EE) {
      return Fm(EE) === Rm.i && (0, Rm.J)(xE.f[EE].name)
    }
    var Gm = XE(9737),
      nm = XE(9764);
    const Vm = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Ym(EE) {
      var mE, XE;
      const uE = null === (mE = xE.f[EE]) || void 0 === mE ? void 0 : mE.meta;
      return (null === uE || void 0 === uE ? void 0 : uE.rootName) !== nm.r ? null : {
        rot: null !== (XE = uE.rot) && void 0 !== XE ? XE : 1,
        half: (0, nm.f)(uE.rootName, uE.metaStr)
      }
    }

    function km(EE, mE, XE, uE) {
      return Ym(EE(mE, XE, uE))
    }

    function rm(EE, mE) {
      return null !== mE ? (0, nm.e)(nm.r, EE, mE) : 1 === EE ? nm.r : `${nm.r}|meta|rot${EE}`
    }

    function Zm(EE, mE, XE, uE, OE) {
      let {
        rot: pE,
        half: lE
      } = OE;
      const [UE, DE] = (0, nm.n)(pE, lE), qE = km(EE, mE + UE, XE, uE + DE);
      return null !== qE && qE.rot === pE && qE.half === nm.t[lE]
    }

    function dm(EE, mE, XE, uE, OE) {
      return null === OE.half || !Zm(EE, mE, XE, uE, OE)
    }
    var am = XE(9797);
    var tm = XE(64631),
      EX = XE(6265);

    function mX(EE) {
      const mE = xE.f[EE];
      if (void 0 === mE || 0 === EE) return null;
      const {
        rootName: XE,
        rot: uE,
        open: OE,
        metaStr: pE
      } = mE.meta;
      return "door" !== xE.f[XE].model || XE.startsWith("_") || null === uE || null === OE ? null : {
        root: XE,
        rot: uE,
        open: OE,
        hingeRight: (0, EX.j)(pE)
      }
    }

    function XX(EE) {
      let {
        root: mE,
        rot: XE,
        open: uE,
        hingeRight: OE
      } = EE;
      return OE ? (0, xE.j)((0, EX.o)(mE, XE, uE)) : 1 !== XE || uE ? (0, xE.j)(`${mE}|meta|rot${XE}|${uE?"open":"closed"}`) : (0, xE.j)(mE)
    }
    const uX = [new class {
      constructor() {
        this.reshapeOffsets = sm
      }
      handles(EE) {
        var mE;
        return "Stairs" === (null === (mE = xE.f[EE]) || void 0 === mE ? void 0 : mE.model)
      }
      affects(EE) {
        return this.handles(EE)
      }
      shape(EE, mE, XE, uE, OE) {
        const pE = this.stairsOf(OE),
          lE = this.cornerAt(EE, mE, XE, uE, pE),
          UE = pE.half === jm.e.top ? "top" : "bot";
        return (0, xE.j)(`${xE.f[OE].meta.rootName}|meta|rot${pE.rot}|${UE}${null===lE?"":`|${lE}`}`)
      }
      stairsOf(EE) {
        const {
          rot: mE,
          halfblockPlacement: XE
        } = xE.f[EE].meta;
        return {
          rot: mE,
          half: XE
        }
      }
      stairsAt(EE, mE, XE, uE) {
        const OE = EE(mE, XE, uE);
        return this.handles(OE) ? this.stairsOf(OE) : null
      }
      cornerAt(EE, mE, XE, uE, OE) {
        let {
          rot: pE,
          half: lE
        } = OE;
        const UE = zm[pE],
          DE = OE => {
            let [UE, DE] = OE;
            const qE = this.stairsAt(EE, mE + UE, XE, uE + DE);
            return null !== qE && qE.rot === pE && qE.half === lE
          },
          qE = this.stairsAt(EE, mE + UE[0], XE, uE + UE[1]);
        if (null !== qE && qE.half === lE) {
          const EE = zm[qE.rot];
          if (im(UE, EE) && !DE([-EE[0], -EE[1]])) return Sm(EE, Qm(UE)) ? "outerLeft" : "outerRight"
        }
        const CE = this.stairsAt(EE, mE - UE[0], XE, uE - UE[1]);
        if (null !== CE && CE.half === lE) {
          const EE = zm[CE.rot];
          if (im(UE, EE) && !DE(EE)) return Sm(EE, Qm(UE)) ? "innerLeft" : "innerRight"
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = bm, this.rootIds = new Set(ym.g.map((EE => (0, xE.j)(EE))))
      }
      handles(EE) {
        var mE;
        const XE = null === (mE = xE.f[EE]) || void 0 === mE ? void 0 : mE.meta;
        return void 0 !== XE && this.rootIds.has(XE.rootId)
      }
      affects(EE) {
        return this.handles(EE)
      }
      placedBy(EE) {
        return xE.f[EE].meta.rootName === ym.n ? null : ym.n
      }
      shape(EE, mE, XE, uE, OE) {
        const {
          rootId: pE,
          rootName: lE,
          rot: UE
        } = xE.f[OE].meta;
        let DE = 0;
        return ym.v[UE].forEach(((OE, lE) => {
          var qE;
          let [CE, IE, cE] = OE;
          const LE = null === (qE = xE.f[EE(mE + CE, XE + IE, uE + cE)]) || void 0 === qE ? void 0 : qE.meta;
          (null === LE || void 0 === LE ? void 0 : LE.rootId) === pE && LE.rot === UE && (DE |= 1 << lE)
        })), (0, xE.j)((0, ym.d)(lE, UE, DE))
      }
    }, ...Hm.e.map((EE => new hm.c(EE))), new class {
      constructor() {
        this.reshapeOffsets = Nm
      }
      handles(EE) {
        const mE = Fm(EE);
        return gm.has(mE) || mE === Rm.i
      }
      affects(EE) {
        const mE = Fm(EE);
        return Wm.has(mE) || xm.has(mE) || mE === fm || mE === Rm.i || void 0 !== Rm.d[mE]
      }
      shape(EE, mE, XE, uE, OE, pE) {
        const {
          rootName: lE,
          rot: UE
        } = xE.f[OE].meta;
        return lE === Rm.i ? pE ? OE : function(EE, mE, XE, uE, OE) {
          const [pE, lE] = Rm.e[OE - 1];
          for (let UE = 1; UE <= Rm.z; UE++) {
            const [DE, qE] = [mE - pE * UE, uE - lE * UE], CE = EE(DE, XE, qE);
            if (Fm(CE) === Rm.i && xE.f[CE].meta.rot === OE && Bm(mE, XE, uE, DE, qE)) return (0, xE.j)((0, Rm.S)(OE, !wm(CE)))
          }
          return (0, xE.j)((0, Rm.S)(OE, !1))
        }(EE, mE, XE, uE, UE) : (0, xE.j)((0, Rm.E)(lE, UE, function(EE, mE, XE, uE, OE) {
          const [pE, lE] = Rm.e[OE - 1], UE = (OE, pE) => function(EE, mE, XE) {
            var uE;
            const OE = null === (uE = xE.f[EE]) || void 0 === uE ? void 0 : uE.meta;
            if (!OE) return !1;
            const pE = OE.rootName,
              lE = Wm.has(pE) || wm(EE);
            if (!lE && !xm.has(pE) && pE !== fm) return !1;
            const [UE, DE] = Rm.e[OE.rot - 1];
            if (lE && UE === -mE && DE === -XE) return !0;
            if (xm.has(pE)) return UE === mE && DE === XE;
            const qE = xE.f[EE].name;
            return (pE === fm ? (0, Rm.O)(qE, UE, DE) : pE === Km ? [(0, Rm.F)(qE, UE, DE)] : []).some((EE => {
              let [uE, OE] = EE;
              return uE === -mE && OE === -XE
            }))
          }(EE(mE + OE, XE, uE + pE), OE, pE), DE = EE(mE - pE, XE, uE - lE), qE = Fm(DE) === fm && xE.f[DE].meta.rot === OE, CE = 1 === Rm.d[Fm(EE(mE, XE - 1, uE))] || -1 === Rm.d[Fm(EE(mE, XE + 1, uE))];
          if (CE || qE || UE(-pE, -lE)) return null;
          const IE = UE(-lE, pE),
            cE = UE(lE, -pE);
          if (IE === cE) return null;
          return IE ? "turnLeft" : "turnRight"
        }(EE, mE, XE, uE, UE)))
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = Vm, this.rootId = (0, xE.j)(nm.r)
      }
      handles(EE) {
        var mE;
        return (null === (mE = xE.f[EE]) || void 0 === mE ? void 0 : mE.meta.rootId) === this.rootId
      }
      affects(EE) {
        return this.handles(EE)
      }
      shape(EE, mE, XE, uE, OE, pE, lE) {
        const UE = Ym(OE);
        return pE ? (0, xE.j)(rm(UE.rot, this.reshapedHalf(EE, mE, XE, uE, UE))) : (0, xE.j)(rm(UE.rot, lE ? null : this.placedHalf(EE, mE, XE, uE, UE.rot)))
      }
      placedHalf(EE, mE, XE, uE, OE) {
        const [pE, lE] = Gm.c[OE];
        for (const [UE, DE] of [
            ["right", 1],
            ["left", -1]
          ]) {
          const qE = mE + DE * pE,
            CE = uE + DE * lE,
            IE = km(EE, qE, XE, CE);
          if (null !== IE && IE.rot === OE && dm(EE, qE, XE, CE, IE)) return UE
        }
        return null
      }
      reshapedHalf(EE, mE, XE, uE, OE) {
        if (null !== OE.half && Zm(EE, mE, XE, uE, OE)) return OE.half;
        for (const pE of ["right", "left"]) {
          const [lE, UE] = (0, nm.n)(OE.rot, pE), DE = km(EE, mE + lE, XE, uE + UE);
          if (null !== DE && DE.rot === OE.rot && DE.half === nm.t[pE]) return pE
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = []
      }
      handles(EE) {
        var mE;
        const XE = null === (mE = xE.f[EE]) || void 0 === mE ? void 0 : mE.meta;
        return void 0 !== XE && (0, am.i)(XE.rootName, xE.f)
      }
      affects() {
        return !1
      }
      shape(EE, mE, XE, uE, OE, pE, lE) {
        if (pE) return OE;
        const {
          rootId: UE,
          rootName: DE
        } = xE.f[OE].meta;
        return lE ? (0, xE.j)((0, am.m)(DE)) : UE
      }
    }, new tm.d, new class {
      constructor() {
        this.reshapeOffsets = []
      }
      handles(EE) {
        return null !== mX(EE)
      }
      affects() {
        return !1
      }
      shape(EE, mE, XE, uE, OE, pE, lE) {
        const UE = mX(OE);
        if (pE || null === UE) return OE;
        const [DE, qE] = Gm.c[UE.rot], CE = mX(EE(mE + DE, XE, uE + qE)), IE = !lE && null !== CE && CE.root === UE.root && CE.rot === UE.rot && !CE.hingeRight;
        return XX({
          ...UE,
          hingeRight: IE
        })
      }
    }];

    function OX(EE) {
      for (const uE of uX) {
        var mE, XE;
        if (uE.handles(EE)) return null !== (mE = null === (XE = uE.placedBy) || void 0 === XE ? void 0 : XE.call(uE, EE)) && void 0 !== mE ? mE : null
      }
      return null
    }
    const pX = ["Chest", "Loot Chest", "Moonstone Chest"],
      lX = [{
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

    function UX(EE) {
      return lX.find((mE => mE.exactMatch ? EE === mE.name : EE.includes(mE.name)))
    }
    var DX = XE(42244),
      qX = XE(460),
      CX = XE(53585);
    const IX = new Map([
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
      cX = [...DX.b.blockRemoveActionRoots, ...pX, ...ym.g, "Board", "Code Block", "Custom Lobby Block"],
      LX = /^(open|closed|(inner|outer)(Left|Right)|Stacked|books\d+|Roots|\w*GrassRoots|Growing|FreshlyGrown|empty|full|Lit)$/;
    let MX = null;

    function eX() {
      return MX ??= function() {
        const EE = AX(),
          mE = Math.max(...EE.map((EE => xE.f[EE].id))) + 1,
          XE = new Int32Array(mE),
          uE = new Int32Array(mE),
          OE = new Uint8Array(mE).fill(1),
          pE = new Uint8Array(mE),
          lE = new Uint8Array(mE),
          UE = new Array(mE).fill("Air"),
          DE = new Map,
          qE = EE => {
            let mE = DE.get(EE);
            return void 0 === mE && (mE = DE.size + 1, DE.set(EE, mE)), mE
          },
          CE = new Set(cX);
        for (const cE of EE) {
          var IE;
          const {
            id: EE,
            meta: mE,
            altActionable: DE,
            canBePlacedOver: LE
          } = xE.f[cE];
          XE[EE] = qE(PX(cE));
          const ME = mE.stairsCorner;
          if (null === ME) uE[EE] = XE[EE];
          else {
            const XE = ME.endsWith("Right");
            uE[EE] = qE(`${mE.rootName}|rot${XE?mE.rot%4+1:mE.rot}|${mE.halfblockPlacement}|${ME.replace("Right","Left")}`)
          }
          OE[EE] = LE ? 1 : 0, pE[EE] = DE || null !== mE.open || cE in CX.c || CE.has(mE.rootName) || void 0 !== UX(mE.rootName) ? 1 : 0;
          const {
            rootName: eE
          } = mE;
          lE[EE] = null !== mE.open || pX.includes(eE) || eE.includes("Bookshelf") || eE.includes("Mailbox") ? 1 : 0, UE[EE] = null !== (IE = OX(EE)) && void 0 !== IE ? IE : eE
        }
        return {
          kinds: XE,
          shapes: uE,
          empty: OE,
          inUse: pE,
          ownAltActionMessage: lE,
          placingItems: UE
        }
      }(), MX
    }

    function AX() {
      return Object.keys(xE.f).filter((EE => xE.f[EE].name === EE))
    }

    function PX(EE) {
      var mE;
      const XE = xE.f[EE],
        {
          rootName: uE,
          rot: OE
        } = XE.meta,
        [, ...pE] = (null !== (mE = XE.rootMetaDesc) && void 0 !== mE ? mE : EE).split("|"),
        lE = pE.filter((EE => !("meta" === EE || LX.test(EE) || (0, Hm.x)(XE) && /^[nesw]+$/.test(EE) || "single" === EE && !0 === xE.f[uE].connectedTexture || ym.g.includes(uE) && /^[lrud]+$/.test(EE) || qX.q.includes(uE) && /^(left|right)$/.test(EE))));
      return [uE, ...lE].map((EE => "fenceGate" === XE.model && EE === `rot${OE}` ? "rot" + ((OE - 1) % 2 + 1) : EE)).join("|")
    }

    function oX(EE, mE) {
      const {
        kinds: XE,
        shapes: uE
      } = eX();
      return XE[EE] === XE[mE] || uE[EE] === uE[mE]
    }

    function JX(EE) {
      return 1 === eX().empty[EE]
    }

    function TX(EE) {
      return eX().placingItems[EE]
    }

    function yX(EE) {
      return IX.get(xE.f[EE].meta.rootName)
    }
    var bX = XE(64986),
      HX = XE(939);
    class hX {
      constructor(EE) {
        this.api = EE, this.chunks = [], this.versions = [], this.lastCheckMs = -1 / 0
      }
      watch(EE) {
        const mE = HX.f.hI;
        this.chunks = [];
        for (let XE = 0; XE < EE.length; XE += 3) {
          const uE = Math.floor(EE[XE] / mE),
            OE = Math.floor(EE[XE + 1] / mE),
            pE = Math.floor(EE[XE + 2] / mE);
          this.watches(uE, OE, pE) || this.chunks.push(uE, OE, pE)
        }
        this.versions = [], this.lastCheckMs = -1 / 0, this.changed()
      }
      changed() {
        const EE = performance.now();
        if (EE - this.lastCheckMs < 100) return !1;
        this.lastCheckMs = EE;
        let mE = !1;
        for (let XE = 0; XE < this.chunks.length; XE += 3) {
          const EE = this.api.getChunkVersion(this.chunks[XE], this.chunks[XE + 1], this.chunks[XE + 2]);
          this.versions[XE / 3] !== EE && (this.versions[XE / 3] = EE, mE = !0)
        }
        return mE
      }
      watches(EE, mE, XE) {
        for (let uE = 0; uE < this.chunks.length; uE += 3)
          if (this.chunks[uE] === EE && this.chunks[uE + 1] === mE && this.chunks[uE + 2] === XE) return !0;
        return !1
      }
    }
    var jX = XE(64978);

    function zX(EE, mE, XE, uE, OE) {
      if (!EE.isBlockInLoadedChunk(mE, uE - 6, XE) || !EE.isBlockInLoadedChunk(mE, uE + 6 + OE, XE) || !EE.canModifyBlockAt(mE, uE, XE)) return NaN;
      let pE = uE - 1;
      if (0 !== EE.getBlockId(mE, pE, XE)) {
        for (; pE < uE + 6 && 0 !== EE.getBlockId(mE, pE + 1, XE);) pE++;
        return pE
      }
      for (; pE > uE - 6;)
        if (pE--, 0 !== EE.getBlockId(mE, pE, XE)) return pE;
      return NaN
    }

    function QX(EE, mE, XE, uE, OE) {
      let pE = 0;
      for (let lE = uE + 1; lE <= uE + OE; lE++) 0 !== EE.getBlockId(mE, lE, XE) && pE++;
      return pE
    }

    function SX(EE) {
      const mE = new Map;
      for (const lE of EE) {
        var XE;
        if (Number.isNaN(lE)) return null;
        mE.set(lE, (null !== (XE = mE.get(lE)) && void 0 !== XE ? XE : 0) + 1)
      }
      let uE = NaN,
        OE = 0;
      for (const [lE, UE] of mE)(UE > OE || UE === OE && lE < uE) && (uE = lE, OE = UE);
      let pE = 0;
      for (const lE of EE) pE += Math.abs(lE - uE);
      return pE
    }

    function iX(EE, mE, XE, uE) {
      const {
        eye: OE,
        forward: pE,
        tanHalfFovX: lE,
        tanHalfFovY: UE
      } = EE, [DE, qE] = function(EE) {
        let [mE, XE, uE] = EE;
        const OE = Math.hypot(mE, uE),
          [pE, lE] = [uE / OE, -mE / OE];
        return [
          [pE, 0, lE],
          [XE * lE, uE * pE - mE * lE, -XE * pE]
        ]
      }(pE), [CE, IE] = [mE * lE, XE * UE], cE = pE[0] + CE * DE[0] + IE * qE[0], LE = pE[1] + IE * qE[1], ME = pE[2] + CE * DE[2] + IE * qE[2], eE = (uE - OE[1]) / LE;
      return eE > 0 && eE < 1 / 0 ? [OE[0] + eE * cE, OE[2] + eE * ME] : null
    }
    const sX = "plotsBlueprintPlacementChanged",
      RX = {
        size: .9,
        alpha: .2,
        crossed: !1
      };
    class BX {
      constructor(EE, mE) {
        this.api = EE, this.localPlayerId = mE, this.placing = null, this.view = null, this.camera = {
          eye: [0, 0, 0],
          forward: [0, 0, 1],
          tanHalfFovX: 1,
          tanHalfFovY: 1
        }, this.chunkWatch = void 0, this.meshes = void 0, this.start = EE => {
          var mE, XE, uE, pE;
          const lE = null !== (mE = null === (XE = this.placing) || void 0 === XE ? void 0 : XE.rotation) && void 0 !== mE ? mE : 0,
            {
              size: UE
            } = ZE(EE, lE),
            DE = this.api.Fy(this.localPlayerId),
            [qE, CE] = null !== (uE = null !== (pE = function(EE, mE, XE, uE) {
              const [OE, pE, lE] = mE, [UE, DE, qE] = [Math.floor(XE[0]), Math.floor(XE[1]), Math.floor(XE[2])], CE = 6 + Math.max(OE, lE) / 2, [IE, cE] = [Math.ceil(CE + OE / 2), Math.ceil(CE + lE / 2)], [LE, ME] = [UE - IE, qE - cE], [eE, AE] = [2 * IE + 1, 2 * cE + 1], PE = new Float64Array(eE * AE), oE = new Uint16Array(eE * AE);
              for (let HE = 0; HE < eE; HE++)
                for (let mE = 0; mE < AE; mE++) {
                  const XE = zX(EE, LE + HE, ME + mE, DE, pE);
                  PE[HE * AE + mE] = XE, Number.isNaN(XE) || (oE[HE * AE + mE] = QX(EE, LE + HE, ME + mE, XE, pE))
                }
              const JE = Math.hypot(uE[0], uE[2]),
                TE = [];
              let yE = null,
                bE = 1 / 0;
              for (let HE = 0; HE + OE <= eE; HE++)
                for (let EE = 0; EE + lE <= AE; EE++) {
                  const [mE, pE] = [LE + HE, ME + EE], [DE, IE] = [mE + OE / 2 - XE[0], pE + lE / 2 - XE[2]], cE = Math.hypot(DE, IE);
                  if (cE > CE || UE >= mE - 2 && UE < mE + OE + 2 && qE >= pE - 2 && qE < pE + lE + 2) continue;
                  TE.length = 0;
                  let eE = 0;
                  for (let XE = 0; XE < OE; XE++)
                    for (let mE = 0; mE < lE; mE++) TE.push(PE[(HE + XE) * AE + EE + mE]), eE += oE[(HE + XE) * AE + EE + mE];
                  const hE = SX(TE);
                  if (null === hE) continue;
                  const jE = cE + 3 * (hE + eE) + (1 - (0 === JE ? 1 : (DE * uE[0] + IE * uE[2]) / (cE * JE))) / 2 * 6;
                  jE < bE && (bE = jE, yE = [mE, pE])
                }
              return yE
            }(this.api, UE, DE, this.camera.forward)) && void 0 !== pE ? pE : this.cornerOnTarget(UE)) && void 0 !== uE ? uE : [Math.floor(DE[0]) + 2, Math.floor(DE[2])];
          this.placing = {
            id: EE,
            rotation: lE,
            corner: [qE, this.playerLevel(), CE],
            sent: null,
            refusals: 0,
            hover: null,
            drag: null,
            moved: !1,
            stillSinceMs: performance.now()
          }, this.update(), this.api.sendMessageToServer(OE, {
            plotsBlueprintAction: "plotsPreview"
          })
        }, this.rotate = () => {
          const {
            id: EE,
            rotation: mE,
            corner: XE
          } = this.placing, OE = uE[(uE.indexOf(mE) + 1) % uE.length], [pE, , lE] = ZE(EE, mE).size, [UE, , DE] = ZE(EE, OE).size;
          this.moveTo(XE[0] + Math.floor(pE / 2) - Math.floor(UE / 2), XE[2] + Math.floor(lE / 2) - Math.floor(DE / 2), OE)
        }, this.hoverAt = (EE, mE) => {
          this.placing.hover = [EE, mE], this.moveCentreTo(this.camera, EE, mE)
        }, this.endHover = () => {
          this.placing.hover = null
        }, this.beginDrag = (EE, mE) => {
          const XE = this.placing,
            {
              eye: uE,
              forward: OE,
              tanHalfFovX: pE,
              tanHalfFovY: lE
            } = this.camera,
            UE = {
              eye: [uE[0], uE[1], uE[2]],
              forward: [OE[0], OE[1], OE[2]],
              tanHalfFovX: pE,
              tanHalfFovY: lE
            },
            DE = XE.corner[1],
            qE = iX(UE, EE, mE, DE);
          XE.hover = null, XE.drag = qE && {
            view: UE,
            ground: qE,
            corner: [XE.corner[0], XE.corner[2]],
            level: DE
          }
        }, this.dragTo = (EE, mE) => {
          const XE = this.placing.drag,
            uE = XE && iX(XE.view, EE, mE, XE.level);
          null !== XE && null !== uE && this.moveTo(XE.corner[0] + Math.round(uE[0] - XE.ground[0]), XE.corner[1] + Math.round(uE[1] - XE.ground[1]))
        }, this.endDrag = () => {
          this.placing.drag = null
        }, this.tap = () => {
          const EE = this.view;
          EE.waiting || (EE.blocked ? this.DI({
            ...EE,
            refusals: ++this.placing.refusals
          }) : this.build())
        }, this.build = () => {
          const EE = this.placing,
            {
              id: mE,
              rotation: XE,
              corner: uE
            } = EE;
          this.api.sendMessageToServer(OE, {
            plotsBlueprintAction: "plotsPlace",
            plotsBlueprintId: mE,
            plotsCornerX: uE[0],
            plotsCornerY: uE[1],
            plotsCornerZ: uE[2],
            plotsRotation: XE
          }), EE.sent = {
            atMs: performance.now(),
            corner: [...uE],
            rotation: XE,
            timedOut: !1
          }, this.update()
        }, this.stop = () => {
          null !== this.placing && (this.close(), this.api.sendMessageToServer(OE, {
            plotsBlueprintAction: "plotsPreviewOff"
          }))
        }, this.chunkWatch = new hX(EE), this.meshes = new jX.l(EE)
      }
      getView() {
        return this.view
      }
      KI() {
        const EE = this.placing;
        null !== EE && (null !== EE.sent && !EE.sent.timedOut && performance.now() - EE.sent.atMs > Tm.d ? (EE.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(EE) || this.chunkWatch.changed() || this.view.settled !== fX(EE, this.view.blocked)) && this.update())
      }
      afterRender(EE) {
        ! function(EE, mE) {
          for (let XE = 0; XE < 3; XE++) mE.eye[XE] = EE.cameraPosition[XE], mE.forward[XE] = EE.cameraDirection[XE];
          mE.tanHalfFovX = EE.tanHalfFovX, mE.tanHalfFovY = EE.tanHalfFovY
        }(EE, this.camera);
        const mE = this.placing;
        null !== mE && null !== mE.hover && this.moveCentreTo(this.camera, mE.hover[0], mE.hover[1])
      }
      RI(EE) {
        const mE = this.placing;
        if (null === mE || null === mE.sent || "active" !== EE[0]) return;
        const {
          sent: XE
        } = mE, [, uE, OE, pE, lE, UE, DE] = EE;
        OE && uE === mE.id && DE === XE.rotation && pE === XE.corner[0] && lE === XE.corner[1] && UE === XE.corner[2] && this.close()
      }
      endFromServer() {
        null !== this.placing && this.close()
      }
      dispose() {
        this.meshes.dispose()
      }
      cornerOnTarget(EE) {
        let [mE, , XE] = EE;
        const uE = this.api.getTargetedBlock();
        if (null === uE) return null;
        const [OE, , pE] = uE.position;
        return [OE - Math.floor(mE / 2), pE - Math.floor(XE / 2)]
      }
      playerLevel() {
        var EE;
        const [mE, XE, uE] = this.api.Fy(this.localPlayerId);
        if (null !== (EE = this.api.getLocalPlayerMovement()) && void 0 !== EE && EE.onGround) return Math.ceil(XE - .01);
        const [OE, pE, lE] = [Math.floor(mE), Math.floor(XE), Math.floor(uE)];
        for (let UE = pE; UE >= pE - 2; UE--)
          if (this.api.isSolidToPlayerBlockId(this.api.getBlockId(OE, UE, lE))) return UE + 1;
        return pE
      }
      followPlayerLevel(EE) {
        if (KX(EE)) return !1;
        const mE = this.playerLevel();
        return mE !== EE.corner[1] && (EE.corner[1] = mE, !0)
      }
      moveCentreTo(EE, mE, XE) {
        const uE = this.placing,
          OE = iX(EE, mE, XE, uE.corner[1]);
        if (null !== OE) {
          const [EE, , mE] = ZE(uE.id, uE.rotation).size;
          this.moveTo(Math.round(OE[0] - EE / 2), Math.round(OE[1] - mE / 2))
        }
      }
      moveTo(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const uE = this.placing;
        if (KX(uE)) return;
        const [OE, pE, lE] = uE.corner;
        if (this.centreOnPlot(OE, lE) && !this.centreOnPlot(EE, mE, XE))
          if (this.centreOnPlot(EE, lE, XE)) mE = lE;
          else {
            if (!this.centreOnPlot(OE, mE, XE)) return;
            EE = OE
          } EE === OE && mE === lE && XE === uE.rotation || (uE.rotation = XE, uE.corner = [EE, pE, mE], uE.moved = !0, uE.stillSinceMs = performance.now(), this.update())
      }
      centreOnPlot(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const {
          id: uE,
          corner: OE
        } = this.placing, [pE, , lE] = ZE(uE, XE).size;
        return this.api.canModifyBlockAt(EE + Math.floor(pE / 2), OE[1], mE + Math.floor(lE / 2))
      }
      close() {
        this.placing = null, this.meshes.dispose(), this.DI(null)
      }
      update() {
        const {
          id: EE,
          rotation: mE,
          corner: XE,
          refusals: uE
        } = this.placing, OE = new jX.h, pE = [];
        let lE = !1,
          UE = 0;
        for (const {
            offset: IE,
            block: cE
          }
          of ZE(EE, mE).cells) {
          const [EE, mE, uE] = [XE[0] + IE[0], XE[1] + IE[1], XE[2] + IE[2]];
          pE.push(EE, mE, uE);
          const DE = !this.api.canModifyBlockAt(EE, mE, uE),
            qE = this.api.getBlockId(EE, mE, uE),
            CE = !JX(qE) && !oX(this.api.blockNameToBlockId(cE), qE);
          lE ||= DE, UE += CE ? 1 : 0, DE || CE ? OE.add(EE, mE, uE, jX.e, jX.c) : OE.add(EE, mE, uE, yX(cE), RX, (0, bX.e)(cE))
        }
        this.chunkWatch.watch(pE), this.meshes.show(OE.toArray());
        const DE = this.view,
          qE = KX(this.placing),
          CE = fX(this.placing, lE);
        (null === DE || void 0 === DE ? void 0 : DE.id) === EE && DE.blocked === lE && DE.toClear === UE && DE.waiting === qE && DE.refusals === uE && DE.settled === CE || this.DI({
          id: EE,
          blocked: lE,
          toClear: UE,
          waiting: qE,
          refusals: uE,
          settled: CE
        })
      }
      DI(EE) {
        this.view = EE, HE.n.DI(sX, EE, !0)
      }
    }

    function fX(EE, mE) {
      let {
        moved: XE,
        stillSinceMs: uE
      } = EE;
      return !mE && performance.now() - uE >= (XE ? 1500 : 6e3)
    }

    function KX(EE) {
      let {
        sent: mE
      } = EE;
      return null !== mE && !mE.timedOut
    }
    var gX = XE(7001);
    class WX {
      constructor(EE) {
        this.placement = EE, this.press = null
      }
      down(EE) {
        if (null !== this.press) return !1;
        const {
          id: mE,
          mouse: XE,
          x: uE,
          y: OE,
          atMs: pE
        } = EE;
        return this.press = {
          id: mE,
          mouse: XE,
          x: uE,
          y: OE,
          atMs: pE,
          moved: !1
        }, XE || this.placement.beginDrag(EE.ndcX, EE.ndcY), !0
      }
      move(EE) {
        const mE = this.press;
        null !== mE && mE.id === EE.id && (mE.moved ||= Math.hypot(EE.x - mE.x, EE.y - mE.y) > 8), EE.mouse ? this.placement.hoverAt(EE.ndcX, EE.ndcY) : (null === mE || void 0 === mE ? void 0 : mE.id) === EE.id && this.placement.dragTo(EE.ndcX, EE.ndcY)
      }
      up(EE) {
        const mE = this.press;
        (null === mE || void 0 === mE ? void 0 : mE.id) === EE.id && (this.move(EE), this.end(), !mE.moved && (mE.mouse || EE.atMs - mE.atMs <= 250) && this.placement.tap())
      }
      cancel(EE) {
        var mE;
        (null === (mE = this.press) || void 0 === mE ? void 0 : mE.id) === EE && this.end()
      }
      leave(EE) {
        let {
          id: mE,
          mouse: XE
        } = EE;
        XE && this.placement.endHover(), this.cancel(mE)
      }
      end() {
        this.press.mouse || this.placement.endDrag(), this.press = null
      }
    }
    const xX = "PlotsPlacementLayer";

    function NX(EE) {
      let {
        placement: mE
      } = EE;
      return null === (0, DE.f)(sX, mE.getView()) ? null : (0, KE.jsx)(FX, {
        placement: mE
      })
    }

    function FX(EE) {
      let {
        placement: mE
      } = EE;
      (0, gX.c)(!0, !0, xX);
      const XE = (0, pE.useMemo)((() => new WX(mE)), [mE]);
      return (0, KE.jsx)("div", {
        className: "PlotsPlacementLayer",
        onPointerDown: EE => {
          "mouse" === EE.pointerType && 0 !== EE.button || !XE.down(wX(EE)) || EE.currentTarget.setPointerCapture(EE.pointerId)
        },
        onPointerMove: EE => {
          XE.move(wX(EE))
        },
        onPointerUp: EE => {
          XE.up(wX(EE))
        },
        onPointerCancel: EE => {
          XE.cancel(EE.pointerId)
        },
        onLostPointerCapture: EE => {
          XE.cancel(EE.pointerId)
        },
        onPointerLeave: EE => {
          XE.leave(wX(EE))
        },
        "aria-hidden": !0
      })
    }

    function wX(EE) {
      const {
        left: mE,
        top: XE,
        width: uE,
        height: OE
      } = EE.currentTarget.getBoundingClientRect();
      return {
        id: EE.pointerId,
        mouse: "mouse" === EE.pointerType,
        x: EE.clientX,
        y: EE.clientY,
        ndcX: (EE.clientX - mE) / uE * 2 - 1,
        ndcY: 1 - (EE.clientY - XE) / OE * 2,
        atMs: EE.timeStamp
      }
    }

    function GX() {
      return (0, om.o)().some((EE => EE !== om.d && EE !== xX))
    }
    const vX = 2500;

    function nX(EE) {
      let {
        hud: mE,
        guide: XE,
        tracker: uE,
        placement: OE,
        children: lE
      } = EE;
      const {
        t: IE
      } = (0, CE.F)(), {
        isTouchScreen: cE
      } = (0, UE.m)(["isTouchScreen"]), LE = (0, DE.f)(Xm, mE.getGuide()), ME = (0, DE.f)(mm, mE.getPlot()), eE = (0, DE.f)(dE, uE.get()), AE = function(EE) {
        const {
          loadingOverlayVisible: mE
        } = (0, UE.m)(["loadingOverlayVisible"]), XE = (0, Am.j)(), uE = (0, Jm.c)(), [OE, lE] = (0, pE.useState)(GX);
        (0, pE.useEffect)((() => {
          const EE = () => {
            lE(GX())
          };
          EE();
          const mE = (0, om.m)(EE),
            XE = (0, om.l)(EE);
          return () => {
            mE(), XE()
          }
        }), []);
        const qE = (0, DE.f)(sX, EE.getView()),
          CE = "clientGame" === (0, Pm.u)(XE);
        return {
          hudHidden: uE || mE,
          journalOpen: CE,
          covered: OE || XE.length > 0 && !CE,
          placing: null === qE ? null : qE.settled ? "placeBuild" : "placeSpot"
        }
      }(OE), PE = function(EE, mE, XE) {
        return "none" === EE[0] || XE.hudHidden || XE.journalOpen || XE.covered ? null : null !== XE.placing ? XE.placing : null !== mE ? "build" : "choose" === EE[1] ? "openJournal" : null
      }(LE, null === eE ? null : eE.id, AE), oE = function() {
        const [EE, mE] = (0, pE.useState)(null), [XE, uE] = (0, pE.useState)(!1);
        return (0, DE.c)(um, (() => {
          mE(performance.now())
        })), (0, pE.useEffect)((() => {
          if (null === EE) return;
          const mE = window.setTimeout((() => {
              uE(!0)
            }), vX),
            XE = window.setTimeout((() => {
              uE(!1)
            }), 7500);
          return () => {
            window.clearTimeout(mE), window.clearTimeout(XE)
          }
        }), [EE]), XE
      }() && !AE.hudHidden && !AE.covered && !AE.journalOpen && null === AE.placing, [JE, TE] = (0, pE.useState)(!1);
      (0, pE.useEffect)((() => {
        AE.journalOpen && TE(!0)
      }), [AE.journalOpen]);
      const [yE, HE] = (0, pE.useState)(null), [hE, jE] = (0, pE.useState)(null), [zE, QE] = (0, pE.useState)(null), SE = (0, pE.useMemo)((() => ({
        hint: PE,
        journalRef: HE,
        placementCardRef: jE,
        buildRef: QE
      })), [PE]), iE = "plot" === ME[0] && "own" === ME[5], sE = cE && !JE && iE ? {
        onSkip: XE.skip
      } : null;
      return (0, KE.jsxs)(bE.Provider, {
        value: SE,
        children: [lE, "openJournal" === PE && null !== yE && (0, KE.jsx)(Cm, {
          target: yE,
          placement: "left",
          spotlight: sE,
          children: cE ? IE("plotsGame:guideOpenJournal") : IE("plotsGame:guideOpenJournalKeys", {
            key: (0, qE.l)(gE)
          })
        }), "placeSpot" === PE && null !== hE && (0, KE.jsxs)(KE.Fragment, {
          children: [cE && (0, KE.jsx)(em, {}), (0, KE.jsx)(Cm, {
            target: hE,
            placement: "top",
            children: IE(cE ? "plotsGame:guidePlaceSpotTouch" : "plotsGame:guidePlaceSpotMouse")
          })]
        }), "placeBuild" === PE && null !== zE && null !== hE && (0, KE.jsx)(Cm, {
          target: cE ? zE : hE,
          placement: "top",
          children: IE(cE ? "plotsGame:guidePlaceBuildTouch" : "plotsGame:guidePlaceBuildMouse")
        }), "build" === PE && null !== eE && (0, KE.jsx)(Lm, {
          progress: eE,
          guide: XE
        }), oE && null !== yE && (0, KE.jsx)(Cm, {
          target: yE,
          placement: "left",
          children: IE("plotsGame:guideMoreBuilds")
        })]
      })
    }
    var VX = XE(64599),
      YX = XE(64604);
    class kX {
      constructor(EE, mE, XE) {
        this.api = EE, this.localPlayerId = mE, this.nextCell = XE, this.hand = null, this.skip = () => {
          this.api.sendMessageToServer("plotsGuideSkip", null)
        }, this.bindHand = EE => {
          this.hand = EE
        }
      }
      afterRender(EE) {
        const mE = this.hand;
        if (null === mE) return;
        const XE = this.nextCell.get();
        if (null === XE) return void(0, VX.h)(mE, !0);
        const uE = (0, YX.c)(mE, EE, this.api.getPositionView(this.localPlayerId), XE, 1, 40);
        null !== uE && (0, VX.e)(mE, Math.round(100 * uE.x) / 100, Math.round(100 * uE.y) / 100)
      }
    }
    var rX = XE(1991),
      ZX = XE(7006),
      dX = XE(1184);
    const aX = {
        farm_hut: XE.p + "static/media/farm_hut.6896d8a2c96c4aa7f2fd.webp",
        farm_house: XE.p + "static/media/farm_house.cec7df65d0fe7e2bda7f.webp",
        farm_barn: XE.p + "static/media/farm_barn.be0d2b53d8dee46c2a20.webp",
        rusticHome_tent: XE.p + "static/media/rusticHome_tent.e0c857b94eb15660ffce.webp",
        rusticHome_cabin: XE.p + "static/media/rusticHome_cabin.d6d2030fc12c0f2f3bdd.webp",
        rusticHome_house: XE.p + "static/media/rusticHome_house.4e3af79cf97326dfd0f6.webp",
        market_stand: XE.p + "static/media/market_stand.945ed55a5fced389f3f2.webp",
        market_stall: XE.p + "static/media/market_stall.9a562807f9dff591618a.webp",
        market_shop: XE.p + "static/media/market_shop.190d8a0a0ea37a0db19e.webp",
        castle_wall: XE.p + "static/media/castle_wall.a836dd2c0361ad566caa.webp",
        castle_gate: XE.p + "static/media/castle_gate.84f01ebbd69b2fa991ce.webp",
        castle_tower: XE.p + "static/media/castle_tower.f93382e3a0eeb3089817.webp"
      },
      tX = ["plotsGame:guideEffortQuick", "plotsGame:guideEffortMedium", "plotsGame:guideEffortBigger"],
      Eu = ["market_stand", "rusticHome_tent", "farm_hut"].map((EE => ({
        id: EE,
        blocks: ZE(EE, 0).cells.length
      }))).sort(((EE, mE) => EE.blocks - mE.blocks)).map(((EE, mE) => ({
        ...EE,
        effortKey: tX[mE]
      })));

    function mu(EE) {
      let {
        onBuild: mE
      } = EE;
      const {
        t: XE
      } = (0, CE.F)();
      return (0, KE.jsx)("div", {
        className: "PlotsJournalBookPages PlotsGuideChooserCover",
        children: (0, KE.jsxs)("div", {
          className: "PlotsGuideChooser",
          children: [(0, KE.jsx)("h3", {
            className: "PlotsGuideChooserTitle",
            children: XE("plotsGame:guidePickTitle")
          }), (0, KE.jsxs)("p", {
            className: "PlotsGuideChooserNote",
            children: [(0, KE.jsx)("img", {
              src: lm,
              alt: "",
              draggable: !1
            }), XE("plotsGame:guidePickNote")]
          }), (0, KE.jsx)("div", {
            className: "PlotsGuideChooserStarters",
            children: Eu.map((EE => {
              let {
                id: uE,
                blocks: OE,
                effortKey: pE
              } = EE;
              return (0, KE.jsxs)("article", {
                className: "PlotsGuideStarter",
                children: [(0, KE.jsx)("button", {
                  type: "button",
                  className: "PlotsGuideStarterSketch",
                  tabIndex: -1,
                  "aria-hidden": !0,
                  "data-pad-ignore": !0,
                  onClick: () => {
                    mE(uE)
                  },
                  children: (0, KE.jsx)("img", {
                    src: aX[uE],
                    alt: "",
                    draggable: !1
                  })
                }), (0, KE.jsxs)("div", {
                  className: "PlotsGuideStarterInfo",
                  children: [(0, KE.jsxs)("span", {
                    className: "PlotsGuideStarterText",
                    children: [(0, KE.jsx)("span", {
                      className: "PlotsGuideStarterName",
                      children: XE(QE(uE).displayName.translationKey)
                    }), (0, KE.jsx)("span", {
                      className: "PlotsGuideStarterEffort",
                      children: XE(pE)
                    }), (0, KE.jsx)("span", {
                      className: "PlotsGuideStarterBlocks",
                      children: XE("plotsGame:journalBlocks", {
                        blocks: String(OE)
                      })
                    })]
                  }), (0, KE.jsx)(rX.o, {
                    onClick: () => {
                      mE(uE)
                    },
                    children: XE("plotsGame:placementBuild")
                  })]
                })]
              }, uE)
            }))
          })]
        })
      })
    }

    function Xu(EE) {
      let {
        direction: mE,
        disabled: XE,
        onTurn: uE
      } = EE;
      const {
        t: OE
      } = (0, CE.F)();
      return (0, KE.jsx)("div", {
        className: cE()("PlotsJournalArrow", mE),
        children: (0, KE.jsx)(rX.f, {
          disabled: XE,
          ariaLabel: OE("Forward" === mE ? "plotsGame:journalNextPage" : "plotsGame:journalPreviousPage"),
          onClick: () => {
            uE(mE)
          },
          children: (0, KE.jsx)(AE.d, {
            name: "angle-up"
          })
        })
      })
    }
    var uu = XE(5683);
    const Ou = {
      small: "plotsGame:journalTierSmall",
      medium: "plotsGame:journalTierMedium",
      large: "plotsGame:journalTierLarge"
    };

    function pu(EE) {
      let {
        page: mE,
        building: XE,
        onBuild: uE,
        onPutAway: OE
      } = EE;
      const {
        t: pE
      } = (0, CE.F)(), {
        displayName: lE,
        tier: UE
      } = QE(mE.id), DE = ZE(mE.id, 0).cells.length, qE = "locked" === mE.state, IE = XE ? rX.f : rX.o;
      return (0, KE.jsxs)("article", {
        className: cE()("PlotsJournalPage", {
          Locked: qE
        }),
        children: [(0, KE.jsx)("h3", {
          className: "PlotsJournalPageName",
          children: pE(lE.translationKey)
        }), (0, KE.jsxs)("div", {
          className: "PlotsJournalPageMeta",
          children: [pE(Ou[UE]), " \xb7 ", pE("plotsGame:journalBlocks", {
            blocks: String(DE)
          })]
        }), (0, KE.jsxs)("div", {
          className: "PlotsJournalSketch",
          children: [zE.map((EE => (0, KE.jsx)("img", {
            className: cE()({
              Shown: EE === mE.id
            }),
            src: aX[EE],
            alt: "",
            draggable: !1
          }, EE))), "completed" === mE.state && (0, KE.jsx)("span", {
            className: "PlotsJournalStamp",
            children: pE("plotsGame:journalBuilt")
          }), qE && (0, KE.jsx)("span", {
            className: "PlotsJournalLock",
            children: (0, KE.jsx)(AE.d, {
              name: "lock"
            })
          })]
        }), null !== mE.note && (0, KE.jsx)("p", {
          className: "PlotsJournalNote",
          children: pE(mE.note)
        }), (0, KE.jsxs)("div", {
          className: "PlotsJournalPageAction",
          children: ["locked" === mE.state && (0, KE.jsx)("p", {
            className: "PlotsJournalHint",
            children: pE("plotsGame:journalLocked", {
              name: pE(QE(mE.unlockedBy).displayName.translationKey)
            })
          }), mE.active && (0, KE.jsxs)(KE.Fragment, {
            children: [(0, KE.jsx)("p", {
              className: "PlotsJournalHint Building",
              children: pE("plotsGame:journalBuilding")
            }), (0, KE.jsx)(rX.j, {
              onClick: OE,
              children: pE("plotsGame:journalPutAway")
            })]
          }), !qE && !mE.active && (0, KE.jsx)(IE, {
            onClick: () => {
              uE(mE.id)
            },
            children: pE("plotsGame:placementBuild")
          })]
        })]
      })
    }

    function lu(EE) {
      let {
        className: mE,
        page: XE,
        hidden: uE,
        building: OE,
        journal: lE
      } = EE;
      const UE = (0, pE.useRef)(null);
      return (0, uu.e)(UE, uE), (0, KE.jsxs)("div", {
        ref: UE,
        className: cE()("PlotsJournalSide", mE),
        children: [void 0 !== XE && (0, KE.jsx)(pu, {
          page: XE,
          building: OE,
          onBuild: lE.build,
          onPutAway: lE.putAway
        }), void 0 === XE && (0, KE.jsx)("div", {
          className: "PlotsJournalPage"
        })]
      })
    }
    var Uu = XE(2595);

    function Du(EE) {
      return Math.cos((0, Uu.k)(EE))
    }

    function qu(EE) {
      return (0, Uu.v)(Math.acos(qX.c.clamp(EE, -1, 1)))
    }

    function Cu(EE, mE, XE, uE, OE) {
      const pE = Math.abs(mE - EE),
        lE = (0, Uu.v)(OE / (XE * Math.abs(Math.sin((0, Uu.k)(EE))))),
        UE = 450 * Math.min(1, pE / uE),
        DE = lE > 0 ? 3 * pE / lE : 1 / 0;
      return Math.round(Math.max(120, Math.min(UE, DE)))
    }
    class Iu {
      constructor() {
        this.samples = []
      }
      add(EE, mE) {
        for (this.samples.push({
            x: EE,
            at: mE
          }); mE - this.samples[0].at > 100;) this.samples.shift()
      }
      get() {
        const EE = this.samples[0],
          mE = this.samples[this.samples.length - 1];
        return mE.at > EE.at ? (mE.x - EE.x) / (mE.at - EE.at) : 0
      }
    }
    var cu = XE(4506);

    function Lu(EE) {
      return qu(new DOMMatrixReadOnly(getComputedStyle(EE).transform).m11)
    }

    function Mu(EE, mE) {
      EE.style.transform = `rotateY(${-mE}deg)`, EE.classList.add("Turning")
    }

    function eu(EE, mE, XE) {
      const [uE, OE] = (0, pE.useState)(XE), lE = (0, pE.useRef)(null), UE = (0, pE.useRef)(null), DE = (0, pE.useRef)({
        Forward: null,
        Back: null
      }), qE = mE ? 2 : 1, CE = mE ? 180 : 90, IE = uE - uE % qE, cE = IE > 0, LE = IE + qE < EE, ME = (0, pE.useCallback)((() => {
        const EE = UE.current;
        return null === EE ? IE : (UE.current = null, EE.animation.cancel(), (mE = DE.current[EE.direction]).style.transform = "", mE.classList.remove("Turning"), null === EE.next ? IE : (OE(EE.next), EE.next));
        var mE
      }), [IE]), eE = (0, pE.useCallback)(((EE, mE, XE, uE) => {
        const OE = DE.current[EE],
          pE = Lu(OE),
          lE = mE === ("Forward" === EE) ? CE : 0;
        Mu(OE, lE);
        const IE = OE.animate([{
          transform: `rotateY(${-pE}deg)`
        }, {
          transform: `rotateY(${-lE}deg)`
        }], {
          duration: (0, cu.c)() ? 0 : Cu(pE, lE, OE.offsetWidth, CE, lE > pE ? -XE : XE),
          easing: "cubic-bezier(0.25, 0.75, 0.5, 1)"
        });
        UE.current = {
          direction: EE,
          animation: IE,
          next: mE ? uE + ("Forward" === EE ? qE : -qE) : null
        }, IE.onfinish = () => {
          var EE;
          (null === (EE = UE.current) || void 0 === EE ? void 0 : EE.animation) === IE && ME()
        }
      }), [qE, CE, ME]), AE = (0, pE.useCallback)((mE => {
        if (null !== lE.current) return;
        const XE = ME();
        ("Forward" === mE ? XE + qE < EE : XE > 0) && eE(mE, !0, 0, XE)
      }), [ME, eE, qE, EE]);
      (0, pE.useEffect)((() => () => {
        var EE;
        null === (EE = UE.current) || void 0 === EE || EE.animation.cancel()
      }), []), (0, pE.useEffect)((() => {
        const EE = EE => {
          var mE;
          EE.pointerId !== (null === (mE = lE.current) || void 0 === mE ? void 0 : mE.pointerId) || lE.current.following || (lE.current = null)
        };
        return window.addEventListener("pointerup", EE), () => {
          window.removeEventListener("pointerup", EE)
        }
      }), []);
      const PE = (EE, mE, XE) => {
          const uE = function(EE, mE, XE, uE) {
            return (EE < 0 ? XE : uE) ? qX.c.clampAbs(EE, mE) : Math.sign(EE) * mE * (1 - 1 / (.55 * Math.abs(EE) / mE + 1))
          }(EE.base + XE, qE * EE.width, LE, cE);
          return "Forward" === mE ? Math.min(uE, 0) : Math.max(uE, 0)
        },
        oE = (EE, mE) => {
          const XE = lE.current;
          if (lE.current = null, null === XE.direction) return;
          XE.speed.add(EE, mE);
          const uE = XE.speed.get(),
            OE = PE(XE, XE.direction, EE - XE.x);
          eE(XE.direction, null !== function(EE, mE, XE, uE, OE) {
            if (Math.abs(mE) >= .3 ? Math.sign(mE) !== Math.sign(EE) : Math.abs(EE) < .5 * XE) return null;
            const pE = EE < 0 ? "Forward" : "Back";
            return ("Forward" === pE ? uE : OE) ? pE : null
          }(OE, uE, qE * XE.width, LE, cE), uE, IE)
        },
        JE = {
          onPointerDown: EE => {
            var mE;
            if (!EE.isPrimary || 0 !== EE.button || null !== UE.current && null !== EE.target.closest("button")) return;
            const XE = new Iu;
            XE.add(EE.clientX, EE.timeStamp);
            const uE = DE.current.Forward.offsetWidth,
              OE = UE.current;
            UE.current = null;
            let pE = 0;
            if (null !== OE) {
              const mE = DE.current[OE.direction],
                XE = Lu(mE);
              OE.animation.cancel(), Mu(mE, XE), pE = function(EE, mE, XE, uE) {
                return (EE < 0 ? XE : uE) ? EE : Math.sign(EE) * mE * (1 / (1 - Math.min(Math.abs(EE) / mE, .99)) - 1) / .55
              }(function(EE, mE, XE, uE) {
                return XE * (Du(mE) - Du("Forward" === EE ? 0 : uE))
              }(OE.direction, XE, uE, CE), qE * uE, LE, cE), EE.currentTarget.setPointerCapture(EE.pointerId)
            }
            lE.current = {
              pointerId: EE.pointerId,
              x: EE.clientX,
              y: EE.clientY,
              base: pE,
              width: uE,
              following: null !== OE,
              direction: null !== (mE = null === OE || void 0 === OE ? void 0 : OE.direction) && void 0 !== mE ? mE : null,
              speed: XE
            }
          },
          onPointerMove: EE => {
            const mE = lE.current;
            if (null === mE || EE.pointerId !== mE.pointerId) return;
            if (0 === EE.buttons) return void oE(EE.clientX, EE.timeStamp);
            const XE = EE.clientX - mE.x;
            !mE.following && function(EE, mE) {
              return Math.abs(EE) > 8 && Math.abs(EE) > Math.abs(mE)
            }(XE, EE.clientY - mE.y) && (mE.following = !0, mE.direction = XE < 0 ? "Forward" : "Back", EE.currentTarget.setPointerCapture(EE.pointerId)), null !== mE.direction && (mE.speed.add(EE.clientX, EE.timeStamp), Mu(DE.current[mE.direction], function(EE, mE, XE, uE) {
              const OE = XE * Du("Forward" === EE ? 0 : uE) + mE;
              return qX.c.clamp(qu(OE / XE), 0, uE)
            }(mE.direction, PE(mE, mE.direction, XE), mE.width, CE)))
          },
          onPointerUp: EE => {
            var mE;
            EE.pointerId === (null === (mE = lE.current) || void 0 === mE ? void 0 : mE.pointerId) && oE(EE.clientX, EE.timeStamp)
          },
          onPointerCancel: EE => {
            const mE = lE.current;
            EE.pointerId === (null === mE || void 0 === mE ? void 0 : mE.pointerId) && (lE.current = null, null !== mE.direction && eE(mE.direction, !1, 0, IE))
          }
        };
      return {
        first: IE,
        step: qE,
        canGoBack: cE,
        canGoForward: LE,
        turnPage: AE,
        leaves: DE,
        pagesHandlers: JE
      }
    }

    function Au(EE, mE) {
      return EE > mE && EE >= 600
    }

    function Pu(EE) {
      let {
        journal: mE,
        hud: XE,
        guide: uE
      } = EE;
      const {
        t: OE
      } = (0, CE.F)(), UE = (0, DE.f)(BE, mE.getPages()), qE = (0, DE.f)(Xm, XE.getGuide()), IE = UE.find((EE => EE.active)), LE = (ME = qE, eE = void 0 === IE ? null : IE.id, "active" === ME[0] && null === eE);
      var ME, eE;
      const AE = (0, dX.q)(Au),
        {
          first: PE,
          step: oE,
          canGoBack: yE,
          canGoForward: bE,
          turnPage: HE,
          leaves: hE,
          pagesHandlers: jE
        } = eu(UE.length, AE, (() => function(EE) {
          const mE = EE.findIndex((EE => EE.active));
          return -1 !== mE ? mE : Math.max(0, EE.findIndex((EE => "open" === EE.state)))
        }(UE)));
      (0, pE.useEffect)((() => {
        mE.onOpened()
      }), [mE]), (0, JE.e)((EE => !LE && ("ArrowLeft" === EE.code || "ArrowRight" === EE.code) && !(0, TE.isTypingInInput)()), (EE => {
        EE.stopPropagation(), HE("ArrowLeft" === EE.code ? "Back" : "Forward")
      }));
      const zE = void 0 !== IE,
        QE = (EE, XE, uE) => (0, KE.jsx)(lu, {
          className: EE,
          page: XE >= 0 && XE < UE.length ? UE[XE] : void 0,
          hidden: uE,
          building: zE,
          journal: mE
        });
      return (0, KE.jsx)(ZX.b, {
        close: lE.r,
        togglePointerLock: !1,
        className: "PlotsJournalOverlay",
        closeClassnameList: ["PlotsJournal", "PlotsJournalArrow"],
        children: (0, KE.jsxs)("section", {
          className: cE()("PlotsJournal", {
            Spread: AE
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": OE("plotsGame:journalTitle"),
          children: [(0, KE.jsx)(rX.l, {
            className: "PlotsJournalClose",
            onClick: lE.r
          }), "active" === qE[0] && (0, KE.jsx)(qm, {
            className: "PlotsJournalGuideSkip",
            onSkip: uE.skip
          }), LE && (0, KE.jsx)(mu, {
            onBuild: mE.build
          }), !LE && (0, KE.jsx)(Xu, {
            direction: "Back",
            disabled: !yE,
            onTurn: HE
          }), (0, KE.jsx)("div", {
            hidden: LE,
            className: "PlotsJournalBookPages",
            ...jE,
            children: (0, KE.jsxs)("div", {
              className: "PlotsJournalSheet",
              children: [AE && QE("Left", PE - 2, !0), QE("Right", PE + 2 * oE - 1, !0), (0, KE.jsxs)("div", {
                ref: EE => {
                  hE.current.Back = EE
                },
                className: "PlotsJournalLeaf Back",
                children: [QE("Recto", PE - 1, !0), AE && QE("Verso", PE, !1)]
              }), (0, KE.jsxs)("div", {
                ref: EE => {
                  hE.current.Forward = EE
                },
                className: "PlotsJournalLeaf Forward",
                children: [QE("Recto", PE + oE - 1, !1), AE && QE("Verso", PE + oE, !0)]
              })]
            })
          }), !LE && (0, KE.jsx)(Xu, {
            direction: "Forward",
            disabled: !bE,
            onTurn: HE
          })]
        })
      })
    }

    function ou(EE, mE, XE, uE, OE) {
      const pE = Math.hypot(...mE.dir);
      if (!Number.isFinite(pE) || 0 === pE) return -1;
      const {
        from: lE,
        reach: UE,
        solid: DE
      } = mE, qE = [mE.dir[0] / pE, mE.dir[1] / pE, mE.dir[2] / pE], CE = null === DE ? UE : Math.min(UE, function(EE, mE, XE) {
        const uE = Ju(EE, mE, XE);
        if (uE !== 1 / 0) return uE;
        return (XE[0] + .5 - EE[0]) * mE[0] + (XE[1] + .5 - EE[1]) * mE[1] + (XE[2] + .5 - EE[2]) * mE[2]
      }(lE, qE, DE) + .75);
      let IE = -1,
        cE = 1 / 0,
        LE = 1 / 0;
      for (let ME = 0; ME < EE.length; ME += 4) {
        const mE = [EE[ME], EE[ME + 1], EE[ME + 2]],
          pE = OE(ME) ? UE : CE;
        let DE = -1,
          eE = Ju(lE, qE, mE);
        if (eE > pE) {
          const EE = [mE[0] + .5 - lE[0], mE[1] + .5 - lE[1], mE[2] + .5 - lE[2]];
          if (eE = EE[0] * qE[0] + EE[1] * qE[1] + EE[2] * qE[2], eE <= 0 || eE > pE) continue;
          if (DE = Math.hypot(EE[0] - eE * qE[0], EE[1] - eE * qE[1], EE[2] - eE * qE[2]), DE > .7 || !uE(ME)) continue
        }(DE < cE || DE === cE && eE < LE) && XE(ME) && (IE = ME, cE = DE, LE = eE)
      }
      return IE
    }

    function Ju(EE, mE, XE) {
      let uE = 0,
        OE = 1 / 0;
      for (let pE = 0; pE < 3; pE++) {
        const lE = XE[pE] - EE[pE];
        if (0 === mE[pE]) {
          if (lE > 0 || lE + 1 < 0) return 1 / 0;
          continue
        }
        const UE = lE / mE[pE],
          DE = (lE + 1) / mE[pE];
        uE = Math.max(uE, Math.min(UE, DE)), OE = Math.min(OE, Math.max(UE, DE))
      }
      return uE <= OE ? uE : 1 / 0
    }
    var Tu = XE(42179),
      yu = XE(64415),
      bu = XE(64422);
    const Hu = [1, 1, 1];
    class hu {
      constructor(EE) {
        this.api = EE, this.meshes = null, this.shown = null
      }
      show(EE) {
        if (!(0, Tu.f)(EE, this.shown))
          if (this.shown = null === EE ? null : [EE[0], EE[1], EE[2]], null !== this.meshes)
            for (const mE of this.meshes) this.api.setGameMesh(mE, null === EE ? {
              visible: !1
            } : {
              anchor: EE,
              visible: !0
            });
          else if (null !== EE) {
          const mE = [yu.f, yu.f, yu.f, 0, 0, 0];
          this.meshes = [this.build([mE], yu.g, EE), this.build((0, yu.b)(), yu.k, EE)]
        }
      }
      dispose() {
        for (const mE of null !== (EE = this.meshes) && void 0 !== EE ? EE : []) {
          var EE;
          this.api.disposeGameMesh(mE)
        }
        this.meshes = null, this.shown = null
      }
      build(EE, mE, XE) {
        return (0, bu.p)(this.api, EE, {
          rgb: Hu,
          alpha: mE,
          onTop: !0
        }, XE)
      }
    }

    function ju(EE, mE) {
      const XE = HX.f.zL / 2;
      return EE[0] < mE[0] + XE && EE[0] + 1 > mE[0] - XE && EE[1] < mE[1] + HX.f.QL && EE[1] + 1 > mE[1] && EE[2] < mE[2] + XE && EE[2] + 1 > mE[2] - XE
    }

    function zu(EE, mE) {
      return EE.getClientOption(mE, "blockReach") + 1
    }
    class Qu {
      constructor(EE, mE, XE) {
        this.api = EE, this.localPlayerId = mE, this.foreseen = XE, this.cells = [], this.playerCells = [], this.next = null
      }
      get() {
        return this.next
      }
      setCells(EE) {
        this.cells = EE
      }
      playerMoved() {
        return Su(this.api.getPositionView(this.localPlayerId)).some(((EE, mE) => EE !== this.playerCells[mE]))
      }
      gL(EE) {
        const mE = this.api.getPositionView(this.localPlayerId);
        return this.playerCells.splice(0, 1 / 0, ...Su(mE)), this.next = this.pickFrom(null === EE ? [mE[0], mE[1] + 1, mE[2]] : (0, Tu.d)(EE), (() => !1)), this.next
      }
      pickFrom(EE, mE) {
        const XE = this.api.getPositionView(this.localPlayerId),
          uE = [XE[0], XE[1] + HX.f.QL * HX.f.playerEyeToHeightRatio, XE[2]],
          OE = zu(this.api, this.localPlayerId),
          {
            cells: pE
          } = this,
          lE = EE => [pE[EE], pE[EE + 1], pE[EE + 2]],
          UE = function(EE, mE, XE, uE, OE, pE) {
            let lE = -1,
              UE = -1,
              DE = 1 / 0;
            for (let qE = 0; qE < EE.length; qE += mE) {
              const mE = (pE(qE) ? 2 : 0) + (uE(qE) ? 1 : 0);
              if (mE < UE || OE(qE)) continue;
              const CE = (EE[qE] + .5 - XE[0]) ** 2 + (EE[qE + 1] + .5 - XE[1]) ** 2 + (EE[qE + 2] + .5 - XE[2]) ** 2;
              (mE > UE || CE < DE) && (lE = qE, UE = mE, DE = CE)
            }
            return lE
          }(pE, 4, EE, (EE => 1 === pE[EE + 3]), (EE => {
            const uE = lE(EE);
            return ju(uE, XE) || this.foreseen.has(uE.join()) || mE(uE)
          }), (EE => function(EE, mE, XE) {
            return (mE[0] + .5 - EE[0]) ** 2 + (mE[1] + .5 - EE[1]) ** 2 + (mE[2] + .5 - EE[2]) ** 2 <= XE ** 2
          }(uE, lE(EE), OE)));
        return -1 === UE ? null : lE(UE)
      }
    }

    function Su(EE) {
      let [mE, XE, uE] = EE;
      const OE = HX.f.zL / 2;
      return [Math.floor(mE), Math.floor(XE), Math.floor(uE), Math.floor(mE - OE), Math.floor(mE + OE), Math.floor(XE + HX.f.QL), Math.floor(uE - OE), Math.floor(uE + OE)]
    }
    class iu {
      constructor(EE, mE, XE) {
        this.api = EE, this.localPlayerId = mE, this.pickNext = XE, this.turning = null, this.pending = null, this.lastFillMs = -1 / 0, this.tap = null, this.heading = [0, 1]
      }
      look(EE) {
        const [mE, , XE] = EE.cameraDirection, uE = Math.hypot(mE, XE);
        uE > .001 && (this.heading = [mE / uE, XE / uE])
      }
      tapped(EE, mE, XE) {
        const uE = zu(this.api, this.localPlayerId),
          {
            origin: OE,
            direction: pE
          } = this.api.getActionRay(),
          lE = [...OE],
          UE = [
            [lE, [lE[0] + pE[0] * uE, lE[1] + pE[1] * uE, lE[2] + pE[2] * uE]]
          ];
        null !== EE && UE.push([lE, (0, Tu.d)(EE)]), this.tap = {
          lines: UE,
          next: mE,
          ms: XE
        }
      }
      filled(EE, mE) {
        this.tap = null, this.turnFrom(EE, mE), this.retry(mE)
      }
      arrived(EE, mE) {
        const {
          tap: XE
        } = this;
        if (null === XE || mE - XE.ms > 1500) return null;
        const uE = (0, Tu.d)(EE);
        return (0, Tu.f)(XE.next, EE) || XE.lines.some((EE => {
          let [mE, XE] = EE;
          return function(EE, mE, XE) {
            const uE = [XE[0] - mE[0], XE[1] - mE[1], XE[2] - mE[2]],
              OE = [EE[0] - mE[0], EE[1] - mE[1], EE[2] - mE[2]],
              pE = uE[0] ** 2 + uE[1] ** 2 + uE[2] ** 2,
              lE = 0 === pE ? 0 : Math.min(1, Math.max(0, (OE[0] * uE[0] + OE[1] * uE[1] + OE[2] * uE[2]) / pE));
            return Math.hypot(OE[0] - uE[0] * lE, OE[1] - uE[1] * lE, OE[2] - uE[2] * lE)
          }(uE, mE, XE) <= .9
        })) ? (this.tap = null, this.turnFrom(EE, mE), XE.ms) : null
      }
      turnFrom(EE, mE) {
        this.pending = {
          from: EE,
          ms: mE,
          turnMs: Math.max(50, Math.min(250, mE - this.lastFillMs))
        }, this.lastFillMs = mE
      }
      retry(EE) {
        const {
          pending: mE
        } = this;
        if (null === mE) return;
        if (EE - mE.ms > 1500) return void(this.pending = null);
        const XE = this.pickNext((0, Tu.d)(mE.from), (EE => (0, Tu.f)(EE, mE.from)));
        if (null === XE) return;
        this.pending = null;
        const {
          turning: uE
        } = this;
        if (null !== uE && EE < uE.endMs && (0, Tu.f)(uE.to, XE)) return;
        const OE = this.api.getActionRay().origin,
          pE = [XE[0] + .5 - OE[0], XE[1] + .5 - OE[1], XE[2] + .5 - OE[2]],
          lE = Math.hypot(pE[0], pE[2]);
        if (lE < .3) {
          const EE = Math.max(lE, .001);
          pE[0] = this.heading[0] * EE, pE[2] = this.heading[1] * EE
        }
        this.api.turnCamera(pE, mE.turnMs), this.turning = {
          to: XE,
          endMs: EE + mE.turnMs
        }
      }
    }
    class su {
      constructor(EE, mE, XE, uE) {
        this.api = EE, this.localPlayerId = mE, this.juice = XE, this.tracker = uE, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this.lastFilled = null, this.lastSeenFilled = null, this.aimed = null, this.altMs = null, this.pressFilled = !1, this.foreseen = new Map, this.turn = void 0, this.nextCell = void 0, this.chunkWatch = void 0, this.meshes = void 0, this.outline = void 0, this.chunkWatch = new hX(EE), this.meshes = new jX.l(EE), this.outline = new hu(EE), this.nextCell = new Qu(EE, mE, this.foreseen), this.turn = new iu(EE, mE, ((EE, mE) => this.nextCell.pickFrom(EE, mE)))
      }
      RI(EE) {
        const mE = "active" === EE[0] ? `${EE[1]}|${EE[3]}|${EE[4]}|${EE[5]}|${EE[6]}` : "";
        if ("active" !== EE[0]) "built" === EE[0] && "" !== this.blueprint && this.finishLayer(1 / 0), this.ghostCells = [], this.palette = [], this.occupiedCells = [];
        else {
          const [, , , , , , , XE, uE, OE, pE] = EE;
          mE !== this.blueprint ? (this.layerCells.clear(), this.topLayerY = XE) : XE === this.layerY ? this.burstUnlisted(uE) : XE > this.layerY && this.finishLayer(XE), this.layerY = XE, this.layerCells.has(XE) || this.layerCells.set(XE, uE.filter(Ru)), this.ghostCells = uE, this.palette = OE, this.occupiedCells = pE
        }
        mE !== this.blueprint && (this.tracker.show("active" === EE[0] && EE[2] ? {
          id: EE[1],
          y: EE[4]
        } : null), this.blueprint = mE, this.open.clear(), this.foreseen.clear(), this.lastFilled = null, this.lastSeenFilled = null), this.blockIds = this.palette.map((EE => this.api.blockNameToBlockId(EE))), this.chunkWatch.watch([...this.ghostCells.filter(Ru), ...this.occupiedCells]), this.refresh()
      }
      finishLayer(EE) {
        this.burstUnlisted([]), EE > this.topLayerY && (this.juice.layerDone(this.layerCells.get(this.topLayerY)), this.topLayerY = EE)
      }
      KI() {
        if (this.chunkWatch.changed()) return void this.refresh();
        const EE = performance.now();
        let mE = !1;
        for (const [uE, OE] of this.foreseen) {
          var XE;
          if (EE - OE > 1e3) this.foreseen.delete(uE), mE = !0, (null === (XE = this.lastFilled) || void 0 === XE ? void 0 : XE.join()) === uE && (this.lastFilled = this.lastSeenFilled)
        }(mE || this.nextCell.playerMoved()) && this.showNext()
      }
      dispose() {
        this.meshes.dispose(), this.outline.dispose()
      }
      burstUnlisted(EE) {
        const mE = new Set;
        for (let OE = 0; OE < EE.length; OE += 4) mE.add(`${EE[OE]},${EE[OE+1]},${EE[OE+2]}`);
        const XE = [],
          {
            ghostCells: uE
          } = this;
        for (let OE = 0; OE < uE.length; OE += 4) {
          const EE = `${uE[OE]},${uE[OE+1]},${uE[OE+2]}`;
          !mE.has(EE) && this.open.delete(EE) && XE.push(this.filledCell(OE))
        }
        this.burst(XE)
      }
      refresh() {
        const {
          ghostCells: EE,
          palette: mE,
          occupiedCells: XE
        } = this, uE = new jX.h, OE = new Set, pE = [], lE = [];
        let UE = 0;
        for (let DE = 0; DE < EE.length; DE += 4) {
          const [XE, qE, CE, IE] = [EE[DE], EE[DE + 1], EE[DE + 2], EE[DE + 3]], cE = this.api.getBlockId(XE, qE, CE), LE = `${XE},${qE},${CE}`, ME = oX(this.blockIds[IE], cE);
          !ME && JX(cE) ? uE.add(XE, qE, CE, yX(mE[IE]), jX.g, (0, bX.e)(mE[IE])) : ME ? this.open.has(LE) && pE.push(this.filledCell(DE)) : uE.add(XE, qE, CE, jX.e, jX.c), ME || UE++, !ME && this.api.isBlockInLoadedChunk(XE, qE, CE) && (OE.add(LE), lE.push(XE, qE, CE, JX(cE) ? 0 : 1))
        }
        this.open = OE, this.nextCell.setCells(lE), this.tracker.update(this.layerY, this.topLayerY, UE);
        for (let DE = 0; DE < XE.length; DE += 3) {
          const [EE, mE, OE] = [XE[DE], XE[DE + 1], XE[DE + 2]];
          JX(this.api.getBlockId(EE, mE, OE)) || uE.add(EE, mE, OE, jX.e, jX.c)
        }
        this.meshes.show(uE.toArray()), this.burst(pE), this.showNext(), this.turn.retry(performance.now())
      }
      burst(EE) {
        const mE = performance.now(),
          XE = [];
        for (const [OE, pE, lE] of EE) {
          const EE = [OE, pE, lE];
          this.lastSeenFilled = EE, this.foreseen.delete(EE.join()) || XE.push(EE)
        }
        const uE = this.isHolding(mE);
        for (const OE of XE) {
          if (this.lastFilled = OE, uE && this.pressFilled) {
            this.turn.filled(OE, mE);
            continue
          }
          const EE = this.turn.arrived(OE, mE);
          if (null !== EE) {
            this.pressFilled = uE;
            for (const [mE, XE] of this.foreseen) XE <= EE && this.foreseen.delete(mE)
          }
        }
        this.juice.filled(EE)
      }
      showNext() {
        var EE;
        this.outline.show(null !== (EE = this.aimed) && void 0 !== EE ? EE : this.nextCell.gL(this.lastFilled))
      }
      afterRender(EE) {
        var mE;
        this.turn.look(EE);
        const XE = this.api.getTargetedBlock();
        this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === XE ? null : XE.position), this.outline.show(null !== (mE = this.aimed) && void 0 !== mE ? mE : this.nextCell.get())
      }
      isHolding(EE) {
        return null !== this.altMs && EE - this.altMs <= 500
      }
      attemptAltAction(EE) {
        const mE = performance.now();
        if (this.isHolding(mE) || (this.pressFilled = !1), this.altMs = mE, this.pressFilled) return "preventPlacement";
        const XE = this.findAimed(EE);
        if (null !== XE) return this.foreseen.set(XE.join(), mE), this.lastFilled = XE, this.aimed = null, this.showNext(), this.turn.filled(XE, mE), this.pressFilled = !0, "preventPlacement";
        {
          const XE = this.nextCell.get();
          null !== XE && this.turn.tapped(EE, XE, mE)
        }
      }
      holdPressOnEntity() {
        const EE = performance.now();
        this.pressFilled && this.isHolding(EE) && (this.altMs = EE)
      }
      findAimed(EE) {
        return function(EE, mE, XE, uE, OE, pE, lE) {
          const UE = EE.GV(mE),
            DE = null === UE || null === EE.blockNameToBlockId(UE.name, !0) ? null : UE.name,
            qE = EE.getPositionView(mE),
            {
              origin: CE,
              direction: IE
            } = EE.getActionRay(),
            cE = ou(uE, {
              from: CE,
              dir: IE,
              reach: zu(EE, mE),
              solid: XE
            }, (mE => {
              const XE = [uE[mE], uE[mE + 1], uE[mE + 2]];
              return !oX(OE[uE[mE + 3]], EE.getBlockId(...XE)) && !lE.has(XE.join()) && EE.isBlockInLoadedChunk(...XE) && !ju(XE, qE)
            }), (EE => null === DE || DE === TX(OE[uE[EE + 3]])), (EE => null !== pE && uE[EE] === pE[0] && uE[EE + 1] === pE[1] && uE[EE + 2] === pE[2]));
          return -1 === cE ? null : [uE[cE], uE[cE + 1], uE[cE + 2]]
        }(this.api, this.localPlayerId, EE, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
      }
      endPress() {
        this.altMs = null, this.pressFilled = !1
      }
      filledCell(EE) {
        const {
          ghostCells: mE
        } = this, [XE, uE, OE] = yX(this.palette[mE[EE + 3]]);
        return [mE[EE], mE[EE + 1], mE[EE + 2], XE, uE, OE]
      }
    }

    function Ru(EE, mE) {
      return mE % 4 !== 3
    }
    class Bu {
      constructor(EE) {
        this.api = EE, this.sent = !1
      }
      KI() {
        this.sent || UE.e.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendMessageToServer("plotsEntered", null))
      }
    }
    var fu = XE(3930),
      Ku = XE(64394);

    function gu(EE, mE, XE) {
      const uE = [255 * EE, 255 * mE, 255 * XE],
        [OE, pE, lE] = uE.map((EE => EE + .4 * (255 - EE)));
      return {
        texture: "square_particle",
        capacity: 48,
        minLifeTime: .3 / Ku.d,
        maxLifeTime: .55 / Ku.d,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        gravity: [0, -14 * Ku.d * Ku.d, 0],
        colorGradients: [{
          timeFraction: 0,
          minColor: [...uE, 1],
          maxColor: [OE, pE, lE, 1]
        }, {
          timeFraction: 1,
          minColor: [...uE, 0],
          maxColor: [OE, pE, lE, 0]
        }],
        blendMode: fu.c.Standard
      }
    }
    const Wu = {
      texture: "glint",
      mipmaps: !1,
      capacity: 96,
      minLifeTime: .5 / Ku.d,
      maxLifeTime: .9 / Ku.d,
      minSize: .15,
      maxSize: .3,
      minEmitPower: 1,
      maxEmitPower: 1,
      emitRate: 0,
      gravity: [0, 2 * Ku.d * Ku.d, 0],
      colorGradients: [{
        timeFraction: 0,
        minColor: [255, 224, 97, 1],
        maxColor: [255, 166, 38, 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }],
      blendMode: fu.c.OneOne
    };
    class xu {
      constructor(EE, mE) {
        this.api = EE, this.localPlayerId = mE, this.chips = new Map, this.sparkles = null, this.points = new Float32Array(384)
      }
      filled(EE) {
        if (this.api.particlesEnabled())
          for (const [mE, XE, uE, OE, pE, lE] of EE.slice(0, 3)) {
            const EE = `${OE},${pE},${lE}`;
            let UE = this.chips.get(EE);
            void 0 === UE && (UE = this.api.createParticles(gu(OE, pE, lE), {
              pos: [mE + .5, XE + .5, uE + .5]
            }), this.chips.set(EE, UE));
            for (let mE = 0; mE < 8; mE++) this.setPoint(mE, .9 * (Math.random() - .5), .9 * (Math.random() - .5), .9 * (Math.random() - .5), 1.5 + 1.5 * Math.random());
            UE.emitPoints([mE + .5, XE + .5, uE + .5], this.points, 8)
          }
      }
      layerDone(EE) {
        this.api.playSound(this.localPlayerId, "magicAccent2", .7, 1.1);
        const mE = EE.length / 3;
        if (0 === mE || !this.api.particlesEnabled()) return;
        const XE = Math.min(mE, 48),
          [uE, OE, pE] = [EE[0] + .5, EE[1] + 1, EE[2] + .5];
        let lE = 0;
        for (let UE = 0; UE < XE; UE++) {
          const DE = 3 * Math.floor(UE * mE / XE);
          for (let mE = 0; mE < 2; mE++) this.setPoint(lE++, EE[DE] + Math.random() - uE, EE[DE + 1] + 1 - OE, EE[DE + 2] + Math.random() - pE, .6 + .8 * Math.random())
        }
        this.sparkles ??= this.api.createParticles(Wu, {
          pos: [uE, OE, pE]
        }), this.sparkles.emitPoints([uE, OE, pE], this.points, lE)
      }
      dispose() {
        var EE;
        for (const mE of this.chips.values()) mE.stop();
        this.chips.clear(), null === (EE = this.sparkles) || void 0 === EE || EE.stop(), this.sparkles = null
      }
      setPoint(EE, mE, XE, uE, OE) {
        const pE = 4 * EE;
        this.points[pE] = mE, this.points[pE + 1] = XE, this.points[pE + 2] = uE, this.points[pE + 3] = OE
      }
    }
    const Nu = "SpecialAction1",
      Fu = "KeyY",
      wu = "KeyX";

    function Gu(EE) {
      let {
        placement: mE
      } = EE;
      const XE = (0, DE.f)(sX, mE.getView()),
        {
          t: uE
        } = (0, CE.F)(),
        {
          isTouchScreen: OE
        } = (0, UE.m)(["isTouchScreen"]),
        lE = (0, pE.useContext)(bE),
        IE = null !== XE,
        ME = IE && !XE.blocked && !XE.waiting;
      if ((0, JE.e)((EE => IE && !EE.repeat && !(0, TE.isTypingInInput)() && !(0, LE.v)() && !OE), (EE => {
          const XE = function(EE, mE, XE) {
            if (EE === wu) return mE.stop;
            if (EE === Fu) return XE ? mE.build : nu;
            return qE.v[Nu].includes(EE) ? mE.rotate : null
          }(EE.code, mE, ME);
          null !== XE && (EE.stopPropagation(), XE())
        })), !IE) return null;
      let AE = OE ? "plotsGame:placementHintTouch" : "plotsGame:placementHint";
      return XE.blocked ? AE = "plotsGame:placementOffPlot" : XE.toClear > 0 ? AE = "plotsGame:placementClear" : "placeSpot" !== lE.hint && "placeBuild" !== lE.hint || (AE = null), (0, KE.jsx)(eE.g, {
        placement: "bottom",
        children: (0, KE.jsxs)("div", {
          ref: lE.placementCardRef,
          className: "PlotsPlacementCard",
          children: [(0, KE.jsx)("div", {
            className: "PlotsPlacementCardTitle SmallTextBold",
            children: uE(QE(XE.id).displayName.translationKey)
          }), null !== AE && (0, KE.jsx)("div", {
            className: cE()("PlotsPlacementCardHint SmallTextLight", {
              Nudge: XE.refusals > 0
            }),
            children: uE(AE)
          }, XE.refusals), (0, KE.jsxs)("div", {
            className: "PlotsPlacementCardButtons",
            children: [(0, KE.jsxs)(rX.f, {
              onClick: mE.rotate,
              children: [(0, KE.jsx)(vu, {
                noaAction: Nu
              }), uE("plotsGame:placementRotate")]
            }), (0, KE.jsxs)(rX.P, {
              onClick: mE.stop,
              children: [(0, KE.jsx)(vu, {
                keyCode: wu
              }), uE("general:cancel")]
            }), (0, KE.jsx)("span", {
              ref: lE.buildRef,
              className: cE()("PlotsPlacementBuild", {
                Pulse: "placeBuild" === lE.hint && ME && OE
              }),
              children: (0, KE.jsxs)(rX.o, {
                disabled: !ME,
                onClick: mE.build,
                children: [(0, KE.jsx)(vu, {
                  keyCode: Fu
                }), uE("plotsGame:placementBuild")]
              })
            })]
          })]
        })
      })
    }

    function vu(EE) {
      return (0, KE.jsx)(oE.c, {
        className: "PlotsPlacementKey",
        ...EE
      })
    }

    function nu() {}
    var Vu = XE(4206),
      Yu = XE(12805),
      ku = XE(2682),
      ru = XE(1593);
    const Zu = {
      own: "crown",
      shared: "user-group",
      other: "house"
    };

    function du(EE) {
      let {
        hud: mE
      } = EE;
      const XE = (0, DE.f)(mm, mE.getPlot()),
        [uE, OE] = (0, pE.useState)(null),
        lE = (0, Yu.I)(uE);
      if ("none" === XE[0]) return null;
      const [, UE, qE, CE, IE, LE] = XE;
      return (0, KE.jsx)("div", {
        className: cE()("PlotsPlotBannerContainer", {
          Below: lE
        }),
        children: (0, KE.jsx)(au, {
          plotX: UE,
          plotZ: qE,
          ownerName: CE,
          ownerId: IE,
          relation: LE,
          plaqueRef: OE
        }, `${UE},${qE}`)
      })
    }

    function au(EE) {
      var mE, XE;
      let {
        plotX: uE,
        plotZ: OE,
        ownerName: pE,
        ownerId: lE,
        relation: UE,
        plaqueRef: DE
      } = EE;
      const {
        t: qE
      } = (0, CE.F)(), IE = (0, ku.k)("hiddenPlayerNames"), LE = (0, ku.k)("players"), ME = null === lE ? null : null !== (mE = null === (XE = LE.byId[lE]) || void 0 === XE ? void 0 : XE.cosmetics) && void 0 !== mE ? mE : null, eE = qE("plotsGame:plotBannerCoords", {
        x: uE,
        z: OE
      }), PE = "own" === UE || null !== pE;
      return (0, KE.jsxs)("div", {
        ref: DE,
        className: cE()("PlotsPlotBanner", {
          Own: "own" === UE,
          Shared: "shared" === UE
        }),
        role: "status",
        children: [(0, KE.jsxs)("span", {
          className: cE()("PlotsPlotBannerSeal", {
            Face: null !== ME
          }),
          children: [null !== ME && (0, KE.jsx)(Vu.e, {
            cosmetics: ME
          }), null === ME && (0, KE.jsx)(AE.d, {
            name: Zu[UE]
          })]
        }), (0, KE.jsxs)("div", {
          className: "PlotsPlotBannerText",
          children: [(0, KE.jsxs)("div", {
            className: "PlotsPlotBannerTitle SmallTextBold",
            children: ["own" === UE && qE("plotsGame:plotBannerYours"), "own" !== UE && null !== pE && qE("plotsGame:plotBannerOwner", {
              name: (0, ru.f)(pE, IE)
            }), !PE && eE]
          }), PE && (0, KE.jsxs)("div", {
            className: "PlotsPlotBannerCoords SmallTextLight",
            children: [eE, "shared" === UE && (0, KE.jsx)("span", {
              className: "PlotsPlotBannerBadge",
              children: qE("plotsGame:plotBannerShared")
            })]
          })]
        })]
      })
    }
    const tu = function(EE, mE, XE, uE) {
      let {
        localPlayerId: OE
      } = uE;
      const UE = new Om;
      let DE = null,
        qE = null,
        CE = null,
        IE = null,
        cE = null,
        LE = null;
      const ME = [];
      return {
        onCreate: EE => {
          DE = new xu(EE, OE);
          const mE = new Em;
          qE = new su(EE, OE, DE, mE), CE = new BX(EE, OE), IE = new fE(EE, CE), cE = new kX(EE, OE, qE.nextCell), LE = new Bu(EE), ME.push((0, lE.P)((0, pE.createElement)(nX, {
            hud: UE,
            guide: cE,
            tracker: mE,
            placement: CE
          }, (0, pE.createElement)(du, {
            hud: UE
          }), (0, pE.createElement)(WE, {
            journal: IE
          }), (0, pE.createElement)(NX, {
            placement: CE
          }), (0, pE.createElement)(Gu, {
            placement: CE
          })), {
            content: (0, pE.createElement)(Pu, {
              journal: IE,
              hud: UE,
              guide: cE
            })
          }))
        },
        KI: () => {
          LE.KI(), qE.KI(), CE.KI(), IE.KI()
        },
        onPlayerAttemptAltAction: (EE, mE, XE, uE, OE, pE) => {
          if (null !== pE) return void qE.holdPressOnEntity();
          const lE = void 0 === mE ? null : [mE, XE, uE];
          return qE.attemptAltAction(lE)
        },
        onPlayerClickUp: () => {
          qE.endPress()
        },
        onAfterRender: (EE, mE) => {
          CE.afterRender(mE), qE.afterRender(mE), cE.afterRender(mE)
        },
        onClose: () => {
          for (const EE of ME) EE();
          DE.dispose(), qE.dispose(), CE.dispose(), DE = null, qE = null, CE = null, IE = null, cE = null, LE = null
        },
        onReceivedMessageFromServer: (EE, mE) => {
          if ("plotsPlot" === EE) UE.receivePlot(mE);
          else if ("plotsBlueprint" === EE) {
            const EE = mE;
            qE.RI(EE), CE.RI(EE)
          } else "plotsJournal" === EE ? IE.RI(mE) : "plotsJournalOpen" === EE ? IE.openFromServer(mE) : "plotsPreviewEnd" === EE ? CE.endFromServer() : "plotsGuide" === EE ? UE.receiveGuide(mE) : "plotsGuideDone" === EE && UE.receiveGuideDone()
        }
      }
    }
  },
  64394: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => uE,
      e: () => UE,
      f: () => OE
    });
    const uE = 1 / .6;

    function OE(EE, mE, XE) {
      return {
        at: EE,
        colours: [mE, XE],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const pE = {
      kind: "smokePuff"
    };

    function lE(EE) {
      const [
        [mE, XE, uE],
        [OE, pE, lE]
      ] = EE.colours, [UE, DE] = "number" === typeof EE.alpha ? [EE.alpha, EE.alpha] : EE.alpha, qE = {
        minColor: [mE, XE, uE, UE],
        maxColor: [OE, pE, lE, DE]
      }, CE = [{
        timeFraction: 0,
        ...qE
      }];
      return EE.hold && CE.push({
        timeFraction: EE.hold,
        ...qE
      }), CE.push({
        timeFraction: 1,
        minColor: [mE, XE, uE, 0],
        maxColor: [OE, pE, lE, 0]
      }), CE
    }
    class UE {
      constructor(EE, mE, XE) {
        this.style = EE, this.capacity = mE, this.half = XE, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(EE, mE, XE) {
        var uE;
        let OE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (XE === this.lastFrame) return !1;
        if (this.lastFrame = XE, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const pE = null !== (uE = this.particles) && void 0 !== uE ? uE : this.make(EE, mE, XE);
        return pE && (pE.moveTo(mE, this.half), pE.emit(OE)), !0
      }
      make(EE, mE, XE) {
        if (XE - this.failedFrame < this.retryFrames && XE >= this.failedFrame) return null;
        const OE = EE.createParticles(function(EE, mE) {
          var XE, OE;
          return {
            texture: null !== (XE = EE.texture) && void 0 !== XE ? XE : EE.soft ? pE : "square_particle",
            capacity: mE,
            minLifeTime: EE.life[0] / uE,
            maxLifeTime: EE.life[1] / uE,
            minEmitPower: EE.power[0] * uE,
            maxEmitPower: EE.power[1] * uE,
            minSize: EE.size[0],
            maxSize: EE.size[1],
            emitRate: 0,
            gravity: [0, EE.lift * uE * uE, 0],
            dir1: [-EE.spread, 1, -EE.spread],
            dir2: [EE.spread, 1, EE.spread],
            colorGradients: EE.ramp ? (OE = EE.ramp, OE.map((EE => {
              let {
                at: mE,
                colours: [
                  [XE, uE, OE],
                  [pE, lE, UE]
                ],
                alpha: DE
              } = EE;
              return {
                timeFraction: mE,
                minColor: [XE, uE, OE, DE],
                maxColor: [pE, lE, UE, DE]
              }
            }))) : lE(EE),
            blendMode: EE.blendMode,
            shrinkFrom: EE.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: mE,
          half: this.half
        });
        return OE.isLive() ? (this.retryFrames = 0, this.particles = OE, OE) : (OE.dispose(), this.failedFrame = XE, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var EE;
        null === (EE = this.particles) || void 0 === EE || EE.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  42420: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => lE,
      e: () => UE,
      h: () => DE
    });
    const uE = new Map,
      OE = [];

    function pE() {
      for (const EE of OE) EE()
    }

    function lE(EE) {
      var mE;
      return uE.set(EE, (null !== (mE = uE.get(EE)) && void 0 !== mE ? mE : 0) + 1), pE(), () => {
        const mE = uE.get(EE) - 1;
        0 === mE ? uE.delete(EE) : uE.set(EE, mE), pE()
      }
    }

    function UE() {
      return [...uE.keys()]
    }

    function DE(EE) {
      OE.push(EE)
    }
  },
  38564: (EE, mE, XE) => {
    XE.d(mE, {
      A: () => KE,
      D: () => gE,
      F: () => WE,
      G: () => fE,
      H: () => xE,
      b: () => DE,
      f: () => SE,
      i: () => UE,
      l: () => BE,
      p: () => zE,
      s: () => bE,
      t: () => RE,
      v: () => sE,
      y: () => jE
    });
    var uE = XE(51);
    const OE = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      pE = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      lE = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      UE = pE.filter((EE => "docsButton" !== EE)),
      DE = lE.filter((EE => "aiHelperButton" !== EE)),
      qE = "codeEditorTutorials",
      CE = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      IE = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let cE = null,
      LE = null;
    const ME = new Set,
      eE = new Set;
    let AE = null;
    const PE = new Set,
      oE = new Set;

    function JE() {
      oE.forEach((EE => {
        EE()
      }))
    }

    function TE() {
      if (!cE) {
        const EE = uE.f.getItem(qE);
        cE = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof EE && null !== EE ? EE : {}
        }
      }
      return cE
    }

    function yE(EE) {
      const mE = TE();
      mE[EE] || (cE = {
        ...mE,
        [EE]: !0
      }, uE.f.setItem(qE, cE))
    }

    function bE(EE) {
      return "docsOverview" === EE ? pE : "aiHelperOverview" === EE ? lE : LE ? OE[LE] : []
    }

    function HE(EE) {
      return ("worldCodeButton" !== EE || !TE().worldCodeIntroShown) && !PE.has(EE)
    }

    function hE(EE) {
      var mE;
      return (null === (mE = AE) || void 0 === mE ? void 0 : mE.name) === EE ? AE.stepsDone : ME
    }

    function jE(EE, mE) {
      if (! function(EE) {
          return AE ? AE.name === EE : "welcome" === EE
        }(EE) || !HE(mE) || hE(EE).has(mE)) return !1;
      if (AE) return !0;
      const XE = CE[mE];
      return XE ? !TE()[XE] || eE.has(mE) : !TE()[IE[EE]]
    }

    function zE(EE) {
      var mE;
      return null !== (mE = bE(EE).find((mE => jE(EE, mE)))) && void 0 !== mE ? mE : null
    }

    function QE(EE) {
      var mE;
      yE(IE[EE]), (null === (mE = AE) || void 0 === mE ? void 0 : mE.name) === EE && (AE = null)
    }

    function SE(EE) {
      const mE = (AE ? [AE.name] : ["welcome", "docsOverview"]).find((mE => zE(mE) === EE));
      if (!mE) return;
      hE(mE).add(EE);
      const XE = CE[EE];
      XE && (yE(XE), AE || eE.add(EE)), null === zE(mE) && QE(mE), JE()
    }

    function iE(EE, mE) {
      const XE = bE(EE),
        uE = hE(EE);
      for (let OE = XE.indexOf(mE) - 1; OE >= 0; OE--)
        if (uE.has(XE[OE]) && HE(XE[OE])) return XE[OE];
      return null
    }

    function sE(EE, mE) {
      return null !== iE(EE, mE)
    }

    function RE(EE, mE) {
      const XE = iE(EE, mE);
      XE && (hE(EE).delete(XE), JE())
    }

    function BE(EE) {
      QE(EE), "welcome" === EE && bE("welcome").forEach((EE => {
        const mE = CE[EE];
        mE && yE(mE)
      })), JE()
    }

    function fE(EE) {
      AE = {
        name: EE,
        stepsDone: new Set
      }, JE()
    }

    function KE() {
      (AE || 0 !== ME.size || 0 !== eE.size) && (AE = null, ME.clear(), eE.clear(), JE())
    }

    function gE(EE, mE) {
      const XE = mE ? EE : LE === EE ? null : LE;
      XE !== LE && (LE = XE, JE())
    }

    function WE(EE, mE) {
      PE.has(EE) === mE && (mE ? PE.delete(EE) : PE.add(EE), JE())
    }

    function xE(EE) {
      return oE.add(EE), () => {
        oE.delete(EE)
      }
    }
  },
  64986: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => lE,
      e: () => IE
    });
    var uE = XE(9704),
      OE = XE(9729),
      pE = XE(9741);
    const lE = [0, 0, 0, 1, 1, 1],
      UE = (0, OE.e)([
        [2, 0, 2, 6, 6, 6]
      ]),
      DE = (0, OE.e)([
        [3, 0, 3, 5, 5, 5]
      ]),
      qE = (0, OE.e)([
        [3, 3, 3, 5, 8, 5]
      ]),
      CE = [0, 1, 2, 3].map((EE => (0, OE.e)((0, OE.o)([
        [3, 2, 0, 5, 7, 3]
      ], EE))));

    function IE(EE) {
      const {
        RY: mE,
        model: XE,
        blockModel: OE,
        meta: IE
      } = uE.f[EE];
      return void 0 !== mE ? mE : "CentreCross" === XE ? UE : null !== OE && void 0 !== OE && OE.startsWith("torch") ? IE.halfblockPlacement === pE.e.side ? CE[IE.rot - 1] : IE.halfblockPlacement === pE.e.top ? qE : DE : lE
    }
  },
  64408: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => DE,
      e: () => UE
    });
    var uE = XE(9704),
      OE = XE(9750),
      pE = XE(9759);
    const lE = OE.p.map((EE => {
      let {
        dx: mE,
        dz: XE
      } = EE;
      return [mE, 0, XE]
    }));

    function UE(EE) {
      const mE = uE.f[EE];
      return !!mE && EE !== uE.c && !mE.model && !mE.Oc && !1 !== mE.solid && !mE.RY
    }
    class DE {
      constructor(EE) {
        this.model = EE, this.reshapeOffsets = [...lE, [0, -1, 0]]
      }
      handles(EE) {
        const mE = uE.f[EE];
        return (null === mE || void 0 === mE ? void 0 : mE.model) === this.model && void 0 !== mE.attachedTop
      }
      affects(EE) {
        return this.handles(EE) || UE(EE) || (0, pE.k)(uE.f[EE])
      }
      shape(EE, mE, XE, lE, DE) {
        let qE = this.handles(EE(mE, XE + 1, lE)) ? OE.k : 0;
        return OE.p.forEach(((DE, CE) => {
          let {
            dx: IE,
            dz: cE
          } = DE;
          const LE = EE(mE + IE, XE, lE + cE);
          (this.handles(LE) || UE(LE) || function(EE, mE) {
            const XE = uE.f[EE];
            return (0, pE.k)(XE) && (0, pE.i)(XE.meta.rot) === (0 !== OE.p[mE].dx)
          }(LE, CE)) && (qE |= 1 << CE)
        })), (0, uE.j)((0, OE.l)(uE.f[DE].meta.rootName, qE))
      }
    }
  },
  42179: (EE, mE, XE) => {
    function uE(EE, mE) {
      return null === EE || null === mE ? EE === mE : EE[0] === mE[0] && EE[1] === mE[1] && EE[2] === mE[2]
    }

    function OE(EE) {
      return [EE[0] + .5, EE[1] + .5, EE[2] + .5]
    }
    XE.d(mE, {
      d: () => OE,
      f: () => uE
    })
  },
  42247: (EE, mE, XE) => {
    function uE(EE) {
      return EE.includes("Leaf Bed")
    }

    function OE(EE) {
      return / Bed(?: Head)?(?:\||$)/.test(EE) && !uE(EE)
    }

    function pE(EE) {
      return EE.includes(" Strongbed")
    }

    function lE(EE) {
      return uE(EE) || OE(EE) || pE(EE)
    }
    XE.d(mE, {
      d: () => lE,
      e: () => uE,
      g: () => pE,
      j: () => OE
    })
  },
  42244: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => UE
    });
    var uE = XE(42247),
      OE = XE(9704);
    let pE = null;

    function lE() {
      if (null !== pE) return pE;
      const EE = [],
        mE = [],
        XE = [],
        lE = [];
      for (const pE of Object.keys(OE.l))(0, uE.e)(pE) ? EE.push(pE) : (0, uE.j)(pE) && mE.push(pE), (0, uE.g)(pE) && XE.push(pE), (pE.includes(" Bed Head") || pE.includes(" Strongbed Head")) && lE.push(pE);
      return pE = {
        leafBeds: EE,
        woolBeds: mE,
        strongBeds: XE,
        beds: [...EE, ...mE, ...XE],
        bedHeads: lE
      }, pE
    }
    const UE = {
      get leafBeds() {
        return lE().leafBeds
      },
      get woolBeds() {
        return lE().woolBeds
      },
      get strongBeds() {
        return lE().strongBeds
      },
      get beds() {
        return lE().beds
      },
      get bedHeads() {
        return lE().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  64924: EE => {
    EE.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);