export const id = 28;
export const ids = [28];
export const modules = {
  39776: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => HC,
      f: () => VC,
      h: () => aC,
      l: () => NC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(81),
      gC = zC(98),
      yC = zC(1895),
      kC = zC(1992),
      GC = zC(1889),
      vC = zC(1654),
      pC = zC(1598),
      nC = zC(39784),
      MC = zC(1449);

    function NC(CC) {
      const [FC, zC] = (0, cC.useState)((() => (0, nC.o)(CC)));
      return (0, cC.useEffect)((() => (zC((0, nC.o)(CC)), (0, nC.P)((() => {
        zC((0, nC.o)(CC))
      })))), [CC]), FC
    }

    function iC(CC, FC) {
      "function" === typeof CC ? CC(FC) : CC && (CC.current = FC)
    }

    function tC(CC) {
      let {
        tutorial: FC,
        step: zC,
        enabled: IC = !0
      } = CC;
      const wC = NC(FC);
      return IC && wC === zC
    }

    function JC(CC, FC) {
      const zC = (0, nC.q)(CC),
        IC = zC.indexOf(FC);
      return !zC.slice(IC + 1).some((FC => (0, nC.B)(CC, FC)))
    }

    function fC(CC, FC, zC, IC) {
      let {
        tutorial: wC,
        step: cC,
        waitForClick: gC = !1,
        onPrevious: yC
      } = CC;
      const kC = FC && (0, nC.x)(wC, cC),
        GC = FC && !JC(wC, cC),
        pC = gC ? IC : zC;
      let MC = null;
      kC ? MC = () => {
        null === yC || void 0 === yC || yC(), (0, nC.t)(wC, cC)
      } : GC && (MC = () => {
        (0, nC.k)(wC)
      }), (0, vC.j)("popup", null !== pC && void 0 !== pC ? pC : zC, MC, FC && null !== pC, null, kC ? void 0 : "controller:menusSkipTutorial")
    }

    function UC(CC) {
      let {
        tutorial: FC,
        step: zC,
        text: IC,
        waitForClick: wC = !1,
        onPrevious: cC
      } = CC;
      const {
        t: gC
      } = (0, pC.D)(), yC = JC(FC, zC);
      return (0, MC.jsxs)(MC.Fragment, {
        children: [(0, MC.jsx)("div", {
          className: "TutorialStepText",
          children: IC
        }), (0, MC.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, nC.x)(FC, zC) && (0, MC.jsx)(kC.k, {
            className: "TutorialStepButton",
            onClick: () => {
              null === cC || void 0 === cC || cC(), (0, nC.t)(FC, zC)
            },
            children: gC("tutorial:back")
          }), !wC && (0, MC.jsx)(kC.h, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, nC.d)(zC)
            },
            padDefaultFocus: !0,
            children: gC(yC ? "tutorial:done" : "tutorial:next")
          }), !yC && (0, MC.jsx)(kC.k, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, nC.k)(FC)
            },
            children: gC("tutorial:skip")
          })]
        })]
      })
    }
    const SC = 6;

    function PC(CC, FC) {
      const [zC, IC] = (0, cC.useState)(null);
      return (0, cC.useEffect)((() => {
        if (!FC || !CC) return void IC(null);
        let zC = 0,
          wC = null;
        const cC = () => {
          const FC = CC.getBoundingClientRect();
          wC && FC.left === wC.left && FC.top === wC.top && FC.width === wC.width && FC.height === wC.height || (wC = FC, IC(FC)), zC = requestAnimationFrame(cC)
        };
        return cC(), () => {
          cancelAnimationFrame(zC)
        }
      }), [CC, FC]), zC
    }

    function WC(CC) {
      let {
        rect: FC,
        margin: zC
      } = CC;
      const IC = Math.max(0, FC.top - zC),
        wC = FC.bottom + zC,
        cC = Math.max(0, FC.left - zC),
        gC = FC.right + zC;
      return (0, MC.jsxs)(MC.Fragment, {
        children: [(0, MC.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: IC
          }
        }), (0, MC.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: wC,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, MC.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: IC,
            left: 0,
            width: cC,
            height: wC - IC
          }
        }), (0, MC.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: IC,
            left: gC,
            right: 0,
            height: wC - IC
          }
        })]
      })
    }

    function VC(CC) {
      let {
        target: FC,
        placement: zC,
        boxRef: IC,
        className: kC,
        spotlight: vC = !0,
        spotlightMargin: pC = SC,
        children: nC
      } = CC;
      const {
        getArrowProps: NC,
        getTooltipProps: iC,
        setTooltipRef: tC,
        setTriggerRef: JC,
        update: fC
      } = (0, yC.b)({
        placement: zC,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, pC]
      });
      (0, cC.useLayoutEffect)((() => {
        JC(FC)
      }), [FC, JC]);
      const UC = PC(FC, vC);
      (0, cC.useEffect)((() => {
        null === fC || void 0 === fC || fC()
      }), [UC, fC]), (0, cC.useEffect)((() => {
        if (vC || !FC || !fC) return;
        const CC = new ResizeObserver((() => {
          fC()
        }));
        return CC.observe(FC), FC.parentElement && CC.observe(FC.parentElement), () => {
          CC.disconnect()
        }
      }), [FC, vC, fC]), (0, cC.useEffect)((() => {
        vC && (null === FC || void 0 === FC || FC.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [FC, vC]);
      const VC = (0, cC.useCallback)((CC => {
        tC(CC), IC && (IC.current = CC)
      }), [tC, IC]);
      return (0, gC.createPortal)((0, MC.jsxs)(MC.Fragment, {
        children: [UC && (0, MC.jsx)(WC, {
          rect: UC,
          margin: pC
        }), (0, MC.jsxs)("div", {
          ref: VC,
          ...iC({
            className: wC()("tooltip-container SmallTextLight TutorialStep", kC)
          }),
          children: [nC, (0, MC.jsx)("div", {
            ...NC({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, GC.j)())
    }
    const aC = (0, cC.forwardRef)((function(CC, FC) {
      let {
        placement: zC = "right",
        children: IC,
        ...wC
      } = CC;
      const gC = tC(wC),
        yC = (0, cC.useRef)(null),
        kC = (0, cC.useRef)(null);
      fC(wC, gC, yC, kC);
      const [GC, vC] = (0, cC.useState)(null), pC = IC.ref, nC = (0, cC.useCallback)((CC => {
        kC.current = CC, vC(CC), iC(FC, CC), iC(pC, CC)
      }), [FC, pC]);
      return (0, MC.jsxs)(MC.Fragment, {
        children: [(0, cC.cloneElement)(IC, {
          ref: nC
        }), gC && (0, MC.jsx)(VC, {
          target: GC,
          placement: zC,
          boxRef: yC,
          children: (0, MC.jsx)(UC, {
            ...wC
          })
        })]
      })
    }));

    function HC(CC) {
      const FC = tC(CC),
        zC = (0, cC.useRef)(null);
      return fC(CC, FC, zC, null), FC ? (0, gC.createPortal)((0, MC.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, MC.jsx)("div", {
          ref: zC,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, MC.jsx)(UC, {
            ...CC
          })
        })
      }), (0, GC.j)()) : null
    }
  },
  65934: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => GC,
      f: () => IC,
      j: () => yC,
      n: () => wC,
      r: () => gC
    });
    const IC = 1.001,
      wC = .501,
      cC = .025,
      gC = .75;
    const yC = .08,
      kC = 4;

    function GC() {
      const CC = wC,
        FC = cC,
        zC = CC - FC / 2,
        IC = (2 * CC - 2 * FC) / (2 * kC - 1),
        gC = [];
      for (const wC of [-zC, zC])
        for (const cC of [-zC, zC])
          for (let zC = 0; zC < kC; zC++) {
            const yC = -CC + FC + IC * (2 * zC + .5);
            gC.push([IC, FC, FC, yC, wC, cC]), gC.push([FC, IC, FC, wC, yC, cC]), gC.push([FC, FC, IC, wC, cC, yC])
          }
      for (const wC of [-zC, zC])
        for (const CC of [-zC, zC])
          for (const IC of [-zC, zC]) gC.push([FC, FC, FC, wC, CC, IC]);
      return gC
    }
  },
  66495: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => yC,
      g: () => kC,
      h: () => gC,
      j: () => GC,
      l: () => vC
    });
    var IC = zC(66504),
      wC = zC(65940);
    const cC = .35,
      gC = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      yC = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      kC = [.95, .2, .15];
    class GC {
      constructor() {
        this.groups = []
      }
      add(CC, FC, zC, wC, cC) {
        let gC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : IC.b;
        for (const IC of this.groups)
          if (nC(IC, wC, cC)) return IC.cells.push(CC, FC, zC), void IC.boxes.push(gC);
        this.groups.push({
          rgb: wC,
          look: cC,
          cells: [CC, FC, zC],
          boxes: [gC]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class vC {
      constructor(CC) {
        this.api = CC, this.shown = []
      }
      show(CC) {
        const FC = [];
        for (const zC of CC) {
          const CC = this.shown.findIndex((CC => {
            let {
              group: FC
            } = CC;
            return nC(FC, zC.rgb, zC.look) && MC(FC, zC)
          })); - 1 === CC ? FC.push(this.build(zC)) : (FC.push(this.shown[CC]), this.shown.splice(CC, 1))
        }
        this.dispose(), this.shown = FC
      }
      dispose() {
        for (const {
            meshes: CC
          }
          of this.shown)
          for (const FC of CC) this.api.disposeGameMesh(FC);
        this.shown = []
      }
      build(CC) {
        const {
          rgb: FC,
          look: zC,
          boxes: IC
        } = CC, gC = [FC[0] + (1 - FC[0]) * cC, FC[1] + (1 - FC[1]) * cC, FC[2] + (1 - FC[2]) * cC], yC = [this.buildMesh(CC.cells, FC, zC.alpha, ((CC, FC, wC, cC) => {
          pC(CC, FC, wC, IC[cC], zC.size, !1)
        })), this.buildMesh(CC.cells, gC, zC.alpha, ((CC, FC, wC, cC) => {
          pC(CC, FC, wC, IC[cC], zC.size, !0)
        }))];
        return zC.crossed && yC.push(this.buildMesh(CC.cells, FC, .9, ((CC, FC, IC) => {
          (0, wC.l)(CC, FC, IC, zC.size + .01, .12)
        }))), {
          group: CC,
          meshes: yC
        }
      }
      buildMesh(CC, FC, zC, IC) {
        const wC = [CC[0], CC[1], CC[2]],
          cC = [],
          gC = [];
        for (let yC = 0; yC < CC.length; yC += 3) IC(cC, gC, [CC[yC] - wC[0] + .5, CC[yC + 1] - wC[1] + .5, CC[yC + 2] - wC[2] + .5], yC / 3);
        return this.api.createGameMesh({
          positions: cC,
          indices: gC
        }, {
          rgb: [FC[0], FC[1], FC[2]],
          alpha: zC
        }, wC)
      }
    }

    function pC(CC, FC, zC, IC, cC, gC) {
      for (let yC = 0; yC < IC.length; yC += 6) {
        const kC = [0, 0, 0],
          GC = [0, 0, 0];
        for (let CC = 0; CC < 3; CC++) kC[CC] = zC[CC] + ((IC[yC + CC] + IC[yC + CC + 3]) / 2 - .5) * cC, GC[CC] = (IC[yC + CC + 3] - IC[yC + CC]) * cC;
        (0, wC.f)(CC, FC, kC, GC, gC)
      }
    }

    function nC(CC, FC, zC) {
      return CC.rgb[0] === FC[0] && CC.rgb[1] === FC[1] && CC.rgb[2] === FC[2] && CC.look === zC
    }

    function MC(CC, FC) {
      if (CC.cells.length !== FC.cells.length) return !1;
      for (let zC = 0; zC < CC.cells.length; zC++)
        if (CC.cells[zC] !== FC.cells[zC]) return !1;
      return CC.boxes.every(((CC, zC) => CC === FC.boxes[zC]))
    }
  },
  66512: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      default: () => rw
    });
    const IC = [0, 90, 180, 270],
      wC = "plotsBlueprintRequest";
    var cC = zC(81),
      gC = zC(5129),
      yC = zC(29),
      kC = zC(1981),
      GC = zC(2722),
      vC = zC(1598),
      pC = zC(1420),
      nC = zC.n(pC),
      MC = zC(2229),
      NC = zC(43600),
      iC = zC(43102),
      tC = zC(1918),
      JC = zC(2925),
      fC = zC(2719),
      UC = zC(6924),
      SC = zC(2470);

    function PC() {}
    const WC = (0, cC.createContext)({
      hint: null,
      journalRef: PC,
      placementCardRef: PC,
      buildRef: PC
    });
    var VC = zC(37);
    const aC = [
        ["farm_hut", "farm_house", "farm_barn"],
        ["rusticHome_tent", "rusticHome_cabin", "rusticHome_house"],
        ["market_stand", "market_stall", "market_shop"],
        ["castle_wall", "castle_gate", "castle_tower"]
      ],
      HC = {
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
      RC = ["small", "medium", "large"].flatMap((CC => aC.flat().filter((FC => HC[FC].tier === CC))));

    function OC(CC) {
      return HC[CC]
    }
    const bC = new Map(aC.flatMap((CC => CC.slice(1).map(((FC, zC) => [FC, CC[zC]])))));

    function xC(CC) {
      var FC;
      return null !== (FC = bC.get(CC)) && void 0 !== FC ? FC : null
    }

    function ZC(CC) {
      const FC = new Set(CC);
      return new Set(RC.filter((CC => {
        const zC = xC(CC);
        return null === zC || FC.has(zC)
      })))
    }
    const EC = {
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

    function QC(CC, FC) {
      const zC = new Set(CC),
        IC = ZC(zC);
      return RC.map((CC => {
        const wC = CC === FC;
        if (zC.has(CC)) return {
          id: CC,
          active: wC,
          note: null,
          state: "completed",
          unlockedBy: null
        };
        const cC = EC[CC],
          gC = void 0 === cC || cC.firstBuild && zC.size > 0 ? null : cC.key;
        return IC.has(CC) ? {
          id: CC,
          active: wC,
          note: gC,
          state: "open",
          unlockedBy: null
        } : {
          id: CC,
          active: wC,
          note: gC,
          state: "locked",
          unlockedBy: xC(CC)
        }
      }))
    }

    function DC(CC) {
      const FC = CC.findIndex((CC => CC.active));
      return -1 !== FC ? FC : Math.max(0, CC.findIndex((CC => "open" === CC.state)))
    }
    const uC = "plotsJournalChanged";
    class qC {
      constructor(CC, FC) {
        this.api = CC, this.placement = FC, this.pages = null, this.openRequested = null, this.openedOffered = !1, this.reported = new Set, this.onOpened = () => {
          this.placement.stop(), this.report(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
        }, this.build = CC => {
          this.placement.start(CC), (0, gC.l)()
        }, this.putAway = () => {
          this.api.sendMessageToServer(wC, {
            plotsBlueprintAction: "plotsCancel"
          })
        }
      }
      getPages() {
        return this.pages
      }
      Mn(CC) {
        let [, FC, zC] = CC;
        this.pages = QC(FC, zC), VC.k.sp(uC, this.pages, !0)
      }
      openFromServer(CC) {
        let [, FC] = CC;
        this.openRequested = FC, this.tn()
      }
      tn() {
        const CC = this.openRequested;
        null === CC || yC.b.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, MC.q)() || (0, SC.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = CC, (0, gC.F)()))
      }
      report(CC) {
        this.reported.has(CC) || (this.reported.add(CC), this.api.sendMessageToServer(wC, {
          plotsBlueprintAction: "plotsReport",
          plotsReportStep: CC
        }))
      }
    }
    var dC = zC(1449);
    const hC = "KeyJ";

    function TC(CC) {
      let {
        journal: FC
      } = CC;
      const zC = (0, kC.g)(uC, FC.getPages()),
        {
          isTouchScreen: IC
        } = (0, yC.q)(["isTouchScreen"]),
        {
          t: wC
        } = (0, vC.D)(),
        GC = (0, cC.useContext)(WC),
        pC = null !== zC;
      return (0, cC.useEffect)((() => pC ? (0, NC.d)(hC) : void 0), [pC]), (0, UC.c)((CC => pC && CC.code === hC && !CC.repeat && !(0, SC.isTypingInInput)()), (CC => {
        (0, MC.Q)(CC, !0, gC.F)
      })), null === zC ? null : (0, dC.jsx)(iC.e, {
        placement: "topRight",
        children: (0, dC.jsx)("div", {
          className: "PlotsJournalButtonContainer",
          children: (0, dC.jsxs)("button", {
            ref: GC.journalRef,
            type: "button",
            className: nC()("PlotsJournalButton SmallTextBold", {
              Touch: IC
            }),
            onClick: gC.F,
            children: [(0, dC.jsx)("span", {
              className: "PlotsJournalButtonIcon",
              children: (0, dC.jsx)(JC.b, {
                itemName: "Book",
                amount: 0
              })
            }), wC("plotsGame:journalButton"), !IC && (0, dC.jsx)(fC.b, {
              className: "PlotsJournalButtonKey",
              keyCode: hC
            }), "openJournal" === GC.hint && (0, dC.jsx)(tC.d, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon HandLeftAnim PlotsJournalButtonHand"
            })]
          })
        })
      })
    }
    var BC = zC(10683);
    const XC = [0, 90, 180, 270],
      mC = /^(meta\|rot\d)\|([lrud]+)$/,
      LC = "nesw",
      lC = /^meta\|([nesw]*)\|?(Stacked)?$/,
      eC = ["nx", "px", "ny", "py", "nz", "pz"],
      sC = [
        [-1, 0, 0],
        [1, 0, 0],
        [0, -1, 0],
        [0, 1, 0],
        [0, 0, -1],
        [0, 0, 1]
      ],
      jC = /^meta\|conn\|([a-z_]+)$/;

    function KC(CC, FC, zC) {
      const IC = new Set(CC.split("_").map((CC => {
        const [IC, wC, cC] = sC[eC.indexOf(CC)];
        let [gC, yC] = [IC, cC];
        zC && ([gC, yC] = [yC, gC]);
        for (let zC = 0; zC < FC; zC++)[gC, yC] = [-yC, gC];
        return sC.findIndex((CC => CC[0] === gC && CC[1] === wC && CC[2] === yC))
      })));
      return eC.filter(((CC, FC) => IC.has(FC))).join("_")
    }
    const YC = /^(meta\|rot\d(?:\|Up|\|Down)?)\|conn\|([a-z_]+)$/,
      rC = /(?:^| )Glass Pane$/,
      AC = /^Patterned .+ Glass Pane$/,
      oC = /^meta\|([xz])(?:\|([a-z_]+))?$/,
      CF = /^meta\|arms\|([a-z_]+)(?:\|([xz]))?$/,
      FF = {
        x: "ny_py_nz_pz",
        z: "nx_px_ny_py"
      };

    function zF(CC) {
      const FC = CC.split("_").filter((CC => !CC.endsWith("y")));
      return 2 !== FC.length ? void 0 : FC[0][0] === FC[1][0] ? "z" : "x"
    }

    function IF(CC, FC, zC, IC) {
      var wC, cC;
      const gC = CC => (Number(IC) + zC) % 2 === 0 ? CC : "x" === CC ? "z" : "x",
        [, yC, kC] = null !== (wC = CF.exec(FC)) && void 0 !== wC ? wC : [];
      if (void 0 !== yC) {
        const FC = KC(yC, zC, IC),
          wC = null !== kC && void 0 !== kC ? kC : zF(yC),
          cC = wC && gC(wC);
        return `${CC}|meta|arms|${FC}${cC===zF(FC)?"":`|${cC}`}`
      }
      const [, GC = "z", vC] = null !== (cC = oC.exec(FC)) && void 0 !== cC ? cC : [], pC = gC(GC);
      if (AC.test(CC)) return "z" === pC ? CC : `${CC}|meta|x`;
      const nC = null !== vC && void 0 !== vC ? vC : FF[GC],
        MC = "none" === nC ? "" : KC(nC, zC, IC);
      return "z" === pC && MC === FF.z ? CC : `${CC}|meta|${pC}|${""===MC?"none":MC}`
    }
    const wF = function(CC) {
      const FC = new WeakMap;
      return (zC, IC) => {
        let wC = FC.get(zC);
        return void 0 === wC && (wC = CC(zC, IC), FC.set(zC, wC)), wC
      }
    }((CC => new cF(CC)));
    class cF {
      constructor(CC) {
        this.blockMetadata = CC, this.blockIdMappings = new Map, this.maxBlockId = void 0;
        const FC = new Set(Object.keys(CC).map((FC => CC[FC].id)));
        FC.add(0), this.maxBlockId = Math.max(...FC)
      }
      static
      for (CC) {
        return wF(CC)
      }
      getBlockIdMapping(CC, FC) {
        const zC = this.getBlockIdMappingKey(CC, FC);
        let IC = this.blockIdMappings.get(zC);
        return void 0 === IC && XC.includes(CC) && (IC = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, CC, FC), this.blockIdMappings.set(zC, IC)), IC
      }
      turnBlockId(CC, FC, zC) {
        return this.mapBlockId(this.blockMetadata[CC], FC, this.getRotationMapping(FC, zC), zC)
      }
      getBlockIdMappingKey(CC, FC) {
        return `r${CC}|m${Number(FC)}`
      }
      createBlockIdMapping(CC, FC, zC, IC) {
        const wC = new Uint16Array(FC + 1),
          cC = this.getRotationMapping(zC, IC);
        for (const gC in CC) {
          const FC = CC[gC];
          wC[FC.id] = this.mapBlockId(FC, zC, cC, IC)
        }
        return wC
      }
      getRotationMapping(CC, FC) {
        const zC = Math.round(CC / 90),
          IC = new Uint8Array(4);
        for (let wC = 0; wC < 4; wC++) IC[wC] = (4 + wC - zC) % 4;
        if (FC) {
          let CC = IC[0];
          IC[0] = IC[1], IC[1] = CC, CC = IC[2], IC[2] = IC[3], IC[3] = CC
        }
        return IC
      }
      mapBlockId(CC, FC, zC, IC) {
        var wC, cC, gC, yC;
        const {
          blockMetadata: kC
        } = this, GC = Math.round(FC / 90), {
          id: vC,
          meta: pC
        } = CC, {
          rot: nC,
          rootName: MC,
          metaStr: NC
        } = pC;
        let iC;
        const [, tC, JC] = null !== (wC = lC.exec(NC)) && void 0 !== wC ? wC : [], fC = !0 === (null === (cC = kC[MC]) || void 0 === cC ? void 0 : cC.connectedTexture) ? null === (gC = jC.exec(NC)) || void 0 === gC ? void 0 : gC[1] : void 0, UC = !0 === (null === (yC = kC[MC]) || void 0 === yC ? void 0 : yC.connectedTexture) ? YC.exec(NC) : null;
        if (null !== UC) {
          var SC, PC, WC;
          const [, CC, wC] = UC, cC = `${MC}|${CC}`, gC = kC[MC], yC = null !== (SC = kC[cC]) && void 0 !== SC ? SC : gC.rootMetaDesc === cC ? gC : void 0, pC = void 0 === yC ? void 0 : kC[this.mapBlockId(yC, FC, zC, IC)], nC = null === pC || void 0 === pC ? void 0 : pC.name;
          iC = null !== (PC = null === (WC = kC[`${void 0===nC||nC.includes("|meta|")?nC:`${nC}|meta|rot1`}|conn|${KC(wC,GC,IC)}`]) || void 0 === WC ? void 0 : WC.id) && void 0 !== PC ? PC : vC
        } else if (rC.test(MC)) {
          var VC, aC;
          iC = null !== (VC = null === (aC = kC[IF(MC, NC, GC, IC)]) || void 0 === aC ? void 0 : aC.id) && void 0 !== VC ? VC : vC
        } else if (void 0 !== fC) {
          var HC, RC;
          iC = null !== (HC = null === (RC = kC[`${MC}|meta|conn|${KC(fC,GC,IC)}`]) || void 0 === RC ? void 0 : RC.id) && void 0 !== HC ? HC : vC
        } else if (void 0 !== tC) {
          var OC, bC;
          iC = null !== (OC = null === (bC = kC[`${MC}|meta|${[LC.split("").filter(((CC,FC)=>tC.split("").some((CC=>{const zC=LC.indexOf(CC);return((IC?3-zC:zC)+GC)%4===FC})))).join(""),JC].filter(Boolean).join("|")}`]) || void 0 === bC ? void 0 : bC.id) && void 0 !== OC ? OC : vC
        } else if (null === nC) iC = vC;
        else {
          var xC, ZC, EC;
          const CC = zC[nC - 1] + 1;
          let FC = NC.replace(`rot${nC}`, `rot${CC}`);
          IC && pC.stairsCorner && (FC = FC.replace(/(Left|Right)$/, (CC => "Left" === CC ? "Right" : "Left"))), IC && "Chest" === MC && (FC = FC.replace(/\|(left|right)$/, ((CC, FC) => "left" === FC ? "|right" : "|left"))), IC && "door" === (null === (xC = kC[MC]) || void 0 === xC ? void 0 : xC.model) && (FC = FC.endsWith("|right") ? FC.slice(0, -6) : `${FC}|right`);
          const wC = mC.exec(FC);
          if (IC && null !== wC) {
            const CC = "lrud".split("").filter((CC => wC[2].includes("l" === CC ? "r" : "r" === CC ? "l" : CC)));
            FC = `${wC[1]}|${CC.join("")}`
          }
          const cC = `${MC}|${FC}`;
          if (iC = null !== (ZC = null === (EC = kC[cC]) || void 0 === EC ? void 0 : EC.id) && void 0 !== ZC ? ZC : null, null === iC) {
            const CC = kC[MC];
            iC = CC.rootMetaDesc === cC ? CC.id : vC
          }
        }
        return iC
      }
    }

    function gF(CC, FC, zC) {
      let IC = null,
        wC = null,
        cC = !1;
      switch (CC) {
        case 0:
          break;
        case 90:
          IC = FC - 1, cC = !0;
          break;
        case 180:
          IC = FC - 1, wC = zC - 1;
          break;
        case 270:
          wC = zC - 1, cC = !0;
          break;
        default:
          throw new Error(`Invalid rotation: ${CC}`)
      }
      return {
        xRotationMappedOrigin: IC,
        zRotationMappedOrigin: wC,
        shouldSwapXZ: cC
      }
    }

    function yF(CC, FC, zC) {
      let {
        xRotationMappedOrigin: IC,
        shouldSwapXZ: wC
      } = zC;
      const cC = wC ? FC : CC;
      return null === IC ? cC : IC - cC
    }

    function kF(CC, FC, zC) {
      let {
        zRotationMappedOrigin: IC,
        shouldSwapXZ: wC
      } = zC;
      const cC = wC ? CC : FC;
      return null === IC ? cC : IC - cC
    }
    const GF = {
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
      vF = new Map;

    function pF(CC, FC) {
      const zC = `${CC}|${FC}`;
      let IC = vF.get(zC);
      if (void 0 === IC) {
        const {
          size: wC,
          palette: cC,
          layers: gC
        } = GF[CC], yC = 90 === FC || 270 === FC, [kC, GC] = yC ? [wC[2], wC[0]] : [wC[0], wC[2]], vC = gF(FC, kC, GC), pC = cF.for(BC.h), nC = cC.map((CC => (0, BC.g)(pC.turnBlockId((0, BC.j)(CC), FC, !1)))), MC = [];
        gC.forEach(((CC, FC) => {
          CC.split(" ").forEach(((CC, zC) => {
            for (let IC = 0; IC < CC.length; IC++)
              if ("." !== CC[IC]) {
                const wC = [yF(IC, zC, vC), FC, kF(IC, zC, vC)];
                MC.push({
                  offset: wC,
                  block: nC[CC.charCodeAt(IC) - "a".charCodeAt(0)]
                })
              }
          }))
        })), IC = {
          size: [kC, wC[1], GC],
          cells: MC
        }, vF.set(zC, IC)
      }
      return IC
    }
    const nF = "plotsBuildProgressChanged",
      MF = new Map;

    function NF(CC) {
      let FC = MF.get(CC);
      if (void 0 === FC) {
        const IC = [];
        for (const {
            offset: FC
          }
          of pF(CC, 0).cells) {
          var zC;
          IC[FC[1]] = (null !== (zC = IC[FC[1]]) && void 0 !== zC ? zC : 0) + 1
        }
        FC = IC, MF.set(CC, FC)
      }
      return FC
    }

    function iF(CC, FC, zC) {
      let IC = 0,
        wC = 0;
      return NF(CC).forEach(((CC, zC) => {
        IC += CC, zC > FC && (wC += CC)
      })), {
        id: CC,
        filled: IC - wC - zC,
        total: IC
      }
    }
    class tF {
      constructor() {
        this.shown = null, this.topOpen = 0, this.progress = null
      }
      get() {
        return this.progress
      }
      show(CC) {
        this.shown = CC, this.topOpen = 0, null === CC && this.sp(null)
      }
      update(CC, FC, zC) {
        const IC = this.shown;
        null !== IC && (CC >= FC && (this.topOpen = zC), this.sp(iF(IC.id, FC - IC.y, CC >= FC ? zC : this.topOpen + zC)))
      }
      sp(CC) {
        const FC = this.progress;
        (null === CC || void 0 === CC ? void 0 : CC.id) === (null === FC || void 0 === FC ? void 0 : FC.id) && (null === CC || void 0 === CC ? void 0 : CC.filled) === (null === FC || void 0 === FC ? void 0 : FC.filled) && (null === CC || void 0 === CC ? void 0 : CC.total) === (null === FC || void 0 === FC ? void 0 : FC.total) || (this.progress = CC, VC.k.sp(nF, CC, !0))
      }
    }
    const JF = "plotsPlotChanged",
      fF = "plotsGuideChanged",
      UF = "plotsGuideDone";
    class SF {
      constructor() {
        this.plot = ["none"], this.guide = ["none"]
      }
      getPlot() {
        return this.plot
      }
      receivePlot(CC) {
        this.plot = CC, VC.k.sp(JF, CC, !0)
      }
      getGuide() {
        return this.guide
      }
      receiveGuide(CC) {
        this.guide = CC, VC.k.sp(fF, CC, !0)
      }
      receiveGuideDone() {
        VC.k.sp(UF, void 0, !0)
      }
    }
    var PF = zC(1654),
      WF = zC(66433),
      VF = zC(39776),
      aF = zC(2020);

    function HF(CC) {
      let {
        onSkip: FC,
        className: zC
      } = CC;
      const {
        t: IC
      } = (0, vC.D)();
      return (0, dC.jsx)("button", {
        type: "button",
        className: nC()("PlotsGuideSkipButton", zC),
        ...(0, aF.d)(FC, "pointerup"),
        children: IC("tutorial:skip")
      })
    }

    function RF(CC) {
      let {
        target: FC,
        placement: zC,
        spotlight: IC = null,
        children: wC
      } = CC;
      const {
        t: gC
      } = (0, vC.D)(), yC = (0, cC.useRef)(FC);
      return yC.current = FC, (0, PF.j)("popup", yC, null === IC ? null : IC.onSkip, null !== IC, null, "controller:menusSkipTutorial"), (0, dC.jsxs)(VF.f, {
        target: FC,
        placement: zC,
        className: nC()("PlotsGuideBubble", {
          Passive: null === IC
        }),
        spotlight: null !== IC,
        spotlightMargin: 30,
        children: [(0, dC.jsxs)("div", {
          className: "PlotsGuideBubbleHeader",
          children: [(0, dC.jsx)("img", {
            className: "PlotsGuideBubblePortrait",
            src: WF,
            alt: "",
            draggable: !1
          }), (0, dC.jsx)("span", {
            className: "PlotsGuideBubbleSpeaker",
            children: gC("plotsGame:maverickName")
          }), null !== IC && (0, dC.jsx)(HF, {
            onSkip: IC.onSkip
          })]
        }), (0, dC.jsx)("p", {
          className: "PlotsGuideBubbleText",
          children: wC
        })]
      })
    }

    function OF(CC) {
      let {
        className: FC,
        icon: zC,
        title: IC,
        children: wC
      } = CC;
      return (0, dC.jsxs)("div", {
        className: nC()("PlotsCard", FC),
        role: "status",
        "data-passing-over-row": "",
        children: [(0, dC.jsx)("span", {
          className: "PlotsCardIcon",
          children: (0, dC.jsx)(tC.d, {
            name: zC
          })
        }), (0, dC.jsxs)("div", {
          className: "PlotsCardBody",
          children: [(0, dC.jsx)("div", {
            className: "PlotsCardTitle SmallTextBold",
            children: IC
          }), wC]
        })]
      })
    }

    function bF(CC) {
      let {
        progress: FC,
        goal: zC
      } = CC;
      const IC = Math.min(FC, zC);
      return (0, dC.jsxs)("div", {
        className: "PlotsProgress",
        children: [(0, dC.jsx)("div", {
          className: "PlotsProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": zC,
          "aria-valuenow": IC,
          children: (0, dC.jsx)("div", {
            className: "PlotsProgressBarFill",
            style: {
              transform: `scaleX(${IC/zC})`
            }
          })
        }), (0, dC.jsxs)("span", {
          className: "PlotsProgressCount",
          children: [IC, "/", zC]
        })]
      })
    }

    function xF(CC) {
      let {
        progress: FC,
        guide: zC
      } = CC;
      const {
        t: IC
      } = (0, vC.D)(), {
        isTouchScreen: wC
      } = (0, yC.q)(["isTouchScreen"]), cC = FC.filled < 5;
      return (0, dC.jsxs)(dC.Fragment, {
        children: [(cC || FC.total - FC.filled <= 5) && (0, dC.jsx)("div", {
          className: "PlotsGuideHandLayer",
          children: (0, dC.jsx)("div", {
            ref: zC.bindHand,
            className: "PlotsGuideHand",
            children: (0, dC.jsx)(tC.d, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon"
            })
          })
        }), (0, dC.jsx)(iC.e, {
          placement: "bottom",
          children: (0, dC.jsxs)(OF, {
            icon: "hammer",
            title: IC(OC(FC.id).displayName.translationKey),
            children: [cC && (0, dC.jsx)("div", {
              className: "PlotsCardHint SmallTextLight",
              children: wC ? IC("plotsGame:guideBuildTouch") : ZF(IC)
            }), (0, dC.jsx)(bF, {
              progress: FC.filled,
              goal: FC.total
            })]
          })
        })]
      })
    }

    function ZF(CC) {
      const FC = GC.B["alt-fire"][0];
      return "Mouse3" === FC ? CC("plotsGame:guideBuildRightClick") : CC("plotsGame:guideBuildKeys", {
        key: (0, GC.n)(FC)
      })
    }

    function EF() {
      return (0, dC.jsx)("div", {
        className: "PlotsGuideDragHand",
        children: (0, dC.jsx)(tC.d, {
          name: "hand-back-point-up",
          className: "SmallTextBold TouchTutorialIcon"
        })
      })
    }

    function QF(CC, FC, zC) {
      return "none" === CC[0] || zC.hudHidden || zC.journalOpen || zC.covered ? null : null !== zC.placing ? zC.placing : null !== FC ? "build" : "choose" === CC[1] ? "openJournal" : null
    }
    var DF = zC(1426),
      uF = zC(1435),
      qF = zC(1694),
      dF = zC(6279),
      hF = zC(46025),
      TF = zC(10710);
    const BF = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0],
      [0, -1, 0]
    ];
    var XF = zC(10731),
      mF = zC(65926),
      LF = zC(10723);
    const lF = {
      1: [0, -1],
      2: [-1, 0],
      3: [0, 1],
      4: [1, 0]
    };

    function eF(CC) {
      let [FC, zC] = CC;
      return [-zC, FC]
    }

    function sF(CC, FC) {
      return CC[0] === FC[0] && CC[1] === FC[1]
    }

    function jF(CC, FC) {
      return CC[0] * FC[0] + CC[1] * FC[1] === 0
    }
    const KF = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];
    var YF = zC(10768);

    function rF(CC, FC, zC, IC, wC) {
      return FC < YF.l || FC >= YF.l + YF.p || Math.floor(CC / YF.t) === Math.floor(IC / YF.t) && Math.floor(zC / YF.t) === Math.floor(wC / YF.t)
    }
    const AF = "Splitter",
      oF = "Sorting Gate",
      Cz = new Set(YF.G),
      Fz = new Set([...YF.G, "Belt Loader", "Fast Loader", oF]),
      zz = new Set(YF.q),
      Iz = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0],
        [0, -1, 0]
      ];

    function wz(CC) {
      var FC, zC;
      return null !== (FC = null === (zC = BC.h[CC]) || void 0 === zC ? void 0 : zC.meta.rootName) && void 0 !== FC ? FC : ""
    }

    function cz(CC) {
      return wz(CC) === YF.e && (0, YF.O)(BC.h[CC].name)
    }

    function gz(CC, FC, zC) {
      var IC;
      const wC = null === (IC = BC.h[CC]) || void 0 === IC ? void 0 : IC.meta;
      if (!wC) return !1;
      const cC = wC.rootName,
        gC = Fz.has(cC) || cz(CC);
      if (!gC && !zz.has(cC) && cC !== AF) return !1;
      const [yC, kC] = YF.c[wC.rot - 1];
      if (gC && yC === -FC && kC === -zC) return !0;
      if (zz.has(cC)) return yC === FC && kC === zC;
      const GC = BC.h[CC].name;
      return (cC === AF ? (0, YF.V)(GC, yC, kC) : cC === oF ? [(0, YF.L)(GC, yC, kC)] : []).some((CC => {
        let [IC, wC] = CC;
        return IC === -FC && wC === -zC
      }))
    }

    function yz(CC, FC, zC, IC, wC) {
      const [cC, gC] = YF.c[wC - 1], yC = (wC, cC) => gz(CC(FC + wC, zC, IC + cC), wC, cC), kC = CC(FC - cC, zC, IC - gC), GC = wz(kC) === AF && BC.h[kC].meta.rot === wC;
      if (1 === YF.b[wz(CC(FC, zC - 1, IC))] || -1 === YF.b[wz(CC(FC, zC + 1, IC))] || GC || yC(-cC, -gC)) return null;
      const vC = yC(-gC, cC);
      return vC === yC(gC, -cC) ? null : vC ? "turnLeft" : "turnRight"
    }

    function kz(CC, FC, zC, IC, wC) {
      const [cC, gC] = YF.c[wC - 1];
      for (let yC = 1; yC <= YF.F; yC++) {
        const [kC, GC] = [FC - cC * yC, IC - gC * yC], vC = CC(kC, zC, GC);
        if (wz(vC) === YF.e && BC.h[vC].meta.rot === wC && rF(FC, zC, IC, kC, GC)) return (0, BC.j)((0, YF.Y)(wC, !cz(vC)))
      }
      return (0, BC.j)((0, YF.Y)(wC, !1))
    }
    var Gz = zC(10717),
      vz = zC(10745);
    const pz = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function nz(CC) {
      var FC, zC;
      const IC = null === (FC = BC.h[CC]) || void 0 === FC ? void 0 : FC.meta;
      return (null === IC || void 0 === IC ? void 0 : IC.rootName) !== vz.n ? null : {
        rot: null !== (zC = IC.rot) && void 0 !== zC ? zC : 1,
        half: (0, vz.e)(IC.rootName, IC.metaStr)
      }
    }

    function Mz(CC, FC, zC, IC) {
      return nz(CC(FC, zC, IC))
    }

    function Nz(CC, FC) {
      return null !== FC ? (0, vz.c)(vz.n, CC, FC) : 1 === CC ? vz.n : `${vz.n}|meta|rot${CC}`
    }

    function iz(CC, FC, zC, IC, wC) {
      let {
        rot: cC,
        half: gC
      } = wC;
      const [yC, kC] = (0, vz.j)(cC, gC), GC = Mz(CC, FC + yC, zC, IC + kC);
      return null !== GC && GC.rot === cC && GC.half === vz.q[gC]
    }

    function tz(CC, FC, zC, IC, wC) {
      return null === wC.half || !iz(CC, FC, zC, IC, wC)
    }
    var Jz = zC(10798),
      fz = zC(65912),
      Uz = zC(10805);
    const Sz = [0, 1, 4, 5];

    function Pz(CC, FC) {
      return FC === Uz.m || void 0 === (0, fz.B)(CC) || (0, fz.i)(CC) === (0, Uz.H)(FC)
    }

    function Wz(CC, FC, zC, IC) {
      return 0 !== FC && (zC ? Pz(CC, FC) : !IC || void 0 === (0, fz.B)(CC) || FC === Uz.m)
    }

    function Vz(CC, FC, zC, IC, wC, cC) {
      let gC = 0;
      for (const yC of Sz) {
        const [kC, GC, vC] = Jz.d[yC], pC = CC(FC + kC, zC + GC, IC + vC), nC = (0, fz.n)(pC);
        if (0 === nC || (0, fz.u)(pC) !== wC) continue;
        const MC = 1 << (1 ^ yC),
          NC = nC === Uz.m ? (0, fz.r)(pC) : (0, Uz.B)(nC, 0),
          iC = nC === Uz.m || void 0 === (0, fz.B)(pC) || 0 !== ((0, fz.i)(pC) & MC),
          tC = nC !== Uz.m || 0 !== (cC & 1 << yC);
        NC & MC && iC && tC && (gC |= 1 << yC)
      }
      return gC
    }

    function az(CC, FC, zC, IC, wC) {
      let cC = 0;
      for (const gC of Sz) {
        if (0 === (wC & 1 << gC)) continue;
        const [yC, kC, GC] = Jz.d[gC], vC = CC(FC + yC, zC + kC, IC + GC), pC = (0, fz.n)(vC);
        if (0 === pC) continue;
        0 === ((pC === Uz.m ? (0, fz.r)(vC) : (0, Uz.B)(pC, 0)) & 1 << (1 ^ gC)) && (cC |= 1 << gC)
      }
      return cC
    }

    function Hz(CC) {
      return (0, fz.n)(CC) === Uz.m ? (0, fz.r)(CC) : 0
    }

    function Rz(CC, FC, zC, IC) {
      return CC.some((CC => {
        let {
          pos: [wC, cC, gC]
        } = CC;
        return cC === zC && Math.abs(wC - FC) + Math.abs(gC - IC) <= 1
      }))
    }

    function Oz(CC, FC, zC, IC) {
      return CC.find((CC => {
        let {
          pos: wC
        } = CC;
        return wC[0] === FC && wC[1] === zC && wC[2] === IC
      }))
    }

    function bz(CC, FC, zC, IC, wC, cC, gC, yC) {
      const kC = (0, fz.y)(wC),
        GC = void 0 === kC ? 0 : (0, Uz.B)(kC, 0);
      if (0 === GC || (gC & GC) !== GC || void 0 !== Oz(yC, FC, zC, IC)) return 0;
      const vC = Vz(((FC, zC, IC) => {
        var wC, cC;
        return null !== (wC = null === (cC = Oz(yC, FC, zC, IC)) || void 0 === cC ? void 0 : cC.fromBlock) && void 0 !== wC ? wC : CC(FC, zC, IC)
      }), FC, zC, IC, cC, gC);
      return (vC & GC) === GC ? vC & ~gC : 0
    }

    function xz(CC, FC, zC) {
      const IC = (0, fz.u)(CC);
      return 0 === (Uz.o & 1 << zC) && void 0 !== IC && (0, fz.u)(FC) === IC && 0 !== ((0, fz.r)(FC) & 1 << (0, Jz.m)(zC))
    }

    function Zz(CC, FC, zC, IC, wC) {
      const cC = (0, fz.i)(wC),
        gC = (0, fz.j)(wC);
      if ((cC & gC) === gC) return wC;
      let yC = cC;
      return Jz.d.forEach(((cC, kC) => {
        let [GC, vC, pC] = cC;
        if (0 === (yC & gC & 1 << kC)) return;
        const nC = CC(FC + GC, zC + vC, IC + pC);
        (0, fz.F)(nC, wC) || xz(wC, nC, kC) || (yC &= ~(1 << kC))
      })), yC === cC ? wC : (0, fz.D)(wC, yC)
    }
    var Ez = zC(66169),
      Qz = zC(7024);

    function Dz(CC) {
      const FC = BC.h[CC];
      if (void 0 === FC || 0 === CC) return null;
      const {
        rootName: zC,
        rot: IC,
        open: wC,
        metaStr: cC
      } = FC.meta;
      return "door" !== BC.h[zC].model || zC.startsWith("_") || null === IC || null === wC ? null : {
        root: zC,
        rot: IC,
        open: wC,
        hingeRight: (0, Qz.g)(cC)
      }
    }

    function uz(CC) {
      let {
        root: FC,
        rot: zC,
        open: IC,
        hingeRight: wC
      } = CC;
      return wC ? (0, BC.j)((0, Qz.n)(FC, zC, IC)) : 1 !== zC || IC ? (0, BC.j)(`${FC}|meta|rot${zC}|${IC?"open":"closed"}`) : (0, BC.j)(FC)
    }
    const qz = [new class {
      constructor() {
        this.reshapeOffsets = KF
      }
      handles(CC) {
        var FC;
        return "Stairs" === (null === (FC = BC.h[CC]) || void 0 === FC ? void 0 : FC.model)
      }
      affects(CC) {
        return this.handles(CC)
      }
      shape(CC, FC, zC, IC, wC) {
        const cC = this.stairsOf(wC),
          gC = this.cornerAt(CC, FC, zC, IC, cC),
          yC = cC.half === LF.b.top ? "top" : "bot";
        return (0, BC.j)(`${BC.h[wC].meta.rootName}|meta|rot${cC.rot}|${yC}${null===gC?"":`|${gC}`}`)
      }
      stairsOf(CC) {
        const {
          rot: FC,
          halfblockPlacement: zC
        } = BC.h[CC].meta;
        return {
          rot: FC,
          half: zC
        }
      }
      stairsAt(CC, FC, zC, IC) {
        const wC = CC(FC, zC, IC);
        return this.handles(wC) ? this.stairsOf(wC) : null
      }
      cornerAt(CC, FC, zC, IC, wC) {
        let {
          rot: cC,
          half: gC
        } = wC;
        const yC = lF[cC],
          kC = wC => {
            let [yC, kC] = wC;
            const GC = this.stairsAt(CC, FC + yC, zC, IC + kC);
            return null !== GC && GC.rot === cC && GC.half === gC
          },
          GC = this.stairsAt(CC, FC + yC[0], zC, IC + yC[1]);
        if (null !== GC && GC.half === gC) {
          const CC = lF[GC.rot];
          if (jF(yC, CC) && !kC([-CC[0], -CC[1]])) return sF(CC, eF(yC)) ? "outerLeft" : "outerRight"
        }
        const vC = this.stairsAt(CC, FC - yC[0], zC, IC - yC[1]);
        if (null !== vC && vC.half === gC) {
          const CC = lF[vC.rot];
          if (jF(yC, CC) && !kC(CC)) return sF(CC, eF(yC)) ? "innerLeft" : "innerRight"
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = BF, this.rootIds = new Set(TF.l.map((CC => (0, BC.j)(CC))))
      }
      handles(CC) {
        var FC;
        const zC = null === (FC = BC.h[CC]) || void 0 === FC ? void 0 : FC.meta;
        return void 0 !== zC && this.rootIds.has(zC.rootId)
      }
      affects(CC) {
        return this.handles(CC)
      }
      placedBy(CC) {
        return BC.h[CC].meta.rootName === TF.s ? null : TF.s
      }
      shape(CC, FC, zC, IC, wC) {
        const {
          rootId: cC,
          rootName: gC,
          rot: yC
        } = BC.h[wC].meta;
        let kC = 0;
        return TF.x[yC].forEach(((wC, gC) => {
          var GC;
          let [vC, pC, nC] = wC;
          const MC = null === (GC = BC.h[CC(FC + vC, zC + pC, IC + nC)]) || void 0 === GC ? void 0 : GC.meta;
          (null === MC || void 0 === MC ? void 0 : MC.rootId) === cC && MC.rot === yC && (kC |= 1 << gC)
        })), (0, BC.j)((0, TF.h)(gC, yC, kC))
      }
    }, ...XF.c.map((CC => new mF.c(CC))), new class {
      constructor() {
        this.reshapeOffsets = Iz
      }
      handles(CC) {
        const FC = wz(CC);
        return Cz.has(FC) || FC === YF.e
      }
      affects(CC) {
        const FC = wz(CC);
        return Fz.has(FC) || zz.has(FC) || FC === AF || FC === YF.e || void 0 !== YF.b[FC]
      }
      shape(CC, FC, zC, IC, wC, cC) {
        const {
          rootName: gC,
          rot: yC
        } = BC.h[wC].meta;
        return gC === YF.e ? cC ? wC : kz(CC, FC, zC, IC, yC) : (0, BC.j)((0, YF.I)(gC, yC, yz(CC, FC, zC, IC, yC)))
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = pz, this.rootId = (0, BC.j)(vz.n)
      }
      handles(CC) {
        var FC;
        return (null === (FC = BC.h[CC]) || void 0 === FC ? void 0 : FC.meta.rootId) === this.rootId
      }
      affects(CC) {
        return this.handles(CC)
      }
      shape(CC, FC, zC, IC, wC, cC, gC) {
        const yC = nz(wC);
        return cC ? (0, BC.j)(Nz(yC.rot, this.reshapedHalf(CC, FC, zC, IC, yC))) : (0, BC.j)(Nz(yC.rot, gC ? null : this.placedHalf(CC, FC, zC, IC, yC.rot)))
      }
      placedHalf(CC, FC, zC, IC, wC) {
        const [cC, gC] = Gz.d[wC];
        for (const [yC, kC] of [
            ["right", 1],
            ["left", -1]
          ]) {
          const GC = FC + kC * cC,
            vC = IC + kC * gC,
            pC = Mz(CC, GC, zC, vC);
          if (null !== pC && pC.rot === wC && tz(CC, GC, zC, vC, pC)) return yC
        }
        return null
      }
      reshapedHalf(CC, FC, zC, IC, wC) {
        if (null !== wC.half && iz(CC, FC, zC, IC, wC)) return wC.half;
        for (const cC of ["right", "left"]) {
          const [gC, yC] = (0, vz.j)(wC.rot, cC), kC = Mz(CC, FC + gC, zC, IC + yC);
          if (null !== kC && kC.rot === wC.rot && kC.half === vz.q[cC]) return cC
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = Jz.d
      }
      handles(CC) {
        return void 0 !== (0, fz.B)(CC) || 0 !== (0, fz.n)(CC)
      }
      affects(CC) {
        return this.handles(CC)
      }
      shape(CC, FC, zC, IC, wC, cC, gC, yC) {
        if (Wz(wC, (0, fz.n)(wC), cC, gC)) return cC && void 0 !== yC && !Rz(yC, FC, zC, IC) ? wC : this.standingPane(CC, FC, zC, IC, wC, cC, yC);
        if (cC) return Zz(CC, FC, zC, IC, wC);
        const kC = (0, fz.e)(wC);
        return (0, fz.D)(wC, gC ? kC : kC | (0, fz.j)(wC))
      }
      standingPane(CC, FC, zC, IC, wC, cC, gC) {
        const yC = (0, fz.u)(wC);
        if (void 0 === yC) return wC;
        const kC = void 0 === (0, fz.B)(wC),
          GC = (0, fz.n)(wC),
          vC = 0 === GC ? 0 : GC === Uz.m ? (0, fz.r)(wC) : (0, Uz.B)(GC, 0),
          pC = cC && void 0 !== gC && !kC ? bz(CC, FC, zC, IC, wC, yC, vC, gC) : 0,
          nC = Vz(CC, FC, zC, IC, yC, vC) & ~pC,
          {
            kind: MC,
            arms: NC,
            sheet: iC
          } = (0, Uz.T)((0, fz.y)(wC), nC, Hz(wC), az(CC, FC, zC, IC, vC)),
          tC = kC ? 0 : cC ? (0, fz.i)(wC) & Uz.o : Uz.o;
        if (MC === Uz.m) return (0, fz.z)(yC, MC, NC | tC, iC);
        const JC = 0 !== pC && MC === (0, fz.y)(wC) ? NC & nC : NC;
        return (0, fz.z)(yC, MC, kC ? 0 : JC | tC)
      }
    }, new Ez.e, new class {
      constructor() {
        this.reshapeOffsets = []
      }
      handles(CC) {
        return null !== Dz(CC)
      }
      affects() {
        return !1
      }
      shape(CC, FC, zC, IC, wC, cC, gC) {
        const yC = Dz(wC);
        if (cC || null === yC) return wC;
        const [kC, GC] = Gz.d[yC.rot], vC = Dz(CC(FC + kC, zC, IC + GC)), pC = !gC && null !== vC && vC.root === yC.root && vC.rot === yC.rot && !vC.hingeRight;
        return uz({
          ...yC,
          hingeRight: pC
        })
      }
    }];

    function dz(CC) {
      for (const IC of qz) {
        var FC, zC;
        if (IC.handles(CC)) return null !== (FC = null === (zC = IC.placedBy) || void 0 === zC ? void 0 : zC.call(IC, CC)) && void 0 !== FC ? FC : null
      }
      return null
    }
    const hz = ["Chest", "Loot Chest", "Moonstone Chest"],
      Tz = [{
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

    function Bz(CC) {
      return Tz.find((FC => FC.exactMatch ? CC === FC.name : CC.includes(FC.name)))
    }
    var Xz = zC(43387),
      mz = zC(169),
      Lz = zC(54888);
    const lz = new Map([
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
      ez = [...Xz.c.blockRemoveActionRoots, ...hz, ...TF.l, "Board", "Code Block", "Custom Lobby Block"],
      sz = /^(open|closed|(inner|outer)(Left|Right)|Stacked|books\d+|Roots|\w*GrassRoots|Growing|FreshlyGrown|empty|full|Lit)$/;
    let jz = null;

    function Kz() {
      return jz ??= rz(), jz
    }

    function Yz() {
      return Object.keys(BC.h).filter((CC => BC.h[CC].name === CC))
    }

    function rz() {
      const CC = Yz(),
        FC = Math.max(...CC.map((CC => BC.h[CC].id))) + 1,
        zC = new Int32Array(FC),
        IC = new Int32Array(FC),
        wC = new Uint8Array(FC).fill(1),
        cC = new Uint8Array(FC),
        gC = new Uint8Array(FC),
        yC = new Array(FC).fill("Air"),
        kC = new Map,
        GC = CC => {
          let FC = kC.get(CC);
          return void 0 === FC && (FC = kC.size + 1, kC.set(CC, FC)), FC
        },
        vC = new Set(ez);
      for (const nC of CC) {
        var pC;
        const {
          id: CC,
          meta: FC,
          altActionable: kC,
          canBePlacedOver: MC
        } = BC.h[nC];
        zC[CC] = GC(Az(nC));
        const NC = FC.stairsCorner;
        if (null === NC) IC[CC] = zC[CC];
        else {
          const zC = NC.endsWith("Right");
          IC[CC] = GC(`${FC.rootName}|rot${zC?FC.rot%4+1:FC.rot}|${FC.halfblockPlacement}|${NC.replace("Right","Left")}`)
        }
        wC[CC] = MC ? 1 : 0, cC[CC] = kC || null !== FC.open || nC in Lz.b || vC.has(FC.rootName) || void 0 !== Bz(FC.rootName) ? 1 : 0;
        const {
          rootName: iC
        } = FC;
        gC[CC] = null !== FC.open || hz.includes(iC) || iC.includes("Bookshelf") || iC.includes("Mailbox") ? 1 : 0, yC[CC] = null !== (pC = dz(CC)) && void 0 !== pC ? pC : iC
      }
      return {
        kinds: zC,
        shapes: IC,
        empty: wC,
        inUse: cC,
        ownAltActionMessage: gC,
        placingItems: yC
      }
    }

    function Az(CC) {
      var FC;
      const zC = BC.h[CC],
        {
          rootName: IC,
          rot: wC
        } = zC.meta,
        cC = (0, fz.B)(zC.id);
      if (0 !== (0, fz.e)(zC.id)) {
        if (void 0 !== cC && cC !== zC.id) return Az(BC.h[cC].name)
      } else if (void 0 !== cC || 0 !== (0, fz.n)(zC.id)) return IC;
      const [, ...gC] = (null !== (FC = zC.rootMetaDesc) && void 0 !== FC ? FC : CC).split("|"), yC = gC.filter((CC => !("meta" === CC || sz.test(CC) || (0, XF.v)(zC) && /^[nesw]+$/.test(CC) || TF.l.includes(IC) && /^[lrud]+$/.test(CC) || mz.u.includes(IC) && /^(left|right)$/.test(CC))));
      return [IC, ...yC].map((CC => "fenceGate" === zC.model && CC === `rot${wC}` ? "rot" + ((wC - 1) % 2 + 1) : CC)).join("|")
    }

    function oz(CC, FC) {
      const {
        kinds: zC,
        shapes: IC
      } = Kz();
      return zC[CC] === zC[FC] || IC[CC] === IC[FC]
    }

    function CI(CC) {
      return 1 === Kz().empty[CC]
    }

    function FI(CC) {
      return Kz().placingItems[CC]
    }

    function zI(CC) {
      return lz.get(BC.h[CC].meta.rootName)
    }
    var II = zC(66504),
      wI = zC(990);
    class cI {
      constructor(CC) {
        this.api = CC, this.chunks = [], this.versions = [], this.lastCheckMs = -1 / 0
      }
      watch(CC) {
        const FC = wI.j.yn;
        this.chunks = [];
        for (let zC = 0; zC < CC.length; zC += 3) {
          const IC = Math.floor(CC[zC] / FC),
            wC = Math.floor(CC[zC + 1] / FC),
            cC = Math.floor(CC[zC + 2] / FC);
          this.watches(IC, wC, cC) || this.chunks.push(IC, wC, cC)
        }
        this.versions = [], this.lastCheckMs = -1 / 0, this.changed()
      }
      changed() {
        const CC = performance.now();
        if (CC - this.lastCheckMs < 100) return !1;
        this.lastCheckMs = CC;
        let FC = !1;
        for (let zC = 0; zC < this.chunks.length; zC += 3) {
          const CC = this.api.getChunkVersion(this.chunks[zC], this.chunks[zC + 1], this.chunks[zC + 2]);
          this.versions[zC / 3] !== CC && (this.versions[zC / 3] = CC, FC = !0)
        }
        return FC
      }
      watches(CC, FC, zC) {
        for (let IC = 0; IC < this.chunks.length; IC += 3)
          if (this.chunks[IC] === CC && this.chunks[IC + 1] === FC && this.chunks[IC + 2] === zC) return !0;
        return !1
      }
    }
    var gI = zC(66495);

    function yI(CC, FC, zC, IC, wC) {
      if (!CC.isBlockInLoadedChunk(FC, IC - 6, zC) || !CC.isBlockInLoadedChunk(FC, IC + 6 + wC, zC) || !CC.canModifyBlockAt(FC, IC, zC)) return NaN;
      let cC = IC - 1;
      if (0 !== CC.getBlockId(FC, cC, zC)) {
        for (; cC < IC + 6 && 0 !== CC.getBlockId(FC, cC + 1, zC);) cC++;
        return cC
      }
      for (; cC > IC - 6;)
        if (cC--, 0 !== CC.getBlockId(FC, cC, zC)) return cC;
      return NaN
    }

    function kI(CC, FC, zC, IC, wC) {
      let cC = 0;
      for (let gC = IC + 1; gC <= IC + wC; gC++) 0 !== CC.getBlockId(FC, gC, zC) && cC++;
      return cC
    }

    function GI(CC) {
      const FC = new Map;
      for (const gC of CC) {
        var zC;
        if (Number.isNaN(gC)) return null;
        FC.set(gC, (null !== (zC = FC.get(gC)) && void 0 !== zC ? zC : 0) + 1)
      }
      let IC = NaN,
        wC = 0;
      for (const [gC, yC] of FC)(yC > wC || yC === wC && gC < IC) && (IC = gC, wC = yC);
      let cC = 0;
      for (const gC of CC) cC += Math.abs(gC - IC);
      return cC
    }

    function vI(CC, FC, zC, IC) {
      const [wC, cC, gC] = FC, [yC, kC, GC] = [Math.floor(zC[0]), Math.floor(zC[1]), Math.floor(zC[2])], vC = 6 + Math.max(wC, gC) / 2, [pC, nC] = [Math.ceil(vC + wC / 2), Math.ceil(vC + gC / 2)], [MC, NC] = [yC - pC, GC - nC], [iC, tC] = [2 * pC + 1, 2 * nC + 1], JC = new Float64Array(iC * tC), fC = new Uint16Array(iC * tC);
      for (let VC = 0; VC < iC; VC++)
        for (let FC = 0; FC < tC; FC++) {
          const zC = yI(CC, MC + VC, NC + FC, kC, cC);
          JC[VC * tC + FC] = zC, Number.isNaN(zC) || (fC[VC * tC + FC] = kI(CC, MC + VC, NC + FC, zC, cC))
        }
      const UC = Math.hypot(IC[0], IC[2]),
        SC = [];
      let PC = null,
        WC = 1 / 0;
      for (let VC = 0; VC + wC <= iC; VC++)
        for (let CC = 0; CC + gC <= tC; CC++) {
          const [FC, cC] = [MC + VC, NC + CC], [kC, pC] = [FC + wC / 2 - zC[0], cC + gC / 2 - zC[2]], nC = Math.hypot(kC, pC);
          if (nC > vC || yC >= FC - 2 && yC < FC + wC + 2 && GC >= cC - 2 && GC < cC + gC + 2) continue;
          SC.length = 0;
          let iC = 0;
          for (let zC = 0; zC < wC; zC++)
            for (let FC = 0; FC < gC; FC++) SC.push(JC[(VC + zC) * tC + CC + FC]), iC += fC[(VC + zC) * tC + CC + FC];
          const aC = GI(SC);
          if (null === aC) continue;
          const HC = nC + 3 * (aC + iC) + (1 - (0 === UC ? 1 : (kC * IC[0] + pC * IC[2]) / (nC * UC))) / 2 * 6;
          HC < WC && (WC = HC, PC = [FC, cC])
        }
      return PC
    }

    function pI(CC, FC) {
      for (let zC = 0; zC < 3; zC++) FC.eye[zC] = CC.cameraPosition[zC], FC.forward[zC] = CC.cameraDirection[zC];
      FC.tanHalfFovX = CC.tanHalfFovX, FC.tanHalfFovY = CC.tanHalfFovY
    }

    function nI(CC, FC, zC, IC) {
      const {
        eye: wC,
        forward: cC,
        tanHalfFovX: gC,
        tanHalfFovY: yC
      } = CC, [kC, GC] = MI(cC), [vC, pC] = [FC * gC, zC * yC], nC = cC[0] + vC * kC[0] + pC * GC[0], MC = cC[1] + pC * GC[1], NC = cC[2] + vC * kC[2] + pC * GC[2], iC = (IC - wC[1]) / MC;
      return iC > 0 && iC < 1 / 0 ? [wC[0] + iC * nC, wC[2] + iC * NC] : null
    }

    function MI(CC) {
      let [FC, zC, IC] = CC;
      const wC = Math.hypot(FC, IC),
        [cC, gC] = [IC / wC, -FC / wC];
      return [
        [cC, 0, gC],
        [zC * gC, IC * cC - FC * gC, -zC * cC]
      ]
    }
    const NI = "plotsBlueprintPlacementChanged",
      iI = {
        size: .9,
        alpha: .2,
        crossed: !1
      };
    class tI {
      constructor(CC, FC) {
        this.api = CC, this.localPlayerId = FC, this.placing = null, this.view = null, this.camera = {
          eye: [0, 0, 0],
          forward: [0, 0, 1],
          tanHalfFovX: 1,
          tanHalfFovY: 1
        }, this.chunkWatch = void 0, this.meshes = void 0, this.start = CC => {
          var FC, zC, IC, cC;
          const gC = null !== (FC = null === (zC = this.placing) || void 0 === zC ? void 0 : zC.rotation) && void 0 !== FC ? FC : 0,
            {
              size: yC
            } = pF(CC, gC),
            kC = this.api.wW(this.localPlayerId),
            [GC, vC] = null !== (IC = null !== (cC = vI(this.api, yC, kC, this.camera.forward)) && void 0 !== cC ? cC : this.cornerOnTarget(yC)) && void 0 !== IC ? IC : [Math.floor(kC[0]) + 2, Math.floor(kC[2])];
          this.placing = {
            id: CC,
            rotation: gC,
            corner: [GC, this.playerLevel(), vC],
            sent: null,
            refusals: 0,
            hover: null,
            drag: null,
            moved: !1,
            stillSinceMs: performance.now()
          }, this.update(), this.api.sendMessageToServer(wC, {
            plotsBlueprintAction: "plotsPreview"
          })
        }, this.rotate = () => {
          const {
            id: CC,
            rotation: FC,
            corner: zC
          } = this.placing, wC = IC[(IC.indexOf(FC) + 1) % IC.length], [cC, , gC] = pF(CC, FC).size, [yC, , kC] = pF(CC, wC).size;
          this.moveTo(zC[0] + Math.floor(cC / 2) - Math.floor(yC / 2), zC[2] + Math.floor(gC / 2) - Math.floor(kC / 2), wC)
        }, this.hoverAt = (CC, FC) => {
          this.placing.hover = [CC, FC], this.moveCentreTo(this.camera, CC, FC)
        }, this.endHover = () => {
          this.placing.hover = null
        }, this.beginDrag = (CC, FC) => {
          const zC = this.placing,
            {
              eye: IC,
              forward: wC,
              tanHalfFovX: cC,
              tanHalfFovY: gC
            } = this.camera,
            yC = {
              eye: [IC[0], IC[1], IC[2]],
              forward: [wC[0], wC[1], wC[2]],
              tanHalfFovX: cC,
              tanHalfFovY: gC
            },
            kC = zC.corner[1],
            GC = nI(yC, CC, FC, kC);
          zC.hover = null, zC.drag = GC && {
            view: yC,
            ground: GC,
            corner: [zC.corner[0], zC.corner[2]],
            level: kC
          }
        }, this.dragTo = (CC, FC) => {
          const zC = this.placing.drag,
            IC = zC && nI(zC.view, CC, FC, zC.level);
          null !== zC && null !== IC && this.moveTo(zC.corner[0] + Math.round(IC[0] - zC.ground[0]), zC.corner[1] + Math.round(IC[1] - zC.ground[1]))
        }, this.endDrag = () => {
          this.placing.drag = null
        }, this.tap = () => {
          const CC = this.view;
          CC.waiting || (CC.blocked ? this.sp({
            ...CC,
            refusals: ++this.placing.refusals
          }) : this.build())
        }, this.build = () => {
          const CC = this.placing,
            {
              id: FC,
              rotation: zC,
              corner: IC
            } = CC;
          this.api.sendMessageToServer(wC, {
            plotsBlueprintAction: "plotsPlace",
            plotsBlueprintId: FC,
            plotsCornerX: IC[0],
            plotsCornerY: IC[1],
            plotsCornerZ: IC[2],
            plotsRotation: zC
          }), CC.sent = {
            atMs: performance.now(),
            corner: [...IC],
            rotation: zC,
            timedOut: !1
          }, this.update()
        }, this.stop = () => {
          null !== this.placing && (this.close(), this.api.sendMessageToServer(wC, {
            plotsBlueprintAction: "plotsPreviewOff"
          }))
        }, this.chunkWatch = new cI(CC), this.meshes = new gI.l(CC)
      }
      getView() {
        return this.view
      }
      tn() {
        const CC = this.placing;
        null !== CC && (null !== CC.sent && !CC.sent.timedOut && performance.now() - CC.sent.atMs > hF.d ? (CC.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(CC) || this.chunkWatch.changed() || this.view.settled !== JI(CC, this.view.blocked)) && this.update())
      }
      afterRender(CC) {
        pI(CC, this.camera);
        const FC = this.placing;
        null !== FC && null !== FC.hover && this.moveCentreTo(this.camera, FC.hover[0], FC.hover[1])
      }
      Mn(CC) {
        const FC = this.placing;
        if (null === FC || null === FC.sent || "active" !== CC[0]) return;
        const {
          sent: zC
        } = FC, [, IC, wC, cC, gC, yC, kC] = CC;
        wC && IC === FC.id && kC === zC.rotation && cC === zC.corner[0] && gC === zC.corner[1] && yC === zC.corner[2] && this.close()
      }
      endFromServer() {
        null !== this.placing && this.close()
      }
      dispose() {
        this.meshes.dispose()
      }
      cornerOnTarget(CC) {
        let [FC, , zC] = CC;
        const IC = this.api.getTargetedBlock();
        if (null === IC) return null;
        const [wC, , cC] = IC.position;
        return [wC - Math.floor(FC / 2), cC - Math.floor(zC / 2)]
      }
      playerLevel() {
        var CC;
        const [FC, zC, IC] = this.api.wW(this.localPlayerId);
        if (null !== (CC = this.api.getLocalPlayerMovement()) && void 0 !== CC && CC.onGround) return Math.ceil(zC - .01);
        const [wC, cC, gC] = [Math.floor(FC), Math.floor(zC), Math.floor(IC)];
        for (let yC = cC; yC >= cC - 2; yC--)
          if (this.api.isSolidToPlayerBlockId(this.api.getBlockId(wC, yC, gC))) return yC + 1;
        return cC
      }
      followPlayerLevel(CC) {
        if (fI(CC)) return !1;
        const FC = this.playerLevel();
        return FC !== CC.corner[1] && (CC.corner[1] = FC, !0)
      }
      moveCentreTo(CC, FC, zC) {
        const IC = this.placing,
          wC = nI(CC, FC, zC, IC.corner[1]);
        if (null !== wC) {
          const [CC, , FC] = pF(IC.id, IC.rotation).size;
          this.moveTo(Math.round(wC[0] - CC / 2), Math.round(wC[1] - FC / 2))
        }
      }
      moveTo(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const IC = this.placing;
        if (fI(IC)) return;
        const [wC, cC, gC] = IC.corner;
        if (this.centreOnPlot(wC, gC) && !this.centreOnPlot(CC, FC, zC))
          if (this.centreOnPlot(CC, gC, zC)) FC = gC;
          else {
            if (!this.centreOnPlot(wC, FC, zC)) return;
            CC = wC
          } CC === wC && FC === gC && zC === IC.rotation || (IC.rotation = zC, IC.corner = [CC, cC, FC], IC.moved = !0, IC.stillSinceMs = performance.now(), this.update())
      }
      centreOnPlot(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const {
          id: IC,
          corner: wC
        } = this.placing, [cC, , gC] = pF(IC, zC).size;
        return this.api.canModifyBlockAt(CC + Math.floor(cC / 2), wC[1], FC + Math.floor(gC / 2))
      }
      close() {
        this.placing = null, this.meshes.dispose(), this.sp(null)
      }
      update() {
        const {
          id: CC,
          rotation: FC,
          corner: zC,
          refusals: IC
        } = this.placing, wC = new gI.j, cC = [];
        let gC = !1,
          yC = 0;
        for (const {
            offset: pC,
            block: nC
          }
          of pF(CC, FC).cells) {
          const [CC, FC, IC] = [zC[0] + pC[0], zC[1] + pC[1], zC[2] + pC[2]];
          cC.push(CC, FC, IC);
          const kC = !this.api.canModifyBlockAt(CC, FC, IC),
            GC = this.api.getBlockId(CC, FC, IC),
            vC = !CI(GC) && !oz(this.api.blockNameToBlockId(nC), GC);
          gC ||= kC, yC += vC ? 1 : 0, kC || vC ? wC.add(CC, FC, IC, gI.g, gI.d) : wC.add(CC, FC, IC, zI(nC), iI, (0, II.f)(nC))
        }
        this.chunkWatch.watch(cC), this.meshes.show(wC.toArray());
        const kC = this.view,
          GC = fI(this.placing),
          vC = JI(this.placing, gC);
        (null === kC || void 0 === kC ? void 0 : kC.id) === CC && kC.blocked === gC && kC.toClear === yC && kC.waiting === GC && kC.refusals === IC && kC.settled === vC || this.sp({
          id: CC,
          blocked: gC,
          toClear: yC,
          waiting: GC,
          refusals: IC,
          settled: vC
        })
      }
      sp(CC) {
        this.view = CC, VC.k.sp(NI, CC, !0)
      }
    }

    function JI(CC, FC) {
      let {
        moved: zC,
        stillSinceMs: IC
      } = CC;
      return !FC && performance.now() - IC >= (zC ? 1500 : 6e3)
    }

    function fI(CC) {
      let {
        sent: FC
      } = CC;
      return null !== FC && !FC.timedOut
    }
    var UI = zC(7833);
    class SI {
      constructor(CC) {
        this.placement = CC, this.press = null
      }
      down(CC) {
        if (null !== this.press) return !1;
        const {
          id: FC,
          mouse: zC,
          x: IC,
          y: wC,
          atMs: cC
        } = CC;
        return this.press = {
          id: FC,
          mouse: zC,
          x: IC,
          y: wC,
          atMs: cC,
          moved: !1
        }, zC || this.placement.beginDrag(CC.ndcX, CC.ndcY), !0
      }
      move(CC) {
        const FC = this.press;
        null !== FC && FC.id === CC.id && (FC.moved ||= Math.hypot(CC.x - FC.x, CC.y - FC.y) > 8), CC.mouse ? this.placement.hoverAt(CC.ndcX, CC.ndcY) : (null === FC || void 0 === FC ? void 0 : FC.id) === CC.id && this.placement.dragTo(CC.ndcX, CC.ndcY)
      }
      up(CC) {
        const FC = this.press;
        (null === FC || void 0 === FC ? void 0 : FC.id) === CC.id && (this.move(CC), this.end(), !FC.moved && (FC.mouse || CC.atMs - FC.atMs <= 250) && this.placement.tap())
      }
      cancel(CC) {
        var FC;
        (null === (FC = this.press) || void 0 === FC ? void 0 : FC.id) === CC && this.end()
      }
      leave(CC) {
        let {
          id: FC,
          mouse: zC
        } = CC;
        zC && this.placement.endHover(), this.cancel(FC)
      }
      end() {
        this.press.mouse || this.placement.endDrag(), this.press = null
      }
    }
    const PI = "PlotsPlacementLayer";

    function WI(CC) {
      let {
        placement: FC
      } = CC;
      return null === (0, kC.g)(NI, FC.getView()) ? null : (0, dC.jsx)(VI, {
        placement: FC
      })
    }

    function VI(CC) {
      let {
        placement: FC
      } = CC;
      (0, UI.b)(!0, !0, PI);
      const zC = (0, cC.useMemo)((() => new SI(FC)), [FC]);
      return (0, dC.jsx)("div", {
        className: "PlotsPlacementLayer",
        onPointerDown: CC => {
          "mouse" === CC.pointerType && 0 !== CC.button || !zC.down(aI(CC)) || CC.currentTarget.setPointerCapture(CC.pointerId)
        },
        onPointerMove: CC => {
          zC.move(aI(CC))
        },
        onPointerUp: CC => {
          zC.up(aI(CC))
        },
        onPointerCancel: CC => {
          zC.cancel(CC.pointerId)
        },
        onLostPointerCapture: CC => {
          zC.cancel(CC.pointerId)
        },
        onPointerLeave: CC => {
          zC.leave(aI(CC))
        },
        "aria-hidden": !0
      })
    }

    function aI(CC) {
      const {
        left: FC,
        top: zC,
        width: IC,
        height: wC
      } = CC.currentTarget.getBoundingClientRect();
      return {
        id: CC.pointerId,
        mouse: "mouse" === CC.pointerType,
        x: CC.clientX,
        y: CC.clientY,
        ndcX: (CC.clientX - FC) / IC * 2 - 1,
        ndcY: 1 - (CC.clientY - zC) / wC * 2,
        atMs: CC.timeStamp
      }
    }

    function HI() {
      return (0, qF.s)().some((CC => CC !== qF.e && CC !== PI))
    }

    function RI(CC) {
      const {
        loadingOverlayVisible: FC
      } = (0, yC.q)(["loadingOverlayVisible"]), zC = (0, DF.l)(), IC = (0, dF.d)(), [wC, gC] = (0, cC.useState)(HI);
      (0, cC.useEffect)((() => {
        const CC = () => {
          gC(HI())
        };
        CC();
        const FC = (0, qF.q)(CC),
          zC = (0, qF.n)(CC);
        return () => {
          FC(), zC()
        }
      }), []);
      const GC = (0, kC.g)(NI, CC.getView()),
        vC = "clientGame" === (0, uF.t)(zC);
      return {
        hudHidden: IC || FC,
        journalOpen: vC,
        covered: wC || zC.length > 0 && !vC,
        placing: null === GC ? null : GC.settled ? "placeBuild" : "placeSpot"
      }
    }

    function OI(CC) {
      let {
        hud: FC,
        guide: zC,
        tracker: IC,
        placement: wC,
        children: gC
      } = CC;
      const {
        t: pC
      } = (0, vC.D)(), {
        isTouchScreen: nC
      } = (0, yC.q)(["isTouchScreen"]), MC = (0, kC.g)(fF, FC.getGuide()), NC = (0, kC.g)(JF, FC.getPlot()), iC = (0, kC.g)(nF, IC.get()), tC = RI(wC), JC = QF(MC, null === iC ? null : iC.id, tC), fC = bI() && !tC.hudHidden && !tC.covered && !tC.journalOpen && null === tC.placing, [UC, SC] = (0, cC.useState)(!1);
      (0, cC.useEffect)((() => {
        tC.journalOpen && SC(!0)
      }), [tC.journalOpen]);
      const [PC, VC] = (0, cC.useState)(null), [aC, HC] = (0, cC.useState)(null), [RC, OC] = (0, cC.useState)(null), bC = (0, cC.useMemo)((() => ({
        hint: JC,
        journalRef: VC,
        placementCardRef: HC,
        buildRef: OC
      })), [JC]), xC = "plot" === NC[0] && "own" === NC[5], ZC = nC && !UC && xC ? {
        onSkip: zC.skip
      } : null;
      return (0, dC.jsxs)(WC.Provider, {
        value: bC,
        children: [gC, "openJournal" === JC && null !== PC && (0, dC.jsx)(RF, {
          target: PC,
          placement: "left",
          spotlight: ZC,
          children: nC ? pC("plotsGame:guideOpenJournal") : pC("plotsGame:guideOpenJournalKeys", {
            key: (0, GC.n)(hC)
          })
        }), "placeSpot" === JC && null !== aC && (0, dC.jsxs)(dC.Fragment, {
          children: [nC && (0, dC.jsx)(EF, {}), (0, dC.jsx)(RF, {
            target: aC,
            placement: "top",
            children: pC(nC ? "plotsGame:guidePlaceSpotTouch" : "plotsGame:guidePlaceSpotMouse")
          })]
        }), "placeBuild" === JC && null !== RC && null !== aC && (0, dC.jsx)(RF, {
          target: nC ? RC : aC,
          placement: "top",
          children: pC(nC ? "plotsGame:guidePlaceBuildTouch" : "plotsGame:guidePlaceBuildMouse")
        }), "build" === JC && null !== iC && (0, dC.jsx)(xF, {
          progress: iC,
          guide: zC
        }), fC && null !== PC && (0, dC.jsx)(RF, {
          target: PC,
          placement: "left",
          children: pC("plotsGame:guideMoreBuilds")
        })]
      })
    }

    function bI() {
      const [CC, FC] = (0, cC.useState)(null), [zC, IC] = (0, cC.useState)(!1);
      return (0, kC.d)(UF, (() => {
        FC(performance.now())
      })), (0, cC.useEffect)((() => {
        if (null === CC) return;
        const FC = window.setTimeout((() => {
            IC(!0)
          }), 2500),
          zC = window.setTimeout((() => {
            IC(!1)
          }), 7500);
        return () => {
          window.clearTimeout(FC), window.clearTimeout(zC)
        }
      }), [CC]), zC
    }
    var xI = zC(66143),
      ZI = zC(66149);
    class EI {
      constructor(CC, FC, zC) {
        this.api = CC, this.localPlayerId = FC, this.nextCell = zC, this.hand = null, this.skip = () => {
          this.api.sendMessageToServer("plotsGuideSkip", null)
        }, this.bindHand = CC => {
          this.hand = CC
        }
      }
      afterRender(CC) {
        const FC = this.hand;
        if (null === FC) return;
        const zC = this.nextCell.get();
        if (null === zC) return void(0, xI.c)(FC, !0);
        const IC = (0, ZI.e)(FC, CC, this.api.getPositionView(this.localPlayerId), zC, 1, 40);
        null !== IC && (0, xI.b)(FC, Math.round(100 * IC.x) / 100, Math.round(100 * IC.y) / 100)
      }
    }
    var QI = zC(1992),
      DI = zC(7836),
      uI = zC(1245);
    const qI = {
        farm_hut: zC.p + "static/media/farm_hut.6896d8a2c96c4aa7f2fd.webp",
        farm_house: zC.p + "static/media/farm_house.cec7df65d0fe7e2bda7f.webp",
        farm_barn: zC.p + "static/media/farm_barn.be0d2b53d8dee46c2a20.webp",
        rusticHome_tent: zC.p + "static/media/rusticHome_tent.e0c857b94eb15660ffce.webp",
        rusticHome_cabin: zC.p + "static/media/rusticHome_cabin.d6d2030fc12c0f2f3bdd.webp",
        rusticHome_house: zC.p + "static/media/rusticHome_house.4e3af79cf97326dfd0f6.webp",
        market_stand: zC.p + "static/media/market_stand.945ed55a5fced389f3f2.webp",
        market_stall: zC.p + "static/media/market_stall.9a562807f9dff591618a.webp",
        market_shop: zC.p + "static/media/market_shop.190d8a0a0ea37a0db19e.webp",
        castle_wall: zC.p + "static/media/castle_wall.a836dd2c0361ad566caa.webp",
        castle_gate: zC.p + "static/media/castle_gate.84f01ebbd69b2fa991ce.webp",
        castle_tower: zC.p + "static/media/castle_tower.f93382e3a0eeb3089817.webp"
      },
      dI = ["plotsGame:guideEffortQuick", "plotsGame:guideEffortMedium", "plotsGame:guideEffortBigger"],
      hI = ["market_stand", "rusticHome_tent", "farm_hut"].map((CC => ({
        id: CC,
        blocks: pF(CC, 0).cells.length
      }))).sort(((CC, FC) => CC.blocks - FC.blocks)).map(((CC, FC) => ({
        ...CC,
        effortKey: dI[FC]
      })));

    function TI(CC) {
      let {
        onBuild: FC
      } = CC;
      const {
        t: zC
      } = (0, vC.D)();
      return (0, dC.jsx)("div", {
        className: "PlotsJournalBookPages PlotsGuideChooserCover",
        children: (0, dC.jsxs)("div", {
          className: "PlotsGuideChooser",
          children: [(0, dC.jsx)("h3", {
            className: "PlotsGuideChooserTitle",
            children: zC("plotsGame:guidePickTitle")
          }), (0, dC.jsxs)("p", {
            className: "PlotsGuideChooserNote",
            children: [(0, dC.jsx)("img", {
              src: WF,
              alt: "",
              draggable: !1
            }), zC("plotsGame:guidePickNote")]
          }), (0, dC.jsx)("div", {
            className: "PlotsGuideChooserStarters",
            children: hI.map((CC => {
              let {
                id: IC,
                blocks: wC,
                effortKey: cC
              } = CC;
              return (0, dC.jsxs)("article", {
                className: "PlotsGuideStarter",
                children: [(0, dC.jsx)("button", {
                  type: "button",
                  className: "PlotsGuideStarterSketch",
                  tabIndex: -1,
                  "aria-hidden": !0,
                  "data-pad-ignore": !0,
                  onClick: () => {
                    FC(IC)
                  },
                  children: (0, dC.jsx)("img", {
                    src: qI[IC],
                    alt: "",
                    draggable: !1
                  })
                }), (0, dC.jsxs)("div", {
                  className: "PlotsGuideStarterInfo",
                  children: [(0, dC.jsxs)("span", {
                    className: "PlotsGuideStarterText",
                    children: [(0, dC.jsx)("span", {
                      className: "PlotsGuideStarterName",
                      children: zC(OC(IC).displayName.translationKey)
                    }), (0, dC.jsx)("span", {
                      className: "PlotsGuideStarterEffort",
                      children: zC(cC)
                    }), (0, dC.jsx)("span", {
                      className: "PlotsGuideStarterBlocks",
                      children: zC("plotsGame:journalBlocks", {
                        blocks: String(wC)
                      })
                    })]
                  }), (0, dC.jsx)(QI.q, {
                    onClick: () => {
                      FC(IC)
                    },
                    children: zC("plotsGame:placementBuild")
                  })]
                })]
              }, IC)
            }))
          })]
        })
      })
    }

    function BI(CC) {
      let {
        direction: FC,
        disabled: zC,
        onTurn: IC
      } = CC;
      const {
        t: wC
      } = (0, vC.D)();
      return (0, dC.jsx)("div", {
        className: nC()("PlotsJournalArrow", FC),
        children: (0, dC.jsx)(QI.h, {
          disabled: zC,
          ariaLabel: wC("Forward" === FC ? "plotsGame:journalNextPage" : "plotsGame:journalPreviousPage"),
          onClick: () => {
            IC(FC)
          },
          children: (0, dC.jsx)(tC.d, {
            name: "angle-up"
          })
        })
      })
    }
    var XI = zC(6497);
    const mI = {
      small: "plotsGame:journalTierSmall",
      medium: "plotsGame:journalTierMedium",
      large: "plotsGame:journalTierLarge"
    };

    function LI(CC) {
      let {
        page: FC,
        building: zC,
        onBuild: IC,
        onPutAway: wC
      } = CC;
      const {
        t: cC
      } = (0, vC.D)(), {
        displayName: gC,
        tier: yC
      } = OC(FC.id), kC = pF(FC.id, 0).cells.length, GC = "locked" === FC.state, pC = zC ? QI.h : QI.q;
      return (0, dC.jsxs)("article", {
        className: nC()("PlotsJournalPage", {
          Locked: GC
        }),
        children: [(0, dC.jsx)("h3", {
          className: "PlotsJournalPageName",
          children: cC(gC.translationKey)
        }), (0, dC.jsxs)("div", {
          className: "PlotsJournalPageMeta",
          children: [cC(mI[yC]), " \xb7 ", cC("plotsGame:journalBlocks", {
            blocks: String(kC)
          })]
        }), (0, dC.jsxs)("div", {
          className: "PlotsJournalSketch",
          children: [RC.map((CC => (0, dC.jsx)("img", {
            className: nC()({
              Shown: CC === FC.id
            }),
            src: qI[CC],
            alt: "",
            draggable: !1
          }, CC))), "completed" === FC.state && (0, dC.jsx)("span", {
            className: "PlotsJournalStamp",
            children: cC("plotsGame:journalBuilt")
          }), GC && (0, dC.jsx)("span", {
            className: "PlotsJournalLock",
            children: (0, dC.jsx)(tC.d, {
              name: "lock"
            })
          })]
        }), null !== FC.note && (0, dC.jsx)("p", {
          className: "PlotsJournalNote",
          children: cC(FC.note)
        }), (0, dC.jsxs)("div", {
          className: "PlotsJournalPageAction",
          children: ["locked" === FC.state && (0, dC.jsx)("p", {
            className: "PlotsJournalHint",
            children: cC("plotsGame:journalLocked", {
              name: cC(OC(FC.unlockedBy).displayName.translationKey)
            })
          }), FC.active && (0, dC.jsxs)(dC.Fragment, {
            children: [(0, dC.jsx)("p", {
              className: "PlotsJournalHint Building",
              children: cC("plotsGame:journalBuilding")
            }), (0, dC.jsx)(QI.k, {
              onClick: wC,
              children: cC("plotsGame:journalPutAway")
            })]
          }), !GC && !FC.active && (0, dC.jsx)(pC, {
            onClick: () => {
              IC(FC.id)
            },
            children: cC("plotsGame:placementBuild")
          })]
        })]
      })
    }

    function lI(CC) {
      let {
        className: FC,
        page: zC,
        hidden: IC,
        building: wC,
        journal: gC
      } = CC;
      const yC = (0, cC.useRef)(null);
      return (0, XI.b)(yC, IC), (0, dC.jsxs)("div", {
        ref: yC,
        className: nC()("PlotsJournalSide", FC),
        children: [void 0 !== zC && (0, dC.jsx)(LI, {
          page: zC,
          building: wC,
          onBuild: gC.build,
          onPutAway: gC.putAway
        }), void 0 === zC && (0, dC.jsx)("div", {
          className: "PlotsJournalPage"
        })]
      })
    }
    var eI = zC(2707);

    function sI(CC, FC) {
      return Math.abs(CC) > 8 && Math.abs(CC) > Math.abs(FC)
    }

    function jI(CC, FC, zC, IC) {
      return (CC < 0 ? zC : IC) ? mz.e.clampAbs(CC, FC) : Math.sign(CC) * FC * (1 - 1 / (.55 * Math.abs(CC) / FC + 1))
    }

    function KI(CC, FC, zC, IC) {
      return (CC < 0 ? zC : IC) ? CC : Math.sign(CC) * FC * (1 / (1 - Math.min(Math.abs(CC) / FC, .99)) - 1) / .55
    }

    function YI(CC, FC, zC, IC, wC) {
      if (Math.abs(FC) >= .3 ? Math.sign(FC) !== Math.sign(CC) : Math.abs(CC) < .5 * zC) return null;
      const cC = CC < 0 ? "Forward" : "Back";
      return ("Forward" === cC ? IC : wC) ? cC : null
    }

    function rI(CC) {
      return Math.cos((0, eI.g)(CC))
    }

    function AI(CC) {
      return (0, eI.n)(Math.acos(mz.e.clamp(CC, -1, 1)))
    }

    function oI(CC, FC, zC, IC) {
      const wC = zC * rI("Forward" === CC ? 0 : IC) + FC;
      return mz.e.clamp(AI(wC / zC), 0, IC)
    }

    function Cw(CC, FC, zC, IC) {
      return zC * (rI(FC) - rI("Forward" === CC ? 0 : IC))
    }

    function Fw(CC, FC, zC, IC, wC) {
      const cC = Math.abs(FC - CC),
        gC = (0, eI.n)(wC / (zC * Math.abs(Math.sin((0, eI.g)(CC))))),
        yC = 450 * Math.min(1, cC / IC),
        kC = gC > 0 ? 3 * cC / gC : 1 / 0;
      return Math.round(Math.max(120, Math.min(yC, kC)))
    }
    class zw {
      constructor() {
        this.samples = []
      }
      add(CC, FC) {
        for (this.samples.push({
            x: CC,
            at: FC
          }); FC - this.samples[0].at > 100;) this.samples.shift()
      }
      get() {
        const CC = this.samples[0],
          FC = this.samples[this.samples.length - 1];
        return FC.at > CC.at ? (FC.x - CC.x) / (FC.at - CC.at) : 0
      }
    }
    var Iw = zC(3872);

    function ww(CC) {
      return AI(new DOMMatrixReadOnly(getComputedStyle(CC).transform).m11)
    }

    function gw(CC, FC) {
      CC.style.transform = `rotateY(${-FC}deg)`, CC.classList.add("Turning")
    }

    function yw(CC, FC, zC) {
      const [IC, wC] = (0, cC.useState)(zC), gC = (0, cC.useRef)(null), yC = (0, cC.useRef)(null), kC = (0, cC.useRef)({
        Forward: null,
        Back: null
      }), GC = FC ? 2 : 1, vC = FC ? 180 : 90, pC = IC - IC % GC, nC = pC > 0, MC = pC + GC < CC, NC = (0, cC.useCallback)((() => {
        const CC = yC.current;
        return null === CC ? pC : (yC.current = null, CC.animation.cancel(), (FC = kC.current[CC.direction]).style.transform = "", FC.classList.remove("Turning"), null === CC.next ? pC : (wC(CC.next), CC.next));
        var FC
      }), [pC]), iC = (0, cC.useCallback)(((CC, FC, zC, IC) => {
        const wC = kC.current[CC],
          cC = ww(wC),
          gC = FC === ("Forward" === CC) ? vC : 0;
        gw(wC, gC);
        const pC = wC.animate([{
          transform: `rotateY(${-cC}deg)`
        }, {
          transform: `rotateY(${-gC}deg)`
        }], {
          duration: (0, Iw.b)() ? 0 : Fw(cC, gC, wC.offsetWidth, vC, gC > cC ? -zC : zC),
          easing: "cubic-bezier(0.25, 0.75, 0.5, 1)"
        });
        yC.current = {
          direction: CC,
          animation: pC,
          next: FC ? IC + ("Forward" === CC ? GC : -GC) : null
        }, pC.onfinish = () => {
          var CC;
          (null === (CC = yC.current) || void 0 === CC ? void 0 : CC.animation) === pC && NC()
        }
      }), [GC, vC, NC]), tC = (0, cC.useCallback)((FC => {
        if (null !== gC.current) return;
        const zC = NC();
        ("Forward" === FC ? zC + GC < CC : zC > 0) && iC(FC, !0, 0, zC)
      }), [NC, iC, GC, CC]);
      (0, cC.useEffect)((() => () => {
        var CC;
        null === (CC = yC.current) || void 0 === CC || CC.animation.cancel()
      }), []), (0, cC.useEffect)((() => {
        const CC = CC => {
          var FC;
          CC.pointerId !== (null === (FC = gC.current) || void 0 === FC ? void 0 : FC.pointerId) || gC.current.following || (gC.current = null)
        };
        return window.addEventListener("pointerup", CC), () => {
          window.removeEventListener("pointerup", CC)
        }
      }), []);
      const JC = (CC, FC, zC) => {
          const IC = jI(CC.base + zC, GC * CC.width, MC, nC);
          return "Forward" === FC ? Math.min(IC, 0) : Math.max(IC, 0)
        },
        fC = (CC, FC) => {
          const zC = gC.current;
          if (gC.current = null, null === zC.direction) return;
          zC.speed.add(CC, FC);
          const IC = zC.speed.get(),
            wC = JC(zC, zC.direction, CC - zC.x);
          iC(zC.direction, null !== YI(wC, IC, GC * zC.width, MC, nC), IC, pC)
        };
      return {
        first: pC,
        step: GC,
        canGoBack: nC,
        canGoForward: MC,
        turnPage: tC,
        leaves: kC,
        pagesHandlers: {
          onPointerDown: CC => {
            var FC;
            if (!CC.isPrimary || 0 !== CC.button || null !== yC.current && null !== CC.target.closest("button")) return;
            const zC = new zw;
            zC.add(CC.clientX, CC.timeStamp);
            const IC = kC.current.Forward.offsetWidth,
              wC = yC.current;
            yC.current = null;
            let cC = 0;
            if (null !== wC) {
              const FC = kC.current[wC.direction],
                zC = ww(FC);
              wC.animation.cancel(), gw(FC, zC), cC = KI(Cw(wC.direction, zC, IC, vC), GC * IC, MC, nC), CC.currentTarget.setPointerCapture(CC.pointerId)
            }
            gC.current = {
              pointerId: CC.pointerId,
              x: CC.clientX,
              y: CC.clientY,
              base: cC,
              width: IC,
              following: null !== wC,
              direction: null !== (FC = null === wC || void 0 === wC ? void 0 : wC.direction) && void 0 !== FC ? FC : null,
              speed: zC
            }
          },
          onPointerMove: CC => {
            const FC = gC.current;
            if (null === FC || CC.pointerId !== FC.pointerId) return;
            if (0 === CC.buttons) return void fC(CC.clientX, CC.timeStamp);
            const zC = CC.clientX - FC.x;
            !FC.following && sI(zC, CC.clientY - FC.y) && (FC.following = !0, FC.direction = zC < 0 ? "Forward" : "Back", CC.currentTarget.setPointerCapture(CC.pointerId)), null !== FC.direction && (FC.speed.add(CC.clientX, CC.timeStamp), gw(kC.current[FC.direction], oI(FC.direction, JC(FC, FC.direction, zC), FC.width, vC)))
          },
          onPointerUp: CC => {
            var FC;
            CC.pointerId === (null === (FC = gC.current) || void 0 === FC ? void 0 : FC.pointerId) && fC(CC.clientX, CC.timeStamp)
          },
          onPointerCancel: CC => {
            const FC = gC.current;
            CC.pointerId === (null === FC || void 0 === FC ? void 0 : FC.pointerId) && (gC.current = null, null !== FC.direction && iC(FC.direction, !1, 0, pC))
          }
        }
      }
    }

    function kw(CC, FC) {
      return CC > FC && CC >= 600
    }

    function Gw(CC) {
      let {
        journal: FC,
        hud: zC,
        guide: IC
      } = CC;
      const {
        t: wC
      } = (0, vC.D)(), yC = (0, kC.g)(uC, FC.getPages()), GC = (0, kC.g)(fF, zC.getGuide()), pC = yC.find((CC => CC.active)), MC = (NC = GC, iC = void 0 === pC ? null : pC.id, "active" === NC[0] && null === iC);
      var NC, iC;
      const tC = (0, uI.q)(kw),
        {
          first: JC,
          step: fC,
          canGoBack: PC,
          canGoForward: WC,
          turnPage: VC,
          leaves: aC,
          pagesHandlers: HC
        } = yw(yC.length, tC, (() => DC(yC)));
      (0, cC.useEffect)((() => {
        FC.onOpened()
      }), [FC]), (0, UC.c)((CC => !MC && ("ArrowLeft" === CC.code || "ArrowRight" === CC.code) && !(0, SC.isTypingInInput)()), (CC => {
        CC.stopPropagation(), VC("ArrowLeft" === CC.code ? "Back" : "Forward")
      }));
      const RC = void 0 !== pC,
        OC = (CC, zC, IC) => (0, dC.jsx)(lI, {
          className: CC,
          page: zC >= 0 && zC < yC.length ? yC[zC] : void 0,
          hidden: IC,
          building: RC,
          journal: FC
        });
      return (0, dC.jsx)(DI.e, {
        close: gC.o,
        togglePointerLock: !1,
        className: "PlotsJournalOverlay",
        closeClassnameList: ["PlotsJournal", "PlotsJournalArrow"],
        children: (0, dC.jsxs)("section", {
          className: nC()("PlotsJournal", {
            Spread: tC
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": wC("plotsGame:journalTitle"),
          children: [(0, dC.jsx)(QI.m, {
            className: "PlotsJournalClose",
            onClick: gC.o
          }), "active" === GC[0] && (0, dC.jsx)(HF, {
            className: "PlotsJournalGuideSkip",
            onSkip: IC.skip
          }), MC && (0, dC.jsx)(TI, {
            onBuild: FC.build
          }), !MC && (0, dC.jsx)(BI, {
            direction: "Back",
            disabled: !PC,
            onTurn: VC
          }), (0, dC.jsx)("div", {
            hidden: MC,
            className: "PlotsJournalBookPages",
            ...HC,
            children: (0, dC.jsxs)("div", {
              className: "PlotsJournalSheet",
              children: [tC && OC("Left", JC - 2, !0), OC("Right", JC + 2 * fC - 1, !0), (0, dC.jsxs)("div", {
                ref: CC => {
                  aC.current.Back = CC
                },
                className: "PlotsJournalLeaf Back",
                children: [OC("Recto", JC - 1, !0), tC && OC("Verso", JC, !1)]
              }), (0, dC.jsxs)("div", {
                ref: CC => {
                  aC.current.Forward = CC
                },
                className: "PlotsJournalLeaf Forward",
                children: [OC("Recto", JC + fC - 1, !1), tC && OC("Verso", JC + fC, !0)]
              })]
            })
          }), !MC && (0, dC.jsx)(BI, {
            direction: "Forward",
            disabled: !WC,
            onTurn: VC
          })]
        })
      })
    }

    function vw(CC, FC, zC, IC, wC) {
      const cC = Math.hypot(...FC.dir);
      if (!Number.isFinite(cC) || 0 === cC) return -1;
      const {
        from: gC,
        reach: yC,
        solid: kC
      } = FC, GC = [FC.dir[0] / cC, FC.dir[1] / cC, FC.dir[2] / cC], vC = null === kC ? yC : Math.min(yC, pw(gC, GC, kC) + .75);
      let pC = -1,
        nC = 1 / 0,
        MC = 1 / 0;
      for (let NC = 0; NC < CC.length; NC += 4) {
        const FC = [CC[NC], CC[NC + 1], CC[NC + 2]],
          cC = wC(NC) ? yC : vC;
        let kC = -1,
          iC = nw(gC, GC, FC);
        if (iC > cC) {
          const CC = [FC[0] + .5 - gC[0], FC[1] + .5 - gC[1], FC[2] + .5 - gC[2]];
          if (iC = CC[0] * GC[0] + CC[1] * GC[1] + CC[2] * GC[2], iC <= 0 || iC > cC) continue;
          if (kC = Math.hypot(CC[0] - iC * GC[0], CC[1] - iC * GC[1], CC[2] - iC * GC[2]), kC > .7 || !IC(NC)) continue
        }(kC < nC || kC === nC && iC < MC) && zC(NC) && (pC = NC, nC = kC, MC = iC)
      }
      return pC
    }

    function pw(CC, FC, zC) {
      const IC = nw(CC, FC, zC);
      return IC !== 1 / 0 ? IC : (zC[0] + .5 - CC[0]) * FC[0] + (zC[1] + .5 - CC[1]) * FC[1] + (zC[2] + .5 - CC[2]) * FC[2]
    }

    function nw(CC, FC, zC) {
      let IC = 0,
        wC = 1 / 0;
      for (let cC = 0; cC < 3; cC++) {
        const gC = zC[cC] - CC[cC];
        if (0 === FC[cC]) {
          if (gC > 0 || gC + 1 < 0) return 1 / 0;
          continue
        }
        const yC = gC / FC[cC],
          kC = (gC + 1) / FC[cC];
        IC = Math.max(IC, Math.min(yC, kC)), wC = Math.min(wC, Math.max(yC, kC))
      }
      return IC <= wC ? IC : 1 / 0
    }
    var Mw = zC(43319),
      Nw = zC(65934),
      iw = zC(65940);
    const tw = [1, 1, 1];
    class Jw {
      constructor(CC) {
        this.api = CC, this.meshes = null, this.shown = null
      }
      show(CC) {
        if (!(0, Mw.i)(CC, this.shown))
          if (this.shown = null === CC ? null : [CC[0], CC[1], CC[2]], null !== this.meshes)
            for (const FC of this.meshes) this.api.setGameMesh(FC, null === CC ? {
              visible: !1
            } : {
              anchor: CC,
              visible: !0
            });
          else if (null !== CC) {
          const FC = [Nw.f, Nw.f, Nw.f, 0, 0, 0];
          this.meshes = [this.build([FC], Nw.j, CC), this.build((0, Nw.c)(), Nw.r, CC)]
        }
      }
      dispose() {
        for (const FC of null !== (CC = this.meshes) && void 0 !== CC ? CC : []) {
          var CC;
          this.api.disposeGameMesh(FC)
        }
        this.meshes = null, this.shown = null
      }
      build(CC, FC, zC) {
        return (0, iw.s)(this.api, CC, {
          rgb: tw,
          alpha: FC,
          onTop: !0
        }, zC)
      }
    }

    function fw(CC, FC) {
      const zC = wI.j.YN / 2;
      return CC[0] < FC[0] + zC && CC[0] + 1 > FC[0] - zC && CC[1] < FC[1] + wI.j.rN && CC[1] + 1 > FC[1] && CC[2] < FC[2] + zC && CC[2] + 1 > FC[2] - zC
    }

    function Uw(CC, FC, zC, IC, wC, cC, gC) {
      const yC = CC.Zq(FC),
        kC = null === yC || null === CC.blockNameToBlockId(yC.name, !0) ? null : yC.name,
        GC = CC.getPositionView(FC),
        {
          origin: vC,
          direction: pC
        } = CC.getActionRay(),
        nC = vw(IC, {
          from: vC,
          dir: pC,
          reach: Sw(CC, FC),
          solid: zC
        }, (FC => {
          const zC = [IC[FC], IC[FC + 1], IC[FC + 2]];
          return !oz(wC[IC[FC + 3]], CC.getBlockId(...zC)) && !gC.has(zC.join()) && CC.isBlockInLoadedChunk(...zC) && !fw(zC, GC)
        }), (CC => null === kC || kC === FI(wC[IC[CC + 3]])), (CC => null !== cC && IC[CC] === cC[0] && IC[CC + 1] === cC[1] && IC[CC + 2] === cC[2]));
      return -1 === nC ? null : [IC[nC], IC[nC + 1], IC[nC + 2]]
    }

    function Sw(CC, FC) {
      return CC.getClientOption(FC, "blockReach") + 1
    }

    function Pw(CC, FC, zC, IC, wC, cC) {
      let gC = -1,
        yC = -1,
        kC = 1 / 0;
      for (let GC = 0; GC < CC.length; GC += FC) {
        const FC = (cC(GC) ? 2 : 0) + (IC(GC) ? 1 : 0);
        if (FC < yC || wC(GC)) continue;
        const vC = (CC[GC] + .5 - zC[0]) ** 2 + (CC[GC + 1] + .5 - zC[1]) ** 2 + (CC[GC + 2] + .5 - zC[2]) ** 2;
        (FC > yC || vC < kC) && (gC = GC, yC = FC, kC = vC)
      }
      return gC
    }

    function Ww(CC, FC, zC) {
      return (FC[0] + .5 - CC[0]) ** 2 + (FC[1] + .5 - CC[1]) ** 2 + (FC[2] + .5 - CC[2]) ** 2 <= zC ** 2
    }
    class Vw {
      constructor(CC, FC, zC) {
        this.api = CC, this.localPlayerId = FC, this.foreseen = zC, this.cells = [], this.playerCells = [], this.next = null
      }
      get() {
        return this.next
      }
      setCells(CC) {
        this.cells = CC
      }
      playerMoved() {
        return aw(this.api.getPositionView(this.localPlayerId)).some(((CC, FC) => CC !== this.playerCells[FC]))
      }
      Ii(CC) {
        const FC = this.api.getPositionView(this.localPlayerId);
        return this.playerCells.splice(0, 1 / 0, ...aw(FC)), this.next = this.pickFrom(null === CC ? [FC[0], FC[1] + 1, FC[2]] : (0, Mw.e)(CC), (() => !1)), this.next
      }
      pickFrom(CC, FC) {
        const zC = this.api.getPositionView(this.localPlayerId),
          IC = [zC[0], zC[1] + wI.j.rN * wI.j.playerEyeToHeightRatio, zC[2]],
          wC = Sw(this.api, this.localPlayerId),
          {
            cells: cC
          } = this,
          gC = CC => [cC[CC], cC[CC + 1], cC[CC + 2]],
          yC = Pw(cC, 4, CC, (CC => 1 === cC[CC + 3]), (CC => {
            const IC = gC(CC);
            return fw(IC, zC) || this.foreseen.has(IC.join()) || FC(IC)
          }), (CC => Ww(IC, gC(CC), wC)));
        return -1 === yC ? null : gC(yC)
      }
    }

    function aw(CC) {
      let [FC, zC, IC] = CC;
      const wC = wI.j.YN / 2;
      return [Math.floor(FC), Math.floor(zC), Math.floor(IC), Math.floor(FC - wC), Math.floor(FC + wC), Math.floor(zC + wI.j.rN), Math.floor(IC - wC), Math.floor(IC + wC)]
    }
    class Hw {
      constructor(CC, FC, zC) {
        this.api = CC, this.localPlayerId = FC, this.pickNext = zC, this.turning = null, this.pending = null, this.lastFillMs = -1 / 0, this.tap = null, this.heading = [0, 1]
      }
      look(CC) {
        const [FC, , zC] = CC.cameraDirection, IC = Math.hypot(FC, zC);
        IC > .001 && (this.heading = [FC / IC, zC / IC])
      }
      tapped(CC, FC, zC) {
        const IC = Sw(this.api, this.localPlayerId),
          {
            origin: wC,
            direction: cC
          } = this.api.getActionRay(),
          gC = [...wC],
          yC = [
            [gC, [gC[0] + cC[0] * IC, gC[1] + cC[1] * IC, gC[2] + cC[2] * IC]]
          ];
        null !== CC && yC.push([gC, (0, Mw.e)(CC)]), this.tap = {
          lines: yC,
          next: FC,
          ms: zC
        }
      }
      filled(CC, FC) {
        this.tap = null, this.turnFrom(CC, FC), this.retry(FC)
      }
      arrived(CC, FC) {
        const {
          tap: zC
        } = this;
        if (null === zC || FC - zC.ms > 1500) return null;
        const IC = (0, Mw.e)(CC);
        return (0, Mw.i)(zC.next, CC) || zC.lines.some((CC => {
          let [FC, zC] = CC;
          return Rw(IC, FC, zC) <= .9
        })) ? (this.tap = null, this.turnFrom(CC, FC), zC.ms) : null
      }
      turnFrom(CC, FC) {
        this.pending = {
          from: CC,
          ms: FC,
          turnMs: Math.max(50, Math.min(250, FC - this.lastFillMs))
        }, this.lastFillMs = FC
      }
      retry(CC) {
        const {
          pending: FC
        } = this;
        if (null === FC) return;
        if (CC - FC.ms > 1500) return void(this.pending = null);
        const zC = this.pickNext((0, Mw.e)(FC.from), (CC => (0, Mw.i)(CC, FC.from)));
        if (null === zC) return;
        this.pending = null;
        const {
          turning: IC
        } = this;
        if (null !== IC && CC < IC.endMs && (0, Mw.i)(IC.to, zC)) return;
        const wC = this.api.getActionRay().origin,
          cC = [zC[0] + .5 - wC[0], zC[1] + .5 - wC[1], zC[2] + .5 - wC[2]],
          gC = Math.hypot(cC[0], cC[2]);
        if (gC < .3) {
          const CC = Math.max(gC, .001);
          cC[0] = this.heading[0] * CC, cC[2] = this.heading[1] * CC
        }
        this.api.turnCamera(cC, FC.turnMs), this.turning = {
          to: zC,
          endMs: CC + FC.turnMs
        }
      }
    }

    function Rw(CC, FC, zC) {
      const IC = [zC[0] - FC[0], zC[1] - FC[1], zC[2] - FC[2]],
        wC = [CC[0] - FC[0], CC[1] - FC[1], CC[2] - FC[2]],
        cC = IC[0] ** 2 + IC[1] ** 2 + IC[2] ** 2,
        gC = 0 === cC ? 0 : Math.min(1, Math.max(0, (wC[0] * IC[0] + wC[1] * IC[1] + wC[2] * IC[2]) / cC));
      return Math.hypot(wC[0] - IC[0] * gC, wC[1] - IC[1] * gC, wC[2] - IC[2] * gC)
    }
    class Ow {
      constructor(CC, FC, zC, IC) {
        this.api = CC, this.localPlayerId = FC, this.juice = zC, this.tracker = IC, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this.lastFilled = null, this.lastSeenFilled = null, this.aimed = null, this.altMs = null, this.pressFilled = !1, this.foreseen = new Map, this.turn = void 0, this.nextCell = void 0, this.chunkWatch = void 0, this.meshes = void 0, this.outline = void 0, this.chunkWatch = new cI(CC), this.meshes = new gI.l(CC), this.outline = new Jw(CC), this.nextCell = new Vw(CC, FC, this.foreseen), this.turn = new Hw(CC, FC, ((CC, FC) => this.nextCell.pickFrom(CC, FC)))
      }
      Mn(CC) {
        const FC = "active" === CC[0] ? `${CC[1]}|${CC[3]}|${CC[4]}|${CC[5]}|${CC[6]}` : "";
        if ("active" !== CC[0]) "built" === CC[0] && "" !== this.blueprint && this.finishLayer(1 / 0), this.ghostCells = [], this.palette = [], this.occupiedCells = [];
        else {
          const [, , , , , , , zC, IC, wC, cC] = CC;
          FC !== this.blueprint ? (this.layerCells.clear(), this.topLayerY = zC) : zC === this.layerY ? this.burstUnlisted(IC) : zC > this.layerY && this.finishLayer(zC), this.layerY = zC, this.layerCells.has(zC) || this.layerCells.set(zC, IC.filter(bw)), this.ghostCells = IC, this.palette = wC, this.occupiedCells = cC
        }
        FC !== this.blueprint && (this.tracker.show("active" === CC[0] && CC[2] ? {
          id: CC[1],
          y: CC[4]
        } : null), this.blueprint = FC, this.open.clear(), this.foreseen.clear(), this.lastFilled = null, this.lastSeenFilled = null), this.blockIds = this.palette.map((CC => this.api.blockNameToBlockId(CC))), this.chunkWatch.watch([...this.ghostCells.filter(bw), ...this.occupiedCells]), this.refresh()
      }
      finishLayer(CC) {
        this.burstUnlisted([]), CC > this.topLayerY && (this.juice.layerDone(this.layerCells.get(this.topLayerY)), this.topLayerY = CC)
      }
      tn() {
        if (this.chunkWatch.changed()) return void this.refresh();
        const CC = performance.now();
        let FC = !1;
        for (const [IC, wC] of this.foreseen) {
          var zC;
          if (CC - wC > 1e3) this.foreseen.delete(IC), FC = !0, (null === (zC = this.lastFilled) || void 0 === zC ? void 0 : zC.join()) === IC && (this.lastFilled = this.lastSeenFilled)
        }(FC || this.nextCell.playerMoved()) && this.showNext()
      }
      dispose() {
        this.meshes.dispose(), this.outline.dispose()
      }
      burstUnlisted(CC) {
        const FC = new Set;
        for (let wC = 0; wC < CC.length; wC += 4) FC.add(`${CC[wC]},${CC[wC+1]},${CC[wC+2]}`);
        const zC = [],
          {
            ghostCells: IC
          } = this;
        for (let wC = 0; wC < IC.length; wC += 4) {
          const CC = `${IC[wC]},${IC[wC+1]},${IC[wC+2]}`;
          !FC.has(CC) && this.open.delete(CC) && zC.push(this.filledCell(wC))
        }
        this.burst(zC)
      }
      refresh() {
        const {
          ghostCells: CC,
          palette: FC,
          occupiedCells: zC
        } = this, IC = new gI.j, wC = new Set, cC = [], gC = [];
        let yC = 0;
        for (let kC = 0; kC < CC.length; kC += 4) {
          const [zC, GC, vC, pC] = [CC[kC], CC[kC + 1], CC[kC + 2], CC[kC + 3]], nC = this.api.getBlockId(zC, GC, vC), MC = `${zC},${GC},${vC}`, NC = oz(this.blockIds[pC], nC);
          !NC && CI(nC) ? IC.add(zC, GC, vC, zI(FC[pC]), gI.h, (0, II.f)(FC[pC])) : NC ? this.open.has(MC) && cC.push(this.filledCell(kC)) : IC.add(zC, GC, vC, gI.g, gI.d), NC || yC++, !NC && this.api.isBlockInLoadedChunk(zC, GC, vC) && (wC.add(MC), gC.push(zC, GC, vC, CI(nC) ? 0 : 1))
        }
        this.open = wC, this.nextCell.setCells(gC), this.tracker.update(this.layerY, this.topLayerY, yC);
        for (let kC = 0; kC < zC.length; kC += 3) {
          const [CC, FC, wC] = [zC[kC], zC[kC + 1], zC[kC + 2]];
          CI(this.api.getBlockId(CC, FC, wC)) || IC.add(CC, FC, wC, gI.g, gI.d)
        }
        this.meshes.show(IC.toArray()), this.burst(cC), this.showNext(), this.turn.retry(performance.now())
      }
      burst(CC) {
        const FC = performance.now(),
          zC = [];
        for (const [wC, cC, gC] of CC) {
          const CC = [wC, cC, gC];
          this.lastSeenFilled = CC, this.foreseen.delete(CC.join()) || zC.push(CC)
        }
        const IC = this.isHolding(FC);
        for (const wC of zC) {
          if (this.lastFilled = wC, IC && this.pressFilled) {
            this.turn.filled(wC, FC);
            continue
          }
          const CC = this.turn.arrived(wC, FC);
          if (null !== CC) {
            this.pressFilled = IC;
            for (const [FC, zC] of this.foreseen) zC <= CC && this.foreseen.delete(FC)
          }
        }
        this.juice.filled(CC)
      }
      showNext() {
        var CC;
        this.outline.show(null !== (CC = this.aimed) && void 0 !== CC ? CC : this.nextCell.Ii(this.lastFilled))
      }
      afterRender(CC) {
        var FC;
        this.turn.look(CC);
        const zC = this.api.getTargetedBlock();
        this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === zC ? null : zC.position), this.outline.show(null !== (FC = this.aimed) && void 0 !== FC ? FC : this.nextCell.get())
      }
      isHolding(CC) {
        return null !== this.altMs && CC - this.altMs <= 500
      }
      attemptAltAction(CC) {
        const FC = performance.now();
        if (this.isHolding(FC) || (this.pressFilled = !1), this.altMs = FC, this.pressFilled) return "preventPlacement";
        const zC = this.findAimed(CC);
        if (null !== zC) return this.foreseen.set(zC.join(), FC), this.lastFilled = zC, this.aimed = null, this.showNext(), this.turn.filled(zC, FC), this.pressFilled = !0, "preventPlacement";
        {
          const zC = this.nextCell.get();
          null !== zC && this.turn.tapped(CC, zC, FC)
        }
      }
      holdPressOnEntity() {
        const CC = performance.now();
        this.pressFilled && this.isHolding(CC) && (this.altMs = CC)
      }
      findAimed(CC) {
        return Uw(this.api, this.localPlayerId, CC, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
      }
      endPress() {
        this.altMs = null, this.pressFilled = !1
      }
      filledCell(CC) {
        const {
          ghostCells: FC
        } = this, [zC, IC, wC] = zI(this.palette[FC[CC + 3]]);
        return [FC[CC], FC[CC + 1], FC[CC + 2], zC, IC, wC]
      }
    }

    function bw(CC, FC) {
      return FC % 4 !== 3
    }
    class xw {
      constructor(CC) {
        this.api = CC, this.sent = !1
      }
      tn() {
        this.sent || yC.b.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendMessageToServer("plotsEntered", null))
      }
    }
    var Zw = zC(4830),
      Ew = zC(65908);

    function Qw(CC, FC, zC) {
      const IC = [255 * CC, 255 * FC, 255 * zC],
        [wC, cC, gC] = IC.map((CC => CC + .4 * (255 - CC)));
      return {
        texture: "square_particle",
        capacity: 48,
        minLifeTime: .3 / Ew.b,
        maxLifeTime: .55 / Ew.b,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        gravity: [0, -14 * Ew.b * Ew.b, 0],
        colorGradients: [{
          timeFraction: 0,
          minColor: [...IC, 1],
          maxColor: [wC, cC, gC, 1]
        }, {
          timeFraction: 1,
          minColor: [...IC, 0],
          maxColor: [wC, cC, gC, 0]
        }],
        blendMode: Zw.e.Standard
      }
    }
    const Dw = {
      texture: "glint",
      mipmaps: !1,
      capacity: 96,
      minLifeTime: .5 / Ew.b,
      maxLifeTime: .9 / Ew.b,
      minSize: .15,
      maxSize: .3,
      minEmitPower: 1,
      maxEmitPower: 1,
      emitRate: 0,
      gravity: [0, 2 * Ew.b * Ew.b, 0],
      colorGradients: [{
        timeFraction: 0,
        minColor: [255, 224, 97, 1],
        maxColor: [255, 166, 38, 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }],
      blendMode: Zw.e.OneOne
    };
    class uw {
      constructor(CC, FC) {
        this.api = CC, this.localPlayerId = FC, this.chips = new Map, this.sparkles = null, this.points = new Float32Array(384)
      }
      filled(CC) {
        if (this.api.particlesEnabled())
          for (const [FC, zC, IC, wC, cC, gC] of CC.slice(0, 3)) {
            const CC = `${wC},${cC},${gC}`;
            let yC = this.chips.get(CC);
            void 0 === yC && (yC = this.api.createParticles(Qw(wC, cC, gC), {
              pos: [FC + .5, zC + .5, IC + .5]
            }), this.chips.set(CC, yC));
            for (let FC = 0; FC < 8; FC++) this.setPoint(FC, .9 * (Math.random() - .5), .9 * (Math.random() - .5), .9 * (Math.random() - .5), 1.5 + 1.5 * Math.random());
            yC.emitPoints([FC + .5, zC + .5, IC + .5], this.points, 8)
          }
      }
      layerDone(CC) {
        this.api.playSound(this.localPlayerId, "magicAccent2", .7, 1.1);
        const FC = CC.length / 3;
        if (0 === FC || !this.api.particlesEnabled()) return;
        const zC = Math.min(FC, 48),
          [IC, wC, cC] = [CC[0] + .5, CC[1] + 1, CC[2] + .5];
        let gC = 0;
        for (let yC = 0; yC < zC; yC++) {
          const kC = 3 * Math.floor(yC * FC / zC);
          for (let FC = 0; FC < 2; FC++) this.setPoint(gC++, CC[kC] + Math.random() - IC, CC[kC + 1] + 1 - wC, CC[kC + 2] + Math.random() - cC, .6 + .8 * Math.random())
        }
        this.sparkles ??= this.api.createParticles(Dw, {
          pos: [IC, wC, cC]
        }), this.sparkles.emitPoints([IC, wC, cC], this.points, gC)
      }
      dispose() {
        var CC;
        for (const FC of this.chips.values()) FC.stop();
        this.chips.clear(), null === (CC = this.sparkles) || void 0 === CC || CC.stop(), this.sparkles = null
      }
      setPoint(CC, FC, zC, IC, wC) {
        const cC = 4 * CC;
        this.points[cC] = FC, this.points[cC + 1] = zC, this.points[cC + 2] = IC, this.points[cC + 3] = wC
      }
    }
    const qw = "SpecialAction1",
      dw = "KeyY",
      hw = "KeyX";

    function Tw(CC) {
      let {
        placement: FC
      } = CC;
      const zC = (0, kC.g)(NI, FC.getView()),
        {
          t: IC
        } = (0, vC.D)(),
        {
          isTouchScreen: wC
        } = (0, yC.q)(["isTouchScreen"]),
        gC = (0, cC.useContext)(WC),
        GC = null !== zC,
        pC = GC && !zC.blocked && !zC.waiting;
      if ((0, UC.c)((CC => GC && !CC.repeat && !(0, SC.isTypingInInput)() && !(0, MC.q)() && !wC), (CC => {
          const zC = Xw(CC.code, FC, pC);
          null !== zC && (CC.stopPropagation(), zC())
        })), !GC) return null;
      let NC = wC ? "plotsGame:placementHintTouch" : "plotsGame:placementHint";
      return zC.blocked ? NC = "plotsGame:placementOffPlot" : zC.toClear > 0 ? NC = "plotsGame:placementClear" : "placeSpot" !== gC.hint && "placeBuild" !== gC.hint || (NC = null), (0, dC.jsx)(iC.e, {
        placement: "bottom",
        children: (0, dC.jsxs)("div", {
          ref: gC.placementCardRef,
          className: "PlotsPlacementCard",
          children: [(0, dC.jsx)("div", {
            className: "PlotsPlacementCardTitle SmallTextBold",
            children: IC(OC(zC.id).displayName.translationKey)
          }), null !== NC && (0, dC.jsx)("div", {
            className: nC()("PlotsPlacementCardHint SmallTextLight", {
              Nudge: zC.refusals > 0
            }),
            children: IC(NC)
          }, zC.refusals), (0, dC.jsxs)("div", {
            className: "PlotsPlacementCardButtons",
            children: [(0, dC.jsxs)(QI.h, {
              onClick: FC.rotate,
              children: [(0, dC.jsx)(Bw, {
                noaAction: qw
              }), IC("plotsGame:placementRotate")]
            }), (0, dC.jsxs)(QI.V, {
              onClick: FC.stop,
              children: [(0, dC.jsx)(Bw, {
                keyCode: hw
              }), IC("general:cancel")]
            }), (0, dC.jsx)("span", {
              ref: gC.buildRef,
              className: nC()("PlotsPlacementBuild", {
                Pulse: "placeBuild" === gC.hint && pC && wC
              }),
              children: (0, dC.jsxs)(QI.q, {
                disabled: !pC,
                onClick: FC.build,
                children: [(0, dC.jsx)(Bw, {
                  keyCode: dw
                }), IC("plotsGame:placementBuild")]
              })
            })]
          })]
        })
      })
    }

    function Bw(CC) {
      return (0, dC.jsx)(fC.b, {
        className: "PlotsPlacementKey",
        ...CC
      })
    }

    function Xw(CC, FC, zC) {
      return CC === hw ? FC.stop : CC === dw ? zC ? FC.build : mw : GC.B[qw].includes(CC) ? FC.rotate : null
    }

    function mw() {}
    var Lw = zC(3819),
      lw = zC(7477),
      ew = zC(2808),
      sw = zC(1628);
    const jw = {
      own: "crown",
      shared: "user-group",
      other: "house"
    };

    function Kw(CC) {
      let {
        hud: FC
      } = CC;
      const zC = (0, kC.g)(JF, FC.getPlot()),
        [IC, wC] = (0, cC.useState)(null),
        gC = (0, lw.bb)(IC);
      if ("none" === zC[0]) return null;
      const [, yC, GC, vC, pC, MC] = zC;
      return (0, dC.jsx)("div", {
        className: nC()("PlotsPlotBannerContainer", {
          Below: gC
        }),
        children: (0, dC.jsx)(Yw, {
          plotX: yC,
          plotZ: GC,
          ownerName: vC,
          ownerId: pC,
          relation: MC,
          plaqueRef: wC
        }, `${yC},${GC}`)
      })
    }

    function Yw(CC) {
      var FC, zC;
      let {
        plotX: IC,
        plotZ: wC,
        ownerName: cC,
        ownerId: gC,
        relation: yC,
        plaqueRef: kC
      } = CC;
      const {
        t: GC
      } = (0, vC.D)(), pC = (0, ew.k)("hiddenPlayerNames"), MC = (0, ew.k)("players"), NC = null === gC ? null : null !== (FC = null === (zC = MC.byId[gC]) || void 0 === zC ? void 0 : zC.cosmetics) && void 0 !== FC ? FC : null, iC = GC("plotsGame:plotBannerCoords", {
        x: IC,
        z: wC
      }), JC = "own" === yC || null !== cC;
      return (0, dC.jsxs)("div", {
        ref: kC,
        className: nC()("PlotsPlotBanner", {
          Own: "own" === yC,
          Shared: "shared" === yC
        }),
        role: "status",
        children: [(0, dC.jsxs)("span", {
          className: nC()("PlotsPlotBannerSeal", {
            Face: null !== NC
          }),
          children: [null !== NC && (0, dC.jsx)(Lw.c, {
            cosmetics: NC
          }), null === NC && (0, dC.jsx)(tC.d, {
            name: jw[yC]
          })]
        }), (0, dC.jsxs)("div", {
          className: "PlotsPlotBannerText",
          children: [(0, dC.jsxs)("div", {
            className: "PlotsPlotBannerTitle SmallTextBold",
            children: ["own" === yC && GC("plotsGame:plotBannerYours"), "own" !== yC && null !== cC && GC("plotsGame:plotBannerOwner", {
              name: (0, sw.f)(cC, pC)
            }), !JC && iC]
          }), JC && (0, dC.jsxs)("div", {
            className: "PlotsPlotBannerCoords SmallTextLight",
            children: [iC, "shared" === yC && (0, dC.jsx)("span", {
              className: "PlotsPlotBannerBadge",
              children: GC("plotsGame:plotBannerShared")
            })]
          })]
        })]
      })
    }
    const rw = function(CC, FC, zC, IC) {
      let {
        localPlayerId: wC
      } = IC;
      const yC = new SF;
      let kC = null,
        GC = null,
        vC = null,
        pC = null,
        nC = null,
        MC = null;
      const NC = [];
      return {
        onCreate: CC => {
          kC = new uw(CC, wC);
          const FC = new tF;
          GC = new Ow(CC, wC, kC, FC), vC = new tI(CC, wC), pC = new qC(CC, vC), nC = new EI(CC, wC, GC.nextCell), MC = new xw(CC), NC.push((0, gC.R)((0, cC.createElement)(OI, {
            hud: yC,
            guide: nC,
            tracker: FC,
            placement: vC
          }, (0, cC.createElement)(Kw, {
            hud: yC
          }), (0, cC.createElement)(TC, {
            journal: pC
          }), (0, cC.createElement)(WI, {
            placement: vC
          }), (0, cC.createElement)(Tw, {
            placement: vC
          })), {
            content: (0, cC.createElement)(Gw, {
              journal: pC,
              hud: yC,
              guide: nC
            })
          }))
        },
        tn: () => {
          MC.tn(), GC.tn(), vC.tn(), pC.tn()
        },
        onPlayerAttemptAltAction: (CC, FC, zC, IC, wC, cC) => {
          if (null !== cC) return void GC.holdPressOnEntity();
          const gC = void 0 === FC ? null : [FC, zC, IC];
          return GC.attemptAltAction(gC)
        },
        onPlayerClickUp: () => {
          GC.endPress()
        },
        onAfterRender: (CC, FC) => {
          vC.afterRender(FC), GC.afterRender(FC), nC.afterRender(FC)
        },
        onClose: () => {
          for (const CC of NC) CC();
          kC.dispose(), GC.dispose(), vC.dispose(), kC = null, GC = null, vC = null, pC = null, nC = null, MC = null
        },
        onReceivedMessageFromServer: (CC, FC) => {
          if ("plotsPlot" === CC) yC.receivePlot(FC);
          else if ("plotsBlueprint" === CC) {
            const CC = FC;
            GC.Mn(CC), vC.Mn(CC)
          } else "plotsJournal" === CC ? pC.Mn(FC) : "plotsJournalOpen" === CC ? pC.openFromServer(FC) : "plotsPreviewEnd" === CC ? vC.endFromServer() : "plotsGuide" === CC ? yC.receiveGuide(FC) : "plotsGuideDone" === CC && yC.receiveGuideDone()
        }
      }
    }
  },
  65908: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => IC,
      e: () => kC,
      g: () => wC
    });
    const IC = 1 / .6;

    function wC(CC, FC, zC) {
      return {
        at: CC,
        colours: [FC, zC],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const cC = {
      kind: "smokePuff"
    };

    function gC(CC, FC) {
      var zC, wC;
      return {
        texture: null !== (zC = CC.texture) && void 0 !== zC ? zC : CC.soft ? cC : "square_particle",
        capacity: FC,
        minLifeTime: CC.life[0] / IC,
        maxLifeTime: CC.life[1] / IC,
        minEmitPower: CC.power[0] * IC,
        maxEmitPower: CC.power[1] * IC,
        minSize: CC.size[0],
        maxSize: CC.size[1],
        emitRate: 0,
        gravity: [0, CC.lift * IC * IC, 0],
        dir1: [-CC.spread, 1, -CC.spread],
        dir2: [CC.spread, 1, CC.spread],
        colorGradients: CC.ramp ? (wC = CC.ramp, wC.map((CC => {
          let {
            at: FC,
            colours: [
              [zC, IC, wC],
              [cC, gC, yC]
            ],
            alpha: kC
          } = CC;
          return {
            timeFraction: FC,
            minColor: [zC, IC, wC, kC],
            maxColor: [cC, gC, yC, kC]
          }
        }))) : yC(CC),
        blendMode: CC.blendMode,
        shrinkFrom: CC.shrinkFrom
      }
    }

    function yC(CC) {
      const [
        [FC, zC, IC],
        [wC, cC, gC]
      ] = CC.colours, [yC, kC] = "number" === typeof CC.alpha ? [CC.alpha, CC.alpha] : CC.alpha, GC = {
        minColor: [FC, zC, IC, yC],
        maxColor: [wC, cC, gC, kC]
      }, vC = [{
        timeFraction: 0,
        ...GC
      }];
      return CC.hold && vC.push({
        timeFraction: CC.hold,
        ...GC
      }), vC.push({
        timeFraction: 1,
        minColor: [FC, zC, IC, 0],
        maxColor: [wC, cC, gC, 0]
      }), vC
    }
    class kC {
      constructor(CC, FC, zC) {
        this.style = CC, this.capacity = FC, this.half = zC, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(CC, FC, zC) {
        var IC;
        let wC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (zC === this.lastFrame) return !1;
        if (this.lastFrame = zC, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const cC = null !== (IC = this.particles) && void 0 !== IC ? IC : this.make(CC, FC, zC);
        return cC && (cC.moveTo(FC, this.half), cC.emit(wC)), !0
      }
      make(CC, FC, zC) {
        if (zC - this.failedFrame < this.retryFrames && zC >= this.failedFrame) return null;
        const IC = CC.createParticles(gC(this.style, this.capacity), {
          pos: FC,
          half: this.half
        });
        return IC.isLive() ? (this.retryFrames = 0, this.particles = IC, IC) : (IC.dispose(), this.failedFrame = zC, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var CC;
        null === (CC = this.particles) || void 0 === CC || CC.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  43600: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => gC,
      e: () => yC,
      f: () => kC
    });
    const IC = new Map,
      wC = [];

    function cC() {
      for (const CC of wC) CC()
    }

    function gC(CC) {
      var FC;
      return IC.set(CC, (null !== (FC = IC.get(CC)) && void 0 !== FC ? FC : 0) + 1), cC(), () => {
        const FC = IC.get(CC) - 1;
        0 === FC ? IC.delete(CC) : IC.set(CC, FC), cC()
      }
    }

    function yC() {
      return [...IC.keys()]
    }

    function kC(CC) {
      wC.push(CC)
    }
  },
  39784: (CC, FC, zC) => {
    zC.d(FC, {
      B: () => RC,
      D: () => qC,
      G: () => dC,
      K: () => hC,
      O: () => uC,
      P: () => TC,
      c: () => kC,
      d: () => xC,
      g: () => yC,
      k: () => DC,
      o: () => OC,
      q: () => WC,
      t: () => QC,
      x: () => EC
    });
    var IC = zC(53);
    const wC = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      cC = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      gC = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      yC = cC.filter((CC => "docsButton" !== CC)),
      kC = gC.filter((CC => "aiHelperButton" !== CC)),
      GC = "codeEditorTutorials",
      vC = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      pC = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let nC = null,
      MC = null;
    const NC = new Set,
      iC = new Set;
    let tC = null;
    const JC = new Set,
      fC = new Set;

    function UC() {
      fC.forEach((CC => {
        CC()
      }))
    }

    function SC() {
      if (!nC) {
        const CC = IC.k.getItem(GC);
        nC = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof CC && null !== CC ? CC : {}
        }
      }
      return nC
    }

    function PC(CC) {
      const FC = SC();
      FC[CC] || (nC = {
        ...FC,
        [CC]: !0
      }, IC.k.setItem(GC, nC))
    }

    function WC(CC) {
      return "docsOverview" === CC ? cC : "aiHelperOverview" === CC ? gC : MC ? wC[MC] : []
    }

    function VC(CC) {
      return ("worldCodeButton" !== CC || !SC().worldCodeIntroShown) && !JC.has(CC)
    }

    function aC(CC) {
      return tC ? tC.name === CC : "welcome" === CC
    }

    function HC(CC) {
      var FC;
      return (null === (FC = tC) || void 0 === FC ? void 0 : FC.name) === CC ? tC.stepsDone : NC
    }

    function RC(CC, FC) {
      if (!aC(CC) || !VC(FC) || HC(CC).has(FC)) return !1;
      if (tC) return !0;
      const zC = vC[FC];
      return zC ? !SC()[zC] || iC.has(FC) : !SC()[pC[CC]]
    }

    function OC(CC) {
      var FC;
      return null !== (FC = WC(CC).find((FC => RC(CC, FC)))) && void 0 !== FC ? FC : null
    }

    function bC(CC) {
      var FC;
      PC(pC[CC]), (null === (FC = tC) || void 0 === FC ? void 0 : FC.name) === CC && (tC = null)
    }

    function xC(CC) {
      const FC = (tC ? [tC.name] : ["welcome", "docsOverview"]).find((FC => OC(FC) === CC));
      if (!FC) return;
      HC(FC).add(CC);
      const zC = vC[CC];
      zC && (PC(zC), tC || iC.add(CC)), null === OC(FC) && bC(FC), UC()
    }

    function ZC(CC, FC) {
      const zC = WC(CC),
        IC = HC(CC);
      for (let wC = zC.indexOf(FC) - 1; wC >= 0; wC--)
        if (IC.has(zC[wC]) && VC(zC[wC])) return zC[wC];
      return null
    }

    function EC(CC, FC) {
      return null !== ZC(CC, FC)
    }

    function QC(CC, FC) {
      const zC = ZC(CC, FC);
      zC && (HC(CC).delete(zC), UC())
    }

    function DC(CC) {
      bC(CC), "welcome" === CC && WC("welcome").forEach((CC => {
        const FC = vC[CC];
        FC && PC(FC)
      })), UC()
    }

    function uC(CC) {
      tC = {
        name: CC,
        stepsDone: new Set
      }, UC()
    }

    function qC() {
      (tC || 0 !== NC.size || 0 !== iC.size) && (tC = null, NC.clear(), iC.clear(), UC())
    }

    function dC(CC, FC) {
      const zC = FC ? CC : MC === CC ? null : MC;
      zC !== MC && (MC = zC, UC())
    }

    function hC(CC, FC) {
      JC.has(CC) === FC && (FC ? JC.delete(CC) : JC.add(CC), UC())
    }

    function TC(CC) {
      return fC.add(CC), () => {
        fC.delete(CC)
      }
    }
  },
  66504: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => gC,
      f: () => pC
    });
    var IC = zC(10683),
      wC = zC(10708),
      cC = zC(10723);
    const gC = [0, 0, 0, 1, 1, 1],
      yC = (0, wC.d)([
        [2, 0, 2, 6, 6, 6]
      ]),
      kC = (0, wC.d)([
        [3, 0, 3, 5, 5, 5]
      ]),
      GC = (0, wC.d)([
        [3, 3, 3, 5, 8, 5]
      ]),
      vC = [0, 1, 2, 3].map((CC => (0, wC.d)((0, wC.l)([
        [3, 2, 0, 5, 7, 3]
      ], CC))));

    function pC(CC) {
      const {
        CB: FC,
        model: zC,
        blockModel: wC,
        meta: pC
      } = IC.h[CC];
      return void 0 !== FC ? FC : "CentreCross" === zC ? yC : null !== wC && void 0 !== wC && wC.startsWith("torch") ? pC.halfblockPlacement === cC.b.side ? vC[pC.rot - 1] : pC.halfblockPlacement === cC.b.top ? GC : kC : gC
    }
  },
  65926: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => GC,
      d: () => yC
    });
    var IC = zC(10683),
      wC = zC(10731),
      cC = zC(10738);
    const gC = wC.o.map((CC => {
      let {
        dx: FC,
        dz: zC
      } = CC;
      return [FC, 0, zC]
    }));

    function yC(CC) {
      const FC = IC.h[CC];
      return !!FC && CC !== IC.e && !FC.model && !FC.dn && !1 !== FC.solid && !FC.CB
    }

    function kC(CC, FC) {
      const zC = IC.h[CC];
      return (0, cC.l)(zC) && (0, cC.i)(zC.meta.rot) === (0 !== wC.o[FC].dx)
    }
    class GC {
      constructor(CC) {
        this.model = CC, this.reshapeOffsets = [...gC, [0, -1, 0]]
      }
      handles(CC) {
        const FC = IC.h[CC];
        return (null === FC || void 0 === FC ? void 0 : FC.model) === this.model && void 0 !== FC.attachedTop
      }
      affects(CC) {
        return this.handles(CC) || yC(CC) || (0, cC.l)(IC.h[CC])
      }
      shape(CC, FC, zC, cC, gC) {
        let GC = this.handles(CC(FC, zC + 1, cC)) ? wC.k : 0;
        return wC.o.forEach(((IC, wC) => {
          let {
            dx: gC,
            dz: vC
          } = IC;
          const pC = CC(FC + gC, zC, cC + vC);
          (this.handles(pC) || yC(pC) || kC(pC, wC)) && (GC |= 1 << wC)
        })), (0, IC.j)((0, wC.l)(IC.h[gC].meta.rootName, GC))
      }
    }
  },
  43319: (CC, FC, zC) => {
    function IC(CC, FC) {
      return null === CC || null === FC ? CC === FC : CC[0] === FC[0] && CC[1] === FC[1] && CC[2] === FC[2]
    }

    function wC(CC) {
      return [CC[0] + .5, CC[1] + .5, CC[2] + .5]
    }
    zC.d(FC, {
      e: () => wC,
      i: () => IC
    })
  },
  43390: (CC, FC, zC) => {
    function IC(CC) {
      return CC.includes("Leaf Bed")
    }

    function wC(CC) {
      return / Bed(?: Head)?(?:\||$)/.test(CC) && !IC(CC)
    }

    function cC(CC) {
      return CC.includes(" Strongbed")
    }

    function gC(CC) {
      return IC(CC) || wC(CC) || cC(CC)
    }
    zC.d(FC, {
      e: () => gC,
      g: () => IC,
      j: () => cC,
      l: () => wC
    })
  },
  43387: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => yC
    });
    var IC = zC(43390),
      wC = zC(10683);
    let cC = null;

    function gC() {
      if (null !== cC) return cC;
      const CC = [],
        FC = [],
        zC = [],
        gC = [];
      for (const cC of Object.keys(wC.l))(0, IC.g)(cC) ? CC.push(cC) : (0, IC.l)(cC) && FC.push(cC), (0, IC.j)(cC) && zC.push(cC), (cC.includes(" Bed Head") || cC.includes(" Strongbed Head")) && gC.push(cC);
      return cC = {
        leafBeds: CC,
        woolBeds: FC,
        strongBeds: zC,
        beds: [...CC, ...FC, ...zC],
        bedHeads: gC
      }, cC
    }
    const yC = {
      get leafBeds() {
        return gC().leafBeds
      },
      get woolBeds() {
        return gC().woolBeds
      },
      get strongBeds() {
        return gC().strongBeds
      },
      get beds() {
        return gC().beds
      },
      get bedHeads() {
        return gC().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  65912: (CC, FC, zC) => {
    zC.d(FC, {
      B: () => vC,
      D: () => SC,
      F: () => PC,
      e: () => NC,
      i: () => pC,
      j: () => MC,
      n: () => iC,
      r: () => JC,
      u: () => tC,
      y: () => fC,
      z: () => UC
    });
    var IC = zC(10683),
      wC = zC(10798),
      cC = zC(10805),
      gC = zC(10809);
    let yC;

    function kC(CC, FC, zC) {
      return 64 * (CC - 1 + Number(CC === cC.m && void 0 !== zC && (0, cC.V)(FC, zC))) + FC
    }

    function GC() {
      if (yC) return yC;
      let CC = 0;
      for (const wC of Object.keys(IC.h)) CC = Math.max(CC, IC.h[wC].id);
      const FC = {
          rootOf: new Uint16Array(CC + 1),
          maskOf: new Int8Array(CC + 1).fill(-1),
          variants: new Map,
          joinableOf: new Uint8Array(CC + 1),
          fixedOf: new Uint8Array(CC + 1),
          paneAxisOf: new Uint8Array(CC + 1),
          paneRootOf: new Uint16Array(CC + 1),
          paneArmsOf: new Uint8Array(CC + 1),
          paneSheetOf: new Uint8Array(CC + 1),
          paneVariants: new Map,
          lookOf: new Uint16Array(CC + 1)
        },
        zC = (CC, zC, wC, gC, yC, GC, vC) => {
          const pC = (0, IC.j)(yC);
          FC.paneAxisOf[pC] = wC, FC.paneRootOf[pC] = CC, wC === cC.m && (FC.paneArmsOf[pC] = gC & cC.d), FC.paneSheetOf[pC] = null !== vC && void 0 !== vC ? vC : 0, FC.lookOf[pC] = zC, GC && (FC.rootOf[pC] = CC, FC.maskOf[pC] = gC, FC.joinableOf[pC] = wC === cC.m ? 0 : (0, cC.H)(wC));
          let nC = FC.paneVariants.get(CC);
          nC || (nC = [], FC.paneVariants.set(CC, nC)), nC[kC(wC, gC, vC)] = pC
        },
        GC = (CC, FC, IC, wC, gC) => {
          const yC = (0, cC.I)(IC);
          for (const kC of (0, cC.X)(IC) ? [yC, (0, cC.cb)(yC)] : [(0, cC.F)(IC)]) zC(CC, FC, cC.m, IC, (0, cC.U)(wC, cC.m, IC, kC), gC, kC)
        };
      for (const gC of Object.keys(IC.h)) {
        const CC = IC.h[gC];
        if (Number.isNaN(Number(gC)) && "" === CC.meta.metaStr)
          if ((0, wC.t)(gC, IC.h)) {
            const yC = [];
            for (let zC = 0; zC <= wC.b; zC++) {
              const cC = (0, IC.j)((0, wC.p)(gC, zC));
              yC.push(cC), FC.rootOf[cC] = CC.id, FC.maskOf[cC] = zC, FC.joinableOf[cC] = wC.b, cC !== CC.id && 0 !== zC && (FC.lookOf[cC] = CC.id)
            }
            FC.variants.set(CC.id, yC);
            const kC = (0, IC.j)((0, cC.P)(gC), !0);
            if (null !== kC) {
              for (const FC of [cC.h, cC.e])
                for (const IC of (0, cC.M)(FC)) zC(kC, CC.id, FC, IC, (0, cC.U)((0, cC.P)(gC), FC, IC), !0, FC);
              for (const FC of cC.i)
                for (const zC of cC.s) GC(kC, CC.id, FC | zC, (0, cC.P)(gC), !0)
            }
          } else if ((0, cC._)(gC)) {
          const FC = (0, cC.P)(gC),
            wC = (0, IC.j)(FC, !0);
          if (null !== wC) {
            for (const IC of [cC.h, cC.e]) zC(wC, CC.id, IC, 0, (0, cC.gb)(FC, IC), !1, IC);
            for (const zC of cC.i) GC(wC, CC.id, zC, FC, !1)
          }
        }
      }
      for (const cC of Object.keys(IC.h)) {
        var vC;
        const CC = IC.h[cC];
        if (!Number.isNaN(Number(cC)) || !0 !== CC.connectedTexture || !((0, gC.A)(cC) in IC.h)) continue;
        const zC = (0, gC.v)(null !== (vC = CC.texturePerSide) && void 0 !== vC ? vC : []),
          yC = [];
        for (let kC = 0; kC < 16; kC++) {
          const GC = (0, gC.w)(zC, kC),
            vC = (0, IC.j)((0, gC.B)(cC, GC, zC));
          yC[GC] = vC, FC.rootOf[vC] = CC.id, FC.maskOf[vC] = GC, FC.joinableOf[vC] = wC.b & ~zC, FC.fixedOf[vC] = zC
        }
        FC.variants.set(CC.id, yC)
      }
      return yC = FC, FC
    }

    function vC(CC) {
      return GC().rootOf[CC] || void 0
    }

    function pC(CC) {
      var FC;
      return null !== (FC = GC().maskOf[CC]) && void 0 !== FC ? FC : -1
    }

    function nC(CC, FC) {
      var zC;
      const IC = null === (zC = GC().variants.get(CC)) || void 0 === zC ? void 0 : zC[FC];
      if (void 0 === IC) throw new Error(`No connected glass variant of ${CC} with joins ${FC}`);
      return IC
    }

    function MC(CC) {
      var FC;
      return null !== (FC = GC().joinableOf[CC]) && void 0 !== FC ? FC : 0
    }

    function NC(CC) {
      var FC;
      return null !== (FC = GC().fixedOf[CC]) && void 0 !== FC ? FC : 0
    }

    function iC(CC) {
      var FC;
      return null !== (FC = GC().paneAxisOf[CC]) && void 0 !== FC ? FC : 0
    }

    function tC(CC) {
      return GC().paneRootOf[CC] || void 0
    }

    function JC(CC) {
      var FC;
      return null !== (FC = GC().paneArmsOf[CC]) && void 0 !== FC ? FC : 0
    }

    function fC(CC) {
      return GC().paneSheetOf[CC] || void 0
    }

    function UC(CC, FC, zC, IC) {
      var wC;
      if (FC === cC.m && (0, cC.X)(zC) && void 0 === IC) throw new Error(`The L of ${CC} with joins ${zC} needs its sheet`);
      const gC = 0 === (zC & ~(FC === cC.m ? 63 : (0, cC.H)(FC))) ? null === (wC = GC().paneVariants.get(CC)) || void 0 === wC ? void 0 : wC[kC(FC, zC, IC)] : void 0;
      if (void 0 === gC) throw new Error(`No glass pane variant of ${CC} across ${FC} with joins ${zC}`);
      return gC
    }

    function SC(CC, FC) {
      const zC = vC(CC),
        IC = iC(CC);
      if (void 0 === zC) throw new Error(`${CC} is no connected glass`);
      return 0 === IC ? nC(zC, FC) : UC(zC, IC, FC, fC(CC))
    }

    function PC(CC, FC) {
      const zC = vC(CC),
        IC = iC(CC);
      return void 0 !== zC && IC !== cC.m && vC(FC) === zC && iC(FC) === IC
    }
  },
  66433: CC => {
    CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);