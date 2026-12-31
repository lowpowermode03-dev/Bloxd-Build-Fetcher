export const id = 27;
export const ids = [27];
export const modules = {
  66608: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => sU,
      e: () => dU,
      f: () => HU,
      g: () => hU,
      i: () => vU,
      j: () => AU,
      l: () => DU
    });
    const EU = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      cU = [0, 1, 2, 0, 2, 3],
      XU = [4, 5];

    function dU(UU, pU, aU, EU, cU) {
      for (let dU = 0; dU < 6; dU++) XU.includes(dU) === cU && nU(UU, pU, aU, EU, dU)
    }

    function HU(UU, pU, aU, EU) {
      for (let cU = 0; cU < 6; cU++) nU(UU, pU, aU, EU, cU)
    }

    function sU(UU, pU, aU, EU, cU) {
      for (let XU = 0; XU < 3; XU++) {
        const [dU, sU] = [(XU + 1) % 3, (XU + 2) % 3];
        for (const hU of [-1, 1])
          for (const DU of [-1, 1]) {
            const vU = [aU[0], aU[1], aU[2]];
            vU[dU] += hU * EU[dU] / 2, vU[sU] += DU * EU[sU] / 2;
            const AU = [cU, cU, cU];
            AU[XU] = EU[XU] + cU, HU(UU, pU, vU, AU)
          }
      }
    }

    function hU(UU, pU, aU, XU, dU) {
      for (let HU = 0; HU < 6; HU++)
        for (const sU of [0, 1]) {
          const [hU, DU, vU] = [sU + 2, sU + 1, (sU + 3) % 4], AU = UU.length / 3;
          for (const [pU, cU] of [
              [sU, DU],
              [hU, DU],
              [hU, vU],
              [sU, vU]
            ])
            for (let sU = 0; sU < 3; sU++) {
              const hU = EU[3 * (4 * HU + pU) + sU],
                DU = EU[3 * (4 * HU + cU) + sU];
              UU.push((hU + (DU - hU) * dU) * XU / 2 + aU[sU])
            }
          for (const UU of cU) pU.push(AU + UU)
        }
    }

    function DU(UU, pU, aU) {
      const EU = [pU[0] - UU[0], pU[1] - UU[1], pU[2] - UU[2]],
        cU = [(UU[0] + pU[0]) / 2, (UU[1] + pU[1]) / 2, (UU[2] + pU[2]) / 2],
        XU = [];
      for (let dU = 0; dU < 3; dU++) {
        const HU = (dU + 1) % 3,
          sU = (dU + 2) % 3;
        for (const hU of [UU[HU], pU[HU]])
          for (const DU of [UU[sU], pU[sU]]) {
            const UU = [0, 0, 0],
              pU = [aU, aU, aU];
            UU[dU] = cU[dU], pU[dU] = EU[dU] + aU, UU[HU] = hU, UU[sU] = DU, XU.push([UU, pU])
          }
      }
      return XU
    }

    function vU(UU, pU, aU) {
      const EU = pU[0][0],
        cU = [],
        XU = [];
      for (const [dU, sU] of pU) HU(cU, XU, [dU[0] - EU[0], dU[1] - EU[1], dU[2] - EU[2]], sU);
      return UU.createGameMesh({
        positions: cU,
        indices: XU
      }, aU, EU)
    }

    function AU(UU, pU, aU, EU) {
      const cU = [],
        XU = [];
      for (const [dU, sU, hU, DU, vU, AU] of pU) HU(cU, XU, [DU + .5, vU + .5, AU + .5], [dU, sU, hU]);
      return UU.createGameMesh({
        positions: cU,
        indices: XU
      }, aU, EU)
    }

    function nU(UU, pU, aU, XU, dU) {
      let [HU, sU, hU] = aU, [DU, vU, AU] = XU;
      const nU = UU.length / 3;
      for (let cU = 4 * dU; cU < 4 * dU + 4; cU++) UU.push(EU[3 * cU] * DU / 2 + HU, EU[3 * cU + 1] * vU / 2 + sU, EU[3 * cU + 2] * AU / 2 + hU);
      for (const EU of cU) pU.push(nU + EU)
    }
  },
  67207: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      default: () => NU
    });
    var EU = aU(76),
      cU = aU(5128),
      XU = aU(67209);
    const dU = [1, .62, .05],
      HU = [.35, .45, .55, .65, .55, .45].map((UU => ({
        size: .85,
        alpha: UU,
        crossed: !1
      })));
    class sU {
      constructor(UU) {
        this.api = UU, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new XU.l(UU)
      }
      bA(UU) {
        this.cells = UU, this.shown = "", 0 === UU.length && this.meshes.dispose()
      }
      afterRender(UU) {
        if (0 === this.cells.length) return;
        this.pulseMs += UU;
        const pU = HU[Math.floor(this.pulseMs / 160) % HU.length],
          aU = new XU.j,
          EU = [];
        for (let XU = 0; XU < this.cells.length; XU += 3) {
          const [UU, cU, HU] = [this.cells[XU], this.cells[XU + 1], this.cells[XU + 2]];
          this.api.isBlockInLoadedChunk(UU, cU, HU) && 0 === this.api.getBlockId(UU, cU, HU) && (aU.add(UU, cU, HU, dU, pU), EU.push(UU, cU, HU))
        }
        const cU = `${HU.indexOf(pU)}|${EU.join(",")}`;
        cU !== this.shown && (this.shown = cU, this.meshes.show(aU.toArray()))
      }
      dispose() {
        this.meshes.dispose(), this.cells = []
      }
    }
    var hU = aU(31),
      DU = aU(66812);
    const vU = "obQuestCardChanged",
      AU = "obBlockPop",
      nU = "obPhaseParty";
    class MU {
      constructor(UU) {
        this.getOneBlockPos = UU, this.card = ["none"], this.pointer = null, this.pending = null, this.holdTimeout = null
      }
      getCard() {
        return this.card
      }
      receiveCard(UU) {
        null === this.holdTimeout ? (this.card = UU, hU.n.Ov(vU, UU, !0), "task" === UU[0] && UU[4] && (this.holdTimeout = setTimeout((() => {
          this.holdTimeout = null;
          const UU = this.pending;
          this.pending = null, null !== UU && this.receiveCard(UU)
        }), 1e3))) : this.pending = UU
      }
      dispose() {
        null !== this.holdTimeout && (clearTimeout(this.holdTimeout), this.holdTimeout = null), this.pending = null
      }
      receivePop(UU) {
        hU.n.Ov(AU, UU, !0)
      }
      receiveParty(UU) {
        hU.n.Ov(nU, UU, !0)
      }
      setPointer(UU) {
        this.pointer = UU
      }
      afterRender(UU) {
        const pU = this.pointer;
        if (null === pU) return;
        const aU = this.getOneBlockPos(),
          EU = null === aU ? null : UU.projectWorldPosToViewport([aU[0] + .5, aU[1] + 1.9, aU[2] + .5]),
          cU = null !== EU && EU.x >= 0 && EU.x <= 100 && EU.y >= 0 && EU.y <= 100;
        (0, DU.f)(pU, !cU), cU && (0, DU.d)(pU, Math.round(100 * EU.x) / 100, Math.round(100 * EU.y) / 100)
      }
    }
    var KU = aU(2926),
      VU = aU(2010),
      bU = aU(1609),
      CU = aU(1455);
    let rU = 1;

    function TU() {
      const [UU, pU] = (0, EU.useState)([]), [aU, cU] = (0, EU.useState)(null);
      return (0, VU.c)(AU, (() => {
        const UU = {
          id: rU++,
          driftRem: 6 * (Math.random() - .5)
        };
        pU((pU => [...pU.slice(-4), UU])), setTimeout((() => {
          pU((pU => pU.filter((pU => pU.id !== UU.id))))
        }), 900)
      })), (0, VU.c)(nU, (UU => {
        cU({
          id: rU++,
          wire: UU
        })
      })), (0, CU.jsxs)(CU.Fragment, {
        children: [(0, CU.jsx)("div", {
          className: "OBBlockPops",
          children: UU.map((UU => (0, CU.jsx)("div", {
            className: "OBBlockPop",
            style: {
              "--ob-pop-drift": `${UU.driftRem}rem`
            },
            children: (0, CU.jsx)("span", {
              className: "OBBlockPopPlus",
              children: "+1"
            })
          }, UU.id)))
        }), null !== aU && (0, CU.jsx)(WU, {
          wire: aU.wire,
          onDone: () => {
            cU((UU => (null === UU || void 0 === UU ? void 0 : UU.id) === aU.id ? null : UU))
          }
        }, aU.id)]
      })
    }
    const fU = {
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

    function WU(UU) {
      let {
        wire: pU,
        onDone: aU
      } = UU;
      const {
        t: cU
      } = (0, bU.J)(), [XU, dU, HU, sU] = pU, hU = Object.hasOwn(fU, XU) ? cU(fU[XU]) : XU, DU = (0, EU.useRef)(aU);
      return DU.current = aU, (0, EU.useEffect)((() => {
        const UU = setTimeout((() => {
          DU.current()
        }), 5200);
        return () => {
          clearTimeout(UU)
        }
      }), []), (0, CU.jsxs)("div", {
        className: "OBPhaseParty",
        role: "status",
        children: [(0, CU.jsx)("div", {
          className: "OBPhasePartyConfetti",
          children: Array.from({
            length: 26
          }, ((UU, pU) => (0, CU.jsx)("span", {
            style: {
              "--ob-confetti-x": 37 * pU % 100 + "%",
              "--ob-confetti-delay": pU % 7 * 90 + "ms",
              "--ob-confetti-spin": "" + (pU % 2 === 0 ? 1 : -1)
            }
          }, pU)))
        }), (0, CU.jsxs)("div", {
          className: "OBPhasePartyPanel",
          style: {
            "--ob-phase-colour": dU
          },
          children: [(0, CU.jsx)("div", {
            className: "OBPhasePartyTitle",
            children: cU("oneblockGame:obPartyUnlocked", {
              phase: hU
            })
          }), HU.length > 0 && (0, CU.jsxs)("div", {
            className: "OBPhasePartyNew",
            children: [(0, CU.jsx)("span", {
              className: "OBPhasePartyNewLabel",
              children: cU("oneblockGame:obPartyNewBlocks")
            }), HU.map((UU => (0, CU.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, CU.jsx)(KU.d, {
                itemName: UU,
                amount: 1
              })
            }, UU)))]
          }), sU && (0, CU.jsxs)("div", {
            className: "OBPhasePartyGift",
            children: [(0, CU.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, CU.jsx)(KU.d, {
                itemName: "Chest",
                amount: 1
              })
            }), cU("oneblockGame:obPartyGift")]
          })]
        })]
      })
    }
    var qU = aU(1423),
      lU = aU.n(qU),
      RU = aU(7462);
    const FU = {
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

    function PU(UU) {
      let {
        hud: pU
      } = UU;
      const aU = (0, VU.e)(vU, pU.getCard());
      if ("none" === aU[0] || void 0 === FU[aU[1]]) return null;
      const [, EU, cU, XU, dU, HU, sU, hU, DU, AU] = aU;
      return (0, CU.jsxs)(CU.Fragment, {
        children: [(0, CU.jsx)(IU, {
          task: FU[EU],
          progress: cU,
          goal: XU,
          completed: dU,
          mineFirst: HU,
          pickBlockKey: AU,
          plains: "reach_plains" === EU ? null : {
            blocksMined: sU,
            plainsAt: hU
          },
          touch: DU
        }, EU), "mine_1" === EU && 0 === cU && !dU && (0, CU.jsx)(xU, {
          hud: pU
        })]
      })
    }

    function IU(UU) {
      let {
        task: pU,
        progress: aU,
        goal: cU,
        completed: XU,
        mineFirst: dU,
        pickBlockKey: HU,
        plains: sU,
        touch: hU
      } = UU;
      const {
        t: DU
      } = (0, bU.J)(), [vU, AU] = (0, EU.useState)(null), nU = (0, RU.J)(vU);
      let MU = DU(hU && pU.touchKey ? pU.touchKey : pU.key);
      return null !== HU ? MU = DU("oneblockGame:obPickABlock", {
        key: HU
      }) : dU > 0 && (MU = DU("oneblockGame:obMineFirst", {
        count: dU
      })), (0, CU.jsx)("div", {
        className: lU()("OBQuestCardContainer", {
          Below: nU
        }),
        children: (0, CU.jsxs)("div", {
          ref: AU,
          className: lU()("OBQuestCard", {
            Completed: XU,
            Short: dU > 0 || null !== HU
          }),
          role: "status",
          children: [(0, CU.jsxs)("span", {
            className: "OBQuestCardIcon",
            children: [(0, CU.jsx)(KU.d, {
              itemName: pU.icon,
              amount: 1
            }), XU && (0, CU.jsx)("span", {
              className: "OBQuestCardTick"
            })]
          }), (0, CU.jsxs)("div", {
            className: "OBQuestCardBody",
            children: [(0, CU.jsx)("div", {
              className: "OBQuestCardLine SmallTextBold",
              children: MU
            }), cU > 1 && (0, CU.jsx)(ZU, {
              className: "OBQuestCardTaskBar",
              progress: aU,
              goal: cU
            }), null !== sU && sU.blocksMined < sU.plainsAt && (0, CU.jsxs)("div", {
              className: "OBQuestCardPlains",
              children: [(0, CU.jsx)("span", {
                className: "OBQuestCardPlainsLabel",
                children: DU("oneblockGame:obCardPlainsIn", {
                  count: sU.plainsAt - sU.blocksMined
                })
              }), (0, CU.jsx)(ZU, {
                className: "OBQuestCardPlainsBar",
                progress: sU.blocksMined,
                goal: sU.plainsAt,
                hideCount: !0
              })]
            })]
          }), XU && (0, CU.jsx)("span", {
            className: "OBQuestCardBurst"
          })]
        })
      })
    }

    function ZU(UU) {
      let {
        className: pU,
        progress: aU,
        goal: EU,
        hideCount: cU = !1
      } = UU;
      const XU = Math.min(aU, EU);
      return (0, CU.jsxs)("div", {
        className: lU()("OBQuestCardBar", pU),
        children: [(0, CU.jsx)("div", {
          className: "OBQuestCardBarTrack",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": EU,
          "aria-valuenow": XU,
          children: (0, CU.jsx)("div", {
            className: "OBQuestCardBarFill",
            style: {
              transform: `scaleX(${EU>0?XU/EU:0})`
            }
          })
        }), !cU && (0, CU.jsxs)("span", {
          className: "OBQuestCardBarCount",
          children: [XU, "/", EU]
        })]
      })
    }

    function xU(UU) {
      let {
        hud: pU
      } = UU;
      return (0, CU.jsx)("div", {
        ref: UU => {
          pU.setPointer(UU)
        },
        className: "OBBlockPointer",
        hidden: !0,
        children: (0, CU.jsx)("span", {
          className: "OBBlockPointerArrow"
        })
      })
    }
    const zU = {
      Maverick: "Portal Config",
      "Bling Bling": "Bank",
      Fred: "Farmer",
      Spencer: "Painter's Guild",
      Lorenzo: "Monster Hunter's Guild",
      Gill: "Farmer's Guild",
      Wren: "Travelling Trader"
    };

    function BU(UU, pU, aU, EU) {
      if (!aU || "Mesh" !== UU.getEntityType(aU)) return !1;
      const cU = zU[UU.getEntityName(aU)];
      return !!cU && (UU.openShop(pU, EU, cU), !0)
    }
    const uU = 6400;

    function YU(UU, pU) {
      const aU = Math.ceil((UU - 3200) / uU);
      if (aU !== Math.ceil((pU - 3200) / uU) || aU <= 0) return null;
      const EU = aU * uU + 6;
      return [EU, 10, EU]
    }
    const NU = function(UU, pU, aU, XU) {
      let dU, {
          localPlayerId: HU
        } = XU,
        hU = [],
        DU = null,
        vU = null;
      const AU = new MU((() => {
        const UU = dU.getPositionView(HU);
        return null === UU ? null : YU(UU[0], UU[2])
      }));
      return {
        onCreate: UU => {
          dU = UU, DU = new sU(dU), vU = (0, cU.R)((0, EU.createElement)(EU.Fragment, null, (0, EU.createElement)(PU, {
            hud: AU
          }), (0, EU.createElement)(TU)))
        },
        onClose: () => {
          var UU, pU;
          null === (UU = vU) || void 0 === UU || UU(), AU.dispose(), null === (pU = DU) || void 0 === pU || pU.dispose(), DU = null
        },
        onReceivedMessageFromServer: (UU, pU) => {
          if ("oneBlockNextBlocks" === UU) hU = pU.blocks.map((UU => dU.blockNameToBlockId(UU)));
          else if ("obQuestCard" === UU) AU.receiveCard(pU);
          else if ("obGhostLedge" === UU) {
            var aU;
            null === (aU = DU) || void 0 === aU || aU.bA(pU)
          } else "obBlockPop" === UU ? AU.receivePop(pU) : "obPhaseParty" === UU && AU.receiveParty(pU)
        },
        onAfterRender: (UU, pU) => {
          var aU;
          null === (aU = DU) || void 0 === aU || aU.afterRender(UU), AU.afterRender(pU)
        },
        rA: () => {
          if (0 === hU.length) return;
          const UU = dU.getPositionView(HU),
            pU = YU(UU[0], UU[2]);
          if (!pU) return;
          const [aU, EU, cU] = pU;
          if (dU.isBlockInLoadedChunk(aU, EU, cU) && 0 === dU.getBlockId(aU, EU, cU)) {
            const UU = hU.shift();
            dU.setBlockId(aU, EU, cU, UU)
          }
        },
        onPlayerAltAction: (UU, pU, aU, EU, cU, XU) => {
          BU(dU, UU, XU, !1)
        }
      }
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
  66812: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => dU,
      f: () => XU
    });
    const EU = new WeakMap;

    function cU(UU) {
      let pU = EU.get(UU);
      return pU || (pU = {
        hidden: UU.hidden,
        x: NaN,
        y: NaN
      }, EU.set(UU, pU)), pU
    }

    function XU(UU, pU) {
      const aU = cU(UU);
      aU.hidden !== pU && (aU.hidden = pU, UU.hidden = pU)
    }

    function dU(UU, pU, aU) {
      const EU = cU(UU);
      EU.x === pU && EU.y === aU || (EU.x = pU, EU.y = aU, UU.style.translate = `${pU}vw ${aU}vh`)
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
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);