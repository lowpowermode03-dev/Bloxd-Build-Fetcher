export const id = 28;
export const ids = [28];
export const modules = {
  39822: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => PD,
      h: () => MD,
      k: () => AD,
      m: () => CD
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(70),
      TD = aD(85),
      vD = aD(1885),
      nD = aD(2012),
      sD = aD(1883),
      ID = aD(1606),
      uD = aD(1522),
      yD = aD(39829),
      SD = aD(1435);

    function CD(DD) {
      const [ED, aD] = (0, kD.useState)((() => (0, yD.o)(DD)));
      return (0, kD.useEffect)((() => (aD((0, yD.o)(DD)), (0, yD.N)((() => {
        aD((0, yD.o)(DD))
      })))), [DD]), ED
    }

    function FD(DD, ED) {
      "function" === typeof DD ? DD(ED) : DD && (DD.current = ED)
    }

    function jD(DD) {
      let {
        tutorial: ED,
        step: aD,
        enabled: cD = !0
      } = DD;
      const mD = CD(ED);
      return cD && mD === aD
    }

    function VD(DD, ED) {
      const aD = (0, yD.r)(DD),
        cD = aD.indexOf(ED);
      return !aD.slice(cD + 1).some((ED => (0, yD.x)(DD, ED)))
    }

    function eD(DD, ED, aD, cD) {
      let {
        tutorial: mD,
        step: kD,
        waitForClick: TD = !1,
        onPrevious: vD
      } = DD;
      const nD = ED && (0, yD.t)(mD, kD),
        sD = ED && !VD(mD, kD),
        uD = TD ? cD : aD;
      let SD = null;
      nD ? SD = () => {
        null === vD || void 0 === vD || vD(), (0, yD.s)(mD, kD)
      } : sD && (SD = () => {
        (0, yD.k)(mD)
      }), (0, ID.v)("popup", null !== uD && void 0 !== uD ? uD : aD, SD, ED && null !== uD, null, nD ? void 0 : "controller:menusSkipTutorial")
    }

    function bD(DD) {
      let {
        tutorial: ED,
        step: aD,
        text: cD,
        waitForClick: mD = !1,
        onPrevious: kD
      } = DD;
      const {
        t: TD
      } = (0, uD.H)(), vD = VD(ED, aD);
      return (0, SD.jsxs)(SD.Fragment, {
        children: [(0, SD.jsx)("div", {
          className: "TutorialStepText",
          children: cD
        }), (0, SD.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, yD.t)(ED, aD) && (0, SD.jsx)(nD.i, {
            className: "TutorialStepButton",
            onClick: () => {
              null === kD || void 0 === kD || kD(), (0, yD.s)(ED, aD)
            },
            children: TD("tutorial:back")
          }), !mD && (0, SD.jsx)(nD.h, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, yD.f)(aD)
            },
            padDefaultFocus: !0,
            children: TD(vD ? "tutorial:done" : "tutorial:next")
          }), !vD && (0, SD.jsx)(nD.i, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, yD.k)(ED)
            },
            children: TD("tutorial:skip")
          })]
        })]
      })
    }
    const WD = 6;

    function wD(DD) {
      let {
        rect: ED,
        margin: aD
      } = DD;
      const cD = Math.max(0, ED.top - aD),
        mD = ED.bottom + aD,
        kD = Math.max(0, ED.left - aD),
        TD = ED.right + aD;
      return (0, SD.jsxs)(SD.Fragment, {
        children: [(0, SD.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: cD
          }
        }), (0, SD.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: mD,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, SD.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: cD,
            left: 0,
            width: kD,
            height: mD - cD
          }
        }), (0, SD.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: cD,
            left: TD,
            right: 0,
            height: mD - cD
          }
        })]
      })
    }

    function MD(DD) {
      let {
        target: ED,
        placement: aD,
        boxRef: cD,
        className: nD,
        spotlight: ID = !0,
        spotlightMargin: uD = WD,
        children: yD
      } = DD;
      const {
        getArrowProps: CD,
        getTooltipProps: FD,
        setTooltipRef: jD,
        setTriggerRef: VD,
        update: eD
      } = (0, vD.c)({
        placement: aD,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, uD]
      });
      (0, kD.useLayoutEffect)((() => {
        VD(ED)
      }), [ED, VD]);
      const bD = function(DD, ED) {
        const [aD, cD] = (0, kD.useState)(null);
        return (0, kD.useEffect)((() => {
          if (!ED || !DD) return void cD(null);
          let aD = 0,
            mD = null;
          const kD = () => {
            const ED = DD.getBoundingClientRect();
            mD && ED.left === mD.left && ED.top === mD.top && ED.width === mD.width && ED.height === mD.height || (mD = ED, cD(ED)), aD = requestAnimationFrame(kD)
          };
          return kD(), () => {
            cancelAnimationFrame(aD)
          }
        }), [DD, ED]), aD
      }(ED, ID);
      (0, kD.useEffect)((() => {
        null === eD || void 0 === eD || eD()
      }), [bD, eD]), (0, kD.useEffect)((() => {
        if (ID || !ED || !eD) return;
        const DD = new ResizeObserver((() => {
          eD()
        }));
        return DD.observe(ED), ED.parentElement && DD.observe(ED.parentElement), () => {
          DD.disconnect()
        }
      }), [ED, ID, eD]), (0, kD.useEffect)((() => {
        ID && (null === ED || void 0 === ED || ED.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [ED, ID]);
      const MD = (0, kD.useCallback)((DD => {
        jD(DD), cD && (cD.current = DD)
      }), [jD, cD]);
      return (0, TD.createPortal)((0, SD.jsxs)(SD.Fragment, {
        children: [bD && (0, SD.jsx)(wD, {
          rect: bD,
          margin: uD
        }), (0, SD.jsxs)("div", {
          ref: MD,
          ...FD({
            className: mD()("tooltip-container SmallTextLight TutorialStep", nD)
          }),
          children: [yD, (0, SD.jsx)("div", {
            ...CD({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, sD.k)())
    }
    const AD = (0, kD.forwardRef)((function(DD, ED) {
      let {
        placement: aD = "right",
        children: cD,
        ...mD
      } = DD;
      const TD = jD(mD),
        vD = (0, kD.useRef)(null),
        nD = (0, kD.useRef)(null);
      eD(mD, TD, vD, nD);
      const [sD, ID] = (0, kD.useState)(null), uD = cD.ref, yD = (0, kD.useCallback)((DD => {
        nD.current = DD, ID(DD), FD(ED, DD), FD(uD, DD)
      }), [ED, uD]);
      return (0, SD.jsxs)(SD.Fragment, {
        children: [(0, kD.cloneElement)(cD, {
          ref: yD
        }), TD && (0, SD.jsx)(MD, {
          target: sD,
          placement: aD,
          boxRef: vD,
          children: (0, SD.jsx)(bD, {
            ...mD
          })
        })]
      })
    }));

    function PD(DD) {
      const ED = jD(DD),
        aD = (0, kD.useRef)(null);
      return eD(DD, ED, aD, null), ED ? (0, TD.createPortal)((0, SD.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, SD.jsx)("div", {
          ref: aD,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, SD.jsx)(bD, {
            ...DD
          })
        })
      }), (0, sD.k)()) : null
    }
  },
  66227: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => sD,
      e: () => cD,
      h: () => vD,
      j: () => mD,
      l: () => TD
    });
    const cD = 1.001,
      mD = .501,
      kD = .025,
      TD = .75;
    const vD = .08,
      nD = 4;

    function sD() {
      const DD = mD,
        ED = kD,
        aD = DD - ED / 2,
        cD = (2 * DD - 2 * ED) / (2 * nD - 1),
        TD = [];
      for (const mD of [-aD, aD])
        for (const kD of [-aD, aD])
          for (let aD = 0; aD < nD; aD++) {
            const vD = -DD + ED + cD * (2 * aD + .5);
            TD.push([cD, ED, ED, vD, mD, kD]), TD.push([ED, cD, ED, mD, vD, kD]), TD.push([ED, ED, cD, mD, kD, vD])
          }
      for (const mD of [-aD, aD])
        for (const DD of [-aD, aD])
          for (const cD of [-aD, aD]) TD.push([ED, ED, ED, mD, DD, cD]);
      return TD
    }
  },
  66756: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => vD,
      d: () => nD,
      f: () => TD,
      j: () => sD,
      k: () => ID
    });
    var cD = aD(66765),
      mD = aD(66229);
    const kD = .35,
      TD = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      vD = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      nD = [.95, .2, .15];
    class sD {
      constructor() {
        this.groups = []
      }
      add(DD, ED, aD, mD, kD) {
        let TD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : cD.d;
        for (const cD of this.groups)
          if (yD(cD, mD, kD)) return cD.cells.push(DD, ED, aD), void cD.boxes.push(TD);
        this.groups.push({
          rgb: mD,
          look: kD,
          cells: [DD, ED, aD],
          boxes: [TD]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class ID {
      constructor(DD) {
        this.api = DD, this.shown = []
      }
      show(DD) {
        const ED = [];
        for (const aD of DD) {
          const DD = this.shown.findIndex((DD => {
            let {
              group: ED
            } = DD;
            return yD(ED, aD.rgb, aD.look) && SD(ED, aD)
          })); - 1 === DD ? ED.push(this.build(aD)) : (ED.push(this.shown[DD]), this.shown.splice(DD, 1))
        }
        this.dispose(), this.shown = ED
      }
      dispose() {
        for (const {
            meshes: DD
          }
          of this.shown)
          for (const ED of DD) this.api.disposeGameMesh(ED);
        this.shown = []
      }
      build(DD) {
        const {
          rgb: ED,
          look: aD,
          boxes: cD
        } = DD, TD = [ED[0] + (1 - ED[0]) * kD, ED[1] + (1 - ED[1]) * kD, ED[2] + (1 - ED[2]) * kD], vD = [this.buildMesh(DD.cells, ED, aD.alpha, ((DD, ED, mD, kD) => {
          uD(DD, ED, mD, cD[kD], aD.size, !1)
        })), this.buildMesh(DD.cells, TD, aD.alpha, ((DD, ED, mD, kD) => {
          uD(DD, ED, mD, cD[kD], aD.size, !0)
        }))];
        return aD.crossed && vD.push(this.buildMesh(DD.cells, ED, .9, ((DD, ED, cD) => {
          (0, mD.j)(DD, ED, cD, aD.size + .01, .12)
        }))), {
          group: DD,
          meshes: vD
        }
      }
      buildMesh(DD, ED, aD, cD) {
        const mD = [DD[0], DD[1], DD[2]],
          kD = [],
          TD = [];
        for (let vD = 0; vD < DD.length; vD += 3) cD(kD, TD, [DD[vD] - mD[0] + .5, DD[vD + 1] - mD[1] + .5, DD[vD + 2] - mD[2] + .5], vD / 3);
        return this.api.createGameMesh({
          positions: kD,
          indices: TD
        }, {
          rgb: [ED[0], ED[1], ED[2]],
          alpha: aD
        }, mD)
      }
    }

    function uD(DD, ED, aD, cD, kD, TD) {
      for (let vD = 0; vD < cD.length; vD += 6) {
        const nD = [0, 0, 0],
          sD = [0, 0, 0];
        for (let DD = 0; DD < 3; DD++) nD[DD] = aD[DD] + ((cD[vD + DD] + cD[vD + DD + 3]) / 2 - .5) * kD, sD[DD] = (cD[vD + DD + 3] - cD[vD + DD]) * kD;
        (0, mD.g)(DD, ED, nD, sD, TD)
      }
    }

    function yD(DD, ED, aD) {
      return DD.rgb[0] === ED[0] && DD.rgb[1] === ED[1] && DD.rgb[2] === ED[2] && DD.look === aD
    }

    function SD(DD, ED) {
      if (DD.cells.length !== ED.cells.length) return !1;
      for (let aD = 0; aD < DD.cells.length; aD++)
        if (DD.cells[aD] !== ED.cells[aD]) return !1;
      return DD.boxes.every(((DD, aD) => DD === ED.boxes[aD]))
    }
  },
  66771: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      default: () => Vm
    });
    const cD = [0, 90, 180, 270],
      mD = "plotsBlueprintRequest";
    var kD = aD(70),
      TD = aD(4997),
      vD = aD(25),
      nD = aD(2e3),
      sD = aD(2740),
      ID = aD(1522),
      uD = aD(1399),
      yD = aD.n(uD),
      SD = aD(2238),
      CD = aD(43601),
      FD = aD(43128),
      jD = aD(1911),
      VD = aD(2915),
      eD = aD(2734),
      bD = aD(6790),
      WD = aD(2478);

    function wD() {}
    const MD = (0, kD.createContext)({
      hint: null,
      journalRef: wD,
      placementCardRef: wD,
      buildRef: wD
    });
    var AD = aD(28);
    const PD = [
        ["farm_hut", "farm_house", "farm_barn"],
        ["rusticHome_tent", "rusticHome_cabin", "rusticHome_house"],
        ["market_stand", "market_stall", "market_shop"],
        ["castle_wall", "castle_gate", "castle_tower"]
      ],
      ND = {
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
      GD = ["small", "medium", "large"].flatMap((DD => PD.flat().filter((ED => ND[ED].tier === DD))));

    function tD(DD) {
      return ND[DD]
    }
    const KD = new Map(PD.flatMap((DD => DD.slice(1).map(((ED, aD) => [ED, DD[aD]])))));

    function HD(DD) {
      var ED;
      return null !== (ED = KD.get(DD)) && void 0 !== ED ? ED : null
    }
    const QD = {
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

    function rD(DD, ED) {
      const aD = new Set(DD),
        cD = function(DD) {
          const ED = new Set(DD);
          return new Set(GD.filter((DD => {
            const aD = HD(DD);
            return null === aD || ED.has(aD)
          })))
        }(aD);
      return GD.map((DD => {
        const mD = DD === ED;
        if (aD.has(DD)) return {
          id: DD,
          active: mD,
          note: null,
          state: "completed",
          unlockedBy: null
        };
        const kD = QD[DD],
          TD = void 0 === kD || kD.firstBuild && aD.size > 0 ? null : kD.key;
        return cD.has(DD) ? {
          id: DD,
          active: mD,
          note: TD,
          state: "open",
          unlockedBy: null
        } : {
          id: DD,
          active: mD,
          note: TD,
          state: "locked",
          unlockedBy: HD(DD)
        }
      }))
    }
    const qD = "plotsJournalChanged";
    class BD {
      constructor(DD, ED) {
        this.api = DD, this.placement = ED, this.pages = null, this.openRequested = null, this.openedOffered = !1, this.reported = new Set, this.onOpened = () => {
          this.placement.stop(), this.report(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
        }, this.build = DD => {
          this.placement.start(DD), (0, TD.n)()
        }, this.putAway = () => {
          this.api.sendMessageToServer(mD, {
            plotsBlueprintAction: "plotsCancel"
          })
        }
      }
      getPages() {
        return this.pages
      }
      Wy(DD) {
        let [, ED, aD] = DD;
        this.pages = rD(ED, aD), AD.l.Ou(qD, this.pages, !0)
      }
      openFromServer(DD) {
        let [, ED] = DD;
        this.openRequested = ED, this.My()
      }
      My() {
        const DD = this.openRequested;
        null === DD || vD.d.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, SD.t)() || (0, WD.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = DD, (0, TD.F)()))
      }
      report(DD) {
        this.reported.has(DD) || (this.reported.add(DD), this.api.sendMessageToServer(mD, {
          plotsBlueprintAction: "plotsReport",
          plotsReportStep: DD
        }))
      }
    }
    var JD = aD(1435);
    const RD = "KeyJ";

    function XD(DD) {
      let {
        journal: ED
      } = DD;
      const aD = (0, nD.i)(qD, ED.getPages()),
        {
          isTouchScreen: cD
        } = (0, vD.n)(["isTouchScreen"]),
        {
          t: mD
        } = (0, ID.H)(),
        sD = (0, kD.useContext)(MD),
        uD = null !== aD;
      return (0, kD.useEffect)((() => uD ? (0, CD.d)(RD) : void 0), [uD]), (0, bD.c)((DD => uD && DD.code === RD && !DD.repeat && !(0, WD.isTypingInInput)()), (DD => {
        (0, SD.X)(DD, !0, TD.F)
      })), null === aD ? null : (0, JD.jsx)(FD.e, {
        placement: "topRight",
        children: (0, JD.jsx)("div", {
          className: "PlotsJournalButtonContainer",
          children: (0, JD.jsxs)("button", {
            ref: sD.journalRef,
            type: "button",
            className: yD()("PlotsJournalButton SmallTextBold", {
              Touch: cD
            }),
            onClick: TD.F,
            children: [(0, JD.jsx)("span", {
              className: "PlotsJournalButtonIcon",
              children: (0, JD.jsx)(VD.e, {
                itemName: "Book",
                amount: 0
              })
            }), mD("plotsGame:journalButton"), !cD && (0, JD.jsx)(eD.e, {
              className: "PlotsJournalButtonKey",
              keyCode: RD
            }), "openJournal" === sD.hint && (0, JD.jsx)(jD.e, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon HandLeftAnim PlotsJournalButtonHand"
            })]
          })
        })
      })
    }
    var oD = aD(10504);
    const LD = [0, 90, 180, 270],
      xD = /^(meta\|rot\d)\|([lrud]+)$/,
      iD = "nesw",
      zD = /^meta\|([nesw]*)\|?(Stacked)?$/,
      fD = ["nx", "px", "ny", "py", "nz", "pz"],
      lD = [
        [-1, 0, 0],
        [1, 0, 0],
        [0, -1, 0],
        [0, 1, 0],
        [0, 0, -1],
        [0, 0, 1]
      ],
      hD = /^meta\|conn\|([a-z_]+)$/;

    function YD(DD, ED, aD) {
      const cD = new Set(DD.split("_").map((DD => {
        const [cD, mD, kD] = lD[fD.indexOf(DD)];
        let [TD, vD] = [cD, kD];
        aD && ([TD, vD] = [vD, TD]);
        for (let aD = 0; aD < ED; aD++)[TD, vD] = [-vD, TD];
        return lD.findIndex((DD => DD[0] === TD && DD[1] === mD && DD[2] === vD))
      })));
      return fD.filter(((DD, ED) => cD.has(ED))).join("_")
    }
    const UD = /^(meta\|rot\d(?:\|Up|\|Down)?)\|conn\|([a-z_]+)$/,
      pD = /(?:^| )Glass Pane$/,
      gD = /^Patterned .+ Glass Pane$/,
      ZD = /^meta\|([xz])(?:\|([a-z_]+))?$/,
      OD = /^meta\|arms\|([a-z_]+)(?:\|([xz]))?$/,
      dD = {
        x: "ny_py_nz_pz",
        z: "nx_px_ny_py"
      };

    function DE(DD) {
      const ED = DD.split("_").filter((DD => !DD.endsWith("y")));
      return 2 !== ED.length ? void 0 : ED[0][0] === ED[1][0] ? "z" : "x"
    }
    const EE = function(DD) {
      const ED = new WeakMap;
      return (aD, cD) => {
        let mD = ED.get(aD);
        return void 0 === mD && (mD = DD(aD, cD), ED.set(aD, mD)), mD
      }
    }((DD => new aE(DD)));
    class aE {
      constructor(DD) {
        this.blockMetadata = DD, this.blockIdMappings = new Map, this.maxBlockId = void 0;
        const ED = new Set(Object.keys(DD).map((ED => DD[ED].id)));
        ED.add(0), this.maxBlockId = Math.max(...ED)
      }
      static
      for (DD) {
        return EE(DD)
      }
      getBlockIdMapping(DD, ED) {
        const aD = this.getBlockIdMappingKey(DD, ED);
        let cD = this.blockIdMappings.get(aD);
        return void 0 === cD && LD.includes(DD) && (cD = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, DD, ED), this.blockIdMappings.set(aD, cD)), cD
      }
      turnBlockId(DD, ED, aD) {
        return this.mapBlockId(this.blockMetadata[DD], ED, this.getRotationMapping(ED, aD), aD)
      }
      getBlockIdMappingKey(DD, ED) {
        return `r${DD}|m${Number(ED)}`
      }
      createBlockIdMapping(DD, ED, aD, cD) {
        const mD = new Uint16Array(ED + 1),
          kD = this.getRotationMapping(aD, cD);
        for (const TD in DD) {
          const ED = DD[TD];
          mD[ED.id] = this.mapBlockId(ED, aD, kD, cD)
        }
        return mD
      }
      getRotationMapping(DD, ED) {
        const aD = Math.round(DD / 90),
          cD = new Uint8Array(4);
        for (let mD = 0; mD < 4; mD++) cD[mD] = (4 + mD - aD) % 4;
        if (ED) {
          let DD = cD[0];
          cD[0] = cD[1], cD[1] = DD, DD = cD[2], cD[2] = cD[3], cD[3] = DD
        }
        return cD
      }
      mapBlockId(DD, ED, aD, cD) {
        var mD, kD, TD, vD;
        const {
          blockMetadata: nD
        } = this, sD = Math.round(ED / 90), {
          id: ID,
          meta: uD
        } = DD, {
          rot: yD,
          rootName: SD,
          metaStr: CD
        } = uD;
        let FD;
        const [, jD, VD] = null !== (mD = zD.exec(CD)) && void 0 !== mD ? mD : [], eD = !0 === (null === (kD = nD[SD]) || void 0 === kD ? void 0 : kD.connectedTexture) ? null === (TD = hD.exec(CD)) || void 0 === TD ? void 0 : TD[1] : void 0, bD = !0 === (null === (vD = nD[SD]) || void 0 === vD ? void 0 : vD.connectedTexture) ? UD.exec(CD) : null;
        if (null !== bD) {
          var WD, wD, MD;
          const [, DD, mD] = bD, kD = `${SD}|${DD}`, TD = nD[SD], vD = null !== (WD = nD[kD]) && void 0 !== WD ? WD : TD.rootMetaDesc === kD ? TD : void 0, uD = void 0 === vD ? void 0 : nD[this.mapBlockId(vD, ED, aD, cD)], yD = null === uD || void 0 === uD ? void 0 : uD.name;
          FD = null !== (wD = null === (MD = nD[`${void 0===yD||yD.includes("|meta|")?yD:`${yD}|meta|rot1`}|conn|${YD(mD,sD,cD)}`]) || void 0 === MD ? void 0 : MD.id) && void 0 !== wD ? wD : ID
        } else if (pD.test(SD)) {
          var AD, PD;
          FD = null !== (AD = null === (PD = nD[function(DD, ED, aD, cD) {
            var mD, kD;
            const TD = DD => (Number(cD) + aD) % 2 === 0 ? DD : "x" === DD ? "z" : "x",
              [, vD, nD] = null !== (mD = OD.exec(ED)) && void 0 !== mD ? mD : [];
            if (void 0 !== vD) {
              const ED = YD(vD, aD, cD),
                mD = null !== nD && void 0 !== nD ? nD : DE(vD),
                kD = mD && TD(mD);
              return `${DD}|meta|arms|${ED}${kD===DE(ED)?"":`|${kD}`}`
            }
            const [, sD = "z", ID] = null !== (kD = ZD.exec(ED)) && void 0 !== kD ? kD : [], uD = TD(sD);
            if (gD.test(DD)) return "z" === uD ? DD : `${DD}|meta|x`;
            const yD = null !== ID && void 0 !== ID ? ID : dD[sD],
              SD = "none" === yD ? "" : YD(yD, aD, cD);
            return "z" === uD && SD === dD.z ? DD : `${DD}|meta|${uD}|${""===SD?"none":SD}`
          }(SD, CD, sD, cD)]) || void 0 === PD ? void 0 : PD.id) && void 0 !== AD ? AD : ID
        } else if (void 0 !== eD) {
          var ND, GD;
          FD = null !== (ND = null === (GD = nD[`${SD}|meta|conn|${YD(eD,sD,cD)}`]) || void 0 === GD ? void 0 : GD.id) && void 0 !== ND ? ND : ID
        } else if (void 0 !== jD) {
          var tD, KD;
          FD = null !== (tD = null === (KD = nD[`${SD}|meta|${[iD.split("").filter(((DD,ED)=>jD.split("").some((DD=>{const aD=iD.indexOf(DD);return((cD?3-aD:aD)+sD)%4===ED})))).join(""),VD].filter(Boolean).join("|")}`]) || void 0 === KD ? void 0 : KD.id) && void 0 !== tD ? tD : ID
        } else if (null === yD) FD = ID;
        else {
          var HD, QD, rD;
          const DD = aD[yD - 1] + 1;
          let ED = CD.replace(`rot${yD}`, `rot${DD}`);
          cD && uD.stairsCorner && (ED = ED.replace(/(Left|Right)$/, (DD => "Left" === DD ? "Right" : "Left"))), cD && "Chest" === SD && (ED = ED.replace(/\|(left|right)$/, ((DD, ED) => "left" === ED ? "|right" : "|left"))), cD && "door" === (null === (HD = nD[SD]) || void 0 === HD ? void 0 : HD.model) && (ED = ED.endsWith("|right") ? ED.slice(0, -6) : `${ED}|right`);
          const mD = xD.exec(ED);
          if (cD && null !== mD) {
            const DD = "lrud".split("").filter((DD => mD[2].includes("l" === DD ? "r" : "r" === DD ? "l" : DD)));
            ED = `${mD[1]}|${DD.join("")}`
          }
          const kD = `${SD}|${ED}`;
          if (FD = null !== (QD = null === (rD = nD[kD]) || void 0 === rD ? void 0 : rD.id) && void 0 !== QD ? QD : null, null === FD) {
            const DD = nD[SD];
            FD = DD.rootMetaDesc === kD ? DD.id : ID
          }
        }
        return FD
      }
    }

    function cE(DD, ED, aD) {
      let {
        xRotationMappedOrigin: cD,
        shouldSwapXZ: mD
      } = aD;
      const kD = mD ? ED : DD;
      return null === cD ? kD : cD - kD
    }

    function mE(DD, ED, aD) {
      let {
        zRotationMappedOrigin: cD,
        shouldSwapXZ: mD
      } = aD;
      const kD = mD ? DD : ED;
      return null === cD ? kD : cD - kD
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
      TE = new Map;

    function vE(DD, ED) {
      const aD = `${DD}|${ED}`;
      let cD = TE.get(aD);
      if (void 0 === cD) {
        const {
          size: mD,
          palette: kD,
          layers: TD
        } = kE[DD], vD = 90 === ED || 270 === ED, [nD, sD] = vD ? [mD[2], mD[0]] : [mD[0], mD[2]], ID = function(DD, ED, aD) {
          let cD = null,
            mD = null,
            kD = !1;
          switch (DD) {
            case 0:
              break;
            case 90:
              cD = ED - 1, kD = !0;
              break;
            case 180:
              cD = ED - 1, mD = aD - 1;
              break;
            case 270:
              mD = aD - 1, kD = !0;
              break;
            default:
              throw new Error(`Invalid rotation: ${DD}`)
          }
          return {
            xRotationMappedOrigin: cD,
            zRotationMappedOrigin: mD,
            shouldSwapXZ: kD
          }
        }(ED, nD, sD), uD = aE.for(oD.m), yD = kD.map((DD => (0, oD.i)(uD.turnBlockId((0, oD.q)(DD), ED, !1)))), SD = [];
        TD.forEach(((DD, ED) => {
          DD.split(" ").forEach(((DD, aD) => {
            for (let cD = 0; cD < DD.length; cD++)
              if ("." !== DD[cD]) {
                const mD = [cE(cD, aD, ID), ED, mE(cD, aD, ID)];
                SD.push({
                  offset: mD,
                  block: yD[DD.charCodeAt(cD) - "a".charCodeAt(0)]
                })
              }
          }))
        })), cD = {
          size: [nD, mD[1], sD],
          cells: SD
        }, TE.set(aD, cD)
      }
      return cD
    }
    const nE = "plotsBuildProgressChanged",
      sE = new Map;

    function IE(DD, ED, aD) {
      let cD = 0,
        mD = 0;
      return function(DD) {
        let ED = sE.get(DD);
        if (void 0 === ED) {
          const cD = [];
          for (const {
              offset: ED
            }
            of vE(DD, 0).cells) {
            var aD;
            cD[ED[1]] = (null !== (aD = cD[ED[1]]) && void 0 !== aD ? aD : 0) + 1
          }
          ED = cD, sE.set(DD, ED)
        }
        return ED
      }(DD).forEach(((DD, aD) => {
        cD += DD, aD > ED && (mD += DD)
      })), {
        id: DD,
        filled: cD - mD - aD,
        total: cD
      }
    }
    class uE {
      constructor() {
        this.shown = null, this.topOpen = 0, this.progress = null
      }
      get() {
        return this.progress
      }
      show(DD) {
        this.shown = DD, this.topOpen = 0, null === DD && this.Ou(null)
      }
      update(DD, ED, aD) {
        const cD = this.shown;
        null !== cD && (DD >= ED && (this.topOpen = aD), this.Ou(IE(cD.id, ED - cD.y, DD >= ED ? aD : this.topOpen + aD)))
      }
      Ou(DD) {
        const ED = this.progress;
        (null === DD || void 0 === DD ? void 0 : DD.id) === (null === ED || void 0 === ED ? void 0 : ED.id) && (null === DD || void 0 === DD ? void 0 : DD.filled) === (null === ED || void 0 === ED ? void 0 : ED.filled) && (null === DD || void 0 === DD ? void 0 : DD.total) === (null === ED || void 0 === ED ? void 0 : ED.total) || (this.progress = DD, AD.l.Ou(nE, DD, !0))
      }
    }
    const yE = "plotsPlotChanged",
      SE = "plotsGuideChanged",
      CE = "plotsGuideDone";
    class FE {
      constructor() {
        this.plot = ["none"], this.guide = ["none"]
      }
      getPlot() {
        return this.plot
      }
      receivePlot(DD) {
        this.plot = DD, AD.l.Ou(yE, DD, !0)
      }
      getGuide() {
        return this.guide
      }
      receiveGuide(DD) {
        this.guide = DD, AD.l.Ou(SE, DD, !0)
      }
      receiveGuideDone() {
        AD.l.Ou(CE, void 0, !0)
      }
    }
    var jE = aD(1606),
      VE = aD(66695),
      eE = aD(39822),
      bE = aD(2036);

    function WE(DD) {
      let {
        onSkip: ED,
        className: aD
      } = DD;
      const {
        t: cD
      } = (0, ID.H)();
      return (0, JD.jsx)("button", {
        type: "button",
        className: yD()("PlotsGuideSkipButton", aD),
        ...(0, bE.g)(ED, "pointerup"),
        children: cD("tutorial:skip")
      })
    }

    function wE(DD) {
      let {
        target: ED,
        placement: aD,
        spotlight: cD = null,
        children: mD
      } = DD;
      const {
        t: TD
      } = (0, ID.H)(), vD = (0, kD.useRef)(ED);
      return vD.current = ED, (0, jE.v)("popup", vD, null === cD ? null : cD.onSkip, null !== cD, null, "controller:menusSkipTutorial"), (0, JD.jsxs)(eE.h, {
        target: ED,
        placement: aD,
        className: yD()("PlotsGuideBubble", {
          Passive: null === cD
        }),
        spotlight: null !== cD,
        spotlightMargin: 30,
        children: [(0, JD.jsxs)("div", {
          className: "PlotsGuideBubbleHeader",
          children: [(0, JD.jsx)("img", {
            className: "PlotsGuideBubblePortrait",
            src: VE,
            alt: "",
            draggable: !1
          }), (0, JD.jsx)("span", {
            className: "PlotsGuideBubbleSpeaker",
            children: TD("plotsGame:maverickName")
          }), null !== cD && (0, JD.jsx)(WE, {
            onSkip: cD.onSkip
          })]
        }), (0, JD.jsx)("p", {
          className: "PlotsGuideBubbleText",
          children: mD
        })]
      })
    }

    function ME(DD) {
      let {
        className: ED,
        icon: aD,
        title: cD,
        children: mD
      } = DD;
      return (0, JD.jsxs)("div", {
        className: yD()("PlotsCard", ED),
        role: "status",
        "data-passing-over-row": "",
        children: [(0, JD.jsx)("span", {
          className: "PlotsCardIcon",
          children: (0, JD.jsx)(jD.e, {
            name: aD
          })
        }), (0, JD.jsxs)("div", {
          className: "PlotsCardBody",
          children: [(0, JD.jsx)("div", {
            className: "PlotsCardTitle SmallTextBold",
            children: cD
          }), mD]
        })]
      })
    }

    function AE(DD) {
      let {
        progress: ED,
        goal: aD
      } = DD;
      const cD = Math.min(ED, aD);
      return (0, JD.jsxs)("div", {
        className: "PlotsProgress",
        children: [(0, JD.jsx)("div", {
          className: "PlotsProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": aD,
          "aria-valuenow": cD,
          children: (0, JD.jsx)("div", {
            className: "PlotsProgressBarFill",
            style: {
              transform: `scaleX(${cD/aD})`
            }
          })
        }), (0, JD.jsxs)("span", {
          className: "PlotsProgressCount",
          children: [cD, "/", aD]
        })]
      })
    }

    function PE(DD) {
      let {
        progress: ED,
        guide: aD
      } = DD;
      const {
        t: cD
      } = (0, ID.H)(), {
        isTouchScreen: mD
      } = (0, vD.n)(["isTouchScreen"]), kD = ED.filled < 5;
      return (0, JD.jsxs)(JD.Fragment, {
        children: [(kD || ED.total - ED.filled <= 5) && (0, JD.jsx)("div", {
          className: "PlotsGuideHandLayer",
          children: (0, JD.jsx)("div", {
            ref: aD.bindHand,
            className: "PlotsGuideHand",
            children: (0, JD.jsx)(jD.e, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon"
            })
          })
        }), (0, JD.jsx)(FD.e, {
          placement: "bottom",
          children: (0, JD.jsxs)(ME, {
            icon: "hammer",
            title: cD(tD(ED.id).displayName.translationKey),
            children: [kD && (0, JD.jsx)("div", {
              className: "PlotsCardHint SmallTextLight",
              children: mD ? cD("plotsGame:guideBuildTouch") : NE(cD)
            }), (0, JD.jsx)(AE, {
              progress: ED.filled,
              goal: ED.total
            })]
          })
        })]
      })
    }

    function NE(DD) {
      const ED = sD.C["alt-fire"][0];
      return "Mouse3" === ED ? DD("plotsGame:guideBuildRightClick") : DD("plotsGame:guideBuildKeys", {
        key: (0, sD.r)(ED)
      })
    }

    function GE() {
      return (0, JD.jsx)("div", {
        className: "PlotsGuideDragHand",
        children: (0, JD.jsx)(jD.e, {
          name: "hand-back-point-up",
          className: "SmallTextBold TouchTutorialIcon"
        })
      })
    }
    var tE = aD(1407),
      KE = aD(1415),
      HE = aD(1645),
      QE = aD(6175),
      rE = aD(46164),
      qE = aD(10543);
    const BE = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0],
      [0, -1, 0]
    ];
    var JE = aD(10559),
      RE = aD(66225),
      XE = aD(10551);
    const oE = {
      1: [0, -1],
      2: [-1, 0],
      3: [0, 1],
      4: [1, 0]
    };

    function LE(DD) {
      let [ED, aD] = DD;
      return [-aD, ED]
    }

    function xE(DD, ED) {
      return DD[0] === ED[0] && DD[1] === ED[1]
    }

    function iE(DD, ED) {
      return DD[0] * ED[0] + DD[1] * ED[1] === 0
    }
    const zE = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];
    var fE = aD(10585);

    function lE(DD, ED, aD, cD, mD) {
      return ED < fE.o || ED >= fE.o + fE.r || Math.floor(DD / fE.z) === Math.floor(cD / fE.z) && Math.floor(aD / fE.z) === Math.floor(mD / fE.z)
    }
    const hE = "Splitter",
      YE = "Sorting Gate",
      UE = new Set(fE.O),
      pE = new Set([...fE.O, "Belt Loader", "Fast Loader", YE]),
      gE = new Set(fE.v),
      ZE = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0],
        [0, -1, 0]
      ];

    function OE(DD) {
      var ED, aD;
      return null !== (ED = null === (aD = oD.m[DD]) || void 0 === aD ? void 0 : aD.meta.rootName) && void 0 !== ED ? ED : ""
    }

    function dE(DD) {
      return OE(DD) === fE.i && (0, fE.Z)(oD.m[DD].name)
    }
    var Da = aD(10549),
      Ea = aD(10571);
    const aa = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function ca(DD) {
      var ED, aD;
      const cD = null === (ED = oD.m[DD]) || void 0 === ED ? void 0 : ED.meta;
      return (null === cD || void 0 === cD ? void 0 : cD.rootName) !== Ea.k ? null : {
        rot: null !== (aD = cD.rot) && void 0 !== aD ? aD : 1,
        half: (0, Ea.e)(cD.rootName, cD.metaStr)
      }
    }

    function ma(DD, ED, aD, cD) {
      return ca(DD(ED, aD, cD))
    }

    function ka(DD, ED) {
      return null !== ED ? (0, Ea.b)(Ea.k, DD, ED) : 1 === DD ? Ea.k : `${Ea.k}|meta|rot${DD}`
    }

    function Ta(DD, ED, aD, cD, mD) {
      let {
        rot: kD,
        half: TD
      } = mD;
      const [vD, nD] = (0, Ea.j)(kD, TD), sD = ma(DD, ED + vD, aD, cD + nD);
      return null !== sD && sD.rot === kD && sD.half === Ea.m[TD]
    }

    function va(DD, ED, aD, cD, mD) {
      return null === mD.half || !Ta(DD, ED, aD, cD, mD)
    }
    var na = aD(10608),
      sa = aD(66204),
      Ia = aD(10610);
    const ua = [0, 1, 4, 5];

    function ya(DD, ED, aD, cD) {
      return 0 !== ED && (aD ? function(DD, ED) {
        return ED === Ia.o || void 0 === (0, sa.u)(DD) || (0, sa.h)(DD) === (0, Ia.L)(ED)
      }(DD, ED) : !cD || void 0 === (0, sa.u)(DD) || ED === Ia.o)
    }

    function Sa(DD, ED, aD, cD, mD, kD) {
      let TD = 0;
      for (const vD of ua) {
        const [nD, sD, ID] = na.g[vD], uD = DD(ED + nD, aD + sD, cD + ID), yD = (0, sa.n)(uD);
        if (0 === yD || (0, sa.r)(uD) !== mD) continue;
        const SD = 1 << (1 ^ vD),
          CD = yD === Ia.o ? (0, sa.q)(uD) : (0, Ia.H)(yD, 0),
          FD = yD === Ia.o || void 0 === (0, sa.u)(uD) || 0 !== ((0, sa.h)(uD) & SD),
          jD = yD !== Ia.o || 0 !== (kD & 1 << vD);
        CD & SD && FD && jD && (TD |= 1 << vD)
      }
      return TD
    }

    function Ca(DD, ED, aD, cD) {
      return DD.find((DD => {
        let {
          pos: mD
        } = DD;
        return mD[0] === ED && mD[1] === aD && mD[2] === cD
      }))
    }

    function Fa(DD, ED, aD, cD, mD) {
      const kD = (0, sa.h)(mD),
        TD = (0, sa.k)(mD);
      if ((kD & TD) === TD) return mD;
      let vD = kD;
      return na.g.forEach(((kD, nD) => {
        let [sD, ID, uD] = kD;
        if (0 === (vD & TD & 1 << nD)) return;
        const yD = DD(ED + sD, aD + ID, cD + uD);
        (0, sa.C)(yD, mD) || function(DD, ED, aD) {
          const cD = (0, sa.r)(DD);
          return 0 === (Ia.q & 1 << aD) && void 0 !== cD && (0, sa.r)(ED) === cD && 0 !== ((0, sa.q)(ED) & 1 << (0, na.n)(aD))
        }(mD, yD, nD) || (vD &= ~(1 << nD))
      })), vD === kD ? mD : (0, sa.y)(mD, vD)
    }
    var ja = aD(66434),
      Va = aD(6891);

    function ea(DD) {
      const ED = oD.m[DD];
      if (void 0 === ED || 0 === DD) return null;
      const {
        rootName: aD,
        rot: cD,
        open: mD,
        metaStr: kD
      } = ED.meta;
      return "door" !== oD.m[aD].model || aD.startsWith("_") || null === cD || null === mD ? null : {
        root: aD,
        rot: cD,
        open: mD,
        hingeRight: (0, Va.g)(kD)
      }
    }

    function ba(DD) {
      let {
        root: ED,
        rot: aD,
        open: cD,
        hingeRight: mD
      } = DD;
      return mD ? (0, oD.q)((0, Va.m)(ED, aD, cD)) : 1 !== aD || cD ? (0, oD.q)(`${ED}|meta|rot${aD}|${cD?"open":"closed"}`) : (0, oD.q)(ED)
    }
    const Wa = [new class {
      constructor() {
        this.reshapeOffsets = zE
      }
      handles(DD) {
        var ED;
        return "Stairs" === (null === (ED = oD.m[DD]) || void 0 === ED ? void 0 : ED.model)
      }
      affects(DD) {
        return this.handles(DD)
      }
      shape(DD, ED, aD, cD, mD) {
        const kD = this.stairsOf(mD),
          TD = this.cornerAt(DD, ED, aD, cD, kD),
          vD = kD.half === XE.d.top ? "top" : "bot";
        return (0, oD.q)(`${oD.m[mD].meta.rootName}|meta|rot${kD.rot}|${vD}${null===TD?"":`|${TD}`}`)
      }
      stairsOf(DD) {
        const {
          rot: ED,
          halfblockPlacement: aD
        } = oD.m[DD].meta;
        return {
          rot: ED,
          half: aD
        }
      }
      stairsAt(DD, ED, aD, cD) {
        const mD = DD(ED, aD, cD);
        return this.handles(mD) ? this.stairsOf(mD) : null
      }
      cornerAt(DD, ED, aD, cD, mD) {
        let {
          rot: kD,
          half: TD
        } = mD;
        const vD = oE[kD],
          nD = mD => {
            let [vD, nD] = mD;
            const sD = this.stairsAt(DD, ED + vD, aD, cD + nD);
            return null !== sD && sD.rot === kD && sD.half === TD
          },
          sD = this.stairsAt(DD, ED + vD[0], aD, cD + vD[1]);
        if (null !== sD && sD.half === TD) {
          const DD = oE[sD.rot];
          if (iE(vD, DD) && !nD([-DD[0], -DD[1]])) return xE(DD, LE(vD)) ? "outerLeft" : "outerRight"
        }
        const ID = this.stairsAt(DD, ED - vD[0], aD, cD - vD[1]);
        if (null !== ID && ID.half === TD) {
          const DD = oE[ID.rot];
          if (iE(vD, DD) && !nD(DD)) return xE(DD, LE(vD)) ? "innerLeft" : "innerRight"
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = BE, this.rootIds = new Set(qE.f.map((DD => (0, oD.q)(DD))))
      }
      handles(DD) {
        var ED;
        const aD = null === (ED = oD.m[DD]) || void 0 === ED ? void 0 : ED.meta;
        return void 0 !== aD && this.rootIds.has(aD.rootId)
      }
      affects(DD) {
        return this.handles(DD)
      }
      placedBy(DD) {
        return oD.m[DD].meta.rootName === qE.l ? null : qE.l
      }
      shape(DD, ED, aD, cD, mD) {
        const {
          rootId: kD,
          rootName: TD,
          rot: vD
        } = oD.m[mD].meta;
        let nD = 0;
        return qE.s[vD].forEach(((mD, TD) => {
          var sD;
          let [ID, uD, yD] = mD;
          const SD = null === (sD = oD.m[DD(ED + ID, aD + uD, cD + yD)]) || void 0 === sD ? void 0 : sD.meta;
          (null === SD || void 0 === SD ? void 0 : SD.rootId) === kD && SD.rot === vD && (nD |= 1 << TD)
        })), (0, oD.q)((0, qE.d)(TD, vD, nD))
      }
    }, ...JE.e.map((DD => new RE.d(DD))), new class {
      constructor() {
        this.reshapeOffsets = ZE
      }
      handles(DD) {
        const ED = OE(DD);
        return UE.has(ED) || ED === fE.i
      }
      affects(DD) {
        const ED = OE(DD);
        return pE.has(ED) || gE.has(ED) || ED === hE || ED === fE.i || void 0 !== fE.b[ED]
      }
      shape(DD, ED, aD, cD, mD, kD) {
        const {
          rootName: TD,
          rot: vD
        } = oD.m[mD].meta;
        return TD === fE.i ? kD ? mD : function(DD, ED, aD, cD, mD) {
          const [kD, TD] = fE.e[mD - 1];
          for (let vD = 1; vD <= fE.L; vD++) {
            const [nD, sD] = [ED - kD * vD, cD - TD * vD], ID = DD(nD, aD, sD);
            if (OE(ID) === fE.i && oD.m[ID].meta.rot === mD && lE(ED, aD, cD, nD, sD)) return (0, oD.q)((0, fE.gb)(mD, !dE(ID)))
          }
          return (0, oD.q)((0, fE.gb)(mD, !1))
        }(DD, ED, aD, cD, vD) : (0, oD.q)((0, fE.P)(TD, vD, function(DD, ED, aD, cD, mD) {
          const [kD, TD] = fE.e[mD - 1], vD = (mD, kD) => function(DD, ED, aD) {
            var cD;
            const mD = null === (cD = oD.m[DD]) || void 0 === cD ? void 0 : cD.meta;
            if (!mD) return !1;
            const kD = mD.rootName,
              TD = pE.has(kD) || dE(DD);
            if (!TD && !gE.has(kD) && kD !== hE) return !1;
            const [vD, nD] = fE.e[mD.rot - 1];
            if (TD && vD === -ED && nD === -aD) return !0;
            if (gE.has(kD)) return vD === ED && nD === aD;
            const sD = oD.m[DD].name;
            return (kD === hE ? (0, fE.fb)(sD, vD, nD) : kD === YE ? [(0, fE.R)(sD, vD, nD)] : []).some((DD => {
              let [cD, mD] = DD;
              return cD === -ED && mD === -aD
            }))
          }(DD(ED + mD, aD, cD + kD), mD, kD), nD = DD(ED - kD, aD, cD - TD), sD = OE(nD) === hE && oD.m[nD].meta.rot === mD, ID = 1 === fE.b[OE(DD(ED, aD - 1, cD))] || -1 === fE.b[OE(DD(ED, aD + 1, cD))];
          if (ID || sD || vD(-kD, -TD)) return null;
          const uD = vD(-TD, kD),
            yD = vD(TD, -kD);
          if (uD === yD) return null;
          return uD ? "turnLeft" : "turnRight"
        }(DD, ED, aD, cD, vD)))
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = aa, this.rootId = (0, oD.q)(Ea.k)
      }
      handles(DD) {
        var ED;
        return (null === (ED = oD.m[DD]) || void 0 === ED ? void 0 : ED.meta.rootId) === this.rootId
      }
      affects(DD) {
        return this.handles(DD)
      }
      shape(DD, ED, aD, cD, mD, kD, TD) {
        const vD = ca(mD);
        return kD ? (0, oD.q)(ka(vD.rot, this.reshapedHalf(DD, ED, aD, cD, vD))) : (0, oD.q)(ka(vD.rot, TD ? null : this.placedHalf(DD, ED, aD, cD, vD.rot)))
      }
      placedHalf(DD, ED, aD, cD, mD) {
        const [kD, TD] = Da.e[mD];
        for (const [vD, nD] of [
            ["right", 1],
            ["left", -1]
          ]) {
          const sD = ED + nD * kD,
            ID = cD + nD * TD,
            uD = ma(DD, sD, aD, ID);
          if (null !== uD && uD.rot === mD && va(DD, sD, aD, ID, uD)) return vD
        }
        return null
      }
      reshapedHalf(DD, ED, aD, cD, mD) {
        if (null !== mD.half && Ta(DD, ED, aD, cD, mD)) return mD.half;
        for (const kD of ["right", "left"]) {
          const [TD, vD] = (0, Ea.j)(mD.rot, kD), nD = ma(DD, ED + TD, aD, cD + vD);
          if (null !== nD && nD.rot === mD.rot && nD.half === Ea.m[kD]) return kD
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = na.g
      }
      handles(DD) {
        return void 0 !== (0, sa.u)(DD) || 0 !== (0, sa.n)(DD)
      }
      affects(DD) {
        return this.handles(DD)
      }
      shape(DD, ED, aD, cD, mD, kD, TD, vD) {
        if (ya(mD, (0, sa.n)(mD), kD, TD)) return kD && void 0 !== vD && ! function(DD, ED, aD, cD) {
          return DD.some((DD => {
            let {
              pos: [mD, kD, TD]
            } = DD;
            return kD === aD && Math.abs(mD - ED) + Math.abs(TD - cD) <= 1
          }))
        }(vD, ED, aD, cD) ? mD : this.standingPane(DD, ED, aD, cD, mD, kD, vD);
        if (kD) return Fa(DD, ED, aD, cD, mD);
        const nD = (0, sa.e)(mD);
        return (0, sa.y)(mD, TD ? nD : nD | (0, sa.k)(mD))
      }
      standingPane(DD, ED, aD, cD, mD, kD, TD) {
        const vD = (0, sa.r)(mD);
        if (void 0 === vD) return mD;
        const nD = void 0 === (0, sa.u)(mD),
          sD = (0, sa.n)(mD),
          ID = 0 === sD ? 0 : sD === Ia.o ? (0, sa.q)(mD) : (0, Ia.H)(sD, 0),
          uD = kD && void 0 !== TD && !nD ? function(DD, ED, aD, cD, mD, kD, TD, vD) {
            const nD = (0, sa.s)(mD),
              sD = void 0 === nD ? 0 : (0, Ia.H)(nD, 0);
            if (0 === sD || (TD & sD) !== sD || void 0 !== Ca(vD, ED, aD, cD)) return 0;
            const ID = Sa(((ED, aD, cD) => {
              var mD, kD;
              return null !== (mD = null === (kD = Ca(vD, ED, aD, cD)) || void 0 === kD ? void 0 : kD.fromBlock) && void 0 !== mD ? mD : DD(ED, aD, cD)
            }), ED, aD, cD, kD, TD);
            return (ID & sD) === sD ? ID & ~TD : 0
          }(DD, ED, aD, cD, mD, vD, ID, TD) : 0,
          yD = Sa(DD, ED, aD, cD, vD, ID) & ~uD,
          {
            kind: SD,
            arms: CD,
            sheet: FD
          } = (0, Ia.T)((0, sa.s)(mD), yD, function(DD) {
            return (0, sa.n)(DD) === Ia.o ? (0, sa.q)(DD) : 0
          }(mD), function(DD, ED, aD, cD, mD) {
            let kD = 0;
            for (const TD of ua) {
              if (0 === (mD & 1 << TD)) continue;
              const [vD, nD, sD] = na.g[TD], ID = DD(ED + vD, aD + nD, cD + sD), uD = (0, sa.n)(ID);
              0 !== uD && (0 === ((uD === Ia.o ? (0, sa.q)(ID) : (0, Ia.H)(uD, 0)) & 1 << (1 ^ TD)) && (kD |= 1 << TD))
            }
            return kD
          }(DD, ED, aD, cD, ID)),
          jD = nD ? 0 : kD ? (0, sa.h)(mD) & Ia.q : Ia.q;
        if (SD === Ia.o) return (0, sa.t)(vD, SD, CD | jD, FD);
        const VD = 0 !== uD && SD === (0, sa.s)(mD) ? CD & yD : CD;
        return (0, sa.t)(vD, SD, nD ? 0 : VD | jD)
      }
    }, new ja.b, new class {
      constructor() {
        this.reshapeOffsets = []
      }
      handles(DD) {
        return null !== ea(DD)
      }
      affects() {
        return !1
      }
      shape(DD, ED, aD, cD, mD, kD, TD) {
        const vD = ea(mD);
        if (kD || null === vD) return mD;
        const [nD, sD] = Da.e[vD.rot], ID = ea(DD(ED + nD, aD, cD + sD)), uD = !TD && null !== ID && ID.root === vD.root && ID.rot === vD.rot && !ID.hingeRight;
        return ba({
          ...vD,
          hingeRight: uD
        })
      }
    }];

    function wa(DD) {
      for (const cD of Wa) {
        var ED, aD;
        if (cD.handles(DD)) return null !== (ED = null === (aD = cD.placedBy) || void 0 === aD ? void 0 : aD.call(cD, DD)) && void 0 !== ED ? ED : null
      }
      return null
    }
    const Ma = ["Chest", "Loot Chest", "Moonstone Chest"],
      Aa = [{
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

    function Pa(DD) {
      return Aa.find((ED => ED.exactMatch ? DD === ED.name : DD.includes(ED.name)))
    }
    var Na = aD(43408),
      Ga = aD(148),
      ta = aD(55081);
    const Ka = new Map([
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
      Ha = [...Na.d.blockRemoveActionRoots, ...Ma, ...qE.f, "Board", "Code Block", "Custom Lobby Block"],
      Qa = /^(open|closed|(inner|outer)(Left|Right)|Stacked|books\d+|Roots|\w*GrassRoots|Growing|FreshlyGrown|empty|full|Lit)$/;
    let ra = null;

    function qa() {
      return ra ??= function() {
        const DD = Ba(),
          ED = Math.max(...DD.map((DD => oD.m[DD].id))) + 1,
          aD = new Int32Array(ED),
          cD = new Int32Array(ED),
          mD = new Uint8Array(ED).fill(1),
          kD = new Uint8Array(ED),
          TD = new Uint8Array(ED),
          vD = new Array(ED).fill("Air"),
          nD = new Map,
          sD = DD => {
            let ED = nD.get(DD);
            return void 0 === ED && (ED = nD.size + 1, nD.set(DD, ED)), ED
          },
          ID = new Set(Ha);
        for (const yD of DD) {
          var uD;
          const {
            id: DD,
            meta: ED,
            altActionable: nD,
            canBePlacedOver: SD
          } = oD.m[yD];
          aD[DD] = sD(Ja(yD));
          const CD = ED.stairsCorner;
          if (null === CD) cD[DD] = aD[DD];
          else {
            const aD = CD.endsWith("Right");
            cD[DD] = sD(`${ED.rootName}|rot${aD?ED.rot%4+1:ED.rot}|${ED.halfblockPlacement}|${CD.replace("Right","Left")}`)
          }
          mD[DD] = SD ? 1 : 0, kD[DD] = nD || null !== ED.open || yD in ta.e || ID.has(ED.rootName) || void 0 !== Pa(ED.rootName) ? 1 : 0;
          const {
            rootName: FD
          } = ED;
          TD[DD] = null !== ED.open || Ma.includes(FD) || FD.includes("Bookshelf") || FD.includes("Mailbox") ? 1 : 0, vD[DD] = null !== (uD = wa(DD)) && void 0 !== uD ? uD : FD
        }
        return {
          kinds: aD,
          shapes: cD,
          empty: mD,
          inUse: kD,
          ownAltActionMessage: TD,
          placingItems: vD
        }
      }(), ra
    }

    function Ba() {
      return Object.keys(oD.m).filter((DD => oD.m[DD].name === DD))
    }

    function Ja(DD) {
      var ED;
      const aD = oD.m[DD],
        {
          rootName: cD,
          rot: mD
        } = aD.meta,
        kD = (0, sa.u)(aD.id);
      if (0 !== (0, sa.e)(aD.id)) {
        if (void 0 !== kD && kD !== aD.id) return Ja(oD.m[kD].name)
      } else if (void 0 !== kD || 0 !== (0, sa.n)(aD.id)) return cD;
      const [, ...TD] = (null !== (ED = aD.rootMetaDesc) && void 0 !== ED ? ED : DD).split("|"), vD = TD.filter((DD => !("meta" === DD || Qa.test(DD) || (0, JE.s)(aD) && /^[nesw]+$/.test(DD) || qE.f.includes(cD) && /^[lrud]+$/.test(DD) || Ga.s.includes(cD) && /^(left|right)$/.test(DD))));
      return [cD, ...vD].map((DD => "fenceGate" === aD.model && DD === `rot${mD}` ? "rot" + ((mD - 1) % 2 + 1) : DD)).join("|")
    }

    function Ra(DD, ED) {
      const {
        kinds: aD,
        shapes: cD
      } = qa();
      return aD[DD] === aD[ED] || cD[DD] === cD[ED]
    }

    function Xa(DD) {
      return 1 === qa().empty[DD]
    }

    function oa(DD) {
      return qa().placingItems[DD]
    }

    function La(DD) {
      return Ka.get(oD.m[DD].meta.rootName)
    }
    var xa = aD(66765),
      ia = aD(879);
    class za {
      constructor(DD) {
        this.api = DD, this.chunks = [], this.versions = [], this.lastCheckMs = -1 / 0
      }
      watch(DD) {
        const ED = ia.f.Sy;
        this.chunks = [];
        for (let aD = 0; aD < DD.length; aD += 3) {
          const cD = Math.floor(DD[aD] / ED),
            mD = Math.floor(DD[aD + 1] / ED),
            kD = Math.floor(DD[aD + 2] / ED);
          this.watches(cD, mD, kD) || this.chunks.push(cD, mD, kD)
        }
        this.versions = [], this.lastCheckMs = -1 / 0, this.changed()
      }
      changed() {
        const DD = performance.now();
        if (DD - this.lastCheckMs < 100) return !1;
        this.lastCheckMs = DD;
        let ED = !1;
        for (let aD = 0; aD < this.chunks.length; aD += 3) {
          const DD = this.api.getChunkVersion(this.chunks[aD], this.chunks[aD + 1], this.chunks[aD + 2]);
          this.versions[aD / 3] !== DD && (this.versions[aD / 3] = DD, ED = !0)
        }
        return ED
      }
      watches(DD, ED, aD) {
        for (let cD = 0; cD < this.chunks.length; cD += 3)
          if (this.chunks[cD] === DD && this.chunks[cD + 1] === ED && this.chunks[cD + 2] === aD) return !0;
        return !1
      }
    }
    var fa = aD(66756);

    function la(DD, ED, aD, cD, mD) {
      if (!DD.isBlockInLoadedChunk(ED, cD - 6, aD) || !DD.isBlockInLoadedChunk(ED, cD + 6 + mD, aD) || !DD.canModifyBlockAt(ED, cD, aD)) return NaN;
      let kD = cD - 1;
      if (0 !== DD.getBlockId(ED, kD, aD)) {
        for (; kD < cD + 6 && 0 !== DD.getBlockId(ED, kD + 1, aD);) kD++;
        return kD
      }
      for (; kD > cD - 6;)
        if (kD--, 0 !== DD.getBlockId(ED, kD, aD)) return kD;
      return NaN
    }

    function ha(DD, ED, aD, cD, mD) {
      let kD = 0;
      for (let TD = cD + 1; TD <= cD + mD; TD++) 0 !== DD.getBlockId(ED, TD, aD) && kD++;
      return kD
    }

    function Ya(DD) {
      const ED = new Map;
      for (const TD of DD) {
        var aD;
        if (Number.isNaN(TD)) return null;
        ED.set(TD, (null !== (aD = ED.get(TD)) && void 0 !== aD ? aD : 0) + 1)
      }
      let cD = NaN,
        mD = 0;
      for (const [TD, vD] of ED)(vD > mD || vD === mD && TD < cD) && (cD = TD, mD = vD);
      let kD = 0;
      for (const TD of DD) kD += Math.abs(TD - cD);
      return kD
    }

    function Ua(DD, ED, aD, cD) {
      const {
        eye: mD,
        forward: kD,
        tanHalfFovX: TD,
        tanHalfFovY: vD
      } = DD, [nD, sD] = function(DD) {
        let [ED, aD, cD] = DD;
        const mD = Math.hypot(ED, cD),
          [kD, TD] = [cD / mD, -ED / mD];
        return [
          [kD, 0, TD],
          [aD * TD, cD * kD - ED * TD, -aD * kD]
        ]
      }(kD), [ID, uD] = [ED * TD, aD * vD], yD = kD[0] + ID * nD[0] + uD * sD[0], SD = kD[1] + uD * sD[1], CD = kD[2] + ID * nD[2] + uD * sD[2], FD = (cD - mD[1]) / SD;
      return FD > 0 && FD < 1 / 0 ? [mD[0] + FD * yD, mD[2] + FD * CD] : null
    }
    const pa = "plotsBlueprintPlacementChanged",
      ga = {
        size: .9,
        alpha: .2,
        crossed: !1
      };
    class Za {
      constructor(DD, ED) {
        this.api = DD, this.localPlayerId = ED, this.placing = null, this.view = null, this.camera = {
          eye: [0, 0, 0],
          forward: [0, 0, 1],
          tanHalfFovX: 1,
          tanHalfFovY: 1
        }, this.chunkWatch = void 0, this.meshes = void 0, this.start = DD => {
          var ED, aD, cD, kD;
          const TD = null !== (ED = null === (aD = this.placing) || void 0 === aD ? void 0 : aD.rotation) && void 0 !== ED ? ED : 0,
            {
              size: vD
            } = vE(DD, TD),
            nD = this.api.xW(this.localPlayerId),
            [sD, ID] = null !== (cD = null !== (kD = function(DD, ED, aD, cD) {
              const [mD, kD, TD] = ED, [vD, nD, sD] = [Math.floor(aD[0]), Math.floor(aD[1]), Math.floor(aD[2])], ID = 6 + Math.max(mD, TD) / 2, [uD, yD] = [Math.ceil(ID + mD / 2), Math.ceil(ID + TD / 2)], [SD, CD] = [vD - uD, sD - yD], [FD, jD] = [2 * uD + 1, 2 * yD + 1], VD = new Float64Array(FD * jD), eD = new Uint16Array(FD * jD);
              for (let AD = 0; AD < FD; AD++)
                for (let ED = 0; ED < jD; ED++) {
                  const aD = la(DD, SD + AD, CD + ED, nD, kD);
                  VD[AD * jD + ED] = aD, Number.isNaN(aD) || (eD[AD * jD + ED] = ha(DD, SD + AD, CD + ED, aD, kD))
                }
              const bD = Math.hypot(cD[0], cD[2]),
                WD = [];
              let wD = null,
                MD = 1 / 0;
              for (let AD = 0; AD + mD <= FD; AD++)
                for (let DD = 0; DD + TD <= jD; DD++) {
                  const [ED, kD] = [SD + AD, CD + DD], [nD, uD] = [ED + mD / 2 - aD[0], kD + TD / 2 - aD[2]], yD = Math.hypot(nD, uD);
                  if (yD > ID || vD >= ED - 2 && vD < ED + mD + 2 && sD >= kD - 2 && sD < kD + TD + 2) continue;
                  WD.length = 0;
                  let FD = 0;
                  for (let aD = 0; aD < mD; aD++)
                    for (let ED = 0; ED < TD; ED++) WD.push(VD[(AD + aD) * jD + DD + ED]), FD += eD[(AD + aD) * jD + DD + ED];
                  const PD = Ya(WD);
                  if (null === PD) continue;
                  const ND = yD + 3 * (PD + FD) + (1 - (0 === bD ? 1 : (nD * cD[0] + uD * cD[2]) / (yD * bD))) / 2 * 6;
                  ND < MD && (MD = ND, wD = [ED, kD])
                }
              return wD
            }(this.api, vD, nD, this.camera.forward)) && void 0 !== kD ? kD : this.cornerOnTarget(vD)) && void 0 !== cD ? cD : [Math.floor(nD[0]) + 2, Math.floor(nD[2])];
          this.placing = {
            id: DD,
            rotation: TD,
            corner: [sD, this.playerLevel(), ID],
            sent: null,
            refusals: 0,
            hover: null,
            drag: null,
            moved: !1,
            stillSinceMs: performance.now()
          }, this.update(), this.api.sendMessageToServer(mD, {
            plotsBlueprintAction: "plotsPreview"
          })
        }, this.rotate = () => {
          const {
            id: DD,
            rotation: ED,
            corner: aD
          } = this.placing, mD = cD[(cD.indexOf(ED) + 1) % cD.length], [kD, , TD] = vE(DD, ED).size, [vD, , nD] = vE(DD, mD).size;
          this.moveTo(aD[0] + Math.floor(kD / 2) - Math.floor(vD / 2), aD[2] + Math.floor(TD / 2) - Math.floor(nD / 2), mD)
        }, this.hoverAt = (DD, ED) => {
          this.placing.hover = [DD, ED], this.moveCentreTo(this.camera, DD, ED)
        }, this.endHover = () => {
          this.placing.hover = null
        }, this.beginDrag = (DD, ED) => {
          const aD = this.placing,
            {
              eye: cD,
              forward: mD,
              tanHalfFovX: kD,
              tanHalfFovY: TD
            } = this.camera,
            vD = {
              eye: [cD[0], cD[1], cD[2]],
              forward: [mD[0], mD[1], mD[2]],
              tanHalfFovX: kD,
              tanHalfFovY: TD
            },
            nD = aD.corner[1],
            sD = Ua(vD, DD, ED, nD);
          aD.hover = null, aD.drag = sD && {
            view: vD,
            ground: sD,
            corner: [aD.corner[0], aD.corner[2]],
            level: nD
          }
        }, this.dragTo = (DD, ED) => {
          const aD = this.placing.drag,
            cD = aD && Ua(aD.view, DD, ED, aD.level);
          null !== aD && null !== cD && this.moveTo(aD.corner[0] + Math.round(cD[0] - aD.ground[0]), aD.corner[1] + Math.round(cD[1] - aD.ground[1]))
        }, this.endDrag = () => {
          this.placing.drag = null
        }, this.tap = () => {
          const DD = this.view;
          DD.waiting || (DD.blocked ? this.Ou({
            ...DD,
            refusals: ++this.placing.refusals
          }) : this.build())
        }, this.build = () => {
          const DD = this.placing,
            {
              id: ED,
              rotation: aD,
              corner: cD
            } = DD;
          this.api.sendMessageToServer(mD, {
            plotsBlueprintAction: "plotsPlace",
            plotsBlueprintId: ED,
            plotsCornerX: cD[0],
            plotsCornerY: cD[1],
            plotsCornerZ: cD[2],
            plotsRotation: aD
          }), DD.sent = {
            atMs: performance.now(),
            corner: [...cD],
            rotation: aD,
            timedOut: !1
          }, this.update()
        }, this.stop = () => {
          null !== this.placing && (this.close(), this.api.sendMessageToServer(mD, {
            plotsBlueprintAction: "plotsPreviewOff"
          }))
        }, this.chunkWatch = new za(DD), this.meshes = new fa.k(DD)
      }
      getView() {
        return this.view
      }
      My() {
        const DD = this.placing;
        null !== DD && (null !== DD.sent && !DD.sent.timedOut && performance.now() - DD.sent.atMs > rE.b ? (DD.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(DD) || this.chunkWatch.changed() || this.view.settled !== Oa(DD, this.view.blocked)) && this.update())
      }
      afterRender(DD) {
        ! function(DD, ED) {
          for (let aD = 0; aD < 3; aD++) ED.eye[aD] = DD.cameraPosition[aD], ED.forward[aD] = DD.cameraDirection[aD];
          ED.tanHalfFovX = DD.tanHalfFovX, ED.tanHalfFovY = DD.tanHalfFovY
        }(DD, this.camera);
        const ED = this.placing;
        null !== ED && null !== ED.hover && this.moveCentreTo(this.camera, ED.hover[0], ED.hover[1])
      }
      Wy(DD) {
        const ED = this.placing;
        if (null === ED || null === ED.sent || "active" !== DD[0]) return;
        const {
          sent: aD
        } = ED, [, cD, mD, kD, TD, vD, nD] = DD;
        mD && cD === ED.id && nD === aD.rotation && kD === aD.corner[0] && TD === aD.corner[1] && vD === aD.corner[2] && this.close()
      }
      endFromServer() {
        null !== this.placing && this.close()
      }
      dispose() {
        this.meshes.dispose()
      }
      cornerOnTarget(DD) {
        let [ED, , aD] = DD;
        const cD = this.api.getTargetedBlock();
        if (null === cD) return null;
        const [mD, , kD] = cD.position;
        return [mD - Math.floor(ED / 2), kD - Math.floor(aD / 2)]
      }
      playerLevel() {
        var DD;
        const [ED, aD, cD] = this.api.xW(this.localPlayerId);
        if (null !== (DD = this.api.getLocalPlayerMovement()) && void 0 !== DD && DD.onGround) return Math.ceil(aD - .01);
        const [mD, kD, TD] = [Math.floor(ED), Math.floor(aD), Math.floor(cD)];
        for (let vD = kD; vD >= kD - 2; vD--)
          if (this.api.isSolidToPlayerBlockId(this.api.getBlockId(mD, vD, TD))) return vD + 1;
        return kD
      }
      followPlayerLevel(DD) {
        if (da(DD)) return !1;
        const ED = this.playerLevel();
        return ED !== DD.corner[1] && (DD.corner[1] = ED, !0)
      }
      moveCentreTo(DD, ED, aD) {
        const cD = this.placing,
          mD = Ua(DD, ED, aD, cD.corner[1]);
        if (null !== mD) {
          const [DD, , ED] = vE(cD.id, cD.rotation).size;
          this.moveTo(Math.round(mD[0] - DD / 2), Math.round(mD[1] - ED / 2))
        }
      }
      moveTo(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const cD = this.placing;
        if (da(cD)) return;
        const [mD, kD, TD] = cD.corner;
        if (this.centreOnPlot(mD, TD) && !this.centreOnPlot(DD, ED, aD))
          if (this.centreOnPlot(DD, TD, aD)) ED = TD;
          else {
            if (!this.centreOnPlot(mD, ED, aD)) return;
            DD = mD
          } DD === mD && ED === TD && aD === cD.rotation || (cD.rotation = aD, cD.corner = [DD, kD, ED], cD.moved = !0, cD.stillSinceMs = performance.now(), this.update())
      }
      centreOnPlot(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const {
          id: cD,
          corner: mD
        } = this.placing, [kD, , TD] = vE(cD, aD).size;
        return this.api.canModifyBlockAt(DD + Math.floor(kD / 2), mD[1], ED + Math.floor(TD / 2))
      }
      close() {
        this.placing = null, this.meshes.dispose(), this.Ou(null)
      }
      update() {
        const {
          id: DD,
          rotation: ED,
          corner: aD,
          refusals: cD
        } = this.placing, mD = new fa.j, kD = [];
        let TD = !1,
          vD = 0;
        for (const {
            offset: uD,
            block: yD
          }
          of vE(DD, ED).cells) {
          const [DD, ED, cD] = [aD[0] + uD[0], aD[1] + uD[1], aD[2] + uD[2]];
          kD.push(DD, ED, cD);
          const nD = !this.api.canModifyBlockAt(DD, ED, cD),
            sD = this.api.getBlockId(DD, ED, cD),
            ID = !Xa(sD) && !Ra(this.api.blockNameToBlockId(yD), sD);
          TD ||= nD, vD += ID ? 1 : 0, nD || ID ? mD.add(DD, ED, cD, fa.d, fa.c) : mD.add(DD, ED, cD, La(yD), ga, (0, xa.f)(yD))
        }
        this.chunkWatch.watch(kD), this.meshes.show(mD.toArray());
        const nD = this.view,
          sD = da(this.placing),
          ID = Oa(this.placing, TD);
        (null === nD || void 0 === nD ? void 0 : nD.id) === DD && nD.blocked === TD && nD.toClear === vD && nD.waiting === sD && nD.refusals === cD && nD.settled === ID || this.Ou({
          id: DD,
          blocked: TD,
          toClear: vD,
          waiting: sD,
          refusals: cD,
          settled: ID
        })
      }
      Ou(DD) {
        this.view = DD, AD.l.Ou(pa, DD, !0)
      }
    }

    function Oa(DD, ED) {
      let {
        moved: aD,
        stillSinceMs: cD
      } = DD;
      return !ED && performance.now() - cD >= (aD ? 1500 : 6e3)
    }

    function da(DD) {
      let {
        sent: ED
      } = DD;
      return null !== ED && !ED.timedOut
    }
    var Dc = aD(7689);
    class Ec {
      constructor(DD) {
        this.placement = DD, this.press = null
      }
      down(DD) {
        if (null !== this.press) return !1;
        const {
          id: ED,
          mouse: aD,
          x: cD,
          y: mD,
          atMs: kD
        } = DD;
        return this.press = {
          id: ED,
          mouse: aD,
          x: cD,
          y: mD,
          atMs: kD,
          moved: !1
        }, aD || this.placement.beginDrag(DD.ndcX, DD.ndcY), !0
      }
      move(DD) {
        const ED = this.press;
        null !== ED && ED.id === DD.id && (ED.moved ||= Math.hypot(DD.x - ED.x, DD.y - ED.y) > 8), DD.mouse ? this.placement.hoverAt(DD.ndcX, DD.ndcY) : (null === ED || void 0 === ED ? void 0 : ED.id) === DD.id && this.placement.dragTo(DD.ndcX, DD.ndcY)
      }
      up(DD) {
        const ED = this.press;
        (null === ED || void 0 === ED ? void 0 : ED.id) === DD.id && (this.move(DD), this.end(), !ED.moved && (ED.mouse || DD.atMs - ED.atMs <= 250) && this.placement.tap())
      }
      cancel(DD) {
        var ED;
        (null === (ED = this.press) || void 0 === ED ? void 0 : ED.id) === DD && this.end()
      }
      leave(DD) {
        let {
          id: ED,
          mouse: aD
        } = DD;
        aD && this.placement.endHover(), this.cancel(ED)
      }
      end() {
        this.press.mouse || this.placement.endDrag(), this.press = null
      }
    }
    const ac = "PlotsPlacementLayer";

    function cc(DD) {
      let {
        placement: ED
      } = DD;
      return null === (0, nD.i)(pa, ED.getView()) ? null : (0, JD.jsx)(mc, {
        placement: ED
      })
    }

    function mc(DD) {
      let {
        placement: ED
      } = DD;
      (0, Dc.c)(!0, !0, ac);
      const aD = (0, kD.useMemo)((() => new Ec(ED)), [ED]);
      return (0, JD.jsx)("div", {
        className: "PlotsPlacementLayer",
        onPointerDown: DD => {
          "mouse" === DD.pointerType && 0 !== DD.button || !aD.down(kc(DD)) || DD.currentTarget.setPointerCapture(DD.pointerId)
        },
        onPointerMove: DD => {
          aD.move(kc(DD))
        },
        onPointerUp: DD => {
          aD.up(kc(DD))
        },
        onPointerCancel: DD => {
          aD.cancel(DD.pointerId)
        },
        onLostPointerCapture: DD => {
          aD.cancel(DD.pointerId)
        },
        onPointerLeave: DD => {
          aD.leave(kc(DD))
        },
        "aria-hidden": !0
      })
    }

    function kc(DD) {
      const {
        left: ED,
        top: aD,
        width: cD,
        height: mD
      } = DD.currentTarget.getBoundingClientRect();
      return {
        id: DD.pointerId,
        mouse: "mouse" === DD.pointerType,
        x: DD.clientX,
        y: DD.clientY,
        ndcX: (DD.clientX - ED) / cD * 2 - 1,
        ndcY: 1 - (DD.clientY - aD) / mD * 2,
        atMs: DD.timeStamp
      }
    }

    function Tc() {
      return (0, HE.q)().some((DD => DD !== HE.d && DD !== ac))
    }
    const vc = 2500;

    function nc(DD) {
      let {
        hud: ED,
        guide: aD,
        tracker: cD,
        placement: mD,
        children: TD
      } = DD;
      const {
        t: uD
      } = (0, ID.H)(), {
        isTouchScreen: yD
      } = (0, vD.n)(["isTouchScreen"]), SD = (0, nD.i)(SE, ED.getGuide()), CD = (0, nD.i)(yE, ED.getPlot()), FD = (0, nD.i)(nE, cD.get()), jD = function(DD) {
        const {
          loadingOverlayVisible: ED
        } = (0, vD.n)(["loadingOverlayVisible"]), aD = (0, tE.p)(), cD = (0, QE.b)(), [mD, TD] = (0, kD.useState)(Tc);
        (0, kD.useEffect)((() => {
          const DD = () => {
            TD(Tc())
          };
          DD();
          const ED = (0, HE.m)(DD),
            aD = (0, HE.l)(DD);
          return () => {
            ED(), aD()
          }
        }), []);
        const sD = (0, nD.i)(pa, DD.getView()),
          ID = "clientGame" === (0, KE.u)(aD);
        return {
          hudHidden: cD || ED,
          journalOpen: ID,
          covered: mD || aD.length > 0 && !ID,
          placing: null === sD ? null : sD.settled ? "placeBuild" : "placeSpot"
        }
      }(mD), VD = function(DD, ED, aD) {
        return "none" === DD[0] || aD.hudHidden || aD.journalOpen || aD.covered ? null : null !== aD.placing ? aD.placing : null !== ED ? "build" : "choose" === DD[1] ? "openJournal" : null
      }(SD, null === FD ? null : FD.id, jD), eD = function() {
        const [DD, ED] = (0, kD.useState)(null), [aD, cD] = (0, kD.useState)(!1);
        return (0, nD.e)(CE, (() => {
          ED(performance.now())
        })), (0, kD.useEffect)((() => {
          if (null === DD) return;
          const ED = window.setTimeout((() => {
              cD(!0)
            }), vc),
            aD = window.setTimeout((() => {
              cD(!1)
            }), 7500);
          return () => {
            window.clearTimeout(ED), window.clearTimeout(aD)
          }
        }), [DD]), aD
      }() && !jD.hudHidden && !jD.covered && !jD.journalOpen && null === jD.placing, [bD, WD] = (0, kD.useState)(!1);
      (0, kD.useEffect)((() => {
        jD.journalOpen && WD(!0)
      }), [jD.journalOpen]);
      const [wD, AD] = (0, kD.useState)(null), [PD, ND] = (0, kD.useState)(null), [GD, tD] = (0, kD.useState)(null), KD = (0, kD.useMemo)((() => ({
        hint: VD,
        journalRef: AD,
        placementCardRef: ND,
        buildRef: tD
      })), [VD]), HD = "plot" === CD[0] && "own" === CD[5], QD = yD && !bD && HD ? {
        onSkip: aD.skip
      } : null;
      return (0, JD.jsxs)(MD.Provider, {
        value: KD,
        children: [TD, "openJournal" === VD && null !== wD && (0, JD.jsx)(wE, {
          target: wD,
          placement: "left",
          spotlight: QD,
          children: yD ? uD("plotsGame:guideOpenJournal") : uD("plotsGame:guideOpenJournalKeys", {
            key: (0, sD.r)(RD)
          })
        }), "placeSpot" === VD && null !== PD && (0, JD.jsxs)(JD.Fragment, {
          children: [yD && (0, JD.jsx)(GE, {}), (0, JD.jsx)(wE, {
            target: PD,
            placement: "top",
            children: uD(yD ? "plotsGame:guidePlaceSpotTouch" : "plotsGame:guidePlaceSpotMouse")
          })]
        }), "placeBuild" === VD && null !== GD && null !== PD && (0, JD.jsx)(wE, {
          target: yD ? GD : PD,
          placement: "top",
          children: uD(yD ? "plotsGame:guidePlaceBuildTouch" : "plotsGame:guidePlaceBuildMouse")
        }), "build" === VD && null !== FD && (0, JD.jsx)(PE, {
          progress: FD,
          guide: aD
        }), eD && null !== wD && (0, JD.jsx)(wE, {
          target: wD,
          placement: "left",
          children: uD("plotsGame:guideMoreBuilds")
        })]
      })
    }
    var sc = aD(66401),
      Ic = aD(66407);
    class uc {
      constructor(DD, ED, aD) {
        this.api = DD, this.localPlayerId = ED, this.nextCell = aD, this.hand = null, this.skip = () => {
          this.api.sendMessageToServer("plotsGuideSkip", null)
        }, this.bindHand = DD => {
          this.hand = DD
        }
      }
      afterRender(DD) {
        const ED = this.hand;
        if (null === ED) return;
        const aD = this.nextCell.get();
        if (null === aD) return void(0, sc.d)(ED, !0);
        const cD = (0, Ic.c)(ED, DD, this.api.getPositionView(this.localPlayerId), aD, 1, 40);
        null !== cD && (0, sc.c)(ED, Math.round(100 * cD.x) / 100, Math.round(100 * cD.y) / 100)
      }
    }
    var yc = aD(2012),
      Sc = aD(7696),
      Cc = aD(1170);
    const Fc = {
        farm_hut: aD.p + "static/media/farm_hut.6896d8a2c96c4aa7f2fd.webp",
        farm_house: aD.p + "static/media/farm_house.cec7df65d0fe7e2bda7f.webp",
        farm_barn: aD.p + "static/media/farm_barn.be0d2b53d8dee46c2a20.webp",
        rusticHome_tent: aD.p + "static/media/rusticHome_tent.e0c857b94eb15660ffce.webp",
        rusticHome_cabin: aD.p + "static/media/rusticHome_cabin.d6d2030fc12c0f2f3bdd.webp",
        rusticHome_house: aD.p + "static/media/rusticHome_house.4e3af79cf97326dfd0f6.webp",
        market_stand: aD.p + "static/media/market_stand.945ed55a5fced389f3f2.webp",
        market_stall: aD.p + "static/media/market_stall.9a562807f9dff591618a.webp",
        market_shop: aD.p + "static/media/market_shop.190d8a0a0ea37a0db19e.webp",
        castle_wall: aD.p + "static/media/castle_wall.a836dd2c0361ad566caa.webp",
        castle_gate: aD.p + "static/media/castle_gate.84f01ebbd69b2fa991ce.webp",
        castle_tower: aD.p + "static/media/castle_tower.f93382e3a0eeb3089817.webp"
      },
      jc = ["plotsGame:guideEffortQuick", "plotsGame:guideEffortMedium", "plotsGame:guideEffortBigger"],
      Vc = ["market_stand", "rusticHome_tent", "farm_hut"].map((DD => ({
        id: DD,
        blocks: vE(DD, 0).cells.length
      }))).sort(((DD, ED) => DD.blocks - ED.blocks)).map(((DD, ED) => ({
        ...DD,
        effortKey: jc[ED]
      })));

    function ec(DD) {
      let {
        onBuild: ED
      } = DD;
      const {
        t: aD
      } = (0, ID.H)();
      return (0, JD.jsx)("div", {
        className: "PlotsJournalBookPages PlotsGuideChooserCover",
        children: (0, JD.jsxs)("div", {
          className: "PlotsGuideChooser",
          children: [(0, JD.jsx)("h3", {
            className: "PlotsGuideChooserTitle",
            children: aD("plotsGame:guidePickTitle")
          }), (0, JD.jsxs)("p", {
            className: "PlotsGuideChooserNote",
            children: [(0, JD.jsx)("img", {
              src: VE,
              alt: "",
              draggable: !1
            }), aD("plotsGame:guidePickNote")]
          }), (0, JD.jsx)("div", {
            className: "PlotsGuideChooserStarters",
            children: Vc.map((DD => {
              let {
                id: cD,
                blocks: mD,
                effortKey: kD
              } = DD;
              return (0, JD.jsxs)("article", {
                className: "PlotsGuideStarter",
                children: [(0, JD.jsx)("button", {
                  type: "button",
                  className: "PlotsGuideStarterSketch",
                  tabIndex: -1,
                  "aria-hidden": !0,
                  "data-pad-ignore": !0,
                  onClick: () => {
                    ED(cD)
                  },
                  children: (0, JD.jsx)("img", {
                    src: Fc[cD],
                    alt: "",
                    draggable: !1
                  })
                }), (0, JD.jsxs)("div", {
                  className: "PlotsGuideStarterInfo",
                  children: [(0, JD.jsxs)("span", {
                    className: "PlotsGuideStarterText",
                    children: [(0, JD.jsx)("span", {
                      className: "PlotsGuideStarterName",
                      children: aD(tD(cD).displayName.translationKey)
                    }), (0, JD.jsx)("span", {
                      className: "PlotsGuideStarterEffort",
                      children: aD(kD)
                    }), (0, JD.jsx)("span", {
                      className: "PlotsGuideStarterBlocks",
                      children: aD("plotsGame:journalBlocks", {
                        blocks: String(mD)
                      })
                    })]
                  }), (0, JD.jsx)(yc.m, {
                    onClick: () => {
                      ED(cD)
                    },
                    children: aD("plotsGame:placementBuild")
                  })]
                })]
              }, cD)
            }))
          })]
        })
      })
    }

    function bc(DD) {
      let {
        direction: ED,
        disabled: aD,
        onTurn: cD
      } = DD;
      const {
        t: mD
      } = (0, ID.H)();
      return (0, JD.jsx)("div", {
        className: yD()("PlotsJournalArrow", ED),
        children: (0, JD.jsx)(yc.h, {
          disabled: aD,
          ariaLabel: mD("Forward" === ED ? "plotsGame:journalNextPage" : "plotsGame:journalPreviousPage"),
          onClick: () => {
            cD(ED)
          },
          children: (0, JD.jsx)(jD.e, {
            name: "angle-up"
          })
        })
      })
    }
    var Wc = aD(6395);
    const wc = {
      small: "plotsGame:journalTierSmall",
      medium: "plotsGame:journalTierMedium",
      large: "plotsGame:journalTierLarge"
    };

    function Mc(DD) {
      let {
        page: ED,
        building: aD,
        onBuild: cD,
        onPutAway: mD
      } = DD;
      const {
        t: kD
      } = (0, ID.H)(), {
        displayName: TD,
        tier: vD
      } = tD(ED.id), nD = vE(ED.id, 0).cells.length, sD = "locked" === ED.state, uD = aD ? yc.h : yc.m;
      return (0, JD.jsxs)("article", {
        className: yD()("PlotsJournalPage", {
          Locked: sD
        }),
        children: [(0, JD.jsx)("h3", {
          className: "PlotsJournalPageName",
          children: kD(TD.translationKey)
        }), (0, JD.jsxs)("div", {
          className: "PlotsJournalPageMeta",
          children: [kD(wc[vD]), " \xb7 ", kD("plotsGame:journalBlocks", {
            blocks: String(nD)
          })]
        }), (0, JD.jsxs)("div", {
          className: "PlotsJournalSketch",
          children: [GD.map((DD => (0, JD.jsx)("img", {
            className: yD()({
              Shown: DD === ED.id
            }),
            src: Fc[DD],
            alt: "",
            draggable: !1
          }, DD))), "completed" === ED.state && (0, JD.jsx)("span", {
            className: "PlotsJournalStamp",
            children: kD("plotsGame:journalBuilt")
          }), sD && (0, JD.jsx)("span", {
            className: "PlotsJournalLock",
            children: (0, JD.jsx)(jD.e, {
              name: "lock"
            })
          })]
        }), null !== ED.note && (0, JD.jsx)("p", {
          className: "PlotsJournalNote",
          children: kD(ED.note)
        }), (0, JD.jsxs)("div", {
          className: "PlotsJournalPageAction",
          children: ["locked" === ED.state && (0, JD.jsx)("p", {
            className: "PlotsJournalHint",
            children: kD("plotsGame:journalLocked", {
              name: kD(tD(ED.unlockedBy).displayName.translationKey)
            })
          }), ED.active && (0, JD.jsxs)(JD.Fragment, {
            children: [(0, JD.jsx)("p", {
              className: "PlotsJournalHint Building",
              children: kD("plotsGame:journalBuilding")
            }), (0, JD.jsx)(yc.i, {
              onClick: mD,
              children: kD("plotsGame:journalPutAway")
            })]
          }), !sD && !ED.active && (0, JD.jsx)(uD, {
            onClick: () => {
              cD(ED.id)
            },
            children: kD("plotsGame:placementBuild")
          })]
        })]
      })
    }

    function Ac(DD) {
      let {
        className: ED,
        page: aD,
        hidden: cD,
        building: mD,
        journal: TD
      } = DD;
      const vD = (0, kD.useRef)(null);
      return (0, Wc.c)(vD, cD), (0, JD.jsxs)("div", {
        ref: vD,
        className: yD()("PlotsJournalSide", ED),
        children: [void 0 !== aD && (0, JD.jsx)(Mc, {
          page: aD,
          building: mD,
          onBuild: TD.build,
          onPutAway: TD.putAway
        }), void 0 === aD && (0, JD.jsx)("div", {
          className: "PlotsJournalPage"
        })]
      })
    }
    var Pc = aD(2722);

    function Nc(DD) {
      return Math.cos((0, Pc.h)(DD))
    }

    function Gc(DD) {
      return (0, Pc.t)(Math.acos(Ga.c.clamp(DD, -1, 1)))
    }

    function tc(DD, ED, aD, cD, mD) {
      const kD = Math.abs(ED - DD),
        TD = (0, Pc.t)(mD / (aD * Math.abs(Math.sin((0, Pc.h)(DD))))),
        vD = 450 * Math.min(1, kD / cD),
        nD = TD > 0 ? 3 * kD / TD : 1 / 0;
      return Math.round(Math.max(120, Math.min(vD, nD)))
    }
    class Kc {
      constructor() {
        this.samples = []
      }
      add(DD, ED) {
        for (this.samples.push({
            x: DD,
            at: ED
          }); ED - this.samples[0].at > 100;) this.samples.shift()
      }
      get() {
        const DD = this.samples[0],
          ED = this.samples[this.samples.length - 1];
        return ED.at > DD.at ? (ED.x - DD.x) / (ED.at - DD.at) : 0
      }
    }
    var Hc = aD(3836);

    function Qc(DD) {
      return Gc(new DOMMatrixReadOnly(getComputedStyle(DD).transform).m11)
    }

    function rc(DD, ED) {
      DD.style.transform = `rotateY(${-ED}deg)`, DD.classList.add("Turning")
    }

    function qc(DD, ED, aD) {
      const [cD, mD] = (0, kD.useState)(aD), TD = (0, kD.useRef)(null), vD = (0, kD.useRef)(null), nD = (0, kD.useRef)({
        Forward: null,
        Back: null
      }), sD = ED ? 2 : 1, ID = ED ? 180 : 90, uD = cD - cD % sD, yD = uD > 0, SD = uD + sD < DD, CD = (0, kD.useCallback)((() => {
        const DD = vD.current;
        return null === DD ? uD : (vD.current = null, DD.animation.cancel(), (ED = nD.current[DD.direction]).style.transform = "", ED.classList.remove("Turning"), null === DD.next ? uD : (mD(DD.next), DD.next));
        var ED
      }), [uD]), FD = (0, kD.useCallback)(((DD, ED, aD, cD) => {
        const mD = nD.current[DD],
          kD = Qc(mD),
          TD = ED === ("Forward" === DD) ? ID : 0;
        rc(mD, TD);
        const uD = mD.animate([{
          transform: `rotateY(${-kD}deg)`
        }, {
          transform: `rotateY(${-TD}deg)`
        }], {
          duration: (0, Hc.e)() ? 0 : tc(kD, TD, mD.offsetWidth, ID, TD > kD ? -aD : aD),
          easing: "cubic-bezier(0.25, 0.75, 0.5, 1)"
        });
        vD.current = {
          direction: DD,
          animation: uD,
          next: ED ? cD + ("Forward" === DD ? sD : -sD) : null
        }, uD.onfinish = () => {
          var DD;
          (null === (DD = vD.current) || void 0 === DD ? void 0 : DD.animation) === uD && CD()
        }
      }), [sD, ID, CD]), jD = (0, kD.useCallback)((ED => {
        if (null !== TD.current) return;
        const aD = CD();
        ("Forward" === ED ? aD + sD < DD : aD > 0) && FD(ED, !0, 0, aD)
      }), [CD, FD, sD, DD]);
      (0, kD.useEffect)((() => () => {
        var DD;
        null === (DD = vD.current) || void 0 === DD || DD.animation.cancel()
      }), []), (0, kD.useEffect)((() => {
        const DD = DD => {
          var ED;
          DD.pointerId !== (null === (ED = TD.current) || void 0 === ED ? void 0 : ED.pointerId) || TD.current.following || (TD.current = null)
        };
        return window.addEventListener("pointerup", DD), () => {
          window.removeEventListener("pointerup", DD)
        }
      }), []);
      const VD = (DD, ED, aD) => {
          const cD = function(DD, ED, aD, cD) {
            return (DD < 0 ? aD : cD) ? Ga.c.clampAbs(DD, ED) : Math.sign(DD) * ED * (1 - 1 / (.55 * Math.abs(DD) / ED + 1))
          }(DD.base + aD, sD * DD.width, SD, yD);
          return "Forward" === ED ? Math.min(cD, 0) : Math.max(cD, 0)
        },
        eD = (DD, ED) => {
          const aD = TD.current;
          if (TD.current = null, null === aD.direction) return;
          aD.speed.add(DD, ED);
          const cD = aD.speed.get(),
            mD = VD(aD, aD.direction, DD - aD.x);
          FD(aD.direction, null !== function(DD, ED, aD, cD, mD) {
            if (Math.abs(ED) >= .3 ? Math.sign(ED) !== Math.sign(DD) : Math.abs(DD) < .5 * aD) return null;
            const kD = DD < 0 ? "Forward" : "Back";
            return ("Forward" === kD ? cD : mD) ? kD : null
          }(mD, cD, sD * aD.width, SD, yD), cD, uD)
        },
        bD = {
          onPointerDown: DD => {
            var ED;
            if (!DD.isPrimary || 0 !== DD.button || null !== vD.current && null !== DD.target.closest("button")) return;
            const aD = new Kc;
            aD.add(DD.clientX, DD.timeStamp);
            const cD = nD.current.Forward.offsetWidth,
              mD = vD.current;
            vD.current = null;
            let kD = 0;
            if (null !== mD) {
              const ED = nD.current[mD.direction],
                aD = Qc(ED);
              mD.animation.cancel(), rc(ED, aD), kD = function(DD, ED, aD, cD) {
                return (DD < 0 ? aD : cD) ? DD : Math.sign(DD) * ED * (1 / (1 - Math.min(Math.abs(DD) / ED, .99)) - 1) / .55
              }(function(DD, ED, aD, cD) {
                return aD * (Nc(ED) - Nc("Forward" === DD ? 0 : cD))
              }(mD.direction, aD, cD, ID), sD * cD, SD, yD), DD.currentTarget.setPointerCapture(DD.pointerId)
            }
            TD.current = {
              pointerId: DD.pointerId,
              x: DD.clientX,
              y: DD.clientY,
              base: kD,
              width: cD,
              following: null !== mD,
              direction: null !== (ED = null === mD || void 0 === mD ? void 0 : mD.direction) && void 0 !== ED ? ED : null,
              speed: aD
            }
          },
          onPointerMove: DD => {
            const ED = TD.current;
            if (null === ED || DD.pointerId !== ED.pointerId) return;
            if (0 === DD.buttons) return void eD(DD.clientX, DD.timeStamp);
            const aD = DD.clientX - ED.x;
            !ED.following && function(DD, ED) {
              return Math.abs(DD) > 8 && Math.abs(DD) > Math.abs(ED)
            }(aD, DD.clientY - ED.y) && (ED.following = !0, ED.direction = aD < 0 ? "Forward" : "Back", DD.currentTarget.setPointerCapture(DD.pointerId)), null !== ED.direction && (ED.speed.add(DD.clientX, DD.timeStamp), rc(nD.current[ED.direction], function(DD, ED, aD, cD) {
              const mD = aD * Nc("Forward" === DD ? 0 : cD) + ED;
              return Ga.c.clamp(Gc(mD / aD), 0, cD)
            }(ED.direction, VD(ED, ED.direction, aD), ED.width, ID)))
          },
          onPointerUp: DD => {
            var ED;
            DD.pointerId === (null === (ED = TD.current) || void 0 === ED ? void 0 : ED.pointerId) && eD(DD.clientX, DD.timeStamp)
          },
          onPointerCancel: DD => {
            const ED = TD.current;
            DD.pointerId === (null === ED || void 0 === ED ? void 0 : ED.pointerId) && (TD.current = null, null !== ED.direction && FD(ED.direction, !1, 0, uD))
          }
        };
      return {
        first: uD,
        step: sD,
        canGoBack: yD,
        canGoForward: SD,
        turnPage: jD,
        leaves: nD,
        pagesHandlers: bD
      }
    }

    function Bc(DD, ED) {
      return DD > ED && DD >= 600
    }

    function Jc(DD) {
      let {
        journal: ED,
        hud: aD,
        guide: cD
      } = DD;
      const {
        t: mD
      } = (0, ID.H)(), vD = (0, nD.i)(qD, ED.getPages()), sD = (0, nD.i)(SE, aD.getGuide()), uD = vD.find((DD => DD.active)), SD = (CD = sD, FD = void 0 === uD ? null : uD.id, "active" === CD[0] && null === FD);
      var CD, FD;
      const jD = (0, Cc.k)(Bc),
        {
          first: VD,
          step: eD,
          canGoBack: wD,
          canGoForward: MD,
          turnPage: AD,
          leaves: PD,
          pagesHandlers: ND
        } = qc(vD.length, jD, (() => function(DD) {
          const ED = DD.findIndex((DD => DD.active));
          return -1 !== ED ? ED : Math.max(0, DD.findIndex((DD => "open" === DD.state)))
        }(vD)));
      (0, kD.useEffect)((() => {
        ED.onOpened()
      }), [ED]), (0, bD.c)((DD => !SD && ("ArrowLeft" === DD.code || "ArrowRight" === DD.code) && !(0, WD.isTypingInInput)()), (DD => {
        DD.stopPropagation(), AD("ArrowLeft" === DD.code ? "Back" : "Forward")
      }));
      const GD = void 0 !== uD,
        tD = (DD, aD, cD) => (0, JD.jsx)(Ac, {
          className: DD,
          page: aD >= 0 && aD < vD.length ? vD[aD] : void 0,
          hidden: cD,
          building: GD,
          journal: ED
        });
      return (0, JD.jsx)(Sc.c, {
        close: TD.r,
        togglePointerLock: !1,
        className: "PlotsJournalOverlay",
        closeClassnameList: ["PlotsJournal", "PlotsJournalArrow"],
        children: (0, JD.jsxs)("section", {
          className: yD()("PlotsJournal", {
            Spread: jD
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": mD("plotsGame:journalTitle"),
          children: [(0, JD.jsx)(yc.l, {
            className: "PlotsJournalClose",
            onClick: TD.r
          }), "active" === sD[0] && (0, JD.jsx)(WE, {
            className: "PlotsJournalGuideSkip",
            onSkip: cD.skip
          }), SD && (0, JD.jsx)(ec, {
            onBuild: ED.build
          }), !SD && (0, JD.jsx)(bc, {
            direction: "Back",
            disabled: !wD,
            onTurn: AD
          }), (0, JD.jsx)("div", {
            hidden: SD,
            className: "PlotsJournalBookPages",
            ...ND,
            children: (0, JD.jsxs)("div", {
              className: "PlotsJournalSheet",
              children: [jD && tD("Left", VD - 2, !0), tD("Right", VD + 2 * eD - 1, !0), (0, JD.jsxs)("div", {
                ref: DD => {
                  PD.current.Back = DD
                },
                className: "PlotsJournalLeaf Back",
                children: [tD("Recto", VD - 1, !0), jD && tD("Verso", VD, !1)]
              }), (0, JD.jsxs)("div", {
                ref: DD => {
                  PD.current.Forward = DD
                },
                className: "PlotsJournalLeaf Forward",
                children: [tD("Recto", VD + eD - 1, !1), jD && tD("Verso", VD + eD, !0)]
              })]
            })
          }), !SD && (0, JD.jsx)(bc, {
            direction: "Forward",
            disabled: !MD,
            onTurn: AD
          })]
        })
      })
    }

    function Rc(DD, ED, aD, cD, mD) {
      const kD = Math.hypot(...ED.dir);
      if (!Number.isFinite(kD) || 0 === kD) return -1;
      const {
        from: TD,
        reach: vD,
        solid: nD
      } = ED, sD = [ED.dir[0] / kD, ED.dir[1] / kD, ED.dir[2] / kD], ID = null === nD ? vD : Math.min(vD, function(DD, ED, aD) {
        const cD = Xc(DD, ED, aD);
        if (cD !== 1 / 0) return cD;
        return (aD[0] + .5 - DD[0]) * ED[0] + (aD[1] + .5 - DD[1]) * ED[1] + (aD[2] + .5 - DD[2]) * ED[2]
      }(TD, sD, nD) + .75);
      let uD = -1,
        yD = 1 / 0,
        SD = 1 / 0;
      for (let CD = 0; CD < DD.length; CD += 4) {
        const ED = [DD[CD], DD[CD + 1], DD[CD + 2]],
          kD = mD(CD) ? vD : ID;
        let nD = -1,
          FD = Xc(TD, sD, ED);
        if (FD > kD) {
          const DD = [ED[0] + .5 - TD[0], ED[1] + .5 - TD[1], ED[2] + .5 - TD[2]];
          if (FD = DD[0] * sD[0] + DD[1] * sD[1] + DD[2] * sD[2], FD <= 0 || FD > kD) continue;
          if (nD = Math.hypot(DD[0] - FD * sD[0], DD[1] - FD * sD[1], DD[2] - FD * sD[2]), nD > .7 || !cD(CD)) continue
        }(nD < yD || nD === yD && FD < SD) && aD(CD) && (uD = CD, yD = nD, SD = FD)
      }
      return uD
    }

    function Xc(DD, ED, aD) {
      let cD = 0,
        mD = 1 / 0;
      for (let kD = 0; kD < 3; kD++) {
        const TD = aD[kD] - DD[kD];
        if (0 === ED[kD]) {
          if (TD > 0 || TD + 1 < 0) return 1 / 0;
          continue
        }
        const vD = TD / ED[kD],
          nD = (TD + 1) / ED[kD];
        cD = Math.max(cD, Math.min(vD, nD)), mD = Math.min(mD, Math.max(vD, nD))
      }
      return cD <= mD ? cD : 1 / 0
    }
    var oc = aD(43348),
      Lc = aD(66227),
      xc = aD(66229);
    const ic = [1, 1, 1];
    class zc {
      constructor(DD) {
        this.api = DD, this.meshes = null, this.shown = null
      }
      show(DD) {
        if (!(0, oc.d)(DD, this.shown))
          if (this.shown = null === DD ? null : [DD[0], DD[1], DD[2]], null !== this.meshes)
            for (const ED of this.meshes) this.api.setGameMesh(ED, null === DD ? {
              visible: !1
            } : {
              anchor: DD,
              visible: !0
            });
          else if (null !== DD) {
          const ED = [Lc.e, Lc.e, Lc.e, 0, 0, 0];
          this.meshes = [this.build([ED], Lc.h, DD), this.build((0, Lc.c)(), Lc.l, DD)]
        }
      }
      dispose() {
        for (const ED of null !== (DD = this.meshes) && void 0 !== DD ? DD : []) {
          var DD;
          this.api.disposeGameMesh(ED)
        }
        this.meshes = null, this.shown = null
      }
      build(DD, ED, aD) {
        return (0, xc.q)(this.api, DD, {
          rgb: ic,
          alpha: ED,
          onTop: !0
        }, aD)
      }
    }

    function fc(DD, ED) {
      const aD = ia.f.lC / 2;
      return DD[0] < ED[0] + aD && DD[0] + 1 > ED[0] - aD && DD[1] < ED[1] + ia.f.hC && DD[1] + 1 > ED[1] && DD[2] < ED[2] + aD && DD[2] + 1 > ED[2] - aD
    }

    function lc(DD, ED) {
      return DD.getClientOption(ED, "blockReach") + 1
    }
    class hc {
      constructor(DD, ED, aD) {
        this.api = DD, this.localPlayerId = ED, this.foreseen = aD, this.cells = [], this.playerCells = [], this.next = null
      }
      get() {
        return this.next
      }
      setCells(DD) {
        this.cells = DD
      }
      playerMoved() {
        return Yc(this.api.getPositionView(this.localPlayerId)).some(((DD, ED) => DD !== this.playerCells[ED]))
      }
      OC(DD) {
        const ED = this.api.getPositionView(this.localPlayerId);
        return this.playerCells.splice(0, 1 / 0, ...Yc(ED)), this.next = this.pickFrom(null === DD ? [ED[0], ED[1] + 1, ED[2]] : (0, oc.c)(DD), (() => !1)), this.next
      }
      pickFrom(DD, ED) {
        const aD = this.api.getPositionView(this.localPlayerId),
          cD = [aD[0], aD[1] + ia.f.hC * ia.f.playerEyeToHeightRatio, aD[2]],
          mD = lc(this.api, this.localPlayerId),
          {
            cells: kD
          } = this,
          TD = DD => [kD[DD], kD[DD + 1], kD[DD + 2]],
          vD = function(DD, ED, aD, cD, mD, kD) {
            let TD = -1,
              vD = -1,
              nD = 1 / 0;
            for (let sD = 0; sD < DD.length; sD += ED) {
              const ED = (kD(sD) ? 2 : 0) + (cD(sD) ? 1 : 0);
              if (ED < vD || mD(sD)) continue;
              const ID = (DD[sD] + .5 - aD[0]) ** 2 + (DD[sD + 1] + .5 - aD[1]) ** 2 + (DD[sD + 2] + .5 - aD[2]) ** 2;
              (ED > vD || ID < nD) && (TD = sD, vD = ED, nD = ID)
            }
            return TD
          }(kD, 4, DD, (DD => 1 === kD[DD + 3]), (DD => {
            const cD = TD(DD);
            return fc(cD, aD) || this.foreseen.has(cD.join()) || ED(cD)
          }), (DD => function(DD, ED, aD) {
            return (ED[0] + .5 - DD[0]) ** 2 + (ED[1] + .5 - DD[1]) ** 2 + (ED[2] + .5 - DD[2]) ** 2 <= aD ** 2
          }(cD, TD(DD), mD)));
        return -1 === vD ? null : TD(vD)
      }
    }

    function Yc(DD) {
      let [ED, aD, cD] = DD;
      const mD = ia.f.lC / 2;
      return [Math.floor(ED), Math.floor(aD), Math.floor(cD), Math.floor(ED - mD), Math.floor(ED + mD), Math.floor(aD + ia.f.hC), Math.floor(cD - mD), Math.floor(cD + mD)]
    }
    class Uc {
      constructor(DD, ED, aD) {
        this.api = DD, this.localPlayerId = ED, this.pickNext = aD, this.turning = null, this.pending = null, this.lastFillMs = -1 / 0, this.tap = null, this.heading = [0, 1]
      }
      look(DD) {
        const [ED, , aD] = DD.cameraDirection, cD = Math.hypot(ED, aD);
        cD > .001 && (this.heading = [ED / cD, aD / cD])
      }
      tapped(DD, ED, aD) {
        const cD = lc(this.api, this.localPlayerId),
          {
            origin: mD,
            direction: kD
          } = this.api.getActionRay(),
          TD = [...mD],
          vD = [
            [TD, [TD[0] + kD[0] * cD, TD[1] + kD[1] * cD, TD[2] + kD[2] * cD]]
          ];
        null !== DD && vD.push([TD, (0, oc.c)(DD)]), this.tap = {
          lines: vD,
          next: ED,
          ms: aD
        }
      }
      filled(DD, ED) {
        this.tap = null, this.turnFrom(DD, ED), this.retry(ED)
      }
      arrived(DD, ED) {
        const {
          tap: aD
        } = this;
        if (null === aD || ED - aD.ms > 1500) return null;
        const cD = (0, oc.c)(DD);
        return (0, oc.d)(aD.next, DD) || aD.lines.some((DD => {
          let [ED, aD] = DD;
          return function(DD, ED, aD) {
            const cD = [aD[0] - ED[0], aD[1] - ED[1], aD[2] - ED[2]],
              mD = [DD[0] - ED[0], DD[1] - ED[1], DD[2] - ED[2]],
              kD = cD[0] ** 2 + cD[1] ** 2 + cD[2] ** 2,
              TD = 0 === kD ? 0 : Math.min(1, Math.max(0, (mD[0] * cD[0] + mD[1] * cD[1] + mD[2] * cD[2]) / kD));
            return Math.hypot(mD[0] - cD[0] * TD, mD[1] - cD[1] * TD, mD[2] - cD[2] * TD)
          }(cD, ED, aD) <= .9
        })) ? (this.tap = null, this.turnFrom(DD, ED), aD.ms) : null
      }
      turnFrom(DD, ED) {
        this.pending = {
          from: DD,
          ms: ED,
          turnMs: Math.max(50, Math.min(250, ED - this.lastFillMs))
        }, this.lastFillMs = ED
      }
      retry(DD) {
        const {
          pending: ED
        } = this;
        if (null === ED) return;
        if (DD - ED.ms > 1500) return void(this.pending = null);
        const aD = this.pickNext((0, oc.c)(ED.from), (DD => (0, oc.d)(DD, ED.from)));
        if (null === aD) return;
        this.pending = null;
        const {
          turning: cD
        } = this;
        if (null !== cD && DD < cD.endMs && (0, oc.d)(cD.to, aD)) return;
        const mD = this.api.getActionRay().origin,
          kD = [aD[0] + .5 - mD[0], aD[1] + .5 - mD[1], aD[2] + .5 - mD[2]],
          TD = Math.hypot(kD[0], kD[2]);
        if (TD < .3) {
          const DD = Math.max(TD, .001);
          kD[0] = this.heading[0] * DD, kD[2] = this.heading[1] * DD
        }
        this.api.turnCamera(kD, ED.turnMs), this.turning = {
          to: aD,
          endMs: DD + ED.turnMs
        }
      }
    }
    class pc {
      constructor(DD, ED, aD, cD) {
        this.api = DD, this.localPlayerId = ED, this.juice = aD, this.tracker = cD, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this.lastFilled = null, this.lastSeenFilled = null, this.aimed = null, this.altMs = null, this.pressFilled = !1, this.foreseen = new Map, this.turn = void 0, this.nextCell = void 0, this.chunkWatch = void 0, this.meshes = void 0, this.outline = void 0, this.chunkWatch = new za(DD), this.meshes = new fa.k(DD), this.outline = new zc(DD), this.nextCell = new hc(DD, ED, this.foreseen), this.turn = new Uc(DD, ED, ((DD, ED) => this.nextCell.pickFrom(DD, ED)))
      }
      Wy(DD) {
        const ED = "active" === DD[0] ? `${DD[1]}|${DD[3]}|${DD[4]}|${DD[5]}|${DD[6]}` : "";
        if ("active" !== DD[0]) "built" === DD[0] && "" !== this.blueprint && this.finishLayer(1 / 0), this.ghostCells = [], this.palette = [], this.occupiedCells = [];
        else {
          const [, , , , , , , aD, cD, mD, kD] = DD;
          ED !== this.blueprint ? (this.layerCells.clear(), this.topLayerY = aD) : aD === this.layerY ? this.burstUnlisted(cD) : aD > this.layerY && this.finishLayer(aD), this.layerY = aD, this.layerCells.has(aD) || this.layerCells.set(aD, cD.filter(gc)), this.ghostCells = cD, this.palette = mD, this.occupiedCells = kD
        }
        ED !== this.blueprint && (this.tracker.show("active" === DD[0] && DD[2] ? {
          id: DD[1],
          y: DD[4]
        } : null), this.blueprint = ED, this.open.clear(), this.foreseen.clear(), this.lastFilled = null, this.lastSeenFilled = null), this.blockIds = this.palette.map((DD => this.api.blockNameToBlockId(DD))), this.chunkWatch.watch([...this.ghostCells.filter(gc), ...this.occupiedCells]), this.refresh()
      }
      finishLayer(DD) {
        this.burstUnlisted([]), DD > this.topLayerY && (this.juice.layerDone(this.layerCells.get(this.topLayerY)), this.topLayerY = DD)
      }
      My() {
        if (this.chunkWatch.changed()) return void this.refresh();
        const DD = performance.now();
        let ED = !1;
        for (const [cD, mD] of this.foreseen) {
          var aD;
          if (DD - mD > 1e3) this.foreseen.delete(cD), ED = !0, (null === (aD = this.lastFilled) || void 0 === aD ? void 0 : aD.join()) === cD && (this.lastFilled = this.lastSeenFilled)
        }(ED || this.nextCell.playerMoved()) && this.showNext()
      }
      dispose() {
        this.meshes.dispose(), this.outline.dispose()
      }
      burstUnlisted(DD) {
        const ED = new Set;
        for (let mD = 0; mD < DD.length; mD += 4) ED.add(`${DD[mD]},${DD[mD+1]},${DD[mD+2]}`);
        const aD = [],
          {
            ghostCells: cD
          } = this;
        for (let mD = 0; mD < cD.length; mD += 4) {
          const DD = `${cD[mD]},${cD[mD+1]},${cD[mD+2]}`;
          !ED.has(DD) && this.open.delete(DD) && aD.push(this.filledCell(mD))
        }
        this.burst(aD)
      }
      refresh() {
        const {
          ghostCells: DD,
          palette: ED,
          occupiedCells: aD
        } = this, cD = new fa.j, mD = new Set, kD = [], TD = [];
        let vD = 0;
        for (let nD = 0; nD < DD.length; nD += 4) {
          const [aD, sD, ID, uD] = [DD[nD], DD[nD + 1], DD[nD + 2], DD[nD + 3]], yD = this.api.getBlockId(aD, sD, ID), SD = `${aD},${sD},${ID}`, CD = Ra(this.blockIds[uD], yD);
          !CD && Xa(yD) ? cD.add(aD, sD, ID, La(ED[uD]), fa.f, (0, xa.f)(ED[uD])) : CD ? this.open.has(SD) && kD.push(this.filledCell(nD)) : cD.add(aD, sD, ID, fa.d, fa.c), CD || vD++, !CD && this.api.isBlockInLoadedChunk(aD, sD, ID) && (mD.add(SD), TD.push(aD, sD, ID, Xa(yD) ? 0 : 1))
        }
        this.open = mD, this.nextCell.setCells(TD), this.tracker.update(this.layerY, this.topLayerY, vD);
        for (let nD = 0; nD < aD.length; nD += 3) {
          const [DD, ED, mD] = [aD[nD], aD[nD + 1], aD[nD + 2]];
          Xa(this.api.getBlockId(DD, ED, mD)) || cD.add(DD, ED, mD, fa.d, fa.c)
        }
        this.meshes.show(cD.toArray()), this.burst(kD), this.showNext(), this.turn.retry(performance.now())
      }
      burst(DD) {
        const ED = performance.now(),
          aD = [];
        for (const [mD, kD, TD] of DD) {
          const DD = [mD, kD, TD];
          this.lastSeenFilled = DD, this.foreseen.delete(DD.join()) || aD.push(DD)
        }
        const cD = this.isHolding(ED);
        for (const mD of aD) {
          if (this.lastFilled = mD, cD && this.pressFilled) {
            this.turn.filled(mD, ED);
            continue
          }
          const DD = this.turn.arrived(mD, ED);
          if (null !== DD) {
            this.pressFilled = cD;
            for (const [ED, aD] of this.foreseen) aD <= DD && this.foreseen.delete(ED)
          }
        }
        this.juice.filled(DD)
      }
      showNext() {
        var DD;
        this.outline.show(null !== (DD = this.aimed) && void 0 !== DD ? DD : this.nextCell.OC(this.lastFilled))
      }
      afterRender(DD) {
        var ED;
        this.turn.look(DD);
        const aD = this.api.getTargetedBlock();
        this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === aD ? null : aD.position), this.outline.show(null !== (ED = this.aimed) && void 0 !== ED ? ED : this.nextCell.get())
      }
      isHolding(DD) {
        return null !== this.altMs && DD - this.altMs <= 500
      }
      attemptAltAction(DD) {
        const ED = performance.now();
        if (this.isHolding(ED) || (this.pressFilled = !1), this.altMs = ED, this.pressFilled) return "preventPlacement";
        const aD = this.findAimed(DD);
        if (null !== aD) return this.foreseen.set(aD.join(), ED), this.lastFilled = aD, this.aimed = null, this.showNext(), this.turn.filled(aD, ED), this.pressFilled = !0, "preventPlacement";
        {
          const aD = this.nextCell.get();
          null !== aD && this.turn.tapped(DD, aD, ED)
        }
      }
      holdPressOnEntity() {
        const DD = performance.now();
        this.pressFilled && this.isHolding(DD) && (this.altMs = DD)
      }
      findAimed(DD) {
        return function(DD, ED, aD, cD, mD, kD, TD) {
          const vD = DD.gJ(ED),
            nD = null === vD || null === DD.blockNameToBlockId(vD.name, !0) ? null : vD.name,
            sD = DD.getPositionView(ED),
            {
              origin: ID,
              direction: uD
            } = DD.getActionRay(),
            yD = Rc(cD, {
              from: ID,
              dir: uD,
              reach: lc(DD, ED),
              solid: aD
            }, (ED => {
              const aD = [cD[ED], cD[ED + 1], cD[ED + 2]];
              return !Ra(mD[cD[ED + 3]], DD.getBlockId(...aD)) && !TD.has(aD.join()) && DD.isBlockInLoadedChunk(...aD) && !fc(aD, sD)
            }), (DD => null === nD || nD === oa(mD[cD[DD + 3]])), (DD => null !== kD && cD[DD] === kD[0] && cD[DD + 1] === kD[1] && cD[DD + 2] === kD[2]));
          return -1 === yD ? null : [cD[yD], cD[yD + 1], cD[yD + 2]]
        }(this.api, this.localPlayerId, DD, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
      }
      endPress() {
        this.altMs = null, this.pressFilled = !1
      }
      filledCell(DD) {
        const {
          ghostCells: ED
        } = this, [aD, cD, mD] = La(this.palette[ED[DD + 3]]);
        return [ED[DD], ED[DD + 1], ED[DD + 2], aD, cD, mD]
      }
    }

    function gc(DD, ED) {
      return ED % 4 !== 3
    }
    class Zc {
      constructor(DD) {
        this.api = DD, this.sent = !1
      }
      My() {
        this.sent || vD.d.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendMessageToServer("plotsEntered", null))
      }
    }
    var Oc = aD(4700),
      dc = aD(66197);

    function Dm(DD, ED, aD) {
      const cD = [255 * DD, 255 * ED, 255 * aD],
        [mD, kD, TD] = cD.map((DD => DD + .4 * (255 - DD)));
      return {
        texture: "square_particle",
        capacity: 48,
        minLifeTime: .3 / dc.e,
        maxLifeTime: .55 / dc.e,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        gravity: [0, -14 * dc.e * dc.e, 0],
        colorGradients: [{
          timeFraction: 0,
          minColor: [...cD, 1],
          maxColor: [mD, kD, TD, 1]
        }, {
          timeFraction: 1,
          minColor: [...cD, 0],
          maxColor: [mD, kD, TD, 0]
        }],
        blendMode: Oc.d.Standard
      }
    }
    const Em = {
      texture: "glint",
      mipmaps: !1,
      capacity: 96,
      minLifeTime: .5 / dc.e,
      maxLifeTime: .9 / dc.e,
      minSize: .15,
      maxSize: .3,
      minEmitPower: 1,
      maxEmitPower: 1,
      emitRate: 0,
      gravity: [0, 2 * dc.e * dc.e, 0],
      colorGradients: [{
        timeFraction: 0,
        minColor: [255, 224, 97, 1],
        maxColor: [255, 166, 38, 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }],
      blendMode: Oc.d.OneOne
    };
    class am {
      constructor(DD, ED) {
        this.api = DD, this.localPlayerId = ED, this.chips = new Map, this.sparkles = null, this.points = new Float32Array(384)
      }
      filled(DD) {
        if (this.api.particlesEnabled())
          for (const [ED, aD, cD, mD, kD, TD] of DD.slice(0, 3)) {
            const DD = `${mD},${kD},${TD}`;
            let vD = this.chips.get(DD);
            void 0 === vD && (vD = this.api.createParticles(Dm(mD, kD, TD), {
              pos: [ED + .5, aD + .5, cD + .5]
            }), this.chips.set(DD, vD));
            for (let ED = 0; ED < 8; ED++) this.setPoint(ED, .9 * (Math.random() - .5), .9 * (Math.random() - .5), .9 * (Math.random() - .5), 1.5 + 1.5 * Math.random());
            vD.emitPoints([ED + .5, aD + .5, cD + .5], this.points, 8)
          }
      }
      layerDone(DD) {
        this.api.playSound(this.localPlayerId, "magicAccent2", .7, 1.1);
        const ED = DD.length / 3;
        if (0 === ED || !this.api.particlesEnabled()) return;
        const aD = Math.min(ED, 48),
          [cD, mD, kD] = [DD[0] + .5, DD[1] + 1, DD[2] + .5];
        let TD = 0;
        for (let vD = 0; vD < aD; vD++) {
          const nD = 3 * Math.floor(vD * ED / aD);
          for (let ED = 0; ED < 2; ED++) this.setPoint(TD++, DD[nD] + Math.random() - cD, DD[nD + 1] + 1 - mD, DD[nD + 2] + Math.random() - kD, .6 + .8 * Math.random())
        }
        this.sparkles ??= this.api.createParticles(Em, {
          pos: [cD, mD, kD]
        }), this.sparkles.emitPoints([cD, mD, kD], this.points, TD)
      }
      dispose() {
        var DD;
        for (const ED of this.chips.values()) ED.stop();
        this.chips.clear(), null === (DD = this.sparkles) || void 0 === DD || DD.stop(), this.sparkles = null
      }
      setPoint(DD, ED, aD, cD, mD) {
        const kD = 4 * DD;
        this.points[kD] = ED, this.points[kD + 1] = aD, this.points[kD + 2] = cD, this.points[kD + 3] = mD
      }
    }
    const cm = "SpecialAction1",
      mm = "KeyY",
      km = "KeyX";

    function Tm(DD) {
      let {
        placement: ED
      } = DD;
      const aD = (0, nD.i)(pa, ED.getView()),
        {
          t: cD
        } = (0, ID.H)(),
        {
          isTouchScreen: mD
        } = (0, vD.n)(["isTouchScreen"]),
        TD = (0, kD.useContext)(MD),
        uD = null !== aD,
        CD = uD && !aD.blocked && !aD.waiting;
      if ((0, bD.c)((DD => uD && !DD.repeat && !(0, WD.isTypingInInput)() && !(0, SD.t)() && !mD), (DD => {
          const aD = function(DD, ED, aD) {
            if (DD === km) return ED.stop;
            if (DD === mm) return aD ? ED.build : sm;
            return sD.C[cm].includes(DD) ? ED.rotate : null
          }(DD.code, ED, CD);
          null !== aD && (DD.stopPropagation(), aD())
        })), !uD) return null;
      let jD = mD ? "plotsGame:placementHintTouch" : "plotsGame:placementHint";
      return aD.blocked ? jD = "plotsGame:placementOffPlot" : aD.toClear > 0 ? jD = "plotsGame:placementClear" : "placeSpot" !== TD.hint && "placeBuild" !== TD.hint || (jD = null), (0, JD.jsx)(FD.e, {
        placement: "bottom",
        children: (0, JD.jsxs)("div", {
          ref: TD.placementCardRef,
          className: "PlotsPlacementCard",
          children: [(0, JD.jsx)("div", {
            className: "PlotsPlacementCardTitle SmallTextBold",
            children: cD(tD(aD.id).displayName.translationKey)
          }), null !== jD && (0, JD.jsx)("div", {
            className: yD()("PlotsPlacementCardHint SmallTextLight", {
              Nudge: aD.refusals > 0
            }),
            children: cD(jD)
          }, aD.refusals), (0, JD.jsxs)("div", {
            className: "PlotsPlacementCardButtons",
            children: [(0, JD.jsxs)(yc.h, {
              onClick: ED.rotate,
              children: [(0, JD.jsx)(nm, {
                noaAction: cm
              }), cD("plotsGame:placementRotate")]
            }), (0, JD.jsxs)(yc.R, {
              onClick: ED.stop,
              children: [(0, JD.jsx)(nm, {
                keyCode: km
              }), cD("general:cancel")]
            }), (0, JD.jsx)("span", {
              ref: TD.buildRef,
              className: yD()("PlotsPlacementBuild", {
                Pulse: "placeBuild" === TD.hint && CD && mD
              }),
              children: (0, JD.jsxs)(yc.m, {
                disabled: !CD,
                onClick: ED.build,
                children: [(0, JD.jsx)(nm, {
                  keyCode: mm
                }), cD("plotsGame:placementBuild")]
              })
            })]
          })]
        })
      })
    }

    function nm(DD) {
      return (0, JD.jsx)(eD.e, {
        className: "PlotsPlacementKey",
        ...DD
      })
    }

    function sm() {}
    var Im = aD(3769),
      um = aD(7400),
      ym = aD(2820),
      Sm = aD(1572);
    const Cm = {
      own: "crown",
      shared: "user-group",
      other: "house"
    };

    function Fm(DD) {
      let {
        hud: ED
      } = DD;
      const aD = (0, nD.i)(yE, ED.getPlot()),
        [cD, mD] = (0, kD.useState)(null),
        TD = (0, um.P)(cD);
      if ("none" === aD[0]) return null;
      const [, vD, sD, ID, uD, SD] = aD;
      return (0, JD.jsx)("div", {
        className: yD()("PlotsPlotBannerContainer", {
          Below: TD
        }),
        children: (0, JD.jsx)(jm, {
          plotX: vD,
          plotZ: sD,
          ownerName: ID,
          ownerId: uD,
          relation: SD,
          plaqueRef: mD
        }, `${vD},${sD}`)
      })
    }

    function jm(DD) {
      var ED, aD;
      let {
        plotX: cD,
        plotZ: mD,
        ownerName: kD,
        ownerId: TD,
        relation: vD,
        plaqueRef: nD
      } = DD;
      const {
        t: sD
      } = (0, ID.H)(), uD = (0, ym.j)("hiddenPlayerNames"), SD = (0, ym.j)("players"), CD = null === TD ? null : null !== (ED = null === (aD = SD.byId[TD]) || void 0 === aD ? void 0 : aD.cosmetics) && void 0 !== ED ? ED : null, FD = sD("plotsGame:plotBannerCoords", {
        x: cD,
        z: mD
      }), VD = "own" === vD || null !== kD;
      return (0, JD.jsxs)("div", {
        ref: nD,
        className: yD()("PlotsPlotBanner", {
          Own: "own" === vD,
          Shared: "shared" === vD
        }),
        role: "status",
        children: [(0, JD.jsxs)("span", {
          className: yD()("PlotsPlotBannerSeal", {
            Face: null !== CD
          }),
          children: [null !== CD && (0, JD.jsx)(Im.e, {
            cosmetics: CD
          }), null === CD && (0, JD.jsx)(jD.e, {
            name: Cm[vD]
          })]
        }), (0, JD.jsxs)("div", {
          className: "PlotsPlotBannerText",
          children: [(0, JD.jsxs)("div", {
            className: "PlotsPlotBannerTitle SmallTextBold",
            children: ["own" === vD && sD("plotsGame:plotBannerYours"), "own" !== vD && null !== kD && sD("plotsGame:plotBannerOwner", {
              name: (0, Sm.f)(kD, uD)
            }), !VD && FD]
          }), VD && (0, JD.jsxs)("div", {
            className: "PlotsPlotBannerCoords SmallTextLight",
            children: [FD, "shared" === vD && (0, JD.jsx)("span", {
              className: "PlotsPlotBannerBadge",
              children: sD("plotsGame:plotBannerShared")
            })]
          })]
        })]
      })
    }
    const Vm = function(DD, ED, aD, cD) {
      let {
        localPlayerId: mD
      } = cD;
      const vD = new FE;
      let nD = null,
        sD = null,
        ID = null,
        uD = null,
        yD = null,
        SD = null;
      const CD = [];
      return {
        onCreate: DD => {
          nD = new am(DD, mD);
          const ED = new uE;
          sD = new pc(DD, mD, nD, ED), ID = new Za(DD, mD), uD = new BD(DD, ID), yD = new uc(DD, mD, sD.nextCell), SD = new Zc(DD), CD.push((0, TD.S)((0, kD.createElement)(nc, {
            hud: vD,
            guide: yD,
            tracker: ED,
            placement: ID
          }, (0, kD.createElement)(Fm, {
            hud: vD
          }), (0, kD.createElement)(XD, {
            journal: uD
          }), (0, kD.createElement)(cc, {
            placement: ID
          }), (0, kD.createElement)(Tm, {
            placement: ID
          })), {
            content: (0, kD.createElement)(Jc, {
              journal: uD,
              hud: vD,
              guide: yD
            })
          }))
        },
        My: () => {
          SD.My(), sD.My(), ID.My(), uD.My()
        },
        onPlayerAttemptAltAction: (DD, ED, aD, cD, mD, kD) => {
          if (null !== kD) return void sD.holdPressOnEntity();
          const TD = void 0 === ED ? null : [ED, aD, cD];
          return sD.attemptAltAction(TD)
        },
        onPlayerClickUp: () => {
          sD.endPress()
        },
        onAfterRender: (DD, ED) => {
          ID.afterRender(ED), sD.afterRender(ED), yD.afterRender(ED)
        },
        onClose: () => {
          for (const DD of CD) DD();
          nD.dispose(), sD.dispose(), ID.dispose(), nD = null, sD = null, ID = null, uD = null, yD = null, SD = null
        },
        onReceivedMessageFromServer: (DD, ED) => {
          if ("plotsPlot" === DD) vD.receivePlot(ED);
          else if ("plotsBlueprint" === DD) {
            const DD = ED;
            sD.Wy(DD), ID.Wy(DD)
          } else "plotsJournal" === DD ? uD.Wy(ED) : "plotsJournalOpen" === DD ? uD.openFromServer(ED) : "plotsPreviewEnd" === DD ? ID.endFromServer() : "plotsGuide" === DD ? vD.receiveGuide(ED) : "plotsGuideDone" === DD && vD.receiveGuideDone()
        }
      }
    }
  },
  66197: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => cD,
      h: () => vD,
      l: () => mD
    });
    const cD = 1 / .6;

    function mD(DD, ED, aD) {
      return {
        at: DD,
        colours: [ED, aD],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const kD = {
      kind: "smokePuff"
    };

    function TD(DD) {
      const [
        [ED, aD, cD],
        [mD, kD, TD]
      ] = DD.colours, [vD, nD] = "number" === typeof DD.alpha ? [DD.alpha, DD.alpha] : DD.alpha, sD = {
        minColor: [ED, aD, cD, vD],
        maxColor: [mD, kD, TD, nD]
      }, ID = [{
        timeFraction: 0,
        ...sD
      }];
      return DD.hold && ID.push({
        timeFraction: DD.hold,
        ...sD
      }), ID.push({
        timeFraction: 1,
        minColor: [ED, aD, cD, 0],
        maxColor: [mD, kD, TD, 0]
      }), ID
    }
    class vD {
      constructor(DD, ED, aD) {
        this.style = DD, this.capacity = ED, this.half = aD, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(DD, ED, aD) {
        var cD;
        let mD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (aD === this.lastFrame) return !1;
        if (this.lastFrame = aD, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const kD = null !== (cD = this.particles) && void 0 !== cD ? cD : this.make(DD, ED, aD);
        return kD && (kD.moveTo(ED, this.half), kD.emit(mD)), !0
      }
      make(DD, ED, aD) {
        if (aD - this.failedFrame < this.retryFrames && aD >= this.failedFrame) return null;
        const mD = DD.createParticles(function(DD, ED) {
          var aD, mD;
          return {
            texture: null !== (aD = DD.texture) && void 0 !== aD ? aD : DD.soft ? kD : "square_particle",
            capacity: ED,
            minLifeTime: DD.life[0] / cD,
            maxLifeTime: DD.life[1] / cD,
            minEmitPower: DD.power[0] * cD,
            maxEmitPower: DD.power[1] * cD,
            minSize: DD.size[0],
            maxSize: DD.size[1],
            emitRate: 0,
            gravity: [0, DD.lift * cD * cD, 0],
            dir1: [-DD.spread, 1, -DD.spread],
            dir2: [DD.spread, 1, DD.spread],
            colorGradients: DD.ramp ? (mD = DD.ramp, mD.map((DD => {
              let {
                at: ED,
                colours: [
                  [aD, cD, mD],
                  [kD, TD, vD]
                ],
                alpha: nD
              } = DD;
              return {
                timeFraction: ED,
                minColor: [aD, cD, mD, nD],
                maxColor: [kD, TD, vD, nD]
              }
            }))) : TD(DD),
            blendMode: DD.blendMode,
            shrinkFrom: DD.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: ED,
          half: this.half
        });
        return mD.isLive() ? (this.retryFrames = 0, this.particles = mD, mD) : (mD.dispose(), this.failedFrame = aD, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var DD;
        null === (DD = this.particles) || void 0 === DD || DD.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  43601: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => TD,
      f: () => vD,
      g: () => nD
    });
    const cD = new Map,
      mD = [];

    function kD() {
      for (const DD of mD) DD()
    }

    function TD(DD) {
      var ED;
      return cD.set(DD, (null !== (ED = cD.get(DD)) && void 0 !== ED ? ED : 0) + 1), kD(), () => {
        const ED = cD.get(DD) - 1;
        0 === ED ? cD.delete(DD) : cD.set(DD, ED), kD()
      }
    }

    function vD() {
      return [...cD.keys()]
    }

    function nD(DD) {
      mD.push(DD)
    }
  },
  39829: (DD, ED, aD) => {
    aD.d(ED, {
      B: () => JD,
      E: () => RD,
      I: () => XD,
      K: () => BD,
      N: () => oD,
      d: () => nD,
      f: () => KD,
      i: () => vD,
      k: () => qD,
      o: () => GD,
      r: () => MD,
      s: () => rD,
      t: () => QD,
      x: () => ND
    });
    var cD = aD(44);
    const mD = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      kD = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      TD = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      vD = kD.filter((DD => "docsButton" !== DD)),
      nD = TD.filter((DD => "aiHelperButton" !== DD)),
      sD = "codeEditorTutorials",
      ID = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      uD = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let yD = null,
      SD = null;
    const CD = new Set,
      FD = new Set;
    let jD = null;
    const VD = new Set,
      eD = new Set;

    function bD() {
      eD.forEach((DD => {
        DD()
      }))
    }

    function WD() {
      if (!yD) {
        const DD = cD.h.getItem(sD);
        yD = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof DD && null !== DD ? DD : {}
        }
      }
      return yD
    }

    function wD(DD) {
      const ED = WD();
      ED[DD] || (yD = {
        ...ED,
        [DD]: !0
      }, cD.h.setItem(sD, yD))
    }

    function MD(DD) {
      return "docsOverview" === DD ? kD : "aiHelperOverview" === DD ? TD : SD ? mD[SD] : []
    }

    function AD(DD) {
      return ("worldCodeButton" !== DD || !WD().worldCodeIntroShown) && !VD.has(DD)
    }

    function PD(DD) {
      var ED;
      return (null === (ED = jD) || void 0 === ED ? void 0 : ED.name) === DD ? jD.stepsDone : CD
    }

    function ND(DD, ED) {
      if (! function(DD) {
          return jD ? jD.name === DD : "welcome" === DD
        }(DD) || !AD(ED) || PD(DD).has(ED)) return !1;
      if (jD) return !0;
      const aD = ID[ED];
      return aD ? !WD()[aD] || FD.has(ED) : !WD()[uD[DD]]
    }

    function GD(DD) {
      var ED;
      return null !== (ED = MD(DD).find((ED => ND(DD, ED)))) && void 0 !== ED ? ED : null
    }

    function tD(DD) {
      var ED;
      wD(uD[DD]), (null === (ED = jD) || void 0 === ED ? void 0 : ED.name) === DD && (jD = null)
    }

    function KD(DD) {
      const ED = (jD ? [jD.name] : ["welcome", "docsOverview"]).find((ED => GD(ED) === DD));
      if (!ED) return;
      PD(ED).add(DD);
      const aD = ID[DD];
      aD && (wD(aD), jD || FD.add(DD)), null === GD(ED) && tD(ED), bD()
    }

    function HD(DD, ED) {
      const aD = MD(DD),
        cD = PD(DD);
      for (let mD = aD.indexOf(ED) - 1; mD >= 0; mD--)
        if (cD.has(aD[mD]) && AD(aD[mD])) return aD[mD];
      return null
    }

    function QD(DD, ED) {
      return null !== HD(DD, ED)
    }

    function rD(DD, ED) {
      const aD = HD(DD, ED);
      aD && (PD(DD).delete(aD), bD())
    }

    function qD(DD) {
      tD(DD), "welcome" === DD && MD("welcome").forEach((DD => {
        const ED = ID[DD];
        ED && wD(ED)
      })), bD()
    }

    function BD(DD) {
      jD = {
        name: DD,
        stepsDone: new Set
      }, bD()
    }

    function JD() {
      (jD || 0 !== CD.size || 0 !== FD.size) && (jD = null, CD.clear(), FD.clear(), bD())
    }

    function RD(DD, ED) {
      const aD = ED ? DD : SD === DD ? null : SD;
      aD !== SD && (SD = aD, bD())
    }

    function XD(DD, ED) {
      VD.has(DD) === ED && (ED ? VD.delete(DD) : VD.add(DD), bD())
    }

    function oD(DD) {
      return eD.add(DD), () => {
        eD.delete(DD)
      }
    }
  },
  66765: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => TD,
      f: () => uD
    });
    var cD = aD(10504),
      mD = aD(10539),
      kD = aD(10551);
    const TD = [0, 0, 0, 1, 1, 1],
      vD = (0, mD.d)([
        [2, 0, 2, 6, 6, 6]
      ]),
      nD = (0, mD.d)([
        [3, 0, 3, 5, 5, 5]
      ]),
      sD = (0, mD.d)([
        [3, 3, 3, 5, 8, 5]
      ]),
      ID = [0, 1, 2, 3].map((DD => (0, mD.d)((0, mD.n)([
        [3, 2, 0, 5, 7, 3]
      ], DD))));

    function uD(DD) {
      const {
        oR: ED,
        model: aD,
        blockModel: mD,
        meta: uD
      } = cD.m[DD];
      return void 0 !== ED ? ED : "CentreCross" === aD ? vD : null !== mD && void 0 !== mD && mD.startsWith("torch") ? uD.halfblockPlacement === kD.d.side ? ID[uD.rot - 1] : uD.halfblockPlacement === kD.d.top ? sD : nD : TD
    }
  },
  66225: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => nD,
      f: () => vD
    });
    var cD = aD(10504),
      mD = aD(10559),
      kD = aD(10564);
    const TD = mD.n.map((DD => {
      let {
        dx: ED,
        dz: aD
      } = DD;
      return [ED, 0, aD]
    }));

    function vD(DD) {
      const ED = cD.m[DD];
      return !!ED && DD !== cD.d && !ED.model && !ED.xy && !1 !== ED.solid && !ED.oR
    }
    class nD {
      constructor(DD) {
        this.model = DD, this.reshapeOffsets = [...TD, [0, -1, 0]]
      }
      handles(DD) {
        const ED = cD.m[DD];
        return (null === ED || void 0 === ED ? void 0 : ED.model) === this.model && void 0 !== ED.attachedTop
      }
      affects(DD) {
        return this.handles(DD) || vD(DD) || (0, kD.o)(cD.m[DD])
      }
      shape(DD, ED, aD, TD, nD) {
        let sD = this.handles(DD(ED, aD + 1, TD)) ? mD.j : 0;
        return mD.n.forEach(((nD, ID) => {
          let {
            dx: uD,
            dz: yD
          } = nD;
          const SD = DD(ED + uD, aD, TD + yD);
          (this.handles(SD) || vD(SD) || function(DD, ED) {
            const aD = cD.m[DD];
            return (0, kD.o)(aD) && (0, kD.g)(aD.meta.rot) === (0 !== mD.n[ED].dx)
          }(SD, ID)) && (sD |= 1 << ID)
        })), (0, cD.q)((0, mD.m)(cD.m[nD].meta.rootName, sD))
      }
    }
  },
  43348: (DD, ED, aD) => {
    function cD(DD, ED) {
      return null === DD || null === ED ? DD === ED : DD[0] === ED[0] && DD[1] === ED[1] && DD[2] === ED[2]
    }

    function mD(DD) {
      return [DD[0] + .5, DD[1] + .5, DD[2] + .5]
    }
    aD.d(ED, {
      c: () => mD,
      d: () => cD
    })
  },
  43416: (DD, ED, aD) => {
    function cD(DD) {
      return DD.includes("Leaf Bed")
    }

    function mD(DD) {
      return / Bed(?: Head)?(?:\||$)/.test(DD) && !cD(DD)
    }

    function kD(DD) {
      return DD.includes(" Strongbed")
    }

    function TD(DD) {
      return cD(DD) || mD(DD) || kD(DD)
    }
    aD.d(ED, {
      c: () => TD,
      g: () => cD,
      k: () => kD,
      o: () => mD
    })
  },
  43408: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => vD
    });
    var cD = aD(43416),
      mD = aD(10504);
    let kD = null;

    function TD() {
      if (null !== kD) return kD;
      const DD = [],
        ED = [],
        aD = [],
        TD = [];
      for (const kD of Object.keys(mD.r))(0, cD.g)(kD) ? DD.push(kD) : (0, cD.o)(kD) && ED.push(kD), (0, cD.k)(kD) && aD.push(kD), (kD.includes(" Bed Head") || kD.includes(" Strongbed Head")) && TD.push(kD);
      return kD = {
        leafBeds: DD,
        woolBeds: ED,
        strongBeds: aD,
        beds: [...DD, ...ED, ...aD],
        bedHeads: TD
      }, kD
    }
    const vD = {
      get leafBeds() {
        return TD().leafBeds
      },
      get woolBeds() {
        return TD().woolBeds
      },
      get strongBeds() {
        return TD().strongBeds
      },
      get beds() {
        return TD().beds
      },
      get bedHeads() {
        return TD().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  66204: (DD, ED, aD) => {
    aD.d(ED, {
      C: () => WD,
      e: () => SD,
      h: () => uD,
      k: () => yD,
      n: () => CD,
      q: () => jD,
      r: () => FD,
      s: () => VD,
      t: () => eD,
      u: () => ID,
      y: () => bD
    });
    var cD = aD(10504),
      mD = aD(10608),
      kD = aD(10610),
      TD = aD(10612);
    let vD;

    function nD(DD, ED, aD) {
      return 64 * (DD - 1 + Number(DD === kD.o && void 0 !== aD && (0, kD.Z)(ED, aD))) + ED
    }

    function sD() {
      if (vD) return vD;
      let DD = 0;
      for (const mD of Object.keys(cD.m)) DD = Math.max(DD, cD.m[mD].id);
      const ED = {
          rootOf: new Uint16Array(DD + 1),
          maskOf: new Int8Array(DD + 1).fill(-1),
          variants: new Map,
          joinableOf: new Uint8Array(DD + 1),
          fixedOf: new Uint8Array(DD + 1),
          paneAxisOf: new Uint8Array(DD + 1),
          paneRootOf: new Uint16Array(DD + 1),
          paneArmsOf: new Uint8Array(DD + 1),
          paneSheetOf: new Uint8Array(DD + 1),
          paneVariants: new Map,
          lookOf: new Uint16Array(DD + 1)
        },
        aD = (DD, aD, mD, TD, vD, sD, ID) => {
          const uD = (0, cD.q)(vD);
          ED.paneAxisOf[uD] = mD, ED.paneRootOf[uD] = DD, mD === kD.o && (ED.paneArmsOf[uD] = TD & kD.d), ED.paneSheetOf[uD] = null !== ID && void 0 !== ID ? ID : 0, ED.lookOf[uD] = aD, sD && (ED.rootOf[uD] = DD, ED.maskOf[uD] = TD, ED.joinableOf[uD] = mD === kD.o ? 0 : (0, kD.L)(mD));
          let yD = ED.paneVariants.get(DD);
          yD || (yD = [], ED.paneVariants.set(DD, yD)), yD[nD(mD, TD, ID)] = uD
        },
        sD = (DD, ED, cD, mD, TD) => {
          const vD = (0, kD.O)(cD);
          for (const nD of (0, kD.ab)(cD) ? [vD, (0, kD.fb)(vD)] : [(0, kD.J)(cD)]) aD(DD, ED, kD.o, cD, (0, kD.V)(mD, kD.o, cD, nD), TD, nD)
        };
      for (const TD of Object.keys(cD.m)) {
        const DD = cD.m[TD];
        if (Number.isNaN(Number(TD)) && "" === DD.meta.metaStr)
          if ((0, mD.q)(TD, cD.m)) {
            const vD = [];
            for (let aD = 0; aD <= mD.b; aD++) {
              const kD = (0, cD.q)((0, mD.o)(TD, aD));
              vD.push(kD), ED.rootOf[kD] = DD.id, ED.maskOf[kD] = aD, ED.joinableOf[kD] = mD.b, kD !== DD.id && 0 !== aD && (ED.lookOf[kD] = DD.id)
            }
            ED.variants.set(DD.id, vD);
            const nD = (0, cD.q)((0, kD.S)(TD), !0);
            if (null !== nD) {
              for (const ED of [kD.g, kD.e])
                for (const cD of (0, kD.Q)(ED)) aD(nD, DD.id, ED, cD, (0, kD.V)((0, kD.S)(TD), ED, cD), !0, ED);
              for (const ED of kD.k)
                for (const aD of kD.u) sD(nD, DD.id, ED | aD, (0, kD.S)(TD), !0)
            }
          } else if ((0, kD.bb)(TD)) {
          const ED = (0, kD.S)(TD),
            mD = (0, cD.q)(ED, !0);
          if (null !== mD) {
            for (const cD of [kD.g, kD.e]) aD(mD, DD.id, cD, 0, (0, kD.hb)(ED, cD), !1, cD);
            for (const aD of kD.k) sD(mD, DD.id, aD, ED, !1)
          }
        }
      }
      for (const kD of Object.keys(cD.m)) {
        var ID;
        const DD = cD.m[kD];
        if (!Number.isNaN(Number(kD)) || !0 !== DD.connectedTexture || !((0, TD.t)(kD) in cD.m)) continue;
        const aD = (0, TD.o)(null !== (ID = DD.texturePerSide) && void 0 !== ID ? ID : []),
          vD = [];
        for (let nD = 0; nD < 16; nD++) {
          const sD = (0, TD.s)(aD, nD),
            ID = (0, cD.q)((0, TD.u)(kD, sD, aD));
          vD[sD] = ID, ED.rootOf[ID] = DD.id, ED.maskOf[ID] = sD, ED.joinableOf[ID] = mD.b & ~aD, ED.fixedOf[ID] = aD
        }
        ED.variants.set(DD.id, vD)
      }
      return vD = ED, ED
    }

    function ID(DD) {
      return sD().rootOf[DD] || void 0
    }

    function uD(DD) {
      var ED;
      return null !== (ED = sD().maskOf[DD]) && void 0 !== ED ? ED : -1
    }

    function yD(DD) {
      var ED;
      return null !== (ED = sD().joinableOf[DD]) && void 0 !== ED ? ED : 0
    }

    function SD(DD) {
      var ED;
      return null !== (ED = sD().fixedOf[DD]) && void 0 !== ED ? ED : 0
    }

    function CD(DD) {
      var ED;
      return null !== (ED = sD().paneAxisOf[DD]) && void 0 !== ED ? ED : 0
    }

    function FD(DD) {
      return sD().paneRootOf[DD] || void 0
    }

    function jD(DD) {
      var ED;
      return null !== (ED = sD().paneArmsOf[DD]) && void 0 !== ED ? ED : 0
    }

    function VD(DD) {
      return sD().paneSheetOf[DD] || void 0
    }

    function eD(DD, ED, aD, cD) {
      var mD;
      if (ED === kD.o && (0, kD.ab)(aD) && void 0 === cD) throw new Error(`The L of ${DD} with joins ${aD} needs its sheet`);
      const TD = 0 === (aD & ~(ED === kD.o ? 63 : (0, kD.L)(ED))) ? null === (mD = sD().paneVariants.get(DD)) || void 0 === mD ? void 0 : mD[nD(ED, aD, cD)] : void 0;
      if (void 0 === TD) throw new Error(`No glass pane variant of ${DD} across ${ED} with joins ${aD}`);
      return TD
    }

    function bD(DD, ED) {
      const aD = ID(DD),
        cD = CD(DD);
      if (void 0 === aD) throw new Error(`${DD} is no connected glass`);
      return 0 === cD ? function(DD, ED) {
        var aD;
        const cD = null === (aD = sD().variants.get(DD)) || void 0 === aD ? void 0 : aD[ED];
        if (void 0 === cD) throw new Error(`No connected glass variant of ${DD} with joins ${ED}`);
        return cD
      }(aD, ED) : eD(aD, cD, ED, VD(DD))
    }

    function WD(DD, ED) {
      const aD = ID(DD),
        cD = CD(DD);
      return void 0 !== aD && cD !== kD.o && ID(ED) === aD && CD(ED) === cD
    }
  },
  66695: DD => {
    DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);