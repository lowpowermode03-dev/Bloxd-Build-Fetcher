export const id = 27;
export const ids = [27];
export const modules = {
  66229: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => nD,
      g: () => TD,
      h: () => vD,
      j: () => sD,
      m: () => uD,
      q: () => yD,
      s: () => ID
    });
    const cD = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      mD = [0, 1, 2, 0, 2, 3],
      kD = [4, 5];

    function TD(DD, ED, aD, cD, mD) {
      for (let TD = 0; TD < 6; TD++) kD.includes(TD) === mD && SD(DD, ED, aD, cD, TD)
    }

    function vD(DD, ED, aD, cD) {
      for (let mD = 0; mD < 6; mD++) SD(DD, ED, aD, cD, mD)
    }

    function nD(DD, ED, aD, cD, mD) {
      for (let kD = 0; kD < 3; kD++) {
        const [TD, nD] = [(kD + 1) % 3, (kD + 2) % 3];
        for (const sD of [-1, 1])
          for (const ID of [-1, 1]) {
            const uD = [aD[0], aD[1], aD[2]];
            uD[TD] += sD * cD[TD] / 2, uD[nD] += ID * cD[nD] / 2;
            const yD = [mD, mD, mD];
            yD[kD] = cD[kD] + mD, vD(DD, ED, uD, yD)
          }
      }
    }

    function sD(DD, ED, aD, kD, TD) {
      for (let vD = 0; vD < 6; vD++)
        for (const nD of [0, 1]) {
          const [sD, ID, uD] = [nD + 2, nD + 1, (nD + 3) % 4], yD = DD.length / 3;
          for (const [ED, mD] of [
              [nD, ID],
              [sD, ID],
              [sD, uD],
              [nD, uD]
            ])
            for (let nD = 0; nD < 3; nD++) {
              const sD = cD[3 * (4 * vD + ED) + nD],
                ID = cD[3 * (4 * vD + mD) + nD];
              DD.push((sD + (ID - sD) * TD) * kD / 2 + aD[nD])
            }
          for (const DD of mD) ED.push(yD + DD)
        }
    }

    function ID(DD, ED, aD) {
      const cD = [ED[0] - DD[0], ED[1] - DD[1], ED[2] - DD[2]],
        mD = [(DD[0] + ED[0]) / 2, (DD[1] + ED[1]) / 2, (DD[2] + ED[2]) / 2],
        kD = [];
      for (let TD = 0; TD < 3; TD++) {
        const vD = (TD + 1) % 3,
          nD = (TD + 2) % 3;
        for (const sD of [DD[vD], ED[vD]])
          for (const ID of [DD[nD], ED[nD]]) {
            const DD = [0, 0, 0],
              ED = [aD, aD, aD];
            DD[TD] = mD[TD], ED[TD] = cD[TD] + aD, DD[vD] = sD, DD[nD] = ID, kD.push([DD, ED])
          }
      }
      return kD
    }

    function uD(DD, ED, aD) {
      const cD = ED[0][0],
        mD = [],
        kD = [];
      for (const [TD, nD] of ED) vD(mD, kD, [TD[0] - cD[0], TD[1] - cD[1], TD[2] - cD[2]], nD);
      return DD.createGameMesh({
        positions: mD,
        indices: kD
      }, aD, cD)
    }

    function yD(DD, ED, aD, cD) {
      const mD = [],
        kD = [];
      for (const [TD, nD, sD, ID, uD, yD] of ED) vD(mD, kD, [ID + .5, uD + .5, yD + .5], [TD, nD, sD]);
      return DD.createGameMesh({
        positions: mD,
        indices: kD
      }, aD, cD)
    }

    function SD(DD, ED, aD, kD, TD) {
      let [vD, nD, sD] = aD, [ID, uD, yD] = kD;
      const SD = DD.length / 3;
      for (let mD = 4 * TD; mD < 4 * TD + 4; mD++) DD.push(cD[3 * mD] * ID / 2 + vD, cD[3 * mD + 1] * uD / 2 + nD, cD[3 * mD + 2] * yD / 2 + sD);
      for (const cD of mD) ED.push(SD + cD)
    }
  },
  66753: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      default: () => JD
    });
    var cD = aD(70),
      mD = aD(4997),
      kD = aD(66756);
    const TD = [1, .62, .05],
      vD = [.35, .45, .55, .65, .55, .45].map((DD => ({
        size: .85,
        alpha: DD,
        crossed: !1
      })));
    class nD {
      constructor(DD) {
        this.api = DD, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new kD.k(DD)
      }
      Wy(DD) {
        this.cells = DD, this.shown = "", 0 === DD.length && this.meshes.dispose()
      }
      afterRender(DD) {
        if (0 === this.cells.length) return;
        this.pulseMs += DD;
        const ED = vD[Math.floor(this.pulseMs / 160) % vD.length],
          aD = new kD.j,
          cD = [];
        for (let kD = 0; kD < this.cells.length; kD += 3) {
          const [DD, mD, vD] = [this.cells[kD], this.cells[kD + 1], this.cells[kD + 2]];
          this.api.isBlockInLoadedChunk(DD, mD, vD) && 0 === this.api.getBlockId(DD, mD, vD) && (aD.add(DD, mD, vD, TD, ED), cD.push(DD, mD, vD))
        }
        const mD = `${vD.indexOf(ED)}|${cD.join(",")}`;
        mD !== this.shown && (this.shown = mD, this.meshes.show(aD.toArray()))
      }
      dispose() {
        this.meshes.dispose(), this.cells = []
      }
    }
    var sD = aD(28),
      ID = aD(66401);
    const uD = "obQuestCardChanged",
      yD = "obBlockPop",
      SD = "obPhaseParty";
    class CD {
      constructor(DD) {
        this.getOneBlockPos = DD, this.card = ["none"], this.pointer = null, this.pending = null, this.holdTimeout = null
      }
      getCard() {
        return this.card
      }
      receiveCard(DD) {
        null === this.holdTimeout ? (this.card = DD, sD.l.Ou(uD, DD, !0), "task" === DD[0] && DD[4] && (this.holdTimeout = setTimeout((() => {
          this.holdTimeout = null;
          const DD = this.pending;
          this.pending = null, null !== DD && this.receiveCard(DD)
        }), 1e3))) : this.pending = DD
      }
      dispose() {
        null !== this.holdTimeout && (clearTimeout(this.holdTimeout), this.holdTimeout = null), this.pending = null
      }
      receivePop(DD) {
        sD.l.Ou(yD, DD, !0)
      }
      receiveParty(DD) {
        sD.l.Ou(SD, DD, !0)
      }
      setPointer(DD) {
        this.pointer = DD
      }
      afterRender(DD) {
        const ED = this.pointer;
        if (null === ED) return;
        const aD = this.getOneBlockPos(),
          cD = null === aD ? null : DD.projectWorldPosToViewport([aD[0] + .5, aD[1] + 1.9, aD[2] + .5]),
          mD = null !== cD && cD.x >= 0 && cD.x <= 100 && cD.y >= 0 && cD.y <= 100;
        (0, ID.d)(ED, !mD), mD && (0, ID.c)(ED, Math.round(100 * cD.x) / 100, Math.round(100 * cD.y) / 100)
      }
    }
    var FD = aD(2915),
      jD = aD(2e3),
      VD = aD(1522),
      eD = aD(1435);
    let bD = 1;

    function WD() {
      const [DD, ED] = (0, cD.useState)([]), [aD, mD] = (0, cD.useState)(null);
      return (0, jD.e)(yD, (() => {
        const DD = {
          id: bD++,
          driftRem: 6 * (Math.random() - .5)
        };
        ED((ED => [...ED.slice(-4), DD])), setTimeout((() => {
          ED((ED => ED.filter((ED => ED.id !== DD.id))))
        }), 900)
      })), (0, jD.e)(SD, (DD => {
        mD({
          id: bD++,
          wire: DD
        })
      })), (0, eD.jsxs)(eD.Fragment, {
        children: [(0, eD.jsx)("div", {
          className: "OBBlockPops",
          children: DD.map((DD => (0, eD.jsx)("div", {
            className: "OBBlockPop",
            style: {
              "--ob-pop-drift": `${DD.driftRem}rem`
            },
            children: (0, eD.jsx)("span", {
              className: "OBBlockPopPlus",
              children: "+1"
            })
          }, DD.id)))
        }), null !== aD && (0, eD.jsx)(MD, {
          wire: aD.wire,
          onDone: () => {
            mD((DD => (null === DD || void 0 === DD ? void 0 : DD.id) === aD.id ? null : DD))
          }
        }, aD.id)]
      })
    }
    const wD = {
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

    function MD(DD) {
      let {
        wire: ED,
        onDone: aD
      } = DD;
      const {
        t: mD
      } = (0, VD.H)(), [kD, TD, vD, nD] = ED, sD = Object.hasOwn(wD, kD) ? mD(wD[kD]) : kD, ID = (0, cD.useRef)(aD);
      return ID.current = aD, (0, cD.useEffect)((() => {
        const DD = setTimeout((() => {
          ID.current()
        }), 5200);
        return () => {
          clearTimeout(DD)
        }
      }), []), (0, eD.jsxs)("div", {
        className: "OBPhaseParty",
        role: "status",
        children: [(0, eD.jsx)("div", {
          className: "OBPhasePartyConfetti",
          children: Array.from({
            length: 26
          }, ((DD, ED) => (0, eD.jsx)("span", {
            style: {
              "--ob-confetti-x": 37 * ED % 100 + "%",
              "--ob-confetti-delay": ED % 7 * 90 + "ms",
              "--ob-confetti-spin": "" + (ED % 2 === 0 ? 1 : -1)
            }
          }, ED)))
        }), (0, eD.jsxs)("div", {
          className: "OBPhasePartyPanel",
          style: {
            "--ob-phase-colour": TD
          },
          children: [(0, eD.jsx)("div", {
            className: "OBPhasePartyTitle",
            children: mD("oneblockGame:obPartyUnlocked", {
              phase: sD
            })
          }), vD.length > 0 && (0, eD.jsxs)("div", {
            className: "OBPhasePartyNew",
            children: [(0, eD.jsx)("span", {
              className: "OBPhasePartyNewLabel",
              children: mD("oneblockGame:obPartyNewBlocks")
            }), vD.map((DD => (0, eD.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, eD.jsx)(FD.e, {
                itemName: DD,
                amount: 1
              })
            }, DD)))]
          }), nD && (0, eD.jsxs)("div", {
            className: "OBPhasePartyGift",
            children: [(0, eD.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, eD.jsx)(FD.e, {
                itemName: "Chest",
                amount: 1
              })
            }), mD("oneblockGame:obPartyGift")]
          })]
        })]
      })
    }
    var AD = aD(1399),
      PD = aD.n(AD),
      ND = aD(7400);
    const GD = {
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

    function tD(DD) {
      let {
        hud: ED
      } = DD;
      const aD = (0, jD.i)(uD, ED.getCard());
      if ("none" === aD[0] || void 0 === GD[aD[1]]) return null;
      const [, cD, mD, kD, TD, vD, nD, sD, ID, yD] = aD;
      return (0, eD.jsxs)(eD.Fragment, {
        children: [(0, eD.jsx)(KD, {
          task: GD[cD],
          progress: mD,
          goal: kD,
          completed: TD,
          mineFirst: vD,
          pickBlockKey: yD,
          plains: "reach_plains" === cD ? null : {
            blocksMined: nD,
            plainsAt: sD
          },
          touch: ID
        }, cD), "mine_1" === cD && 0 === mD && !TD && (0, eD.jsx)(QD, {
          hud: ED
        })]
      })
    }

    function KD(DD) {
      let {
        task: ED,
        progress: aD,
        goal: mD,
        completed: kD,
        mineFirst: TD,
        pickBlockKey: vD,
        plains: nD,
        touch: sD
      } = DD;
      const {
        t: ID
      } = (0, VD.H)(), [uD, yD] = (0, cD.useState)(null), SD = (0, ND.P)(uD);
      let CD = ID(sD && ED.touchKey ? ED.touchKey : ED.key);
      return null !== vD ? CD = ID("oneblockGame:obPickABlock", {
        key: vD
      }) : TD > 0 && (CD = ID("oneblockGame:obMineFirst", {
        count: TD
      })), (0, eD.jsx)("div", {
        className: PD()("OBQuestCardContainer", {
          Below: SD
        }),
        children: (0, eD.jsxs)("div", {
          ref: yD,
          className: PD()("OBQuestCard", {
            Completed: kD,
            Short: TD > 0 || null !== vD
          }),
          role: "status",
          children: [(0, eD.jsxs)("span", {
            className: "OBQuestCardIcon",
            children: [(0, eD.jsx)(FD.e, {
              itemName: ED.icon,
              amount: 1
            }), kD && (0, eD.jsx)("span", {
              className: "OBQuestCardTick"
            })]
          }), (0, eD.jsxs)("div", {
            className: "OBQuestCardBody",
            children: [(0, eD.jsx)("div", {
              className: "OBQuestCardLine SmallTextBold",
              children: CD
            }), mD > 1 && (0, eD.jsx)(HD, {
              className: "OBQuestCardTaskBar",
              progress: aD,
              goal: mD
            }), null !== nD && nD.blocksMined < nD.plainsAt && (0, eD.jsxs)("div", {
              className: "OBQuestCardPlains",
              children: [(0, eD.jsx)("span", {
                className: "OBQuestCardPlainsLabel",
                children: ID("oneblockGame:obCardPlainsIn", {
                  count: nD.plainsAt - nD.blocksMined
                })
              }), (0, eD.jsx)(HD, {
                className: "OBQuestCardPlainsBar",
                progress: nD.blocksMined,
                goal: nD.plainsAt,
                hideCount: !0
              })]
            })]
          }), kD && (0, eD.jsx)("span", {
            className: "OBQuestCardBurst"
          })]
        })
      })
    }

    function HD(DD) {
      let {
        className: ED,
        progress: aD,
        goal: cD,
        hideCount: mD = !1
      } = DD;
      const kD = Math.min(aD, cD);
      return (0, eD.jsxs)("div", {
        className: PD()("OBQuestCardBar", ED),
        children: [(0, eD.jsx)("div", {
          className: "OBQuestCardBarTrack",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": cD,
          "aria-valuenow": kD,
          children: (0, eD.jsx)("div", {
            className: "OBQuestCardBarFill",
            style: {
              transform: `scaleX(${cD>0?kD/cD:0})`
            }
          })
        }), !mD && (0, eD.jsxs)("span", {
          className: "OBQuestCardBarCount",
          children: [kD, "/", cD]
        })]
      })
    }

    function QD(DD) {
      let {
        hud: ED
      } = DD;
      return (0, eD.jsx)("div", {
        ref: DD => {
          ED.setPointer(DD)
        },
        className: "OBBlockPointer",
        hidden: !0,
        children: (0, eD.jsx)("span", {
          className: "OBBlockPointerArrow"
        })
      })
    }
    const rD = {
      Maverick: "Portal Config",
      "Bling Bling": "Bank",
      Fred: "Farmer",
      Spencer: "Painter's Guild",
      Lorenzo: "Monster Hunter's Guild",
      Gill: "Farmer's Guild",
      Wren: "Travelling Trader"
    };
    const qD = 6400;

    function BD(DD, ED) {
      const aD = Math.ceil((DD - 3200) / qD);
      if (aD !== Math.ceil((ED - 3200) / qD) || aD <= 0) return null;
      const cD = aD * qD + 6;
      return [cD, 10, cD]
    }
    const JD = function(DD, ED, aD, kD) {
      let TD, {
          localPlayerId: vD
        } = kD,
        sD = [],
        ID = null,
        uD = null;
      const yD = new CD((() => {
        const DD = TD.getPositionView(vD);
        return null === DD ? null : BD(DD[0], DD[2])
      }));
      return {
        onCreate: DD => {
          TD = DD, ID = new nD(TD), uD = (0, mD.S)((0, cD.createElement)(cD.Fragment, null, (0, cD.createElement)(tD, {
            hud: yD
          }), (0, cD.createElement)(WD)))
        },
        onClose: () => {
          var DD, ED;
          null === (DD = uD) || void 0 === DD || DD(), yD.dispose(), null === (ED = ID) || void 0 === ED || ED.dispose(), ID = null
        },
        onReceivedMessageFromServer: (DD, ED) => {
          if ("oneBlockNextBlocks" === DD) sD = ED.blocks.map((DD => TD.blockNameToBlockId(DD)));
          else if ("obQuestCard" === DD) yD.receiveCard(ED);
          else if ("obGhostLedge" === DD) {
            var aD;
            null === (aD = ID) || void 0 === aD || aD.Wy(ED)
          } else "obBlockPop" === DD ? yD.receivePop(ED) : "obPhaseParty" === DD && yD.receiveParty(ED)
        },
        onAfterRender: (DD, ED) => {
          var aD;
          null === (aD = ID) || void 0 === aD || aD.afterRender(DD), yD.afterRender(ED)
        },
        My: () => {
          if (0 === sD.length) return;
          const DD = TD.getPositionView(vD),
            ED = BD(DD[0], DD[2]);
          if (!ED) return;
          const [aD, cD, mD] = ED;
          if (TD.isBlockInLoadedChunk(aD, cD, mD) && 0 === TD.getBlockId(aD, cD, mD)) {
            const DD = sD.shift();
            TD.setBlockId(aD, cD, mD, DD)
          }
        },
        onPlayerAltAction: (DD, ED, aD, cD, mD, kD) => {
          ! function(DD, ED, aD, cD) {
            if (!aD || "Mesh" !== DD.getEntityType(aD)) return !1;
            const mD = rD[DD.getEntityName(aD)];
            !!mD && DD.openShop(ED, cD, mD)
          }(TD, DD, kD, !1)
        }
      }
    }
  },
  66756: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => vD,
      d: () => nD,
      f: () => TD,
      j: () => sD,
      k: () => ID
    });
    var cD = aD(66765),
      mD = aD(66229);
    const kD = .35,
      TD = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      vD = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      nD = [.95, .2, .15];
    class sD {
      constructor() {
        this.groups = []
      }
      add(DD, ED, aD, mD, kD) {
        let TD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : cD.d;
        for (const cD of this.groups)
          if (yD(cD, mD, kD)) return cD.cells.push(DD, ED, aD), void cD.boxes.push(TD);
        this.groups.push({
          rgb: mD,
          look: kD,
          cells: [DD, ED, aD],
          boxes: [TD]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class ID {
      constructor(DD) {
        this.api = DD, this.shown = []
      }
      show(DD) {
        const ED = [];
        for (const aD of DD) {
          const DD = this.shown.findIndex((DD => {
            let {
              group: ED
            } = DD;
            return yD(ED, aD.rgb, aD.look) && SD(ED, aD)
          })); - 1 === DD ? ED.push(this.build(aD)) : (ED.push(this.shown[DD]), this.shown.splice(DD, 1))
        }
        this.dispose(), this.shown = ED
      }
      dispose() {
        for (const {
            meshes: DD
          }
          of this.shown)
          for (const ED of DD) this.api.disposeGameMesh(ED);
        this.shown = []
      }
      build(DD) {
        const {
          rgb: ED,
          look: aD,
          boxes: cD
        } = DD, TD = [ED[0] + (1 - ED[0]) * kD, ED[1] + (1 - ED[1]) * kD, ED[2] + (1 - ED[2]) * kD], vD = [this.buildMesh(DD.cells, ED, aD.alpha, ((DD, ED, mD, kD) => {
          uD(DD, ED, mD, cD[kD], aD.size, !1)
        })), this.buildMesh(DD.cells, TD, aD.alpha, ((DD, ED, mD, kD) => {
          uD(DD, ED, mD, cD[kD], aD.size, !0)
        }))];
        return aD.crossed && vD.push(this.buildMesh(DD.cells, ED, .9, ((DD, ED, cD) => {
          (0, mD.j)(DD, ED, cD, aD.size + .01, .12)
        }))), {
          group: DD,
          meshes: vD
        }
      }
      buildMesh(DD, ED, aD, cD) {
        const mD = [DD[0], DD[1], DD[2]],
          kD = [],
          TD = [];
        for (let vD = 0; vD < DD.length; vD += 3) cD(kD, TD, [DD[vD] - mD[0] + .5, DD[vD + 1] - mD[1] + .5, DD[vD + 2] - mD[2] + .5], vD / 3);
        return this.api.createGameMesh({
          positions: kD,
          indices: TD
        }, {
          rgb: [ED[0], ED[1], ED[2]],
          alpha: aD
        }, mD)
      }
    }

    function uD(DD, ED, aD, cD, kD, TD) {
      for (let vD = 0; vD < cD.length; vD += 6) {
        const nD = [0, 0, 0],
          sD = [0, 0, 0];
        for (let DD = 0; DD < 3; DD++) nD[DD] = aD[DD] + ((cD[vD + DD] + cD[vD + DD + 3]) / 2 - .5) * kD, sD[DD] = (cD[vD + DD + 3] - cD[vD + DD]) * kD;
        (0, mD.g)(DD, ED, nD, sD, TD)
      }
    }

    function yD(DD, ED, aD) {
      return DD.rgb[0] === ED[0] && DD.rgb[1] === ED[1] && DD.rgb[2] === ED[2] && DD.look === aD
    }

    function SD(DD, ED) {
      if (DD.cells.length !== ED.cells.length) return !1;
      for (let aD = 0; aD < DD.cells.length; aD++)
        if (DD.cells[aD] !== ED.cells[aD]) return !1;
      return DD.boxes.every(((DD, aD) => DD === ED.boxes[aD]))
    }
  },
  66401: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => TD,
      d: () => kD
    });
    const cD = new WeakMap;

    function mD(DD) {
      let ED = cD.get(DD);
      return ED || (ED = {
        hidden: DD.hidden,
        x: NaN,
        y: NaN
      }, cD.set(DD, ED)), ED
    }

    function kD(DD, ED) {
      const aD = mD(DD);
      aD.hidden !== ED && (aD.hidden = ED, DD.hidden = ED)
    }

    function TD(DD, ED, aD) {
      const cD = mD(DD);
      cD.x === ED && cD.y === aD || (cD.x = ED, cD.y = aD, DD.style.translate = `${ED}vw ${aD}vh`)
    }
  },
  66765: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => TD,
      f: () => uD
    });
    var cD = aD(10504),
      mD = aD(10539),
      kD = aD(10551);
    const TD = [0, 0, 0, 1, 1, 1],
      vD = (0, mD.d)([
        [2, 0, 2, 6, 6, 6]
      ]),
      nD = (0, mD.d)([
        [3, 0, 3, 5, 5, 5]
      ]),
      sD = (0, mD.d)([
        [3, 3, 3, 5, 8, 5]
      ]),
      ID = [0, 1, 2, 3].map((DD => (0, mD.d)((0, mD.n)([
        [3, 2, 0, 5, 7, 3]
      ], DD))));

    function uD(DD) {
      const {
        oR: ED,
        model: aD,
        blockModel: mD,
        meta: uD
      } = cD.m[DD];
      return void 0 !== ED ? ED : "CentreCross" === aD ? vD : null !== mD && void 0 !== mD && mD.startsWith("torch") ? uD.halfblockPlacement === kD.d.side ? ID[uD.rot - 1] : uD.halfblockPlacement === kD.d.top ? sD : nD : TD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);