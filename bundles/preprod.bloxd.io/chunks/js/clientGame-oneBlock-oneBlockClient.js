export const id = 27;
export const ids = [27];
export const modules = {
  66001: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => rZ,
      f: () => pZ,
      h: () => yZ,
      l: () => NZ,
      p: () => IZ,
      s: () => CZ,
      u: () => gZ
    });
    const aZ = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      sZ = [0, 1, 2, 0, 2, 3],
      GZ = [4, 5];

    function pZ(ZZ, fZ, QZ, aZ, sZ) {
      for (let pZ = 0; pZ < 6; pZ++) GZ.includes(pZ) === sZ && KZ(ZZ, fZ, QZ, aZ, pZ)
    }

    function yZ(ZZ, fZ, QZ, aZ) {
      for (let sZ = 0; sZ < 6; sZ++) KZ(ZZ, fZ, QZ, aZ, sZ)
    }

    function rZ(ZZ, fZ, QZ, aZ, sZ) {
      for (let GZ = 0; GZ < 3; GZ++) {
        const [pZ, rZ] = [(GZ + 1) % 3, (GZ + 2) % 3];
        for (const NZ of [-1, 1])
          for (const gZ of [-1, 1]) {
            const IZ = [QZ[0], QZ[1], QZ[2]];
            IZ[pZ] += NZ * aZ[pZ] / 2, IZ[rZ] += gZ * aZ[rZ] / 2;
            const CZ = [sZ, sZ, sZ];
            CZ[GZ] = aZ[GZ] + sZ, yZ(ZZ, fZ, IZ, CZ)
          }
      }
    }

    function NZ(ZZ, fZ, QZ, GZ, pZ) {
      for (let yZ = 0; yZ < 6; yZ++)
        for (const rZ of [0, 1]) {
          const [NZ, gZ, IZ] = [rZ + 2, rZ + 1, (rZ + 3) % 4], CZ = ZZ.length / 3;
          for (const [fZ, sZ] of [
              [rZ, gZ],
              [NZ, gZ],
              [NZ, IZ],
              [rZ, IZ]
            ])
            for (let rZ = 0; rZ < 3; rZ++) {
              const NZ = aZ[3 * (4 * yZ + fZ) + rZ],
                gZ = aZ[3 * (4 * yZ + sZ) + rZ];
              ZZ.push((NZ + (gZ - NZ) * pZ) * GZ / 2 + QZ[rZ])
            }
          for (const ZZ of sZ) fZ.push(CZ + ZZ)
        }
    }

    function gZ(ZZ, fZ, QZ) {
      const aZ = [fZ[0] - ZZ[0], fZ[1] - ZZ[1], fZ[2] - ZZ[2]],
        sZ = [(ZZ[0] + fZ[0]) / 2, (ZZ[1] + fZ[1]) / 2, (ZZ[2] + fZ[2]) / 2],
        GZ = [];
      for (let pZ = 0; pZ < 3; pZ++) {
        const yZ = (pZ + 1) % 3,
          rZ = (pZ + 2) % 3;
        for (const NZ of [ZZ[yZ], fZ[yZ]])
          for (const gZ of [ZZ[rZ], fZ[rZ]]) {
            const ZZ = [0, 0, 0],
              fZ = [QZ, QZ, QZ];
            ZZ[pZ] = sZ[pZ], fZ[pZ] = aZ[pZ] + QZ, ZZ[yZ] = NZ, ZZ[rZ] = gZ, GZ.push([ZZ, fZ])
          }
      }
      return GZ
    }

    function IZ(ZZ, fZ, QZ) {
      const aZ = fZ[0][0],
        sZ = [],
        GZ = [];
      for (const [pZ, rZ] of fZ) yZ(sZ, GZ, [pZ[0] - aZ[0], pZ[1] - aZ[1], pZ[2] - aZ[2]], rZ);
      return ZZ.createGameMesh({
        positions: sZ,
        indices: GZ
      }, QZ, aZ)
    }

    function CZ(ZZ, fZ, QZ, aZ) {
      const sZ = [],
        GZ = [];
      for (const [pZ, rZ, NZ, gZ, IZ, CZ] of fZ) yZ(sZ, GZ, [gZ + .5, IZ + .5, CZ + .5], [pZ, rZ, NZ]);
      return ZZ.createGameMesh({
        positions: sZ,
        indices: GZ
      }, QZ, aZ)
    }

    function KZ(ZZ, fZ, QZ, GZ, pZ) {
      let [yZ, rZ, NZ] = QZ, [gZ, IZ, CZ] = GZ;
      const KZ = ZZ.length / 3;
      for (let sZ = 4 * pZ; sZ < 4 * pZ + 4; sZ++) ZZ.push(aZ[3 * sZ] * gZ / 2 + yZ, aZ[3 * sZ + 1] * IZ / 2 + rZ, aZ[3 * sZ + 2] * CZ / 2 + NZ);
      for (const aZ of sZ) fZ.push(KZ + aZ)
    }
  },
  66584: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      default: () => iZ
    });
    var aZ = QZ(74),
      sZ = QZ(4607),
      GZ = QZ(66591);
    const pZ = [1, .62, .05],
      yZ = [.35, .45, .55, .65, .55, .45].map((ZZ => ({
        size: .85,
        alpha: ZZ,
        crossed: !1
      })));
    class rZ {
      constructor(ZZ) {
        this.api = ZZ, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new GZ.l(ZZ)
      }
      zC(ZZ) {
        this.cells = ZZ, this.shown = "", 0 === ZZ.length && this.meshes.dispose()
      }
      afterRender(ZZ) {
        if (0 === this.cells.length) return;
        this.pulseMs += ZZ;
        const fZ = yZ[Math.floor(this.pulseMs / 160) % yZ.length],
          QZ = new GZ.k,
          aZ = [];
        for (let GZ = 0; GZ < this.cells.length; GZ += 3) {
          const [ZZ, sZ, yZ] = [this.cells[GZ], this.cells[GZ + 1], this.cells[GZ + 2]];
          this.api.isBlockInLoadedChunk(ZZ, sZ, yZ) && 0 === this.api.getBlockId(ZZ, sZ, yZ) && (QZ.add(ZZ, sZ, yZ, pZ, fZ), aZ.push(ZZ, sZ, yZ))
        }
        const sZ = `${yZ.indexOf(fZ)}|${aZ.join(",")}`;
        sZ !== this.shown && (this.shown = sZ, this.meshes.show(QZ.toArray()))
      }
      dispose() {
        this.meshes.dispose(), this.cells = []
      }
    }
    var NZ = QZ(23),
      gZ = QZ(66207);
    const IZ = "obQuestCardChanged",
      CZ = "obBlockPop",
      KZ = "obPhaseParty";
    class vZ {
      constructor(ZZ) {
        this.getOneBlockPos = ZZ, this.card = ["none"], this.pointer = null, this.pending = null, this.holdTimeout = null
      }
      getCard() {
        return this.card
      }
      receiveCard(ZZ) {
        null === this.holdTimeout ? (this.card = ZZ, NZ.l.jI(IZ, ZZ, !0), "task" === ZZ[0] && ZZ[4] && (this.holdTimeout = setTimeout((() => {
          this.holdTimeout = null;
          const ZZ = this.pending;
          this.pending = null, null !== ZZ && this.receiveCard(ZZ)
        }), 1e3))) : this.pending = ZZ
      }
      dispose() {
        null !== this.holdTimeout && (clearTimeout(this.holdTimeout), this.holdTimeout = null), this.pending = null
      }
      receivePop(ZZ) {
        NZ.l.jI(CZ, ZZ, !0)
      }
      receiveParty(ZZ) {
        NZ.l.jI(KZ, ZZ, !0)
      }
      setPointer(ZZ) {
        this.pointer = ZZ
      }
      afterRender(ZZ) {
        const fZ = this.pointer;
        if (null === fZ) return;
        const QZ = this.getOneBlockPos(),
          aZ = null === QZ ? null : ZZ.projectWorldPosToViewport([QZ[0] + .5, QZ[1] + 1.9, QZ[2] + .5]),
          sZ = null !== aZ && aZ.x >= 0 && aZ.x <= 100 && aZ.y >= 0 && aZ.y <= 100;
        (0, gZ.d)(fZ, !sZ), sZ && (0, gZ.c)(fZ, Math.round(100 * aZ.x) / 100, Math.round(100 * aZ.y) / 100)
      }
    }
    var uZ = QZ(2820),
      qZ = QZ(1900),
      zZ = QZ(1509),
      hZ = QZ(1395);
    let oZ = 1;

    function nZ() {
      const [ZZ, fZ] = (0, aZ.useState)([]), [QZ, sZ] = (0, aZ.useState)(null);
      return (0, qZ.i)(CZ, (() => {
        const ZZ = {
          id: oZ++,
          driftRem: 6 * (Math.random() - .5)
        };
        fZ((fZ => [...fZ.slice(-4), ZZ])), setTimeout((() => {
          fZ((fZ => fZ.filter((fZ => fZ.id !== ZZ.id))))
        }), 900)
      })), (0, qZ.i)(KZ, (ZZ => {
        sZ({
          id: oZ++,
          wire: ZZ
        })
      })), (0, hZ.jsxs)(hZ.Fragment, {
        children: [(0, hZ.jsx)("div", {
          className: "OBBlockPops",
          children: ZZ.map((ZZ => (0, hZ.jsx)("div", {
            className: "OBBlockPop",
            style: {
              "--ob-pop-drift": `${ZZ.driftRem}rem`
            },
            children: (0, hZ.jsx)("span", {
              className: "OBBlockPopPlus",
              children: "+1"
            })
          }, ZZ.id)))
        }), null !== QZ && (0, hZ.jsx)(cZ, {
          wire: QZ.wire,
          onDone: () => {
            sZ((ZZ => (null === ZZ || void 0 === ZZ ? void 0 : ZZ.id) === QZ.id ? null : ZZ))
          }
        }, QZ.id)]
      })
    }
    const JZ = {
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

    function cZ(ZZ) {
      let {
        wire: fZ,
        onDone: QZ
      } = ZZ;
      const {
        t: sZ
      } = (0, zZ.J)(), [GZ, pZ, yZ, rZ] = fZ, NZ = Object.hasOwn(JZ, GZ) ? sZ(JZ[GZ]) : GZ, gZ = (0, aZ.useRef)(QZ);
      return gZ.current = QZ, (0, aZ.useEffect)((() => {
        const ZZ = setTimeout((() => {
          gZ.current()
        }), 5200);
        return () => {
          clearTimeout(ZZ)
        }
      }), []), (0, hZ.jsxs)("div", {
        className: "OBPhaseParty",
        role: "status",
        children: [(0, hZ.jsx)("div", {
          className: "OBPhasePartyConfetti",
          children: Array.from({
            length: 26
          }, ((ZZ, fZ) => (0, hZ.jsx)("span", {
            style: {
              "--ob-confetti-x": 37 * fZ % 100 + "%",
              "--ob-confetti-delay": fZ % 7 * 90 + "ms",
              "--ob-confetti-spin": "" + (fZ % 2 === 0 ? 1 : -1)
            }
          }, fZ)))
        }), (0, hZ.jsxs)("div", {
          className: "OBPhasePartyPanel",
          style: {
            "--ob-phase-colour": pZ
          },
          children: [(0, hZ.jsx)("div", {
            className: "OBPhasePartyTitle",
            children: sZ("oneblockGame:obPartyUnlocked", {
              phase: NZ
            })
          }), yZ.length > 0 && (0, hZ.jsxs)("div", {
            className: "OBPhasePartyNew",
            children: [(0, hZ.jsx)("span", {
              className: "OBPhasePartyNewLabel",
              children: sZ("oneblockGame:obPartyNewBlocks")
            }), yZ.map((ZZ => (0, hZ.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, hZ.jsx)(uZ.d, {
                itemName: ZZ,
                amount: 1
              })
            }, ZZ)))]
          }), rZ && (0, hZ.jsxs)("div", {
            className: "OBPhasePartyGift",
            children: [(0, hZ.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, hZ.jsx)(uZ.d, {
                itemName: "Chest",
                amount: 1
              })
            }), sZ("oneblockGame:obPartyGift")]
          })]
        })]
      })
    }
    var bZ = QZ(1360),
      AZ = QZ.n(bZ),
      WZ = QZ(7076);
    const SZ = {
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

    function LZ(ZZ) {
      let {
        hud: fZ
      } = ZZ;
      const QZ = (0, qZ.k)(IZ, fZ.getCard());
      if ("none" === QZ[0] || void 0 === SZ[QZ[1]]) return null;
      const [, aZ, sZ, GZ, pZ, yZ, rZ, NZ, gZ, CZ] = QZ;
      return (0, hZ.jsxs)(hZ.Fragment, {
        children: [(0, hZ.jsx)(eZ, {
          task: SZ[aZ],
          progress: sZ,
          goal: GZ,
          completed: pZ,
          mineFirst: yZ,
          pickBlockKey: CZ,
          plains: "reach_plains" === aZ ? null : {
            blocksMined: rZ,
            plainsAt: NZ
          },
          touch: gZ
        }, aZ), "mine_1" === aZ && 0 === sZ && !pZ && (0, hZ.jsx)(XZ, {
          hud: fZ
        })]
      })
    }

    function eZ(ZZ) {
      let {
        task: fZ,
        progress: QZ,
        goal: sZ,
        completed: GZ,
        mineFirst: pZ,
        pickBlockKey: yZ,
        plains: rZ,
        touch: NZ
      } = ZZ;
      const {
        t: gZ
      } = (0, zZ.J)(), [IZ, CZ] = (0, aZ.useState)(null), KZ = (0, WZ.Z)(IZ);
      let vZ = gZ(NZ && fZ.touchKey ? fZ.touchKey : fZ.key);
      return null !== yZ ? vZ = gZ("oneblockGame:obPickABlock", {
        key: yZ
      }) : pZ > 0 && (vZ = gZ("oneblockGame:obMineFirst", {
        count: pZ
      })), (0, hZ.jsx)("div", {
        className: AZ()("OBQuestCardContainer", {
          Below: KZ
        }),
        children: (0, hZ.jsxs)("div", {
          ref: CZ,
          className: AZ()("OBQuestCard", {
            Completed: GZ,
            Short: pZ > 0 || null !== yZ
          }),
          role: "status",
          children: [(0, hZ.jsxs)("span", {
            className: "OBQuestCardIcon",
            children: [(0, hZ.jsx)(uZ.d, {
              itemName: fZ.icon,
              amount: 1
            }), GZ && (0, hZ.jsx)("span", {
              className: "OBQuestCardTick"
            })]
          }), (0, hZ.jsxs)("div", {
            className: "OBQuestCardBody",
            children: [(0, hZ.jsx)("div", {
              className: "OBQuestCardLine SmallTextBold",
              children: vZ
            }), sZ > 1 && (0, hZ.jsx)(MZ, {
              className: "OBQuestCardTaskBar",
              progress: QZ,
              goal: sZ
            }), null !== rZ && rZ.blocksMined < rZ.plainsAt && (0, hZ.jsxs)("div", {
              className: "OBQuestCardPlains",
              children: [(0, hZ.jsx)("span", {
                className: "OBQuestCardPlainsLabel",
                children: gZ("oneblockGame:obCardPlainsIn", {
                  count: rZ.plainsAt - rZ.blocksMined
                })
              }), (0, hZ.jsx)(MZ, {
                className: "OBQuestCardPlainsBar",
                progress: rZ.blocksMined,
                goal: rZ.plainsAt,
                hideCount: !0
              })]
            })]
          }), GZ && (0, hZ.jsx)("span", {
            className: "OBQuestCardBurst"
          })]
        })
      })
    }

    function MZ(ZZ) {
      let {
        className: fZ,
        progress: QZ,
        goal: aZ,
        hideCount: sZ = !1
      } = ZZ;
      const GZ = Math.min(QZ, aZ);
      return (0, hZ.jsxs)("div", {
        className: AZ()("OBQuestCardBar", fZ),
        children: [(0, hZ.jsx)("div", {
          className: "OBQuestCardBarTrack",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": aZ,
          "aria-valuenow": GZ,
          children: (0, hZ.jsx)("div", {
            className: "OBQuestCardBarFill",
            style: {
              transform: `scaleX(${aZ>0?GZ/aZ:0})`
            }
          })
        }), !sZ && (0, hZ.jsxs)("span", {
          className: "OBQuestCardBarCount",
          children: [GZ, "/", aZ]
        })]
      })
    }

    function XZ(ZZ) {
      let {
        hud: fZ
      } = ZZ;
      return (0, hZ.jsx)("div", {
        ref: ZZ => {
          fZ.setPointer(ZZ)
        },
        className: "OBBlockPointer",
        hidden: !0,
        children: (0, hZ.jsx)("span", {
          className: "OBBlockPointerArrow"
        })
      })
    }
    const dZ = {
      Maverick: "Portal Config",
      "Bling Bling": "Bank",
      Fred: "Farmer",
      Spencer: "Painter's Guild",
      Lorenzo: "Monster Hunter's Guild",
      Gill: "Farmer's Guild",
      Wren: "Travelling Trader"
    };
    const EZ = 6400;

    function tZ(ZZ, fZ) {
      const QZ = Math.ceil((ZZ - 3200) / EZ);
      if (QZ !== Math.ceil((fZ - 3200) / EZ) || QZ <= 0) return null;
      const aZ = QZ * EZ + 6;
      return [aZ, 10, aZ]
    }
    const iZ = function(ZZ, fZ, QZ, GZ) {
      let pZ, {
          localPlayerId: yZ
        } = GZ,
        NZ = [],
        gZ = null,
        IZ = null;
      const CZ = new vZ((() => {
        const ZZ = pZ.getPositionView(yZ);
        return null === ZZ ? null : tZ(ZZ[0], ZZ[2])
      }));
      return {
        onCreate: ZZ => {
          pZ = ZZ, gZ = new rZ(pZ), IZ = (0, sZ.J)((0, aZ.createElement)(aZ.Fragment, null, (0, aZ.createElement)(LZ, {
            hud: CZ
          }), (0, aZ.createElement)(nZ)))
        },
        onClose: () => {
          var ZZ, fZ;
          null === (ZZ = IZ) || void 0 === ZZ || ZZ(), CZ.dispose(), null === (fZ = gZ) || void 0 === fZ || fZ.dispose(), gZ = null
        },
        onReceivedMessageFromServer: (ZZ, fZ) => {
          if ("oneBlockNextBlocks" === ZZ) NZ = fZ.blocks.map((ZZ => pZ.blockNameToBlockId(ZZ)));
          else if ("obQuestCard" === ZZ) CZ.receiveCard(fZ);
          else if ("obGhostLedge" === ZZ) {
            var QZ;
            null === (QZ = gZ) || void 0 === QZ || QZ.zC(fZ)
          } else "obBlockPop" === ZZ ? CZ.receivePop(fZ) : "obPhaseParty" === ZZ && CZ.receiveParty(fZ)
        },
        onAfterRender: (ZZ, fZ) => {
          var QZ;
          null === (QZ = gZ) || void 0 === QZ || QZ.afterRender(ZZ), CZ.afterRender(fZ)
        },
        oC: () => {
          if (0 === NZ.length) return;
          const ZZ = pZ.getPositionView(yZ),
            fZ = tZ(ZZ[0], ZZ[2]);
          if (!fZ) return;
          const [QZ, aZ, sZ] = fZ;
          if (pZ.isBlockInLoadedChunk(QZ, aZ, sZ) && 0 === pZ.getBlockId(QZ, aZ, sZ)) {
            const ZZ = NZ.shift();
            pZ.setBlockId(QZ, aZ, sZ, ZZ)
          }
        },
        onPlayerAltAction: (ZZ, fZ, QZ, aZ, sZ, GZ) => {
          ! function(ZZ, fZ, QZ, aZ) {
            if (!QZ || "Mesh" !== ZZ.getEntityType(QZ)) return !1;
            const sZ = dZ[ZZ.getEntityName(QZ)];
            !!sZ && ZZ.openShop(fZ, aZ, sZ)
          }(pZ, ZZ, GZ, !1)
        }
      }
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
  66207: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => pZ,
      d: () => GZ
    });
    const aZ = new WeakMap;

    function sZ(ZZ) {
      let fZ = aZ.get(ZZ);
      return fZ || (fZ = {
        hidden: ZZ.hidden,
        x: NaN,
        y: NaN
      }, aZ.set(ZZ, fZ)), fZ
    }

    function GZ(ZZ, fZ) {
      const QZ = sZ(ZZ);
      QZ.hidden !== fZ && (QZ.hidden = fZ, ZZ.hidden = fZ)
    }

    function pZ(ZZ, fZ, QZ) {
      const aZ = sZ(ZZ);
      aZ.x === fZ && aZ.y === QZ || (aZ.x = fZ, aZ.y = QZ, ZZ.style.translate = `${fZ}vw ${QZ}vh`)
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
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);