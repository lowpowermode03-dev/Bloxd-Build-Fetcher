export const id = 27;
export const ids = [27];
export const modules = {
  66034: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => rK,
      c: () => XK,
      g: () => VK,
      h: () => QK,
      l: () => UK,
      m: () => vK,
      p: () => WK
    });
    const pK = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      aK = [0, 1, 2, 0, 2, 3],
      AK = [4, 5];

    function XK(KK, wK, iK, pK, aK) {
      for (let XK = 0; XK < 6; XK++) AK.includes(XK) === aK && sK(KK, wK, iK, pK, XK)
    }

    function VK(KK, wK, iK, pK) {
      for (let aK = 0; aK < 6; aK++) sK(KK, wK, iK, pK, aK)
    }

    function rK(KK, wK, iK, pK, aK) {
      for (let AK = 0; AK < 3; AK++) {
        const [XK, rK] = [(AK + 1) % 3, (AK + 2) % 3];
        for (const QK of [-1, 1])
          for (const WK of [-1, 1]) {
            const UK = [iK[0], iK[1], iK[2]];
            UK[XK] += QK * pK[XK] / 2, UK[rK] += WK * pK[rK] / 2;
            const vK = [aK, aK, aK];
            vK[AK] = pK[AK] + aK, VK(KK, wK, UK, vK)
          }
      }
    }

    function QK(KK, wK, iK, AK, XK) {
      for (let VK = 0; VK < 6; VK++)
        for (const rK of [0, 1]) {
          const [QK, WK, UK] = [rK + 2, rK + 1, (rK + 3) % 4], vK = KK.length / 3;
          for (const [wK, aK] of [
              [rK, WK],
              [QK, WK],
              [QK, UK],
              [rK, UK]
            ])
            for (let rK = 0; rK < 3; rK++) {
              const QK = pK[3 * (4 * VK + wK) + rK],
                WK = pK[3 * (4 * VK + aK) + rK];
              KK.push((QK + (WK - QK) * XK) * AK / 2 + iK[rK])
            }
          for (const KK of aK) wK.push(vK + KK)
        }
    }

    function WK(KK, wK, iK) {
      const pK = [wK[0] - KK[0], wK[1] - KK[1], wK[2] - KK[2]],
        aK = [(KK[0] + wK[0]) / 2, (KK[1] + wK[1]) / 2, (KK[2] + wK[2]) / 2],
        AK = [];
      for (let XK = 0; XK < 3; XK++) {
        const VK = (XK + 1) % 3,
          rK = (XK + 2) % 3;
        for (const QK of [KK[VK], wK[VK]])
          for (const WK of [KK[rK], wK[rK]]) {
            const KK = [0, 0, 0],
              wK = [iK, iK, iK];
            KK[XK] = aK[XK], wK[XK] = pK[XK] + iK, KK[VK] = QK, KK[rK] = WK, AK.push([KK, wK])
          }
      }
      return AK
    }

    function UK(KK, wK, iK) {
      const pK = wK[0][0],
        aK = [],
        AK = [];
      for (const [XK, rK] of wK) VK(aK, AK, [XK[0] - pK[0], XK[1] - pK[1], XK[2] - pK[2]], rK);
      return KK.createGameMesh({
        positions: aK,
        indices: AK
      }, iK, pK)
    }

    function vK(KK, wK, iK, pK) {
      const aK = [],
        AK = [];
      for (const [XK, rK, QK, WK, UK, vK] of wK) VK(aK, AK, [WK + .5, UK + .5, vK + .5], [XK, rK, QK]);
      return KK.createGameMesh({
        positions: aK,
        indices: AK
      }, iK, pK)
    }

    function sK(KK, wK, iK, AK, XK) {
      let [VK, rK, QK] = iK, [WK, UK, vK] = AK;
      const sK = KK.length / 3;
      for (let aK = 4 * XK; aK < 4 * XK + 4; aK++) KK.push(pK[3 * aK] * WK / 2 + VK, pK[3 * aK + 1] * UK / 2 + rK, pK[3 * aK + 2] * vK / 2 + QK);
      for (const pK of aK) wK.push(sK + pK)
    }
  },
  66573: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      default: () => dK
    });
    var pK = iK(59),
      aK = iK(5036),
      AK = iK(66577);
    const XK = [1, .62, .05],
      VK = [.35, .45, .55, .65, .55, .45].map((KK => ({
        size: .85,
        alpha: KK,
        crossed: !1
      })));
    class rK {
      constructor(KK) {
        this.api = KK, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new AK.k(KK)
      }
      BU(KK) {
        this.cells = KK, this.shown = "", 0 === KK.length && this.meshes.dispose()
      }
      afterRender(KK) {
        if (0 === this.cells.length) return;
        this.pulseMs += KK;
        const wK = VK[Math.floor(this.pulseMs / 160) % VK.length],
          iK = new AK.i,
          pK = [];
        for (let AK = 0; AK < this.cells.length; AK += 3) {
          const [KK, aK, VK] = [this.cells[AK], this.cells[AK + 1], this.cells[AK + 2]];
          this.api.isBlockInLoadedChunk(KK, aK, VK) && 0 === this.api.getBlockId(KK, aK, VK) && (iK.add(KK, aK, VK, XK, wK), pK.push(KK, aK, VK))
        }
        const aK = `${VK.indexOf(wK)}|${pK.join(",")}`;
        aK !== this.shown && (this.shown = aK, this.meshes.show(iK.toArray()))
      }
      dispose() {
        this.meshes.dispose(), this.cells = []
      }
    }
    var QK = iK(29),
      WK = iK(66215);
    const UK = "obQuestCardChanged",
      vK = "obBlockPop",
      sK = "obPhaseParty";
    class jK {
      constructor(KK) {
        this.getOneBlockPos = KK, this.card = ["none"], this.pointer = null, this.pending = null, this.holdTimeout = null
      }
      getCard() {
        return this.card
      }
      receiveCard(KK) {
        null === this.holdTimeout ? (this.card = KK, QK.m.OU(UK, KK, !0), "task" === KK[0] && KK[4] && (this.holdTimeout = setTimeout((() => {
          this.holdTimeout = null;
          const KK = this.pending;
          this.pending = null, null !== KK && this.receiveCard(KK)
        }), 1e3))) : this.pending = KK
      }
      dispose() {
        null !== this.holdTimeout && (clearTimeout(this.holdTimeout), this.holdTimeout = null), this.pending = null
      }
      receivePop(KK) {
        QK.m.OU(vK, KK, !0)
      }
      receiveParty(KK) {
        QK.m.OU(sK, KK, !0)
      }
      setPointer(KK) {
        this.pointer = KK
      }
      afterRender(KK) {
        const wK = this.pointer;
        if (null === wK) return;
        const iK = this.getOneBlockPos(),
          pK = null === iK ? null : KK.projectWorldPosToViewport([iK[0] + .5, iK[1] + 1.9, iK[2] + .5]),
          aK = null !== pK && pK.x >= 0 && pK.x <= 100 && pK.y >= 0 && pK.y <= 100;
        (0, WK.f)(wK, !aK), aK && (0, WK.c)(wK, Math.round(100 * pK.x) / 100, Math.round(100 * pK.y) / 100)
      }
    }
    var tK = iK(2908),
      RK = iK(1966),
      cK = iK(1496),
      PK = iK(1368);
    let uK = 1;

    function YK() {
      const [KK, wK] = (0, pK.useState)([]), [iK, aK] = (0, pK.useState)(null);
      return (0, RK.f)(vK, (() => {
        const KK = {
          id: uK++,
          driftRem: 6 * (Math.random() - .5)
        };
        wK((wK => [...wK.slice(-4), KK])), setTimeout((() => {
          wK((wK => wK.filter((wK => wK.id !== KK.id))))
        }), 900)
      })), (0, RK.f)(sK, (KK => {
        aK({
          id: uK++,
          wire: KK
        })
      })), (0, PK.jsxs)(PK.Fragment, {
        children: [(0, PK.jsx)("div", {
          className: "OBBlockPops",
          children: KK.map((KK => (0, PK.jsx)("div", {
            className: "OBBlockPop",
            style: {
              "--ob-pop-drift": `${KK.driftRem}rem`
            },
            children: (0, PK.jsx)("span", {
              className: "OBBlockPopPlus",
              children: "+1"
            })
          }, KK.id)))
        }), null !== iK && (0, PK.jsx)(gK, {
          wire: iK.wire,
          onDone: () => {
            aK((KK => (null === KK || void 0 === KK ? void 0 : KK.id) === iK.id ? null : KK))
          }
        }, iK.id)]
      })
    }
    const qK = {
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

    function gK(KK) {
      let {
        wire: wK,
        onDone: iK
      } = KK;
      const {
        t: aK
      } = (0, cK.C)(), [AK, XK, VK, rK] = wK, QK = Object.hasOwn(qK, AK) ? aK(qK[AK]) : AK, WK = (0, pK.useRef)(iK);
      return WK.current = iK, (0, pK.useEffect)((() => {
        const KK = setTimeout((() => {
          WK.current()
        }), 5200);
        return () => {
          clearTimeout(KK)
        }
      }), []), (0, PK.jsxs)("div", {
        className: "OBPhaseParty",
        role: "status",
        children: [(0, PK.jsx)("div", {
          className: "OBPhasePartyConfetti",
          children: Array.from({
            length: 26
          }, ((KK, wK) => (0, PK.jsx)("span", {
            style: {
              "--ob-confetti-x": 37 * wK % 100 + "%",
              "--ob-confetti-delay": wK % 7 * 90 + "ms",
              "--ob-confetti-spin": "" + (wK % 2 === 0 ? 1 : -1)
            }
          }, wK)))
        }), (0, PK.jsxs)("div", {
          className: "OBPhasePartyPanel",
          style: {
            "--ob-phase-colour": XK
          },
          children: [(0, PK.jsx)("div", {
            className: "OBPhasePartyTitle",
            children: aK("oneblockGame:obPartyUnlocked", {
              phase: QK
            })
          }), VK.length > 0 && (0, PK.jsxs)("div", {
            className: "OBPhasePartyNew",
            children: [(0, PK.jsx)("span", {
              className: "OBPhasePartyNewLabel",
              children: aK("oneblockGame:obPartyNewBlocks")
            }), VK.map((KK => (0, PK.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, PK.jsx)(tK.e, {
                itemName: KK,
                amount: 1
              })
            }, KK)))]
          }), rK && (0, PK.jsxs)("div", {
            className: "OBPhasePartyGift",
            children: [(0, PK.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, PK.jsx)(tK.e, {
                itemName: "Chest",
                amount: 1
              })
            }), aK("oneblockGame:obPartyGift")]
          })]
        })]
      })
    }
    var IK = iK(1340),
      LK = iK.n(IK),
      HK = iK(7335);
    const hK = {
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

    function NK(KK) {
      let {
        hud: wK
      } = KK;
      const iK = (0, RK.i)(UK, wK.getCard());
      if ("none" === iK[0] || void 0 === hK[iK[1]]) return null;
      const [, pK, aK, AK, XK, VK, rK, QK, WK, vK] = iK;
      return (0, PK.jsxs)(PK.Fragment, {
        children: [(0, PK.jsx)(bK, {
          task: hK[pK],
          progress: aK,
          goal: AK,
          completed: XK,
          mineFirst: VK,
          pickBlockKey: vK,
          plains: "reach_plains" === pK ? null : {
            blocksMined: rK,
            plainsAt: QK
          },
          touch: WK
        }, pK), "mine_1" === pK && 0 === aK && !XK && (0, PK.jsx)(DK, {
          hud: wK
        })]
      })
    }

    function bK(KK) {
      let {
        task: wK,
        progress: iK,
        goal: aK,
        completed: AK,
        mineFirst: XK,
        pickBlockKey: VK,
        plains: rK,
        touch: QK
      } = KK;
      const {
        t: WK
      } = (0, cK.C)(), [UK, vK] = (0, pK.useState)(null), sK = (0, HK._)(UK);
      let jK = WK(QK && wK.touchKey ? wK.touchKey : wK.key);
      return null !== VK ? jK = WK("oneblockGame:obPickABlock", {
        key: VK
      }) : XK > 0 && (jK = WK("oneblockGame:obMineFirst", {
        count: XK
      })), (0, PK.jsx)("div", {
        className: LK()("OBQuestCardContainer", {
          Below: sK
        }),
        children: (0, PK.jsxs)("div", {
          ref: vK,
          className: LK()("OBQuestCard", {
            Completed: AK,
            Short: XK > 0 || null !== VK
          }),
          role: "status",
          children: [(0, PK.jsxs)("span", {
            className: "OBQuestCardIcon",
            children: [(0, PK.jsx)(tK.e, {
              itemName: wK.icon,
              amount: 1
            }), AK && (0, PK.jsx)("span", {
              className: "OBQuestCardTick"
            })]
          }), (0, PK.jsxs)("div", {
            className: "OBQuestCardBody",
            children: [(0, PK.jsx)("div", {
              className: "OBQuestCardLine SmallTextBold",
              children: jK
            }), aK > 1 && (0, PK.jsx)(CK, {
              className: "OBQuestCardTaskBar",
              progress: iK,
              goal: aK
            }), null !== rK && rK.blocksMined < rK.plainsAt && (0, PK.jsxs)("div", {
              className: "OBQuestCardPlains",
              children: [(0, PK.jsx)("span", {
                className: "OBQuestCardPlainsLabel",
                children: WK("oneblockGame:obCardPlainsIn", {
                  count: rK.plainsAt - rK.blocksMined
                })
              }), (0, PK.jsx)(CK, {
                className: "OBQuestCardPlainsBar",
                progress: rK.blocksMined,
                goal: rK.plainsAt,
                hideCount: !0
              })]
            })]
          }), AK && (0, PK.jsx)("span", {
            className: "OBQuestCardBurst"
          })]
        })
      })
    }

    function CK(KK) {
      let {
        className: wK,
        progress: iK,
        goal: pK,
        hideCount: aK = !1
      } = KK;
      const AK = Math.min(iK, pK);
      return (0, PK.jsxs)("div", {
        className: LK()("OBQuestCardBar", wK),
        children: [(0, PK.jsx)("div", {
          className: "OBQuestCardBarTrack",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": pK,
          "aria-valuenow": AK,
          children: (0, PK.jsx)("div", {
            className: "OBQuestCardBarFill",
            style: {
              transform: `scaleX(${pK>0?AK/pK:0})`
            }
          })
        }), !aK && (0, PK.jsxs)("span", {
          className: "OBQuestCardBarCount",
          children: [AK, "/", pK]
        })]
      })
    }

    function DK(KK) {
      let {
        hud: wK
      } = KK;
      return (0, PK.jsx)("div", {
        ref: KK => {
          wK.setPointer(KK)
        },
        className: "OBBlockPointer",
        hidden: !0,
        children: (0, PK.jsx)("span", {
          className: "OBBlockPointerArrow"
        })
      })
    }
    const JK = {
      Maverick: "Portal Config",
      "Bling Bling": "Bank",
      Fred: "Farmer",
      Spencer: "Painter's Guild",
      Lorenzo: "Monster Hunter's Guild",
      Gill: "Farmer's Guild",
      Wren: "Travelling Trader"
    };
    const MK = 6400;

    function OK(KK, wK) {
      const iK = Math.ceil((KK - 3200) / MK);
      if (iK !== Math.ceil((wK - 3200) / MK) || iK <= 0) return null;
      const pK = iK * MK + 6;
      return [pK, 10, pK]
    }
    const dK = function(KK, wK, iK, AK) {
      let XK, {
          localPlayerId: VK
        } = AK,
        QK = [],
        WK = null,
        UK = null;
      const vK = new jK((() => {
        const KK = XK.getPositionView(VK);
        return null === KK ? null : OK(KK[0], KK[2])
      }));
      return {
        onCreate: KK => {
          XK = KK, WK = new rK(XK), UK = (0, aK.R)((0, pK.createElement)(pK.Fragment, null, (0, pK.createElement)(NK, {
            hud: vK
          }), (0, pK.createElement)(YK)))
        },
        onClose: () => {
          var KK, wK;
          null === (KK = UK) || void 0 === KK || KK(), vK.dispose(), null === (wK = WK) || void 0 === wK || wK.dispose(), WK = null
        },
        onReceivedMessageFromServer: (KK, wK) => {
          if ("oneBlockNextBlocks" === KK) QK = wK.blocks.map((KK => XK.blockNameToBlockId(KK)));
          else if ("obQuestCard" === KK) vK.receiveCard(wK);
          else if ("obGhostLedge" === KK) {
            var iK;
            null === (iK = WK) || void 0 === iK || iK.BU(wK)
          } else "obBlockPop" === KK ? vK.receivePop(wK) : "obPhaseParty" === KK && vK.receiveParty(wK)
        },
        onAfterRender: (KK, wK) => {
          var iK;
          null === (iK = WK) || void 0 === iK || iK.afterRender(KK), vK.afterRender(wK)
        },
        wv: () => {
          if (0 === QK.length) return;
          const KK = XK.getPositionView(VK),
            wK = OK(KK[0], KK[2]);
          if (!wK) return;
          const [iK, pK, aK] = wK;
          if (XK.isBlockInLoadedChunk(iK, pK, aK) && 0 === XK.getBlockId(iK, pK, aK)) {
            const KK = QK.shift();
            XK.setBlockId(iK, pK, aK, KK)
          }
        },
        onPlayerAltAction: (KK, wK, iK, pK, aK, AK) => {
          ! function(KK, wK, iK, pK) {
            if (!iK || "Mesh" !== KK.getEntityType(iK)) return !1;
            const aK = JK[KK.getEntityName(iK)];
            !!aK && KK.openShop(wK, pK, aK)
          }(XK, KK, AK, !1)
        }
      }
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
  66215: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => XK,
      f: () => AK
    });
    const pK = new WeakMap;

    function aK(KK) {
      let wK = pK.get(KK);
      return wK || (wK = {
        hidden: KK.hidden,
        x: NaN,
        y: NaN
      }, pK.set(KK, wK)), wK
    }

    function AK(KK, wK) {
      const iK = aK(KK);
      iK.hidden !== wK && (iK.hidden = wK, KK.hidden = wK)
    }

    function XK(KK, wK, iK) {
      const pK = aK(KK);
      pK.x === wK && pK.y === iK || (pK.x = wK, pK.y = iK, KK.style.translate = `${wK}vw ${iK}vh`)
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
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);