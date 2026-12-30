export const id = 28;
export const ids = [28];
export const modules = {
  39565: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => LK,
      h: () => gK,
      l: () => IK,
      p: () => jK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(59),
      XK = iK(78),
      VK = iK(1865),
      rK = iK(1974),
      QK = iK(1862),
      WK = iK(1591),
      UK = iK(1496),
      vK = iK(39573),
      sK = iK(1368);

    function jK(KK) {
      const [wK, iK] = (0, AK.useState)((() => (0, vK.r)(KK)));
      return (0, AK.useEffect)((() => (iK((0, vK.r)(KK)), (0, vK.Q)((() => {
        iK((0, vK.r)(KK))
      })))), [KK]), wK
    }

    function tK(KK, wK) {
      "function" === typeof KK ? KK(wK) : KK && (KK.current = wK)
    }

    function RK(KK) {
      let {
        tutorial: wK,
        step: iK,
        enabled: pK = !0
      } = KK;
      const aK = jK(wK);
      return pK && aK === iK
    }

    function cK(KK, wK) {
      const iK = (0, vK.v)(KK),
        pK = iK.indexOf(wK);
      return !iK.slice(pK + 1).some((wK => (0, vK.F)(KK, wK)))
    }

    function PK(KK, wK, iK, pK) {
      let {
        tutorial: aK,
        step: AK,
        waitForClick: XK = !1,
        onPrevious: VK
      } = KK;
      const rK = wK && (0, vK.C)(aK, AK),
        QK = wK && !cK(aK, AK),
        UK = XK ? pK : iK;
      let sK = null;
      rK ? sK = () => {
        null === VK || void 0 === VK || VK(), (0, vK.y)(aK, AK)
      } : QK && (sK = () => {
        (0, vK.n)(aK)
      }), (0, WK.m)("popup", null !== UK && void 0 !== UK ? UK : iK, sK, wK && null !== UK, null, rK ? void 0 : "controller:menusSkipTutorial")
    }

    function uK(KK) {
      let {
        tutorial: wK,
        step: iK,
        text: pK,
        waitForClick: aK = !1,
        onPrevious: AK
      } = KK;
      const {
        t: XK
      } = (0, UK.C)(), VK = cK(wK, iK);
      return (0, sK.jsxs)(sK.Fragment, {
        children: [(0, sK.jsx)("div", {
          className: "TutorialStepText",
          children: pK
        }), (0, sK.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, vK.C)(wK, iK) && (0, sK.jsx)(rK.h, {
            className: "TutorialStepButton",
            onClick: () => {
              null === AK || void 0 === AK || AK(), (0, vK.y)(wK, iK)
            },
            children: XK("tutorial:back")
          }), !aK && (0, sK.jsx)(rK.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, vK.h)(iK)
            },
            padDefaultFocus: !0,
            children: XK(VK ? "tutorial:done" : "tutorial:next")
          }), !VK && (0, sK.jsx)(rK.h, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, vK.n)(wK)
            },
            children: XK("tutorial:skip")
          })]
        })]
      })
    }
    const YK = 6;

    function qK(KK) {
      let {
        rect: wK,
        margin: iK
      } = KK;
      const pK = Math.max(0, wK.top - iK),
        aK = wK.bottom + iK,
        AK = Math.max(0, wK.left - iK),
        XK = wK.right + iK;
      return (0, sK.jsxs)(sK.Fragment, {
        children: [(0, sK.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: pK
          }
        }), (0, sK.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: aK,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, sK.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: pK,
            left: 0,
            width: AK,
            height: aK - pK
          }
        }), (0, sK.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: pK,
            left: XK,
            right: 0,
            height: aK - pK
          }
        })]
      })
    }

    function gK(KK) {
      let {
        target: wK,
        placement: iK,
        boxRef: pK,
        className: rK,
        spotlight: WK = !0,
        spotlightMargin: UK = YK,
        children: vK
      } = KK;
      const {
        getArrowProps: jK,
        getTooltipProps: tK,
        setTooltipRef: RK,
        setTriggerRef: cK,
        update: PK
      } = (0, VK.e)({
        placement: iK,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, UK]
      });
      (0, AK.useLayoutEffect)((() => {
        cK(wK)
      }), [wK, cK]);
      const uK = function(KK, wK) {
        const [iK, pK] = (0, AK.useState)(null);
        return (0, AK.useEffect)((() => {
          if (!wK || !KK) return void pK(null);
          let iK = 0,
            aK = null;
          const AK = () => {
            const wK = KK.getBoundingClientRect();
            aK && wK.left === aK.left && wK.top === aK.top && wK.width === aK.width && wK.height === aK.height || (aK = wK, pK(wK)), iK = requestAnimationFrame(AK)
          };
          return AK(), () => {
            cancelAnimationFrame(iK)
          }
        }), [KK, wK]), iK
      }(wK, WK);
      (0, AK.useEffect)((() => {
        null === PK || void 0 === PK || PK()
      }), [uK, PK]), (0, AK.useEffect)((() => {
        if (WK || !wK || !PK) return;
        const KK = new ResizeObserver((() => {
          PK()
        }));
        return KK.observe(wK), wK.parentElement && KK.observe(wK.parentElement), () => {
          KK.disconnect()
        }
      }), [wK, WK, PK]), (0, AK.useEffect)((() => {
        WK && (null === wK || void 0 === wK || wK.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [wK, WK]);
      const gK = (0, AK.useCallback)((KK => {
        RK(KK), pK && (pK.current = KK)
      }), [RK, pK]);
      return (0, XK.createPortal)((0, sK.jsxs)(sK.Fragment, {
        children: [uK && (0, sK.jsx)(qK, {
          rect: uK,
          margin: UK
        }), (0, sK.jsxs)("div", {
          ref: gK,
          ...tK({
            className: aK()("tooltip-container SmallTextLight TutorialStep", rK)
          }),
          children: [vK, (0, sK.jsx)("div", {
            ...jK({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, QK.i)())
    }
    const IK = (0, AK.forwardRef)((function(KK, wK) {
      let {
        placement: iK = "right",
        children: pK,
        ...aK
      } = KK;
      const XK = RK(aK),
        VK = (0, AK.useRef)(null),
        rK = (0, AK.useRef)(null);
      PK(aK, XK, VK, rK);
      const [QK, WK] = (0, AK.useState)(null), UK = pK.ref, vK = (0, AK.useCallback)((KK => {
        rK.current = KK, WK(KK), tK(wK, KK), tK(UK, KK)
      }), [wK, UK]);
      return (0, sK.jsxs)(sK.Fragment, {
        children: [(0, AK.cloneElement)(pK, {
          ref: vK
        }), XK && (0, sK.jsx)(gK, {
          target: QK,
          placement: iK,
          boxRef: VK,
          children: (0, sK.jsx)(uK, {
            ...aK
          })
        })]
      })
    }));

    function LK(KK) {
      const wK = RK(KK),
        iK = (0, AK.useRef)(null);
      return PK(KK, wK, iK, null), wK ? (0, XK.createPortal)((0, sK.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, sK.jsx)("div", {
          ref: iK,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, sK.jsx)(uK, {
            ...KK
          })
        })
      }), (0, QK.i)()) : null
    }
  },
  66027: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => QK,
      h: () => pK,
      k: () => VK,
      o: () => aK,
      p: () => XK
    });
    const pK = 1.001,
      aK = .501,
      AK = .025,
      XK = .75;
    const VK = .08,
      rK = 4;

    function QK() {
      const KK = aK,
        wK = AK,
        iK = KK - wK / 2,
        pK = (2 * KK - 2 * wK) / (2 * rK - 1),
        XK = [];
      for (const aK of [-iK, iK])
        for (const AK of [-iK, iK])
          for (let iK = 0; iK < rK; iK++) {
            const VK = -KK + wK + pK * (2 * iK + .5);
            XK.push([pK, wK, wK, VK, aK, AK]), XK.push([wK, pK, wK, aK, VK, AK]), XK.push([wK, wK, pK, aK, AK, VK])
          }
      for (const aK of [-iK, iK])
        for (const KK of [-iK, iK])
          for (const pK of [-iK, iK]) XK.push([wK, wK, wK, aK, KK, pK]);
      return XK
    }
  },
  66577: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => VK,
      c: () => rK,
      e: () => XK,
      i: () => QK,
      k: () => WK
    });
    var pK = iK(66584),
      aK = iK(66034);
    const AK = .35,
      XK = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      VK = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      rK = [.95, .2, .15];
    class QK {
      constructor() {
        this.groups = []
      }
      add(KK, wK, iK, aK, AK) {
        let XK = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : pK.d;
        for (const pK of this.groups)
          if (vK(pK, aK, AK)) return pK.cells.push(KK, wK, iK), void pK.boxes.push(XK);
        this.groups.push({
          rgb: aK,
          look: AK,
          cells: [KK, wK, iK],
          boxes: [XK]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class WK {
      constructor(KK) {
        this.api = KK, this.shown = []
      }
      show(KK) {
        const wK = [];
        for (const iK of KK) {
          const KK = this.shown.findIndex((KK => {
            let {
              group: wK
            } = KK;
            return vK(wK, iK.rgb, iK.look) && sK(wK, iK)
          })); - 1 === KK ? wK.push(this.build(iK)) : (wK.push(this.shown[KK]), this.shown.splice(KK, 1))
        }
        this.dispose(), this.shown = wK
      }
      dispose() {
        for (const {
            meshes: KK
          }
          of this.shown)
          for (const wK of KK) this.api.disposeGameMesh(wK);
        this.shown = []
      }
      build(KK) {
        const {
          rgb: wK,
          look: iK,
          boxes: pK
        } = KK, XK = [wK[0] + (1 - wK[0]) * AK, wK[1] + (1 - wK[1]) * AK, wK[2] + (1 - wK[2]) * AK], VK = [this.buildMesh(KK.cells, wK, iK.alpha, ((KK, wK, aK, AK) => {
          UK(KK, wK, aK, pK[AK], iK.size, !1)
        })), this.buildMesh(KK.cells, XK, iK.alpha, ((KK, wK, aK, AK) => {
          UK(KK, wK, aK, pK[AK], iK.size, !0)
        }))];
        return iK.crossed && VK.push(this.buildMesh(KK.cells, wK, .9, ((KK, wK, pK) => {
          (0, aK.h)(KK, wK, pK, iK.size + .01, .12)
        }))), {
          group: KK,
          meshes: VK
        }
      }
      buildMesh(KK, wK, iK, pK) {
        const aK = [KK[0], KK[1], KK[2]],
          AK = [],
          XK = [];
        for (let VK = 0; VK < KK.length; VK += 3) pK(AK, XK, [KK[VK] - aK[0] + .5, KK[VK + 1] - aK[1] + .5, KK[VK + 2] - aK[2] + .5], VK / 3);
        return this.api.createGameMesh({
          positions: AK,
          indices: XK
        }, {
          rgb: [wK[0], wK[1], wK[2]],
          alpha: iK
        }, aK)
      }
    }

    function UK(KK, wK, iK, pK, AK, XK) {
      for (let VK = 0; VK < pK.length; VK += 6) {
        const rK = [0, 0, 0],
          QK = [0, 0, 0];
        for (let KK = 0; KK < 3; KK++) rK[KK] = iK[KK] + ((pK[VK + KK] + pK[VK + KK + 3]) / 2 - .5) * AK, QK[KK] = (pK[VK + KK + 3] - pK[VK + KK]) * AK;
        (0, aK.c)(KK, wK, rK, QK, XK)
      }
    }

    function vK(KK, wK, iK) {
      return KK.rgb[0] === wK[0] && KK.rgb[1] === wK[1] && KK.rgb[2] === wK[2] && KK.look === iK
    }

    function sK(KK, wK) {
      if (KK.cells.length !== wK.cells.length) return !1;
      for (let iK = 0; iK < KK.cells.length; iK++)
        if (KK.cells[iK] !== wK.cells[iK]) return !1;
      return KK.boxes.every(((KK, iK) => KK === wK.boxes[iK]))
    }
  },
  66590: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      default: () => Ya
    });
    const pK = [0, 90, 180, 270],
      aK = "plotsBlueprintRequest";
    var AK = iK(59),
      XK = iK(5036),
      VK = iK(26),
      rK = iK(1966),
      QK = iK(2722),
      WK = iK(1496),
      UK = iK(1340),
      vK = iK.n(UK),
      sK = iK(2190),
      jK = iK(43278),
      tK = iK(42830),
      RK = iK(1884),
      cK = iK(2908),
      PK = iK(2720),
      uK = iK(6750),
      YK = iK(2477);

    function qK() {}
    const gK = (0, AK.createContext)({
      hint: null,
      journalRef: qK,
      placementCardRef: qK,
      buildRef: qK
    });
    var IK = iK(29);
    const LK = [
        ["farm_hut", "farm_house", "farm_barn"],
        ["rusticHome_tent", "rusticHome_cabin", "rusticHome_house"],
        ["market_stand", "market_stall", "market_shop"],
        ["castle_wall", "castle_gate", "castle_tower"]
      ],
      HK = {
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
      hK = ["small", "medium", "large"].flatMap((KK => LK.flat().filter((wK => HK[wK].tier === KK))));

    function NK(KK) {
      return HK[KK]
    }
    const bK = new Map(LK.flatMap((KK => KK.slice(1).map(((wK, iK) => [wK, KK[iK]])))));

    function CK(KK) {
      var wK;
      return null !== (wK = bK.get(KK)) && void 0 !== wK ? wK : null
    }
    const DK = {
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

    function JK(KK, wK) {
      const iK = new Set(KK),
        pK = function(KK) {
          const wK = new Set(KK);
          return new Set(hK.filter((KK => {
            const iK = CK(KK);
            return null === iK || wK.has(iK)
          })))
        }(iK);
      return hK.map((KK => {
        const aK = KK === wK;
        if (iK.has(KK)) return {
          id: KK,
          active: aK,
          note: null,
          state: "completed",
          unlockedBy: null
        };
        const AK = DK[KK],
          XK = void 0 === AK || AK.firstBuild && iK.size > 0 ? null : AK.key;
        return pK.has(KK) ? {
          id: KK,
          active: aK,
          note: XK,
          state: "open",
          unlockedBy: null
        } : {
          id: KK,
          active: aK,
          note: XK,
          state: "locked",
          unlockedBy: CK(KK)
        }
      }))
    }
    const MK = "plotsJournalChanged";
    class OK {
      constructor(KK, wK) {
        this.api = KK, this.placement = wK, this.pages = null, this.openRequested = null, this.openedOffered = !1, this.reported = new Set, this.onOpened = () => {
          this.placement.stop(), this.report(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
        }, this.build = KK => {
          this.placement.start(KK), (0, XK.k)()
        }, this.putAway = () => {
          this.api.sendMessageToServer(aK, {
            plotsBlueprintAction: "plotsCancel"
          })
        }
      }
      getPages() {
        return this.pages
      }
      BU(KK) {
        let [, wK, iK] = KK;
        this.pages = JK(wK, iK), IK.m.OU(MK, this.pages, !0)
      }
      openFromServer(KK) {
        let [, wK] = KK;
        this.openRequested = wK, this.wv()
      }
      wv() {
        const KK = this.openRequested;
        null === KK || VK.e.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, sK.s)() || (0, YK.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = KK, (0, XK.B)()))
      }
      report(KK) {
        this.reported.has(KK) || (this.reported.add(KK), this.api.sendMessageToServer(aK, {
          plotsBlueprintAction: "plotsReport",
          plotsReportStep: KK
        }))
      }
    }
    var dK = iK(1368);
    const fK = "KeyJ";

    function eK(KK) {
      let {
        journal: wK
      } = KK;
      const iK = (0, rK.i)(MK, wK.getPages()),
        {
          isTouchScreen: pK
        } = (0, VK.t)(["isTouchScreen"]),
        {
          t: aK
        } = (0, WK.C)(),
        QK = (0, AK.useContext)(gK),
        UK = null !== iK;
      return (0, AK.useEffect)((() => UK ? (0, jK.b)(fK) : void 0), [UK]), (0, uK.e)((KK => UK && KK.code === fK && !KK.repeat && !(0, YK.isTypingInInput)()), (KK => {
        (0, sK.Y)(KK, !0, XK.B)
      })), null === iK ? null : (0, dK.jsx)(tK.g, {
        placement: "topRight",
        children: (0, dK.jsx)("div", {
          className: "PlotsJournalButtonContainer",
          children: (0, dK.jsxs)("button", {
            ref: QK.journalRef,
            type: "button",
            className: vK()("PlotsJournalButton SmallTextBold", {
              Touch: pK
            }),
            onClick: XK.B,
            children: [(0, dK.jsx)("span", {
              className: "PlotsJournalButtonIcon",
              children: (0, dK.jsx)(cK.e, {
                itemName: "Book",
                amount: 0
              })
            }), aK("plotsGame:journalButton"), !pK && (0, dK.jsx)(PK.c, {
              className: "PlotsJournalButtonKey",
              keyCode: fK
            }), "openJournal" === QK.hint && (0, dK.jsx)(RK.b, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon HandLeftAnim PlotsJournalButtonHand"
            })]
          })
        })
      })
    }
    var oK = iK(10591);
    const FK = [0, 90, 180, 270],
      ZK = /^(meta\|rot\d)\|([lrud]+)$/,
      xK = "nesw",
      yK = /^meta\|([nesw]*)\|?(Stacked)?$/,
      zK = ["nx", "px", "ny", "py", "nz", "pz"],
      SK = [
        [-1, 0, 0],
        [1, 0, 0],
        [0, -1, 0],
        [0, 1, 0],
        [0, 0, -1],
        [0, 0, 1]
      ],
      mK = /^meta\|conn\|([a-z_]+)$/;

    function TK(KK, wK, iK) {
      const pK = new Set(KK.split("_").map((KK => {
        const [pK, aK, AK] = SK[zK.indexOf(KK)];
        let [XK, VK] = [pK, AK];
        iK && ([XK, VK] = [VK, XK]);
        for (let iK = 0; iK < wK; iK++)[XK, VK] = [-VK, XK];
        return SK.findIndex((KK => KK[0] === XK && KK[1] === aK && KK[2] === VK))
      })));
      return zK.filter(((KK, wK) => pK.has(wK))).join("_")
    }
    const GK = /^(meta\|rot\d(?:\|Up|\|Down)?)\|conn\|([a-z_]+)$/,
      EK = /(?:^| )Glass Pane$/,
      kK = /^Patterned .+ Glass Pane$/,
      lK = /^meta\|([xz])(?:\|([a-z_]+))?$/,
      nK = /^meta\|arms\|([a-z_]+)(?:\|([xz]))?$/,
      BK = {
        x: "ny_py_nz_pz",
        z: "nx_px_ny_py"
      };

    function Kw(KK) {
      const wK = KK.split("_").filter((KK => !KK.endsWith("y")));
      return 2 !== wK.length ? void 0 : wK[0][0] === wK[1][0] ? "z" : "x"
    }
    const ww = function(KK) {
      const wK = new WeakMap;
      return (iK, pK) => {
        let aK = wK.get(iK);
        return void 0 === aK && (aK = KK(iK, pK), wK.set(iK, aK)), aK
      }
    }((KK => new iw(KK)));
    class iw {
      constructor(KK) {
        this.blockMetadata = KK, this.blockIdMappings = new Map, this.maxBlockId = void 0;
        const wK = new Set(Object.keys(KK).map((wK => KK[wK].id)));
        wK.add(0), this.maxBlockId = Math.max(...wK)
      }
      static
      for (KK) {
        return ww(KK)
      }
      getBlockIdMapping(KK, wK) {
        const iK = this.getBlockIdMappingKey(KK, wK);
        let pK = this.blockIdMappings.get(iK);
        return void 0 === pK && FK.includes(KK) && (pK = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, KK, wK), this.blockIdMappings.set(iK, pK)), pK
      }
      turnBlockId(KK, wK, iK) {
        return this.mapBlockId(this.blockMetadata[KK], wK, this.getRotationMapping(wK, iK), iK)
      }
      getBlockIdMappingKey(KK, wK) {
        return `r${KK}|m${Number(wK)}`
      }
      createBlockIdMapping(KK, wK, iK, pK) {
        const aK = new Uint16Array(wK + 1),
          AK = this.getRotationMapping(iK, pK);
        for (const XK in KK) {
          const wK = KK[XK];
          aK[wK.id] = this.mapBlockId(wK, iK, AK, pK)
        }
        return aK
      }
      getRotationMapping(KK, wK) {
        const iK = Math.round(KK / 90),
          pK = new Uint8Array(4);
        for (let aK = 0; aK < 4; aK++) pK[aK] = (4 + aK - iK) % 4;
        if (wK) {
          let KK = pK[0];
          pK[0] = pK[1], pK[1] = KK, KK = pK[2], pK[2] = pK[3], pK[3] = KK
        }
        return pK
      }
      mapBlockId(KK, wK, iK, pK) {
        var aK, AK, XK, VK;
        const {
          blockMetadata: rK
        } = this, QK = Math.round(wK / 90), {
          id: WK,
          meta: UK
        } = KK, {
          rot: vK,
          rootName: sK,
          metaStr: jK
        } = UK;
        let tK;
        const [, RK, cK] = null !== (aK = yK.exec(jK)) && void 0 !== aK ? aK : [], PK = !0 === (null === (AK = rK[sK]) || void 0 === AK ? void 0 : AK.connectedTexture) ? null === (XK = mK.exec(jK)) || void 0 === XK ? void 0 : XK[1] : void 0, uK = !0 === (null === (VK = rK[sK]) || void 0 === VK ? void 0 : VK.connectedTexture) ? GK.exec(jK) : null;
        if (null !== uK) {
          var YK, qK, gK;
          const [, KK, aK] = uK, AK = `${sK}|${KK}`, XK = rK[sK], VK = null !== (YK = rK[AK]) && void 0 !== YK ? YK : XK.rootMetaDesc === AK ? XK : void 0, UK = void 0 === VK ? void 0 : rK[this.mapBlockId(VK, wK, iK, pK)], vK = null === UK || void 0 === UK ? void 0 : UK.name;
          tK = null !== (qK = null === (gK = rK[`${void 0===vK||vK.includes("|meta|")?vK:`${vK}|meta|rot1`}|conn|${TK(aK,QK,pK)}`]) || void 0 === gK ? void 0 : gK.id) && void 0 !== qK ? qK : WK
        } else if (EK.test(sK)) {
          var IK, LK;
          tK = null !== (IK = null === (LK = rK[function(KK, wK, iK, pK) {
            var aK, AK;
            const XK = KK => (Number(pK) + iK) % 2 === 0 ? KK : "x" === KK ? "z" : "x",
              [, VK, rK] = null !== (aK = nK.exec(wK)) && void 0 !== aK ? aK : [];
            if (void 0 !== VK) {
              const wK = TK(VK, iK, pK),
                aK = null !== rK && void 0 !== rK ? rK : Kw(VK),
                AK = aK && XK(aK);
              return `${KK}|meta|arms|${wK}${AK===Kw(wK)?"":`|${AK}`}`
            }
            const [, QK = "z", WK] = null !== (AK = lK.exec(wK)) && void 0 !== AK ? AK : [], UK = XK(QK);
            if (kK.test(KK)) return "z" === UK ? KK : `${KK}|meta|x`;
            const vK = null !== WK && void 0 !== WK ? WK : BK[QK],
              sK = "none" === vK ? "" : TK(vK, iK, pK);
            return "z" === UK && sK === BK.z ? KK : `${KK}|meta|${UK}|${""===sK?"none":sK}`
          }(sK, jK, QK, pK)]) || void 0 === LK ? void 0 : LK.id) && void 0 !== IK ? IK : WK
        } else if (void 0 !== PK) {
          var HK, hK;
          tK = null !== (HK = null === (hK = rK[`${sK}|meta|conn|${TK(PK,QK,pK)}`]) || void 0 === hK ? void 0 : hK.id) && void 0 !== HK ? HK : WK
        } else if (void 0 !== RK) {
          var NK, bK;
          tK = null !== (NK = null === (bK = rK[`${sK}|meta|${[xK.split("").filter(((KK,wK)=>RK.split("").some((KK=>{const iK=xK.indexOf(KK);return((pK?3-iK:iK)+QK)%4===wK})))).join(""),cK].filter(Boolean).join("|")}`]) || void 0 === bK ? void 0 : bK.id) && void 0 !== NK ? NK : WK
        } else if (null === vK) tK = WK;
        else {
          var CK, DK, JK;
          const KK = iK[vK - 1] + 1;
          let wK = jK.replace(`rot${vK}`, `rot${KK}`);
          pK && UK.stairsCorner && (wK = wK.replace(/(Left|Right)$/, (KK => "Left" === KK ? "Right" : "Left"))), pK && "Chest" === sK && (wK = wK.replace(/\|(left|right)$/, ((KK, wK) => "left" === wK ? "|right" : "|left"))), pK && "door" === (null === (CK = rK[sK]) || void 0 === CK ? void 0 : CK.model) && (wK = wK.endsWith("|right") ? wK.slice(0, -6) : `${wK}|right`);
          const aK = ZK.exec(wK);
          if (pK && null !== aK) {
            const KK = "lrud".split("").filter((KK => aK[2].includes("l" === KK ? "r" : "r" === KK ? "l" : KK)));
            wK = `${aK[1]}|${KK.join("")}`
          }
          const AK = `${sK}|${wK}`;
          if (tK = null !== (DK = null === (JK = rK[AK]) || void 0 === JK ? void 0 : JK.id) && void 0 !== DK ? DK : null, null === tK) {
            const KK = rK[sK];
            tK = KK.rootMetaDesc === AK ? KK.id : WK
          }
        }
        return tK
      }
    }

    function pw(KK, wK, iK) {
      let {
        xRotationMappedOrigin: pK,
        shouldSwapXZ: aK
      } = iK;
      const AK = aK ? wK : KK;
      return null === pK ? AK : pK - AK
    }

    function aw(KK, wK, iK) {
      let {
        zRotationMappedOrigin: pK,
        shouldSwapXZ: aK
      } = iK;
      const AK = aK ? KK : wK;
      return null === pK ? AK : pK - AK
    }
    const Aw = {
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
      Xw = new Map;

    function Vw(KK, wK) {
      const iK = `${KK}|${wK}`;
      let pK = Xw.get(iK);
      if (void 0 === pK) {
        const {
          size: aK,
          palette: AK,
          layers: XK
        } = Aw[KK], VK = 90 === wK || 270 === wK, [rK, QK] = VK ? [aK[2], aK[0]] : [aK[0], aK[2]], WK = function(KK, wK, iK) {
          let pK = null,
            aK = null,
            AK = !1;
          switch (KK) {
            case 0:
              break;
            case 90:
              pK = wK - 1, AK = !0;
              break;
            case 180:
              pK = wK - 1, aK = iK - 1;
              break;
            case 270:
              aK = iK - 1, AK = !0;
              break;
            default:
              throw new Error(`Invalid rotation: ${KK}`)
          }
          return {
            xRotationMappedOrigin: pK,
            zRotationMappedOrigin: aK,
            shouldSwapXZ: AK
          }
        }(wK, rK, QK), UK = iw.for(oK.k), vK = AK.map((KK => (0, oK.h)(UK.turnBlockId((0, oK.n)(KK), wK, !1)))), sK = [];
        XK.forEach(((KK, wK) => {
          KK.split(" ").forEach(((KK, iK) => {
            for (let pK = 0; pK < KK.length; pK++)
              if ("." !== KK[pK]) {
                const aK = [pw(pK, iK, WK), wK, aw(pK, iK, WK)];
                sK.push({
                  offset: aK,
                  block: vK[KK.charCodeAt(pK) - "a".charCodeAt(0)]
                })
              }
          }))
        })), pK = {
          size: [rK, aK[1], QK],
          cells: sK
        }, Xw.set(iK, pK)
      }
      return pK
    }
    const rw = "plotsBuildProgressChanged",
      Qw = new Map;

    function Ww(KK, wK, iK) {
      let pK = 0,
        aK = 0;
      return function(KK) {
        let wK = Qw.get(KK);
        if (void 0 === wK) {
          const pK = [];
          for (const {
              offset: wK
            }
            of Vw(KK, 0).cells) {
            var iK;
            pK[wK[1]] = (null !== (iK = pK[wK[1]]) && void 0 !== iK ? iK : 0) + 1
          }
          wK = pK, Qw.set(KK, wK)
        }
        return wK
      }(KK).forEach(((KK, iK) => {
        pK += KK, iK > wK && (aK += KK)
      })), {
        id: KK,
        filled: pK - aK - iK,
        total: pK
      }
    }
    class Uw {
      constructor() {
        this.shown = null, this.topOpen = 0, this.progress = null
      }
      get() {
        return this.progress
      }
      show(KK) {
        this.shown = KK, this.topOpen = 0, null === KK && this.OU(null)
      }
      update(KK, wK, iK) {
        const pK = this.shown;
        null !== pK && (KK >= wK && (this.topOpen = iK), this.OU(Ww(pK.id, wK - pK.y, KK >= wK ? iK : this.topOpen + iK)))
      }
      OU(KK) {
        const wK = this.progress;
        (null === KK || void 0 === KK ? void 0 : KK.id) === (null === wK || void 0 === wK ? void 0 : wK.id) && (null === KK || void 0 === KK ? void 0 : KK.filled) === (null === wK || void 0 === wK ? void 0 : wK.filled) && (null === KK || void 0 === KK ? void 0 : KK.total) === (null === wK || void 0 === wK ? void 0 : wK.total) || (this.progress = KK, IK.m.OU(rw, KK, !0))
      }
    }
    const vw = "plotsPlotChanged",
      sw = "plotsGuideChanged",
      jw = "plotsGuideDone";
    class tw {
      constructor() {
        this.plot = ["none"], this.guide = ["none"]
      }
      getPlot() {
        return this.plot
      }
      receivePlot(KK) {
        this.plot = KK, IK.m.OU(vw, KK, !0)
      }
      getGuide() {
        return this.guide
      }
      receiveGuide(KK) {
        this.guide = KK, IK.m.OU(sw, KK, !0)
      }
      receiveGuideDone() {
        IK.m.OU(jw, void 0, !0)
      }
    }
    var Rw = iK(1591),
      Pw = iK(66519),
      uw = iK(39565),
      Yw = iK(1998);

    function qw(KK) {
      let {
        onSkip: wK,
        className: iK
      } = KK;
      const {
        t: pK
      } = (0, WK.C)();
      return (0, dK.jsx)("button", {
        type: "button",
        className: vK()("PlotsGuideSkipButton", iK),
        ...(0, Yw.g)(wK, "pointerup"),
        children: pK("tutorial:skip")
      })
    }

    function gw(KK) {
      let {
        target: wK,
        placement: iK,
        spotlight: pK = null,
        children: aK
      } = KK;
      const {
        t: XK
      } = (0, WK.C)(), VK = (0, AK.useRef)(wK);
      return VK.current = wK, (0, Rw.m)("popup", VK, null === pK ? null : pK.onSkip, null !== pK, null, "controller:menusSkipTutorial"), (0, dK.jsxs)(uw.h, {
        target: wK,
        placement: iK,
        className: vK()("PlotsGuideBubble", {
          Passive: null === pK
        }),
        spotlight: null !== pK,
        spotlightMargin: 30,
        children: [(0, dK.jsxs)("div", {
          className: "PlotsGuideBubbleHeader",
          children: [(0, dK.jsx)("img", {
            className: "PlotsGuideBubblePortrait",
            src: Pw,
            alt: "",
            draggable: !1
          }), (0, dK.jsx)("span", {
            className: "PlotsGuideBubbleSpeaker",
            children: XK("plotsGame:maverickName")
          }), null !== pK && (0, dK.jsx)(qw, {
            onSkip: pK.onSkip
          })]
        }), (0, dK.jsx)("p", {
          className: "PlotsGuideBubbleText",
          children: aK
        })]
      })
    }

    function Iw(KK) {
      let {
        className: wK,
        icon: iK,
        title: pK,
        children: aK
      } = KK;
      return (0, dK.jsxs)("div", {
        className: vK()("PlotsCard", wK),
        role: "status",
        "data-passing-over-row": "",
        children: [(0, dK.jsx)("span", {
          className: "PlotsCardIcon",
          children: (0, dK.jsx)(RK.b, {
            name: iK
          })
        }), (0, dK.jsxs)("div", {
          className: "PlotsCardBody",
          children: [(0, dK.jsx)("div", {
            className: "PlotsCardTitle SmallTextBold",
            children: pK
          }), aK]
        })]
      })
    }

    function Lw(KK) {
      let {
        progress: wK,
        goal: iK
      } = KK;
      const pK = Math.min(wK, iK);
      return (0, dK.jsxs)("div", {
        className: "PlotsProgress",
        children: [(0, dK.jsx)("div", {
          className: "PlotsProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": iK,
          "aria-valuenow": pK,
          children: (0, dK.jsx)("div", {
            className: "PlotsProgressBarFill",
            style: {
              transform: `scaleX(${pK/iK})`
            }
          })
        }), (0, dK.jsxs)("span", {
          className: "PlotsProgressCount",
          children: [pK, "/", iK]
        })]
      })
    }

    function Hw(KK) {
      let {
        progress: wK,
        guide: iK
      } = KK;
      const {
        t: pK
      } = (0, WK.C)(), {
        isTouchScreen: aK
      } = (0, VK.t)(["isTouchScreen"]), AK = wK.filled < 5;
      return (0, dK.jsxs)(dK.Fragment, {
        children: [(AK || wK.total - wK.filled <= 5) && (0, dK.jsx)("div", {
          className: "PlotsGuideHandLayer",
          children: (0, dK.jsx)("div", {
            ref: iK.bindHand,
            className: "PlotsGuideHand",
            children: (0, dK.jsx)(RK.b, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon"
            })
          })
        }), (0, dK.jsx)(tK.g, {
          placement: "bottom",
          children: (0, dK.jsxs)(Iw, {
            icon: "hammer",
            title: pK(NK(wK.id).displayName.translationKey),
            children: [AK && (0, dK.jsx)("div", {
              className: "PlotsCardHint SmallTextLight",
              children: aK ? pK("plotsGame:guideBuildTouch") : hw(pK)
            }), (0, dK.jsx)(Lw, {
              progress: wK.filled,
              goal: wK.total
            })]
          })
        })]
      })
    }

    function hw(KK) {
      const wK = QK.A["alt-fire"][0];
      return "Mouse3" === wK ? KK("plotsGame:guideBuildRightClick") : KK("plotsGame:guideBuildKeys", {
        key: (0, QK.n)(wK)
      })
    }

    function Nw() {
      return (0, dK.jsx)("div", {
        className: "PlotsGuideDragHand",
        children: (0, dK.jsx)(RK.b, {
          name: "hand-back-point-up",
          className: "SmallTextBold TouchTutorialIcon"
        })
      })
    }
    var bw = iK(1342),
      Cw = iK(1353),
      Dw = iK(1610),
      Jw = iK(6118),
      Mw = iK(45804),
      Ow = iK(10634);
    const dw = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0],
      [0, -1, 0]
    ];
    var fw = iK(10649),
      ew = iK(66025),
      ow = iK(10646);
    const Fw = {
      1: [0, -1],
      2: [-1, 0],
      3: [0, 1],
      4: [1, 0]
    };

    function Zw(KK) {
      let [wK, iK] = KK;
      return [-iK, wK]
    }

    function xw(KK, wK) {
      return KK[0] === wK[0] && KK[1] === wK[1]
    }

    function yw(KK, wK) {
      return KK[0] * wK[0] + KK[1] * wK[1] === 0
    }
    const zw = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];
    var Sw = iK(10678);

    function mw(KK, wK, iK, pK, aK) {
      return wK < Sw.i || wK >= Sw.i + Sw.l || Math.floor(KK / Sw.q) === Math.floor(pK / Sw.q) && Math.floor(iK / Sw.q) === Math.floor(aK / Sw.q)
    }
    const Tw = "Splitter",
      Gw = "Sorting Gate",
      Ew = new Set(Sw.x),
      kw = new Set([...Sw.x, "Belt Loader", "Fast Loader", Gw]),
      lw = new Set(Sw.m),
      nw = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0],
        [0, -1, 0]
      ];

    function Bw(KK) {
      var wK, iK;
      return null !== (wK = null === (iK = oK.k[KK]) || void 0 === iK ? void 0 : iK.meta.rootName) && void 0 !== wK ? wK : ""
    }

    function Ki(KK) {
      return Bw(KK) === Sw.e && (0, Sw.H)(oK.k[KK].name)
    }
    var wi = iK(10639),
      ii = iK(10664);
    const ai = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Ai(KK) {
      var wK, iK;
      const pK = null === (wK = oK.k[KK]) || void 0 === wK ? void 0 : wK.meta;
      return (null === pK || void 0 === pK ? void 0 : pK.rootName) !== ii.p ? null : {
        rot: null !== (iK = pK.rot) && void 0 !== iK ? iK : 1,
        half: (0, ii.h)(pK.rootName, pK.metaStr)
      }
    }

    function Xi(KK, wK, iK, pK) {
      return Ai(KK(wK, iK, pK))
    }

    function Vi(KK, wK) {
      return null !== wK ? (0, ii.d)(ii.p, KK, wK) : 1 === KK ? ii.p : `${ii.p}|meta|rot${KK}`
    }

    function ri(KK, wK, iK, pK, aK) {
      let {
        rot: AK,
        half: XK
      } = aK;
      const [VK, rK] = (0, ii.l)(AK, XK), QK = Xi(KK, wK + VK, iK, pK + rK);
      return null !== QK && QK.rot === AK && QK.half === ii.q[XK]
    }

    function Qi(KK, wK, iK, pK, aK) {
      return null === aK.half || !ri(KK, wK, iK, pK, aK)
    }
    var Wi = iK(10703),
      Ui = iK(66017),
      vi = iK(10708);
    const si = [0, 1, 4, 5];

    function ji(KK, wK, iK, pK) {
      return 0 !== wK && (iK ? function(KK, wK) {
        return wK === vi.j || void 0 === (0, Ui.v)(KK) || (0, Ui.e)(KK) === (0, vi.B)(wK)
      }(KK, wK) : !pK || void 0 === (0, Ui.v)(KK) || wK === vi.j)
    }

    function ti(KK, wK, iK, pK, aK, AK) {
      let XK = 0;
      for (const VK of si) {
        const [rK, QK, WK] = Wi.i[VK], UK = KK(wK + rK, iK + QK, pK + WK), vK = (0, Ui.k)(UK);
        if (0 === vK || (0, Ui.n)(UK) !== aK) continue;
        const sK = 1 << (1 ^ VK),
          jK = vK === vi.j ? (0, Ui.l)(UK) : (0, vi.x)(vK, 0),
          tK = vK === vi.j || void 0 === (0, Ui.v)(UK) || 0 !== ((0, Ui.e)(UK) & sK),
          RK = vK !== vi.j || 0 !== (AK & 1 << VK);
        jK & sK && tK && RK && (XK |= 1 << VK)
      }
      return XK
    }

    function Ri(KK, wK, iK, pK) {
      return KK.find((KK => {
        let {
          pos: aK
        } = KK;
        return aK[0] === wK && aK[1] === iK && aK[2] === pK
      }))
    }

    function ci(KK, wK, iK, pK, aK) {
      const AK = (0, Ui.e)(aK),
        XK = (0, Ui.h)(aK);
      if ((AK & XK) === XK) return aK;
      let VK = AK;
      return Wi.i.forEach(((AK, rK) => {
        let [QK, WK, UK] = AK;
        if (0 === (VK & XK & 1 << rK)) return;
        const vK = KK(wK + QK, iK + WK, pK + UK);
        (0, Ui.A)(vK, aK) || function(KK, wK, iK) {
          const pK = (0, Ui.n)(KK);
          return 0 === (vi.k & 1 << iK) && void 0 !== pK && (0, Ui.n)(wK) === pK && 0 !== ((0, Ui.l)(wK) & 1 << (0, Wi.o)(iK))
        }(aK, vK, rK) || (VK &= ~(1 << rK))
      })), VK === AK ? aK : (0, Ui.y)(aK, VK)
    }
    var Pi = iK(66235),
      ui = iK(6848);

    function Yi(KK) {
      const wK = oK.k[KK];
      if (void 0 === wK || 0 === KK) return null;
      const {
        rootName: iK,
        rot: pK,
        open: aK,
        metaStr: AK
      } = wK.meta;
      return "door" !== oK.k[iK].model || iK.startsWith("_") || null === pK || null === aK ? null : {
        root: iK,
        rot: pK,
        open: aK,
        hingeRight: (0, ui.i)(AK)
      }
    }

    function qi(KK) {
      let {
        root: wK,
        rot: iK,
        open: pK,
        hingeRight: aK
      } = KK;
      return aK ? (0, oK.n)((0, ui.m)(wK, iK, pK)) : 1 !== iK || pK ? (0, oK.n)(`${wK}|meta|rot${iK}|${pK?"open":"closed"}`) : (0, oK.n)(wK)
    }
    const gi = [new class {
      constructor() {
        this.reshapeOffsets = zw
      }
      handles(KK) {
        var wK;
        return "Stairs" === (null === (wK = oK.k[KK]) || void 0 === wK ? void 0 : wK.model)
      }
      affects(KK) {
        return this.handles(KK)
      }
      shape(KK, wK, iK, pK, aK) {
        const AK = this.stairsOf(aK),
          XK = this.cornerAt(KK, wK, iK, pK, AK),
          VK = AK.half === ow.c.top ? "top" : "bot";
        return (0, oK.n)(`${oK.k[aK].meta.rootName}|meta|rot${AK.rot}|${VK}${null===XK?"":`|${XK}`}`)
      }
      stairsOf(KK) {
        const {
          rot: wK,
          halfblockPlacement: iK
        } = oK.k[KK].meta;
        return {
          rot: wK,
          half: iK
        }
      }
      stairsAt(KK, wK, iK, pK) {
        const aK = KK(wK, iK, pK);
        return this.handles(aK) ? this.stairsOf(aK) : null
      }
      cornerAt(KK, wK, iK, pK, aK) {
        let {
          rot: AK,
          half: XK
        } = aK;
        const VK = Fw[AK],
          rK = aK => {
            let [VK, rK] = aK;
            const QK = this.stairsAt(KK, wK + VK, iK, pK + rK);
            return null !== QK && QK.rot === AK && QK.half === XK
          },
          QK = this.stairsAt(KK, wK + VK[0], iK, pK + VK[1]);
        if (null !== QK && QK.half === XK) {
          const KK = Fw[QK.rot];
          if (yw(VK, KK) && !rK([-KK[0], -KK[1]])) return xw(KK, Zw(VK)) ? "outerLeft" : "outerRight"
        }
        const WK = this.stairsAt(KK, wK - VK[0], iK, pK - VK[1]);
        if (null !== WK && WK.half === XK) {
          const KK = Fw[WK.rot];
          if (yw(VK, KK) && !rK(KK)) return xw(KK, Zw(VK)) ? "innerLeft" : "innerRight"
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = dw, this.rootIds = new Set(Ow.g.map((KK => (0, oK.n)(KK))))
      }
      handles(KK) {
        var wK;
        const iK = null === (wK = oK.k[KK]) || void 0 === wK ? void 0 : wK.meta;
        return void 0 !== iK && this.rootIds.has(iK.rootId)
      }
      affects(KK) {
        return this.handles(KK)
      }
      placedBy(KK) {
        return oK.k[KK].meta.rootName === Ow.i ? null : Ow.i
      }
      shape(KK, wK, iK, pK, aK) {
        const {
          rootId: AK,
          rootName: XK,
          rot: VK
        } = oK.k[aK].meta;
        let rK = 0;
        return Ow.s[VK].forEach(((aK, XK) => {
          var QK;
          let [WK, UK, vK] = aK;
          const sK = null === (QK = oK.k[KK(wK + WK, iK + UK, pK + vK)]) || void 0 === QK ? void 0 : QK.meta;
          (null === sK || void 0 === sK ? void 0 : sK.rootId) === AK && sK.rot === VK && (rK |= 1 << XK)
        })), (0, oK.n)((0, Ow.f)(XK, VK, rK))
      }
    }, ...fw.d.map((KK => new ew.b(KK))), new class {
      constructor() {
        this.reshapeOffsets = nw
      }
      handles(KK) {
        const wK = Bw(KK);
        return Ew.has(wK) || wK === Sw.e
      }
      affects(KK) {
        const wK = Bw(KK);
        return kw.has(wK) || lw.has(wK) || wK === Tw || wK === Sw.e || void 0 !== Sw.b[wK]
      }
      shape(KK, wK, iK, pK, aK, AK) {
        const {
          rootName: XK,
          rot: VK
        } = oK.k[aK].meta;
        return XK === Sw.e ? AK ? aK : function(KK, wK, iK, pK, aK) {
          const [AK, XK] = Sw.d[aK - 1];
          for (let VK = 1; VK <= Sw.w; VK++) {
            const [rK, QK] = [wK - AK * VK, pK - XK * VK], WK = KK(rK, iK, QK);
            if (Bw(WK) === Sw.e && oK.k[WK].meta.rot === aK && mw(wK, iK, pK, rK, QK)) return (0, oK.n)((0, Sw.Q)(aK, !Ki(WK)))
          }
          return (0, oK.n)((0, Sw.Q)(aK, !1))
        }(KK, wK, iK, pK, VK) : (0, oK.n)((0, Sw.z)(XK, VK, function(KK, wK, iK, pK, aK) {
          const [AK, XK] = Sw.d[aK - 1], VK = (aK, AK) => function(KK, wK, iK) {
            var pK;
            const aK = null === (pK = oK.k[KK]) || void 0 === pK ? void 0 : pK.meta;
            if (!aK) return !1;
            const AK = aK.rootName,
              XK = kw.has(AK) || Ki(KK);
            if (!XK && !lw.has(AK) && AK !== Tw) return !1;
            const [VK, rK] = Sw.d[aK.rot - 1];
            if (XK && VK === -wK && rK === -iK) return !0;
            if (lw.has(AK)) return VK === wK && rK === iK;
            const QK = oK.k[KK].name;
            return (AK === Tw ? (0, Sw.O)(QK, VK, rK) : AK === Gw ? [(0, Sw.C)(QK, VK, rK)] : []).some((KK => {
              let [pK, aK] = KK;
              return pK === -wK && aK === -iK
            }))
          }(KK(wK + aK, iK, pK + AK), aK, AK), rK = KK(wK - AK, iK, pK - XK), QK = Bw(rK) === Tw && oK.k[rK].meta.rot === aK, WK = 1 === Sw.b[Bw(KK(wK, iK - 1, pK))] || -1 === Sw.b[Bw(KK(wK, iK + 1, pK))];
          if (WK || QK || VK(-AK, -XK)) return null;
          const UK = VK(-XK, AK),
            vK = VK(XK, -AK);
          if (UK === vK) return null;
          return UK ? "turnLeft" : "turnRight"
        }(KK, wK, iK, pK, VK)))
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = ai, this.rootId = (0, oK.n)(ii.p)
      }
      handles(KK) {
        var wK;
        return (null === (wK = oK.k[KK]) || void 0 === wK ? void 0 : wK.meta.rootId) === this.rootId
      }
      affects(KK) {
        return this.handles(KK)
      }
      shape(KK, wK, iK, pK, aK, AK, XK) {
        const VK = Ai(aK);
        return AK ? (0, oK.n)(Vi(VK.rot, this.reshapedHalf(KK, wK, iK, pK, VK))) : (0, oK.n)(Vi(VK.rot, XK ? null : this.placedHalf(KK, wK, iK, pK, VK.rot)))
      }
      placedHalf(KK, wK, iK, pK, aK) {
        const [AK, XK] = wi.d[aK];
        for (const [VK, rK] of [
            ["right", 1],
            ["left", -1]
          ]) {
          const QK = wK + rK * AK,
            WK = pK + rK * XK,
            UK = Xi(KK, QK, iK, WK);
          if (null !== UK && UK.rot === aK && Qi(KK, QK, iK, WK, UK)) return VK
        }
        return null
      }
      reshapedHalf(KK, wK, iK, pK, aK) {
        if (null !== aK.half && ri(KK, wK, iK, pK, aK)) return aK.half;
        for (const AK of ["right", "left"]) {
          const [XK, VK] = (0, ii.l)(aK.rot, AK), rK = Xi(KK, wK + XK, iK, pK + VK);
          if (null !== rK && rK.rot === aK.rot && rK.half === ii.q[AK]) return AK
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = Wi.i
      }
      handles(KK) {
        return void 0 !== (0, Ui.v)(KK) || 0 !== (0, Ui.k)(KK)
      }
      affects(KK) {
        return this.handles(KK)
      }
      shape(KK, wK, iK, pK, aK, AK, XK, VK) {
        if (ji(aK, (0, Ui.k)(aK), AK, XK)) return AK && void 0 !== VK && ! function(KK, wK, iK, pK) {
          return KK.some((KK => {
            let {
              pos: [aK, AK, XK]
            } = KK;
            return AK === iK && Math.abs(aK - wK) + Math.abs(XK - pK) <= 1
          }))
        }(VK, wK, iK, pK) ? aK : this.standingPane(KK, wK, iK, pK, aK, AK, VK);
        if (AK) return ci(KK, wK, iK, pK, aK);
        const rK = (0, Ui.c)(aK);
        return (0, Ui.y)(aK, XK ? rK : rK | (0, Ui.h)(aK))
      }
      standingPane(KK, wK, iK, pK, aK, AK, XK) {
        const VK = (0, Ui.n)(aK);
        if (void 0 === VK) return aK;
        const rK = void 0 === (0, Ui.v)(aK),
          QK = (0, Ui.k)(aK),
          WK = 0 === QK ? 0 : QK === vi.j ? (0, Ui.l)(aK) : (0, vi.x)(QK, 0),
          UK = AK && void 0 !== XK && !rK ? function(KK, wK, iK, pK, aK, AK, XK, VK) {
            const rK = (0, Ui.o)(aK),
              QK = void 0 === rK ? 0 : (0, vi.x)(rK, 0);
            if (0 === QK || (XK & QK) !== QK || void 0 !== Ri(VK, wK, iK, pK)) return 0;
            const WK = ti(((wK, iK, pK) => {
              var aK, AK;
              return null !== (aK = null === (AK = Ri(VK, wK, iK, pK)) || void 0 === AK ? void 0 : AK.fromBlock) && void 0 !== aK ? aK : KK(wK, iK, pK)
            }), wK, iK, pK, AK, XK);
            return (WK & QK) === QK ? WK & ~XK : 0
          }(KK, wK, iK, pK, aK, VK, WK, XK) : 0,
          vK = ti(KK, wK, iK, pK, VK, WK) & ~UK,
          {
            kind: sK,
            arms: jK,
            sheet: tK
          } = (0, vi.N)((0, Ui.o)(aK), vK, function(KK) {
            return (0, Ui.k)(KK) === vi.j ? (0, Ui.l)(KK) : 0
          }(aK), function(KK, wK, iK, pK, aK) {
            let AK = 0;
            for (const XK of si) {
              if (0 === (aK & 1 << XK)) continue;
              const [VK, rK, QK] = Wi.i[XK], WK = KK(wK + VK, iK + rK, pK + QK), UK = (0, Ui.k)(WK);
              0 !== UK && (0 === ((UK === vi.j ? (0, Ui.l)(WK) : (0, vi.x)(UK, 0)) & 1 << (1 ^ XK)) && (AK |= 1 << XK))
            }
            return AK
          }(KK, wK, iK, pK, WK)),
          RK = rK ? 0 : AK ? (0, Ui.e)(aK) & vi.k : vi.k;
        if (sK === vi.j) return (0, Ui.r)(VK, sK, jK | RK, tK);
        const cK = 0 !== UK && sK === (0, Ui.o)(aK) ? jK & vK : jK;
        return (0, Ui.r)(VK, sK, rK ? 0 : cK | RK)
      }
    }, new Pi.b, new class {
      constructor() {
        this.reshapeOffsets = []
      }
      handles(KK) {
        return null !== Yi(KK)
      }
      affects() {
        return !1
      }
      shape(KK, wK, iK, pK, aK, AK, XK) {
        const VK = Yi(aK);
        if (AK || null === VK) return aK;
        const [rK, QK] = wi.d[VK.rot], WK = Yi(KK(wK + rK, iK, pK + QK)), UK = !XK && null !== WK && WK.root === VK.root && WK.rot === VK.rot && !WK.hingeRight;
        return qi({
          ...VK,
          hingeRight: UK
        })
      }
    }];

    function Ii(KK) {
      for (const pK of gi) {
        var wK, iK;
        if (pK.handles(KK)) return null !== (wK = null === (iK = pK.placedBy) || void 0 === iK ? void 0 : iK.call(pK, KK)) && void 0 !== wK ? wK : null
      }
      return null
    }
    const Li = ["Chest", "Loot Chest", "Moonstone Chest"],
      Hi = [{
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

    function Ni(KK) {
      return Hi.find((wK => wK.exactMatch ? KK === wK.name : KK.includes(wK.name)))
    }
    var bi = iK(43087),
      Ci = iK(146),
      Di = iK(54828);
    const Ji = new Map([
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
      Mi = [...bi.d.blockRemoveActionRoots, ...Li, ...Ow.g, "Board", "Code Block", "Custom Lobby Block"],
      Oi = /^(open|closed|(inner|outer)(Left|Right)|Stacked|books\d+|Roots|\w*GrassRoots|Growing|FreshlyGrown|empty|full|Lit)$/;
    let di = null;

    function fi() {
      return di ??= function() {
        const KK = ei(),
          wK = Math.max(...KK.map((KK => oK.k[KK].id))) + 1,
          iK = new Int32Array(wK),
          pK = new Int32Array(wK),
          aK = new Uint8Array(wK).fill(1),
          AK = new Uint8Array(wK),
          XK = new Uint8Array(wK),
          VK = new Array(wK).fill("Air"),
          rK = new Map,
          QK = KK => {
            let wK = rK.get(KK);
            return void 0 === wK && (wK = rK.size + 1, rK.set(KK, wK)), wK
          },
          WK = new Set(Mi);
        for (const vK of KK) {
          var UK;
          const {
            id: KK,
            meta: wK,
            altActionable: rK,
            canBePlacedOver: sK
          } = oK.k[vK];
          iK[KK] = QK(oi(vK));
          const jK = wK.stairsCorner;
          if (null === jK) pK[KK] = iK[KK];
          else {
            const iK = jK.endsWith("Right");
            pK[KK] = QK(`${wK.rootName}|rot${iK?wK.rot%4+1:wK.rot}|${wK.halfblockPlacement}|${jK.replace("Right","Left")}`)
          }
          aK[KK] = sK ? 1 : 0, AK[KK] = rK || null !== wK.open || vK in Di.e || WK.has(wK.rootName) || void 0 !== Ni(wK.rootName) ? 1 : 0;
          const {
            rootName: tK
          } = wK;
          XK[KK] = null !== wK.open || Li.includes(tK) || tK.includes("Bookshelf") || tK.includes("Mailbox") ? 1 : 0, VK[KK] = null !== (UK = Ii(KK)) && void 0 !== UK ? UK : tK
        }
        return {
          kinds: iK,
          shapes: pK,
          empty: aK,
          inUse: AK,
          ownAltActionMessage: XK,
          placingItems: VK
        }
      }(), di
    }

    function ei() {
      return Object.keys(oK.k).filter((KK => oK.k[KK].name === KK))
    }

    function oi(KK) {
      var wK;
      const iK = oK.k[KK],
        {
          rootName: pK,
          rot: aK
        } = iK.meta,
        AK = (0, Ui.v)(iK.id);
      if (0 !== (0, Ui.c)(iK.id)) {
        if (void 0 !== AK && AK !== iK.id) return oi(oK.k[AK].name)
      } else if (void 0 !== AK || 0 !== (0, Ui.k)(iK.id)) return pK;
      const [, ...XK] = (null !== (wK = iK.rootMetaDesc) && void 0 !== wK ? wK : KK).split("|"), VK = XK.filter((KK => !("meta" === KK || Oi.test(KK) || (0, fw.w)(iK) && /^[nesw]+$/.test(KK) || Ow.g.includes(pK) && /^[lrud]+$/.test(KK) || Ci.p.includes(pK) && /^(left|right)$/.test(KK))));
      return [pK, ...VK].map((KK => "fenceGate" === iK.model && KK === `rot${aK}` ? "rot" + ((aK - 1) % 2 + 1) : KK)).join("|")
    }

    function Fi(KK, wK) {
      const {
        kinds: iK,
        shapes: pK
      } = fi();
      return iK[KK] === iK[wK] || pK[KK] === pK[wK]
    }

    function Zi(KK) {
      return 1 === fi().empty[KK]
    }

    function xi(KK) {
      return fi().placingItems[KK]
    }

    function yi(KK) {
      return Ji.get(oK.k[KK].meta.rootName)
    }
    var zi = iK(66584),
      Si = iK(866);
    class mi {
      constructor(KK) {
        this.api = KK, this.chunks = [], this.versions = [], this.lastCheckMs = -1 / 0
      }
      watch(KK) {
        const wK = Si.k.TU;
        this.chunks = [];
        for (let iK = 0; iK < KK.length; iK += 3) {
          const pK = Math.floor(KK[iK] / wK),
            aK = Math.floor(KK[iK + 1] / wK),
            AK = Math.floor(KK[iK + 2] / wK);
          this.watches(pK, aK, AK) || this.chunks.push(pK, aK, AK)
        }
        this.versions = [], this.lastCheckMs = -1 / 0, this.changed()
      }
      changed() {
        const KK = performance.now();
        if (KK - this.lastCheckMs < 100) return !1;
        this.lastCheckMs = KK;
        let wK = !1;
        for (let iK = 0; iK < this.chunks.length; iK += 3) {
          const KK = this.api.getChunkVersion(this.chunks[iK], this.chunks[iK + 1], this.chunks[iK + 2]);
          this.versions[iK / 3] !== KK && (this.versions[iK / 3] = KK, wK = !0)
        }
        return wK
      }
      watches(KK, wK, iK) {
        for (let pK = 0; pK < this.chunks.length; pK += 3)
          if (this.chunks[pK] === KK && this.chunks[pK + 1] === wK && this.chunks[pK + 2] === iK) return !0;
        return !1
      }
    }
    var Ti = iK(66577);

    function Gi(KK, wK, iK, pK, aK) {
      if (!KK.isBlockInLoadedChunk(wK, pK - 6, iK) || !KK.isBlockInLoadedChunk(wK, pK + 6 + aK, iK) || !KK.canModifyBlockAt(wK, pK, iK)) return NaN;
      let AK = pK - 1;
      if (0 !== KK.getBlockId(wK, AK, iK)) {
        for (; AK < pK + 6 && 0 !== KK.getBlockId(wK, AK + 1, iK);) AK++;
        return AK
      }
      for (; AK > pK - 6;)
        if (AK--, 0 !== KK.getBlockId(wK, AK, iK)) return AK;
      return NaN
    }

    function Ei(KK, wK, iK, pK, aK) {
      let AK = 0;
      for (let XK = pK + 1; XK <= pK + aK; XK++) 0 !== KK.getBlockId(wK, XK, iK) && AK++;
      return AK
    }

    function ki(KK) {
      const wK = new Map;
      for (const XK of KK) {
        var iK;
        if (Number.isNaN(XK)) return null;
        wK.set(XK, (null !== (iK = wK.get(XK)) && void 0 !== iK ? iK : 0) + 1)
      }
      let pK = NaN,
        aK = 0;
      for (const [XK, VK] of wK)(VK > aK || VK === aK && XK < pK) && (pK = XK, aK = VK);
      let AK = 0;
      for (const XK of KK) AK += Math.abs(XK - pK);
      return AK
    }

    function li(KK, wK, iK, pK) {
      const {
        eye: aK,
        forward: AK,
        tanHalfFovX: XK,
        tanHalfFovY: VK
      } = KK, [rK, QK] = function(KK) {
        let [wK, iK, pK] = KK;
        const aK = Math.hypot(wK, pK),
          [AK, XK] = [pK / aK, -wK / aK];
        return [
          [AK, 0, XK],
          [iK * XK, pK * AK - wK * XK, -iK * AK]
        ]
      }(AK), [WK, UK] = [wK * XK, iK * VK], vK = AK[0] + WK * rK[0] + UK * QK[0], sK = AK[1] + UK * QK[1], jK = AK[2] + WK * rK[2] + UK * QK[2], tK = (pK - aK[1]) / sK;
      return tK > 0 && tK < 1 / 0 ? [aK[0] + tK * vK, aK[2] + tK * jK] : null
    }
    const ni = "plotsBlueprintPlacementChanged",
      Bi = {
        size: .9,
        alpha: .2,
        crossed: !1
      };
    class Kp {
      constructor(KK, wK) {
        this.api = KK, this.localPlayerId = wK, this.placing = null, this.view = null, this.camera = {
          eye: [0, 0, 0],
          forward: [0, 0, 1],
          tanHalfFovX: 1,
          tanHalfFovY: 1
        }, this.chunkWatch = void 0, this.meshes = void 0, this.start = KK => {
          var wK, iK, pK, AK;
          const XK = null !== (wK = null === (iK = this.placing) || void 0 === iK ? void 0 : iK.rotation) && void 0 !== wK ? wK : 0,
            {
              size: VK
            } = Vw(KK, XK),
            rK = this.api.yI(this.localPlayerId),
            [QK, WK] = null !== (pK = null !== (AK = function(KK, wK, iK, pK) {
              const [aK, AK, XK] = wK, [VK, rK, QK] = [Math.floor(iK[0]), Math.floor(iK[1]), Math.floor(iK[2])], WK = 6 + Math.max(aK, XK) / 2, [UK, vK] = [Math.ceil(WK + aK / 2), Math.ceil(WK + XK / 2)], [sK, jK] = [VK - UK, QK - vK], [tK, RK] = [2 * UK + 1, 2 * vK + 1], cK = new Float64Array(tK * RK), PK = new Uint16Array(tK * RK);
              for (let IK = 0; IK < tK; IK++)
                for (let wK = 0; wK < RK; wK++) {
                  const iK = Gi(KK, sK + IK, jK + wK, rK, AK);
                  cK[IK * RK + wK] = iK, Number.isNaN(iK) || (PK[IK * RK + wK] = Ei(KK, sK + IK, jK + wK, iK, AK))
                }
              const uK = Math.hypot(pK[0], pK[2]),
                YK = [];
              let qK = null,
                gK = 1 / 0;
              for (let IK = 0; IK + aK <= tK; IK++)
                for (let KK = 0; KK + XK <= RK; KK++) {
                  const [wK, AK] = [sK + IK, jK + KK], [rK, UK] = [wK + aK / 2 - iK[0], AK + XK / 2 - iK[2]], vK = Math.hypot(rK, UK);
                  if (vK > WK || VK >= wK - 2 && VK < wK + aK + 2 && QK >= AK - 2 && QK < AK + XK + 2) continue;
                  YK.length = 0;
                  let tK = 0;
                  for (let iK = 0; iK < aK; iK++)
                    for (let wK = 0; wK < XK; wK++) YK.push(cK[(IK + iK) * RK + KK + wK]), tK += PK[(IK + iK) * RK + KK + wK];
                  const LK = ki(YK);
                  if (null === LK) continue;
                  const HK = vK + 3 * (LK + tK) + (1 - (0 === uK ? 1 : (rK * pK[0] + UK * pK[2]) / (vK * uK))) / 2 * 6;
                  HK < gK && (gK = HK, qK = [wK, AK])
                }
              return qK
            }(this.api, VK, rK, this.camera.forward)) && void 0 !== AK ? AK : this.cornerOnTarget(VK)) && void 0 !== pK ? pK : [Math.floor(rK[0]) + 2, Math.floor(rK[2])];
          this.placing = {
            id: KK,
            rotation: XK,
            corner: [QK, this.playerLevel(), WK],
            sent: null,
            refusals: 0,
            hover: null,
            drag: null,
            moved: !1,
            stillSinceMs: performance.now()
          }, this.update(), this.api.sendMessageToServer(aK, {
            plotsBlueprintAction: "plotsPreview"
          })
        }, this.rotate = () => {
          const {
            id: KK,
            rotation: wK,
            corner: iK
          } = this.placing, aK = pK[(pK.indexOf(wK) + 1) % pK.length], [AK, , XK] = Vw(KK, wK).size, [VK, , rK] = Vw(KK, aK).size;
          this.moveTo(iK[0] + Math.floor(AK / 2) - Math.floor(VK / 2), iK[2] + Math.floor(XK / 2) - Math.floor(rK / 2), aK)
        }, this.hoverAt = (KK, wK) => {
          this.placing.hover = [KK, wK], this.moveCentreTo(this.camera, KK, wK)
        }, this.endHover = () => {
          this.placing.hover = null
        }, this.beginDrag = (KK, wK) => {
          const iK = this.placing,
            {
              eye: pK,
              forward: aK,
              tanHalfFovX: AK,
              tanHalfFovY: XK
            } = this.camera,
            VK = {
              eye: [pK[0], pK[1], pK[2]],
              forward: [aK[0], aK[1], aK[2]],
              tanHalfFovX: AK,
              tanHalfFovY: XK
            },
            rK = iK.corner[1],
            QK = li(VK, KK, wK, rK);
          iK.hover = null, iK.drag = QK && {
            view: VK,
            ground: QK,
            corner: [iK.corner[0], iK.corner[2]],
            level: rK
          }
        }, this.dragTo = (KK, wK) => {
          const iK = this.placing.drag,
            pK = iK && li(iK.view, KK, wK, iK.level);
          null !== iK && null !== pK && this.moveTo(iK.corner[0] + Math.round(pK[0] - iK.ground[0]), iK.corner[1] + Math.round(pK[1] - iK.ground[1]))
        }, this.endDrag = () => {
          this.placing.drag = null
        }, this.tap = () => {
          const KK = this.view;
          KK.waiting || (KK.blocked ? this.OU({
            ...KK,
            refusals: ++this.placing.refusals
          }) : this.build())
        }, this.build = () => {
          const KK = this.placing,
            {
              id: wK,
              rotation: iK,
              corner: pK
            } = KK;
          this.api.sendMessageToServer(aK, {
            plotsBlueprintAction: "plotsPlace",
            plotsBlueprintId: wK,
            plotsCornerX: pK[0],
            plotsCornerY: pK[1],
            plotsCornerZ: pK[2],
            plotsRotation: iK
          }), KK.sent = {
            atMs: performance.now(),
            corner: [...pK],
            rotation: iK,
            timedOut: !1
          }, this.update()
        }, this.stop = () => {
          null !== this.placing && (this.close(), this.api.sendMessageToServer(aK, {
            plotsBlueprintAction: "plotsPreviewOff"
          }))
        }, this.chunkWatch = new mi(KK), this.meshes = new Ti.k(KK)
      }
      getView() {
        return this.view
      }
      wv() {
        const KK = this.placing;
        null !== KK && (null !== KK.sent && !KK.sent.timedOut && performance.now() - KK.sent.atMs > Mw.c ? (KK.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(KK) || this.chunkWatch.changed() || this.view.settled !== wp(KK, this.view.blocked)) && this.update())
      }
      afterRender(KK) {
        ! function(KK, wK) {
          for (let iK = 0; iK < 3; iK++) wK.eye[iK] = KK.cameraPosition[iK], wK.forward[iK] = KK.cameraDirection[iK];
          wK.tanHalfFovX = KK.tanHalfFovX, wK.tanHalfFovY = KK.tanHalfFovY
        }(KK, this.camera);
        const wK = this.placing;
        null !== wK && null !== wK.hover && this.moveCentreTo(this.camera, wK.hover[0], wK.hover[1])
      }
      BU(KK) {
        const wK = this.placing;
        if (null === wK || null === wK.sent || "active" !== KK[0]) return;
        const {
          sent: iK
        } = wK, [, pK, aK, AK, XK, VK, rK] = KK;
        aK && pK === wK.id && rK === iK.rotation && AK === iK.corner[0] && XK === iK.corner[1] && VK === iK.corner[2] && this.close()
      }
      endFromServer() {
        null !== this.placing && this.close()
      }
      dispose() {
        this.meshes.dispose()
      }
      cornerOnTarget(KK) {
        let [wK, , iK] = KK;
        const pK = this.api.getTargetedBlock();
        if (null === pK) return null;
        const [aK, , AK] = pK.position;
        return [aK - Math.floor(wK / 2), AK - Math.floor(iK / 2)]
      }
      playerLevel() {
        var KK;
        const [wK, iK, pK] = this.api.yI(this.localPlayerId);
        if (null !== (KK = this.api.getLocalPlayerMovement()) && void 0 !== KK && KK.onGround) return Math.ceil(iK - .01);
        const [aK, AK, XK] = [Math.floor(wK), Math.floor(iK), Math.floor(pK)];
        for (let VK = AK; VK >= AK - 2; VK--)
          if (this.api.isSolidToPlayerBlockId(this.api.getBlockId(aK, VK, XK))) return VK + 1;
        return AK
      }
      followPlayerLevel(KK) {
        if (ip(KK)) return !1;
        const wK = this.playerLevel();
        return wK !== KK.corner[1] && (KK.corner[1] = wK, !0)
      }
      moveCentreTo(KK, wK, iK) {
        const pK = this.placing,
          aK = li(KK, wK, iK, pK.corner[1]);
        if (null !== aK) {
          const [KK, , wK] = Vw(pK.id, pK.rotation).size;
          this.moveTo(Math.round(aK[0] - KK / 2), Math.round(aK[1] - wK / 2))
        }
      }
      moveTo(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const pK = this.placing;
        if (ip(pK)) return;
        const [aK, AK, XK] = pK.corner;
        if (this.centreOnPlot(aK, XK) && !this.centreOnPlot(KK, wK, iK))
          if (this.centreOnPlot(KK, XK, iK)) wK = XK;
          else {
            if (!this.centreOnPlot(aK, wK, iK)) return;
            KK = aK
          } KK === aK && wK === XK && iK === pK.rotation || (pK.rotation = iK, pK.corner = [KK, AK, wK], pK.moved = !0, pK.stillSinceMs = performance.now(), this.update())
      }
      centreOnPlot(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const {
          id: pK,
          corner: aK
        } = this.placing, [AK, , XK] = Vw(pK, iK).size;
        return this.api.canModifyBlockAt(KK + Math.floor(AK / 2), aK[1], wK + Math.floor(XK / 2))
      }
      close() {
        this.placing = null, this.meshes.dispose(), this.OU(null)
      }
      update() {
        const {
          id: KK,
          rotation: wK,
          corner: iK,
          refusals: pK
        } = this.placing, aK = new Ti.i, AK = [];
        let XK = !1,
          VK = 0;
        for (const {
            offset: UK,
            block: vK
          }
          of Vw(KK, wK).cells) {
          const [KK, wK, pK] = [iK[0] + UK[0], iK[1] + UK[1], iK[2] + UK[2]];
          AK.push(KK, wK, pK);
          const rK = !this.api.canModifyBlockAt(KK, wK, pK),
            QK = this.api.getBlockId(KK, wK, pK),
            WK = !Zi(QK) && !Fi(this.api.blockNameToBlockId(vK), QK);
          XK ||= rK, VK += WK ? 1 : 0, rK || WK ? aK.add(KK, wK, pK, Ti.c, Ti.b) : aK.add(KK, wK, pK, yi(vK), Bi, (0, zi.e)(vK))
        }
        this.chunkWatch.watch(AK), this.meshes.show(aK.toArray());
        const rK = this.view,
          QK = ip(this.placing),
          WK = wp(this.placing, XK);
        (null === rK || void 0 === rK ? void 0 : rK.id) === KK && rK.blocked === XK && rK.toClear === VK && rK.waiting === QK && rK.refusals === pK && rK.settled === WK || this.OU({
          id: KK,
          blocked: XK,
          toClear: VK,
          waiting: QK,
          refusals: pK,
          settled: WK
        })
      }
      OU(KK) {
        this.view = KK, IK.m.OU(ni, KK, !0)
      }
    }

    function wp(KK, wK) {
      let {
        moved: iK,
        stillSinceMs: pK
      } = KK;
      return !wK && performance.now() - pK >= (iK ? 1500 : 6e3)
    }

    function ip(KK) {
      let {
        sent: wK
      } = KK;
      return null !== wK && !wK.timedOut
    }
    var pp = iK(7692);
    class ap {
      constructor(KK) {
        this.placement = KK, this.press = null
      }
      down(KK) {
        if (null !== this.press) return !1;
        const {
          id: wK,
          mouse: iK,
          x: pK,
          y: aK,
          atMs: AK
        } = KK;
        return this.press = {
          id: wK,
          mouse: iK,
          x: pK,
          y: aK,
          atMs: AK,
          moved: !1
        }, iK || this.placement.beginDrag(KK.ndcX, KK.ndcY), !0
      }
      move(KK) {
        const wK = this.press;
        null !== wK && wK.id === KK.id && (wK.moved ||= Math.hypot(KK.x - wK.x, KK.y - wK.y) > 8), KK.mouse ? this.placement.hoverAt(KK.ndcX, KK.ndcY) : (null === wK || void 0 === wK ? void 0 : wK.id) === KK.id && this.placement.dragTo(KK.ndcX, KK.ndcY)
      }
      up(KK) {
        const wK = this.press;
        (null === wK || void 0 === wK ? void 0 : wK.id) === KK.id && (this.move(KK), this.end(), !wK.moved && (wK.mouse || KK.atMs - wK.atMs <= 250) && this.placement.tap())
      }
      cancel(KK) {
        var wK;
        (null === (wK = this.press) || void 0 === wK ? void 0 : wK.id) === KK && this.end()
      }
      leave(KK) {
        let {
          id: wK,
          mouse: iK
        } = KK;
        iK && this.placement.endHover(), this.cancel(wK)
      }
      end() {
        this.press.mouse || this.placement.endDrag(), this.press = null
      }
    }
    const Ap = "PlotsPlacementLayer";

    function Xp(KK) {
      let {
        placement: wK
      } = KK;
      return null === (0, rK.i)(ni, wK.getView()) ? null : (0, dK.jsx)(Vp, {
        placement: wK
      })
    }

    function Vp(KK) {
      let {
        placement: wK
      } = KK;
      (0, pp.b)(!0, !0, Ap);
      const iK = (0, AK.useMemo)((() => new ap(wK)), [wK]);
      return (0, dK.jsx)("div", {
        className: "PlotsPlacementLayer",
        onPointerDown: KK => {
          "mouse" === KK.pointerType && 0 !== KK.button || !iK.down(rp(KK)) || KK.currentTarget.setPointerCapture(KK.pointerId)
        },
        onPointerMove: KK => {
          iK.move(rp(KK))
        },
        onPointerUp: KK => {
          iK.up(rp(KK))
        },
        onPointerCancel: KK => {
          iK.cancel(KK.pointerId)
        },
        onLostPointerCapture: KK => {
          iK.cancel(KK.pointerId)
        },
        onPointerLeave: KK => {
          iK.leave(rp(KK))
        },
        "aria-hidden": !0
      })
    }

    function rp(KK) {
      const {
        left: wK,
        top: iK,
        width: pK,
        height: aK
      } = KK.currentTarget.getBoundingClientRect();
      return {
        id: KK.pointerId,
        mouse: "mouse" === KK.pointerType,
        x: KK.clientX,
        y: KK.clientY,
        ndcX: (KK.clientX - wK) / pK * 2 - 1,
        ndcY: 1 - (KK.clientY - iK) / aK * 2,
        atMs: KK.timeStamp
      }
    }

    function Qp() {
      return (0, Dw.q)().some((KK => KK !== Dw.e && KK !== Ap))
    }
    const Wp = 2500;

    function Up(KK) {
      let {
        hud: wK,
        guide: iK,
        tracker: pK,
        placement: aK,
        children: XK
      } = KK;
      const {
        t: UK
      } = (0, WK.C)(), {
        isTouchScreen: vK
      } = (0, VK.t)(["isTouchScreen"]), sK = (0, rK.i)(sw, wK.getGuide()), jK = (0, rK.i)(vw, wK.getPlot()), tK = (0, rK.i)(rw, pK.get()), RK = function(KK) {
        const {
          loadingOverlayVisible: wK
        } = (0, VK.t)(["loadingOverlayVisible"]), iK = (0, bw.o)(), pK = (0, Jw.c)(), [aK, XK] = (0, AK.useState)(Qp);
        (0, AK.useEffect)((() => {
          const KK = () => {
            XK(Qp())
          };
          KK();
          const wK = (0, Dw.o)(KK),
            iK = (0, Dw.n)(KK);
          return () => {
            wK(), iK()
          }
        }), []);
        const QK = (0, rK.i)(ni, KK.getView()),
          WK = "clientGame" === (0, Cw.z)(iK);
        return {
          hudHidden: pK || wK,
          journalOpen: WK,
          covered: aK || iK.length > 0 && !WK,
          placing: null === QK ? null : QK.settled ? "placeBuild" : "placeSpot"
        }
      }(aK), cK = function(KK, wK, iK) {
        return "none" === KK[0] || iK.hudHidden || iK.journalOpen || iK.covered ? null : null !== iK.placing ? iK.placing : null !== wK ? "build" : "choose" === KK[1] ? "openJournal" : null
      }(sK, null === tK ? null : tK.id, RK), PK = function() {
        const [KK, wK] = (0, AK.useState)(null), [iK, pK] = (0, AK.useState)(!1);
        return (0, rK.f)(jw, (() => {
          wK(performance.now())
        })), (0, AK.useEffect)((() => {
          if (null === KK) return;
          const wK = window.setTimeout((() => {
              pK(!0)
            }), Wp),
            iK = window.setTimeout((() => {
              pK(!1)
            }), 7500);
          return () => {
            window.clearTimeout(wK), window.clearTimeout(iK)
          }
        }), [KK]), iK
      }() && !RK.hudHidden && !RK.covered && !RK.journalOpen && null === RK.placing, [uK, YK] = (0, AK.useState)(!1);
      (0, AK.useEffect)((() => {
        RK.journalOpen && YK(!0)
      }), [RK.journalOpen]);
      const [qK, IK] = (0, AK.useState)(null), [LK, HK] = (0, AK.useState)(null), [hK, NK] = (0, AK.useState)(null), bK = (0, AK.useMemo)((() => ({
        hint: cK,
        journalRef: IK,
        placementCardRef: HK,
        buildRef: NK
      })), [cK]), CK = "plot" === jK[0] && "own" === jK[5], DK = vK && !uK && CK ? {
        onSkip: iK.skip
      } : null;
      return (0, dK.jsxs)(gK.Provider, {
        value: bK,
        children: [XK, "openJournal" === cK && null !== qK && (0, dK.jsx)(gw, {
          target: qK,
          placement: "left",
          spotlight: DK,
          children: vK ? UK("plotsGame:guideOpenJournal") : UK("plotsGame:guideOpenJournalKeys", {
            key: (0, QK.n)(fK)
          })
        }), "placeSpot" === cK && null !== LK && (0, dK.jsxs)(dK.Fragment, {
          children: [vK && (0, dK.jsx)(Nw, {}), (0, dK.jsx)(gw, {
            target: LK,
            placement: "top",
            children: UK(vK ? "plotsGame:guidePlaceSpotTouch" : "plotsGame:guidePlaceSpotMouse")
          })]
        }), "placeBuild" === cK && null !== hK && null !== LK && (0, dK.jsx)(gw, {
          target: vK ? hK : LK,
          placement: "top",
          children: UK(vK ? "plotsGame:guidePlaceBuildTouch" : "plotsGame:guidePlaceBuildMouse")
        }), "build" === cK && null !== tK && (0, dK.jsx)(Hw, {
          progress: tK,
          guide: iK
        }), PK && null !== qK && (0, dK.jsx)(gw, {
          target: qK,
          placement: "left",
          children: UK("plotsGame:guideMoreBuilds")
        })]
      })
    }
    var vp = iK(66215),
      sp = iK(66218);
    class jp {
      constructor(KK, wK, iK) {
        this.api = KK, this.localPlayerId = wK, this.nextCell = iK, this.hand = null, this.skip = () => {
          this.api.sendMessageToServer("plotsGuideSkip", null)
        }, this.bindHand = KK => {
          this.hand = KK
        }
      }
      afterRender(KK) {
        const wK = this.hand;
        if (null === wK) return;
        const iK = this.nextCell.get();
        if (null === iK) return void(0, vp.f)(wK, !0);
        const pK = (0, sp.b)(wK, KK, this.api.getPositionView(this.localPlayerId), iK, 1, 40);
        null !== pK && (0, vp.c)(wK, Math.round(100 * pK.x) / 100, Math.round(100 * pK.y) / 100)
      }
    }
    var tp = iK(1974),
      Rp = iK(7700),
      cp = iK(1135);
    const Pp = {
        farm_hut: iK.p + "static/media/farm_hut.6896d8a2c96c4aa7f2fd.webp",
        farm_house: iK.p + "static/media/farm_house.cec7df65d0fe7e2bda7f.webp",
        farm_barn: iK.p + "static/media/farm_barn.be0d2b53d8dee46c2a20.webp",
        rusticHome_tent: iK.p + "static/media/rusticHome_tent.e0c857b94eb15660ffce.webp",
        rusticHome_cabin: iK.p + "static/media/rusticHome_cabin.d6d2030fc12c0f2f3bdd.webp",
        rusticHome_house: iK.p + "static/media/rusticHome_house.4e3af79cf97326dfd0f6.webp",
        market_stand: iK.p + "static/media/market_stand.945ed55a5fced389f3f2.webp",
        market_stall: iK.p + "static/media/market_stall.9a562807f9dff591618a.webp",
        market_shop: iK.p + "static/media/market_shop.190d8a0a0ea37a0db19e.webp",
        castle_wall: iK.p + "static/media/castle_wall.a836dd2c0361ad566caa.webp",
        castle_gate: iK.p + "static/media/castle_gate.84f01ebbd69b2fa991ce.webp",
        castle_tower: iK.p + "static/media/castle_tower.f93382e3a0eeb3089817.webp"
      },
      Yp = ["plotsGame:guideEffortQuick", "plotsGame:guideEffortMedium", "plotsGame:guideEffortBigger"],
      qp = ["market_stand", "rusticHome_tent", "farm_hut"].map((KK => ({
        id: KK,
        blocks: Vw(KK, 0).cells.length
      }))).sort(((KK, wK) => KK.blocks - wK.blocks)).map(((KK, wK) => ({
        ...KK,
        effortKey: Yp[wK]
      })));

    function gp(KK) {
      let {
        onBuild: wK
      } = KK;
      const {
        t: iK
      } = (0, WK.C)();
      return (0, dK.jsx)("div", {
        className: "PlotsJournalBookPages PlotsGuideChooserCover",
        children: (0, dK.jsxs)("div", {
          className: "PlotsGuideChooser",
          children: [(0, dK.jsx)("h3", {
            className: "PlotsGuideChooserTitle",
            children: iK("plotsGame:guidePickTitle")
          }), (0, dK.jsxs)("p", {
            className: "PlotsGuideChooserNote",
            children: [(0, dK.jsx)("img", {
              src: Pw,
              alt: "",
              draggable: !1
            }), iK("plotsGame:guidePickNote")]
          }), (0, dK.jsx)("div", {
            className: "PlotsGuideChooserStarters",
            children: qp.map((KK => {
              let {
                id: pK,
                blocks: aK,
                effortKey: AK
              } = KK;
              return (0, dK.jsxs)("article", {
                className: "PlotsGuideStarter",
                children: [(0, dK.jsx)("button", {
                  type: "button",
                  className: "PlotsGuideStarterSketch",
                  tabIndex: -1,
                  "aria-hidden": !0,
                  "data-pad-ignore": !0,
                  onClick: () => {
                    wK(pK)
                  },
                  children: (0, dK.jsx)("img", {
                    src: Pp[pK],
                    alt: "",
                    draggable: !1
                  })
                }), (0, dK.jsxs)("div", {
                  className: "PlotsGuideStarterInfo",
                  children: [(0, dK.jsxs)("span", {
                    className: "PlotsGuideStarterText",
                    children: [(0, dK.jsx)("span", {
                      className: "PlotsGuideStarterName",
                      children: iK(NK(pK).displayName.translationKey)
                    }), (0, dK.jsx)("span", {
                      className: "PlotsGuideStarterEffort",
                      children: iK(AK)
                    }), (0, dK.jsx)("span", {
                      className: "PlotsGuideStarterBlocks",
                      children: iK("plotsGame:journalBlocks", {
                        blocks: String(aK)
                      })
                    })]
                  }), (0, dK.jsx)(tp.k, {
                    onClick: () => {
                      wK(pK)
                    },
                    children: iK("plotsGame:placementBuild")
                  })]
                })]
              }, pK)
            }))
          })]
        })
      })
    }

    function Ip(KK) {
      let {
        direction: wK,
        disabled: iK,
        onTurn: pK
      } = KK;
      const {
        t: aK
      } = (0, WK.C)();
      return (0, dK.jsx)("div", {
        className: vK()("PlotsJournalArrow", wK),
        children: (0, dK.jsx)(tp.f, {
          disabled: iK,
          ariaLabel: aK("Forward" === wK ? "plotsGame:journalNextPage" : "plotsGame:journalPreviousPage"),
          onClick: () => {
            pK(wK)
          },
          children: (0, dK.jsx)(RK.b, {
            name: "angle-up"
          })
        })
      })
    }
    var Lp = iK(6367);
    const Hp = {
      small: "plotsGame:journalTierSmall",
      medium: "plotsGame:journalTierMedium",
      large: "plotsGame:journalTierLarge"
    };

    function hp(KK) {
      let {
        page: wK,
        building: iK,
        onBuild: pK,
        onPutAway: aK
      } = KK;
      const {
        t: AK
      } = (0, WK.C)(), {
        displayName: XK,
        tier: VK
      } = NK(wK.id), rK = Vw(wK.id, 0).cells.length, QK = "locked" === wK.state, UK = iK ? tp.f : tp.k;
      return (0, dK.jsxs)("article", {
        className: vK()("PlotsJournalPage", {
          Locked: QK
        }),
        children: [(0, dK.jsx)("h3", {
          className: "PlotsJournalPageName",
          children: AK(XK.translationKey)
        }), (0, dK.jsxs)("div", {
          className: "PlotsJournalPageMeta",
          children: [AK(Hp[VK]), " \xb7 ", AK("plotsGame:journalBlocks", {
            blocks: String(rK)
          })]
        }), (0, dK.jsxs)("div", {
          className: "PlotsJournalSketch",
          children: [hK.map((KK => (0, dK.jsx)("img", {
            className: vK()({
              Shown: KK === wK.id
            }),
            src: Pp[KK],
            alt: "",
            draggable: !1
          }, KK))), "completed" === wK.state && (0, dK.jsx)("span", {
            className: "PlotsJournalStamp",
            children: AK("plotsGame:journalBuilt")
          }), QK && (0, dK.jsx)("span", {
            className: "PlotsJournalLock",
            children: (0, dK.jsx)(RK.b, {
              name: "lock"
            })
          })]
        }), null !== wK.note && (0, dK.jsx)("p", {
          className: "PlotsJournalNote",
          children: AK(wK.note)
        }), (0, dK.jsxs)("div", {
          className: "PlotsJournalPageAction",
          children: ["locked" === wK.state && (0, dK.jsx)("p", {
            className: "PlotsJournalHint",
            children: AK("plotsGame:journalLocked", {
              name: AK(NK(wK.unlockedBy).displayName.translationKey)
            })
          }), wK.active && (0, dK.jsxs)(dK.Fragment, {
            children: [(0, dK.jsx)("p", {
              className: "PlotsJournalHint Building",
              children: AK("plotsGame:journalBuilding")
            }), (0, dK.jsx)(tp.h, {
              onClick: aK,
              children: AK("plotsGame:journalPutAway")
            })]
          }), !QK && !wK.active && (0, dK.jsx)(UK, {
            onClick: () => {
              pK(wK.id)
            },
            children: AK("plotsGame:placementBuild")
          })]
        })]
      })
    }

    function Np(KK) {
      let {
        className: wK,
        page: iK,
        hidden: pK,
        building: aK,
        journal: XK
      } = KK;
      const VK = (0, AK.useRef)(null);
      return (0, Lp.c)(VK, pK), (0, dK.jsxs)("div", {
        ref: VK,
        className: vK()("PlotsJournalSide", wK),
        children: [void 0 !== iK && (0, dK.jsx)(hp, {
          page: iK,
          building: aK,
          onBuild: XK.build,
          onPutAway: XK.putAway
        }), void 0 === iK && (0, dK.jsx)("div", {
          className: "PlotsJournalPage"
        })]
      })
    }
    var bp = iK(2708);

    function Cp(KK) {
      return Math.cos((0, bp.g)(KK))
    }

    function Dp(KK) {
      return (0, bp.p)(Math.acos(Ci.b.clamp(KK, -1, 1)))
    }

    function Jp(KK, wK, iK, pK, aK) {
      const AK = Math.abs(wK - KK),
        XK = (0, bp.p)(aK / (iK * Math.abs(Math.sin((0, bp.g)(KK))))),
        VK = 450 * Math.min(1, AK / pK),
        rK = XK > 0 ? 3 * AK / XK : 1 / 0;
      return Math.round(Math.max(120, Math.min(VK, rK)))
    }
    class Mp {
      constructor() {
        this.samples = []
      }
      add(KK, wK) {
        for (this.samples.push({
            x: KK,
            at: wK
          }); wK - this.samples[0].at > 100;) this.samples.shift()
      }
      get() {
        const KK = this.samples[0],
          wK = this.samples[this.samples.length - 1];
        return wK.at > KK.at ? (wK.x - KK.x) / (wK.at - KK.at) : 0
      }
    }
    var Op = iK(3815);

    function dp(KK) {
      return Dp(new DOMMatrixReadOnly(getComputedStyle(KK).transform).m11)
    }

    function fp(KK, wK) {
      KK.style.transform = `rotateY(${-wK}deg)`, KK.classList.add("Turning")
    }

    function ep(KK, wK, iK) {
      const [pK, aK] = (0, AK.useState)(iK), XK = (0, AK.useRef)(null), VK = (0, AK.useRef)(null), rK = (0, AK.useRef)({
        Forward: null,
        Back: null
      }), QK = wK ? 2 : 1, WK = wK ? 180 : 90, UK = pK - pK % QK, vK = UK > 0, sK = UK + QK < KK, jK = (0, AK.useCallback)((() => {
        const KK = VK.current;
        return null === KK ? UK : (VK.current = null, KK.animation.cancel(), (wK = rK.current[KK.direction]).style.transform = "", wK.classList.remove("Turning"), null === KK.next ? UK : (aK(KK.next), KK.next));
        var wK
      }), [UK]), tK = (0, AK.useCallback)(((KK, wK, iK, pK) => {
        const aK = rK.current[KK],
          AK = dp(aK),
          XK = wK === ("Forward" === KK) ? WK : 0;
        fp(aK, XK);
        const UK = aK.animate([{
          transform: `rotateY(${-AK}deg)`
        }, {
          transform: `rotateY(${-XK}deg)`
        }], {
          duration: (0, Op.b)() ? 0 : Jp(AK, XK, aK.offsetWidth, WK, XK > AK ? -iK : iK),
          easing: "cubic-bezier(0.25, 0.75, 0.5, 1)"
        });
        VK.current = {
          direction: KK,
          animation: UK,
          next: wK ? pK + ("Forward" === KK ? QK : -QK) : null
        }, UK.onfinish = () => {
          var KK;
          (null === (KK = VK.current) || void 0 === KK ? void 0 : KK.animation) === UK && jK()
        }
      }), [QK, WK, jK]), RK = (0, AK.useCallback)((wK => {
        if (null !== XK.current) return;
        const iK = jK();
        ("Forward" === wK ? iK + QK < KK : iK > 0) && tK(wK, !0, 0, iK)
      }), [jK, tK, QK, KK]);
      (0, AK.useEffect)((() => () => {
        var KK;
        null === (KK = VK.current) || void 0 === KK || KK.animation.cancel()
      }), []), (0, AK.useEffect)((() => {
        const KK = KK => {
          var wK;
          KK.pointerId !== (null === (wK = XK.current) || void 0 === wK ? void 0 : wK.pointerId) || XK.current.following || (XK.current = null)
        };
        return window.addEventListener("pointerup", KK), () => {
          window.removeEventListener("pointerup", KK)
        }
      }), []);
      const cK = (KK, wK, iK) => {
          const pK = function(KK, wK, iK, pK) {
            return (KK < 0 ? iK : pK) ? Ci.b.clampAbs(KK, wK) : Math.sign(KK) * wK * (1 - 1 / (.55 * Math.abs(KK) / wK + 1))
          }(KK.base + iK, QK * KK.width, sK, vK);
          return "Forward" === wK ? Math.min(pK, 0) : Math.max(pK, 0)
        },
        PK = (KK, wK) => {
          const iK = XK.current;
          if (XK.current = null, null === iK.direction) return;
          iK.speed.add(KK, wK);
          const pK = iK.speed.get(),
            aK = cK(iK, iK.direction, KK - iK.x);
          tK(iK.direction, null !== function(KK, wK, iK, pK, aK) {
            if (Math.abs(wK) >= .3 ? Math.sign(wK) !== Math.sign(KK) : Math.abs(KK) < .5 * iK) return null;
            const AK = KK < 0 ? "Forward" : "Back";
            return ("Forward" === AK ? pK : aK) ? AK : null
          }(aK, pK, QK * iK.width, sK, vK), pK, UK)
        },
        uK = {
          onPointerDown: KK => {
            var wK;
            if (!KK.isPrimary || 0 !== KK.button || null !== VK.current && null !== KK.target.closest("button")) return;
            const iK = new Mp;
            iK.add(KK.clientX, KK.timeStamp);
            const pK = rK.current.Forward.offsetWidth,
              aK = VK.current;
            VK.current = null;
            let AK = 0;
            if (null !== aK) {
              const wK = rK.current[aK.direction],
                iK = dp(wK);
              aK.animation.cancel(), fp(wK, iK), AK = function(KK, wK, iK, pK) {
                return (KK < 0 ? iK : pK) ? KK : Math.sign(KK) * wK * (1 / (1 - Math.min(Math.abs(KK) / wK, .99)) - 1) / .55
              }(function(KK, wK, iK, pK) {
                return iK * (Cp(wK) - Cp("Forward" === KK ? 0 : pK))
              }(aK.direction, iK, pK, WK), QK * pK, sK, vK), KK.currentTarget.setPointerCapture(KK.pointerId)
            }
            XK.current = {
              pointerId: KK.pointerId,
              x: KK.clientX,
              y: KK.clientY,
              base: AK,
              width: pK,
              following: null !== aK,
              direction: null !== (wK = null === aK || void 0 === aK ? void 0 : aK.direction) && void 0 !== wK ? wK : null,
              speed: iK
            }
          },
          onPointerMove: KK => {
            const wK = XK.current;
            if (null === wK || KK.pointerId !== wK.pointerId) return;
            if (0 === KK.buttons) return void PK(KK.clientX, KK.timeStamp);
            const iK = KK.clientX - wK.x;
            !wK.following && function(KK, wK) {
              return Math.abs(KK) > 8 && Math.abs(KK) > Math.abs(wK)
            }(iK, KK.clientY - wK.y) && (wK.following = !0, wK.direction = iK < 0 ? "Forward" : "Back", KK.currentTarget.setPointerCapture(KK.pointerId)), null !== wK.direction && (wK.speed.add(KK.clientX, KK.timeStamp), fp(rK.current[wK.direction], function(KK, wK, iK, pK) {
              const aK = iK * Cp("Forward" === KK ? 0 : pK) + wK;
              return Ci.b.clamp(Dp(aK / iK), 0, pK)
            }(wK.direction, cK(wK, wK.direction, iK), wK.width, WK)))
          },
          onPointerUp: KK => {
            var wK;
            KK.pointerId === (null === (wK = XK.current) || void 0 === wK ? void 0 : wK.pointerId) && PK(KK.clientX, KK.timeStamp)
          },
          onPointerCancel: KK => {
            const wK = XK.current;
            KK.pointerId === (null === wK || void 0 === wK ? void 0 : wK.pointerId) && (XK.current = null, null !== wK.direction && tK(wK.direction, !1, 0, UK))
          }
        };
      return {
        first: UK,
        step: QK,
        canGoBack: vK,
        canGoForward: sK,
        turnPage: RK,
        leaves: rK,
        pagesHandlers: uK
      }
    }

    function op(KK, wK) {
      return KK > wK && KK >= 600
    }

    function Fp(KK) {
      let {
        journal: wK,
        hud: iK,
        guide: pK
      } = KK;
      const {
        t: aK
      } = (0, WK.C)(), VK = (0, rK.i)(MK, wK.getPages()), QK = (0, rK.i)(sw, iK.getGuide()), UK = VK.find((KK => KK.active)), sK = (jK = QK, tK = void 0 === UK ? null : UK.id, "active" === jK[0] && null === tK);
      var jK, tK;
      const RK = (0, cp.l)(op),
        {
          first: cK,
          step: PK,
          canGoBack: qK,
          canGoForward: gK,
          turnPage: IK,
          leaves: LK,
          pagesHandlers: HK
        } = ep(VK.length, RK, (() => function(KK) {
          const wK = KK.findIndex((KK => KK.active));
          return -1 !== wK ? wK : Math.max(0, KK.findIndex((KK => "open" === KK.state)))
        }(VK)));
      (0, AK.useEffect)((() => {
        wK.onOpened()
      }), [wK]), (0, uK.e)((KK => !sK && ("ArrowLeft" === KK.code || "ArrowRight" === KK.code) && !(0, YK.isTypingInInput)()), (KK => {
        KK.stopPropagation(), IK("ArrowLeft" === KK.code ? "Back" : "Forward")
      }));
      const hK = void 0 !== UK,
        NK = (KK, iK, pK) => (0, dK.jsx)(Np, {
          className: KK,
          page: iK >= 0 && iK < VK.length ? VK[iK] : void 0,
          hidden: pK,
          building: hK,
          journal: wK
        });
      return (0, dK.jsx)(Rp.b, {
        close: XK.l,
        togglePointerLock: !1,
        className: "PlotsJournalOverlay",
        closeClassnameList: ["PlotsJournal", "PlotsJournalArrow"],
        children: (0, dK.jsxs)("section", {
          className: vK()("PlotsJournal", {
            Spread: RK
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": aK("plotsGame:journalTitle"),
          children: [(0, dK.jsx)(tp.j, {
            className: "PlotsJournalClose",
            onClick: XK.l
          }), "active" === QK[0] && (0, dK.jsx)(qw, {
            className: "PlotsJournalGuideSkip",
            onSkip: pK.skip
          }), sK && (0, dK.jsx)(gp, {
            onBuild: wK.build
          }), !sK && (0, dK.jsx)(Ip, {
            direction: "Back",
            disabled: !qK,
            onTurn: IK
          }), (0, dK.jsx)("div", {
            hidden: sK,
            className: "PlotsJournalBookPages",
            ...HK,
            children: (0, dK.jsxs)("div", {
              className: "PlotsJournalSheet",
              children: [RK && NK("Left", cK - 2, !0), NK("Right", cK + 2 * PK - 1, !0), (0, dK.jsxs)("div", {
                ref: KK => {
                  LK.current.Back = KK
                },
                className: "PlotsJournalLeaf Back",
                children: [NK("Recto", cK - 1, !0), RK && NK("Verso", cK, !1)]
              }), (0, dK.jsxs)("div", {
                ref: KK => {
                  LK.current.Forward = KK
                },
                className: "PlotsJournalLeaf Forward",
                children: [NK("Recto", cK + PK - 1, !1), RK && NK("Verso", cK + PK, !0)]
              })]
            })
          }), !sK && (0, dK.jsx)(Ip, {
            direction: "Forward",
            disabled: !gK,
            onTurn: IK
          })]
        })
      })
    }

    function Zp(KK, wK, iK, pK, aK) {
      const AK = Math.hypot(...wK.dir);
      if (!Number.isFinite(AK) || 0 === AK) return -1;
      const {
        from: XK,
        reach: VK,
        solid: rK
      } = wK, QK = [wK.dir[0] / AK, wK.dir[1] / AK, wK.dir[2] / AK], WK = null === rK ? VK : Math.min(VK, function(KK, wK, iK) {
        const pK = xp(KK, wK, iK);
        if (pK !== 1 / 0) return pK;
        return (iK[0] + .5 - KK[0]) * wK[0] + (iK[1] + .5 - KK[1]) * wK[1] + (iK[2] + .5 - KK[2]) * wK[2]
      }(XK, QK, rK) + .75);
      let UK = -1,
        vK = 1 / 0,
        sK = 1 / 0;
      for (let jK = 0; jK < KK.length; jK += 4) {
        const wK = [KK[jK], KK[jK + 1], KK[jK + 2]],
          AK = aK(jK) ? VK : WK;
        let rK = -1,
          tK = xp(XK, QK, wK);
        if (tK > AK) {
          const KK = [wK[0] + .5 - XK[0], wK[1] + .5 - XK[1], wK[2] + .5 - XK[2]];
          if (tK = KK[0] * QK[0] + KK[1] * QK[1] + KK[2] * QK[2], tK <= 0 || tK > AK) continue;
          if (rK = Math.hypot(KK[0] - tK * QK[0], KK[1] - tK * QK[1], KK[2] - tK * QK[2]), rK > .7 || !pK(jK)) continue
        }(rK < vK || rK === vK && tK < sK) && iK(jK) && (UK = jK, vK = rK, sK = tK)
      }
      return UK
    }

    function xp(KK, wK, iK) {
      let pK = 0,
        aK = 1 / 0;
      for (let AK = 0; AK < 3; AK++) {
        const XK = iK[AK] - KK[AK];
        if (0 === wK[AK]) {
          if (XK > 0 || XK + 1 < 0) return 1 / 0;
          continue
        }
        const VK = XK / wK[AK],
          rK = (XK + 1) / wK[AK];
        pK = Math.max(pK, Math.min(VK, rK)), aK = Math.min(aK, Math.max(VK, rK))
      }
      return pK <= aK ? pK : 1 / 0
    }
    var yp = iK(43034),
      zp = iK(66027),
      Sp = iK(66034);
    const mp = [1, 1, 1];
    class Tp {
      constructor(KK) {
        this.api = KK, this.meshes = null, this.shown = null
      }
      show(KK) {
        if (!(0, yp.h)(KK, this.shown))
          if (this.shown = null === KK ? null : [KK[0], KK[1], KK[2]], null !== this.meshes)
            for (const wK of this.meshes) this.api.setGameMesh(wK, null === KK ? {
              visible: !1
            } : {
              anchor: KK,
              visible: !0
            });
          else if (null !== KK) {
          const wK = [zp.h, zp.h, zp.h, 0, 0, 0];
          this.meshes = [this.build([wK], zp.k, KK), this.build((0, zp.d)(), zp.p, KK)]
        }
      }
      dispose() {
        for (const wK of null !== (KK = this.meshes) && void 0 !== KK ? KK : []) {
          var KK;
          this.api.disposeGameMesh(wK)
        }
        this.meshes = null, this.shown = null
      }
      build(KK, wK, iK) {
        return (0, Sp.m)(this.api, KK, {
          rgb: mp,
          alpha: wK,
          onTop: !0
        }, iK)
      }
    }

    function Gp(KK, wK) {
      const iK = Si.k.cj / 2;
      return KK[0] < wK[0] + iK && KK[0] + 1 > wK[0] - iK && KK[1] < wK[1] + Si.k.Pj && KK[1] + 1 > wK[1] && KK[2] < wK[2] + iK && KK[2] + 1 > wK[2] - iK
    }

    function Ep(KK, wK) {
      return KK.getClientOption(wK, "blockReach") + 1
    }
    class kp {
      constructor(KK, wK, iK) {
        this.api = KK, this.localPlayerId = wK, this.foreseen = iK, this.cells = [], this.playerCells = [], this.next = null
      }
      get() {
        return this.next
      }
      setCells(KK) {
        this.cells = KK
      }
      playerMoved() {
        return lp(this.api.getPositionView(this.localPlayerId)).some(((KK, wK) => KK !== this.playerCells[wK]))
      }
      Lj(KK) {
        const wK = this.api.getPositionView(this.localPlayerId);
        return this.playerCells.splice(0, 1 / 0, ...lp(wK)), this.next = this.pickFrom(null === KK ? [wK[0], wK[1] + 1, wK[2]] : (0, yp.d)(KK), (() => !1)), this.next
      }
      pickFrom(KK, wK) {
        const iK = this.api.getPositionView(this.localPlayerId),
          pK = [iK[0], iK[1] + Si.k.Pj * Si.k.playerEyeToHeightRatio, iK[2]],
          aK = Ep(this.api, this.localPlayerId),
          {
            cells: AK
          } = this,
          XK = KK => [AK[KK], AK[KK + 1], AK[KK + 2]],
          VK = function(KK, wK, iK, pK, aK, AK) {
            let XK = -1,
              VK = -1,
              rK = 1 / 0;
            for (let QK = 0; QK < KK.length; QK += wK) {
              const wK = (AK(QK) ? 2 : 0) + (pK(QK) ? 1 : 0);
              if (wK < VK || aK(QK)) continue;
              const WK = (KK[QK] + .5 - iK[0]) ** 2 + (KK[QK + 1] + .5 - iK[1]) ** 2 + (KK[QK + 2] + .5 - iK[2]) ** 2;
              (wK > VK || WK < rK) && (XK = QK, VK = wK, rK = WK)
            }
            return XK
          }(AK, 4, KK, (KK => 1 === AK[KK + 3]), (KK => {
            const pK = XK(KK);
            return Gp(pK, iK) || this.foreseen.has(pK.join()) || wK(pK)
          }), (KK => function(KK, wK, iK) {
            return (wK[0] + .5 - KK[0]) ** 2 + (wK[1] + .5 - KK[1]) ** 2 + (wK[2] + .5 - KK[2]) ** 2 <= iK ** 2
          }(pK, XK(KK), aK)));
        return -1 === VK ? null : XK(VK)
      }
    }

    function lp(KK) {
      let [wK, iK, pK] = KK;
      const aK = Si.k.cj / 2;
      return [Math.floor(wK), Math.floor(iK), Math.floor(pK), Math.floor(wK - aK), Math.floor(wK + aK), Math.floor(iK + Si.k.Pj), Math.floor(pK - aK), Math.floor(pK + aK)]
    }
    class np {
      constructor(KK, wK, iK) {
        this.api = KK, this.localPlayerId = wK, this.pickNext = iK, this.turning = null, this.pending = null, this.lastFillMs = -1 / 0, this.tap = null, this.heading = [0, 1]
      }
      look(KK) {
        const [wK, , iK] = KK.cameraDirection, pK = Math.hypot(wK, iK);
        pK > .001 && (this.heading = [wK / pK, iK / pK])
      }
      tapped(KK, wK, iK) {
        const pK = Ep(this.api, this.localPlayerId),
          {
            origin: aK,
            direction: AK
          } = this.api.getActionRay(),
          XK = [...aK],
          VK = [
            [XK, [XK[0] + AK[0] * pK, XK[1] + AK[1] * pK, XK[2] + AK[2] * pK]]
          ];
        null !== KK && VK.push([XK, (0, yp.d)(KK)]), this.tap = {
          lines: VK,
          next: wK,
          ms: iK
        }
      }
      filled(KK, wK) {
        this.tap = null, this.turnFrom(KK, wK), this.retry(wK)
      }
      arrived(KK, wK) {
        const {
          tap: iK
        } = this;
        if (null === iK || wK - iK.ms > 1500) return null;
        const pK = (0, yp.d)(KK);
        return (0, yp.h)(iK.next, KK) || iK.lines.some((KK => {
          let [wK, iK] = KK;
          return function(KK, wK, iK) {
            const pK = [iK[0] - wK[0], iK[1] - wK[1], iK[2] - wK[2]],
              aK = [KK[0] - wK[0], KK[1] - wK[1], KK[2] - wK[2]],
              AK = pK[0] ** 2 + pK[1] ** 2 + pK[2] ** 2,
              XK = 0 === AK ? 0 : Math.min(1, Math.max(0, (aK[0] * pK[0] + aK[1] * pK[1] + aK[2] * pK[2]) / AK));
            return Math.hypot(aK[0] - pK[0] * XK, aK[1] - pK[1] * XK, aK[2] - pK[2] * XK)
          }(pK, wK, iK) <= .9
        })) ? (this.tap = null, this.turnFrom(KK, wK), iK.ms) : null
      }
      turnFrom(KK, wK) {
        this.pending = {
          from: KK,
          ms: wK,
          turnMs: Math.max(50, Math.min(250, wK - this.lastFillMs))
        }, this.lastFillMs = wK
      }
      retry(KK) {
        const {
          pending: wK
        } = this;
        if (null === wK) return;
        if (KK - wK.ms > 1500) return void(this.pending = null);
        const iK = this.pickNext((0, yp.d)(wK.from), (KK => (0, yp.h)(KK, wK.from)));
        if (null === iK) return;
        this.pending = null;
        const {
          turning: pK
        } = this;
        if (null !== pK && KK < pK.endMs && (0, yp.h)(pK.to, iK)) return;
        const aK = this.api.getActionRay().origin,
          AK = [iK[0] + .5 - aK[0], iK[1] + .5 - aK[1], iK[2] + .5 - aK[2]],
          XK = Math.hypot(AK[0], AK[2]);
        if (XK < .3) {
          const KK = Math.max(XK, .001);
          AK[0] = this.heading[0] * KK, AK[2] = this.heading[1] * KK
        }
        this.api.turnCamera(AK, wK.turnMs), this.turning = {
          to: iK,
          endMs: KK + wK.turnMs
        }
      }
    }
    class Bp {
      constructor(KK, wK, iK, pK) {
        this.api = KK, this.localPlayerId = wK, this.juice = iK, this.tracker = pK, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this.lastFilled = null, this.lastSeenFilled = null, this.aimed = null, this.altMs = null, this.pressFilled = !1, this.foreseen = new Map, this.turn = void 0, this.nextCell = void 0, this.chunkWatch = void 0, this.meshes = void 0, this.outline = void 0, this.chunkWatch = new mi(KK), this.meshes = new Ti.k(KK), this.outline = new Tp(KK), this.nextCell = new kp(KK, wK, this.foreseen), this.turn = new np(KK, wK, ((KK, wK) => this.nextCell.pickFrom(KK, wK)))
      }
      BU(KK) {
        const wK = "active" === KK[0] ? `${KK[1]}|${KK[3]}|${KK[4]}|${KK[5]}|${KK[6]}` : "";
        if ("active" !== KK[0]) "built" === KK[0] && "" !== this.blueprint && this.finishLayer(1 / 0), this.ghostCells = [], this.palette = [], this.occupiedCells = [];
        else {
          const [, , , , , , , iK, pK, aK, AK] = KK;
          wK !== this.blueprint ? (this.layerCells.clear(), this.topLayerY = iK) : iK === this.layerY ? this.burstUnlisted(pK) : iK > this.layerY && this.finishLayer(iK), this.layerY = iK, this.layerCells.has(iK) || this.layerCells.set(iK, pK.filter(Ka)), this.ghostCells = pK, this.palette = aK, this.occupiedCells = AK
        }
        wK !== this.blueprint && (this.tracker.show("active" === KK[0] && KK[2] ? {
          id: KK[1],
          y: KK[4]
        } : null), this.blueprint = wK, this.open.clear(), this.foreseen.clear(), this.lastFilled = null, this.lastSeenFilled = null), this.blockIds = this.palette.map((KK => this.api.blockNameToBlockId(KK))), this.chunkWatch.watch([...this.ghostCells.filter(Ka), ...this.occupiedCells]), this.refresh()
      }
      finishLayer(KK) {
        this.burstUnlisted([]), KK > this.topLayerY && (this.juice.layerDone(this.layerCells.get(this.topLayerY)), this.topLayerY = KK)
      }
      wv() {
        if (this.chunkWatch.changed()) return void this.refresh();
        const KK = performance.now();
        let wK = !1;
        for (const [pK, aK] of this.foreseen) {
          var iK;
          if (KK - aK > 1e3) this.foreseen.delete(pK), wK = !0, (null === (iK = this.lastFilled) || void 0 === iK ? void 0 : iK.join()) === pK && (this.lastFilled = this.lastSeenFilled)
        }(wK || this.nextCell.playerMoved()) && this.showNext()
      }
      dispose() {
        this.meshes.dispose(), this.outline.dispose()
      }
      burstUnlisted(KK) {
        const wK = new Set;
        for (let aK = 0; aK < KK.length; aK += 4) wK.add(`${KK[aK]},${KK[aK+1]},${KK[aK+2]}`);
        const iK = [],
          {
            ghostCells: pK
          } = this;
        for (let aK = 0; aK < pK.length; aK += 4) {
          const KK = `${pK[aK]},${pK[aK+1]},${pK[aK+2]}`;
          !wK.has(KK) && this.open.delete(KK) && iK.push(this.filledCell(aK))
        }
        this.burst(iK)
      }
      refresh() {
        const {
          ghostCells: KK,
          palette: wK,
          occupiedCells: iK
        } = this, pK = new Ti.i, aK = new Set, AK = [], XK = [];
        let VK = 0;
        for (let rK = 0; rK < KK.length; rK += 4) {
          const [iK, QK, WK, UK] = [KK[rK], KK[rK + 1], KK[rK + 2], KK[rK + 3]], vK = this.api.getBlockId(iK, QK, WK), sK = `${iK},${QK},${WK}`, jK = Fi(this.blockIds[UK], vK);
          !jK && Zi(vK) ? pK.add(iK, QK, WK, yi(wK[UK]), Ti.e, (0, zi.e)(wK[UK])) : jK ? this.open.has(sK) && AK.push(this.filledCell(rK)) : pK.add(iK, QK, WK, Ti.c, Ti.b), jK || VK++, !jK && this.api.isBlockInLoadedChunk(iK, QK, WK) && (aK.add(sK), XK.push(iK, QK, WK, Zi(vK) ? 0 : 1))
        }
        this.open = aK, this.nextCell.setCells(XK), this.tracker.update(this.layerY, this.topLayerY, VK);
        for (let rK = 0; rK < iK.length; rK += 3) {
          const [KK, wK, aK] = [iK[rK], iK[rK + 1], iK[rK + 2]];
          Zi(this.api.getBlockId(KK, wK, aK)) || pK.add(KK, wK, aK, Ti.c, Ti.b)
        }
        this.meshes.show(pK.toArray()), this.burst(AK), this.showNext(), this.turn.retry(performance.now())
      }
      burst(KK) {
        const wK = performance.now(),
          iK = [];
        for (const [aK, AK, XK] of KK) {
          const KK = [aK, AK, XK];
          this.lastSeenFilled = KK, this.foreseen.delete(KK.join()) || iK.push(KK)
        }
        const pK = this.isHolding(wK);
        for (const aK of iK) {
          if (this.lastFilled = aK, pK && this.pressFilled) {
            this.turn.filled(aK, wK);
            continue
          }
          const KK = this.turn.arrived(aK, wK);
          if (null !== KK) {
            this.pressFilled = pK;
            for (const [wK, iK] of this.foreseen) iK <= KK && this.foreseen.delete(wK)
          }
        }
        this.juice.filled(KK)
      }
      showNext() {
        var KK;
        this.outline.show(null !== (KK = this.aimed) && void 0 !== KK ? KK : this.nextCell.Lj(this.lastFilled))
      }
      afterRender(KK) {
        var wK;
        this.turn.look(KK);
        const iK = this.api.getTargetedBlock();
        this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === iK ? null : iK.position), this.outline.show(null !== (wK = this.aimed) && void 0 !== wK ? wK : this.nextCell.get())
      }
      isHolding(KK) {
        return null !== this.altMs && KK - this.altMs <= 500
      }
      attemptAltAction(KK) {
        const wK = performance.now();
        if (this.isHolding(wK) || (this.pressFilled = !1), this.altMs = wK, this.pressFilled) return "preventPlacement";
        const iK = this.findAimed(KK);
        if (null !== iK) return this.foreseen.set(iK.join(), wK), this.lastFilled = iK, this.aimed = null, this.showNext(), this.turn.filled(iK, wK), this.pressFilled = !0, "preventPlacement";
        {
          const iK = this.nextCell.get();
          null !== iK && this.turn.tapped(KK, iK, wK)
        }
      }
      holdPressOnEntity() {
        const KK = performance.now();
        this.pressFilled && this.isHolding(KK) && (this.altMs = KK)
      }
      findAimed(KK) {
        return function(KK, wK, iK, pK, aK, AK, XK) {
          const VK = KK.vy(wK),
            rK = null === VK || null === KK.blockNameToBlockId(VK.name, !0) ? null : VK.name,
            QK = KK.getPositionView(wK),
            {
              origin: WK,
              direction: UK
            } = KK.getActionRay(),
            vK = Zp(pK, {
              from: WK,
              dir: UK,
              reach: Ep(KK, wK),
              solid: iK
            }, (wK => {
              const iK = [pK[wK], pK[wK + 1], pK[wK + 2]];
              return !Fi(aK[pK[wK + 3]], KK.getBlockId(...iK)) && !XK.has(iK.join()) && KK.isBlockInLoadedChunk(...iK) && !Gp(iK, QK)
            }), (KK => null === rK || rK === xi(aK[pK[KK + 3]])), (KK => null !== AK && pK[KK] === AK[0] && pK[KK + 1] === AK[1] && pK[KK + 2] === AK[2]));
          return -1 === vK ? null : [pK[vK], pK[vK + 1], pK[vK + 2]]
        }(this.api, this.localPlayerId, KK, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
      }
      endPress() {
        this.altMs = null, this.pressFilled = !1
      }
      filledCell(KK) {
        const {
          ghostCells: wK
        } = this, [iK, pK, aK] = yi(this.palette[wK[KK + 3]]);
        return [wK[KK], wK[KK + 1], wK[KK + 2], iK, pK, aK]
      }
    }

    function Ka(KK, wK) {
      return wK % 4 !== 3
    }
    class wa {
      constructor(KK) {
        this.api = KK, this.sent = !1
      }
      wv() {
        this.sent || VK.e.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendMessageToServer("plotsEntered", null))
      }
    }
    var ia = iK(4738),
      pa = iK(66010);

    function aa(KK, wK, iK) {
      const pK = [255 * KK, 255 * wK, 255 * iK],
        [aK, AK, XK] = pK.map((KK => KK + .4 * (255 - KK)));
      return {
        texture: "square_particle",
        capacity: 48,
        minLifeTime: .3 / pa.e,
        maxLifeTime: .55 / pa.e,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        gravity: [0, -14 * pa.e * pa.e, 0],
        colorGradients: [{
          timeFraction: 0,
          minColor: [...pK, 1],
          maxColor: [aK, AK, XK, 1]
        }, {
          timeFraction: 1,
          minColor: [...pK, 0],
          maxColor: [aK, AK, XK, 0]
        }],
        blendMode: ia.d.Standard
      }
    }
    const Aa = {
      texture: "glint",
      mipmaps: !1,
      capacity: 96,
      minLifeTime: .5 / pa.e,
      maxLifeTime: .9 / pa.e,
      minSize: .15,
      maxSize: .3,
      minEmitPower: 1,
      maxEmitPower: 1,
      emitRate: 0,
      gravity: [0, 2 * pa.e * pa.e, 0],
      colorGradients: [{
        timeFraction: 0,
        minColor: [255, 224, 97, 1],
        maxColor: [255, 166, 38, 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }],
      blendMode: ia.d.OneOne
    };
    class Xa {
      constructor(KK, wK) {
        this.api = KK, this.localPlayerId = wK, this.chips = new Map, this.sparkles = null, this.points = new Float32Array(384)
      }
      filled(KK) {
        if (this.api.particlesEnabled())
          for (const [wK, iK, pK, aK, AK, XK] of KK.slice(0, 3)) {
            const KK = `${aK},${AK},${XK}`;
            let VK = this.chips.get(KK);
            void 0 === VK && (VK = this.api.createParticles(aa(aK, AK, XK), {
              pos: [wK + .5, iK + .5, pK + .5]
            }), this.chips.set(KK, VK));
            for (let wK = 0; wK < 8; wK++) this.setPoint(wK, .9 * (Math.random() - .5), .9 * (Math.random() - .5), .9 * (Math.random() - .5), 1.5 + 1.5 * Math.random());
            VK.emitPoints([wK + .5, iK + .5, pK + .5], this.points, 8)
          }
      }
      layerDone(KK) {
        this.api.playSound(this.localPlayerId, "magicAccent2", .7, 1.1);
        const wK = KK.length / 3;
        if (0 === wK || !this.api.particlesEnabled()) return;
        const iK = Math.min(wK, 48),
          [pK, aK, AK] = [KK[0] + .5, KK[1] + 1, KK[2] + .5];
        let XK = 0;
        for (let VK = 0; VK < iK; VK++) {
          const rK = 3 * Math.floor(VK * wK / iK);
          for (let wK = 0; wK < 2; wK++) this.setPoint(XK++, KK[rK] + Math.random() - pK, KK[rK + 1] + 1 - aK, KK[rK + 2] + Math.random() - AK, .6 + .8 * Math.random())
        }
        this.sparkles ??= this.api.createParticles(Aa, {
          pos: [pK, aK, AK]
        }), this.sparkles.emitPoints([pK, aK, AK], this.points, XK)
      }
      dispose() {
        var KK;
        for (const wK of this.chips.values()) wK.stop();
        this.chips.clear(), null === (KK = this.sparkles) || void 0 === KK || KK.stop(), this.sparkles = null
      }
      setPoint(KK, wK, iK, pK, aK) {
        const AK = 4 * KK;
        this.points[AK] = wK, this.points[AK + 1] = iK, this.points[AK + 2] = pK, this.points[AK + 3] = aK
      }
    }
    const Va = "SpecialAction1",
      ra = "KeyY",
      Qa = "KeyX";

    function Wa(KK) {
      let {
        placement: wK
      } = KK;
      const iK = (0, rK.i)(ni, wK.getView()),
        {
          t: pK
        } = (0, WK.C)(),
        {
          isTouchScreen: aK
        } = (0, VK.t)(["isTouchScreen"]),
        XK = (0, AK.useContext)(gK),
        UK = null !== iK,
        jK = UK && !iK.blocked && !iK.waiting;
      if ((0, uK.e)((KK => UK && !KK.repeat && !(0, YK.isTypingInInput)() && !(0, sK.s)() && !aK), (KK => {
          const iK = function(KK, wK, iK) {
            if (KK === Qa) return wK.stop;
            if (KK === ra) return iK ? wK.build : va;
            return QK.A[Va].includes(KK) ? wK.rotate : null
          }(KK.code, wK, jK);
          null !== iK && (KK.stopPropagation(), iK())
        })), !UK) return null;
      let RK = aK ? "plotsGame:placementHintTouch" : "plotsGame:placementHint";
      return iK.blocked ? RK = "plotsGame:placementOffPlot" : iK.toClear > 0 ? RK = "plotsGame:placementClear" : "placeSpot" !== XK.hint && "placeBuild" !== XK.hint || (RK = null), (0, dK.jsx)(tK.g, {
        placement: "bottom",
        children: (0, dK.jsxs)("div", {
          ref: XK.placementCardRef,
          className: "PlotsPlacementCard",
          children: [(0, dK.jsx)("div", {
            className: "PlotsPlacementCardTitle SmallTextBold",
            children: pK(NK(iK.id).displayName.translationKey)
          }), null !== RK && (0, dK.jsx)("div", {
            className: vK()("PlotsPlacementCardHint SmallTextLight", {
              Nudge: iK.refusals > 0
            }),
            children: pK(RK)
          }, iK.refusals), (0, dK.jsxs)("div", {
            className: "PlotsPlacementCardButtons",
            children: [(0, dK.jsxs)(tp.f, {
              onClick: wK.rotate,
              children: [(0, dK.jsx)(Ua, {
                noaAction: Va
              }), pK("plotsGame:placementRotate")]
            }), (0, dK.jsxs)(tp.R, {
              onClick: wK.stop,
              children: [(0, dK.jsx)(Ua, {
                keyCode: Qa
              }), pK("general:cancel")]
            }), (0, dK.jsx)("span", {
              ref: XK.buildRef,
              className: vK()("PlotsPlacementBuild", {
                Pulse: "placeBuild" === XK.hint && jK && aK
              }),
              children: (0, dK.jsxs)(tp.k, {
                disabled: !jK,
                onClick: wK.build,
                children: [(0, dK.jsx)(Ua, {
                  keyCode: ra
                }), pK("plotsGame:placementBuild")]
              })
            })]
          })]
        })
      })
    }

    function Ua(KK) {
      return (0, dK.jsx)(PK.c, {
        className: "PlotsPlacementKey",
        ...KK
      })
    }

    function va() {}
    var sa = iK(3745),
      ja = iK(7335),
      ta = iK(2796),
      Ra = iK(1552);
    const ca = {
      own: "crown",
      shared: "user-group",
      other: "house"
    };

    function Pa(KK) {
      let {
        hud: wK
      } = KK;
      const iK = (0, rK.i)(vw, wK.getPlot()),
        [pK, aK] = (0, AK.useState)(null),
        XK = (0, ja._)(pK);
      if ("none" === iK[0]) return null;
      const [, VK, QK, WK, UK, sK] = iK;
      return (0, dK.jsx)("div", {
        className: vK()("PlotsPlotBannerContainer", {
          Below: XK
        }),
        children: (0, dK.jsx)(ua, {
          plotX: VK,
          plotZ: QK,
          ownerName: WK,
          ownerId: UK,
          relation: sK,
          plaqueRef: aK
        }, `${VK},${QK}`)
      })
    }

    function ua(KK) {
      var wK, iK;
      let {
        plotX: pK,
        plotZ: aK,
        ownerName: AK,
        ownerId: XK,
        relation: VK,
        plaqueRef: rK
      } = KK;
      const {
        t: QK
      } = (0, WK.C)(), UK = (0, ta.k)("hiddenPlayerNames"), sK = (0, ta.k)("players"), jK = null === XK ? null : null !== (wK = null === (iK = sK.byId[XK]) || void 0 === iK ? void 0 : iK.cosmetics) && void 0 !== wK ? wK : null, tK = QK("plotsGame:plotBannerCoords", {
        x: pK,
        z: aK
      }), cK = "own" === VK || null !== AK;
      return (0, dK.jsxs)("div", {
        ref: rK,
        className: vK()("PlotsPlotBanner", {
          Own: "own" === VK,
          Shared: "shared" === VK
        }),
        role: "status",
        children: [(0, dK.jsxs)("span", {
          className: vK()("PlotsPlotBannerSeal", {
            Face: null !== jK
          }),
          children: [null !== jK && (0, dK.jsx)(sa.b, {
            cosmetics: jK
          }), null === jK && (0, dK.jsx)(RK.b, {
            name: ca[VK]
          })]
        }), (0, dK.jsxs)("div", {
          className: "PlotsPlotBannerText",
          children: [(0, dK.jsxs)("div", {
            className: "PlotsPlotBannerTitle SmallTextBold",
            children: ["own" === VK && QK("plotsGame:plotBannerYours"), "own" !== VK && null !== AK && QK("plotsGame:plotBannerOwner", {
              name: (0, Ra.g)(AK, UK)
            }), !cK && tK]
          }), cK && (0, dK.jsxs)("div", {
            className: "PlotsPlotBannerCoords SmallTextLight",
            children: [tK, "shared" === VK && (0, dK.jsx)("span", {
              className: "PlotsPlotBannerBadge",
              children: QK("plotsGame:plotBannerShared")
            })]
          })]
        })]
      })
    }
    const Ya = function(KK, wK, iK, pK) {
      let {
        localPlayerId: aK
      } = pK;
      const VK = new tw;
      let rK = null,
        QK = null,
        WK = null,
        UK = null,
        vK = null,
        sK = null;
      const jK = [];
      return {
        onCreate: KK => {
          rK = new Xa(KK, aK);
          const wK = new Uw;
          QK = new Bp(KK, aK, rK, wK), WK = new Kp(KK, aK), UK = new OK(KK, WK), vK = new jp(KK, aK, QK.nextCell), sK = new wa(KK), jK.push((0, XK.R)((0, AK.createElement)(Up, {
            hud: VK,
            guide: vK,
            tracker: wK,
            placement: WK
          }, (0, AK.createElement)(Pa, {
            hud: VK
          }), (0, AK.createElement)(eK, {
            journal: UK
          }), (0, AK.createElement)(Xp, {
            placement: WK
          }), (0, AK.createElement)(Wa, {
            placement: WK
          })), {
            content: (0, AK.createElement)(Fp, {
              journal: UK,
              hud: VK,
              guide: vK
            })
          }))
        },
        wv: () => {
          sK.wv(), QK.wv(), WK.wv(), UK.wv()
        },
        onPlayerAttemptAltAction: (KK, wK, iK, pK, aK, AK) => {
          if (null !== AK) return void QK.holdPressOnEntity();
          const XK = void 0 === wK ? null : [wK, iK, pK];
          return QK.attemptAltAction(XK)
        },
        onPlayerClickUp: () => {
          QK.endPress()
        },
        onAfterRender: (KK, wK) => {
          WK.afterRender(wK), QK.afterRender(wK), vK.afterRender(wK)
        },
        onClose: () => {
          for (const KK of jK) KK();
          rK.dispose(), QK.dispose(), WK.dispose(), rK = null, QK = null, WK = null, UK = null, vK = null, sK = null
        },
        onReceivedMessageFromServer: (KK, wK) => {
          if ("plotsPlot" === KK) VK.receivePlot(wK);
          else if ("plotsBlueprint" === KK) {
            const KK = wK;
            QK.BU(KK), WK.BU(KK)
          } else "plotsJournal" === KK ? UK.BU(wK) : "plotsJournalOpen" === KK ? UK.openFromServer(wK) : "plotsPreviewEnd" === KK ? WK.endFromServer() : "plotsGuide" === KK ? VK.receiveGuide(wK) : "plotsGuideDone" === KK && VK.receiveGuideDone()
        }
      }
    }
  },
  66010: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => pK,
      f: () => VK,
      j: () => aK
    });
    const pK = 1 / .6;

    function aK(KK, wK, iK) {
      return {
        at: KK,
        colours: [wK, iK],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const AK = {
      kind: "smokePuff"
    };

    function XK(KK) {
      const [
        [wK, iK, pK],
        [aK, AK, XK]
      ] = KK.colours, [VK, rK] = "number" === typeof KK.alpha ? [KK.alpha, KK.alpha] : KK.alpha, QK = {
        minColor: [wK, iK, pK, VK],
        maxColor: [aK, AK, XK, rK]
      }, WK = [{
        timeFraction: 0,
        ...QK
      }];
      return KK.hold && WK.push({
        timeFraction: KK.hold,
        ...QK
      }), WK.push({
        timeFraction: 1,
        minColor: [wK, iK, pK, 0],
        maxColor: [aK, AK, XK, 0]
      }), WK
    }
    class VK {
      constructor(KK, wK, iK) {
        this.style = KK, this.capacity = wK, this.half = iK, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(KK, wK, iK) {
        var pK;
        let aK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (iK === this.lastFrame) return !1;
        if (this.lastFrame = iK, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const AK = null !== (pK = this.particles) && void 0 !== pK ? pK : this.make(KK, wK, iK);
        return AK && (AK.moveTo(wK, this.half), AK.emit(aK)), !0
      }
      make(KK, wK, iK) {
        if (iK - this.failedFrame < this.retryFrames && iK >= this.failedFrame) return null;
        const aK = KK.createParticles(function(KK, wK) {
          var iK, aK;
          return {
            texture: null !== (iK = KK.texture) && void 0 !== iK ? iK : KK.soft ? AK : "square_particle",
            capacity: wK,
            minLifeTime: KK.life[0] / pK,
            maxLifeTime: KK.life[1] / pK,
            minEmitPower: KK.power[0] * pK,
            maxEmitPower: KK.power[1] * pK,
            minSize: KK.size[0],
            maxSize: KK.size[1],
            emitRate: 0,
            gravity: [0, KK.lift * pK * pK, 0],
            dir1: [-KK.spread, 1, -KK.spread],
            dir2: [KK.spread, 1, KK.spread],
            colorGradients: KK.ramp ? (aK = KK.ramp, aK.map((KK => {
              let {
                at: wK,
                colours: [
                  [iK, pK, aK],
                  [AK, XK, VK]
                ],
                alpha: rK
              } = KK;
              return {
                timeFraction: wK,
                minColor: [iK, pK, aK, rK],
                maxColor: [AK, XK, VK, rK]
              }
            }))) : XK(KK),
            blendMode: KK.blendMode,
            shrinkFrom: KK.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: wK,
          half: this.half
        });
        return aK.isLive() ? (this.retryFrames = 0, this.particles = aK, aK) : (aK.dispose(), this.failedFrame = iK, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var KK;
        null === (KK = this.particles) || void 0 === KK || KK.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  43278: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => XK,
      f: () => VK,
      j: () => rK
    });
    const pK = new Map,
      aK = [];

    function AK() {
      for (const KK of aK) KK()
    }

    function XK(KK) {
      var wK;
      return pK.set(KK, (null !== (wK = pK.get(KK)) && void 0 !== wK ? wK : 0) + 1), AK(), () => {
        const wK = pK.get(KK) - 1;
        0 === wK ? pK.delete(KK) : pK.set(KK, wK), AK()
      }
    }

    function VK() {
      return [...pK.keys()]
    }

    function rK(KK) {
      aK.push(KK)
    }
  },
  39573: (KK, wK, iK) => {
    iK.d(wK, {
      C: () => DK,
      F: () => HK,
      J: () => dK,
      M: () => fK,
      N: () => eK,
      P: () => OK,
      Q: () => oK,
      e: () => rK,
      h: () => bK,
      j: () => VK,
      n: () => MK,
      r: () => hK,
      v: () => gK,
      y: () => JK
    });
    var pK = iK(36);
    const aK = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      AK = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      XK = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      VK = AK.filter((KK => "docsButton" !== KK)),
      rK = XK.filter((KK => "aiHelperButton" !== KK)),
      QK = "codeEditorTutorials",
      WK = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      UK = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let vK = null,
      sK = null;
    const jK = new Set,
      tK = new Set;
    let RK = null;
    const cK = new Set,
      PK = new Set;

    function uK() {
      PK.forEach((KK => {
        KK()
      }))
    }

    function YK() {
      if (!vK) {
        const KK = pK.f.getItem(QK);
        vK = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof KK && null !== KK ? KK : {}
        }
      }
      return vK
    }

    function qK(KK) {
      const wK = YK();
      wK[KK] || (vK = {
        ...wK,
        [KK]: !0
      }, pK.f.setItem(QK, vK))
    }

    function gK(KK) {
      return "docsOverview" === KK ? AK : "aiHelperOverview" === KK ? XK : sK ? aK[sK] : []
    }

    function IK(KK) {
      return ("worldCodeButton" !== KK || !YK().worldCodeIntroShown) && !cK.has(KK)
    }

    function LK(KK) {
      var wK;
      return (null === (wK = RK) || void 0 === wK ? void 0 : wK.name) === KK ? RK.stepsDone : jK
    }

    function HK(KK, wK) {
      if (! function(KK) {
          return RK ? RK.name === KK : "welcome" === KK
        }(KK) || !IK(wK) || LK(KK).has(wK)) return !1;
      if (RK) return !0;
      const iK = WK[wK];
      return iK ? !YK()[iK] || tK.has(wK) : !YK()[UK[KK]]
    }

    function hK(KK) {
      var wK;
      return null !== (wK = gK(KK).find((wK => HK(KK, wK)))) && void 0 !== wK ? wK : null
    }

    function NK(KK) {
      var wK;
      qK(UK[KK]), (null === (wK = RK) || void 0 === wK ? void 0 : wK.name) === KK && (RK = null)
    }

    function bK(KK) {
      const wK = (RK ? [RK.name] : ["welcome", "docsOverview"]).find((wK => hK(wK) === KK));
      if (!wK) return;
      LK(wK).add(KK);
      const iK = WK[KK];
      iK && (qK(iK), RK || tK.add(KK)), null === hK(wK) && NK(wK), uK()
    }

    function CK(KK, wK) {
      const iK = gK(KK),
        pK = LK(KK);
      for (let aK = iK.indexOf(wK) - 1; aK >= 0; aK--)
        if (pK.has(iK[aK]) && IK(iK[aK])) return iK[aK];
      return null
    }

    function DK(KK, wK) {
      return null !== CK(KK, wK)
    }

    function JK(KK, wK) {
      const iK = CK(KK, wK);
      iK && (LK(KK).delete(iK), uK())
    }

    function MK(KK) {
      NK(KK), "welcome" === KK && gK("welcome").forEach((KK => {
        const wK = WK[KK];
        wK && qK(wK)
      })), uK()
    }

    function OK(KK) {
      RK = {
        name: KK,
        stepsDone: new Set
      }, uK()
    }

    function dK() {
      (RK || 0 !== jK.size || 0 !== tK.size) && (RK = null, jK.clear(), tK.clear(), uK())
    }

    function fK(KK, wK) {
      const iK = wK ? KK : sK === KK ? null : sK;
      iK !== sK && (sK = iK, uK())
    }

    function eK(KK, wK) {
      cK.has(KK) === wK && (wK ? cK.delete(KK) : cK.add(KK), uK())
    }

    function oK(KK) {
      return PK.add(KK), () => {
        PK.delete(KK)
      }
    }
  },
  66584: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => XK,
      e: () => UK
    });
    var pK = iK(10591),
      aK = iK(10626),
      AK = iK(10646);
    const XK = [0, 0, 0, 1, 1, 1],
      VK = (0, aK.e)([
        [2, 0, 2, 6, 6, 6]
      ]),
      rK = (0, aK.e)([
        [3, 0, 3, 5, 5, 5]
      ]),
      QK = (0, aK.e)([
        [3, 3, 3, 5, 8, 5]
      ]),
      WK = [0, 1, 2, 3].map((KK => (0, aK.e)((0, aK.l)([
        [3, 2, 0, 5, 7, 3]
      ], KK))));

    function UK(KK) {
      const {
        Qm: wK,
        model: iK,
        blockModel: aK,
        meta: UK
      } = pK.k[KK];
      return void 0 !== wK ? wK : "CentreCross" === iK ? VK : null !== aK && void 0 !== aK && aK.startsWith("torch") ? UK.halfblockPlacement === AK.c.side ? WK[UK.rot - 1] : UK.halfblockPlacement === AK.c.top ? QK : rK : XK
    }
  },
  66025: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => rK,
      e: () => VK
    });
    var pK = iK(10591),
      aK = iK(10649),
      AK = iK(10655);
    const XK = aK.n.map((KK => {
      let {
        dx: wK,
        dz: iK
      } = KK;
      return [wK, 0, iK]
    }));

    function VK(KK) {
      const wK = pK.k[KK];
      return !!wK && KK !== pK.d && !wK.model && !wK.hv && !1 !== wK.solid && !wK.Qm
    }
    class rK {
      constructor(KK) {
        this.model = KK, this.reshapeOffsets = [...XK, [0, -1, 0]]
      }
      handles(KK) {
        const wK = pK.k[KK];
        return (null === wK || void 0 === wK ? void 0 : wK.model) === this.model && void 0 !== wK.attachedTop
      }
      affects(KK) {
        return this.handles(KK) || VK(KK) || (0, AK.s)(pK.k[KK])
      }
      shape(KK, wK, iK, XK, rK) {
        let QK = this.handles(KK(wK, iK + 1, XK)) ? aK.l : 0;
        return aK.n.forEach(((rK, WK) => {
          let {
            dx: UK,
            dz: vK
          } = rK;
          const sK = KK(wK + UK, iK, XK + vK);
          (this.handles(sK) || VK(sK) || function(KK, wK) {
            const iK = pK.k[KK];
            return (0, AK.s)(iK) && (0, AK.m)(iK.meta.rot) === (0 !== aK.n[wK].dx)
          }(sK, WK)) && (QK |= 1 << WK)
        })), (0, pK.n)((0, aK.m)(pK.k[rK].meta.rootName, QK))
      }
    }
  },
  43034: (KK, wK, iK) => {
    function pK(KK, wK) {
      return null === KK || null === wK ? KK === wK : KK[0] === wK[0] && KK[1] === wK[1] && KK[2] === wK[2]
    }

    function aK(KK) {
      return [KK[0] + .5, KK[1] + .5, KK[2] + .5]
    }
    iK.d(wK, {
      d: () => aK,
      h: () => pK
    })
  },
  43092: (KK, wK, iK) => {
    function pK(KK) {
      return KK.includes("Leaf Bed")
    }

    function aK(KK) {
      return / Bed(?: Head)?(?:\||$)/.test(KK) && !pK(KK)
    }

    function AK(KK) {
      return KK.includes(" Strongbed")
    }

    function XK(KK) {
      return pK(KK) || aK(KK) || AK(KK)
    }
    iK.d(wK, {
      d: () => XK,
      f: () => pK,
      h: () => AK,
      i: () => aK
    })
  },
  43087: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => VK
    });
    var pK = iK(43092),
      aK = iK(10591);
    let AK = null;

    function XK() {
      if (null !== AK) return AK;
      const KK = [],
        wK = [],
        iK = [],
        XK = [];
      for (const AK of Object.keys(aK.o))(0, pK.f)(AK) ? KK.push(AK) : (0, pK.i)(AK) && wK.push(AK), (0, pK.h)(AK) && iK.push(AK), (AK.includes(" Bed Head") || AK.includes(" Strongbed Head")) && XK.push(AK);
      return AK = {
        leafBeds: KK,
        woolBeds: wK,
        strongBeds: iK,
        beds: [...KK, ...wK, ...iK],
        bedHeads: XK
      }, AK
    }
    const VK = {
      get leafBeds() {
        return XK().leafBeds
      },
      get woolBeds() {
        return XK().woolBeds
      },
      get strongBeds() {
        return XK().strongBeds
      },
      get beds() {
        return XK().beds
      },
      get bedHeads() {
        return XK().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  66017: (KK, wK, iK) => {
    iK.d(wK, {
      A: () => YK,
      c: () => sK,
      e: () => UK,
      h: () => vK,
      k: () => jK,
      l: () => RK,
      n: () => tK,
      o: () => cK,
      r: () => PK,
      v: () => WK,
      y: () => uK
    });
    var pK = iK(10591),
      aK = iK(10703),
      AK = iK(10708),
      XK = iK(10711);
    let VK;

    function rK(KK, wK, iK) {
      return 64 * (KK - 1 + Number(KK === AK.j && void 0 !== iK && (0, AK.R)(wK, iK))) + wK
    }

    function QK() {
      if (VK) return VK;
      let KK = 0;
      for (const aK of Object.keys(pK.k)) KK = Math.max(KK, pK.k[aK].id);
      const wK = {
          rootOf: new Uint16Array(KK + 1),
          maskOf: new Int8Array(KK + 1).fill(-1),
          variants: new Map,
          joinableOf: new Uint8Array(KK + 1),
          fixedOf: new Uint8Array(KK + 1),
          paneAxisOf: new Uint8Array(KK + 1),
          paneRootOf: new Uint16Array(KK + 1),
          paneArmsOf: new Uint8Array(KK + 1),
          paneSheetOf: new Uint8Array(KK + 1),
          paneVariants: new Map,
          lookOf: new Uint16Array(KK + 1)
        },
        iK = (KK, iK, aK, XK, VK, QK, WK) => {
          const UK = (0, pK.n)(VK);
          wK.paneAxisOf[UK] = aK, wK.paneRootOf[UK] = KK, aK === AK.j && (wK.paneArmsOf[UK] = XK & AK.d), wK.paneSheetOf[UK] = null !== WK && void 0 !== WK ? WK : 0, wK.lookOf[UK] = iK, QK && (wK.rootOf[UK] = KK, wK.maskOf[UK] = XK, wK.joinableOf[UK] = aK === AK.j ? 0 : (0, AK.B)(aK));
          let vK = wK.paneVariants.get(KK);
          vK || (vK = [], wK.paneVariants.set(KK, vK)), vK[rK(aK, XK, WK)] = UK
        },
        QK = (KK, wK, pK, aK, XK) => {
          const VK = (0, AK.C)(pK);
          for (const rK of (0, AK.T)(pK) ? [VK, (0, AK.X)(VK)] : [(0, AK.z)(pK)]) iK(KK, wK, AK.j, pK, (0, AK.Q)(aK, AK.j, pK, rK), XK, rK)
        };
      for (const XK of Object.keys(pK.k)) {
        const KK = pK.k[XK];
        if (Number.isNaN(Number(XK)) && "" === KK.meta.metaStr)
          if ((0, aK.u)(XK, pK.k)) {
            const VK = [];
            for (let iK = 0; iK <= aK.d; iK++) {
              const AK = (0, pK.n)((0, aK.q)(XK, iK));
              VK.push(AK), wK.rootOf[AK] = KK.id, wK.maskOf[AK] = iK, wK.joinableOf[AK] = aK.d, AK !== KK.id && 0 !== iK && (wK.lookOf[AK] = KK.id)
            }
            wK.variants.set(KK.id, VK);
            const rK = (0, pK.n)((0, AK.J)(XK), !0);
            if (null !== rK) {
              for (const wK of [AK.f, AK.e])
                for (const pK of (0, AK.F)(wK)) iK(rK, KK.id, wK, pK, (0, AK.Q)((0, AK.J)(XK), wK, pK), !0, wK);
              for (const wK of AK.h)
                for (const iK of AK.l) QK(rK, KK.id, wK | iK, (0, AK.J)(XK), !0)
            }
          } else if ((0, AK.V)(XK)) {
          const wK = (0, AK.J)(XK),
            aK = (0, pK.n)(wK, !0);
          if (null !== aK) {
            for (const pK of [AK.f, AK.e]) iK(aK, KK.id, pK, 0, (0, AK.Z)(wK, pK), !1, pK);
            for (const iK of AK.h) QK(aK, KK.id, iK, wK, !1)
          }
        }
      }
      for (const AK of Object.keys(pK.k)) {
        var WK;
        const KK = pK.k[AK];
        if (!Number.isNaN(Number(AK)) || !0 !== KK.connectedTexture || !((0, XK.r)(AK) in pK.k)) continue;
        const iK = (0, XK.o)(null !== (WK = KK.texturePerSide) && void 0 !== WK ? WK : []),
          VK = [];
        for (let rK = 0; rK < 16; rK++) {
          const QK = (0, XK.p)(iK, rK),
            WK = (0, pK.n)((0, XK.u)(AK, QK, iK));
          VK[QK] = WK, wK.rootOf[WK] = KK.id, wK.maskOf[WK] = QK, wK.joinableOf[WK] = aK.d & ~iK, wK.fixedOf[WK] = iK
        }
        wK.variants.set(KK.id, VK)
      }
      return VK = wK, wK
    }

    function WK(KK) {
      return QK().rootOf[KK] || void 0
    }

    function UK(KK) {
      var wK;
      return null !== (wK = QK().maskOf[KK]) && void 0 !== wK ? wK : -1
    }

    function vK(KK) {
      var wK;
      return null !== (wK = QK().joinableOf[KK]) && void 0 !== wK ? wK : 0
    }

    function sK(KK) {
      var wK;
      return null !== (wK = QK().fixedOf[KK]) && void 0 !== wK ? wK : 0
    }

    function jK(KK) {
      var wK;
      return null !== (wK = QK().paneAxisOf[KK]) && void 0 !== wK ? wK : 0
    }

    function tK(KK) {
      return QK().paneRootOf[KK] || void 0
    }

    function RK(KK) {
      var wK;
      return null !== (wK = QK().paneArmsOf[KK]) && void 0 !== wK ? wK : 0
    }

    function cK(KK) {
      return QK().paneSheetOf[KK] || void 0
    }

    function PK(KK, wK, iK, pK) {
      var aK;
      if (wK === AK.j && (0, AK.T)(iK) && void 0 === pK) throw new Error(`The L of ${KK} with joins ${iK} needs its sheet`);
      const XK = 0 === (iK & ~(wK === AK.j ? 63 : (0, AK.B)(wK))) ? null === (aK = QK().paneVariants.get(KK)) || void 0 === aK ? void 0 : aK[rK(wK, iK, pK)] : void 0;
      if (void 0 === XK) throw new Error(`No glass pane variant of ${KK} across ${wK} with joins ${iK}`);
      return XK
    }

    function uK(KK, wK) {
      const iK = WK(KK),
        pK = jK(KK);
      if (void 0 === iK) throw new Error(`${KK} is no connected glass`);
      return 0 === pK ? function(KK, wK) {
        var iK;
        const pK = null === (iK = QK().variants.get(KK)) || void 0 === iK ? void 0 : iK[wK];
        if (void 0 === pK) throw new Error(`No connected glass variant of ${KK} with joins ${wK}`);
        return pK
      }(iK, wK) : PK(iK, pK, wK, cK(KK))
    }

    function YK(KK, wK) {
      const iK = WK(KK),
        pK = jK(KK);
      return void 0 !== iK && pK !== AK.j && WK(wK) === iK && jK(wK) === pK
    }
  },
  66519: KK => {
    KK.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);