export const id = 27;
export const ids = [27];
export const modules = {
  65940: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => kC,
      f: () => gC,
      h: () => yC,
      l: () => GC,
      o: () => pC,
      s: () => nC,
      u: () => vC
    });
    const IC = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      wC = [0, 1, 2, 0, 2, 3],
      cC = [4, 5];

    function gC(CC, FC, zC, IC, wC) {
      for (let gC = 0; gC < 6; gC++) cC.includes(gC) === wC && MC(CC, FC, zC, IC, gC)
    }

    function yC(CC, FC, zC, IC) {
      for (let wC = 0; wC < 6; wC++) MC(CC, FC, zC, IC, wC)
    }

    function kC(CC, FC, zC, IC, wC) {
      for (let cC = 0; cC < 3; cC++) {
        const [gC, kC] = [(cC + 1) % 3, (cC + 2) % 3];
        for (const GC of [-1, 1])
          for (const vC of [-1, 1]) {
            const pC = [zC[0], zC[1], zC[2]];
            pC[gC] += GC * IC[gC] / 2, pC[kC] += vC * IC[kC] / 2;
            const nC = [wC, wC, wC];
            nC[cC] = IC[cC] + wC, yC(CC, FC, pC, nC)
          }
      }
    }

    function GC(CC, FC, zC, cC, gC) {
      for (let yC = 0; yC < 6; yC++)
        for (const kC of [0, 1]) {
          const [GC, vC, pC] = [kC + 2, kC + 1, (kC + 3) % 4], nC = CC.length / 3;
          for (const [FC, wC] of [
              [kC, vC],
              [GC, vC],
              [GC, pC],
              [kC, pC]
            ])
            for (let kC = 0; kC < 3; kC++) {
              const GC = IC[3 * (4 * yC + FC) + kC],
                vC = IC[3 * (4 * yC + wC) + kC];
              CC.push((GC + (vC - GC) * gC) * cC / 2 + zC[kC])
            }
          for (const CC of wC) FC.push(nC + CC)
        }
    }

    function vC(CC, FC, zC) {
      const IC = [FC[0] - CC[0], FC[1] - CC[1], FC[2] - CC[2]],
        wC = [(CC[0] + FC[0]) / 2, (CC[1] + FC[1]) / 2, (CC[2] + FC[2]) / 2],
        cC = [];
      for (let gC = 0; gC < 3; gC++) {
        const yC = (gC + 1) % 3,
          kC = (gC + 2) % 3;
        for (const GC of [CC[yC], FC[yC]])
          for (const vC of [CC[kC], FC[kC]]) {
            const CC = [0, 0, 0],
              FC = [zC, zC, zC];
            CC[gC] = wC[gC], FC[gC] = IC[gC] + zC, CC[yC] = GC, CC[kC] = vC, cC.push([CC, FC])
          }
      }
      return cC
    }

    function pC(CC, FC, zC) {
      const IC = FC[0][0],
        wC = [],
        cC = [];
      for (const [gC, kC] of FC) yC(wC, cC, [gC[0] - IC[0], gC[1] - IC[1], gC[2] - IC[2]], kC);
      return CC.createGameMesh({
        positions: wC,
        indices: cC
      }, zC, IC)
    }

    function nC(CC, FC, zC, IC) {
      const wC = [],
        cC = [];
      for (const [gC, kC, GC, vC, pC, nC] of FC) yC(wC, cC, [vC + .5, pC + .5, nC + .5], [gC, kC, GC]);
      return CC.createGameMesh({
        positions: wC,
        indices: cC
      }, zC, IC)
    }

    function MC(CC, FC, zC, cC, gC) {
      let [yC, kC, GC] = zC, [vC, pC, nC] = cC;
      const MC = CC.length / 3;
      for (let wC = 4 * gC; wC < 4 * gC + 4; wC++) CC.push(IC[3 * wC] * vC / 2 + yC, IC[3 * wC + 1] * pC / 2 + kC, IC[3 * wC + 2] * nC / 2 + GC);
      for (const IC of wC) FC.push(MC + IC)
    }
  },
  66489: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      default: () => qC
    });
    var IC = zC(81),
      wC = zC(5129),
      cC = zC(66495);
    const gC = [1, .62, .05],
      yC = [.35, .45, .55, .65, .55, .45].map((CC => ({
        size: .85,
        alpha: CC,
        crossed: !1
      })));
    class kC {
      constructor(CC) {
        this.api = CC, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new cC.l(CC)
      }
      Mn(CC) {
        this.cells = CC, this.shown = "", 0 === CC.length && this.meshes.dispose()
      }
      afterRender(CC) {
        if (0 === this.cells.length) return;
        this.pulseMs += CC;
        const FC = yC[Math.floor(this.pulseMs / 160) % yC.length],
          zC = new cC.j,
          IC = [];
        for (let cC = 0; cC < this.cells.length; cC += 3) {
          const [CC, wC, yC] = [this.cells[cC], this.cells[cC + 1], this.cells[cC + 2]];
          this.api.isBlockInLoadedChunk(CC, wC, yC) && 0 === this.api.getBlockId(CC, wC, yC) && (zC.add(CC, wC, yC, gC, FC), IC.push(CC, wC, yC))
        }
        const wC = `${yC.indexOf(FC)}|${IC.join(",")}`;
        wC !== this.shown && (this.shown = wC, this.meshes.show(zC.toArray()))
      }
      dispose() {
        this.meshes.dispose(), this.cells = []
      }
    }
    var GC = zC(37),
      vC = zC(66143);
    const pC = "obQuestCardChanged",
      nC = "obBlockPop",
      MC = "obPhaseParty";
    class NC {
      constructor(CC) {
        this.getOneBlockPos = CC, this.card = ["none"], this.pointer = null, this.pending = null, this.holdTimeout = null
      }
      getCard() {
        return this.card
      }
      receiveCard(CC) {
        null === this.holdTimeout ? (this.card = CC, GC.k.sp(pC, CC, !0), "task" === CC[0] && CC[4] && (this.holdTimeout = setTimeout((() => {
          this.holdTimeout = null;
          const CC = this.pending;
          this.pending = null, null !== CC && this.receiveCard(CC)
        }), 1e3))) : this.pending = CC
      }
      dispose() {
        null !== this.holdTimeout && (clearTimeout(this.holdTimeout), this.holdTimeout = null), this.pending = null
      }
      receivePop(CC) {
        GC.k.sp(nC, CC, !0)
      }
      receiveParty(CC) {
        GC.k.sp(MC, CC, !0)
      }
      setPointer(CC) {
        this.pointer = CC
      }
      afterRender(CC) {
        const FC = this.pointer;
        if (null === FC) return;
        const zC = this.getOneBlockPos(),
          IC = null === zC ? null : CC.projectWorldPosToViewport([zC[0] + .5, zC[1] + 1.9, zC[2] + .5]),
          wC = null !== IC && IC.x >= 0 && IC.x <= 100 && IC.y >= 0 && IC.y <= 100;
        (0, vC.c)(FC, !wC), wC && (0, vC.b)(FC, Math.round(100 * IC.x) / 100, Math.round(100 * IC.y) / 100)
      }
    }
    var iC = zC(2925),
      tC = zC(1981),
      JC = zC(1598),
      fC = zC(1449);
    let UC = 1;

    function SC() {
      const [CC, FC] = (0, IC.useState)([]), [zC, wC] = (0, IC.useState)(null);
      return (0, tC.d)(nC, (() => {
        const CC = {
          id: UC++,
          driftRem: 6 * (Math.random() - .5)
        };
        FC((FC => [...FC.slice(-4), CC])), setTimeout((() => {
          FC((FC => FC.filter((FC => FC.id !== CC.id))))
        }), 900)
      })), (0, tC.d)(MC, (CC => {
        wC({
          id: UC++,
          wire: CC
        })
      })), (0, fC.jsxs)(fC.Fragment, {
        children: [(0, fC.jsx)("div", {
          className: "OBBlockPops",
          children: CC.map((CC => (0, fC.jsx)("div", {
            className: "OBBlockPop",
            style: {
              "--ob-pop-drift": `${CC.driftRem}rem`
            },
            children: (0, fC.jsx)("span", {
              className: "OBBlockPopPlus",
              children: "+1"
            })
          }, CC.id)))
        }), null !== zC && (0, fC.jsx)(WC, {
          wire: zC.wire,
          onDone: () => {
            wC((CC => (null === CC || void 0 === CC ? void 0 : CC.id) === zC.id ? null : CC))
          }
        }, zC.id)]
      })
    }
    const PC = {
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

    function WC(CC) {
      let {
        wire: FC,
        onDone: zC
      } = CC;
      const {
        t: wC
      } = (0, JC.D)(), [cC, gC, yC, kC] = FC, GC = Object.hasOwn(PC, cC) ? wC(PC[cC]) : cC, vC = (0, IC.useRef)(zC);
      return vC.current = zC, (0, IC.useEffect)((() => {
        const CC = setTimeout((() => {
          vC.current()
        }), 5200);
        return () => {
          clearTimeout(CC)
        }
      }), []), (0, fC.jsxs)("div", {
        className: "OBPhaseParty",
        role: "status",
        children: [(0, fC.jsx)("div", {
          className: "OBPhasePartyConfetti",
          children: Array.from({
            length: 26
          }, ((CC, FC) => (0, fC.jsx)("span", {
            style: {
              "--ob-confetti-x": 37 * FC % 100 + "%",
              "--ob-confetti-delay": FC % 7 * 90 + "ms",
              "--ob-confetti-spin": "" + (FC % 2 === 0 ? 1 : -1)
            }
          }, FC)))
        }), (0, fC.jsxs)("div", {
          className: "OBPhasePartyPanel",
          style: {
            "--ob-phase-colour": gC
          },
          children: [(0, fC.jsx)("div", {
            className: "OBPhasePartyTitle",
            children: wC("oneblockGame:obPartyUnlocked", {
              phase: GC
            })
          }), yC.length > 0 && (0, fC.jsxs)("div", {
            className: "OBPhasePartyNew",
            children: [(0, fC.jsx)("span", {
              className: "OBPhasePartyNewLabel",
              children: wC("oneblockGame:obPartyNewBlocks")
            }), yC.map((CC => (0, fC.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, fC.jsx)(iC.b, {
                itemName: CC,
                amount: 1
              })
            }, CC)))]
          }), kC && (0, fC.jsxs)("div", {
            className: "OBPhasePartyGift",
            children: [(0, fC.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, fC.jsx)(iC.b, {
                itemName: "Chest",
                amount: 1
              })
            }), wC("oneblockGame:obPartyGift")]
          })]
        })]
      })
    }
    var VC = zC(1420),
      aC = zC.n(VC),
      HC = zC(7477);
    const RC = {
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

    function OC(CC) {
      let {
        hud: FC
      } = CC;
      const zC = (0, tC.g)(pC, FC.getCard());
      if ("none" === zC[0] || void 0 === RC[zC[1]]) return null;
      const [, IC, wC, cC, gC, yC, kC, GC, vC, nC] = zC;
      return (0, fC.jsxs)(fC.Fragment, {
        children: [(0, fC.jsx)(bC, {
          task: RC[IC],
          progress: wC,
          goal: cC,
          completed: gC,
          mineFirst: yC,
          pickBlockKey: nC,
          plains: "reach_plains" === IC ? null : {
            blocksMined: kC,
            plainsAt: GC
          },
          touch: vC
        }, IC), "mine_1" === IC && 0 === wC && !gC && (0, fC.jsx)(ZC, {
          hud: FC
        })]
      })
    }

    function bC(CC) {
      let {
        task: FC,
        progress: zC,
        goal: wC,
        completed: cC,
        mineFirst: gC,
        pickBlockKey: yC,
        plains: kC,
        touch: GC
      } = CC;
      const {
        t: vC
      } = (0, JC.D)(), [pC, nC] = (0, IC.useState)(null), MC = (0, HC.bb)(pC);
      let NC = vC(GC && FC.touchKey ? FC.touchKey : FC.key);
      return null !== yC ? NC = vC("oneblockGame:obPickABlock", {
        key: yC
      }) : gC > 0 && (NC = vC("oneblockGame:obMineFirst", {
        count: gC
      })), (0, fC.jsx)("div", {
        className: aC()("OBQuestCardContainer", {
          Below: MC
        }),
        children: (0, fC.jsxs)("div", {
          ref: nC,
          className: aC()("OBQuestCard", {
            Completed: cC,
            Short: gC > 0 || null !== yC
          }),
          role: "status",
          children: [(0, fC.jsxs)("span", {
            className: "OBQuestCardIcon",
            children: [(0, fC.jsx)(iC.b, {
              itemName: FC.icon,
              amount: 1
            }), cC && (0, fC.jsx)("span", {
              className: "OBQuestCardTick"
            })]
          }), (0, fC.jsxs)("div", {
            className: "OBQuestCardBody",
            children: [(0, fC.jsx)("div", {
              className: "OBQuestCardLine SmallTextBold",
              children: NC
            }), wC > 1 && (0, fC.jsx)(xC, {
              className: "OBQuestCardTaskBar",
              progress: zC,
              goal: wC
            }), null !== kC && kC.blocksMined < kC.plainsAt && (0, fC.jsxs)("div", {
              className: "OBQuestCardPlains",
              children: [(0, fC.jsx)("span", {
                className: "OBQuestCardPlainsLabel",
                children: vC("oneblockGame:obCardPlainsIn", {
                  count: kC.plainsAt - kC.blocksMined
                })
              }), (0, fC.jsx)(xC, {
                className: "OBQuestCardPlainsBar",
                progress: kC.blocksMined,
                goal: kC.plainsAt,
                hideCount: !0
              })]
            })]
          }), cC && (0, fC.jsx)("span", {
            className: "OBQuestCardBurst"
          })]
        })
      })
    }

    function xC(CC) {
      let {
        className: FC,
        progress: zC,
        goal: IC,
        hideCount: wC = !1
      } = CC;
      const cC = Math.min(zC, IC);
      return (0, fC.jsxs)("div", {
        className: aC()("OBQuestCardBar", FC),
        children: [(0, fC.jsx)("div", {
          className: "OBQuestCardBarTrack",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": IC,
          "aria-valuenow": cC,
          children: (0, fC.jsx)("div", {
            className: "OBQuestCardBarFill",
            style: {
              transform: `scaleX(${IC>0?cC/IC:0})`
            }
          })
        }), !wC && (0, fC.jsxs)("span", {
          className: "OBQuestCardBarCount",
          children: [cC, "/", IC]
        })]
      })
    }

    function ZC(CC) {
      let {
        hud: FC
      } = CC;
      return (0, fC.jsx)("div", {
        ref: CC => {
          FC.setPointer(CC)
        },
        className: "OBBlockPointer",
        hidden: !0,
        children: (0, fC.jsx)("span", {
          className: "OBBlockPointerArrow"
        })
      })
    }
    const EC = {
      Maverick: "Portal Config",
      "Bling Bling": "Bank",
      Fred: "Farmer",
      Spencer: "Painter's Guild",
      Lorenzo: "Monster Hunter's Guild",
      Gill: "Farmer's Guild",
      Wren: "Travelling Trader"
    };

    function QC(CC, FC, zC, IC) {
      if (!zC || "Mesh" !== CC.getEntityType(zC)) return !1;
      const wC = EC[CC.getEntityName(zC)];
      return !!wC && (CC.openShop(FC, IC, wC), !0)
    }
    const DC = 6400;

    function uC(CC, FC) {
      const zC = Math.ceil((CC - 3200) / DC);
      if (zC !== Math.ceil((FC - 3200) / DC) || zC <= 0) return null;
      const IC = zC * DC + 6;
      return [IC, 10, IC]
    }
    const qC = function(CC, FC, zC, cC) {
      let gC, {
          localPlayerId: yC
        } = cC,
        GC = [],
        vC = null,
        pC = null;
      const nC = new NC((() => {
        const CC = gC.getPositionView(yC);
        return null === CC ? null : uC(CC[0], CC[2])
      }));
      return {
        onCreate: CC => {
          gC = CC, vC = new kC(gC), pC = (0, wC.R)((0, IC.createElement)(IC.Fragment, null, (0, IC.createElement)(OC, {
            hud: nC
          }), (0, IC.createElement)(SC)))
        },
        onClose: () => {
          var CC, FC;
          null === (CC = pC) || void 0 === CC || CC(), nC.dispose(), null === (FC = vC) || void 0 === FC || FC.dispose(), vC = null
        },
        onReceivedMessageFromServer: (CC, FC) => {
          if ("oneBlockNextBlocks" === CC) GC = FC.blocks.map((CC => gC.blockNameToBlockId(CC)));
          else if ("obQuestCard" === CC) nC.receiveCard(FC);
          else if ("obGhostLedge" === CC) {
            var zC;
            null === (zC = vC) || void 0 === zC || zC.Mn(FC)
          } else "obBlockPop" === CC ? nC.receivePop(FC) : "obPhaseParty" === CC && nC.receiveParty(FC)
        },
        onAfterRender: (CC, FC) => {
          var zC;
          null === (zC = vC) || void 0 === zC || zC.afterRender(CC), nC.afterRender(FC)
        },
        tn: () => {
          if (0 === GC.length) return;
          const CC = gC.getPositionView(yC),
            FC = uC(CC[0], CC[2]);
          if (!FC) return;
          const [zC, IC, wC] = FC;
          if (gC.isBlockInLoadedChunk(zC, IC, wC) && 0 === gC.getBlockId(zC, IC, wC)) {
            const CC = GC.shift();
            gC.setBlockId(zC, IC, wC, CC)
          }
        },
        onPlayerAltAction: (CC, FC, zC, IC, wC, cC) => {
          QC(gC, CC, cC, !1)
        }
      }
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
  66143: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => gC,
      c: () => cC
    });
    const IC = new WeakMap;

    function wC(CC) {
      let FC = IC.get(CC);
      return FC || (FC = {
        hidden: CC.hidden,
        x: NaN,
        y: NaN
      }, IC.set(CC, FC)), FC
    }

    function cC(CC, FC) {
      const zC = wC(CC);
      zC.hidden !== FC && (zC.hidden = FC, CC.hidden = FC)
    }

    function gC(CC, FC, zC) {
      const IC = wC(CC);
      IC.x === FC && IC.y === zC || (IC.x = FC, IC.y = zC, CC.style.translate = `${FC}vw ${zC}vh`)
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
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);