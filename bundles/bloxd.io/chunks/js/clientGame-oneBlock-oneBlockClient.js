export const id = 27;
export const ids = [27];
export const modules = {
  13025: (FF, LF, yF) => {
    yF.d(LF, {
      A: () => AF,
      C: () => GF,
      G: () => RF,
      J: () => qF,
      K: () => gF,
      L: () => eF,
      O: () => kF,
      S: () => JF,
      d: () => aF,
      g: () => wF,
      h: () => CF,
      j: () => QF,
      k: () => MF,
      o: () => NF,
      s: () => uF,
      u: () => HF,
      w: () => rF
    });
    var EF = yF(70),
      VF = yF(4973),
      UF = yF(4380),
      ZF = yF(22),
      pF = yF(6592);
    const uF = 8,
      HF = "InGameHeaderContainer",
      NF = "TopLeftStack",
      rF = `.${HF}, .${NF}`,
      AF = "TopRightElements",
      CF = "--InGameHeaderRowsHeight";

    function JF(FF, LF, yF) {
      const EF = new ResizeObserver((() => {
        const EF = `${FF.offsetHeight}px`;
        LF.style.getPropertyValue(yF) !== EF && LF.style.setProperty(yF, EF)
      }));
      return EF.observe(FF), () => {
        EF.disconnect(), LF.style.removeProperty(yF)
      }
    }
    const GF = "TopRightAlerts";

    function eF(FF) {
      const [LF] = (0, VF.b)(), [yF, UF] = (0, EF.useState)(!1);
      return (0, EF.useLayoutEffect)((() => {
        if (!FF) return;
        const LF = document.querySelector(rF),
          yF = document.querySelector(`.${AF}`),
          EF = () => {
            const EF = FF.getBoundingClientRect(),
              VF = LF ? LF.getBoundingClientRect().right : 0,
              ZF = yF ? yF.getBoundingClientRect().left : window.innerWidth,
              pF = EF.left < VF + uF,
              HF = EF.right > ZF - uF;
            UF(pF || HF)
          };
        EF();
        const VF = new ResizeObserver(EF);
        return VF.observe(FF), LF && VF.observe(LF), yF && VF.observe(yF), () => {
          VF.disconnect()
        }
      }), [FF, LF]), yF
    }
    const bF = `.InGameUi .${HF}, .InGameUi .${NF}`,
      vF = [bF, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      QF = `.InGameUi .${AF}`,
      MF = `${QF} .${pF.b}`,
      wF = "cornerPushed",
      aF = 1e3;

    function RF(FF, LF, yF) {
      for (const EF of yF) LF.includes(EF) || FF.observe(EF);
      for (const EF of LF) yF.includes(EF) || FF.unobserve(EF);
      return yF
    }

    function qF(FF, LF) {
      return fF(FF).some((FF => tF(FF, LF)))
    }

    function gF(FF, LF) {
      return fF(FF).some((FF => {
        var yF;
        return FF.getBoundingClientRect().bottom > LF.top && 0 !== (null === (yF = FF.closest(`.${pF.g}-exit`)) || void 0 === yF ? void 0 : yF.getBoundingClientRect().height) && tF(FF, LF)
      }))
    }

    function fF(FF) {
      return Array.from(FF.querySelectorAll(`:scope > .${pF.g} .NotificationToast`))
    }

    function tF(FF, LF) {
      const yF = FF.getBoundingClientRect(),
        EF = new DOMMatrixReadOnly(getComputedStyle(FF).transform).m41;
      return yF.width > 0 && LF.left < yF.right - EF + uF && LF.right > yF.left - EF - uF
    }
    const XF = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function kF(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF,
        yF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        VF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [pF, HF] = (0, EF.useState)(XF), NF = (0, EF.useRef)(null);
      return (0, EF.useLayoutEffect)((() => {
        if (!FF) return;
        const EF = new ResizeObserver((() => {
          JF()
        }));
        EF.observe(FF), LF && LF !== FF && EF.observe(LF);
        let pF = [],
          rF = null;

        function AF(FF, LF, yF) {
          HF((EF => EF.top === FF && EF.bottom === LF && EF.belowToasts === yF ? EF : {
            top: FF,
            bottom: LF,
            belowToasts: yF
          }))
        }

        function CF(FF) {
          var yF, EF;
          const VF = null !== (yF = null === LF || void 0 === LF || null === (EF = LF.offsetParent) || void 0 === EF ? void 0 : EF.getBoundingClientRect().top) && void 0 !== yF ? yF : 0;
          return Math.ceil(FF + uF / 2) - Math.round(VF)
        }

        function JF() {
          var LF;
          const UF = FF.getBoundingClientRect(),
            ZF = Math.ceil(UF.bottom),
            HF = function() {
              var FF, LF;
              const yF = vF.map((FF => document.querySelector(FF))).filter((FF => null !== FF));
              rF = VF ? document.querySelector(MF) : null;
              const UF = null === (FF = rF) || void 0 === FF ? void 0 : FF.closest(QF),
                ZF = null === (LF = rF) || void 0 === LF ? void 0 : LF.closest(`.${GF}`);
              return pF = RF(EF, pF, rF && UF && ZF ? [...yF, rF, UF, ZF] : yF), yF
            }(),
            NF = function(FF) {
              if (!rF) return null;
              const LF = rF.getBoundingClientRect();
              return LF.height <= 0 ? null : qF(rF, FF) ? CF(LF.bottom) : null
            }(UF),
            JF = HF.filter((FF => {
              const LF = FF.getBoundingClientRect();
              return LF.width > 0 && LF.height > 0 && UF.left < LF.right + uF && UF.right > LF.left - uF
            }));
          if (0 === JF.length && !yF) return void AF(null, ZF, NF);
          const eF = HF.find((FF => FF.matches(bF)));
          AF(CF(Math.max(null !== (LF = null === eF || void 0 === eF ? void 0 : eF.getBoundingClientRect().bottom) && void 0 !== LF ? LF : 0, ...JF.map((FF => FF.getBoundingClientRect().bottom)))), ZF, NF)
        }
        NF.current = JF;
        const eF = setInterval(JF, aF);
        JF(), window.addEventListener("resize", JF);
        const wF = (0, ZF.l)(UF.f, JF);
        return () => {
          NF.current = null, EF.disconnect(), clearInterval(eF), window.removeEventListener("resize", JF), wF()
        }
      }), [FF, LF, yF, VF]), (0, EF.useLayoutEffect)((() => {
        var FF;
        null === (FF = NF.current) || void 0 === FF || FF.call(NF)
      }), [pF.top, pF.belowToasts]), pF
    }
  },
  65283: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => uF,
      f: () => ZF,
      j: () => pF,
      l: () => HF,
      m: () => rF,
      q: () => AF,
      r: () => NF
    });
    const EF = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      VF = [0, 1, 2, 0, 2, 3],
      UF = [4, 5];

    function ZF(FF, LF, yF, EF, VF) {
      for (let ZF = 0; ZF < 6; ZF++) UF.includes(ZF) === VF && CF(FF, LF, yF, EF, ZF)
    }

    function pF(FF, LF, yF, EF) {
      for (let VF = 0; VF < 6; VF++) CF(FF, LF, yF, EF, VF)
    }

    function uF(FF, LF, yF, EF, VF) {
      for (let UF = 0; UF < 3; UF++) {
        const [ZF, uF] = [(UF + 1) % 3, (UF + 2) % 3];
        for (const HF of [-1, 1])
          for (const NF of [-1, 1]) {
            const rF = [yF[0], yF[1], yF[2]];
            rF[ZF] += HF * EF[ZF] / 2, rF[uF] += NF * EF[uF] / 2;
            const AF = [VF, VF, VF];
            AF[UF] = EF[UF] + VF, pF(FF, LF, rF, AF)
          }
      }
    }

    function HF(FF, LF, yF, UF, ZF) {
      for (let pF = 0; pF < 6; pF++)
        for (const uF of [0, 1]) {
          const [HF, NF, rF] = [uF + 2, uF + 1, (uF + 3) % 4], AF = FF.length / 3;
          for (const [LF, VF] of [
              [uF, NF],
              [HF, NF],
              [HF, rF],
              [uF, rF]
            ])
            for (let uF = 0; uF < 3; uF++) {
              const HF = EF[3 * (4 * pF + LF) + uF],
                NF = EF[3 * (4 * pF + VF) + uF];
              FF.push((HF + (NF - HF) * ZF) * UF / 2 + yF[uF])
            }
          for (const FF of VF) LF.push(AF + FF)
        }
    }

    function NF(FF, LF, yF) {
      const EF = [LF[0] - FF[0], LF[1] - FF[1], LF[2] - FF[2]],
        VF = [(FF[0] + LF[0]) / 2, (FF[1] + LF[1]) / 2, (FF[2] + LF[2]) / 2],
        UF = [];
      for (let ZF = 0; ZF < 3; ZF++) {
        const pF = (ZF + 1) % 3,
          uF = (ZF + 2) % 3;
        for (const HF of [FF[pF], LF[pF]])
          for (const NF of [FF[uF], LF[uF]]) {
            const FF = [0, 0, 0],
              LF = [yF, yF, yF];
            FF[ZF] = VF[ZF], LF[ZF] = EF[ZF] + yF, FF[pF] = HF, FF[uF] = NF, UF.push([FF, LF])
          }
      }
      return UF
    }

    function rF(FF, LF, yF) {
      const EF = LF[0][0],
        VF = [],
        UF = [];
      for (const [ZF, uF] of LF) pF(VF, UF, [ZF[0] - EF[0], ZF[1] - EF[1], ZF[2] - EF[2]], uF);
      return FF.createGameMesh({
        positions: VF,
        indices: UF
      }, yF, EF)
    }

    function AF(FF, LF, yF, EF) {
      const VF = [],
        UF = [];
      for (const [ZF, uF, HF, NF, rF, AF] of LF) pF(VF, UF, [NF + .5, rF + .5, AF + .5], [ZF, uF, HF]);
      return FF.createGameMesh({
        positions: VF,
        indices: UF
      }, yF, EF)
    }

    function CF(FF, LF, yF, UF, ZF) {
      let [pF, uF, HF] = yF, [NF, rF, AF] = UF;
      const CF = FF.length / 3;
      for (let VF = 4 * ZF; VF < 4 * ZF + 4; VF++) FF.push(EF[3 * VF] * NF / 2 + pF, EF[3 * VF + 1] * rF / 2 + uF, EF[3 * VF + 2] * AF / 2 + HF);
      for (const EF of VF) LF.push(CF + EF)
    }
  },
  65828: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      default: () => WF
    });
    var EF = yF(70),
      VF = yF(4263),
      UF = yF(65830);
    const ZF = [1, .62, .05],
      pF = [.35, .45, .55, .65, .55, .45].map((FF => ({
        size: .85,
        alpha: FF,
        crossed: !1
      })));
    class uF {
      constructor(FF) {
        this.api = FF, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new UF.m(FF)
      }
      Ir(FF) {
        this.cells = FF, this.shown = "", 0 === FF.length && this.meshes.dispose()
      }
      afterRender(FF) {
        if (0 === this.cells.length) return;
        this.pulseMs += FF;
        const LF = pF[Math.floor(this.pulseMs / 160) % pF.length],
          yF = new UF.l,
          EF = [];
        for (let UF = 0; UF < this.cells.length; UF += 3) {
          const [FF, VF, pF] = [this.cells[UF], this.cells[UF + 1], this.cells[UF + 2]];
          this.api.isBlockInLoadedChunk(FF, VF, pF) && 0 === this.api.getBlockId(FF, VF, pF) && (yF.add(FF, VF, pF, ZF, LF), EF.push(FF, VF, pF))
        }
        const VF = `${pF.indexOf(LF)}|${EF.join(",")}`;
        VF !== this.shown && (this.shown = VF, this.meshes.show(yF.toArray()))
      }
      dispose() {
        this.meshes.dispose(), this.cells = []
      }
    }
    var HF = yF(22),
      NF = yF(65466);
    const rF = "obQuestCardChanged",
      AF = "obBlockPop",
      CF = "obPhaseParty";
    class JF {
      constructor(FF) {
        this.getOneBlockPos = FF, this.card = ["none"], this.pointer = null, this.pending = null, this.holdTimeout = null
      }
      getCard() {
        return this.card
      }
      receiveCard(FF) {
        null === this.holdTimeout ? (this.card = FF, HF.j.Hr(rF, FF, !0), "task" === FF[0] && FF[4] && (this.holdTimeout = setTimeout((() => {
          this.holdTimeout = null;
          const FF = this.pending;
          this.pending = null, null !== FF && this.receiveCard(FF)
        }), 1e3))) : this.pending = FF
      }
      dispose() {
        null !== this.holdTimeout && (clearTimeout(this.holdTimeout), this.holdTimeout = null), this.pending = null
      }
      receivePop(FF) {
        HF.j.Hr(AF, FF, !0)
      }
      receiveParty(FF) {
        HF.j.Hr(CF, FF, !0)
      }
      setPointer(FF) {
        this.pointer = FF
      }
      afterRender(FF) {
        const LF = this.pointer;
        if (null === LF) return;
        const yF = this.getOneBlockPos(),
          EF = null === yF ? null : FF.projectWorldPosToViewport([yF[0] + .5, yF[1] + 1.9, yF[2] + .5]),
          VF = null !== EF && EF.x >= 0 && EF.x <= 100 && EF.y >= 0 && EF.y <= 100;
        (0, NF.d)(LF, !VF), VF && (0, NF.b)(LF, Math.round(100 * EF.x) / 100, Math.round(100 * EF.y) / 100)
      }
    }
    var GF = yF(2783),
      eF = yF(1920),
      bF = yF(1469),
      vF = yF(1343);
    let QF = 1;

    function MF() {
      const [FF, LF] = (0, EF.useState)([]), [yF, VF] = (0, EF.useState)(null);
      return (0, eF.f)(AF, (() => {
        const FF = {
          id: QF++,
          driftRem: 6 * (Math.random() - .5)
        };
        LF((LF => [...LF.slice(-4), FF])), setTimeout((() => {
          LF((LF => LF.filter((LF => LF.id !== FF.id))))
        }), 900)
      })), (0, eF.f)(CF, (FF => {
        VF({
          id: QF++,
          wire: FF
        })
      })), (0, vF.jsxs)(vF.Fragment, {
        children: [(0, vF.jsx)("div", {
          className: "OBBlockPops",
          children: FF.map((FF => (0, vF.jsx)("div", {
            className: "OBBlockPop",
            style: {
              "--ob-pop-drift": `${FF.driftRem}rem`
            },
            children: (0, vF.jsx)("span", {
              className: "OBBlockPopPlus",
              children: "+1"
            })
          }, FF.id)))
        }), null !== yF && (0, vF.jsx)(aF, {
          wire: yF.wire,
          onDone: () => {
            VF((FF => (null === FF || void 0 === FF ? void 0 : FF.id) === yF.id ? null : FF))
          }
        }, yF.id)]
      })
    }
    const wF = {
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

    function aF(FF) {
      let {
        wire: LF,
        onDone: yF
      } = FF;
      const {
        t: VF
      } = (0, bF.H)(), [UF, ZF, pF, uF] = LF, HF = Object.hasOwn(wF, UF) ? VF(wF[UF]) : UF, NF = (0, EF.useRef)(yF);
      return NF.current = yF, (0, EF.useEffect)((() => {
        const FF = setTimeout((() => {
          NF.current()
        }), 5200);
        return () => {
          clearTimeout(FF)
        }
      }), []), (0, vF.jsxs)("div", {
        className: "OBPhaseParty",
        role: "status",
        children: [(0, vF.jsx)("div", {
          className: "OBPhasePartyConfetti",
          children: Array.from({
            length: 26
          }, ((FF, LF) => (0, vF.jsx)("span", {
            style: {
              "--ob-confetti-x": 37 * LF % 100 + "%",
              "--ob-confetti-delay": LF % 7 * 90 + "ms",
              "--ob-confetti-spin": "" + (LF % 2 === 0 ? 1 : -1)
            }
          }, LF)))
        }), (0, vF.jsxs)("div", {
          className: "OBPhasePartyPanel",
          style: {
            "--ob-phase-colour": ZF
          },
          children: [(0, vF.jsx)("div", {
            className: "OBPhasePartyTitle",
            children: VF("oneblockGame:obPartyUnlocked", {
              phase: HF
            })
          }), pF.length > 0 && (0, vF.jsxs)("div", {
            className: "OBPhasePartyNew",
            children: [(0, vF.jsx)("span", {
              className: "OBPhasePartyNewLabel",
              children: VF("oneblockGame:obPartyNewBlocks")
            }), pF.map((FF => (0, vF.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, vF.jsx)(GF.d, {
                itemName: FF,
                amount: 1
              })
            }, FF)))]
          }), uF && (0, vF.jsxs)("div", {
            className: "OBPhasePartyGift",
            children: [(0, vF.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, vF.jsx)(GF.d, {
                itemName: "Chest",
                amount: 1
              })
            }), VF("oneblockGame:obPartyGift")]
          })]
        })]
      })
    }
    var RF = yF(1302),
      qF = yF.n(RF),
      gF = yF(13025);
    const fF = {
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

    function tF(FF) {
      let {
        hud: LF
      } = FF;
      const yF = (0, eF.g)(rF, LF.getCard());
      if ("none" === yF[0] || void 0 === fF[yF[1]]) return null;
      const [, EF, VF, UF, ZF, pF, uF, HF, NF, AF] = yF;
      return (0, vF.jsxs)(vF.Fragment, {
        children: [(0, vF.jsx)(XF, {
          task: fF[EF],
          progress: VF,
          goal: UF,
          completed: ZF,
          mineFirst: pF,
          pickBlockKey: AF,
          plains: "reach_plains" === EF ? null : {
            blocksMined: uF,
            plainsAt: HF
          },
          touch: NF
        }, EF), "mine_1" === EF && 0 === VF && !ZF && (0, vF.jsx)(PF, {
          hud: LF
        })]
      })
    }

    function XF(FF) {
      let {
        task: LF,
        progress: yF,
        goal: VF,
        completed: UF,
        mineFirst: ZF,
        pickBlockKey: pF,
        plains: uF,
        touch: HF
      } = FF;
      const {
        t: NF
      } = (0, bF.H)(), [rF, AF] = (0, EF.useState)(null), CF = (0, gF.L)(rF);
      let JF = NF(HF && LF.touchKey ? LF.touchKey : LF.key);
      return null !== pF ? JF = NF("oneblockGame:obPickABlock", {
        key: pF
      }) : ZF > 0 && (JF = NF("oneblockGame:obMineFirst", {
        count: ZF
      })), (0, vF.jsx)("div", {
        className: qF()("OBQuestCardContainer", {
          Below: CF
        }),
        children: (0, vF.jsxs)("div", {
          ref: AF,
          className: qF()("OBQuestCard", {
            Completed: UF,
            Short: ZF > 0 || null !== pF
          }),
          role: "status",
          children: [(0, vF.jsxs)("span", {
            className: "OBQuestCardIcon",
            children: [(0, vF.jsx)(GF.d, {
              itemName: LF.icon,
              amount: 1
            }), UF && (0, vF.jsx)("span", {
              className: "OBQuestCardTick"
            })]
          }), (0, vF.jsxs)("div", {
            className: "OBQuestCardBody",
            children: [(0, vF.jsx)("div", {
              className: "OBQuestCardLine SmallTextBold",
              children: JF
            }), VF > 1 && (0, vF.jsx)(kF, {
              className: "OBQuestCardTaskBar",
              progress: yF,
              goal: VF
            }), null !== uF && uF.blocksMined < uF.plainsAt && (0, vF.jsxs)("div", {
              className: "OBQuestCardPlains",
              children: [(0, vF.jsx)("span", {
                className: "OBQuestCardPlainsLabel",
                children: NF("oneblockGame:obCardPlainsIn", {
                  count: uF.plainsAt - uF.blocksMined
                })
              }), (0, vF.jsx)(kF, {
                className: "OBQuestCardPlainsBar",
                progress: uF.blocksMined,
                goal: uF.plainsAt,
                hideCount: !0
              })]
            })]
          }), UF && (0, vF.jsx)("span", {
            className: "OBQuestCardBurst"
          })]
        })
      })
    }

    function kF(FF) {
      let {
        className: LF,
        progress: yF,
        goal: EF,
        hideCount: VF = !1
      } = FF;
      const UF = Math.min(yF, EF);
      return (0, vF.jsxs)("div", {
        className: qF()("OBQuestCardBar", LF),
        children: [(0, vF.jsx)("div", {
          className: "OBQuestCardBarTrack",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": EF,
          "aria-valuenow": UF,
          children: (0, vF.jsx)("div", {
            className: "OBQuestCardBarFill",
            style: {
              transform: `scaleX(${EF>0?UF/EF:0})`
            }
          })
        }), !VF && (0, vF.jsxs)("span", {
          className: "OBQuestCardBarCount",
          children: [UF, "/", EF]
        })]
      })
    }

    function PF(FF) {
      let {
        hud: LF
      } = FF;
      return (0, vF.jsx)("div", {
        ref: FF => {
          LF.setPointer(FF)
        },
        className: "OBBlockPointer",
        hidden: !0,
        children: (0, vF.jsx)("span", {
          className: "OBBlockPointerArrow"
        })
      })
    }
    const nF = {
      Maverick: "Portal Config",
      "Bling Bling": "Bank",
      Fred: "Farmer",
      Spencer: "Painter's Guild",
      Lorenzo: "Monster Hunter's Guild",
      Gill: "Farmer's Guild",
      Wren: "Travelling Trader"
    };
    const IF = 6400;

    function DF(FF, LF) {
      const yF = Math.ceil((FF - 3200) / IF);
      if (yF !== Math.ceil((LF - 3200) / IF) || yF <= 0) return null;
      const EF = yF * IF + 6;
      return [EF, 10, EF]
    }
    const WF = function(FF, LF, yF, UF) {
      let ZF, {
          localPlayerId: pF
        } = UF,
        HF = [],
        NF = null,
        rF = null;
      const AF = new JF((() => {
        const FF = ZF.getPositionView(pF);
        return null === FF ? null : DF(FF[0], FF[2])
      }));
      return {
        onCreate: FF => {
          ZF = FF, NF = new uF(ZF), rF = (0, VF.N)((0, EF.createElement)(EF.Fragment, null, (0, EF.createElement)(tF, {
            hud: AF
          }), (0, EF.createElement)(MF)))
        },
        onClose: () => {
          var FF, LF;
          null === (FF = rF) || void 0 === FF || FF(), AF.dispose(), null === (LF = NF) || void 0 === LF || LF.dispose(), NF = null
        },
        onReceivedMessageFromServer: (FF, LF) => {
          if ("oneBlockNextBlocks" === FF) HF = LF.blocks.map((FF => ZF.blockNameToBlockId(FF)));
          else if ("obQuestCard" === FF) AF.receiveCard(LF);
          else if ("obGhostLedge" === FF) {
            var yF;
            null === (yF = NF) || void 0 === yF || yF.Ir(LF)
          } else "obBlockPop" === FF ? AF.receivePop(LF) : "obPhaseParty" === FF && AF.receiveParty(LF)
        },
        onAfterRender: (FF, LF) => {
          var yF;
          null === (yF = NF) || void 0 === yF || yF.afterRender(FF), AF.afterRender(LF)
        },
        Kr: () => {
          if (0 === HF.length) return;
          const FF = ZF.getPositionView(pF),
            LF = DF(FF[0], FF[2]);
          if (!LF) return;
          const [yF, EF, VF] = LF;
          if (ZF.isBlockInLoadedChunk(yF, EF, VF) && 0 === ZF.getBlockId(yF, EF, VF)) {
            const FF = HF.shift();
            ZF.setBlockId(yF, EF, VF, FF)
          }
        },
        onPlayerAltAction: (FF, LF, yF, EF, VF, UF) => {
          ! function(FF, LF, yF, EF) {
            if (!yF || "Mesh" !== FF.getEntityType(yF)) return !1;
            const VF = nF[FF.getEntityName(yF)];
            !!VF && FF.openShop(LF, EF, VF)
          }(ZF, FF, UF, !1)
        }
      }
    }
  },
  65830: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => pF,
      f: () => uF,
      h: () => ZF,
      l: () => HF,
      m: () => NF
    });
    var EF = yF(65836),
      VF = yF(65283);
    const UF = .35,
      ZF = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      pF = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      uF = [.95, .2, .15];
    class HF {
      constructor() {
        this.groups = []
      }
      add(FF, LF, yF, VF, UF) {
        let ZF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : EF.d;
        for (const EF of this.groups)
          if (AF(EF, VF, UF)) return EF.cells.push(FF, LF, yF), void EF.boxes.push(ZF);
        this.groups.push({
          rgb: VF,
          look: UF,
          cells: [FF, LF, yF],
          boxes: [ZF]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class NF {
      constructor(FF) {
        this.api = FF, this.shown = []
      }
      show(FF) {
        const LF = [];
        for (const yF of FF) {
          const FF = this.shown.findIndex((FF => {
            let {
              group: LF
            } = FF;
            return AF(LF, yF.rgb, yF.look) && CF(LF, yF)
          })); - 1 === FF ? LF.push(this.build(yF)) : (LF.push(this.shown[FF]), this.shown.splice(FF, 1))
        }
        this.dispose(), this.shown = LF
      }
      dispose() {
        for (const {
            meshes: FF
          }
          of this.shown)
          for (const LF of FF) this.api.disposeGameMesh(LF);
        this.shown = []
      }
      build(FF) {
        const {
          rgb: LF,
          look: yF,
          boxes: EF
        } = FF, ZF = [LF[0] + (1 - LF[0]) * UF, LF[1] + (1 - LF[1]) * UF, LF[2] + (1 - LF[2]) * UF], pF = [this.buildMesh(FF.cells, LF, yF.alpha, ((FF, LF, VF, UF) => {
          rF(FF, LF, VF, EF[UF], yF.size, !1)
        })), this.buildMesh(FF.cells, ZF, yF.alpha, ((FF, LF, VF, UF) => {
          rF(FF, LF, VF, EF[UF], yF.size, !0)
        }))];
        return yF.crossed && pF.push(this.buildMesh(FF.cells, LF, .9, ((FF, LF, EF) => {
          (0, VF.l)(FF, LF, EF, yF.size + .01, .12)
        }))), {
          group: FF,
          meshes: pF
        }
      }
      buildMesh(FF, LF, yF, EF) {
        const VF = [FF[0], FF[1], FF[2]],
          UF = [],
          ZF = [];
        for (let pF = 0; pF < FF.length; pF += 3) EF(UF, ZF, [FF[pF] - VF[0] + .5, FF[pF + 1] - VF[1] + .5, FF[pF + 2] - VF[2] + .5], pF / 3);
        return this.api.createGameMesh({
          positions: UF,
          indices: ZF
        }, {
          rgb: [LF[0], LF[1], LF[2]],
          alpha: yF
        }, VF)
      }
    }

    function rF(FF, LF, yF, EF, UF, ZF) {
      for (let pF = 0; pF < EF.length; pF += 6) {
        const uF = [0, 0, 0],
          HF = [0, 0, 0];
        for (let FF = 0; FF < 3; FF++) uF[FF] = yF[FF] + ((EF[pF + FF] + EF[pF + FF + 3]) / 2 - .5) * UF, HF[FF] = (EF[pF + FF + 3] - EF[pF + FF]) * UF;
        (0, VF.f)(FF, LF, uF, HF, ZF)
      }
    }

    function AF(FF, LF, yF) {
      return FF.rgb[0] === LF[0] && FF.rgb[1] === LF[1] && FF.rgb[2] === LF[2] && FF.look === yF
    }

    function CF(FF, LF) {
      if (FF.cells.length !== LF.cells.length) return !1;
      for (let yF = 0; yF < FF.cells.length; yF++)
        if (FF.cells[yF] !== LF.cells[yF]) return !1;
      return FF.boxes.every(((FF, yF) => FF === LF.boxes[yF]))
    }
  },
  65466: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => ZF,
      d: () => UF
    });
    const EF = new WeakMap;

    function VF(FF) {
      let LF = EF.get(FF);
      return LF || (LF = {
        hidden: FF.hidden,
        x: NaN,
        y: NaN
      }, EF.set(FF, LF)), LF
    }

    function UF(FF, LF) {
      const yF = VF(FF);
      yF.hidden !== LF && (yF.hidden = LF, FF.hidden = LF)
    }

    function ZF(FF, LF, yF) {
      const EF = VF(FF);
      EF.x === LF && EF.y === yF || (EF.x = LF, EF.y = yF, FF.style.translate = `${LF}vw ${yF}vh`)
    }
  },
  65836: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => ZF,
      h: () => rF
    });
    var EF = yF(9693),
      VF = yF(9720),
      UF = yF(9733);
    const ZF = [0, 0, 0, 1, 1, 1],
      pF = (0, VF.c)([
        [2, 0, 2, 6, 6, 6]
      ]),
      uF = (0, VF.c)([
        [3, 0, 3, 5, 5, 5]
      ]),
      HF = (0, VF.c)([
        [3, 3, 3, 5, 8, 5]
      ]),
      NF = [0, 1, 2, 3].map((FF => (0, VF.c)((0, VF.m)([
        [3, 2, 0, 5, 7, 3]
      ], FF))));

    function rF(FF) {
      const {
        aY: LF,
        model: yF,
        blockModel: VF,
        meta: rF
      } = EF.f[FF];
      return void 0 !== LF ? LF : "CentreCross" === yF ? pF : null !== VF && void 0 !== VF && VF.startsWith("torch") ? rF.halfblockPlacement === UF.b.side ? NF[rF.rot - 1] : rF.halfblockPlacement === UF.b.top ? HF : uF : ZF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);