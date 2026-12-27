export const id = 28;
export const ids = [28];
export const modules = {
  39594: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => AZ,
      d: () => cZ,
      f: () => bZ,
      g: () => vZ
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(74),
      pZ = QZ(92),
      yZ = QZ(1801),
      rZ = QZ(1909),
      NZ = QZ(1794),
      gZ = QZ(1590),
      IZ = QZ(1509),
      CZ = QZ(39598),
      KZ = QZ(1395);

    function vZ(ZZ) {
      const [fZ, QZ] = (0, GZ.useState)((() => (0, CZ.p)(ZZ)));
      return (0, GZ.useEffect)((() => (QZ((0, CZ.p)(ZZ)), (0, CZ.O)((() => {
        QZ((0, CZ.p)(ZZ))
      })))), [ZZ]), fZ
    }

    function uZ(ZZ, fZ) {
      "function" === typeof ZZ ? ZZ(fZ) : ZZ && (ZZ.current = fZ)
    }

    function qZ(ZZ) {
      let {
        tutorial: fZ,
        step: QZ,
        enabled: aZ = !0
      } = ZZ;
      const sZ = vZ(fZ);
      return aZ && sZ === QZ
    }

    function zZ(ZZ, fZ) {
      const QZ = (0, CZ.s)(ZZ),
        aZ = QZ.indexOf(fZ);
      return !QZ.slice(aZ + 1).some((fZ => (0, CZ.C)(ZZ, fZ)))
    }

    function hZ(ZZ, fZ, QZ, aZ) {
      let {
        tutorial: sZ,
        step: GZ,
        waitForClick: pZ = !1,
        onPrevious: yZ
      } = ZZ;
      const rZ = fZ && (0, CZ.z)(sZ, GZ),
        NZ = fZ && !zZ(sZ, GZ),
        IZ = pZ ? aZ : QZ;
      let KZ = null;
      rZ ? KZ = () => {
        null === yZ || void 0 === yZ || yZ(), (0, CZ.v)(sZ, GZ)
      } : NZ && (KZ = () => {
        (0, CZ.o)(sZ)
      }), (0, gZ.p)("popup", null !== IZ && void 0 !== IZ ? IZ : QZ, KZ, fZ && null !== IZ, null, rZ ? void 0 : "controller:menusSkipTutorial")
    }

    function oZ(ZZ) {
      let {
        tutorial: fZ,
        step: QZ,
        text: aZ,
        waitForClick: sZ = !1,
        onPrevious: GZ
      } = ZZ;
      const {
        t: pZ
      } = (0, IZ.J)(), yZ = zZ(fZ, QZ);
      return (0, KZ.jsxs)(KZ.Fragment, {
        children: [(0, KZ.jsx)("div", {
          className: "TutorialStepText",
          children: aZ
        }), (0, KZ.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, CZ.z)(fZ, QZ) && (0, KZ.jsx)(rZ.g, {
            className: "TutorialStepButton",
            onClick: () => {
              null === GZ || void 0 === GZ || GZ(), (0, CZ.v)(fZ, QZ)
            },
            children: pZ("tutorial:back")
          }), !sZ && (0, KZ.jsx)(rZ.d, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, CZ.g)(QZ)
            },
            padDefaultFocus: !0,
            children: pZ(yZ ? "tutorial:done" : "tutorial:next")
          }), !yZ && (0, KZ.jsx)(rZ.g, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, CZ.o)(fZ)
            },
            children: pZ("tutorial:skip")
          })]
        })]
      })
    }
    const nZ = 6;

    function JZ(ZZ) {
      let {
        rect: fZ,
        margin: QZ
      } = ZZ;
      const aZ = Math.max(0, fZ.top - QZ),
        sZ = fZ.bottom + QZ,
        GZ = Math.max(0, fZ.left - QZ),
        pZ = fZ.right + QZ;
      return (0, KZ.jsxs)(KZ.Fragment, {
        children: [(0, KZ.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: aZ
          }
        }), (0, KZ.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: sZ,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, KZ.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: aZ,
            left: 0,
            width: GZ,
            height: sZ - aZ
          }
        }), (0, KZ.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: aZ,
            left: pZ,
            right: 0,
            height: sZ - aZ
          }
        })]
      })
    }

    function cZ(ZZ) {
      let {
        target: fZ,
        placement: QZ,
        boxRef: aZ,
        className: rZ,
        spotlight: gZ = !0,
        spotlightMargin: IZ = nZ,
        children: CZ
      } = ZZ;
      const {
        getArrowProps: vZ,
        getTooltipProps: uZ,
        setTooltipRef: qZ,
        setTriggerRef: zZ,
        update: hZ
      } = (0, yZ.b)({
        placement: QZ,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, IZ]
      });
      (0, GZ.useLayoutEffect)((() => {
        zZ(fZ)
      }), [fZ, zZ]);
      const oZ = function(ZZ, fZ) {
        const [QZ, aZ] = (0, GZ.useState)(null);
        return (0, GZ.useEffect)((() => {
          if (!fZ || !ZZ) return void aZ(null);
          let QZ = 0,
            sZ = null;
          const GZ = () => {
            const fZ = ZZ.getBoundingClientRect();
            sZ && fZ.left === sZ.left && fZ.top === sZ.top && fZ.width === sZ.width && fZ.height === sZ.height || (sZ = fZ, aZ(fZ)), QZ = requestAnimationFrame(GZ)
          };
          return GZ(), () => {
            cancelAnimationFrame(QZ)
          }
        }), [ZZ, fZ]), QZ
      }(fZ, gZ);
      (0, GZ.useEffect)((() => {
        null === hZ || void 0 === hZ || hZ()
      }), [oZ, hZ]), (0, GZ.useEffect)((() => {
        if (gZ || !fZ || !hZ) return;
        const ZZ = new ResizeObserver((() => {
          hZ()
        }));
        return ZZ.observe(fZ), fZ.parentElement && ZZ.observe(fZ.parentElement), () => {
          ZZ.disconnect()
        }
      }), [fZ, gZ, hZ]), (0, GZ.useEffect)((() => {
        gZ && (null === fZ || void 0 === fZ || fZ.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [fZ, gZ]);
      const cZ = (0, GZ.useCallback)((ZZ => {
        qZ(ZZ), aZ && (aZ.current = ZZ)
      }), [qZ, aZ]);
      return (0, pZ.createPortal)((0, KZ.jsxs)(KZ.Fragment, {
        children: [oZ && (0, KZ.jsx)(JZ, {
          rect: oZ,
          margin: IZ
        }), (0, KZ.jsxs)("div", {
          ref: cZ,
          ...uZ({
            className: sZ()("tooltip-container SmallTextLight TutorialStep", rZ)
          }),
          children: [CZ, (0, KZ.jsx)("div", {
            ...vZ({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, NZ.n)())
    }
    const bZ = (0, GZ.forwardRef)((function(ZZ, fZ) {
      let {
        placement: QZ = "right",
        children: aZ,
        ...sZ
      } = ZZ;
      const pZ = qZ(sZ),
        yZ = (0, GZ.useRef)(null),
        rZ = (0, GZ.useRef)(null);
      hZ(sZ, pZ, yZ, rZ);
      const [NZ, gZ] = (0, GZ.useState)(null), IZ = aZ.ref, CZ = (0, GZ.useCallback)((ZZ => {
        rZ.current = ZZ, gZ(ZZ), uZ(fZ, ZZ), uZ(IZ, ZZ)
      }), [fZ, IZ]);
      return (0, KZ.jsxs)(KZ.Fragment, {
        children: [(0, GZ.cloneElement)(aZ, {
          ref: CZ
        }), pZ && (0, KZ.jsx)(cZ, {
          target: NZ,
          placement: QZ,
          boxRef: yZ,
          children: (0, KZ.jsx)(oZ, {
            ...sZ
          })
        })]
      })
    }));

    function AZ(ZZ) {
      const fZ = qZ(ZZ),
        QZ = (0, GZ.useRef)(null);
      return hZ(ZZ, fZ, QZ, null), fZ ? (0, pZ.createPortal)((0, KZ.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, KZ.jsx)("div", {
          ref: QZ,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, KZ.jsx)(oZ, {
            ...ZZ
          })
        })
      }), (0, NZ.n)()) : null
    }
  },
  65992: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => NZ,
      c: () => aZ,
      g: () => yZ,
      h: () => sZ,
      i: () => pZ
    });
    const aZ = 1.001,
      sZ = .501,
      GZ = .025,
      pZ = .75;
    const yZ = .08,
      rZ = 4;

    function NZ() {
      const ZZ = sZ,
        fZ = GZ,
        QZ = ZZ - fZ / 2,
        aZ = (2 * ZZ - 2 * fZ) / (2 * rZ - 1),
        pZ = [];
      for (const sZ of [-QZ, QZ])
        for (const GZ of [-QZ, QZ])
          for (let QZ = 0; QZ < rZ; QZ++) {
            const yZ = -ZZ + fZ + aZ * (2 * QZ + .5);
            pZ.push([aZ, fZ, fZ, yZ, sZ, GZ]), pZ.push([fZ, aZ, fZ, sZ, yZ, GZ]), pZ.push([fZ, fZ, aZ, sZ, GZ, yZ])
          }
      for (const sZ of [-QZ, QZ])
        for (const ZZ of [-QZ, QZ])
          for (const aZ of [-QZ, QZ]) pZ.push([fZ, fZ, fZ, sZ, ZZ, aZ]);
      return pZ
    }
  },
  66591: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => yZ,
      g: () => rZ,
      j: () => pZ,
      k: () => NZ,
      l: () => gZ
    });
    var aZ = QZ(66593),
      sZ = QZ(66001);
    const GZ = .35,
      pZ = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      yZ = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      rZ = [.95, .2, .15];
    class NZ {
      constructor() {
        this.groups = []
      }
      add(ZZ, fZ, QZ, sZ, GZ) {
        let pZ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : aZ.c;
        for (const aZ of this.groups)
          if (CZ(aZ, sZ, GZ)) return aZ.cells.push(ZZ, fZ, QZ), void aZ.boxes.push(pZ);
        this.groups.push({
          rgb: sZ,
          look: GZ,
          cells: [ZZ, fZ, QZ],
          boxes: [pZ]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class gZ {
      constructor(ZZ) {
        this.api = ZZ, this.shown = []
      }
      show(ZZ) {
        const fZ = [];
        for (const QZ of ZZ) {
          const ZZ = this.shown.findIndex((ZZ => {
            let {
              group: fZ
            } = ZZ;
            return CZ(fZ, QZ.rgb, QZ.look) && KZ(fZ, QZ)
          })); - 1 === ZZ ? fZ.push(this.build(QZ)) : (fZ.push(this.shown[ZZ]), this.shown.splice(ZZ, 1))
        }
        this.dispose(), this.shown = fZ
      }
      dispose() {
        for (const {
            meshes: ZZ
          }
          of this.shown)
          for (const fZ of ZZ) this.api.disposeGameMesh(fZ);
        this.shown = []
      }
      build(ZZ) {
        const {
          rgb: fZ,
          look: QZ,
          boxes: aZ
        } = ZZ, pZ = [fZ[0] + (1 - fZ[0]) * GZ, fZ[1] + (1 - fZ[1]) * GZ, fZ[2] + (1 - fZ[2]) * GZ], yZ = [this.buildMesh(ZZ.cells, fZ, QZ.alpha, ((ZZ, fZ, sZ, GZ) => {
          IZ(ZZ, fZ, sZ, aZ[GZ], QZ.size, !1)
        })), this.buildMesh(ZZ.cells, pZ, QZ.alpha, ((ZZ, fZ, sZ, GZ) => {
          IZ(ZZ, fZ, sZ, aZ[GZ], QZ.size, !0)
        }))];
        return QZ.crossed && yZ.push(this.buildMesh(ZZ.cells, fZ, .9, ((ZZ, fZ, aZ) => {
          (0, sZ.l)(ZZ, fZ, aZ, QZ.size + .01, .12)
        }))), {
          group: ZZ,
          meshes: yZ
        }
      }
      buildMesh(ZZ, fZ, QZ, aZ) {
        const sZ = [ZZ[0], ZZ[1], ZZ[2]],
          GZ = [],
          pZ = [];
        for (let yZ = 0; yZ < ZZ.length; yZ += 3) aZ(GZ, pZ, [ZZ[yZ] - sZ[0] + .5, ZZ[yZ + 1] - sZ[1] + .5, ZZ[yZ + 2] - sZ[2] + .5], yZ / 3);
        return this.api.createGameMesh({
          positions: GZ,
          indices: pZ
        }, {
          rgb: [fZ[0], fZ[1], fZ[2]],
          alpha: QZ
        }, sZ)
      }
    }

    function IZ(ZZ, fZ, QZ, aZ, GZ, pZ) {
      for (let yZ = 0; yZ < aZ.length; yZ += 6) {
        const rZ = [0, 0, 0],
          NZ = [0, 0, 0];
        for (let ZZ = 0; ZZ < 3; ZZ++) rZ[ZZ] = QZ[ZZ] + ((aZ[yZ + ZZ] + aZ[yZ + ZZ + 3]) / 2 - .5) * GZ, NZ[ZZ] = (aZ[yZ + ZZ + 3] - aZ[yZ + ZZ]) * GZ;
        (0, sZ.f)(ZZ, fZ, rZ, NZ, pZ)
      }
    }

    function CZ(ZZ, fZ, QZ) {
      return ZZ.rgb[0] === fZ[0] && ZZ.rgb[1] === fZ[1] && ZZ.rgb[2] === fZ[2] && ZZ.look === QZ
    }

    function KZ(ZZ, fZ) {
      if (ZZ.cells.length !== fZ.cells.length) return !1;
      for (let QZ = 0; QZ < ZZ.cells.length; QZ++)
        if (ZZ.cells[QZ] !== fZ.cells[QZ]) return !1;
      return ZZ.boxes.every(((ZZ, QZ) => ZZ === fZ.boxes[QZ]))
    }
  },
  66600: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      default: () => hs
    });
    const aZ = [0, 90, 180, 270],
      sZ = "plotsBlueprintRequest";
    var GZ = QZ(74),
      pZ = QZ(4607),
      yZ = QZ(20),
      rZ = QZ(1900),
      NZ = QZ(2611),
      gZ = QZ(1509),
      IZ = QZ(1360),
      CZ = QZ.n(IZ),
      KZ = QZ(2126),
      vZ = QZ(43380),
      uZ = QZ(42900),
      qZ = QZ(1829),
      zZ = QZ(2820),
      hZ = QZ(2602),
      oZ = QZ(6532),
      nZ = QZ(2333);

    function JZ() {}
    const cZ = (0, GZ.createContext)({
      hint: null,
      journalRef: JZ,
      placementCardRef: JZ,
      buildRef: JZ
    });
    var bZ = QZ(23);
    const AZ = [
        ["farm_hut", "farm_house", "farm_barn"],
        ["rusticHome_tent", "rusticHome_cabin", "rusticHome_house"],
        ["market_stand", "market_stall", "market_shop"],
        ["castle_wall", "castle_gate", "castle_tower"]
      ],
      WZ = {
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
      SZ = ["small", "medium", "large"].flatMap((ZZ => AZ.flat().filter((fZ => WZ[fZ].tier === ZZ))));

    function LZ(ZZ) {
      return WZ[ZZ]
    }
    const eZ = new Map(AZ.flatMap((ZZ => ZZ.slice(1).map(((fZ, QZ) => [fZ, ZZ[QZ]])))));

    function MZ(ZZ) {
      var fZ;
      return null !== (fZ = eZ.get(ZZ)) && void 0 !== fZ ? fZ : null
    }
    const XZ = {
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

    function dZ(ZZ, fZ) {
      const QZ = new Set(ZZ),
        aZ = function(ZZ) {
          const fZ = new Set(ZZ);
          return new Set(SZ.filter((ZZ => {
            const QZ = MZ(ZZ);
            return null === QZ || fZ.has(QZ)
          })))
        }(QZ);
      return SZ.map((ZZ => {
        const sZ = ZZ === fZ;
        if (QZ.has(ZZ)) return {
          id: ZZ,
          active: sZ,
          note: null,
          state: "completed",
          unlockedBy: null
        };
        const GZ = XZ[ZZ],
          pZ = void 0 === GZ || GZ.firstBuild && QZ.size > 0 ? null : GZ.key;
        return aZ.has(ZZ) ? {
          id: ZZ,
          active: sZ,
          note: pZ,
          state: "open",
          unlockedBy: null
        } : {
          id: ZZ,
          active: sZ,
          note: pZ,
          state: "locked",
          unlockedBy: MZ(ZZ)
        }
      }))
    }
    const EZ = "plotsJournalChanged";
    class tZ {
      constructor(ZZ, fZ) {
        this.api = ZZ, this.placement = fZ, this.pages = null, this.openRequested = null, this.openedOffered = !1, this.reported = new Set, this.onOpened = () => {
          this.placement.stop(), this.report(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
        }, this.build = ZZ => {
          this.placement.start(ZZ), (0, pZ.i)()
        }, this.putAway = () => {
          this.api.sendMessageToServer(sZ, {
            plotsBlueprintAction: "plotsCancel"
          })
        }
      }
      getPages() {
        return this.pages
      }
      zC(ZZ) {
        let [, fZ, QZ] = ZZ;
        this.pages = dZ(fZ, QZ), bZ.l.jI(EZ, this.pages, !0)
      }
      openFromServer(ZZ) {
        let [, fZ] = ZZ;
        this.openRequested = fZ, this.oC()
      }
      oC() {
        const ZZ = this.openRequested;
        null === ZZ || yZ.e.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, KZ.o)() || (0, nZ.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = ZZ, (0, pZ.v)()))
      }
      report(ZZ) {
        this.reported.has(ZZ) || (this.reported.add(ZZ), this.api.sendMessageToServer(sZ, {
          plotsBlueprintAction: "plotsReport",
          plotsReportStep: ZZ
        }))
      }
    }
    var iZ = QZ(1395);
    const HZ = "KeyJ";

    function PZ(ZZ) {
      let {
        journal: fZ
      } = ZZ;
      const QZ = (0, rZ.k)(EZ, fZ.getPages()),
        {
          isTouchScreen: aZ
        } = (0, yZ.p)(["isTouchScreen"]),
        {
          t: sZ
        } = (0, gZ.J)(),
        NZ = (0, GZ.useContext)(cZ),
        IZ = null !== QZ;
      return (0, GZ.useEffect)((() => IZ ? (0, vZ.b)(HZ) : void 0), [IZ]), (0, oZ.e)((ZZ => IZ && ZZ.code === HZ && !ZZ.repeat && !(0, nZ.isTypingInInput)()), (ZZ => {
        (0, KZ.N)(ZZ, !0, pZ.v)
      })), null === QZ ? null : (0, iZ.jsx)(uZ.e, {
        placement: "topRight",
        children: (0, iZ.jsx)("div", {
          className: "PlotsJournalButtonContainer",
          children: (0, iZ.jsxs)("button", {
            ref: NZ.journalRef,
            type: "button",
            className: CZ()("PlotsJournalButton SmallTextBold", {
              Touch: aZ
            }),
            onClick: pZ.v,
            children: [(0, iZ.jsx)("span", {
              className: "PlotsJournalButtonIcon",
              children: (0, iZ.jsx)(zZ.d, {
                itemName: "Book",
                amount: 0
              })
            }), sZ("plotsGame:journalButton"), !aZ && (0, iZ.jsx)(hZ.b, {
              className: "PlotsJournalButtonKey",
              keyCode: HZ
            }), "openJournal" === NZ.hint && (0, iZ.jsx)(qZ.d, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon HandLeftAnim PlotsJournalButtonHand"
            })]
          })
        })
      })
    }
    var UZ = QZ(10264);
    const kZ = [0, 90, 180, 270],
      VZ = /^(meta\|rot\d)\|([lrud]+)$/,
      DZ = "nesw",
      YZ = /^meta\|([nesw]*)\|?(Stacked)?$/,
      OZ = ["nx", "px", "ny", "py", "nz", "pz"],
      FZ = [
        [-1, 0, 0],
        [1, 0, 0],
        [0, -1, 0],
        [0, 1, 0],
        [0, 0, -1],
        [0, 0, 1]
      ],
      TZ = /^meta\|conn\|([a-z_]+)$/;

    function RZ(ZZ, fZ, QZ) {
      const aZ = new Set(ZZ.split("_").map((ZZ => {
        const [aZ, sZ, GZ] = FZ[OZ.indexOf(ZZ)];
        let [pZ, yZ] = [aZ, GZ];
        QZ && ([pZ, yZ] = [yZ, pZ]);
        for (let QZ = 0; QZ < fZ; QZ++)[pZ, yZ] = [-yZ, pZ];
        return FZ.findIndex((ZZ => ZZ[0] === pZ && ZZ[1] === sZ && ZZ[2] === yZ))
      })));
      return OZ.filter(((ZZ, fZ) => aZ.has(fZ))).join("_")
    }
    const mZ = /^(meta\|rot\d(?:\|Up|\|Down)?)\|conn\|([a-z_]+)$/,
      lZ = /(?:^| )Glass Pane$/,
      xZ = /^Patterned .+ Glass Pane$/,
      wZ = /^meta\|([xz])(?:\|([a-z_]+))?$/,
      jZ = /^meta\|arms\|([a-z_]+)(?:\|([xz]))?$/,
      BZ = {
        x: "ny_py_nz_pz",
        z: "nx_px_ny_py"
      };

    function Zf(ZZ) {
      const fZ = ZZ.split("_").filter((ZZ => !ZZ.endsWith("y")));
      return 2 !== fZ.length ? void 0 : fZ[0][0] === fZ[1][0] ? "z" : "x"
    }
    const ff = function(ZZ) {
      const fZ = new WeakMap;
      return (QZ, aZ) => {
        let sZ = fZ.get(QZ);
        return void 0 === sZ && (sZ = ZZ(QZ, aZ), fZ.set(QZ, sZ)), sZ
      }
    }((ZZ => new Qf(ZZ)));
    class Qf {
      constructor(ZZ) {
        this.blockMetadata = ZZ, this.blockIdMappings = new Map, this.maxBlockId = void 0;
        const fZ = new Set(Object.keys(ZZ).map((fZ => ZZ[fZ].id)));
        fZ.add(0), this.maxBlockId = Math.max(...fZ)
      }
      static
      for (ZZ) {
        return ff(ZZ)
      }
      getBlockIdMapping(ZZ, fZ) {
        const QZ = this.getBlockIdMappingKey(ZZ, fZ);
        let aZ = this.blockIdMappings.get(QZ);
        return void 0 === aZ && kZ.includes(ZZ) && (aZ = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, ZZ, fZ), this.blockIdMappings.set(QZ, aZ)), aZ
      }
      turnBlockId(ZZ, fZ, QZ) {
        return this.mapBlockId(this.blockMetadata[ZZ], fZ, this.getRotationMapping(fZ, QZ), QZ)
      }
      getBlockIdMappingKey(ZZ, fZ) {
        return `r${ZZ}|m${Number(fZ)}`
      }
      createBlockIdMapping(ZZ, fZ, QZ, aZ) {
        const sZ = new Uint16Array(fZ + 1),
          GZ = this.getRotationMapping(QZ, aZ);
        for (const pZ in ZZ) {
          const fZ = ZZ[pZ];
          sZ[fZ.id] = this.mapBlockId(fZ, QZ, GZ, aZ)
        }
        return sZ
      }
      getRotationMapping(ZZ, fZ) {
        const QZ = Math.round(ZZ / 90),
          aZ = new Uint8Array(4);
        for (let sZ = 0; sZ < 4; sZ++) aZ[sZ] = (4 + sZ - QZ) % 4;
        if (fZ) {
          let ZZ = aZ[0];
          aZ[0] = aZ[1], aZ[1] = ZZ, ZZ = aZ[2], aZ[2] = aZ[3], aZ[3] = ZZ
        }
        return aZ
      }
      mapBlockId(ZZ, fZ, QZ, aZ) {
        var sZ, GZ, pZ, yZ;
        const {
          blockMetadata: rZ
        } = this, NZ = Math.round(fZ / 90), {
          id: gZ,
          meta: IZ
        } = ZZ, {
          rot: CZ,
          rootName: KZ,
          metaStr: vZ
        } = IZ;
        let uZ;
        const [, qZ, zZ] = null !== (sZ = YZ.exec(vZ)) && void 0 !== sZ ? sZ : [], hZ = !0 === (null === (GZ = rZ[KZ]) || void 0 === GZ ? void 0 : GZ.connectedTexture) ? null === (pZ = TZ.exec(vZ)) || void 0 === pZ ? void 0 : pZ[1] : void 0, oZ = !0 === (null === (yZ = rZ[KZ]) || void 0 === yZ ? void 0 : yZ.connectedTexture) ? mZ.exec(vZ) : null;
        if (null !== oZ) {
          var nZ, JZ, cZ;
          const [, ZZ, sZ] = oZ, GZ = `${KZ}|${ZZ}`, pZ = rZ[KZ], yZ = null !== (nZ = rZ[GZ]) && void 0 !== nZ ? nZ : pZ.rootMetaDesc === GZ ? pZ : void 0, IZ = void 0 === yZ ? void 0 : rZ[this.mapBlockId(yZ, fZ, QZ, aZ)], CZ = null === IZ || void 0 === IZ ? void 0 : IZ.name;
          uZ = null !== (JZ = null === (cZ = rZ[`${void 0===CZ||CZ.includes("|meta|")?CZ:`${CZ}|meta|rot1`}|conn|${RZ(sZ,NZ,aZ)}`]) || void 0 === cZ ? void 0 : cZ.id) && void 0 !== JZ ? JZ : gZ
        } else if (lZ.test(KZ)) {
          var bZ, AZ;
          uZ = null !== (bZ = null === (AZ = rZ[function(ZZ, fZ, QZ, aZ) {
            var sZ, GZ;
            const pZ = ZZ => (Number(aZ) + QZ) % 2 === 0 ? ZZ : "x" === ZZ ? "z" : "x",
              [, yZ, rZ] = null !== (sZ = jZ.exec(fZ)) && void 0 !== sZ ? sZ : [];
            if (void 0 !== yZ) {
              const fZ = RZ(yZ, QZ, aZ),
                sZ = null !== rZ && void 0 !== rZ ? rZ : Zf(yZ),
                GZ = sZ && pZ(sZ);
              return `${ZZ}|meta|arms|${fZ}${GZ===Zf(fZ)?"":`|${GZ}`}`
            }
            const [, NZ = "z", gZ] = null !== (GZ = wZ.exec(fZ)) && void 0 !== GZ ? GZ : [], IZ = pZ(NZ);
            if (xZ.test(ZZ)) return "z" === IZ ? ZZ : `${ZZ}|meta|x`;
            const CZ = null !== gZ && void 0 !== gZ ? gZ : BZ[NZ],
              KZ = "none" === CZ ? "" : RZ(CZ, QZ, aZ);
            return "z" === IZ && KZ === BZ.z ? ZZ : `${ZZ}|meta|${IZ}|${""===KZ?"none":KZ}`
          }(KZ, vZ, NZ, aZ)]) || void 0 === AZ ? void 0 : AZ.id) && void 0 !== bZ ? bZ : gZ
        } else if (void 0 !== hZ) {
          var WZ, SZ;
          uZ = null !== (WZ = null === (SZ = rZ[`${KZ}|meta|conn|${RZ(hZ,NZ,aZ)}`]) || void 0 === SZ ? void 0 : SZ.id) && void 0 !== WZ ? WZ : gZ
        } else if (void 0 !== qZ) {
          var LZ, eZ;
          uZ = null !== (LZ = null === (eZ = rZ[`${KZ}|meta|${[DZ.split("").filter(((ZZ,fZ)=>qZ.split("").some((ZZ=>{const QZ=DZ.indexOf(ZZ);return((aZ?3-QZ:QZ)+NZ)%4===fZ})))).join(""),zZ].filter(Boolean).join("|")}`]) || void 0 === eZ ? void 0 : eZ.id) && void 0 !== LZ ? LZ : gZ
        } else if (null === CZ) uZ = gZ;
        else {
          var MZ, XZ, dZ;
          const ZZ = QZ[CZ - 1] + 1;
          let fZ = vZ.replace(`rot${CZ}`, `rot${ZZ}`);
          aZ && IZ.stairsCorner && (fZ = fZ.replace(/(Left|Right)$/, (ZZ => "Left" === ZZ ? "Right" : "Left"))), aZ && "Chest" === KZ && (fZ = fZ.replace(/\|(left|right)$/, ((ZZ, fZ) => "left" === fZ ? "|right" : "|left"))), aZ && "door" === (null === (MZ = rZ[KZ]) || void 0 === MZ ? void 0 : MZ.model) && (fZ = fZ.endsWith("|right") ? fZ.slice(0, -6) : `${fZ}|right`);
          const sZ = VZ.exec(fZ);
          if (aZ && null !== sZ) {
            const ZZ = "lrud".split("").filter((ZZ => sZ[2].includes("l" === ZZ ? "r" : "r" === ZZ ? "l" : ZZ)));
            fZ = `${sZ[1]}|${ZZ.join("")}`
          }
          const GZ = `${KZ}|${fZ}`;
          if (uZ = null !== (XZ = null === (dZ = rZ[GZ]) || void 0 === dZ ? void 0 : dZ.id) && void 0 !== XZ ? XZ : null, null === uZ) {
            const ZZ = rZ[KZ];
            uZ = ZZ.rootMetaDesc === GZ ? ZZ.id : gZ
          }
        }
        return uZ
      }
    }

    function af(ZZ, fZ, QZ) {
      let {
        xRotationMappedOrigin: aZ,
        shouldSwapXZ: sZ
      } = QZ;
      const GZ = sZ ? fZ : ZZ;
      return null === aZ ? GZ : aZ - GZ
    }

    function sf(ZZ, fZ, QZ) {
      let {
        zRotationMappedOrigin: aZ,
        shouldSwapXZ: sZ
      } = QZ;
      const GZ = sZ ? ZZ : fZ;
      return null === aZ ? GZ : aZ - GZ
    }
    const Gf = {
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
      pf = new Map;

    function yf(ZZ, fZ) {
      const QZ = `${ZZ}|${fZ}`;
      let aZ = pf.get(QZ);
      if (void 0 === aZ) {
        const {
          size: sZ,
          palette: GZ,
          layers: pZ
        } = Gf[ZZ], yZ = 90 === fZ || 270 === fZ, [rZ, NZ] = yZ ? [sZ[2], sZ[0]] : [sZ[0], sZ[2]], gZ = function(ZZ, fZ, QZ) {
          let aZ = null,
            sZ = null,
            GZ = !1;
          switch (ZZ) {
            case 0:
              break;
            case 90:
              aZ = fZ - 1, GZ = !0;
              break;
            case 180:
              aZ = fZ - 1, sZ = QZ - 1;
              break;
            case 270:
              sZ = QZ - 1, GZ = !0;
              break;
            default:
              throw new Error(`Invalid rotation: ${ZZ}`)
          }
          return {
            xRotationMappedOrigin: aZ,
            zRotationMappedOrigin: sZ,
            shouldSwapXZ: GZ
          }
        }(fZ, rZ, NZ), IZ = Qf.for(UZ.j), CZ = GZ.map((ZZ => (0, UZ.g)(IZ.turnBlockId((0, UZ.k)(ZZ), fZ, !1)))), KZ = [];
        pZ.forEach(((ZZ, fZ) => {
          ZZ.split(" ").forEach(((ZZ, QZ) => {
            for (let aZ = 0; aZ < ZZ.length; aZ++)
              if ("." !== ZZ[aZ]) {
                const sZ = [af(aZ, QZ, gZ), fZ, sf(aZ, QZ, gZ)];
                KZ.push({
                  offset: sZ,
                  block: CZ[ZZ.charCodeAt(aZ) - "a".charCodeAt(0)]
                })
              }
          }))
        })), aZ = {
          size: [rZ, sZ[1], NZ],
          cells: KZ
        }, pf.set(QZ, aZ)
      }
      return aZ
    }
    const rf = "plotsBuildProgressChanged",
      Nf = new Map;

    function gf(ZZ, fZ, QZ) {
      let aZ = 0,
        sZ = 0;
      return function(ZZ) {
        let fZ = Nf.get(ZZ);
        if (void 0 === fZ) {
          const aZ = [];
          for (const {
              offset: fZ
            }
            of yf(ZZ, 0).cells) {
            var QZ;
            aZ[fZ[1]] = (null !== (QZ = aZ[fZ[1]]) && void 0 !== QZ ? QZ : 0) + 1
          }
          fZ = aZ, Nf.set(ZZ, fZ)
        }
        return fZ
      }(ZZ).forEach(((ZZ, QZ) => {
        aZ += ZZ, QZ > fZ && (sZ += ZZ)
      })), {
        id: ZZ,
        filled: aZ - sZ - QZ,
        total: aZ
      }
    }
    class If {
      constructor() {
        this.shown = null, this.topOpen = 0, this.progress = null
      }
      get() {
        return this.progress
      }
      show(ZZ) {
        this.shown = ZZ, this.topOpen = 0, null === ZZ && this.jI(null)
      }
      update(ZZ, fZ, QZ) {
        const aZ = this.shown;
        null !== aZ && (ZZ >= fZ && (this.topOpen = QZ), this.jI(gf(aZ.id, fZ - aZ.y, ZZ >= fZ ? QZ : this.topOpen + QZ)))
      }
      jI(ZZ) {
        const fZ = this.progress;
        (null === ZZ || void 0 === ZZ ? void 0 : ZZ.id) === (null === fZ || void 0 === fZ ? void 0 : fZ.id) && (null === ZZ || void 0 === ZZ ? void 0 : ZZ.filled) === (null === fZ || void 0 === fZ ? void 0 : fZ.filled) && (null === ZZ || void 0 === ZZ ? void 0 : ZZ.total) === (null === fZ || void 0 === fZ ? void 0 : fZ.total) || (this.progress = ZZ, bZ.l.jI(rf, ZZ, !0))
      }
    }
    const Cf = "plotsPlotChanged",
      Kf = "plotsGuideChanged",
      vf = "plotsGuideDone";
    class uf {
      constructor() {
        this.plot = ["none"], this.guide = ["none"]
      }
      getPlot() {
        return this.plot
      }
      receivePlot(ZZ) {
        this.plot = ZZ, bZ.l.jI(Cf, ZZ, !0)
      }
      getGuide() {
        return this.guide
      }
      receiveGuide(ZZ) {
        this.guide = ZZ, bZ.l.jI(Kf, ZZ, !0)
      }
      receiveGuideDone() {
        bZ.l.jI(vf, void 0, !0)
      }
    }
    var qf = QZ(1590),
      zf = QZ(66524),
      hf = QZ(39594),
      of = QZ(1935);

    function nf(ZZ) {
      let {
        onSkip: fZ,
        className: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, gZ.J)();
      return (0, iZ.jsx)("button", {
        type: "button",
        className: CZ()("PlotsGuideSkipButton", QZ),
        ...(0, of.f)(fZ, "pointerup"),
        children: aZ("tutorial:skip")
      })
    }

    function Jf(ZZ) {
      let {
        target: fZ,
        placement: QZ,
        spotlight: aZ = null,
        children: sZ
      } = ZZ;
      const {
        t: pZ
      } = (0, gZ.J)(), yZ = (0, GZ.useRef)(fZ);
      return yZ.current = fZ, (0, qf.p)("popup", yZ, null === aZ ? null : aZ.onSkip, null !== aZ, null, "controller:menusSkipTutorial"), (0, iZ.jsxs)(hf.d, {
        target: fZ,
        placement: QZ,
        className: CZ()("PlotsGuideBubble", {
          Passive: null === aZ
        }),
        spotlight: null !== aZ,
        spotlightMargin: 30,
        children: [(0, iZ.jsxs)("div", {
          className: "PlotsGuideBubbleHeader",
          children: [(0, iZ.jsx)("img", {
            className: "PlotsGuideBubblePortrait",
            src: zf,
            alt: "",
            draggable: !1
          }), (0, iZ.jsx)("span", {
            className: "PlotsGuideBubbleSpeaker",
            children: pZ("plotsGame:maverickName")
          }), null !== aZ && (0, iZ.jsx)(nf, {
            onSkip: aZ.onSkip
          })]
        }), (0, iZ.jsx)("p", {
          className: "PlotsGuideBubbleText",
          children: sZ
        })]
      })
    }

    function bf(ZZ) {
      let {
        className: fZ,
        icon: QZ,
        title: aZ,
        children: sZ
      } = ZZ;
      return (0, iZ.jsxs)("div", {
        className: CZ()("PlotsCard", fZ),
        role: "status",
        "data-passing-over-row": "",
        children: [(0, iZ.jsx)("span", {
          className: "PlotsCardIcon",
          children: (0, iZ.jsx)(qZ.d, {
            name: QZ
          })
        }), (0, iZ.jsxs)("div", {
          className: "PlotsCardBody",
          children: [(0, iZ.jsx)("div", {
            className: "PlotsCardTitle SmallTextBold",
            children: aZ
          }), sZ]
        })]
      })
    }

    function Af(ZZ) {
      let {
        progress: fZ,
        goal: QZ
      } = ZZ;
      const aZ = Math.min(fZ, QZ);
      return (0, iZ.jsxs)("div", {
        className: "PlotsProgress",
        children: [(0, iZ.jsx)("div", {
          className: "PlotsProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": QZ,
          "aria-valuenow": aZ,
          children: (0, iZ.jsx)("div", {
            className: "PlotsProgressBarFill",
            style: {
              transform: `scaleX(${aZ/QZ})`
            }
          })
        }), (0, iZ.jsxs)("span", {
          className: "PlotsProgressCount",
          children: [aZ, "/", QZ]
        })]
      })
    }

    function Wf(ZZ) {
      let {
        progress: fZ,
        guide: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, gZ.J)(), {
        isTouchScreen: sZ
      } = (0, yZ.p)(["isTouchScreen"]), GZ = fZ.filled < 5;
      return (0, iZ.jsxs)(iZ.Fragment, {
        children: [(GZ || fZ.total - fZ.filled <= 5) && (0, iZ.jsx)("div", {
          className: "PlotsGuideHandLayer",
          children: (0, iZ.jsx)("div", {
            ref: QZ.bindHand,
            className: "PlotsGuideHand",
            children: (0, iZ.jsx)(qZ.d, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon"
            })
          })
        }), (0, iZ.jsx)(uZ.e, {
          placement: "bottom",
          children: (0, iZ.jsxs)(bf, {
            icon: "hammer",
            title: aZ(LZ(fZ.id).displayName.translationKey),
            children: [GZ && (0, iZ.jsx)("div", {
              className: "PlotsCardHint SmallTextLight",
              children: sZ ? aZ("plotsGame:guideBuildTouch") : Sf(aZ)
            }), (0, iZ.jsx)(Af, {
              progress: fZ.filled,
              goal: fZ.total
            })]
          })
        })]
      })
    }

    function Sf(ZZ) {
      const fZ = NZ.s["alt-fire"][0];
      return "Mouse3" === fZ ? ZZ("plotsGame:guideBuildRightClick") : ZZ("plotsGame:guideBuildKeys", {
        key: (0, NZ.l)(fZ)
      })
    }

    function Lf() {
      return (0, iZ.jsx)("div", {
        className: "PlotsGuideDragHand",
        children: (0, iZ.jsx)(qZ.d, {
          name: "hand-back-point-up",
          className: "SmallTextBold TouchTutorialIcon"
        })
      })
    }
    var ef = QZ(1364),
      Mf = QZ(1381),
      Xf = QZ(1608),
      df = QZ(5803),
      Ef = QZ(45866),
      tf = QZ(10297);
    const Hf = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0],
      [0, -1, 0]
    ];
    var Pf = QZ(10316),
      Uf = QZ(65990),
      kf = QZ(10310);
    const Vf = {
      1: [0, -1],
      2: [-1, 0],
      3: [0, 1],
      4: [1, 0]
    };

    function Df(ZZ) {
      let [fZ, QZ] = ZZ;
      return [-QZ, fZ]
    }

    function Yf(ZZ, fZ) {
      return ZZ[0] === fZ[0] && ZZ[1] === fZ[1]
    }

    function Of(ZZ, fZ) {
      return ZZ[0] * fZ[0] + ZZ[1] * fZ[1] === 0
    }
    const Ff = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];
    var Tf = QZ(10334);

    function Rf(ZZ, fZ, QZ, aZ, sZ) {
      return fZ < Tf.r || fZ >= Tf.r + Tf.u || Math.floor(ZZ / Tf.z) === Math.floor(aZ / Tf.z) && Math.floor(QZ / Tf.z) === Math.floor(sZ / Tf.z)
    }
    const mf = "Splitter",
      lf = "Sorting Gate",
      xf = new Set(Tf.P),
      wf = new Set([...Tf.P, "Belt Loader", "Fast Loader", lf]),
      jf = new Set(Tf.y),
      Bf = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0],
        [0, -1, 0]
      ];

    function ZQ(ZZ) {
      var fZ, QZ;
      return null !== (fZ = null === (QZ = UZ.j[ZZ]) || void 0 === QZ ? void 0 : QZ.meta.rootName) && void 0 !== fZ ? fZ : ""
    }

    function fQ(ZZ) {
      return ZQ(ZZ) === Tf.i && (0, Tf.Z)(UZ.j[ZZ].name)
    }
    var QQ = QZ(10305),
      aQ = QZ(10324);
    const sQ = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function GQ(ZZ) {
      var fZ, QZ;
      const aZ = null === (fZ = UZ.j[ZZ]) || void 0 === fZ ? void 0 : fZ.meta;
      return (null === aZ || void 0 === aZ ? void 0 : aZ.rootName) !== aQ.m ? null : {
        rot: null !== (QZ = aZ.rot) && void 0 !== QZ ? QZ : 1,
        half: (0, aQ.d)(aZ.rootName, aZ.metaStr)
      }
    }

    function pQ(ZZ, fZ, QZ, aZ) {
      return GQ(ZZ(fZ, QZ, aZ))
    }

    function yQ(ZZ, fZ) {
      return null !== fZ ? (0, aQ.c)(aQ.m, ZZ, fZ) : 1 === ZZ ? aQ.m : `${aQ.m}|meta|rot${ZZ}`
    }

    function rQ(ZZ, fZ, QZ, aZ, sZ) {
      let {
        rot: GZ,
        half: pZ
      } = sZ;
      const [yZ, rZ] = (0, aQ.j)(GZ, pZ), NZ = pQ(ZZ, fZ + yZ, QZ, aZ + rZ);
      return null !== NZ && NZ.rot === GZ && NZ.half === aQ.o[pZ]
    }

    function NQ(ZZ, fZ, QZ, aZ, sZ) {
      return null === sZ.half || !rQ(ZZ, fZ, QZ, aZ, sZ)
    }
    var gQ = QZ(10352),
      IQ = QZ(65976),
      CQ = QZ(10360);
    const KQ = [0, 1, 4, 5];

    function vQ(ZZ, fZ, QZ, aZ) {
      return 0 !== fZ && (QZ ? function(ZZ, fZ) {
        return fZ === CQ.o || void 0 === (0, IQ.w)(ZZ) || (0, IQ.h)(ZZ) === (0, CQ.I)(fZ)
      }(ZZ, fZ) : !aZ || void 0 === (0, IQ.w)(ZZ) || fZ === CQ.o)
    }

    function uQ(ZZ, fZ, QZ, aZ, sZ, GZ) {
      let pZ = 0;
      for (const yZ of KQ) {
        const [rZ, NZ, gZ] = gQ.j[yZ], IZ = ZZ(fZ + rZ, QZ + NZ, aZ + gZ), CZ = (0, IQ.k)(IZ);
        if (0 === CZ || (0, IQ.p)(IZ) !== sZ) continue;
        const KZ = 1 << (1 ^ yZ),
          vZ = CZ === CQ.o ? (0, IQ.m)(IZ) : (0, CQ.D)(CZ, 0),
          uZ = CZ === CQ.o || void 0 === (0, IQ.w)(IZ) || 0 !== ((0, IQ.h)(IZ) & KZ),
          qZ = CZ !== CQ.o || 0 !== (GZ & 1 << yZ);
        vZ & KZ && uZ && qZ && (pZ |= 1 << yZ)
      }
      return pZ
    }

    function qQ(ZZ, fZ, QZ, aZ) {
      return ZZ.find((ZZ => {
        let {
          pos: sZ
        } = ZZ;
        return sZ[0] === fZ && sZ[1] === QZ && sZ[2] === aZ
      }))
    }

    function zQ(ZZ, fZ, QZ, aZ, sZ) {
      const GZ = (0, IQ.h)(sZ),
        pZ = (0, IQ.j)(sZ);
      if ((GZ & pZ) === pZ) return sZ;
      let yZ = GZ;
      return gQ.j.forEach(((GZ, rZ) => {
        let [NZ, gZ, IZ] = GZ;
        if (0 === (yZ & pZ & 1 << rZ)) return;
        const CZ = ZZ(fZ + NZ, QZ + gZ, aZ + IZ);
        (0, IQ.C)(CZ, sZ) || function(ZZ, fZ, QZ) {
          const aZ = (0, IQ.p)(ZZ);
          return 0 === (CQ.q & 1 << QZ) && void 0 !== aZ && (0, IQ.p)(fZ) === aZ && 0 !== ((0, IQ.m)(fZ) & 1 << (0, gQ.t)(QZ))
        }(sZ, CZ, rZ) || (yZ &= ~(1 << rZ))
      })), yZ === GZ ? sZ : (0, IQ.z)(sZ, yZ)
    }
    var hQ = QZ(66237),
      oQ = QZ(6640);

    function nQ(ZZ) {
      const fZ = UZ.j[ZZ];
      if (void 0 === fZ || 0 === ZZ) return null;
      const {
        rootName: QZ,
        rot: aZ,
        open: sZ,
        metaStr: GZ
      } = fZ.meta;
      return "door" !== UZ.j[QZ].model || QZ.startsWith("_") || null === aZ || null === sZ ? null : {
        root: QZ,
        rot: aZ,
        open: sZ,
        hingeRight: (0, oQ.k)(GZ)
      }
    }

    function JQ(ZZ) {
      let {
        root: fZ,
        rot: QZ,
        open: aZ,
        hingeRight: sZ
      } = ZZ;
      return sZ ? (0, UZ.k)((0, oQ.m)(fZ, QZ, aZ)) : 1 !== QZ || aZ ? (0, UZ.k)(`${fZ}|meta|rot${QZ}|${aZ?"open":"closed"}`) : (0, UZ.k)(fZ)
    }
    const cQ = [new class {
      constructor() {
        this.reshapeOffsets = Ff
      }
      handles(ZZ) {
        var fZ;
        return "Stairs" === (null === (fZ = UZ.j[ZZ]) || void 0 === fZ ? void 0 : fZ.model)
      }
      affects(ZZ) {
        return this.handles(ZZ)
      }
      shape(ZZ, fZ, QZ, aZ, sZ) {
        const GZ = this.stairsOf(sZ),
          pZ = this.cornerAt(ZZ, fZ, QZ, aZ, GZ),
          yZ = GZ.half === kf.c.top ? "top" : "bot";
        return (0, UZ.k)(`${UZ.j[sZ].meta.rootName}|meta|rot${GZ.rot}|${yZ}${null===pZ?"":`|${pZ}`}`)
      }
      stairsOf(ZZ) {
        const {
          rot: fZ,
          halfblockPlacement: QZ
        } = UZ.j[ZZ].meta;
        return {
          rot: fZ,
          half: QZ
        }
      }
      stairsAt(ZZ, fZ, QZ, aZ) {
        const sZ = ZZ(fZ, QZ, aZ);
        return this.handles(sZ) ? this.stairsOf(sZ) : null
      }
      cornerAt(ZZ, fZ, QZ, aZ, sZ) {
        let {
          rot: GZ,
          half: pZ
        } = sZ;
        const yZ = Vf[GZ],
          rZ = sZ => {
            let [yZ, rZ] = sZ;
            const NZ = this.stairsAt(ZZ, fZ + yZ, QZ, aZ + rZ);
            return null !== NZ && NZ.rot === GZ && NZ.half === pZ
          },
          NZ = this.stairsAt(ZZ, fZ + yZ[0], QZ, aZ + yZ[1]);
        if (null !== NZ && NZ.half === pZ) {
          const ZZ = Vf[NZ.rot];
          if (Of(yZ, ZZ) && !rZ([-ZZ[0], -ZZ[1]])) return Yf(ZZ, Df(yZ)) ? "outerLeft" : "outerRight"
        }
        const gZ = this.stairsAt(ZZ, fZ - yZ[0], QZ, aZ - yZ[1]);
        if (null !== gZ && gZ.half === pZ) {
          const ZZ = Vf[gZ.rot];
          if (Of(yZ, ZZ) && !rZ(ZZ)) return Yf(ZZ, Df(yZ)) ? "innerLeft" : "innerRight"
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = Hf, this.rootIds = new Set(tf.l.map((ZZ => (0, UZ.k)(ZZ))))
      }
      handles(ZZ) {
        var fZ;
        const QZ = null === (fZ = UZ.j[ZZ]) || void 0 === fZ ? void 0 : fZ.meta;
        return void 0 !== QZ && this.rootIds.has(QZ.rootId)
      }
      affects(ZZ) {
        return this.handles(ZZ)
      }
      placedBy(ZZ) {
        return UZ.j[ZZ].meta.rootName === tf.o ? null : tf.o
      }
      shape(ZZ, fZ, QZ, aZ, sZ) {
        const {
          rootId: GZ,
          rootName: pZ,
          rot: yZ
        } = UZ.j[sZ].meta;
        let rZ = 0;
        return tf.t[yZ].forEach(((sZ, pZ) => {
          var NZ;
          let [gZ, IZ, CZ] = sZ;
          const KZ = null === (NZ = UZ.j[ZZ(fZ + gZ, QZ + IZ, aZ + CZ)]) || void 0 === NZ ? void 0 : NZ.meta;
          (null === KZ || void 0 === KZ ? void 0 : KZ.rootId) === GZ && KZ.rot === yZ && (rZ |= 1 << pZ)
        })), (0, UZ.k)((0, tf.i)(pZ, yZ, rZ))
      }
    }, ...Pf.b.map((ZZ => new Uf.e(ZZ))), new class {
      constructor() {
        this.reshapeOffsets = Bf
      }
      handles(ZZ) {
        const fZ = ZQ(ZZ);
        return xf.has(fZ) || fZ === Tf.i
      }
      affects(ZZ) {
        const fZ = ZQ(ZZ);
        return wf.has(fZ) || jf.has(fZ) || fZ === mf || fZ === Tf.i || void 0 !== Tf.b[fZ]
      }
      shape(ZZ, fZ, QZ, aZ, sZ, GZ) {
        const {
          rootName: pZ,
          rot: yZ
        } = UZ.j[sZ].meta;
        return pZ === Tf.i ? GZ ? sZ : function(ZZ, fZ, QZ, aZ, sZ) {
          const [GZ, pZ] = Tf.e[sZ - 1];
          for (let yZ = 1; yZ <= Tf.M; yZ++) {
            const [rZ, NZ] = [fZ - GZ * yZ, aZ - pZ * yZ], gZ = ZZ(rZ, QZ, NZ);
            if (ZQ(gZ) === Tf.i && UZ.j[gZ].meta.rot === sZ && Rf(fZ, QZ, aZ, rZ, NZ)) return (0, UZ.k)((0, Tf.eb)(sZ, !fQ(gZ)))
          }
          return (0, UZ.k)((0, Tf.eb)(sZ, !1))
        }(ZZ, fZ, QZ, aZ, yZ) : (0, UZ.k)((0, Tf.R)(pZ, yZ, function(ZZ, fZ, QZ, aZ, sZ) {
          const [GZ, pZ] = Tf.e[sZ - 1], yZ = (sZ, GZ) => function(ZZ, fZ, QZ) {
            var aZ;
            const sZ = null === (aZ = UZ.j[ZZ]) || void 0 === aZ ? void 0 : aZ.meta;
            if (!sZ) return !1;
            const GZ = sZ.rootName,
              pZ = wf.has(GZ) || fQ(ZZ);
            if (!pZ && !jf.has(GZ) && GZ !== mf) return !1;
            const [yZ, rZ] = Tf.e[sZ.rot - 1];
            if (pZ && yZ === -fZ && rZ === -QZ) return !0;
            if (jf.has(GZ)) return yZ === fZ && rZ === QZ;
            const NZ = UZ.j[ZZ].name;
            return (GZ === mf ? (0, Tf.cb)(NZ, yZ, rZ) : GZ === lf ? [(0, Tf.U)(NZ, yZ, rZ)] : []).some((ZZ => {
              let [aZ, sZ] = ZZ;
              return aZ === -fZ && sZ === -QZ
            }))
          }(ZZ(fZ + sZ, QZ, aZ + GZ), sZ, GZ), rZ = ZZ(fZ - GZ, QZ, aZ - pZ), NZ = ZQ(rZ) === mf && UZ.j[rZ].meta.rot === sZ, gZ = 1 === Tf.b[ZQ(ZZ(fZ, QZ - 1, aZ))] || -1 === Tf.b[ZQ(ZZ(fZ, QZ + 1, aZ))];
          if (gZ || NZ || yZ(-GZ, -pZ)) return null;
          const IZ = yZ(-pZ, GZ),
            CZ = yZ(pZ, -GZ);
          if (IZ === CZ) return null;
          return IZ ? "turnLeft" : "turnRight"
        }(ZZ, fZ, QZ, aZ, yZ)))
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = sQ, this.rootId = (0, UZ.k)(aQ.m)
      }
      handles(ZZ) {
        var fZ;
        return (null === (fZ = UZ.j[ZZ]) || void 0 === fZ ? void 0 : fZ.meta.rootId) === this.rootId
      }
      affects(ZZ) {
        return this.handles(ZZ)
      }
      shape(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
        const yZ = GQ(sZ);
        return GZ ? (0, UZ.k)(yQ(yZ.rot, this.reshapedHalf(ZZ, fZ, QZ, aZ, yZ))) : (0, UZ.k)(yQ(yZ.rot, pZ ? null : this.placedHalf(ZZ, fZ, QZ, aZ, yZ.rot)))
      }
      placedHalf(ZZ, fZ, QZ, aZ, sZ) {
        const [GZ, pZ] = QQ.e[sZ];
        for (const [yZ, rZ] of [
            ["right", 1],
            ["left", -1]
          ]) {
          const NZ = fZ + rZ * GZ,
            gZ = aZ + rZ * pZ,
            IZ = pQ(ZZ, NZ, QZ, gZ);
          if (null !== IZ && IZ.rot === sZ && NQ(ZZ, NZ, QZ, gZ, IZ)) return yZ
        }
        return null
      }
      reshapedHalf(ZZ, fZ, QZ, aZ, sZ) {
        if (null !== sZ.half && rQ(ZZ, fZ, QZ, aZ, sZ)) return sZ.half;
        for (const GZ of ["right", "left"]) {
          const [pZ, yZ] = (0, aQ.j)(sZ.rot, GZ), rZ = pQ(ZZ, fZ + pZ, QZ, aZ + yZ);
          if (null !== rZ && rZ.rot === sZ.rot && rZ.half === aQ.o[GZ]) return GZ
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = gQ.j
      }
      handles(ZZ) {
        return void 0 !== (0, IQ.w)(ZZ) || 0 !== (0, IQ.k)(ZZ)
      }
      affects(ZZ) {
        return this.handles(ZZ)
      }
      shape(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ) {
        if (vQ(sZ, (0, IQ.k)(sZ), GZ, pZ)) return GZ && void 0 !== yZ && ! function(ZZ, fZ, QZ, aZ) {
          return ZZ.some((ZZ => {
            let {
              pos: [sZ, GZ, pZ]
            } = ZZ;
            return GZ === QZ && Math.abs(sZ - fZ) + Math.abs(pZ - aZ) <= 1
          }))
        }(yZ, fZ, QZ, aZ) ? sZ : this.standingPane(ZZ, fZ, QZ, aZ, sZ, GZ, yZ);
        if (GZ) return zQ(ZZ, fZ, QZ, aZ, sZ);
        const rZ = (0, IQ.e)(sZ);
        return (0, IQ.z)(sZ, pZ ? rZ : rZ | (0, IQ.j)(sZ))
      }
      standingPane(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
        const yZ = (0, IQ.p)(sZ);
        if (void 0 === yZ) return sZ;
        const rZ = void 0 === (0, IQ.w)(sZ),
          NZ = (0, IQ.k)(sZ),
          gZ = 0 === NZ ? 0 : NZ === CQ.o ? (0, IQ.m)(sZ) : (0, CQ.D)(NZ, 0),
          IZ = GZ && void 0 !== pZ && !rZ ? function(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ) {
            const rZ = (0, IQ.q)(sZ),
              NZ = void 0 === rZ ? 0 : (0, CQ.D)(rZ, 0);
            if (0 === NZ || (pZ & NZ) !== NZ || void 0 !== qQ(yZ, fZ, QZ, aZ)) return 0;
            const gZ = uQ(((fZ, QZ, aZ) => {
              var sZ, GZ;
              return null !== (sZ = null === (GZ = qQ(yZ, fZ, QZ, aZ)) || void 0 === GZ ? void 0 : GZ.fromBlock) && void 0 !== sZ ? sZ : ZZ(fZ, QZ, aZ)
            }), fZ, QZ, aZ, GZ, pZ);
            return (gZ & NZ) === NZ ? gZ & ~pZ : 0
          }(ZZ, fZ, QZ, aZ, sZ, yZ, gZ, pZ) : 0,
          CZ = uQ(ZZ, fZ, QZ, aZ, yZ, gZ) & ~IZ,
          {
            kind: KZ,
            arms: vZ,
            sheet: uZ
          } = (0, CQ.S)((0, IQ.q)(sZ), CZ, function(ZZ) {
            return (0, IQ.k)(ZZ) === CQ.o ? (0, IQ.m)(ZZ) : 0
          }(sZ), function(ZZ, fZ, QZ, aZ, sZ) {
            let GZ = 0;
            for (const pZ of KQ) {
              if (0 === (sZ & 1 << pZ)) continue;
              const [yZ, rZ, NZ] = gQ.j[pZ], gZ = ZZ(fZ + yZ, QZ + rZ, aZ + NZ), IZ = (0, IQ.k)(gZ);
              0 !== IZ && (0 === ((IZ === CQ.o ? (0, IQ.m)(gZ) : (0, CQ.D)(IZ, 0)) & 1 << (1 ^ pZ)) && (GZ |= 1 << pZ))
            }
            return GZ
          }(ZZ, fZ, QZ, aZ, gZ)),
          qZ = rZ ? 0 : GZ ? (0, IQ.h)(sZ) & CQ.q : CQ.q;
        if (KZ === CQ.o) return (0, IQ.u)(yZ, KZ, vZ | qZ, uZ);
        const zZ = 0 !== IZ && KZ === (0, IQ.q)(sZ) ? vZ & CZ : vZ;
        return (0, IQ.u)(yZ, KZ, rZ ? 0 : zZ | qZ)
      }
    }, new hQ.d, new class {
      constructor() {
        this.reshapeOffsets = []
      }
      handles(ZZ) {
        return null !== nQ(ZZ)
      }
      affects() {
        return !1
      }
      shape(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
        const yZ = nQ(sZ);
        if (GZ || null === yZ) return sZ;
        const [rZ, NZ] = QQ.e[yZ.rot], gZ = nQ(ZZ(fZ + rZ, QZ, aZ + NZ)), IZ = !pZ && null !== gZ && gZ.root === yZ.root && gZ.rot === yZ.rot && !gZ.hingeRight;
        return JQ({
          ...yZ,
          hingeRight: IZ
        })
      }
    }];

    function bQ(ZZ) {
      for (const aZ of cQ) {
        var fZ, QZ;
        if (aZ.handles(ZZ)) return null !== (fZ = null === (QZ = aZ.placedBy) || void 0 === QZ ? void 0 : QZ.call(aZ, ZZ)) && void 0 !== fZ ? fZ : null
      }
      return null
    }
    const AQ = ["Chest", "Loot Chest", "Moonstone Chest"],
      WQ = [{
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

    function SQ(ZZ) {
      return WQ.find((fZ => fZ.exactMatch ? ZZ === fZ.name : ZZ.includes(fZ.name)))
    }
    var LQ = QZ(43182),
      eQ = QZ(167),
      MQ = QZ(54679);
    const XQ = new Map([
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
      dQ = [...LQ.e.blockRemoveActionRoots, ...AQ, ...tf.l, "Board", "Code Block", "Custom Lobby Block"],
      EQ = /^(open|closed|(inner|outer)(Left|Right)|Stacked|books\d+|Roots|\w*GrassRoots|Growing|FreshlyGrown|empty|full|Lit)$/;
    let tQ = null;

    function iQ() {
      return tQ ??= function() {
        const ZZ = HQ(),
          fZ = Math.max(...ZZ.map((ZZ => UZ.j[ZZ].id))) + 1,
          QZ = new Int32Array(fZ),
          aZ = new Int32Array(fZ),
          sZ = new Uint8Array(fZ).fill(1),
          GZ = new Uint8Array(fZ),
          pZ = new Uint8Array(fZ),
          yZ = new Array(fZ).fill("Air"),
          rZ = new Map,
          NZ = ZZ => {
            let fZ = rZ.get(ZZ);
            return void 0 === fZ && (fZ = rZ.size + 1, rZ.set(ZZ, fZ)), fZ
          },
          gZ = new Set(dQ);
        for (const CZ of ZZ) {
          var IZ;
          const {
            id: ZZ,
            meta: fZ,
            altActionable: rZ,
            canBePlacedOver: KZ
          } = UZ.j[CZ];
          QZ[ZZ] = NZ(PQ(CZ));
          const vZ = fZ.stairsCorner;
          if (null === vZ) aZ[ZZ] = QZ[ZZ];
          else {
            const QZ = vZ.endsWith("Right");
            aZ[ZZ] = NZ(`${fZ.rootName}|rot${QZ?fZ.rot%4+1:fZ.rot}|${fZ.halfblockPlacement}|${vZ.replace("Right","Left")}`)
          }
          sZ[ZZ] = KZ ? 1 : 0, GZ[ZZ] = rZ || null !== fZ.open || CZ in MQ.c || gZ.has(fZ.rootName) || void 0 !== SQ(fZ.rootName) ? 1 : 0;
          const {
            rootName: uZ
          } = fZ;
          pZ[ZZ] = null !== fZ.open || AQ.includes(uZ) || uZ.includes("Bookshelf") || uZ.includes("Mailbox") ? 1 : 0, yZ[ZZ] = null !== (IZ = bQ(ZZ)) && void 0 !== IZ ? IZ : uZ
        }
        return {
          kinds: QZ,
          shapes: aZ,
          empty: sZ,
          inUse: GZ,
          ownAltActionMessage: pZ,
          placingItems: yZ
        }
      }(), tQ
    }

    function HQ() {
      return Object.keys(UZ.j).filter((ZZ => UZ.j[ZZ].name === ZZ))
    }

    function PQ(ZZ) {
      var fZ;
      const QZ = UZ.j[ZZ],
        {
          rootName: aZ,
          rot: sZ
        } = QZ.meta,
        GZ = (0, IQ.w)(QZ.id);
      if (0 !== (0, IQ.e)(QZ.id)) {
        if (void 0 !== GZ && GZ !== QZ.id) return PQ(UZ.j[GZ].name)
      } else if (void 0 !== GZ || 0 !== (0, IQ.k)(QZ.id)) return aZ;
      const [, ...pZ] = (null !== (fZ = QZ.rootMetaDesc) && void 0 !== fZ ? fZ : ZZ).split("|"), yZ = pZ.filter((ZZ => !("meta" === ZZ || EQ.test(ZZ) || (0, Pf.q)(QZ) && /^[nesw]+$/.test(ZZ) || tf.l.includes(aZ) && /^[lrud]+$/.test(ZZ) || eQ.q.includes(aZ) && /^(left|right)$/.test(ZZ))));
      return [aZ, ...yZ].map((ZZ => "fenceGate" === QZ.model && ZZ === `rot${sZ}` ? "rot" + ((sZ - 1) % 2 + 1) : ZZ)).join("|")
    }

    function UQ(ZZ, fZ) {
      const {
        kinds: QZ,
        shapes: aZ
      } = iQ();
      return QZ[ZZ] === QZ[fZ] || aZ[ZZ] === aZ[fZ]
    }

    function kQ(ZZ) {
      return 1 === iQ().empty[ZZ]
    }

    function VQ(ZZ) {
      return iQ().placingItems[ZZ]
    }

    function DQ(ZZ) {
      return XQ.get(UZ.j[ZZ].meta.rootName)
    }
    var YQ = QZ(66593),
      OQ = QZ(913);
    class FQ {
      constructor(ZZ) {
        this.api = ZZ, this.chunks = [], this.versions = [], this.lastCheckMs = -1 / 0
      }
      watch(ZZ) {
        const fZ = OQ.h.IC;
        this.chunks = [];
        for (let QZ = 0; QZ < ZZ.length; QZ += 3) {
          const aZ = Math.floor(ZZ[QZ] / fZ),
            sZ = Math.floor(ZZ[QZ + 1] / fZ),
            GZ = Math.floor(ZZ[QZ + 2] / fZ);
          this.watches(aZ, sZ, GZ) || this.chunks.push(aZ, sZ, GZ)
        }
        this.versions = [], this.lastCheckMs = -1 / 0, this.changed()
      }
      changed() {
        const ZZ = performance.now();
        if (ZZ - this.lastCheckMs < 100) return !1;
        this.lastCheckMs = ZZ;
        let fZ = !1;
        for (let QZ = 0; QZ < this.chunks.length; QZ += 3) {
          const ZZ = this.api.getChunkVersion(this.chunks[QZ], this.chunks[QZ + 1], this.chunks[QZ + 2]);
          this.versions[QZ / 3] !== ZZ && (this.versions[QZ / 3] = ZZ, fZ = !0)
        }
        return fZ
      }
      watches(ZZ, fZ, QZ) {
        for (let aZ = 0; aZ < this.chunks.length; aZ += 3)
          if (this.chunks[aZ] === ZZ && this.chunks[aZ + 1] === fZ && this.chunks[aZ + 2] === QZ) return !0;
        return !1
      }
    }
    var TQ = QZ(66591);

    function RQ(ZZ, fZ, QZ, aZ, sZ) {
      if (!ZZ.isBlockInLoadedChunk(fZ, aZ - 6, QZ) || !ZZ.isBlockInLoadedChunk(fZ, aZ + 6 + sZ, QZ) || !ZZ.canModifyBlockAt(fZ, aZ, QZ)) return NaN;
      let GZ = aZ - 1;
      if (0 !== ZZ.getBlockId(fZ, GZ, QZ)) {
        for (; GZ < aZ + 6 && 0 !== ZZ.getBlockId(fZ, GZ + 1, QZ);) GZ++;
        return GZ
      }
      for (; GZ > aZ - 6;)
        if (GZ--, 0 !== ZZ.getBlockId(fZ, GZ, QZ)) return GZ;
      return NaN
    }

    function mQ(ZZ, fZ, QZ, aZ, sZ) {
      let GZ = 0;
      for (let pZ = aZ + 1; pZ <= aZ + sZ; pZ++) 0 !== ZZ.getBlockId(fZ, pZ, QZ) && GZ++;
      return GZ
    }

    function lQ(ZZ) {
      const fZ = new Map;
      for (const pZ of ZZ) {
        var QZ;
        if (Number.isNaN(pZ)) return null;
        fZ.set(pZ, (null !== (QZ = fZ.get(pZ)) && void 0 !== QZ ? QZ : 0) + 1)
      }
      let aZ = NaN,
        sZ = 0;
      for (const [pZ, yZ] of fZ)(yZ > sZ || yZ === sZ && pZ < aZ) && (aZ = pZ, sZ = yZ);
      let GZ = 0;
      for (const pZ of ZZ) GZ += Math.abs(pZ - aZ);
      return GZ
    }

    function xQ(ZZ, fZ, QZ, aZ) {
      const {
        eye: sZ,
        forward: GZ,
        tanHalfFovX: pZ,
        tanHalfFovY: yZ
      } = ZZ, [rZ, NZ] = function(ZZ) {
        let [fZ, QZ, aZ] = ZZ;
        const sZ = Math.hypot(fZ, aZ),
          [GZ, pZ] = [aZ / sZ, -fZ / sZ];
        return [
          [GZ, 0, pZ],
          [QZ * pZ, aZ * GZ - fZ * pZ, -QZ * GZ]
        ]
      }(GZ), [gZ, IZ] = [fZ * pZ, QZ * yZ], CZ = GZ[0] + gZ * rZ[0] + IZ * NZ[0], KZ = GZ[1] + IZ * NZ[1], vZ = GZ[2] + gZ * rZ[2] + IZ * NZ[2], uZ = (aZ - sZ[1]) / KZ;
      return uZ > 0 && uZ < 1 / 0 ? [sZ[0] + uZ * CZ, sZ[2] + uZ * vZ] : null
    }
    const wQ = "plotsBlueprintPlacementChanged",
      jQ = {
        size: .9,
        alpha: .2,
        crossed: !1
      };
    class BQ {
      constructor(ZZ, fZ) {
        this.api = ZZ, this.localPlayerId = fZ, this.placing = null, this.view = null, this.camera = {
          eye: [0, 0, 0],
          forward: [0, 0, 1],
          tanHalfFovX: 1,
          tanHalfFovY: 1
        }, this.chunkWatch = void 0, this.meshes = void 0, this.start = ZZ => {
          var fZ, QZ, aZ, GZ;
          const pZ = null !== (fZ = null === (QZ = this.placing) || void 0 === QZ ? void 0 : QZ.rotation) && void 0 !== fZ ? fZ : 0,
            {
              size: yZ
            } = yf(ZZ, pZ),
            rZ = this.api.eW(this.localPlayerId),
            [NZ, gZ] = null !== (aZ = null !== (GZ = function(ZZ, fZ, QZ, aZ) {
              const [sZ, GZ, pZ] = fZ, [yZ, rZ, NZ] = [Math.floor(QZ[0]), Math.floor(QZ[1]), Math.floor(QZ[2])], gZ = 6 + Math.max(sZ, pZ) / 2, [IZ, CZ] = [Math.ceil(gZ + sZ / 2), Math.ceil(gZ + pZ / 2)], [KZ, vZ] = [yZ - IZ, NZ - CZ], [uZ, qZ] = [2 * IZ + 1, 2 * CZ + 1], zZ = new Float64Array(uZ * qZ), hZ = new Uint16Array(uZ * qZ);
              for (let bZ = 0; bZ < uZ; bZ++)
                for (let fZ = 0; fZ < qZ; fZ++) {
                  const QZ = RQ(ZZ, KZ + bZ, vZ + fZ, rZ, GZ);
                  zZ[bZ * qZ + fZ] = QZ, Number.isNaN(QZ) || (hZ[bZ * qZ + fZ] = mQ(ZZ, KZ + bZ, vZ + fZ, QZ, GZ))
                }
              const oZ = Math.hypot(aZ[0], aZ[2]),
                nZ = [];
              let JZ = null,
                cZ = 1 / 0;
              for (let bZ = 0; bZ + sZ <= uZ; bZ++)
                for (let ZZ = 0; ZZ + pZ <= qZ; ZZ++) {
                  const [fZ, GZ] = [KZ + bZ, vZ + ZZ], [rZ, IZ] = [fZ + sZ / 2 - QZ[0], GZ + pZ / 2 - QZ[2]], CZ = Math.hypot(rZ, IZ);
                  if (CZ > gZ || yZ >= fZ - 2 && yZ < fZ + sZ + 2 && NZ >= GZ - 2 && NZ < GZ + pZ + 2) continue;
                  nZ.length = 0;
                  let uZ = 0;
                  for (let QZ = 0; QZ < sZ; QZ++)
                    for (let fZ = 0; fZ < pZ; fZ++) nZ.push(zZ[(bZ + QZ) * qZ + ZZ + fZ]), uZ += hZ[(bZ + QZ) * qZ + ZZ + fZ];
                  const AZ = lQ(nZ);
                  if (null === AZ) continue;
                  const WZ = CZ + 3 * (AZ + uZ) + (1 - (0 === oZ ? 1 : (rZ * aZ[0] + IZ * aZ[2]) / (CZ * oZ))) / 2 * 6;
                  WZ < cZ && (cZ = WZ, JZ = [fZ, GZ])
                }
              return JZ
            }(this.api, yZ, rZ, this.camera.forward)) && void 0 !== GZ ? GZ : this.cornerOnTarget(yZ)) && void 0 !== aZ ? aZ : [Math.floor(rZ[0]) + 2, Math.floor(rZ[2])];
          this.placing = {
            id: ZZ,
            rotation: pZ,
            corner: [NZ, this.playerLevel(), gZ],
            sent: null,
            refusals: 0,
            hover: null,
            drag: null,
            moved: !1,
            stillSinceMs: performance.now()
          }, this.update(), this.api.sendMessageToServer(sZ, {
            plotsBlueprintAction: "plotsPreview"
          })
        }, this.rotate = () => {
          const {
            id: ZZ,
            rotation: fZ,
            corner: QZ
          } = this.placing, sZ = aZ[(aZ.indexOf(fZ) + 1) % aZ.length], [GZ, , pZ] = yf(ZZ, fZ).size, [yZ, , rZ] = yf(ZZ, sZ).size;
          this.moveTo(QZ[0] + Math.floor(GZ / 2) - Math.floor(yZ / 2), QZ[2] + Math.floor(pZ / 2) - Math.floor(rZ / 2), sZ)
        }, this.hoverAt = (ZZ, fZ) => {
          this.placing.hover = [ZZ, fZ], this.moveCentreTo(this.camera, ZZ, fZ)
        }, this.endHover = () => {
          this.placing.hover = null
        }, this.beginDrag = (ZZ, fZ) => {
          const QZ = this.placing,
            {
              eye: aZ,
              forward: sZ,
              tanHalfFovX: GZ,
              tanHalfFovY: pZ
            } = this.camera,
            yZ = {
              eye: [aZ[0], aZ[1], aZ[2]],
              forward: [sZ[0], sZ[1], sZ[2]],
              tanHalfFovX: GZ,
              tanHalfFovY: pZ
            },
            rZ = QZ.corner[1],
            NZ = xQ(yZ, ZZ, fZ, rZ);
          QZ.hover = null, QZ.drag = NZ && {
            view: yZ,
            ground: NZ,
            corner: [QZ.corner[0], QZ.corner[2]],
            level: rZ
          }
        }, this.dragTo = (ZZ, fZ) => {
          const QZ = this.placing.drag,
            aZ = QZ && xQ(QZ.view, ZZ, fZ, QZ.level);
          null !== QZ && null !== aZ && this.moveTo(QZ.corner[0] + Math.round(aZ[0] - QZ.ground[0]), QZ.corner[1] + Math.round(aZ[1] - QZ.ground[1]))
        }, this.endDrag = () => {
          this.placing.drag = null
        }, this.tap = () => {
          const ZZ = this.view;
          ZZ.waiting || (ZZ.blocked ? this.jI({
            ...ZZ,
            refusals: ++this.placing.refusals
          }) : this.build())
        }, this.build = () => {
          const ZZ = this.placing,
            {
              id: fZ,
              rotation: QZ,
              corner: aZ
            } = ZZ;
          this.api.sendMessageToServer(sZ, {
            plotsBlueprintAction: "plotsPlace",
            plotsBlueprintId: fZ,
            plotsCornerX: aZ[0],
            plotsCornerY: aZ[1],
            plotsCornerZ: aZ[2],
            plotsRotation: QZ
          }), ZZ.sent = {
            atMs: performance.now(),
            corner: [...aZ],
            rotation: QZ,
            timedOut: !1
          }, this.update()
        }, this.stop = () => {
          null !== this.placing && (this.close(), this.api.sendMessageToServer(sZ, {
            plotsBlueprintAction: "plotsPreviewOff"
          }))
        }, this.chunkWatch = new FQ(ZZ), this.meshes = new TQ.l(ZZ)
      }
      getView() {
        return this.view
      }
      oC() {
        const ZZ = this.placing;
        null !== ZZ && (null !== ZZ.sent && !ZZ.sent.timedOut && performance.now() - ZZ.sent.atMs > Ef.d ? (ZZ.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(ZZ) || this.chunkWatch.changed() || this.view.settled !== Za(ZZ, this.view.blocked)) && this.update())
      }
      afterRender(ZZ) {
        ! function(ZZ, fZ) {
          for (let QZ = 0; QZ < 3; QZ++) fZ.eye[QZ] = ZZ.cameraPosition[QZ], fZ.forward[QZ] = ZZ.cameraDirection[QZ];
          fZ.tanHalfFovX = ZZ.tanHalfFovX, fZ.tanHalfFovY = ZZ.tanHalfFovY
        }(ZZ, this.camera);
        const fZ = this.placing;
        null !== fZ && null !== fZ.hover && this.moveCentreTo(this.camera, fZ.hover[0], fZ.hover[1])
      }
      zC(ZZ) {
        const fZ = this.placing;
        if (null === fZ || null === fZ.sent || "active" !== ZZ[0]) return;
        const {
          sent: QZ
        } = fZ, [, aZ, sZ, GZ, pZ, yZ, rZ] = ZZ;
        sZ && aZ === fZ.id && rZ === QZ.rotation && GZ === QZ.corner[0] && pZ === QZ.corner[1] && yZ === QZ.corner[2] && this.close()
      }
      endFromServer() {
        null !== this.placing && this.close()
      }
      dispose() {
        this.meshes.dispose()
      }
      cornerOnTarget(ZZ) {
        let [fZ, , QZ] = ZZ;
        const aZ = this.api.getTargetedBlock();
        if (null === aZ) return null;
        const [sZ, , GZ] = aZ.position;
        return [sZ - Math.floor(fZ / 2), GZ - Math.floor(QZ / 2)]
      }
      playerLevel() {
        var ZZ;
        const [fZ, QZ, aZ] = this.api.eW(this.localPlayerId);
        if (null !== (ZZ = this.api.getLocalPlayerMovement()) && void 0 !== ZZ && ZZ.onGround) return Math.ceil(QZ - .01);
        const [sZ, GZ, pZ] = [Math.floor(fZ), Math.floor(QZ), Math.floor(aZ)];
        for (let yZ = GZ; yZ >= GZ - 2; yZ--)
          if (this.api.isSolidToPlayerBlockId(this.api.getBlockId(sZ, yZ, pZ))) return yZ + 1;
        return GZ
      }
      followPlayerLevel(ZZ) {
        if (fa(ZZ)) return !1;
        const fZ = this.playerLevel();
        return fZ !== ZZ.corner[1] && (ZZ.corner[1] = fZ, !0)
      }
      moveCentreTo(ZZ, fZ, QZ) {
        const aZ = this.placing,
          sZ = xQ(ZZ, fZ, QZ, aZ.corner[1]);
        if (null !== sZ) {
          const [ZZ, , fZ] = yf(aZ.id, aZ.rotation).size;
          this.moveTo(Math.round(sZ[0] - ZZ / 2), Math.round(sZ[1] - fZ / 2))
        }
      }
      moveTo(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const aZ = this.placing;
        if (fa(aZ)) return;
        const [sZ, GZ, pZ] = aZ.corner;
        if (this.centreOnPlot(sZ, pZ) && !this.centreOnPlot(ZZ, fZ, QZ))
          if (this.centreOnPlot(ZZ, pZ, QZ)) fZ = pZ;
          else {
            if (!this.centreOnPlot(sZ, fZ, QZ)) return;
            ZZ = sZ
          } ZZ === sZ && fZ === pZ && QZ === aZ.rotation || (aZ.rotation = QZ, aZ.corner = [ZZ, GZ, fZ], aZ.moved = !0, aZ.stillSinceMs = performance.now(), this.update())
      }
      centreOnPlot(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const {
          id: aZ,
          corner: sZ
        } = this.placing, [GZ, , pZ] = yf(aZ, QZ).size;
        return this.api.canModifyBlockAt(ZZ + Math.floor(GZ / 2), sZ[1], fZ + Math.floor(pZ / 2))
      }
      close() {
        this.placing = null, this.meshes.dispose(), this.jI(null)
      }
      update() {
        const {
          id: ZZ,
          rotation: fZ,
          corner: QZ,
          refusals: aZ
        } = this.placing, sZ = new TQ.k, GZ = [];
        let pZ = !1,
          yZ = 0;
        for (const {
            offset: IZ,
            block: CZ
          }
          of yf(ZZ, fZ).cells) {
          const [ZZ, fZ, aZ] = [QZ[0] + IZ[0], QZ[1] + IZ[1], QZ[2] + IZ[2]];
          GZ.push(ZZ, fZ, aZ);
          const rZ = !this.api.canModifyBlockAt(ZZ, fZ, aZ),
            NZ = this.api.getBlockId(ZZ, fZ, aZ),
            gZ = !kQ(NZ) && !UQ(this.api.blockNameToBlockId(CZ), NZ);
          pZ ||= rZ, yZ += gZ ? 1 : 0, rZ || gZ ? sZ.add(ZZ, fZ, aZ, TQ.g, TQ.d) : sZ.add(ZZ, fZ, aZ, DQ(CZ), jQ, (0, YQ.g)(CZ))
        }
        this.chunkWatch.watch(GZ), this.meshes.show(sZ.toArray());
        const rZ = this.view,
          NZ = fa(this.placing),
          gZ = Za(this.placing, pZ);
        (null === rZ || void 0 === rZ ? void 0 : rZ.id) === ZZ && rZ.blocked === pZ && rZ.toClear === yZ && rZ.waiting === NZ && rZ.refusals === aZ && rZ.settled === gZ || this.jI({
          id: ZZ,
          blocked: pZ,
          toClear: yZ,
          waiting: NZ,
          refusals: aZ,
          settled: gZ
        })
      }
      jI(ZZ) {
        this.view = ZZ, bZ.l.jI(wQ, ZZ, !0)
      }
    }

    function Za(ZZ, fZ) {
      let {
        moved: QZ,
        stillSinceMs: aZ
      } = ZZ;
      return !fZ && performance.now() - aZ >= (QZ ? 1500 : 6e3)
    }

    function fa(ZZ) {
      let {
        sent: fZ
      } = ZZ;
      return null !== fZ && !fZ.timedOut
    }
    var Qa = QZ(7450);
    class aa {
      constructor(ZZ) {
        this.placement = ZZ, this.press = null
      }
      down(ZZ) {
        if (null !== this.press) return !1;
        const {
          id: fZ,
          mouse: QZ,
          x: aZ,
          y: sZ,
          atMs: GZ
        } = ZZ;
        return this.press = {
          id: fZ,
          mouse: QZ,
          x: aZ,
          y: sZ,
          atMs: GZ,
          moved: !1
        }, QZ || this.placement.beginDrag(ZZ.ndcX, ZZ.ndcY), !0
      }
      move(ZZ) {
        const fZ = this.press;
        null !== fZ && fZ.id === ZZ.id && (fZ.moved ||= Math.hypot(ZZ.x - fZ.x, ZZ.y - fZ.y) > 8), ZZ.mouse ? this.placement.hoverAt(ZZ.ndcX, ZZ.ndcY) : (null === fZ || void 0 === fZ ? void 0 : fZ.id) === ZZ.id && this.placement.dragTo(ZZ.ndcX, ZZ.ndcY)
      }
      up(ZZ) {
        const fZ = this.press;
        (null === fZ || void 0 === fZ ? void 0 : fZ.id) === ZZ.id && (this.move(ZZ), this.end(), !fZ.moved && (fZ.mouse || ZZ.atMs - fZ.atMs <= 250) && this.placement.tap())
      }
      cancel(ZZ) {
        var fZ;
        (null === (fZ = this.press) || void 0 === fZ ? void 0 : fZ.id) === ZZ && this.end()
      }
      leave(ZZ) {
        let {
          id: fZ,
          mouse: QZ
        } = ZZ;
        QZ && this.placement.endHover(), this.cancel(fZ)
      }
      end() {
        this.press.mouse || this.placement.endDrag(), this.press = null
      }
    }
    const sa = "PlotsPlacementLayer";

    function Ga(ZZ) {
      let {
        placement: fZ
      } = ZZ;
      return null === (0, rZ.k)(wQ, fZ.getView()) ? null : (0, iZ.jsx)(pa, {
        placement: fZ
      })
    }

    function pa(ZZ) {
      let {
        placement: fZ
      } = ZZ;
      (0, Qa.b)(!0, !0, sa);
      const QZ = (0, GZ.useMemo)((() => new aa(fZ)), [fZ]);
      return (0, iZ.jsx)("div", {
        className: "PlotsPlacementLayer",
        onPointerDown: ZZ => {
          "mouse" === ZZ.pointerType && 0 !== ZZ.button || !QZ.down(ya(ZZ)) || ZZ.currentTarget.setPointerCapture(ZZ.pointerId)
        },
        onPointerMove: ZZ => {
          QZ.move(ya(ZZ))
        },
        onPointerUp: ZZ => {
          QZ.up(ya(ZZ))
        },
        onPointerCancel: ZZ => {
          QZ.cancel(ZZ.pointerId)
        },
        onLostPointerCapture: ZZ => {
          QZ.cancel(ZZ.pointerId)
        },
        onPointerLeave: ZZ => {
          QZ.leave(ya(ZZ))
        },
        "aria-hidden": !0
      })
    }

    function ya(ZZ) {
      const {
        left: fZ,
        top: QZ,
        width: aZ,
        height: sZ
      } = ZZ.currentTarget.getBoundingClientRect();
      return {
        id: ZZ.pointerId,
        mouse: "mouse" === ZZ.pointerType,
        x: ZZ.clientX,
        y: ZZ.clientY,
        ndcX: (ZZ.clientX - fZ) / aZ * 2 - 1,
        ndcY: 1 - (ZZ.clientY - QZ) / sZ * 2,
        atMs: ZZ.timeStamp
      }
    }

    function ra() {
      return (0, Xf.p)().some((ZZ => ZZ !== Xf.e && ZZ !== sa))
    }
    const Na = 2500;

    function ga(ZZ) {
      let {
        hud: fZ,
        guide: QZ,
        tracker: aZ,
        placement: sZ,
        children: pZ
      } = ZZ;
      const {
        t: IZ
      } = (0, gZ.J)(), {
        isTouchScreen: CZ
      } = (0, yZ.p)(["isTouchScreen"]), KZ = (0, rZ.k)(Kf, fZ.getGuide()), vZ = (0, rZ.k)(Cf, fZ.getPlot()), uZ = (0, rZ.k)(rf, aZ.get()), qZ = function(ZZ) {
        const {
          loadingOverlayVisible: fZ
        } = (0, yZ.p)(["loadingOverlayVisible"]), QZ = (0, ef.p)(), aZ = (0, df.d)(), [sZ, pZ] = (0, GZ.useState)(ra);
        (0, GZ.useEffect)((() => {
          const ZZ = () => {
            pZ(ra())
          };
          ZZ();
          const fZ = (0, Xf.o)(ZZ),
            QZ = (0, Xf.l)(ZZ);
          return () => {
            fZ(), QZ()
          }
        }), []);
        const NZ = (0, rZ.k)(wQ, ZZ.getView()),
          gZ = "clientGame" === (0, Mf.x)(QZ);
        return {
          hudHidden: aZ || fZ,
          journalOpen: gZ,
          covered: sZ || QZ.length > 0 && !gZ,
          placing: null === NZ ? null : NZ.settled ? "placeBuild" : "placeSpot"
        }
      }(sZ), zZ = function(ZZ, fZ, QZ) {
        return "none" === ZZ[0] || QZ.hudHidden || QZ.journalOpen || QZ.covered ? null : null !== QZ.placing ? QZ.placing : null !== fZ ? "build" : "choose" === ZZ[1] ? "openJournal" : null
      }(KZ, null === uZ ? null : uZ.id, qZ), hZ = function() {
        const [ZZ, fZ] = (0, GZ.useState)(null), [QZ, aZ] = (0, GZ.useState)(!1);
        return (0, rZ.i)(vf, (() => {
          fZ(performance.now())
        })), (0, GZ.useEffect)((() => {
          if (null === ZZ) return;
          const fZ = window.setTimeout((() => {
              aZ(!0)
            }), Na),
            QZ = window.setTimeout((() => {
              aZ(!1)
            }), 7500);
          return () => {
            window.clearTimeout(fZ), window.clearTimeout(QZ)
          }
        }), [ZZ]), QZ
      }() && !qZ.hudHidden && !qZ.covered && !qZ.journalOpen && null === qZ.placing, [oZ, nZ] = (0, GZ.useState)(!1);
      (0, GZ.useEffect)((() => {
        qZ.journalOpen && nZ(!0)
      }), [qZ.journalOpen]);
      const [JZ, bZ] = (0, GZ.useState)(null), [AZ, WZ] = (0, GZ.useState)(null), [SZ, LZ] = (0, GZ.useState)(null), eZ = (0, GZ.useMemo)((() => ({
        hint: zZ,
        journalRef: bZ,
        placementCardRef: WZ,
        buildRef: LZ
      })), [zZ]), MZ = "plot" === vZ[0] && "own" === vZ[5], XZ = CZ && !oZ && MZ ? {
        onSkip: QZ.skip
      } : null;
      return (0, iZ.jsxs)(cZ.Provider, {
        value: eZ,
        children: [pZ, "openJournal" === zZ && null !== JZ && (0, iZ.jsx)(Jf, {
          target: JZ,
          placement: "left",
          spotlight: XZ,
          children: CZ ? IZ("plotsGame:guideOpenJournal") : IZ("plotsGame:guideOpenJournalKeys", {
            key: (0, NZ.l)(HZ)
          })
        }), "placeSpot" === zZ && null !== AZ && (0, iZ.jsxs)(iZ.Fragment, {
          children: [CZ && (0, iZ.jsx)(Lf, {}), (0, iZ.jsx)(Jf, {
            target: AZ,
            placement: "top",
            children: IZ(CZ ? "plotsGame:guidePlaceSpotTouch" : "plotsGame:guidePlaceSpotMouse")
          })]
        }), "placeBuild" === zZ && null !== SZ && null !== AZ && (0, iZ.jsx)(Jf, {
          target: CZ ? SZ : AZ,
          placement: "top",
          children: IZ(CZ ? "plotsGame:guidePlaceBuildTouch" : "plotsGame:guidePlaceBuildMouse")
        }), "build" === zZ && null !== uZ && (0, iZ.jsx)(Wf, {
          progress: uZ,
          guide: QZ
        }), hZ && null !== JZ && (0, iZ.jsx)(Jf, {
          target: JZ,
          placement: "left",
          children: IZ("plotsGame:guideMoreBuilds")
        })]
      })
    }
    var Ia = QZ(66207),
      Ca = QZ(66216);
    class Ka {
      constructor(ZZ, fZ, QZ) {
        this.api = ZZ, this.localPlayerId = fZ, this.nextCell = QZ, this.hand = null, this.skip = () => {
          this.api.sendMessageToServer("plotsGuideSkip", null)
        }, this.bindHand = ZZ => {
          this.hand = ZZ
        }
      }
      afterRender(ZZ) {
        const fZ = this.hand;
        if (null === fZ) return;
        const QZ = this.nextCell.get();
        if (null === QZ) return void(0, Ia.d)(fZ, !0);
        const aZ = (0, Ca.c)(fZ, ZZ, this.api.getPositionView(this.localPlayerId), QZ, 1, 40);
        null !== aZ && (0, Ia.c)(fZ, Math.round(100 * aZ.x) / 100, Math.round(100 * aZ.y) / 100)
      }
    }
    var va = QZ(1909),
      ua = QZ(7453),
      qa = QZ(1167);
    const za = {
        farm_hut: QZ.p + "static/media/farm_hut.6896d8a2c96c4aa7f2fd.webp",
        farm_house: QZ.p + "static/media/farm_house.cec7df65d0fe7e2bda7f.webp",
        farm_barn: QZ.p + "static/media/farm_barn.be0d2b53d8dee46c2a20.webp",
        rusticHome_tent: QZ.p + "static/media/rusticHome_tent.e0c857b94eb15660ffce.webp",
        rusticHome_cabin: QZ.p + "static/media/rusticHome_cabin.d6d2030fc12c0f2f3bdd.webp",
        rusticHome_house: QZ.p + "static/media/rusticHome_house.4e3af79cf97326dfd0f6.webp",
        market_stand: QZ.p + "static/media/market_stand.945ed55a5fced389f3f2.webp",
        market_stall: QZ.p + "static/media/market_stall.9a562807f9dff591618a.webp",
        market_shop: QZ.p + "static/media/market_shop.190d8a0a0ea37a0db19e.webp",
        castle_wall: QZ.p + "static/media/castle_wall.a836dd2c0361ad566caa.webp",
        castle_gate: QZ.p + "static/media/castle_gate.84f01ebbd69b2fa991ce.webp",
        castle_tower: QZ.p + "static/media/castle_tower.f93382e3a0eeb3089817.webp"
      },
      ha = ["plotsGame:guideEffortQuick", "plotsGame:guideEffortMedium", "plotsGame:guideEffortBigger"],
      oa = ["market_stand", "rusticHome_tent", "farm_hut"].map((ZZ => ({
        id: ZZ,
        blocks: yf(ZZ, 0).cells.length
      }))).sort(((ZZ, fZ) => ZZ.blocks - fZ.blocks)).map(((ZZ, fZ) => ({
        ...ZZ,
        effortKey: ha[fZ]
      })));

    function na(ZZ) {
      let {
        onBuild: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, gZ.J)();
      return (0, iZ.jsx)("div", {
        className: "PlotsJournalBookPages PlotsGuideChooserCover",
        children: (0, iZ.jsxs)("div", {
          className: "PlotsGuideChooser",
          children: [(0, iZ.jsx)("h3", {
            className: "PlotsGuideChooserTitle",
            children: QZ("plotsGame:guidePickTitle")
          }), (0, iZ.jsxs)("p", {
            className: "PlotsGuideChooserNote",
            children: [(0, iZ.jsx)("img", {
              src: zf,
              alt: "",
              draggable: !1
            }), QZ("plotsGame:guidePickNote")]
          }), (0, iZ.jsx)("div", {
            className: "PlotsGuideChooserStarters",
            children: oa.map((ZZ => {
              let {
                id: aZ,
                blocks: sZ,
                effortKey: GZ
              } = ZZ;
              return (0, iZ.jsxs)("article", {
                className: "PlotsGuideStarter",
                children: [(0, iZ.jsx)("button", {
                  type: "button",
                  className: "PlotsGuideStarterSketch",
                  tabIndex: -1,
                  "aria-hidden": !0,
                  "data-pad-ignore": !0,
                  onClick: () => {
                    fZ(aZ)
                  },
                  children: (0, iZ.jsx)("img", {
                    src: za[aZ],
                    alt: "",
                    draggable: !1
                  })
                }), (0, iZ.jsxs)("div", {
                  className: "PlotsGuideStarterInfo",
                  children: [(0, iZ.jsxs)("span", {
                    className: "PlotsGuideStarterText",
                    children: [(0, iZ.jsx)("span", {
                      className: "PlotsGuideStarterName",
                      children: QZ(LZ(aZ).displayName.translationKey)
                    }), (0, iZ.jsx)("span", {
                      className: "PlotsGuideStarterEffort",
                      children: QZ(GZ)
                    }), (0, iZ.jsx)("span", {
                      className: "PlotsGuideStarterBlocks",
                      children: QZ("plotsGame:journalBlocks", {
                        blocks: String(sZ)
                      })
                    })]
                  }), (0, iZ.jsx)(va.k, {
                    onClick: () => {
                      fZ(aZ)
                    },
                    children: QZ("plotsGame:placementBuild")
                  })]
                })]
              }, aZ)
            }))
          })]
        })
      })
    }

    function Ja(ZZ) {
      let {
        direction: fZ,
        disabled: QZ,
        onTurn: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, gZ.J)();
      return (0, iZ.jsx)("div", {
        className: CZ()("PlotsJournalArrow", fZ),
        children: (0, iZ.jsx)(va.d, {
          disabled: QZ,
          ariaLabel: sZ("Forward" === fZ ? "plotsGame:journalNextPage" : "plotsGame:journalPreviousPage"),
          onClick: () => {
            aZ(fZ)
          },
          children: (0, iZ.jsx)(qZ.d, {
            name: "angle-up"
          })
        })
      })
    }
    var ca = QZ(6143);
    const ba = {
      small: "plotsGame:journalTierSmall",
      medium: "plotsGame:journalTierMedium",
      large: "plotsGame:journalTierLarge"
    };

    function Aa(ZZ) {
      let {
        page: fZ,
        building: QZ,
        onBuild: aZ,
        onPutAway: sZ
      } = ZZ;
      const {
        t: GZ
      } = (0, gZ.J)(), {
        displayName: pZ,
        tier: yZ
      } = LZ(fZ.id), rZ = yf(fZ.id, 0).cells.length, NZ = "locked" === fZ.state, IZ = QZ ? va.d : va.k;
      return (0, iZ.jsxs)("article", {
        className: CZ()("PlotsJournalPage", {
          Locked: NZ
        }),
        children: [(0, iZ.jsx)("h3", {
          className: "PlotsJournalPageName",
          children: GZ(pZ.translationKey)
        }), (0, iZ.jsxs)("div", {
          className: "PlotsJournalPageMeta",
          children: [GZ(ba[yZ]), " \xb7 ", GZ("plotsGame:journalBlocks", {
            blocks: String(rZ)
          })]
        }), (0, iZ.jsxs)("div", {
          className: "PlotsJournalSketch",
          children: [SZ.map((ZZ => (0, iZ.jsx)("img", {
            className: CZ()({
              Shown: ZZ === fZ.id
            }),
            src: za[ZZ],
            alt: "",
            draggable: !1
          }, ZZ))), "completed" === fZ.state && (0, iZ.jsx)("span", {
            className: "PlotsJournalStamp",
            children: GZ("plotsGame:journalBuilt")
          }), NZ && (0, iZ.jsx)("span", {
            className: "PlotsJournalLock",
            children: (0, iZ.jsx)(qZ.d, {
              name: "lock"
            })
          })]
        }), null !== fZ.note && (0, iZ.jsx)("p", {
          className: "PlotsJournalNote",
          children: GZ(fZ.note)
        }), (0, iZ.jsxs)("div", {
          className: "PlotsJournalPageAction",
          children: ["locked" === fZ.state && (0, iZ.jsx)("p", {
            className: "PlotsJournalHint",
            children: GZ("plotsGame:journalLocked", {
              name: GZ(LZ(fZ.unlockedBy).displayName.translationKey)
            })
          }), fZ.active && (0, iZ.jsxs)(iZ.Fragment, {
            children: [(0, iZ.jsx)("p", {
              className: "PlotsJournalHint Building",
              children: GZ("plotsGame:journalBuilding")
            }), (0, iZ.jsx)(va.g, {
              onClick: sZ,
              children: GZ("plotsGame:journalPutAway")
            })]
          }), !NZ && !fZ.active && (0, iZ.jsx)(IZ, {
            onClick: () => {
              aZ(fZ.id)
            },
            children: GZ("plotsGame:placementBuild")
          })]
        })]
      })
    }

    function Wa(ZZ) {
      let {
        className: fZ,
        page: QZ,
        hidden: aZ,
        building: sZ,
        journal: pZ
      } = ZZ;
      const yZ = (0, GZ.useRef)(null);
      return (0, ca.b)(yZ, aZ), (0, iZ.jsxs)("div", {
        ref: yZ,
        className: CZ()("PlotsJournalSide", fZ),
        children: [void 0 !== QZ && (0, iZ.jsx)(Aa, {
          page: QZ,
          building: sZ,
          onBuild: pZ.build,
          onPutAway: pZ.putAway
        }), void 0 === QZ && (0, iZ.jsx)("div", {
          className: "PlotsJournalPage"
        })]
      })
    }
    var Sa = QZ(2586);

    function La(ZZ) {
      return Math.cos((0, Sa.k)(ZZ))
    }

    function ea(ZZ) {
      return (0, Sa.u)(Math.acos(eQ.d.clamp(ZZ, -1, 1)))
    }

    function Ma(ZZ, fZ, QZ, aZ, sZ) {
      const GZ = Math.abs(fZ - ZZ),
        pZ = (0, Sa.u)(sZ / (QZ * Math.abs(Math.sin((0, Sa.k)(ZZ))))),
        yZ = 450 * Math.min(1, GZ / aZ),
        rZ = pZ > 0 ? 3 * GZ / pZ : 1 / 0;
      return Math.round(Math.max(120, Math.min(yZ, rZ)))
    }
    class Xa {
      constructor() {
        this.samples = []
      }
      add(ZZ, fZ) {
        for (this.samples.push({
            x: ZZ,
            at: fZ
          }); fZ - this.samples[0].at > 100;) this.samples.shift()
      }
      get() {
        const ZZ = this.samples[0],
          fZ = this.samples[this.samples.length - 1];
        return fZ.at > ZZ.at ? (fZ.x - ZZ.x) / (fZ.at - ZZ.at) : 0
      }
    }
    var da = QZ(4844);

    function Ea(ZZ) {
      return ea(new DOMMatrixReadOnly(getComputedStyle(ZZ).transform).m11)
    }

    function ta(ZZ, fZ) {
      ZZ.style.transform = `rotateY(${-fZ}deg)`, ZZ.classList.add("Turning")
    }

    function ia(ZZ, fZ, QZ) {
      const [aZ, sZ] = (0, GZ.useState)(QZ), pZ = (0, GZ.useRef)(null), yZ = (0, GZ.useRef)(null), rZ = (0, GZ.useRef)({
        Forward: null,
        Back: null
      }), NZ = fZ ? 2 : 1, gZ = fZ ? 180 : 90, IZ = aZ - aZ % NZ, CZ = IZ > 0, KZ = IZ + NZ < ZZ, vZ = (0, GZ.useCallback)((() => {
        const ZZ = yZ.current;
        return null === ZZ ? IZ : (yZ.current = null, ZZ.animation.cancel(), (fZ = rZ.current[ZZ.direction]).style.transform = "", fZ.classList.remove("Turning"), null === ZZ.next ? IZ : (sZ(ZZ.next), ZZ.next));
        var fZ
      }), [IZ]), uZ = (0, GZ.useCallback)(((ZZ, fZ, QZ, aZ) => {
        const sZ = rZ.current[ZZ],
          GZ = Ea(sZ),
          pZ = fZ === ("Forward" === ZZ) ? gZ : 0;
        ta(sZ, pZ);
        const IZ = sZ.animate([{
          transform: `rotateY(${-GZ}deg)`
        }, {
          transform: `rotateY(${-pZ}deg)`
        }], {
          duration: (0, da.b)() ? 0 : Ma(GZ, pZ, sZ.offsetWidth, gZ, pZ > GZ ? -QZ : QZ),
          easing: "cubic-bezier(0.25, 0.75, 0.5, 1)"
        });
        yZ.current = {
          direction: ZZ,
          animation: IZ,
          next: fZ ? aZ + ("Forward" === ZZ ? NZ : -NZ) : null
        }, IZ.onfinish = () => {
          var ZZ;
          (null === (ZZ = yZ.current) || void 0 === ZZ ? void 0 : ZZ.animation) === IZ && vZ()
        }
      }), [NZ, gZ, vZ]), qZ = (0, GZ.useCallback)((fZ => {
        if (null !== pZ.current) return;
        const QZ = vZ();
        ("Forward" === fZ ? QZ + NZ < ZZ : QZ > 0) && uZ(fZ, !0, 0, QZ)
      }), [vZ, uZ, NZ, ZZ]);
      (0, GZ.useEffect)((() => () => {
        var ZZ;
        null === (ZZ = yZ.current) || void 0 === ZZ || ZZ.animation.cancel()
      }), []), (0, GZ.useEffect)((() => {
        const ZZ = ZZ => {
          var fZ;
          ZZ.pointerId !== (null === (fZ = pZ.current) || void 0 === fZ ? void 0 : fZ.pointerId) || pZ.current.following || (pZ.current = null)
        };
        return window.addEventListener("pointerup", ZZ), () => {
          window.removeEventListener("pointerup", ZZ)
        }
      }), []);
      const zZ = (ZZ, fZ, QZ) => {
          const aZ = function(ZZ, fZ, QZ, aZ) {
            return (ZZ < 0 ? QZ : aZ) ? eQ.d.clampAbs(ZZ, fZ) : Math.sign(ZZ) * fZ * (1 - 1 / (.55 * Math.abs(ZZ) / fZ + 1))
          }(ZZ.base + QZ, NZ * ZZ.width, KZ, CZ);
          return "Forward" === fZ ? Math.min(aZ, 0) : Math.max(aZ, 0)
        },
        hZ = (ZZ, fZ) => {
          const QZ = pZ.current;
          if (pZ.current = null, null === QZ.direction) return;
          QZ.speed.add(ZZ, fZ);
          const aZ = QZ.speed.get(),
            sZ = zZ(QZ, QZ.direction, ZZ - QZ.x);
          uZ(QZ.direction, null !== function(ZZ, fZ, QZ, aZ, sZ) {
            if (Math.abs(fZ) >= .3 ? Math.sign(fZ) !== Math.sign(ZZ) : Math.abs(ZZ) < .5 * QZ) return null;
            const GZ = ZZ < 0 ? "Forward" : "Back";
            return ("Forward" === GZ ? aZ : sZ) ? GZ : null
          }(sZ, aZ, NZ * QZ.width, KZ, CZ), aZ, IZ)
        },
        oZ = {
          onPointerDown: ZZ => {
            var fZ;
            if (!ZZ.isPrimary || 0 !== ZZ.button || null !== yZ.current && null !== ZZ.target.closest("button")) return;
            const QZ = new Xa;
            QZ.add(ZZ.clientX, ZZ.timeStamp);
            const aZ = rZ.current.Forward.offsetWidth,
              sZ = yZ.current;
            yZ.current = null;
            let GZ = 0;
            if (null !== sZ) {
              const fZ = rZ.current[sZ.direction],
                QZ = Ea(fZ);
              sZ.animation.cancel(), ta(fZ, QZ), GZ = function(ZZ, fZ, QZ, aZ) {
                return (ZZ < 0 ? QZ : aZ) ? ZZ : Math.sign(ZZ) * fZ * (1 / (1 - Math.min(Math.abs(ZZ) / fZ, .99)) - 1) / .55
              }(function(ZZ, fZ, QZ, aZ) {
                return QZ * (La(fZ) - La("Forward" === ZZ ? 0 : aZ))
              }(sZ.direction, QZ, aZ, gZ), NZ * aZ, KZ, CZ), ZZ.currentTarget.setPointerCapture(ZZ.pointerId)
            }
            pZ.current = {
              pointerId: ZZ.pointerId,
              x: ZZ.clientX,
              y: ZZ.clientY,
              base: GZ,
              width: aZ,
              following: null !== sZ,
              direction: null !== (fZ = null === sZ || void 0 === sZ ? void 0 : sZ.direction) && void 0 !== fZ ? fZ : null,
              speed: QZ
            }
          },
          onPointerMove: ZZ => {
            const fZ = pZ.current;
            if (null === fZ || ZZ.pointerId !== fZ.pointerId) return;
            if (0 === ZZ.buttons) return void hZ(ZZ.clientX, ZZ.timeStamp);
            const QZ = ZZ.clientX - fZ.x;
            !fZ.following && function(ZZ, fZ) {
              return Math.abs(ZZ) > 8 && Math.abs(ZZ) > Math.abs(fZ)
            }(QZ, ZZ.clientY - fZ.y) && (fZ.following = !0, fZ.direction = QZ < 0 ? "Forward" : "Back", ZZ.currentTarget.setPointerCapture(ZZ.pointerId)), null !== fZ.direction && (fZ.speed.add(ZZ.clientX, ZZ.timeStamp), ta(rZ.current[fZ.direction], function(ZZ, fZ, QZ, aZ) {
              const sZ = QZ * La("Forward" === ZZ ? 0 : aZ) + fZ;
              return eQ.d.clamp(ea(sZ / QZ), 0, aZ)
            }(fZ.direction, zZ(fZ, fZ.direction, QZ), fZ.width, gZ)))
          },
          onPointerUp: ZZ => {
            var fZ;
            ZZ.pointerId === (null === (fZ = pZ.current) || void 0 === fZ ? void 0 : fZ.pointerId) && hZ(ZZ.clientX, ZZ.timeStamp)
          },
          onPointerCancel: ZZ => {
            const fZ = pZ.current;
            ZZ.pointerId === (null === fZ || void 0 === fZ ? void 0 : fZ.pointerId) && (pZ.current = null, null !== fZ.direction && uZ(fZ.direction, !1, 0, IZ))
          }
        };
      return {
        first: IZ,
        step: NZ,
        canGoBack: CZ,
        canGoForward: KZ,
        turnPage: qZ,
        leaves: rZ,
        pagesHandlers: oZ
      }
    }

    function Ha(ZZ, fZ) {
      return ZZ > fZ && ZZ >= 600
    }

    function Pa(ZZ) {
      let {
        journal: fZ,
        hud: QZ,
        guide: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, gZ.J)(), yZ = (0, rZ.k)(EZ, fZ.getPages()), NZ = (0, rZ.k)(Kf, QZ.getGuide()), IZ = yZ.find((ZZ => ZZ.active)), KZ = (vZ = NZ, uZ = void 0 === IZ ? null : IZ.id, "active" === vZ[0] && null === uZ);
      var vZ, uZ;
      const qZ = (0, qa.o)(Ha),
        {
          first: zZ,
          step: hZ,
          canGoBack: JZ,
          canGoForward: cZ,
          turnPage: bZ,
          leaves: AZ,
          pagesHandlers: WZ
        } = ia(yZ.length, qZ, (() => function(ZZ) {
          const fZ = ZZ.findIndex((ZZ => ZZ.active));
          return -1 !== fZ ? fZ : Math.max(0, ZZ.findIndex((ZZ => "open" === ZZ.state)))
        }(yZ)));
      (0, GZ.useEffect)((() => {
        fZ.onOpened()
      }), [fZ]), (0, oZ.e)((ZZ => !KZ && ("ArrowLeft" === ZZ.code || "ArrowRight" === ZZ.code) && !(0, nZ.isTypingInInput)()), (ZZ => {
        ZZ.stopPropagation(), bZ("ArrowLeft" === ZZ.code ? "Back" : "Forward")
      }));
      const SZ = void 0 !== IZ,
        LZ = (ZZ, QZ, aZ) => (0, iZ.jsx)(Wa, {
          className: ZZ,
          page: QZ >= 0 && QZ < yZ.length ? yZ[QZ] : void 0,
          hidden: aZ,
          building: SZ,
          journal: fZ
        });
      return (0, iZ.jsx)(ua.e, {
        close: pZ.k,
        togglePointerLock: !1,
        className: "PlotsJournalOverlay",
        closeClassnameList: ["PlotsJournal", "PlotsJournalArrow"],
        children: (0, iZ.jsxs)("section", {
          className: CZ()("PlotsJournal", {
            Spread: qZ
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": sZ("plotsGame:journalTitle"),
          children: [(0, iZ.jsx)(va.h, {
            className: "PlotsJournalClose",
            onClick: pZ.k
          }), "active" === NZ[0] && (0, iZ.jsx)(nf, {
            className: "PlotsJournalGuideSkip",
            onSkip: aZ.skip
          }), KZ && (0, iZ.jsx)(na, {
            onBuild: fZ.build
          }), !KZ && (0, iZ.jsx)(Ja, {
            direction: "Back",
            disabled: !JZ,
            onTurn: bZ
          }), (0, iZ.jsx)("div", {
            hidden: KZ,
            className: "PlotsJournalBookPages",
            ...WZ,
            children: (0, iZ.jsxs)("div", {
              className: "PlotsJournalSheet",
              children: [qZ && LZ("Left", zZ - 2, !0), LZ("Right", zZ + 2 * hZ - 1, !0), (0, iZ.jsxs)("div", {
                ref: ZZ => {
                  AZ.current.Back = ZZ
                },
                className: "PlotsJournalLeaf Back",
                children: [LZ("Recto", zZ - 1, !0), qZ && LZ("Verso", zZ, !1)]
              }), (0, iZ.jsxs)("div", {
                ref: ZZ => {
                  AZ.current.Forward = ZZ
                },
                className: "PlotsJournalLeaf Forward",
                children: [LZ("Recto", zZ + hZ - 1, !1), qZ && LZ("Verso", zZ + hZ, !0)]
              })]
            })
          }), !KZ && (0, iZ.jsx)(Ja, {
            direction: "Forward",
            disabled: !cZ,
            onTurn: bZ
          })]
        })
      })
    }

    function Ua(ZZ, fZ, QZ, aZ, sZ) {
      const GZ = Math.hypot(...fZ.dir);
      if (!Number.isFinite(GZ) || 0 === GZ) return -1;
      const {
        from: pZ,
        reach: yZ,
        solid: rZ
      } = fZ, NZ = [fZ.dir[0] / GZ, fZ.dir[1] / GZ, fZ.dir[2] / GZ], gZ = null === rZ ? yZ : Math.min(yZ, function(ZZ, fZ, QZ) {
        const aZ = ka(ZZ, fZ, QZ);
        if (aZ !== 1 / 0) return aZ;
        return (QZ[0] + .5 - ZZ[0]) * fZ[0] + (QZ[1] + .5 - ZZ[1]) * fZ[1] + (QZ[2] + .5 - ZZ[2]) * fZ[2]
      }(pZ, NZ, rZ) + .75);
      let IZ = -1,
        CZ = 1 / 0,
        KZ = 1 / 0;
      for (let vZ = 0; vZ < ZZ.length; vZ += 4) {
        const fZ = [ZZ[vZ], ZZ[vZ + 1], ZZ[vZ + 2]],
          GZ = sZ(vZ) ? yZ : gZ;
        let rZ = -1,
          uZ = ka(pZ, NZ, fZ);
        if (uZ > GZ) {
          const ZZ = [fZ[0] + .5 - pZ[0], fZ[1] + .5 - pZ[1], fZ[2] + .5 - pZ[2]];
          if (uZ = ZZ[0] * NZ[0] + ZZ[1] * NZ[1] + ZZ[2] * NZ[2], uZ <= 0 || uZ > GZ) continue;
          if (rZ = Math.hypot(ZZ[0] - uZ * NZ[0], ZZ[1] - uZ * NZ[1], ZZ[2] - uZ * NZ[2]), rZ > .7 || !aZ(vZ)) continue
        }(rZ < CZ || rZ === CZ && uZ < KZ) && QZ(vZ) && (IZ = vZ, CZ = rZ, KZ = uZ)
      }
      return IZ
    }

    function ka(ZZ, fZ, QZ) {
      let aZ = 0,
        sZ = 1 / 0;
      for (let GZ = 0; GZ < 3; GZ++) {
        const pZ = QZ[GZ] - ZZ[GZ];
        if (0 === fZ[GZ]) {
          if (pZ > 0 || pZ + 1 < 0) return 1 / 0;
          continue
        }
        const yZ = pZ / fZ[GZ],
          rZ = (pZ + 1) / fZ[GZ];
        aZ = Math.max(aZ, Math.min(yZ, rZ)), sZ = Math.min(sZ, Math.max(yZ, rZ))
      }
      return aZ <= sZ ? aZ : 1 / 0
    }
    var Va = QZ(43118),
      Da = QZ(65992),
      Ya = QZ(66001);
    const Oa = [1, 1, 1];
    class Fa {
      constructor(ZZ) {
        this.api = ZZ, this.meshes = null, this.shown = null
      }
      show(ZZ) {
        if (!(0, Va.g)(ZZ, this.shown))
          if (this.shown = null === ZZ ? null : [ZZ[0], ZZ[1], ZZ[2]], null !== this.meshes)
            for (const fZ of this.meshes) this.api.setGameMesh(fZ, null === ZZ ? {
              visible: !1
            } : {
              anchor: ZZ,
              visible: !0
            });
          else if (null !== ZZ) {
          const fZ = [Da.c, Da.c, Da.c, 0, 0, 0];
          this.meshes = [this.build([fZ], Da.g, ZZ), this.build((0, Da.b)(), Da.i, ZZ)]
        }
      }
      dispose() {
        for (const fZ of null !== (ZZ = this.meshes) && void 0 !== ZZ ? ZZ : []) {
          var ZZ;
          this.api.disposeGameMesh(fZ)
        }
        this.meshes = null, this.shown = null
      }
      build(ZZ, fZ, QZ) {
        return (0, Ya.s)(this.api, ZZ, {
          rgb: Oa,
          alpha: fZ,
          onTop: !0
        }, QZ)
      }
    }

    function Ta(ZZ, fZ) {
      const QZ = OQ.h.uv / 2;
      return ZZ[0] < fZ[0] + QZ && ZZ[0] + 1 > fZ[0] - QZ && ZZ[1] < fZ[1] + OQ.h.qv && ZZ[1] + 1 > fZ[1] && ZZ[2] < fZ[2] + QZ && ZZ[2] + 1 > fZ[2] - QZ
    }

    function Ra(ZZ, fZ) {
      return ZZ.getClientOption(fZ, "blockReach") + 1
    }
    class ma {
      constructor(ZZ, fZ, QZ) {
        this.api = ZZ, this.localPlayerId = fZ, this.foreseen = QZ, this.cells = [], this.playerCells = [], this.next = null
      }
      get() {
        return this.next
      }
      setCells(ZZ) {
        this.cells = ZZ
      }
      playerMoved() {
        return la(this.api.getPositionView(this.localPlayerId)).some(((ZZ, fZ) => ZZ !== this.playerCells[fZ]))
      }
      cv(ZZ) {
        const fZ = this.api.getPositionView(this.localPlayerId);
        return this.playerCells.splice(0, 1 / 0, ...la(fZ)), this.next = this.pickFrom(null === ZZ ? [fZ[0], fZ[1] + 1, fZ[2]] : (0, Va.c)(ZZ), (() => !1)), this.next
      }
      pickFrom(ZZ, fZ) {
        const QZ = this.api.getPositionView(this.localPlayerId),
          aZ = [QZ[0], QZ[1] + OQ.h.qv * OQ.h.playerEyeToHeightRatio, QZ[2]],
          sZ = Ra(this.api, this.localPlayerId),
          {
            cells: GZ
          } = this,
          pZ = ZZ => [GZ[ZZ], GZ[ZZ + 1], GZ[ZZ + 2]],
          yZ = function(ZZ, fZ, QZ, aZ, sZ, GZ) {
            let pZ = -1,
              yZ = -1,
              rZ = 1 / 0;
            for (let NZ = 0; NZ < ZZ.length; NZ += fZ) {
              const fZ = (GZ(NZ) ? 2 : 0) + (aZ(NZ) ? 1 : 0);
              if (fZ < yZ || sZ(NZ)) continue;
              const gZ = (ZZ[NZ] + .5 - QZ[0]) ** 2 + (ZZ[NZ + 1] + .5 - QZ[1]) ** 2 + (ZZ[NZ + 2] + .5 - QZ[2]) ** 2;
              (fZ > yZ || gZ < rZ) && (pZ = NZ, yZ = fZ, rZ = gZ)
            }
            return pZ
          }(GZ, 4, ZZ, (ZZ => 1 === GZ[ZZ + 3]), (ZZ => {
            const aZ = pZ(ZZ);
            return Ta(aZ, QZ) || this.foreseen.has(aZ.join()) || fZ(aZ)
          }), (ZZ => function(ZZ, fZ, QZ) {
            return (fZ[0] + .5 - ZZ[0]) ** 2 + (fZ[1] + .5 - ZZ[1]) ** 2 + (fZ[2] + .5 - ZZ[2]) ** 2 <= QZ ** 2
          }(aZ, pZ(ZZ), sZ)));
        return -1 === yZ ? null : pZ(yZ)
      }
    }

    function la(ZZ) {
      let [fZ, QZ, aZ] = ZZ;
      const sZ = OQ.h.uv / 2;
      return [Math.floor(fZ), Math.floor(QZ), Math.floor(aZ), Math.floor(fZ - sZ), Math.floor(fZ + sZ), Math.floor(QZ + OQ.h.qv), Math.floor(aZ - sZ), Math.floor(aZ + sZ)]
    }
    class xa {
      constructor(ZZ, fZ, QZ) {
        this.api = ZZ, this.localPlayerId = fZ, this.pickNext = QZ, this.turning = null, this.pending = null, this.lastFillMs = -1 / 0, this.tap = null, this.heading = [0, 1]
      }
      look(ZZ) {
        const [fZ, , QZ] = ZZ.cameraDirection, aZ = Math.hypot(fZ, QZ);
        aZ > .001 && (this.heading = [fZ / aZ, QZ / aZ])
      }
      tapped(ZZ, fZ, QZ) {
        const aZ = Ra(this.api, this.localPlayerId),
          {
            origin: sZ,
            direction: GZ
          } = this.api.getActionRay(),
          pZ = [...sZ],
          yZ = [
            [pZ, [pZ[0] + GZ[0] * aZ, pZ[1] + GZ[1] * aZ, pZ[2] + GZ[2] * aZ]]
          ];
        null !== ZZ && yZ.push([pZ, (0, Va.c)(ZZ)]), this.tap = {
          lines: yZ,
          next: fZ,
          ms: QZ
        }
      }
      filled(ZZ, fZ) {
        this.tap = null, this.turnFrom(ZZ, fZ), this.retry(fZ)
      }
      arrived(ZZ, fZ) {
        const {
          tap: QZ
        } = this;
        if (null === QZ || fZ - QZ.ms > 1500) return null;
        const aZ = (0, Va.c)(ZZ);
        return (0, Va.g)(QZ.next, ZZ) || QZ.lines.some((ZZ => {
          let [fZ, QZ] = ZZ;
          return function(ZZ, fZ, QZ) {
            const aZ = [QZ[0] - fZ[0], QZ[1] - fZ[1], QZ[2] - fZ[2]],
              sZ = [ZZ[0] - fZ[0], ZZ[1] - fZ[1], ZZ[2] - fZ[2]],
              GZ = aZ[0] ** 2 + aZ[1] ** 2 + aZ[2] ** 2,
              pZ = 0 === GZ ? 0 : Math.min(1, Math.max(0, (sZ[0] * aZ[0] + sZ[1] * aZ[1] + sZ[2] * aZ[2]) / GZ));
            return Math.hypot(sZ[0] - aZ[0] * pZ, sZ[1] - aZ[1] * pZ, sZ[2] - aZ[2] * pZ)
          }(aZ, fZ, QZ) <= .9
        })) ? (this.tap = null, this.turnFrom(ZZ, fZ), QZ.ms) : null
      }
      turnFrom(ZZ, fZ) {
        this.pending = {
          from: ZZ,
          ms: fZ,
          turnMs: Math.max(50, Math.min(250, fZ - this.lastFillMs))
        }, this.lastFillMs = fZ
      }
      retry(ZZ) {
        const {
          pending: fZ
        } = this;
        if (null === fZ) return;
        if (ZZ - fZ.ms > 1500) return void(this.pending = null);
        const QZ = this.pickNext((0, Va.c)(fZ.from), (ZZ => (0, Va.g)(ZZ, fZ.from)));
        if (null === QZ) return;
        this.pending = null;
        const {
          turning: aZ
        } = this;
        if (null !== aZ && ZZ < aZ.endMs && (0, Va.g)(aZ.to, QZ)) return;
        const sZ = this.api.getActionRay().origin,
          GZ = [QZ[0] + .5 - sZ[0], QZ[1] + .5 - sZ[1], QZ[2] + .5 - sZ[2]],
          pZ = Math.hypot(GZ[0], GZ[2]);
        if (pZ < .3) {
          const ZZ = Math.max(pZ, .001);
          GZ[0] = this.heading[0] * ZZ, GZ[2] = this.heading[1] * ZZ
        }
        this.api.turnCamera(GZ, fZ.turnMs), this.turning = {
          to: QZ,
          endMs: ZZ + fZ.turnMs
        }
      }
    }
    class wa {
      constructor(ZZ, fZ, QZ, aZ) {
        this.api = ZZ, this.localPlayerId = fZ, this.juice = QZ, this.tracker = aZ, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this.lastFilled = null, this.lastSeenFilled = null, this.aimed = null, this.altMs = null, this.pressFilled = !1, this.foreseen = new Map, this.turn = void 0, this.nextCell = void 0, this.chunkWatch = void 0, this.meshes = void 0, this.outline = void 0, this.chunkWatch = new FQ(ZZ), this.meshes = new TQ.l(ZZ), this.outline = new Fa(ZZ), this.nextCell = new ma(ZZ, fZ, this.foreseen), this.turn = new xa(ZZ, fZ, ((ZZ, fZ) => this.nextCell.pickFrom(ZZ, fZ)))
      }
      zC(ZZ) {
        const fZ = "active" === ZZ[0] ? `${ZZ[1]}|${ZZ[3]}|${ZZ[4]}|${ZZ[5]}|${ZZ[6]}` : "";
        if ("active" !== ZZ[0]) "built" === ZZ[0] && "" !== this.blueprint && this.finishLayer(1 / 0), this.ghostCells = [], this.palette = [], this.occupiedCells = [];
        else {
          const [, , , , , , , QZ, aZ, sZ, GZ] = ZZ;
          fZ !== this.blueprint ? (this.layerCells.clear(), this.topLayerY = QZ) : QZ === this.layerY ? this.burstUnlisted(aZ) : QZ > this.layerY && this.finishLayer(QZ), this.layerY = QZ, this.layerCells.has(QZ) || this.layerCells.set(QZ, aZ.filter(ja)), this.ghostCells = aZ, this.palette = sZ, this.occupiedCells = GZ
        }
        fZ !== this.blueprint && (this.tracker.show("active" === ZZ[0] && ZZ[2] ? {
          id: ZZ[1],
          y: ZZ[4]
        } : null), this.blueprint = fZ, this.open.clear(), this.foreseen.clear(), this.lastFilled = null, this.lastSeenFilled = null), this.blockIds = this.palette.map((ZZ => this.api.blockNameToBlockId(ZZ))), this.chunkWatch.watch([...this.ghostCells.filter(ja), ...this.occupiedCells]), this.refresh()
      }
      finishLayer(ZZ) {
        this.burstUnlisted([]), ZZ > this.topLayerY && (this.juice.layerDone(this.layerCells.get(this.topLayerY)), this.topLayerY = ZZ)
      }
      oC() {
        if (this.chunkWatch.changed()) return void this.refresh();
        const ZZ = performance.now();
        let fZ = !1;
        for (const [aZ, sZ] of this.foreseen) {
          var QZ;
          if (ZZ - sZ > 1e3) this.foreseen.delete(aZ), fZ = !0, (null === (QZ = this.lastFilled) || void 0 === QZ ? void 0 : QZ.join()) === aZ && (this.lastFilled = this.lastSeenFilled)
        }(fZ || this.nextCell.playerMoved()) && this.showNext()
      }
      dispose() {
        this.meshes.dispose(), this.outline.dispose()
      }
      burstUnlisted(ZZ) {
        const fZ = new Set;
        for (let sZ = 0; sZ < ZZ.length; sZ += 4) fZ.add(`${ZZ[sZ]},${ZZ[sZ+1]},${ZZ[sZ+2]}`);
        const QZ = [],
          {
            ghostCells: aZ
          } = this;
        for (let sZ = 0; sZ < aZ.length; sZ += 4) {
          const ZZ = `${aZ[sZ]},${aZ[sZ+1]},${aZ[sZ+2]}`;
          !fZ.has(ZZ) && this.open.delete(ZZ) && QZ.push(this.filledCell(sZ))
        }
        this.burst(QZ)
      }
      refresh() {
        const {
          ghostCells: ZZ,
          palette: fZ,
          occupiedCells: QZ
        } = this, aZ = new TQ.k, sZ = new Set, GZ = [], pZ = [];
        let yZ = 0;
        for (let rZ = 0; rZ < ZZ.length; rZ += 4) {
          const [QZ, NZ, gZ, IZ] = [ZZ[rZ], ZZ[rZ + 1], ZZ[rZ + 2], ZZ[rZ + 3]], CZ = this.api.getBlockId(QZ, NZ, gZ), KZ = `${QZ},${NZ},${gZ}`, vZ = UQ(this.blockIds[IZ], CZ);
          !vZ && kQ(CZ) ? aZ.add(QZ, NZ, gZ, DQ(fZ[IZ]), TQ.j, (0, YQ.g)(fZ[IZ])) : vZ ? this.open.has(KZ) && GZ.push(this.filledCell(rZ)) : aZ.add(QZ, NZ, gZ, TQ.g, TQ.d), vZ || yZ++, !vZ && this.api.isBlockInLoadedChunk(QZ, NZ, gZ) && (sZ.add(KZ), pZ.push(QZ, NZ, gZ, kQ(CZ) ? 0 : 1))
        }
        this.open = sZ, this.nextCell.setCells(pZ), this.tracker.update(this.layerY, this.topLayerY, yZ);
        for (let rZ = 0; rZ < QZ.length; rZ += 3) {
          const [ZZ, fZ, sZ] = [QZ[rZ], QZ[rZ + 1], QZ[rZ + 2]];
          kQ(this.api.getBlockId(ZZ, fZ, sZ)) || aZ.add(ZZ, fZ, sZ, TQ.g, TQ.d)
        }
        this.meshes.show(aZ.toArray()), this.burst(GZ), this.showNext(), this.turn.retry(performance.now())
      }
      burst(ZZ) {
        const fZ = performance.now(),
          QZ = [];
        for (const [sZ, GZ, pZ] of ZZ) {
          const ZZ = [sZ, GZ, pZ];
          this.lastSeenFilled = ZZ, this.foreseen.delete(ZZ.join()) || QZ.push(ZZ)
        }
        const aZ = this.isHolding(fZ);
        for (const sZ of QZ) {
          if (this.lastFilled = sZ, aZ && this.pressFilled) {
            this.turn.filled(sZ, fZ);
            continue
          }
          const ZZ = this.turn.arrived(sZ, fZ);
          if (null !== ZZ) {
            this.pressFilled = aZ;
            for (const [fZ, QZ] of this.foreseen) QZ <= ZZ && this.foreseen.delete(fZ)
          }
        }
        this.juice.filled(ZZ)
      }
      showNext() {
        var ZZ;
        this.outline.show(null !== (ZZ = this.aimed) && void 0 !== ZZ ? ZZ : this.nextCell.cv(this.lastFilled))
      }
      afterRender(ZZ) {
        var fZ;
        this.turn.look(ZZ);
        const QZ = this.api.getTargetedBlock();
        this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === QZ ? null : QZ.position), this.outline.show(null !== (fZ = this.aimed) && void 0 !== fZ ? fZ : this.nextCell.get())
      }
      isHolding(ZZ) {
        return null !== this.altMs && ZZ - this.altMs <= 500
      }
      attemptAltAction(ZZ) {
        const fZ = performance.now();
        if (this.isHolding(fZ) || (this.pressFilled = !1), this.altMs = fZ, this.pressFilled) return "preventPlacement";
        const QZ = this.findAimed(ZZ);
        if (null !== QZ) return this.foreseen.set(QZ.join(), fZ), this.lastFilled = QZ, this.aimed = null, this.showNext(), this.turn.filled(QZ, fZ), this.pressFilled = !0, "preventPlacement";
        {
          const QZ = this.nextCell.get();
          null !== QZ && this.turn.tapped(ZZ, QZ, fZ)
        }
      }
      holdPressOnEntity() {
        const ZZ = performance.now();
        this.pressFilled && this.isHolding(ZZ) && (this.altMs = ZZ)
      }
      findAimed(ZZ) {
        return function(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
          const yZ = ZZ.dD(fZ),
            rZ = null === yZ || null === ZZ.blockNameToBlockId(yZ.name, !0) ? null : yZ.name,
            NZ = ZZ.getPositionView(fZ),
            {
              origin: gZ,
              direction: IZ
            } = ZZ.getActionRay(),
            CZ = Ua(aZ, {
              from: gZ,
              dir: IZ,
              reach: Ra(ZZ, fZ),
              solid: QZ
            }, (fZ => {
              const QZ = [aZ[fZ], aZ[fZ + 1], aZ[fZ + 2]];
              return !UQ(sZ[aZ[fZ + 3]], ZZ.getBlockId(...QZ)) && !pZ.has(QZ.join()) && ZZ.isBlockInLoadedChunk(...QZ) && !Ta(QZ, NZ)
            }), (ZZ => null === rZ || rZ === VQ(sZ[aZ[ZZ + 3]])), (ZZ => null !== GZ && aZ[ZZ] === GZ[0] && aZ[ZZ + 1] === GZ[1] && aZ[ZZ + 2] === GZ[2]));
          return -1 === CZ ? null : [aZ[CZ], aZ[CZ + 1], aZ[CZ + 2]]
        }(this.api, this.localPlayerId, ZZ, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
      }
      endPress() {
        this.altMs = null, this.pressFilled = !1
      }
      filledCell(ZZ) {
        const {
          ghostCells: fZ
        } = this, [QZ, aZ, sZ] = DQ(this.palette[fZ[ZZ + 3]]);
        return [fZ[ZZ], fZ[ZZ + 1], fZ[ZZ + 2], QZ, aZ, sZ]
      }
    }

    function ja(ZZ, fZ) {
      return fZ % 4 !== 3
    }
    class Ba {
      constructor(ZZ) {
        this.api = ZZ, this.sent = !1
      }
      oC() {
        this.sent || yZ.e.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendMessageToServer("plotsEntered", null))
      }
    }
    var Zs = QZ(3988),
      fs = QZ(65973);

    function Qs(ZZ, fZ, QZ) {
      const aZ = [255 * ZZ, 255 * fZ, 255 * QZ],
        [sZ, GZ, pZ] = aZ.map((ZZ => ZZ + .4 * (255 - ZZ)));
      return {
        texture: "square_particle",
        capacity: 48,
        minLifeTime: .3 / fs.e,
        maxLifeTime: .55 / fs.e,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        gravity: [0, -14 * fs.e * fs.e, 0],
        colorGradients: [{
          timeFraction: 0,
          minColor: [...aZ, 1],
          maxColor: [sZ, GZ, pZ, 1]
        }, {
          timeFraction: 1,
          minColor: [...aZ, 0],
          maxColor: [sZ, GZ, pZ, 0]
        }],
        blendMode: Zs.d.Standard
      }
    }
    const as = {
      texture: "glint",
      mipmaps: !1,
      capacity: 96,
      minLifeTime: .5 / fs.e,
      maxLifeTime: .9 / fs.e,
      minSize: .15,
      maxSize: .3,
      minEmitPower: 1,
      maxEmitPower: 1,
      emitRate: 0,
      gravity: [0, 2 * fs.e * fs.e, 0],
      colorGradients: [{
        timeFraction: 0,
        minColor: [255, 224, 97, 1],
        maxColor: [255, 166, 38, 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }],
      blendMode: Zs.d.OneOne
    };
    class ss {
      constructor(ZZ, fZ) {
        this.api = ZZ, this.localPlayerId = fZ, this.chips = new Map, this.sparkles = null, this.points = new Float32Array(384)
      }
      filled(ZZ) {
        if (this.api.particlesEnabled())
          for (const [fZ, QZ, aZ, sZ, GZ, pZ] of ZZ.slice(0, 3)) {
            const ZZ = `${sZ},${GZ},${pZ}`;
            let yZ = this.chips.get(ZZ);
            void 0 === yZ && (yZ = this.api.createParticles(Qs(sZ, GZ, pZ), {
              pos: [fZ + .5, QZ + .5, aZ + .5]
            }), this.chips.set(ZZ, yZ));
            for (let fZ = 0; fZ < 8; fZ++) this.setPoint(fZ, .9 * (Math.random() - .5), .9 * (Math.random() - .5), .9 * (Math.random() - .5), 1.5 + 1.5 * Math.random());
            yZ.emitPoints([fZ + .5, QZ + .5, aZ + .5], this.points, 8)
          }
      }
      layerDone(ZZ) {
        this.api.playSound(this.localPlayerId, "magicAccent2", .7, 1.1);
        const fZ = ZZ.length / 3;
        if (0 === fZ || !this.api.particlesEnabled()) return;
        const QZ = Math.min(fZ, 48),
          [aZ, sZ, GZ] = [ZZ[0] + .5, ZZ[1] + 1, ZZ[2] + .5];
        let pZ = 0;
        for (let yZ = 0; yZ < QZ; yZ++) {
          const rZ = 3 * Math.floor(yZ * fZ / QZ);
          for (let fZ = 0; fZ < 2; fZ++) this.setPoint(pZ++, ZZ[rZ] + Math.random() - aZ, ZZ[rZ + 1] + 1 - sZ, ZZ[rZ + 2] + Math.random() - GZ, .6 + .8 * Math.random())
        }
        this.sparkles ??= this.api.createParticles(as, {
          pos: [aZ, sZ, GZ]
        }), this.sparkles.emitPoints([aZ, sZ, GZ], this.points, pZ)
      }
      dispose() {
        var ZZ;
        for (const fZ of this.chips.values()) fZ.stop();
        this.chips.clear(), null === (ZZ = this.sparkles) || void 0 === ZZ || ZZ.stop(), this.sparkles = null
      }
      setPoint(ZZ, fZ, QZ, aZ, sZ) {
        const GZ = 4 * ZZ;
        this.points[GZ] = fZ, this.points[GZ + 1] = QZ, this.points[GZ + 2] = aZ, this.points[GZ + 3] = sZ
      }
    }
    const Gs = "SpecialAction1",
      ps = "KeyY",
      ys = "KeyX";

    function rs(ZZ) {
      let {
        placement: fZ
      } = ZZ;
      const QZ = (0, rZ.k)(wQ, fZ.getView()),
        {
          t: aZ
        } = (0, gZ.J)(),
        {
          isTouchScreen: sZ
        } = (0, yZ.p)(["isTouchScreen"]),
        pZ = (0, GZ.useContext)(cZ),
        IZ = null !== QZ,
        vZ = IZ && !QZ.blocked && !QZ.waiting;
      if ((0, oZ.e)((ZZ => IZ && !ZZ.repeat && !(0, nZ.isTypingInInput)() && !(0, KZ.o)() && !sZ), (ZZ => {
          const QZ = function(ZZ, fZ, QZ) {
            if (ZZ === ys) return fZ.stop;
            if (ZZ === ps) return QZ ? fZ.build : gs;
            return NZ.s[Gs].includes(ZZ) ? fZ.rotate : null
          }(ZZ.code, fZ, vZ);
          null !== QZ && (ZZ.stopPropagation(), QZ())
        })), !IZ) return null;
      let qZ = sZ ? "plotsGame:placementHintTouch" : "plotsGame:placementHint";
      return QZ.blocked ? qZ = "plotsGame:placementOffPlot" : QZ.toClear > 0 ? qZ = "plotsGame:placementClear" : "placeSpot" !== pZ.hint && "placeBuild" !== pZ.hint || (qZ = null), (0, iZ.jsx)(uZ.e, {
        placement: "bottom",
        children: (0, iZ.jsxs)("div", {
          ref: pZ.placementCardRef,
          className: "PlotsPlacementCard",
          children: [(0, iZ.jsx)("div", {
            className: "PlotsPlacementCardTitle SmallTextBold",
            children: aZ(LZ(QZ.id).displayName.translationKey)
          }), null !== qZ && (0, iZ.jsx)("div", {
            className: CZ()("PlotsPlacementCardHint SmallTextLight", {
              Nudge: QZ.refusals > 0
            }),
            children: aZ(qZ)
          }, QZ.refusals), (0, iZ.jsxs)("div", {
            className: "PlotsPlacementCardButtons",
            children: [(0, iZ.jsxs)(va.d, {
              onClick: fZ.rotate,
              children: [(0, iZ.jsx)(Ns, {
                noaAction: Gs
              }), aZ("plotsGame:placementRotate")]
            }), (0, iZ.jsxs)(va.M, {
              onClick: fZ.stop,
              children: [(0, iZ.jsx)(Ns, {
                keyCode: ys
              }), aZ("general:cancel")]
            }), (0, iZ.jsx)("span", {
              ref: pZ.buildRef,
              className: CZ()("PlotsPlacementBuild", {
                Pulse: "placeBuild" === pZ.hint && vZ && sZ
              }),
              children: (0, iZ.jsxs)(va.k, {
                disabled: !vZ,
                onClick: fZ.build,
                children: [(0, iZ.jsx)(Ns, {
                  keyCode: ps
                }), aZ("plotsGame:placementBuild")]
              })
            })]
          })]
        })
      })
    }

    function Ns(ZZ) {
      return (0, iZ.jsx)(hZ.b, {
        className: "PlotsPlacementKey",
        ...ZZ
      })
    }

    function gs() {}
    var Is = QZ(4500),
      Cs = QZ(7076),
      Ks = QZ(2696),
      vs = QZ(1571);
    const us = {
      own: "crown",
      shared: "user-group",
      other: "house"
    };

    function qs(ZZ) {
      let {
        hud: fZ
      } = ZZ;
      const QZ = (0, rZ.k)(Cf, fZ.getPlot()),
        [aZ, sZ] = (0, GZ.useState)(null),
        pZ = (0, Cs.Z)(aZ);
      if ("none" === QZ[0]) return null;
      const [, yZ, NZ, gZ, IZ, KZ] = QZ;
      return (0, iZ.jsx)("div", {
        className: CZ()("PlotsPlotBannerContainer", {
          Below: pZ
        }),
        children: (0, iZ.jsx)(zs, {
          plotX: yZ,
          plotZ: NZ,
          ownerName: gZ,
          ownerId: IZ,
          relation: KZ,
          plaqueRef: sZ
        }, `${yZ},${NZ}`)
      })
    }

    function zs(ZZ) {
      var fZ, QZ;
      let {
        plotX: aZ,
        plotZ: sZ,
        ownerName: GZ,
        ownerId: pZ,
        relation: yZ,
        plaqueRef: rZ
      } = ZZ;
      const {
        t: NZ
      } = (0, gZ.J)(), IZ = (0, Ks.i)("hiddenPlayerNames"), KZ = (0, Ks.i)("players"), vZ = null === pZ ? null : null !== (fZ = null === (QZ = KZ.byId[pZ]) || void 0 === QZ ? void 0 : QZ.cosmetics) && void 0 !== fZ ? fZ : null, uZ = NZ("plotsGame:plotBannerCoords", {
        x: aZ,
        z: sZ
      }), zZ = "own" === yZ || null !== GZ;
      return (0, iZ.jsxs)("div", {
        ref: rZ,
        className: CZ()("PlotsPlotBanner", {
          Own: "own" === yZ,
          Shared: "shared" === yZ
        }),
        role: "status",
        children: [(0, iZ.jsxs)("span", {
          className: CZ()("PlotsPlotBannerSeal", {
            Face: null !== vZ
          }),
          children: [null !== vZ && (0, iZ.jsx)(Is.d, {
            cosmetics: vZ
          }), null === vZ && (0, iZ.jsx)(qZ.d, {
            name: us[yZ]
          })]
        }), (0, iZ.jsxs)("div", {
          className: "PlotsPlotBannerText",
          children: [(0, iZ.jsxs)("div", {
            className: "PlotsPlotBannerTitle SmallTextBold",
            children: ["own" === yZ && NZ("plotsGame:plotBannerYours"), "own" !== yZ && null !== GZ && NZ("plotsGame:plotBannerOwner", {
              name: (0, vs.h)(GZ, IZ)
            }), !zZ && uZ]
          }), zZ && (0, iZ.jsxs)("div", {
            className: "PlotsPlotBannerCoords SmallTextLight",
            children: [uZ, "shared" === yZ && (0, iZ.jsx)("span", {
              className: "PlotsPlotBannerBadge",
              children: NZ("plotsGame:plotBannerShared")
            })]
          })]
        })]
      })
    }
    const hs = function(ZZ, fZ, QZ, aZ) {
      let {
        localPlayerId: sZ
      } = aZ;
      const yZ = new uf;
      let rZ = null,
        NZ = null,
        gZ = null,
        IZ = null,
        CZ = null,
        KZ = null;
      const vZ = [];
      return {
        onCreate: ZZ => {
          rZ = new ss(ZZ, sZ);
          const fZ = new If;
          NZ = new wa(ZZ, sZ, rZ, fZ), gZ = new BQ(ZZ, sZ), IZ = new tZ(ZZ, gZ), CZ = new Ka(ZZ, sZ, NZ.nextCell), KZ = new Ba(ZZ), vZ.push((0, pZ.J)((0, GZ.createElement)(ga, {
            hud: yZ,
            guide: CZ,
            tracker: fZ,
            placement: gZ
          }, (0, GZ.createElement)(qs, {
            hud: yZ
          }), (0, GZ.createElement)(PZ, {
            journal: IZ
          }), (0, GZ.createElement)(Ga, {
            placement: gZ
          }), (0, GZ.createElement)(rs, {
            placement: gZ
          })), {
            content: (0, GZ.createElement)(Pa, {
              journal: IZ,
              hud: yZ,
              guide: CZ
            })
          }))
        },
        oC: () => {
          KZ.oC(), NZ.oC(), gZ.oC(), IZ.oC()
        },
        onPlayerAttemptAltAction: (ZZ, fZ, QZ, aZ, sZ, GZ) => {
          if (null !== GZ) return void NZ.holdPressOnEntity();
          const pZ = void 0 === fZ ? null : [fZ, QZ, aZ];
          return NZ.attemptAltAction(pZ)
        },
        onPlayerClickUp: () => {
          NZ.endPress()
        },
        onAfterRender: (ZZ, fZ) => {
          gZ.afterRender(fZ), NZ.afterRender(fZ), CZ.afterRender(fZ)
        },
        onClose: () => {
          for (const ZZ of vZ) ZZ();
          rZ.dispose(), NZ.dispose(), gZ.dispose(), rZ = null, NZ = null, gZ = null, IZ = null, CZ = null, KZ = null
        },
        onReceivedMessageFromServer: (ZZ, fZ) => {
          if ("plotsPlot" === ZZ) yZ.receivePlot(fZ);
          else if ("plotsBlueprint" === ZZ) {
            const ZZ = fZ;
            NZ.zC(ZZ), gZ.zC(ZZ)
          } else "plotsJournal" === ZZ ? IZ.zC(fZ) : "plotsJournalOpen" === ZZ ? IZ.openFromServer(fZ) : "plotsPreviewEnd" === ZZ ? gZ.endFromServer() : "plotsGuide" === ZZ ? yZ.receiveGuide(fZ) : "plotsGuideDone" === ZZ && yZ.receiveGuideDone()
        }
      }
    }
  },
  65973: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => aZ,
      i: () => yZ,
      k: () => sZ
    });
    const aZ = 1 / .6;

    function sZ(ZZ, fZ, QZ) {
      return {
        at: ZZ,
        colours: [fZ, QZ],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const GZ = {
      kind: "smokePuff"
    };

    function pZ(ZZ) {
      const [
        [fZ, QZ, aZ],
        [sZ, GZ, pZ]
      ] = ZZ.colours, [yZ, rZ] = "number" === typeof ZZ.alpha ? [ZZ.alpha, ZZ.alpha] : ZZ.alpha, NZ = {
        minColor: [fZ, QZ, aZ, yZ],
        maxColor: [sZ, GZ, pZ, rZ]
      }, gZ = [{
        timeFraction: 0,
        ...NZ
      }];
      return ZZ.hold && gZ.push({
        timeFraction: ZZ.hold,
        ...NZ
      }), gZ.push({
        timeFraction: 1,
        minColor: [fZ, QZ, aZ, 0],
        maxColor: [sZ, GZ, pZ, 0]
      }), gZ
    }
    class yZ {
      constructor(ZZ, fZ, QZ) {
        this.style = ZZ, this.capacity = fZ, this.half = QZ, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(ZZ, fZ, QZ) {
        var aZ;
        let sZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (QZ === this.lastFrame) return !1;
        if (this.lastFrame = QZ, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const GZ = null !== (aZ = this.particles) && void 0 !== aZ ? aZ : this.make(ZZ, fZ, QZ);
        return GZ && (GZ.moveTo(fZ, this.half), GZ.emit(sZ)), !0
      }
      make(ZZ, fZ, QZ) {
        if (QZ - this.failedFrame < this.retryFrames && QZ >= this.failedFrame) return null;
        const sZ = ZZ.createParticles(function(ZZ, fZ) {
          var QZ, sZ;
          return {
            texture: null !== (QZ = ZZ.texture) && void 0 !== QZ ? QZ : ZZ.soft ? GZ : "square_particle",
            capacity: fZ,
            minLifeTime: ZZ.life[0] / aZ,
            maxLifeTime: ZZ.life[1] / aZ,
            minEmitPower: ZZ.power[0] * aZ,
            maxEmitPower: ZZ.power[1] * aZ,
            minSize: ZZ.size[0],
            maxSize: ZZ.size[1],
            emitRate: 0,
            gravity: [0, ZZ.lift * aZ * aZ, 0],
            dir1: [-ZZ.spread, 1, -ZZ.spread],
            dir2: [ZZ.spread, 1, ZZ.spread],
            colorGradients: ZZ.ramp ? (sZ = ZZ.ramp, sZ.map((ZZ => {
              let {
                at: fZ,
                colours: [
                  [QZ, aZ, sZ],
                  [GZ, pZ, yZ]
                ],
                alpha: rZ
              } = ZZ;
              return {
                timeFraction: fZ,
                minColor: [QZ, aZ, sZ, rZ],
                maxColor: [GZ, pZ, yZ, rZ]
              }
            }))) : pZ(ZZ),
            blendMode: ZZ.blendMode,
            shrinkFrom: ZZ.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: fZ,
          half: this.half
        });
        return sZ.isLive() ? (this.retryFrames = 0, this.particles = sZ, sZ) : (sZ.dispose(), this.failedFrame = QZ, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var ZZ;
        null === (ZZ = this.particles) || void 0 === ZZ || ZZ.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  43380: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => pZ,
      f: () => yZ,
      h: () => rZ
    });
    const aZ = new Map,
      sZ = [];

    function GZ() {
      for (const ZZ of sZ) ZZ()
    }

    function pZ(ZZ) {
      var fZ;
      return aZ.set(ZZ, (null !== (fZ = aZ.get(ZZ)) && void 0 !== fZ ? fZ : 0) + 1), GZ(), () => {
        const fZ = aZ.get(ZZ) - 1;
        0 === fZ ? aZ.delete(ZZ) : aZ.set(ZZ, fZ), GZ()
      }
    }

    function yZ() {
      return [...aZ.keys()]
    }

    function rZ(ZZ) {
      sZ.push(ZZ)
    }
  },
  39598: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      C: () => WZ,
      D: () => iZ,
      G: () => HZ,
      J: () => PZ,
      L: () => tZ,
      O: () => UZ,
      c: () => rZ,
      g: () => eZ,
      k: () => yZ,
      o: () => EZ,
      p: () => SZ,
      s: () => cZ,
      v: () => dZ,
      z: () => XZ
    });
    var aZ = QZ(34);
    const sZ = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      GZ = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      pZ = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      yZ = GZ.filter((ZZ => "docsButton" !== ZZ)),
      rZ = pZ.filter((ZZ => "aiHelperButton" !== ZZ)),
      NZ = "codeEditorTutorials",
      gZ = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      IZ = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let CZ = null,
      KZ = null;
    const vZ = new Set,
      uZ = new Set;
    let qZ = null;
    const zZ = new Set,
      hZ = new Set;

    function oZ() {
      hZ.forEach((ZZ => {
        ZZ()
      }))
    }

    function nZ() {
      if (!CZ) {
        const ZZ = aZ.j.getItem(NZ);
        CZ = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof ZZ && null !== ZZ ? ZZ : {}
        }
      }
      return CZ
    }

    function JZ(ZZ) {
      const fZ = nZ();
      fZ[ZZ] || (CZ = {
        ...fZ,
        [ZZ]: !0
      }, aZ.j.setItem(NZ, CZ))
    }

    function cZ(ZZ) {
      return "docsOverview" === ZZ ? GZ : "aiHelperOverview" === ZZ ? pZ : KZ ? sZ[KZ] : []
    }

    function bZ(ZZ) {
      return ("worldCodeButton" !== ZZ || !nZ().worldCodeIntroShown) && !zZ.has(ZZ)
    }

    function AZ(ZZ) {
      var fZ;
      return (null === (fZ = qZ) || void 0 === fZ ? void 0 : fZ.name) === ZZ ? qZ.stepsDone : vZ
    }

    function WZ(ZZ, fZ) {
      if (! function(ZZ) {
          return qZ ? qZ.name === ZZ : "welcome" === ZZ
        }(ZZ) || !bZ(fZ) || AZ(ZZ).has(fZ)) return !1;
      if (qZ) return !0;
      const QZ = gZ[fZ];
      return QZ ? !nZ()[QZ] || uZ.has(fZ) : !nZ()[IZ[ZZ]]
    }

    function SZ(ZZ) {
      var fZ;
      return null !== (fZ = cZ(ZZ).find((fZ => WZ(ZZ, fZ)))) && void 0 !== fZ ? fZ : null
    }

    function LZ(ZZ) {
      var fZ;
      JZ(IZ[ZZ]), (null === (fZ = qZ) || void 0 === fZ ? void 0 : fZ.name) === ZZ && (qZ = null)
    }

    function eZ(ZZ) {
      const fZ = (qZ ? [qZ.name] : ["welcome", "docsOverview"]).find((fZ => SZ(fZ) === ZZ));
      if (!fZ) return;
      AZ(fZ).add(ZZ);
      const QZ = gZ[ZZ];
      QZ && (JZ(QZ), qZ || uZ.add(ZZ)), null === SZ(fZ) && LZ(fZ), oZ()
    }

    function MZ(ZZ, fZ) {
      const QZ = cZ(ZZ),
        aZ = AZ(ZZ);
      for (let sZ = QZ.indexOf(fZ) - 1; sZ >= 0; sZ--)
        if (aZ.has(QZ[sZ]) && bZ(QZ[sZ])) return QZ[sZ];
      return null
    }

    function XZ(ZZ, fZ) {
      return null !== MZ(ZZ, fZ)
    }

    function dZ(ZZ, fZ) {
      const QZ = MZ(ZZ, fZ);
      QZ && (AZ(ZZ).delete(QZ), oZ())
    }

    function EZ(ZZ) {
      LZ(ZZ), "welcome" === ZZ && cZ("welcome").forEach((ZZ => {
        const fZ = gZ[ZZ];
        fZ && JZ(fZ)
      })), oZ()
    }

    function tZ(ZZ) {
      qZ = {
        name: ZZ,
        stepsDone: new Set
      }, oZ()
    }

    function iZ() {
      (qZ || 0 !== vZ.size || 0 !== uZ.size) && (qZ = null, vZ.clear(), uZ.clear(), oZ())
    }

    function HZ(ZZ, fZ) {
      const QZ = fZ ? ZZ : KZ === ZZ ? null : KZ;
      QZ !== KZ && (KZ = QZ, oZ())
    }

    function PZ(ZZ, fZ) {
      zZ.has(ZZ) === fZ && (fZ ? zZ.delete(ZZ) : zZ.add(ZZ), oZ())
    }

    function UZ(ZZ) {
      return hZ.add(ZZ), () => {
        hZ.delete(ZZ)
      }
    }
  },
  66593: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => pZ,
      g: () => IZ
    });
    var aZ = QZ(10264),
      sZ = QZ(10290),
      GZ = QZ(10310);
    const pZ = [0, 0, 0, 1, 1, 1],
      yZ = (0, sZ.e)([
        [2, 0, 2, 6, 6, 6]
      ]),
      rZ = (0, sZ.e)([
        [3, 0, 3, 5, 5, 5]
      ]),
      NZ = (0, sZ.e)([
        [3, 3, 3, 5, 8, 5]
      ]),
      gZ = [0, 1, 2, 3].map((ZZ => (0, sZ.e)((0, sZ.r)([
        [3, 2, 0, 5, 7, 3]
      ], ZZ))));

    function IZ(ZZ) {
      const {
        pY: fZ,
        model: QZ,
        blockModel: sZ,
        meta: IZ
      } = aZ.j[ZZ];
      return void 0 !== fZ ? fZ : "CentreCross" === QZ ? yZ : null !== sZ && void 0 !== sZ && sZ.startsWith("torch") ? IZ.halfblockPlacement === GZ.c.side ? gZ[IZ.rot - 1] : IZ.halfblockPlacement === GZ.c.top ? NZ : rZ : pZ
    }
  },
  65990: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => rZ,
      h: () => yZ
    });
    var aZ = QZ(10264),
      sZ = QZ(10316),
      GZ = QZ(10320);
    const pZ = sZ.i.map((ZZ => {
      let {
        dx: fZ,
        dz: QZ
      } = ZZ;
      return [fZ, 0, QZ]
    }));

    function yZ(ZZ) {
      const fZ = aZ.j[ZZ];
      return !!fZ && ZZ !== aZ.b && !fZ.model && !fZ.iC && !1 !== fZ.solid && !fZ.pY
    }
    class rZ {
      constructor(ZZ) {
        this.model = ZZ, this.reshapeOffsets = [...pZ, [0, -1, 0]]
      }
      handles(ZZ) {
        const fZ = aZ.j[ZZ];
        return (null === fZ || void 0 === fZ ? void 0 : fZ.model) === this.model && void 0 !== fZ.attachedTop
      }
      affects(ZZ) {
        return this.handles(ZZ) || yZ(ZZ) || (0, GZ.p)(aZ.j[ZZ])
      }
      shape(ZZ, fZ, QZ, pZ, rZ) {
        let NZ = this.handles(ZZ(fZ, QZ + 1, pZ)) ? sZ.f : 0;
        return sZ.i.forEach(((rZ, gZ) => {
          let {
            dx: IZ,
            dz: CZ
          } = rZ;
          const KZ = ZZ(fZ + IZ, QZ, pZ + CZ);
          (this.handles(KZ) || yZ(KZ) || function(ZZ, fZ) {
            const QZ = aZ.j[ZZ];
            return (0, GZ.p)(QZ) && (0, GZ.l)(QZ.meta.rot) === (0 !== sZ.i[fZ].dx)
          }(KZ, gZ)) && (NZ |= 1 << gZ)
        })), (0, aZ.k)((0, sZ.h)(aZ.j[rZ].meta.rootName, NZ))
      }
    }
  },
  43118: (ZZ, fZ, QZ) => {
    function aZ(ZZ, fZ) {
      return null === ZZ || null === fZ ? ZZ === fZ : ZZ[0] === fZ[0] && ZZ[1] === fZ[1] && ZZ[2] === fZ[2]
    }

    function sZ(ZZ) {
      return [ZZ[0] + .5, ZZ[1] + .5, ZZ[2] + .5]
    }
    QZ.d(fZ, {
      c: () => sZ,
      g: () => aZ
    })
  },
  43187: (ZZ, fZ, QZ) => {
    function aZ(ZZ) {
      return ZZ.includes("Leaf Bed")
    }

    function sZ(ZZ) {
      return / Bed(?: Head)?(?:\||$)/.test(ZZ) && !aZ(ZZ)
    }

    function GZ(ZZ) {
      return ZZ.includes(" Strongbed")
    }

    function pZ(ZZ) {
      return aZ(ZZ) || sZ(ZZ) || GZ(ZZ)
    }
    QZ.d(fZ, {
      d: () => pZ,
      h: () => aZ,
      l: () => GZ,
      p: () => sZ
    })
  },
  43182: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => yZ
    });
    var aZ = QZ(43187),
      sZ = QZ(10264);
    let GZ = null;

    function pZ() {
      if (null !== GZ) return GZ;
      const ZZ = [],
        fZ = [],
        QZ = [],
        pZ = [];
      for (const GZ of Object.keys(sZ.l))(0, aZ.h)(GZ) ? ZZ.push(GZ) : (0, aZ.p)(GZ) && fZ.push(GZ), (0, aZ.l)(GZ) && QZ.push(GZ), (GZ.includes(" Bed Head") || GZ.includes(" Strongbed Head")) && pZ.push(GZ);
      return GZ = {
        leafBeds: ZZ,
        woolBeds: fZ,
        strongBeds: QZ,
        beds: [...ZZ, ...fZ, ...QZ],
        bedHeads: pZ
      }, GZ
    }
    const yZ = {
      get leafBeds() {
        return pZ().leafBeds
      },
      get woolBeds() {
        return pZ().woolBeds
      },
      get strongBeds() {
        return pZ().strongBeds
      },
      get beds() {
        return pZ().beds
      },
      get bedHeads() {
        return pZ().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  65976: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      C: () => nZ,
      e: () => KZ,
      h: () => IZ,
      j: () => CZ,
      k: () => vZ,
      m: () => qZ,
      p: () => uZ,
      q: () => zZ,
      u: () => hZ,
      w: () => gZ,
      z: () => oZ
    });
    var aZ = QZ(10264),
      sZ = QZ(10352),
      GZ = QZ(10360),
      pZ = QZ(10365);
    let yZ;

    function rZ(ZZ, fZ, QZ) {
      return 64 * (ZZ - 1 + Number(ZZ === GZ.o && void 0 !== QZ && (0, GZ.Z)(fZ, QZ))) + fZ
    }

    function NZ() {
      if (yZ) return yZ;
      let ZZ = 0;
      for (const sZ of Object.keys(aZ.j)) ZZ = Math.max(ZZ, aZ.j[sZ].id);
      const fZ = {
          rootOf: new Uint16Array(ZZ + 1),
          maskOf: new Int8Array(ZZ + 1).fill(-1),
          variants: new Map,
          joinableOf: new Uint8Array(ZZ + 1),
          fixedOf: new Uint8Array(ZZ + 1),
          paneAxisOf: new Uint8Array(ZZ + 1),
          paneRootOf: new Uint16Array(ZZ + 1),
          paneArmsOf: new Uint8Array(ZZ + 1),
          paneSheetOf: new Uint8Array(ZZ + 1),
          paneVariants: new Map,
          lookOf: new Uint16Array(ZZ + 1)
        },
        QZ = (ZZ, QZ, sZ, pZ, yZ, NZ, gZ) => {
          const IZ = (0, aZ.k)(yZ);
          fZ.paneAxisOf[IZ] = sZ, fZ.paneRootOf[IZ] = ZZ, sZ === GZ.o && (fZ.paneArmsOf[IZ] = pZ & GZ.d), fZ.paneSheetOf[IZ] = null !== gZ && void 0 !== gZ ? gZ : 0, fZ.lookOf[IZ] = QZ, NZ && (fZ.rootOf[IZ] = ZZ, fZ.maskOf[IZ] = pZ, fZ.joinableOf[IZ] = sZ === GZ.o ? 0 : (0, GZ.I)(sZ));
          let CZ = fZ.paneVariants.get(ZZ);
          CZ || (CZ = [], fZ.paneVariants.set(ZZ, CZ)), CZ[rZ(sZ, pZ, gZ)] = IZ
        },
        NZ = (ZZ, fZ, aZ, sZ, pZ) => {
          const yZ = (0, GZ.K)(aZ);
          for (const rZ of (0, GZ.$)(aZ) ? [yZ, (0, GZ.db)(yZ)] : [(0, GZ.F)(aZ)]) QZ(ZZ, fZ, GZ.o, aZ, (0, GZ.W)(sZ, GZ.o, aZ, rZ), pZ, rZ)
        };
      for (const pZ of Object.keys(aZ.j)) {
        const ZZ = aZ.j[pZ];
        if (Number.isNaN(Number(pZ)) && "" === ZZ.meta.metaStr)
          if ((0, sZ.w)(pZ, aZ.j)) {
            const yZ = [];
            for (let QZ = 0; QZ <= sZ.e; QZ++) {
              const GZ = (0, aZ.k)((0, sZ.v)(pZ, QZ));
              yZ.push(GZ), fZ.rootOf[GZ] = ZZ.id, fZ.maskOf[GZ] = QZ, fZ.joinableOf[GZ] = sZ.e, GZ !== ZZ.id && 0 !== QZ && (fZ.lookOf[GZ] = ZZ.id)
            }
            fZ.variants.set(ZZ.id, yZ);
            const rZ = (0, aZ.k)((0, GZ.P)(pZ), !0);
            if (null !== rZ) {
              for (const fZ of [GZ.i, GZ.f])
                for (const aZ of (0, GZ.O)(fZ)) QZ(rZ, ZZ.id, fZ, aZ, (0, GZ.W)((0, GZ.P)(pZ), fZ, aZ), !0, fZ);
              for (const fZ of GZ.m)
                for (const QZ of GZ.t) NZ(rZ, ZZ.id, fZ | QZ, (0, GZ.P)(pZ), !0)
            }
          } else if ((0, GZ.cb)(pZ)) {
          const fZ = (0, GZ.P)(pZ),
            sZ = (0, aZ.k)(fZ, !0);
          if (null !== sZ) {
            for (const aZ of [GZ.i, GZ.f]) QZ(sZ, ZZ.id, aZ, 0, (0, GZ.hb)(fZ, aZ), !1, aZ);
            for (const QZ of GZ.m) NZ(sZ, ZZ.id, QZ, fZ, !1)
          }
        }
      }
      for (const GZ of Object.keys(aZ.j)) {
        var gZ;
        const ZZ = aZ.j[GZ];
        if (!Number.isNaN(Number(GZ)) || !0 !== ZZ.connectedTexture || !((0, pZ.w)(GZ) in aZ.j)) continue;
        const QZ = (0, pZ.p)(null !== (gZ = ZZ.texturePerSide) && void 0 !== gZ ? gZ : []),
          yZ = [];
        for (let rZ = 0; rZ < 16; rZ++) {
          const NZ = (0, pZ.s)(QZ, rZ),
            gZ = (0, aZ.k)((0, pZ.y)(GZ, NZ, QZ));
          yZ[NZ] = gZ, fZ.rootOf[gZ] = ZZ.id, fZ.maskOf[gZ] = NZ, fZ.joinableOf[gZ] = sZ.e & ~QZ, fZ.fixedOf[gZ] = QZ
        }
        fZ.variants.set(ZZ.id, yZ)
      }
      return yZ = fZ, fZ
    }

    function gZ(ZZ) {
      return NZ().rootOf[ZZ] || void 0
    }

    function IZ(ZZ) {
      var fZ;
      return null !== (fZ = NZ().maskOf[ZZ]) && void 0 !== fZ ? fZ : -1
    }

    function CZ(ZZ) {
      var fZ;
      return null !== (fZ = NZ().joinableOf[ZZ]) && void 0 !== fZ ? fZ : 0
    }

    function KZ(ZZ) {
      var fZ;
      return null !== (fZ = NZ().fixedOf[ZZ]) && void 0 !== fZ ? fZ : 0
    }

    function vZ(ZZ) {
      var fZ;
      return null !== (fZ = NZ().paneAxisOf[ZZ]) && void 0 !== fZ ? fZ : 0
    }

    function uZ(ZZ) {
      return NZ().paneRootOf[ZZ] || void 0
    }

    function qZ(ZZ) {
      var fZ;
      return null !== (fZ = NZ().paneArmsOf[ZZ]) && void 0 !== fZ ? fZ : 0
    }

    function zZ(ZZ) {
      return NZ().paneSheetOf[ZZ] || void 0
    }

    function hZ(ZZ, fZ, QZ, aZ) {
      var sZ;
      if (fZ === GZ.o && (0, GZ.$)(QZ) && void 0 === aZ) throw new Error(`The L of ${ZZ} with joins ${QZ} needs its sheet`);
      const pZ = 0 === (QZ & ~(fZ === GZ.o ? 63 : (0, GZ.I)(fZ))) ? null === (sZ = NZ().paneVariants.get(ZZ)) || void 0 === sZ ? void 0 : sZ[rZ(fZ, QZ, aZ)] : void 0;
      if (void 0 === pZ) throw new Error(`No glass pane variant of ${ZZ} across ${fZ} with joins ${QZ}`);
      return pZ
    }

    function oZ(ZZ, fZ) {
      const QZ = gZ(ZZ),
        aZ = vZ(ZZ);
      if (void 0 === QZ) throw new Error(`${ZZ} is no connected glass`);
      return 0 === aZ ? function(ZZ, fZ) {
        var QZ;
        const aZ = null === (QZ = NZ().variants.get(ZZ)) || void 0 === QZ ? void 0 : QZ[fZ];
        if (void 0 === aZ) throw new Error(`No connected glass variant of ${ZZ} with joins ${fZ}`);
        return aZ
      }(QZ, fZ) : hZ(QZ, aZ, fZ, zZ(ZZ))
    }

    function nZ(ZZ, fZ) {
      const QZ = gZ(ZZ),
        aZ = vZ(ZZ);
      return void 0 !== QZ && aZ !== GZ.o && gZ(fZ) === QZ && vZ(fZ) === aZ
    }
  },
  66524: ZZ => {
    ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);