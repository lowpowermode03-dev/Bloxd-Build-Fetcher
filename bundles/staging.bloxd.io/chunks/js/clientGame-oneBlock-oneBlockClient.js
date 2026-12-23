export const id = 27;
export const ids = [27];
export const modules = {
  65217: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => yV,
      g: () => fV,
      j: () => KV,
      l: () => IV,
      m: () => XV,
      p: () => MV,
      r: () => dV
    });
    const kV = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      iV = [0, 1, 2, 0, 2, 3],
      lV = [4, 5];

    function fV(VV, GV, FV, kV, iV) {
      for (let fV = 0; fV < 6; fV++) lV.includes(fV) === iV && LV(VV, GV, FV, kV, fV)
    }

    function KV(VV, GV, FV, kV) {
      for (let iV = 0; iV < 6; iV++) LV(VV, GV, FV, kV, iV)
    }

    function yV(VV, GV, FV, kV, iV) {
      for (let lV = 0; lV < 3; lV++) {
        const [fV, yV] = [(lV + 1) % 3, (lV + 2) % 3];
        for (const IV of [-1, 1])
          for (const dV of [-1, 1]) {
            const XV = [FV[0], FV[1], FV[2]];
            XV[fV] += IV * kV[fV] / 2, XV[yV] += dV * kV[yV] / 2;
            const MV = [iV, iV, iV];
            MV[lV] = kV[lV] + iV, KV(VV, GV, XV, MV)
          }
      }
    }

    function IV(VV, GV, FV, lV, fV) {
      for (let KV = 0; KV < 6; KV++)
        for (const yV of [0, 1]) {
          const [IV, dV, XV] = [yV + 2, yV + 1, (yV + 3) % 4], MV = VV.length / 3;
          for (const [GV, iV] of [
              [yV, dV],
              [IV, dV],
              [IV, XV],
              [yV, XV]
            ])
            for (let yV = 0; yV < 3; yV++) {
              const IV = kV[3 * (4 * KV + GV) + yV],
                dV = kV[3 * (4 * KV + iV) + yV];
              VV.push((IV + (dV - IV) * fV) * lV / 2 + FV[yV])
            }
          for (const VV of iV) GV.push(MV + VV)
        }
    }

    function dV(VV, GV, FV) {
      const kV = [GV[0] - VV[0], GV[1] - VV[1], GV[2] - VV[2]],
        iV = [(VV[0] + GV[0]) / 2, (VV[1] + GV[1]) / 2, (VV[2] + GV[2]) / 2],
        lV = [];
      for (let fV = 0; fV < 3; fV++) {
        const KV = (fV + 1) % 3,
          yV = (fV + 2) % 3;
        for (const IV of [VV[KV], GV[KV]])
          for (const dV of [VV[yV], GV[yV]]) {
            const VV = [0, 0, 0],
              GV = [FV, FV, FV];
            VV[fV] = iV[fV], GV[fV] = kV[fV] + FV, VV[KV] = IV, VV[yV] = dV, lV.push([VV, GV])
          }
      }
      return lV
    }

    function XV(VV, GV, FV) {
      const kV = GV[0][0],
        iV = [],
        lV = [];
      for (const [fV, yV] of GV) KV(iV, lV, [fV[0] - kV[0], fV[1] - kV[1], fV[2] - kV[2]], yV);
      return VV.createGameMesh({
        positions: iV,
        indices: lV
      }, FV, kV)
    }

    function MV(VV, GV, FV, kV) {
      const iV = [],
        lV = [];
      for (const [fV, yV, IV, dV, XV, MV] of GV) KV(iV, lV, [dV + .5, XV + .5, MV + .5], [fV, yV, IV]);
      return VV.createGameMesh({
        positions: iV,
        indices: lV
      }, FV, kV)
    }

    function LV(VV, GV, FV, lV, fV) {
      let [KV, yV, IV] = FV, [dV, XV, MV] = lV;
      const LV = VV.length / 3;
      for (let iV = 4 * fV; iV < 4 * fV + 4; iV++) VV.push(kV[3 * iV] * dV / 2 + KV, kV[3 * iV + 1] * XV / 2 + yV, kV[3 * iV + 2] * MV / 2 + IV);
      for (const kV of iV) GV.push(LV + kV)
    }
  },
  65742: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      default: () => JV
    });
    var kV = FV(76),
      iV = FV(4327),
      lV = FV(65748);
    const fV = [1, .62, .05],
      KV = [.35, .45, .55, .65, .55, .45].map((VV => ({
        size: .85,
        alpha: VV,
        crossed: !1
      })));
    class yV {
      constructor(VV) {
        this.api = VV, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new lV.o(VV)
      }
      WX(VV) {
        this.cells = VV, this.shown = "", 0 === VV.length && this.meshes.dispose()
      }
      afterRender(VV) {
        if (0 === this.cells.length) return;
        this.pulseMs += VV;
        const GV = KV[Math.floor(this.pulseMs / 160) % KV.length],
          FV = new lV.n,
          kV = [];
        for (let lV = 0; lV < this.cells.length; lV += 3) {
          const [VV, iV, KV] = [this.cells[lV], this.cells[lV + 1], this.cells[lV + 2]];
          this.api.isBlockInLoadedChunk(VV, iV, KV) && 0 === this.api.getBlockId(VV, iV, KV) && (FV.add(VV, iV, KV, fV, GV), kV.push(VV, iV, KV))
        }
        const iV = `${KV.indexOf(GV)}|${kV.join(",")}`;
        iV !== this.shown && (this.shown = iV, this.meshes.show(FV.toArray()))
      }
      dispose() {
        this.meshes.dispose(), this.cells = []
      }
    }
    var IV = FV(27),
      dV = FV(65374);
    const XV = "obQuestCardChanged",
      MV = "obBlockPop",
      LV = "obPhaseParty";
    class jV {
      constructor(VV) {
        this.getOneBlockPos = VV, this.card = ["none"], this.pointer = null, this.pending = null, this.holdTimeout = null
      }
      getCard() {
        return this.card
      }
      receiveCard(VV) {
        null === this.holdTimeout ? (this.card = VV, IV.i.wX(XV, VV, !0), "task" === VV[0] && VV[4] && (this.holdTimeout = setTimeout((() => {
          this.holdTimeout = null;
          const VV = this.pending;
          this.pending = null, null !== VV && this.receiveCard(VV)
        }), 1e3))) : this.pending = VV
      }
      dispose() {
        null !== this.holdTimeout && (clearTimeout(this.holdTimeout), this.holdTimeout = null), this.pending = null
      }
      receivePop(VV) {
        IV.i.wX(MV, VV, !0)
      }
      receiveParty(VV) {
        IV.i.wX(LV, VV, !0)
      }
      setPointer(VV) {
        this.pointer = VV
      }
      afterRender(VV) {
        const GV = this.pointer;
        if (null === GV) return;
        const FV = this.getOneBlockPos(),
          kV = null === FV ? null : VV.projectWorldPosToViewport([FV[0] + .5, FV[1] + 1.9, FV[2] + .5]),
          iV = null !== kV && kV.x >= 0 && kV.x <= 100 && kV.y >= 0 && kV.y <= 100;
        (0, dV.f)(GV, !iV), iV && (0, dV.e)(GV, Math.round(100 * kV.x) / 100, Math.round(100 * kV.y) / 100)
      }
    }
    var RV = FV(2812),
      eV = FV(1966),
      gV = FV(1565),
      YV = FV(1444);
    let wV = 1;

    function oV() {
      const [VV, GV] = (0, kV.useState)([]), [FV, iV] = (0, kV.useState)(null);
      return (0, eV.d)(MV, (() => {
        const VV = {
          id: wV++,
          driftRem: 6 * (Math.random() - .5)
        };
        GV((GV => [...GV.slice(-4), VV])), setTimeout((() => {
          GV((GV => GV.filter((GV => GV.id !== VV.id))))
        }), 900)
      })), (0, eV.d)(LV, (VV => {
        iV({
          id: wV++,
          wire: VV
        })
      })), (0, YV.jsxs)(YV.Fragment, {
        children: [(0, YV.jsx)("div", {
          className: "OBBlockPops",
          children: VV.map((VV => (0, YV.jsx)("div", {
            className: "OBBlockPop",
            style: {
              "--ob-pop-drift": `${VV.driftRem}rem`
            },
            children: (0, YV.jsx)("span", {
              className: "OBBlockPopPlus",
              children: "+1"
            })
          }, VV.id)))
        }), null !== FV && (0, YV.jsx)(tV, {
          wire: FV.wire,
          onDone: () => {
            iV((VV => (null === VV || void 0 === VV ? void 0 : VV.id) === FV.id ? null : VV))
          }
        }, FV.id)]
      })
    }
    const OV = {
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

    function tV(VV) {
      let {
        wire: GV,
        onDone: FV
      } = VV;
      const {
        t: iV
      } = (0, gV.D)(), [lV, fV, KV, yV] = GV, IV = Object.hasOwn(OV, lV) ? iV(OV[lV]) : lV, dV = (0, kV.useRef)(FV);
      return dV.current = FV, (0, kV.useEffect)((() => {
        const VV = setTimeout((() => {
          dV.current()
        }), 5200);
        return () => {
          clearTimeout(VV)
        }
      }), []), (0, YV.jsxs)("div", {
        className: "OBPhaseParty",
        role: "status",
        children: [(0, YV.jsx)("div", {
          className: "OBPhasePartyConfetti",
          children: Array.from({
            length: 26
          }, ((VV, GV) => (0, YV.jsx)("span", {
            style: {
              "--ob-confetti-x": 37 * GV % 100 + "%",
              "--ob-confetti-delay": GV % 7 * 90 + "ms",
              "--ob-confetti-spin": "" + (GV % 2 === 0 ? 1 : -1)
            }
          }, GV)))
        }), (0, YV.jsxs)("div", {
          className: "OBPhasePartyPanel",
          style: {
            "--ob-phase-colour": fV
          },
          children: [(0, YV.jsx)("div", {
            className: "OBPhasePartyTitle",
            children: iV("oneblockGame:obPartyUnlocked", {
              phase: IV
            })
          }), KV.length > 0 && (0, YV.jsxs)("div", {
            className: "OBPhasePartyNew",
            children: [(0, YV.jsx)("span", {
              className: "OBPhasePartyNewLabel",
              children: iV("oneblockGame:obPartyNewBlocks")
            }), KV.map((VV => (0, YV.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, YV.jsx)(RV.e, {
                itemName: VV,
                amount: 1
              })
            }, VV)))]
          }), yV && (0, YV.jsxs)("div", {
            className: "OBPhasePartyGift",
            children: [(0, YV.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, YV.jsx)(RV.e, {
                itemName: "Chest",
                amount: 1
              })
            }), iV("oneblockGame:obPartyGift")]
          })]
        })]
      })
    }
    var qV = FV(1414),
      AV = FV.n(qV),
      TV = FV(6669);
    const cV = {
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

    function pV(VV) {
      let {
        hud: GV
      } = VV;
      const FV = (0, eV.f)(XV, GV.getCard());
      if ("none" === FV[0] || void 0 === cV[FV[1]]) return null;
      const [, kV, iV, lV, fV, KV, yV, IV, dV, MV] = FV;
      return (0, YV.jsxs)(YV.Fragment, {
        children: [(0, YV.jsx)(aV, {
          task: cV[kV],
          progress: iV,
          goal: lV,
          completed: fV,
          mineFirst: KV,
          pickBlockKey: MV,
          plains: "reach_plains" === kV ? null : {
            blocksMined: yV,
            plainsAt: IV
          },
          touch: dV
        }, kV), "mine_1" === kV && 0 === iV && !fV && (0, YV.jsx)(mV, {
          hud: GV
        })]
      })
    }

    function aV(VV) {
      let {
        task: GV,
        progress: FV,
        goal: iV,
        completed: lV,
        mineFirst: fV,
        pickBlockKey: KV,
        plains: yV,
        touch: IV
      } = VV;
      const {
        t: dV
      } = (0, gV.D)(), [XV, MV] = (0, kV.useState)(null), LV = (0, TV.F)(XV);
      let jV = dV(IV && GV.touchKey ? GV.touchKey : GV.key);
      return null !== KV ? jV = dV("oneblockGame:obPickABlock", {
        key: KV
      }) : fV > 0 && (jV = dV("oneblockGame:obMineFirst", {
        count: fV
      })), (0, YV.jsx)("div", {
        className: AV()("OBQuestCardContainer", {
          Below: LV
        }),
        children: (0, YV.jsxs)("div", {
          ref: MV,
          className: AV()("OBQuestCard", {
            Completed: lV,
            Short: fV > 0 || null !== KV
          }),
          role: "status",
          children: [(0, YV.jsxs)("span", {
            className: "OBQuestCardIcon",
            children: [(0, YV.jsx)(RV.e, {
              itemName: GV.icon,
              amount: 1
            }), lV && (0, YV.jsx)("span", {
              className: "OBQuestCardTick"
            })]
          }), (0, YV.jsxs)("div", {
            className: "OBQuestCardBody",
            children: [(0, YV.jsx)("div", {
              className: "OBQuestCardLine SmallTextBold",
              children: jV
            }), iV > 1 && (0, YV.jsx)(BV, {
              className: "OBQuestCardTaskBar",
              progress: FV,
              goal: iV
            }), null !== yV && yV.blocksMined < yV.plainsAt && (0, YV.jsxs)("div", {
              className: "OBQuestCardPlains",
              children: [(0, YV.jsx)("span", {
                className: "OBQuestCardPlainsLabel",
                children: dV("oneblockGame:obCardPlainsIn", {
                  count: yV.plainsAt - yV.blocksMined
                })
              }), (0, YV.jsx)(BV, {
                className: "OBQuestCardPlainsBar",
                progress: yV.blocksMined,
                goal: yV.plainsAt,
                hideCount: !0
              })]
            })]
          }), lV && (0, YV.jsx)("span", {
            className: "OBQuestCardBurst"
          })]
        })
      })
    }

    function BV(VV) {
      let {
        className: GV,
        progress: FV,
        goal: kV,
        hideCount: iV = !1
      } = VV;
      const lV = Math.min(FV, kV);
      return (0, YV.jsxs)("div", {
        className: AV()("OBQuestCardBar", GV),
        children: [(0, YV.jsx)("div", {
          className: "OBQuestCardBarTrack",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": kV,
          "aria-valuenow": lV,
          children: (0, YV.jsx)("div", {
            className: "OBQuestCardBarFill",
            style: {
              transform: `scaleX(${kV>0?lV/kV:0})`
            }
          })
        }), !iV && (0, YV.jsxs)("span", {
          className: "OBQuestCardBarCount",
          children: [lV, "/", kV]
        })]
      })
    }

    function mV(VV) {
      let {
        hud: GV
      } = VV;
      return (0, YV.jsx)("div", {
        ref: VV => {
          GV.setPointer(VV)
        },
        className: "OBBlockPointer",
        hidden: !0,
        children: (0, YV.jsx)("span", {
          className: "OBBlockPointerArrow"
        })
      })
    }
    const DV = {
      Maverick: "Portal Config",
      "Bling Bling": "Bank",
      Fred: "Farmer",
      Spencer: "Painter's Guild",
      Lorenzo: "Monster Hunter's Guild",
      Gill: "Farmer's Guild",
      Wren: "Travelling Trader"
    };
    const CV = 6400;

    function UV(VV, GV) {
      const FV = Math.ceil((VV - 3200) / CV);
      if (FV !== Math.ceil((GV - 3200) / CV) || FV <= 0) return null;
      const kV = FV * CV + 6;
      return [kV, 10, kV]
    }
    const JV = function(VV, GV, FV, lV) {
      let fV, {
          localPlayerId: KV
        } = lV,
        IV = [],
        dV = null,
        XV = null;
      const MV = new jV((() => {
        const VV = fV.getPositionView(KV);
        return null === VV ? null : UV(VV[0], VV[2])
      }));
      return {
        onCreate: VV => {
          fV = VV, dV = new yV(fV), XV = (0, iV.Q)((0, kV.createElement)(kV.Fragment, null, (0, kV.createElement)(pV, {
            hud: MV
          }), (0, kV.createElement)(oV)))
        },
        onClose: () => {
          var VV, GV;
          null === (VV = XV) || void 0 === VV || VV(), MV.dispose(), null === (GV = dV) || void 0 === GV || GV.dispose(), dV = null
        },
        onReceivedMessageFromServer: (VV, GV) => {
          if ("oneBlockNextBlocks" === VV) IV = GV.blocks.map((VV => fV.blockNameToBlockId(VV)));
          else if ("obQuestCard" === VV) MV.receiveCard(GV);
          else if ("obGhostLedge" === VV) {
            var FV;
            null === (FV = dV) || void 0 === FV || FV.WX(GV)
          } else "obBlockPop" === VV ? MV.receivePop(GV) : "obPhaseParty" === VV && MV.receiveParty(GV)
        },
        onAfterRender: (VV, GV) => {
          var FV;
          null === (FV = dV) || void 0 === FV || FV.afterRender(VV), MV.afterRender(GV)
        },
        PX: () => {
          if (0 === IV.length) return;
          const VV = fV.getPositionView(KV),
            GV = UV(VV[0], VV[2]);
          if (!GV) return;
          const [FV, kV, iV] = GV;
          if (fV.isBlockInLoadedChunk(FV, kV, iV) && 0 === fV.getBlockId(FV, kV, iV)) {
            const VV = IV.shift();
            fV.setBlockId(FV, kV, iV, VV)
          }
        },
        onPlayerAltAction: (VV, GV, FV, kV, iV, lV) => {
          ! function(VV, GV, FV, kV) {
            if (!FV || "Mesh" !== VV.getEntityType(FV)) return !1;
            const iV = DV[VV.getEntityName(FV)];
            !!iV && VV.openShop(GV, kV, iV)
          }(fV, VV, lV, !1)
        }
      }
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
  65374: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => fV,
      f: () => lV
    });
    const kV = new WeakMap;

    function iV(VV) {
      let GV = kV.get(VV);
      return GV || (GV = {
        hidden: VV.hidden,
        x: NaN,
        y: NaN
      }, kV.set(VV, GV)), GV
    }

    function lV(VV, GV) {
      const FV = iV(VV);
      FV.hidden !== GV && (FV.hidden = GV, VV.hidden = GV)
    }

    function fV(VV, GV, FV) {
      const kV = iV(VV);
      kV.x === GV && kV.y === FV || (kV.x = GV, kV.y = FV, VV.style.translate = `${GV}vw ${FV}vh`)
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
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);