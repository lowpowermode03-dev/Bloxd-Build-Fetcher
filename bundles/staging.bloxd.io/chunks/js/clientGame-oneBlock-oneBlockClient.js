export const id = 27;
export const ids = [27];
export const modules = {
  66069: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Pm,
      h: () => Dm,
      i: () => Bm,
      j: () => Lm,
      k: () => hm,
      l: () => bm,
      m: () => Fm
    });
    const dm = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      xm = [0, 1, 2, 0, 2, 3],
      Am = [4, 5];

    function Dm(mm, Hm, Um, dm, xm) {
      for (let Dm = 0; Dm < 6; Dm++) Am.includes(Dm) === xm && am(mm, Hm, Um, dm, Dm)
    }

    function Bm(mm, Hm, Um, dm) {
      for (let xm = 0; xm < 6; xm++) am(mm, Hm, Um, dm, xm)
    }

    function Pm(mm, Hm, Um, dm, xm) {
      for (let Am = 0; Am < 3; Am++) {
        const [Dm, Pm] = [(Am + 1) % 3, (Am + 2) % 3];
        for (const Lm of [-1, 1])
          for (const Fm of [-1, 1]) {
            const hm = [Um[0], Um[1], Um[2]];
            hm[Dm] += Lm * dm[Dm] / 2, hm[Pm] += Fm * dm[Pm] / 2;
            const bm = [xm, xm, xm];
            bm[Am] = dm[Am] + xm, Bm(mm, Hm, hm, bm)
          }
      }
    }

    function Lm(mm, Hm, Um, Am, Dm) {
      for (let Bm = 0; Bm < 6; Bm++)
        for (const Pm of [0, 1]) {
          const [Lm, Fm, hm] = [Pm + 2, Pm + 1, (Pm + 3) % 4], bm = mm.length / 3;
          for (const [Hm, xm] of [
              [Pm, Fm],
              [Lm, Fm],
              [Lm, hm],
              [Pm, hm]
            ])
            for (let Pm = 0; Pm < 3; Pm++) {
              const Lm = dm[3 * (4 * Bm + Hm) + Pm],
                Fm = dm[3 * (4 * Bm + xm) + Pm];
              mm.push((Lm + (Fm - Lm) * Dm) * Am / 2 + Um[Pm])
            }
          for (const mm of xm) Hm.push(bm + mm)
        }
    }

    function Fm(mm, Hm, Um) {
      const dm = [Hm[0] - mm[0], Hm[1] - mm[1], Hm[2] - mm[2]],
        xm = [(mm[0] + Hm[0]) / 2, (mm[1] + Hm[1]) / 2, (mm[2] + Hm[2]) / 2],
        Am = [];
      for (let Dm = 0; Dm < 3; Dm++) {
        const Bm = (Dm + 1) % 3,
          Pm = (Dm + 2) % 3;
        for (const Lm of [mm[Bm], Hm[Bm]])
          for (const Fm of [mm[Pm], Hm[Pm]]) {
            const mm = [0, 0, 0],
              Hm = [Um, Um, Um];
            mm[Dm] = xm[Dm], Hm[Dm] = dm[Dm] + Um, mm[Bm] = Lm, mm[Pm] = Fm, Am.push([mm, Hm])
          }
      }
      return Am
    }

    function hm(mm, Hm, Um) {
      const dm = Hm[0][0],
        xm = [],
        Am = [];
      for (const [Dm, Pm] of Hm) Bm(xm, Am, [Dm[0] - dm[0], Dm[1] - dm[1], Dm[2] - dm[2]], Pm);
      return mm.createGameMesh({
        positions: xm,
        indices: Am
      }, Um, dm)
    }

    function bm(mm, Hm, Um, dm) {
      const xm = [],
        Am = [];
      for (const [Dm, Pm, Lm, Fm, hm, bm] of Hm) Bm(xm, Am, [Fm + .5, hm + .5, bm + .5], [Dm, Pm, Lm]);
      return mm.createGameMesh({
        positions: xm,
        indices: Am
      }, Um, dm)
    }

    function am(mm, Hm, Um, Am, Dm) {
      let [Bm, Pm, Lm] = Um, [Fm, hm, bm] = Am;
      const am = mm.length / 3;
      for (let xm = 4 * Dm; xm < 4 * Dm + 4; xm++) mm.push(dm[3 * xm] * Fm / 2 + Bm, dm[3 * xm + 1] * hm / 2 + Pm, dm[3 * xm + 2] * bm / 2 + Lm);
      for (const dm of xm) Hm.push(am + dm)
    }
  },
  66550: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      default: () => Jm
    });
    var dm = Um(50),
      xm = Um(5e3),
      Am = Um(66553);
    const Dm = [1, .62, .05],
      Bm = [.35, .45, .55, .65, .55, .45].map((mm => ({
        size: .85,
        alpha: mm,
        crossed: !1
      })));
    class Pm {
      constructor(mm) {
        this.api = mm, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new Am.p(mm)
      }
      ab(mm) {
        this.cells = mm, this.shown = "", 0 === mm.length && this.meshes.dispose()
      }
      afterRender(mm) {
        if (0 === this.cells.length) return;
        this.pulseMs += mm;
        const Hm = Bm[Math.floor(this.pulseMs / 160) % Bm.length],
          Um = new Am.o,
          dm = [];
        for (let Am = 0; Am < this.cells.length; Am += 3) {
          const [mm, xm, Bm] = [this.cells[Am], this.cells[Am + 1], this.cells[Am + 2]];
          this.api.isBlockInLoadedChunk(mm, xm, Bm) && 0 === this.api.getBlockId(mm, xm, Bm) && (Um.add(mm, xm, Bm, Dm, Hm), dm.push(mm, xm, Bm))
        }
        const xm = `${Bm.indexOf(Hm)}|${dm.join(",")}`;
        xm !== this.shown && (this.shown = xm, this.meshes.show(Um.toArray()))
      }
      dispose() {
        this.meshes.dispose(), this.cells = []
      }
    }
    var Lm = Um(17),
      Fm = Um(66236);
    const hm = "obQuestCardChanged",
      bm = "obBlockPop",
      am = "obPhaseParty";
    class km {
      constructor(mm) {
        this.getOneBlockPos = mm, this.card = ["none"], this.pointer = null, this.pending = null, this.holdTimeout = null
      }
      getCard() {
        return this.card
      }
      receiveCard(mm) {
        null === this.holdTimeout ? (this.card = mm, Lm.l.Oh(hm, mm, !0), "task" === mm[0] && mm[4] && (this.holdTimeout = setTimeout((() => {
          this.holdTimeout = null;
          const mm = this.pending;
          this.pending = null, null !== mm && this.receiveCard(mm)
        }), 1e3))) : this.pending = mm
      }
      dispose() {
        null !== this.holdTimeout && (clearTimeout(this.holdTimeout), this.holdTimeout = null), this.pending = null
      }
      receivePop(mm) {
        Lm.l.Oh(bm, mm, !0)
      }
      receiveParty(mm) {
        Lm.l.Oh(am, mm, !0)
      }
      setPointer(mm) {
        this.pointer = mm
      }
      afterRender(mm) {
        const Hm = this.pointer;
        if (null === Hm) return;
        const Um = this.getOneBlockPos(),
          dm = null === Um ? null : mm.projectWorldPosToViewport([Um[0] + .5, Um[1] + 1.9, Um[2] + .5]),
          xm = null !== dm && dm.x >= 0 && dm.x <= 100 && dm.y >= 0 && dm.y <= 100;
        (0, Fm.d)(Hm, !xm), xm && (0, Fm.b)(Hm, Math.round(100 * dm.x) / 100, Math.round(100 * dm.y) / 100)
      }
    }
    var Rm = Um(2888),
      lm = Um(1934),
      Im = Um(1471),
      Nm = Um(1361);
    let sm = 1;

    function pm() {
      const [mm, Hm] = (0, dm.useState)([]), [Um, xm] = (0, dm.useState)(null);
      return (0, lm.e)(bm, (() => {
        const mm = {
          id: sm++,
          driftRem: 6 * (Math.random() - .5)
        };
        Hm((Hm => [...Hm.slice(-4), mm])), setTimeout((() => {
          Hm((Hm => Hm.filter((Hm => Hm.id !== mm.id))))
        }), 900)
      })), (0, lm.e)(am, (mm => {
        xm({
          id: sm++,
          wire: mm
        })
      })), (0, Nm.jsxs)(Nm.Fragment, {
        children: [(0, Nm.jsx)("div", {
          className: "OBBlockPops",
          children: mm.map((mm => (0, Nm.jsx)("div", {
            className: "OBBlockPop",
            style: {
              "--ob-pop-drift": `${mm.driftRem}rem`
            },
            children: (0, Nm.jsx)("span", {
              className: "OBBlockPopPlus",
              children: "+1"
            })
          }, mm.id)))
        }), null !== Um && (0, Nm.jsx)(Km, {
          wire: Um.wire,
          onDone: () => {
            xm((mm => (null === mm || void 0 === mm ? void 0 : mm.id) === Um.id ? null : mm))
          }
        }, Um.id)]
      })
    }
    const Mm = {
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

    function Km(mm) {
      let {
        wire: Hm,
        onDone: Um
      } = mm;
      const {
        t: xm
      } = (0, Im.I)(), [Am, Dm, Bm, Pm] = Hm, Lm = Object.hasOwn(Mm, Am) ? xm(Mm[Am]) : Am, Fm = (0, dm.useRef)(Um);
      return Fm.current = Um, (0, dm.useEffect)((() => {
        const mm = setTimeout((() => {
          Fm.current()
        }), 5200);
        return () => {
          clearTimeout(mm)
        }
      }), []), (0, Nm.jsxs)("div", {
        className: "OBPhaseParty",
        role: "status",
        children: [(0, Nm.jsx)("div", {
          className: "OBPhasePartyConfetti",
          children: Array.from({
            length: 26
          }, ((mm, Hm) => (0, Nm.jsx)("span", {
            style: {
              "--ob-confetti-x": 37 * Hm % 100 + "%",
              "--ob-confetti-delay": Hm % 7 * 90 + "ms",
              "--ob-confetti-spin": "" + (Hm % 2 === 0 ? 1 : -1)
            }
          }, Hm)))
        }), (0, Nm.jsxs)("div", {
          className: "OBPhasePartyPanel",
          style: {
            "--ob-phase-colour": Dm
          },
          children: [(0, Nm.jsx)("div", {
            className: "OBPhasePartyTitle",
            children: xm("oneblockGame:obPartyUnlocked", {
              phase: Lm
            })
          }), Bm.length > 0 && (0, Nm.jsxs)("div", {
            className: "OBPhasePartyNew",
            children: [(0, Nm.jsx)("span", {
              className: "OBPhasePartyNewLabel",
              children: xm("oneblockGame:obPartyNewBlocks")
            }), Bm.map((mm => (0, Nm.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, Nm.jsx)(Rm.c, {
                itemName: mm,
                amount: 1
              })
            }, mm)))]
          }), Pm && (0, Nm.jsxs)("div", {
            className: "OBPhasePartyGift",
            children: [(0, Nm.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, Nm.jsx)(Rm.c, {
                itemName: "Chest",
                amount: 1
              })
            }), xm("oneblockGame:obPartyGift")]
          })]
        })]
      })
    }
    var Qm = Um(1319),
      qm = Um.n(Qm),
      cm = Um(7279);
    const Xm = {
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

    function tm(mm) {
      let {
        hud: Hm
      } = mm;
      const Um = (0, lm.h)(hm, Hm.getCard());
      if ("none" === Um[0] || void 0 === Xm[Um[1]]) return null;
      const [, dm, xm, Am, Dm, Bm, Pm, Lm, Fm, bm] = Um;
      return (0, Nm.jsxs)(Nm.Fragment, {
        children: [(0, Nm.jsx)(jm, {
          task: Xm[dm],
          progress: xm,
          goal: Am,
          completed: Dm,
          mineFirst: Bm,
          pickBlockKey: bm,
          plains: "reach_plains" === dm ? null : {
            blocksMined: Pm,
            plainsAt: Lm
          },
          touch: Fm
        }, dm), "mine_1" === dm && 0 === xm && !Dm && (0, Nm.jsx)(Cm, {
          hud: Hm
        })]
      })
    }

    function jm(mm) {
      let {
        task: Hm,
        progress: Um,
        goal: xm,
        completed: Am,
        mineFirst: Dm,
        pickBlockKey: Bm,
        plains: Pm,
        touch: Lm
      } = mm;
      const {
        t: Fm
      } = (0, Im.I)(), [hm, bm] = (0, dm.useState)(null), am = (0, cm.S)(hm);
      let km = Fm(Lm && Hm.touchKey ? Hm.touchKey : Hm.key);
      return null !== Bm ? km = Fm("oneblockGame:obPickABlock", {
        key: Bm
      }) : Dm > 0 && (km = Fm("oneblockGame:obMineFirst", {
        count: Dm
      })), (0, Nm.jsx)("div", {
        className: qm()("OBQuestCardContainer", {
          Below: am
        }),
        children: (0, Nm.jsxs)("div", {
          ref: bm,
          className: qm()("OBQuestCard", {
            Completed: Am,
            Short: Dm > 0 || null !== Bm
          }),
          role: "status",
          children: [(0, Nm.jsxs)("span", {
            className: "OBQuestCardIcon",
            children: [(0, Nm.jsx)(Rm.c, {
              itemName: Hm.icon,
              amount: 1
            }), Am && (0, Nm.jsx)("span", {
              className: "OBQuestCardTick"
            })]
          }), (0, Nm.jsxs)("div", {
            className: "OBQuestCardBody",
            children: [(0, Nm.jsx)("div", {
              className: "OBQuestCardLine SmallTextBold",
              children: km
            }), xm > 1 && (0, Nm.jsx)(Zm, {
              className: "OBQuestCardTaskBar",
              progress: Um,
              goal: xm
            }), null !== Pm && Pm.blocksMined < Pm.plainsAt && (0, Nm.jsxs)("div", {
              className: "OBQuestCardPlains",
              children: [(0, Nm.jsx)("span", {
                className: "OBQuestCardPlainsLabel",
                children: Fm("oneblockGame:obCardPlainsIn", {
                  count: Pm.plainsAt - Pm.blocksMined
                })
              }), (0, Nm.jsx)(Zm, {
                className: "OBQuestCardPlainsBar",
                progress: Pm.blocksMined,
                goal: Pm.plainsAt,
                hideCount: !0
              })]
            })]
          }), Am && (0, Nm.jsx)("span", {
            className: "OBQuestCardBurst"
          })]
        })
      })
    }

    function Zm(mm) {
      let {
        className: Hm,
        progress: Um,
        goal: dm,
        hideCount: xm = !1
      } = mm;
      const Am = Math.min(Um, dm);
      return (0, Nm.jsxs)("div", {
        className: qm()("OBQuestCardBar", Hm),
        children: [(0, Nm.jsx)("div", {
          className: "OBQuestCardBarTrack",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": dm,
          "aria-valuenow": Am,
          children: (0, Nm.jsx)("div", {
            className: "OBQuestCardBarFill",
            style: {
              transform: `scaleX(${dm>0?Am/dm:0})`
            }
          })
        }), !xm && (0, Nm.jsxs)("span", {
          className: "OBQuestCardBarCount",
          children: [Am, "/", dm]
        })]
      })
    }

    function Cm(mm) {
      let {
        hud: Hm
      } = mm;
      return (0, Nm.jsx)("div", {
        ref: mm => {
          Hm.setPointer(mm)
        },
        className: "OBBlockPointer",
        hidden: !0,
        children: (0, Nm.jsx)("span", {
          className: "OBBlockPointerArrow"
        })
      })
    }
    const nm = {
      Maverick: "Portal Config",
      "Bling Bling": "Bank",
      Fred: "Farmer",
      Spencer: "Painter's Guild",
      Lorenzo: "Monster Hunter's Guild",
      Gill: "Farmer's Guild",
      Wren: "Travelling Trader"
    };
    const om = 6400;

    function zm(mm, Hm) {
      const Um = Math.ceil((mm - 3200) / om);
      if (Um !== Math.ceil((Hm - 3200) / om) || Um <= 0) return null;
      const dm = Um * om + 6;
      return [dm, 10, dm]
    }
    const Jm = function(mm, Hm, Um, Am) {
      let Dm, {
          localPlayerId: Bm
        } = Am,
        Lm = [],
        Fm = null,
        hm = null;
      const bm = new km((() => {
        const mm = Dm.getPositionView(Bm);
        return null === mm ? null : zm(mm[0], mm[2])
      }));
      return {
        onCreate: mm => {
          Dm = mm, Fm = new Pm(Dm), hm = (0, xm.R)((0, dm.createElement)(dm.Fragment, null, (0, dm.createElement)(tm, {
            hud: bm
          }), (0, dm.createElement)(pm)))
        },
        onClose: () => {
          var mm, Hm;
          null === (mm = hm) || void 0 === mm || mm(), bm.dispose(), null === (Hm = Fm) || void 0 === Hm || Hm.dispose(), Fm = null
        },
        onReceivedMessageFromServer: (mm, Hm) => {
          if ("oneBlockNextBlocks" === mm) Lm = Hm.blocks.map((mm => Dm.blockNameToBlockId(mm)));
          else if ("obQuestCard" === mm) bm.receiveCard(Hm);
          else if ("obGhostLedge" === mm) {
            var Um;
            null === (Um = Fm) || void 0 === Um || Um.ab(Hm)
          } else "obBlockPop" === mm ? bm.receivePop(Hm) : "obPhaseParty" === mm && bm.receiveParty(Hm)
        },
        onAfterRender: (mm, Hm) => {
          var Um;
          null === (Um = Fm) || void 0 === Um || Um.afterRender(mm), bm.afterRender(Hm)
        },
        Rb: () => {
          if (0 === Lm.length) return;
          const mm = Dm.getPositionView(Bm),
            Hm = zm(mm[0], mm[2]);
          if (!Hm) return;
          const [Um, dm, xm] = Hm;
          if (Dm.isBlockInLoadedChunk(Um, dm, xm) && 0 === Dm.getBlockId(Um, dm, xm)) {
            const mm = Lm.shift();
            Dm.setBlockId(Um, dm, xm, mm)
          }
        },
        onPlayerAltAction: (mm, Hm, Um, dm, xm, Am) => {
          ! function(mm, Hm, Um, dm) {
            if (!Um || "Mesh" !== mm.getEntityType(Um)) return !1;
            const xm = nm[mm.getEntityName(Um)];
            !!xm && mm.openShop(Hm, dm, xm)
          }(Dm, mm, Am, !1)
        }
      }
    }
  },
  66553: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Bm,
      h: () => Pm,
      l: () => Dm,
      o: () => Lm,
      p: () => Fm
    });
    var dm = Um(66559),
      xm = Um(66069);
    const Am = .35,
      Dm = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      Bm = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      Pm = [.95, .2, .15];
    class Lm {
      constructor() {
        this.groups = []
      }
      add(mm, Hm, Um, xm, Am) {
        let Dm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : dm.d;
        for (const dm of this.groups)
          if (bm(dm, xm, Am)) return dm.cells.push(mm, Hm, Um), void dm.boxes.push(Dm);
        this.groups.push({
          rgb: xm,
          look: Am,
          cells: [mm, Hm, Um],
          boxes: [Dm]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class Fm {
      constructor(mm) {
        this.api = mm, this.shown = []
      }
      show(mm) {
        const Hm = [];
        for (const Um of mm) {
          const mm = this.shown.findIndex((mm => {
            let {
              group: Hm
            } = mm;
            return bm(Hm, Um.rgb, Um.look) && am(Hm, Um)
          })); - 1 === mm ? Hm.push(this.build(Um)) : (Hm.push(this.shown[mm]), this.shown.splice(mm, 1))
        }
        this.dispose(), this.shown = Hm
      }
      dispose() {
        for (const {
            meshes: mm
          }
          of this.shown)
          for (const Hm of mm) this.api.disposeGameMesh(Hm);
        this.shown = []
      }
      build(mm) {
        const {
          rgb: Hm,
          look: Um,
          boxes: dm
        } = mm, Dm = [Hm[0] + (1 - Hm[0]) * Am, Hm[1] + (1 - Hm[1]) * Am, Hm[2] + (1 - Hm[2]) * Am], Bm = [this.buildMesh(mm.cells, Hm, Um.alpha, ((mm, Hm, xm, Am) => {
          hm(mm, Hm, xm, dm[Am], Um.size, !1)
        })), this.buildMesh(mm.cells, Dm, Um.alpha, ((mm, Hm, xm, Am) => {
          hm(mm, Hm, xm, dm[Am], Um.size, !0)
        }))];
        return Um.crossed && Bm.push(this.buildMesh(mm.cells, Hm, .9, ((mm, Hm, dm) => {
          (0, xm.j)(mm, Hm, dm, Um.size + .01, .12)
        }))), {
          group: mm,
          meshes: Bm
        }
      }
      buildMesh(mm, Hm, Um, dm) {
        const xm = [mm[0], mm[1], mm[2]],
          Am = [],
          Dm = [];
        for (let Bm = 0; Bm < mm.length; Bm += 3) dm(Am, Dm, [mm[Bm] - xm[0] + .5, mm[Bm + 1] - xm[1] + .5, mm[Bm + 2] - xm[2] + .5], Bm / 3);
        return this.api.createGameMesh({
          positions: Am,
          indices: Dm
        }, {
          rgb: [Hm[0], Hm[1], Hm[2]],
          alpha: Um
        }, xm)
      }
    }

    function hm(mm, Hm, Um, dm, Am, Dm) {
      for (let Bm = 0; Bm < dm.length; Bm += 6) {
        const Pm = [0, 0, 0],
          Lm = [0, 0, 0];
        for (let mm = 0; mm < 3; mm++) Pm[mm] = Um[mm] + ((dm[Bm + mm] + dm[Bm + mm + 3]) / 2 - .5) * Am, Lm[mm] = (dm[Bm + mm + 3] - dm[Bm + mm]) * Am;
        (0, xm.h)(mm, Hm, Pm, Lm, Dm)
      }
    }

    function bm(mm, Hm, Um) {
      return mm.rgb[0] === Hm[0] && mm.rgb[1] === Hm[1] && mm.rgb[2] === Hm[2] && mm.look === Um
    }

    function am(mm, Hm) {
      if (mm.cells.length !== Hm.cells.length) return !1;
      for (let Um = 0; Um < mm.cells.length; Um++)
        if (mm.cells[Um] !== Hm.cells[Um]) return !1;
      return mm.boxes.every(((mm, Um) => mm === Hm.boxes[Um]))
    }
  },
  66236: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Dm,
      d: () => Am
    });
    const dm = new WeakMap;

    function xm(mm) {
      let Hm = dm.get(mm);
      return Hm || (Hm = {
        hidden: mm.hidden,
        x: NaN,
        y: NaN
      }, dm.set(mm, Hm)), Hm
    }

    function Am(mm, Hm) {
      const Um = xm(mm);
      Um.hidden !== Hm && (Um.hidden = Hm, mm.hidden = Hm)
    }

    function Dm(mm, Hm, Um) {
      const dm = xm(mm);
      dm.x === Hm && dm.y === Um || (dm.x = Hm, dm.y = Um, mm.style.translate = `${Hm}vw ${Um}vh`)
    }
  },
  66559: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Dm,
      h: () => hm
    });
    var dm = Um(10466),
      xm = Um(10496),
      Am = Um(10508);
    const Dm = [0, 0, 0, 1, 1, 1],
      Bm = (0, xm.e)([
        [2, 0, 2, 6, 6, 6]
      ]),
      Pm = (0, xm.e)([
        [3, 0, 3, 5, 5, 5]
      ]),
      Lm = (0, xm.e)([
        [3, 3, 3, 5, 8, 5]
      ]),
      Fm = [0, 1, 2, 3].map((mm => (0, xm.e)((0, xm.m)([
        [3, 2, 0, 5, 7, 3]
      ], mm))));

    function hm(mm) {
      const {
        jV: Hm,
        model: Um,
        blockModel: xm,
        meta: hm
      } = dm.k[mm];
      return void 0 !== Hm ? Hm : "CentreCross" === Um ? Bm : null !== xm && void 0 !== xm && xm.startsWith("torch") ? hm.halfblockPlacement === Am.e.side ? Fm[hm.rot - 1] : hm.halfblockPlacement === Am.e.top ? Lm : Pm : Dm
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);