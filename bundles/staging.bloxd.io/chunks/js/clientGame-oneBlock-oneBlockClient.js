export const id = 27;
export const ids = [27];
export const modules = {
  12858: (II, LI, eI) => {
    eI.d(LI, {
      B: () => UI,
      C: () => JI,
      G: () => lI,
      I: () => vI,
      b: () => CI,
      c: () => dI,
      d: () => HI,
      f: () => pI,
      g: () => zI,
      i: () => uI,
      j: () => fI,
      n: () => GI,
      r: () => yI,
      s: () => TI,
      u: () => cI,
      y: () => wI,
      z: () => mI
    });
    var AI = eI(73),
      XI = eI(4910),
      aI = eI(4284),
      KI = eI(29),
      SI = eI(6466);
    const fI = 8,
      GI = "InGameHeaderContainer",
      uI = "TopLeftStack",
      yI = `.${GI}, .${uI}`,
      TI = "TopRightElements",
      HI = "--InGameHeaderRowsHeight";

    function vI(II, LI, eI) {
      const AI = new ResizeObserver((() => {
        const AI = `${II.offsetHeight}px`;
        LI.style.getPropertyValue(eI) !== AI && LI.style.setProperty(eI, AI)
      }));
      return AI.observe(II), () => {
        AI.disconnect(), LI.style.removeProperty(eI)
      }
    }
    const cI = "TopRightAlerts";

    function JI(II) {
      const [LI] = (0, XI.e)(), [eI, aI] = (0, AI.useState)(!1);
      return (0, AI.useLayoutEffect)((() => {
        if (!II) return;
        const LI = document.querySelector(yI),
          eI = document.querySelector(`.${TI}`),
          AI = () => {
            const AI = II.getBoundingClientRect(),
              XI = LI ? LI.getBoundingClientRect().right : 0,
              KI = eI ? eI.getBoundingClientRect().left : window.innerWidth,
              SI = AI.left < XI + fI,
              GI = AI.right > KI - fI;
            aI(SI || GI)
          };
        AI();
        const XI = new ResizeObserver(AI);
        return XI.observe(II), LI && XI.observe(LI), eI && XI.observe(eI), () => {
          XI.disconnect()
        }
      }), [II, LI]), eI
    }
    const BI = `.InGameUi .${GI}, .InGameUi .${uI}`,
      hI = [BI, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      pI = `.InGameUi .${TI}`,
      zI = `${pI} .${SI.d}`,
      dI = "cornerPushed",
      CI = 1e3;

    function wI(II, LI, eI) {
      for (const AI of eI) LI.includes(AI) || II.observe(AI);
      for (const AI of LI) eI.includes(AI) || II.unobserve(AI);
      return eI
    }

    function mI(II, LI) {
      return sI(II).some((II => WI(II, LI)))
    }

    function UI(II, LI) {
      return sI(II).some((II => {
        var eI;
        return II.getBoundingClientRect().bottom > LI.top && 0 !== (null === (eI = II.closest(`.${SI.j}-exit`)) || void 0 === eI ? void 0 : eI.getBoundingClientRect().height) && WI(II, LI)
      }))
    }

    function sI(II) {
      return Array.from(II.querySelectorAll(`:scope > .${SI.j} .NotificationToast`))
    }

    function WI(II, LI) {
      const eI = II.getBoundingClientRect(),
        AI = new DOMMatrixReadOnly(getComputedStyle(II).transform).m41;
      return eI.width > 0 && LI.left < eI.right - AI + fI && LI.right > eI.left - AI - fI
    }
    const FI = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function lI(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II,
        eI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        XI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [SI, GI] = (0, AI.useState)(FI), uI = (0, AI.useRef)(null);
      return (0, AI.useLayoutEffect)((() => {
        if (!II) return;
        const AI = new ResizeObserver((() => {
          vI()
        }));
        AI.observe(II), LI && LI !== II && AI.observe(LI);
        let SI = [],
          yI = null;

        function TI(II, LI, eI) {
          GI((AI => AI.top === II && AI.bottom === LI && AI.belowToasts === eI ? AI : {
            top: II,
            bottom: LI,
            belowToasts: eI
          }))
        }

        function HI(II) {
          var eI, AI;
          const XI = null !== (eI = null === LI || void 0 === LI || null === (AI = LI.offsetParent) || void 0 === AI ? void 0 : AI.getBoundingClientRect().top) && void 0 !== eI ? eI : 0;
          return Math.ceil(II + fI / 2) - Math.round(XI)
        }

        function vI() {
          var LI;
          const aI = II.getBoundingClientRect(),
            KI = Math.ceil(aI.bottom),
            GI = function() {
              var II, LI;
              const eI = hI.map((II => document.querySelector(II))).filter((II => null !== II));
              yI = XI ? document.querySelector(zI) : null;
              const aI = null === (II = yI) || void 0 === II ? void 0 : II.closest(pI),
                KI = null === (LI = yI) || void 0 === LI ? void 0 : LI.closest(`.${cI}`);
              return SI = wI(AI, SI, yI && aI && KI ? [...eI, yI, aI, KI] : eI), eI
            }(),
            uI = function(II) {
              if (!yI) return null;
              const LI = yI.getBoundingClientRect();
              return LI.height <= 0 ? null : mI(yI, II) ? HI(LI.bottom) : null
            }(aI),
            vI = GI.filter((II => {
              const LI = II.getBoundingClientRect();
              return LI.width > 0 && LI.height > 0 && aI.left < LI.right + fI && aI.right > LI.left - fI
            }));
          if (0 === vI.length && !eI) return void TI(null, KI, uI);
          const JI = GI.find((II => II.matches(BI)));
          TI(HI(Math.max(null !== (LI = null === JI || void 0 === JI ? void 0 : JI.getBoundingClientRect().bottom) && void 0 !== LI ? LI : 0, ...vI.map((II => II.getBoundingClientRect().bottom)))), KI, uI)
        }
        uI.current = vI;
        const JI = setInterval(vI, CI);
        vI(), window.addEventListener("resize", vI);
        const dI = (0, KI.j)(aI.i, vI);
        return () => {
          uI.current = null, AI.disconnect(), clearInterval(JI), window.removeEventListener("resize", vI), dI()
        }
      }), [II, LI, eI, XI]), (0, AI.useLayoutEffect)((() => {
        var II;
        null === (II = uI.current) || void 0 === II || II.call(uI)
      }), [SI.top, SI.belowToasts]), SI
    }
  },
  65373: (II, LI, eI) => {
    eI.d(LI, {
      d: () => fI,
      g: () => KI,
      j: () => SI,
      l: () => GI,
      n: () => yI,
      p: () => TI,
      q: () => uI
    });
    const AI = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      XI = [0, 1, 2, 0, 2, 3],
      aI = [4, 5];

    function KI(II, LI, eI, AI, XI) {
      for (let KI = 0; KI < 6; KI++) aI.includes(KI) === XI && HI(II, LI, eI, AI, KI)
    }

    function SI(II, LI, eI, AI) {
      for (let XI = 0; XI < 6; XI++) HI(II, LI, eI, AI, XI)
    }

    function fI(II, LI, eI, AI, XI) {
      for (let aI = 0; aI < 3; aI++) {
        const [KI, fI] = [(aI + 1) % 3, (aI + 2) % 3];
        for (const GI of [-1, 1])
          for (const uI of [-1, 1]) {
            const yI = [eI[0], eI[1], eI[2]];
            yI[KI] += GI * AI[KI] / 2, yI[fI] += uI * AI[fI] / 2;
            const TI = [XI, XI, XI];
            TI[aI] = AI[aI] + XI, SI(II, LI, yI, TI)
          }
      }
    }

    function GI(II, LI, eI, aI, KI) {
      for (let SI = 0; SI < 6; SI++)
        for (const fI of [0, 1]) {
          const [GI, uI, yI] = [fI + 2, fI + 1, (fI + 3) % 4], TI = II.length / 3;
          for (const [LI, XI] of [
              [fI, uI],
              [GI, uI],
              [GI, yI],
              [fI, yI]
            ])
            for (let fI = 0; fI < 3; fI++) {
              const GI = AI[3 * (4 * SI + LI) + fI],
                uI = AI[3 * (4 * SI + XI) + fI];
              II.push((GI + (uI - GI) * KI) * aI / 2 + eI[fI])
            }
          for (const II of XI) LI.push(TI + II)
        }
    }

    function uI(II, LI, eI) {
      const AI = [LI[0] - II[0], LI[1] - II[1], LI[2] - II[2]],
        XI = [(II[0] + LI[0]) / 2, (II[1] + LI[1]) / 2, (II[2] + LI[2]) / 2],
        aI = [];
      for (let KI = 0; KI < 3; KI++) {
        const SI = (KI + 1) % 3,
          fI = (KI + 2) % 3;
        for (const GI of [II[SI], LI[SI]])
          for (const uI of [II[fI], LI[fI]]) {
            const II = [0, 0, 0],
              LI = [eI, eI, eI];
            II[KI] = XI[KI], LI[KI] = AI[KI] + eI, II[SI] = GI, II[fI] = uI, aI.push([II, LI])
          }
      }
      return aI
    }

    function yI(II, LI, eI) {
      const AI = LI[0][0],
        XI = [],
        aI = [];
      for (const [KI, fI] of LI) SI(XI, aI, [KI[0] - AI[0], KI[1] - AI[1], KI[2] - AI[2]], fI);
      return II.createGameMesh({
        positions: XI,
        indices: aI
      }, eI, AI)
    }

    function TI(II, LI, eI, AI) {
      const XI = [],
        aI = [];
      for (const [KI, fI, GI, uI, yI, TI] of LI) SI(XI, aI, [uI + .5, yI + .5, TI + .5], [KI, fI, GI]);
      return II.createGameMesh({
        positions: XI,
        indices: aI
      }, eI, AI)
    }

    function HI(II, LI, eI, aI, KI) {
      let [SI, fI, GI] = eI, [uI, yI, TI] = aI;
      const HI = II.length / 3;
      for (let XI = 4 * KI; XI < 4 * KI + 4; XI++) II.push(AI[3 * XI] * uI / 2 + SI, AI[3 * XI + 1] * yI / 2 + fI, AI[3 * XI + 2] * TI / 2 + GI);
      for (const AI of XI) LI.push(HI + AI)
    }
  },
  65970: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      default: () => NI
    });
    var AI = eI(73),
      XI = eI(4155),
      aI = eI(65978);
    const KI = [1, .62, .05],
      SI = [.35, .45, .55, .65, .55, .45].map((II => ({
        size: .85,
        alpha: II,
        crossed: !1
      })));
    class fI {
      constructor(II) {
        this.api = II, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new aI.k(II)
      }
      Ry(II) {
        this.cells = II, this.shown = "", 0 === II.length && this.meshes.dispose()
      }
      afterRender(II) {
        if (0 === this.cells.length) return;
        this.pulseMs += II;
        const LI = SI[Math.floor(this.pulseMs / 160) % SI.length],
          eI = new aI.i,
          AI = [];
        for (let aI = 0; aI < this.cells.length; aI += 3) {
          const [II, XI, SI] = [this.cells[aI], this.cells[aI + 1], this.cells[aI + 2]];
          this.api.isBlockInLoadedChunk(II, XI, SI) && 0 === this.api.getBlockId(II, XI, SI) && (eI.add(II, XI, SI, KI, LI), AI.push(II, XI, SI))
        }
        const XI = `${SI.indexOf(LI)}|${AI.join(",")}`;
        XI !== this.shown && (this.shown = XI, this.meshes.show(eI.toArray()))
      }
      dispose() {
        this.meshes.dispose(), this.cells = []
      }
    }
    var GI = eI(29),
      uI = eI(65578);
    const yI = "obQuestCardChanged",
      TI = "obBlockPop",
      HI = "obPhaseParty";
    class vI {
      constructor(II) {
        this.getOneBlockPos = II, this.card = ["none"], this.pointer = null, this.pending = null, this.holdTimeout = null
      }
      getCard() {
        return this.card
      }
      receiveCard(II) {
        null === this.holdTimeout ? (this.card = II, GI.i.zy(yI, II, !0), "task" === II[0] && II[4] && (this.holdTimeout = setTimeout((() => {
          this.holdTimeout = null;
          const II = this.pending;
          this.pending = null, null !== II && this.receiveCard(II)
        }), 1e3))) : this.pending = II
      }
      dispose() {
        null !== this.holdTimeout && (clearTimeout(this.holdTimeout), this.holdTimeout = null), this.pending = null
      }
      receivePop(II) {
        GI.i.zy(TI, II, !0)
      }
      receiveParty(II) {
        GI.i.zy(HI, II, !0)
      }
      setPointer(II) {
        this.pointer = II
      }
      afterRender(II) {
        const LI = this.pointer;
        if (null === LI) return;
        const eI = this.getOneBlockPos(),
          AI = null === eI ? null : II.projectWorldPosToViewport([eI[0] + .5, eI[1] + 1.9, eI[2] + .5]),
          XI = null !== AI && AI.x >= 0 && AI.x <= 100 && AI.y >= 0 && AI.y <= 100;
        (0, uI.d)(LI, !XI), XI && (0, uI.b)(LI, Math.round(100 * AI.x) / 100, Math.round(100 * AI.y) / 100)
      }
    }
    var cI = eI(2706),
      JI = eI(1840),
      BI = eI(1438),
      hI = eI(1336);
    let pI = 1;

    function zI() {
      const [II, LI] = (0, AI.useState)([]), [eI, XI] = (0, AI.useState)(null);
      return (0, JI.i)(TI, (() => {
        const II = {
          id: pI++,
          driftRem: 6 * (Math.random() - .5)
        };
        LI((LI => [...LI.slice(-4), II])), setTimeout((() => {
          LI((LI => LI.filter((LI => LI.id !== II.id))))
        }), 900)
      })), (0, JI.i)(HI, (II => {
        XI({
          id: pI++,
          wire: II
        })
      })), (0, hI.jsxs)(hI.Fragment, {
        children: [(0, hI.jsx)("div", {
          className: "OBBlockPops",
          children: II.map((II => (0, hI.jsx)("div", {
            className: "OBBlockPop",
            style: {
              "--ob-pop-drift": `${II.driftRem}rem`
            },
            children: (0, hI.jsx)("span", {
              className: "OBBlockPopPlus",
              children: "+1"
            })
          }, II.id)))
        }), null !== eI && (0, hI.jsx)(CI, {
          wire: eI.wire,
          onDone: () => {
            XI((II => (null === II || void 0 === II ? void 0 : II.id) === eI.id ? null : II))
          }
        }, eI.id)]
      })
    }
    const dI = {
      Forest: "oneblockGame:phaseForest",
      Plains: "oneblockGame:phasePlains",
      Hills: "oneblockGame:phaseHills",
      Village: "oneblockGame:phaseVillage",
      Ocean: "oneblockGame:phaseOcean",
      Blossom: "oneblockGame:phaseBlossom",
      Caves: "oneblockGame:phaseCaves",
      Jungle: "oneblockGame:phaseJungle",
      Desert: "oneblockGame:phaseDesert",
      Ruins: "oneblockGame:phaseRuins",
      Swamp: "oneblockGame:phaseSwamp",
      Dungeon: "oneblockGame:phaseDungeon",
      Frozen: "oneblockGame:phaseFrozen",
      Mountains: "oneblockGame:phaseMountains",
      Rainbow: "oneblockGame:phaseRainbow",
      Volcano: "oneblockGame:phaseVolcano",
      Moon: "oneblockGame:phaseMoon",
      Canyon: "oneblockGame:phaseCanyon",
      Abyss: "oneblockGame:phaseAbyss"
    };

    function CI(II) {
      let {
        wire: LI,
        onDone: eI
      } = II;
      const {
        t: XI
      } = (0, BI.C)(), [aI, KI, SI, fI] = LI, GI = Object.hasOwn(dI, aI) ? XI(dI[aI]) : aI, uI = (0, AI.useRef)(eI);
      return uI.current = eI, (0, AI.useEffect)((() => {
        const II = setTimeout((() => {
          uI.current()
        }), 5200);
        return () => {
          clearTimeout(II)
        }
      }), []), (0, hI.jsxs)("div", {
        className: "OBPhaseParty",
        role: "status",
        children: [(0, hI.jsx)("div", {
          className: "OBPhasePartyConfetti",
          children: Array.from({
            length: 26
          }, ((II, LI) => (0, hI.jsx)("span", {
            style: {
              "--ob-confetti-x": 37 * LI % 100 + "%",
              "--ob-confetti-delay": LI % 7 * 90 + "ms",
              "--ob-confetti-spin": "" + (LI % 2 === 0 ? 1 : -1)
            }
          }, LI)))
        }), (0, hI.jsxs)("div", {
          className: "OBPhasePartyPanel",
          style: {
            "--ob-phase-colour": KI
          },
          children: [(0, hI.jsx)("div", {
            className: "OBPhasePartyTitle",
            children: XI("oneblockGame:obPartyUnlocked", {
              phase: GI
            })
          }), SI.length > 0 && (0, hI.jsxs)("div", {
            className: "OBPhasePartyNew",
            children: [(0, hI.jsx)("span", {
              className: "OBPhasePartyNewLabel",
              children: XI("oneblockGame:obPartyNewBlocks")
            }), SI.map((II => (0, hI.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, hI.jsx)(cI.b, {
                itemName: II,
                amount: 1
              })
            }, II)))]
          }), fI && (0, hI.jsxs)("div", {
            className: "OBPhasePartyGift",
            children: [(0, hI.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, hI.jsx)(cI.b, {
                itemName: "Chest",
                amount: 1
              })
            }), XI("oneblockGame:obPartyGift")]
          })]
        })]
      })
    }
    var wI = eI(1309),
      mI = eI.n(wI),
      UI = eI(12858);
    const sI = {
      mine_1: {
        icon: "Wood Pickaxe",
        key: "oneblockGame:obCardMineFirst",
        touchKey: "oneblockGame:obCardMineFirstTouch"
      },
      mine_5: {
        icon: "Wood Pickaxe",
        key: "oneblockGame:obCardMine"
      },
      mine_10: {
        icon: "Wood Pickaxe",
        key: "oneblockGame:obCardMine"
      },
      collect_dirt: {
        icon: "Dirt",
        key: "oneblockGame:obCardCollect"
      },
      place_5: {
        icon: "Dirt",
        key: "oneblockGame:obPlaceHint",
        touchKey: "oneblockGame:obPlaceHintTouch"
      },
      place_3: {
        icon: "Dirt",
        key: "oneblockGame:obPlaceHint",
        touchKey: "oneblockGame:obPlaceHintTouch"
      },
      reach_plains: {
        icon: "Grass Block",
        key: "oneblockGame:obCardPlains"
      },
      collect_coins: {
        icon: "Gold Coin",
        key: "oneblockGame:obCardCoins"
      }
    };

    function WI(II) {
      let {
        hud: LI
      } = II;
      const eI = (0, JI.m)(yI, LI.getCard());
      if ("none" === eI[0] || void 0 === sI[eI[1]]) return null;
      const [, AI, XI, aI, KI, SI, fI, GI, uI, TI] = eI;
      return (0, hI.jsxs)(hI.Fragment, {
        children: [(0, hI.jsx)(FI, {
          task: sI[AI],
          progress: XI,
          goal: aI,
          completed: KI,
          mineFirst: SI,
          pickBlockKey: TI,
          plains: "reach_plains" === AI ? null : {
            blocksMined: fI,
            plainsAt: GI
          },
          touch: uI
        }, AI), "mine_1" === AI && 0 === XI && !KI && (0, hI.jsx)(nI, {
          hud: LI
        })]
      })
    }

    function FI(II) {
      let {
        task: LI,
        progress: eI,
        goal: XI,
        completed: aI,
        mineFirst: KI,
        pickBlockKey: SI,
        plains: fI,
        touch: GI
      } = II;
      const {
        t: uI
      } = (0, BI.C)(), [yI, TI] = (0, AI.useState)(null), HI = (0, UI.C)(yI);
      let vI = uI(GI && LI.touchKey ? LI.touchKey : LI.key);
      return null !== SI ? vI = uI("oneblockGame:obPickABlock", {
        key: SI
      }) : KI > 0 && (vI = uI("oneblockGame:obMineFirst", {
        count: KI
      })), (0, hI.jsx)("div", {
        className: mI()("OBQuestCardContainer", {
          Below: HI
        }),
        children: (0, hI.jsxs)("div", {
          ref: TI,
          className: mI()("OBQuestCard", {
            Completed: aI,
            Short: KI > 0 || null !== SI
          }),
          role: "status",
          children: [(0, hI.jsxs)("span", {
            className: "OBQuestCardIcon",
            children: [(0, hI.jsx)(cI.b, {
              itemName: LI.icon,
              amount: 1
            }), aI && (0, hI.jsx)("span", {
              className: "OBQuestCardTick"
            })]
          }), (0, hI.jsxs)("div", {
            className: "OBQuestCardBody",
            children: [(0, hI.jsx)("div", {
              className: "OBQuestCardLine SmallTextBold",
              children: vI
            }), XI > 1 && (0, hI.jsx)(lI, {
              className: "OBQuestCardTaskBar",
              progress: eI,
              goal: XI
            }), null !== fI && fI.blocksMined < fI.plainsAt && (0, hI.jsxs)("div", {
              className: "OBQuestCardPlains",
              children: [(0, hI.jsx)("span", {
                className: "OBQuestCardPlainsLabel",
                children: uI("oneblockGame:obCardPlainsIn", {
                  count: fI.plainsAt - fI.blocksMined
                })
              }), (0, hI.jsx)(lI, {
                className: "OBQuestCardPlainsBar",
                progress: fI.blocksMined,
                goal: fI.plainsAt,
                hideCount: !0
              })]
            })]
          }), aI && (0, hI.jsx)("span", {
            className: "OBQuestCardBurst"
          })]
        })
      })
    }

    function lI(II) {
      let {
        className: LI,
        progress: eI,
        goal: AI,
        hideCount: XI = !1
      } = II;
      const aI = Math.min(eI, AI);
      return (0, hI.jsxs)("div", {
        className: mI()("OBQuestCardBar", LI),
        children: [(0, hI.jsx)("div", {
          className: "OBQuestCardBarTrack",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": AI,
          "aria-valuenow": aI,
          children: (0, hI.jsx)("div", {
            className: "OBQuestCardBarFill",
            style: {
              transform: `scaleX(${AI>0?aI/AI:0})`
            }
          })
        }), !XI && (0, hI.jsxs)("span", {
          className: "OBQuestCardBarCount",
          children: [aI, "/", AI]
        })]
      })
    }

    function nI(II) {
      let {
        hud: LI
      } = II;
      return (0, hI.jsx)("div", {
        ref: II => {
          LI.setPointer(II)
        },
        className: "OBBlockPointer",
        hidden: !0,
        children: (0, hI.jsx)("span", {
          className: "OBBlockPointerArrow"
        })
      })
    }
    const DI = {
      Maverick: "Portal Config",
      "Bling Bling": "Bank",
      Fred: "Farmer",
      Spencer: "Painter's Guild",
      Lorenzo: "Monster Hunter's Guild",
      Gill: "Farmer's Guild",
      Wren: "Travelling Trader"
    };
    const OI = 6400;

    function MI(II, LI) {
      const eI = Math.ceil((II - 3200) / OI);
      if (eI !== Math.ceil((LI - 3200) / OI) || eI <= 0) return null;
      const AI = eI * OI + 6;
      return [AI, 10, AI]
    }
    const NI = function(II, LI, eI, aI) {
      let KI, {
          localPlayerId: SI
        } = aI,
        GI = [],
        uI = null,
        yI = null;
      const TI = new vI((() => {
        const II = KI.getPositionView(SI);
        return null === II ? null : MI(II[0], II[2])
      }));
      return {
        onCreate: II => {
          KI = II, uI = new fI(KI), yI = (0, XI.I)((0, AI.createElement)(AI.Fragment, null, (0, AI.createElement)(WI, {
            hud: TI
          }), (0, AI.createElement)(zI)))
        },
        onClose: () => {
          var II, LI;
          null === (II = yI) || void 0 === II || II(), TI.dispose(), null === (LI = uI) || void 0 === LI || LI.dispose(), uI = null
        },
        onReceivedMessageFromServer: (II, LI) => {
          if ("oneBlockNextBlocks" === II) GI = LI.blocks.map((II => KI.blockNameToBlockId(II)));
          else if ("obQuestCard" === II) TI.receiveCard(LI);
          else if ("obGhostLedge" === II) {
            var eI;
            null === (eI = uI) || void 0 === eI || eI.Ry(LI)
          } else "obBlockPop" === II ? TI.receivePop(LI) : "obPhaseParty" === II && TI.receiveParty(LI)
        },
        onAfterRender: (II, LI) => {
          var eI;
          null === (eI = uI) || void 0 === eI || eI.afterRender(II), TI.afterRender(LI)
        },
        gy: () => {
          if (0 === GI.length) return;
          const II = KI.getPositionView(SI),
            LI = MI(II[0], II[2]);
          if (!LI) return;
          const [eI, AI, XI] = LI;
          if (KI.isBlockInLoadedChunk(eI, AI, XI) && 0 === KI.getBlockId(eI, AI, XI)) {
            const II = GI.shift();
            KI.setBlockId(eI, AI, XI, II)
          }
        },
        onPlayerAltAction: (II, LI, eI, AI, XI, aI) => {
          ! function(II, LI, eI, AI) {
            if (!eI || "Mesh" !== II.getEntityType(eI)) return !1;
            const XI = DI[II.getEntityName(eI)];
            !!XI && II.openShop(LI, AI, XI)
          }(KI, II, aI, !1)
        }
      }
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
  65578: (II, LI, eI) => {
    eI.d(LI, {
      b: () => KI,
      d: () => aI
    });
    const AI = new WeakMap;

    function XI(II) {
      let LI = AI.get(II);
      return LI || (LI = {
        hidden: II.hidden,
        x: NaN,
        y: NaN
      }, AI.set(II, LI)), LI
    }

    function aI(II, LI) {
      const eI = XI(II);
      eI.hidden !== LI && (eI.hidden = LI, II.hidden = LI)
    }

    function KI(II, LI, eI) {
      const AI = XI(II);
      AI.x === LI && AI.y === eI || (AI.x = LI, AI.y = eI, II.style.translate = `${LI}vw ${eI}vh`)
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
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);