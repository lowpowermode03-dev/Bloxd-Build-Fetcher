export const id = 27;
export const ids = [27];
export const modules = {
  65784: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Ym,
      i: () => nm,
      k: () => gm,
      o: () => cm,
      r: () => ym,
      s: () => em,
      u: () => Km
    });
    const am = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      Xm = [0, 1, 2, 0, 2, 3],
      Om = [4, 5];

    function nm(mm, xm, Qm, am, Xm) {
      for (let nm = 0; nm < 6; nm++) Om.includes(nm) === Xm && Fm(mm, xm, Qm, am, nm)
    }

    function gm(mm, xm, Qm, am) {
      for (let Xm = 0; Xm < 6; Xm++) Fm(mm, xm, Qm, am, Xm)
    }

    function Ym(mm, xm, Qm, am, Xm) {
      for (let Om = 0; Om < 3; Om++) {
        const [nm, Ym] = [(Om + 1) % 3, (Om + 2) % 3];
        for (const cm of [-1, 1])
          for (const Km of [-1, 1]) {
            const ym = [Qm[0], Qm[1], Qm[2]];
            ym[nm] += cm * am[nm] / 2, ym[Ym] += Km * am[Ym] / 2;
            const em = [Xm, Xm, Xm];
            em[Om] = am[Om] + Xm, gm(mm, xm, ym, em)
          }
      }
    }

    function cm(mm, xm, Qm, Om, nm) {
      for (let gm = 0; gm < 6; gm++)
        for (const Ym of [0, 1]) {
          const [cm, Km, ym] = [Ym + 2, Ym + 1, (Ym + 3) % 4], em = mm.length / 3;
          for (const [xm, Xm] of [
              [Ym, Km],
              [cm, Km],
              [cm, ym],
              [Ym, ym]
            ])
            for (let Ym = 0; Ym < 3; Ym++) {
              const cm = am[3 * (4 * gm + xm) + Ym],
                Km = am[3 * (4 * gm + Xm) + Ym];
              mm.push((cm + (Km - cm) * nm) * Om / 2 + Qm[Ym])
            }
          for (const mm of Xm) xm.push(em + mm)
        }
    }

    function Km(mm, xm, Qm) {
      const am = [xm[0] - mm[0], xm[1] - mm[1], xm[2] - mm[2]],
        Xm = [(mm[0] + xm[0]) / 2, (mm[1] + xm[1]) / 2, (mm[2] + xm[2]) / 2],
        Om = [];
      for (let nm = 0; nm < 3; nm++) {
        const gm = (nm + 1) % 3,
          Ym = (nm + 2) % 3;
        for (const cm of [mm[gm], xm[gm]])
          for (const Km of [mm[Ym], xm[Ym]]) {
            const mm = [0, 0, 0],
              xm = [Qm, Qm, Qm];
            mm[nm] = Xm[nm], xm[nm] = am[nm] + Qm, mm[gm] = cm, mm[Ym] = Km, Om.push([mm, xm])
          }
      }
      return Om
    }

    function ym(mm, xm, Qm) {
      const am = xm[0][0],
        Xm = [],
        Om = [];
      for (const [nm, Ym] of xm) gm(Xm, Om, [nm[0] - am[0], nm[1] - am[1], nm[2] - am[2]], Ym);
      return mm.createGameMesh({
        positions: Xm,
        indices: Om
      }, Qm, am)
    }

    function em(mm, xm, Qm, am) {
      const Xm = [],
        Om = [];
      for (const [nm, Ym, cm, Km, ym, em] of xm) gm(Xm, Om, [Km + .5, ym + .5, em + .5], [nm, Ym, cm]);
      return mm.createGameMesh({
        positions: Xm,
        indices: Om
      }, Qm, am)
    }

    function Fm(mm, xm, Qm, Om, nm) {
      let [gm, Ym, cm] = Qm, [Km, ym, em] = Om;
      const Fm = mm.length / 3;
      for (let Xm = 4 * nm; Xm < 4 * nm + 4; Xm++) mm.push(am[3 * Xm] * Km / 2 + gm, am[3 * Xm + 1] * ym / 2 + Ym, am[3 * Xm + 2] * em / 2 + cm);
      for (const am of Xm) xm.push(Fm + am)
    }
  },
  66318: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      default: () => Nm
    });
    var am = Qm(54),
      Xm = Qm(5094),
      Om = Qm(66320);
    const nm = [1, .62, .05],
      gm = [.35, .45, .55, .65, .55, .45].map((mm => ({
        size: .85,
        alpha: mm,
        crossed: !1
      })));
    class Ym {
      constructor(mm) {
        this.api = mm, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new Om.l(mm)
      }
      Dy(mm) {
        this.cells = mm, this.shown = "", 0 === mm.length && this.meshes.dispose()
      }
      afterRender(mm) {
        if (0 === this.cells.length) return;
        this.pulseMs += mm;
        const xm = gm[Math.floor(this.pulseMs / 160) % gm.length],
          Qm = new Om.k,
          am = [];
        for (let Om = 0; Om < this.cells.length; Om += 3) {
          const [mm, Xm, gm] = [this.cells[Om], this.cells[Om + 1], this.cells[Om + 2]];
          this.api.isBlockInLoadedChunk(mm, Xm, gm) && 0 === this.api.getBlockId(mm, Xm, gm) && (Qm.add(mm, Xm, gm, nm, xm), am.push(mm, Xm, gm))
        }
        const Xm = `${gm.indexOf(xm)}|${am.join(",")}`;
        Xm !== this.shown && (this.shown = Xm, this.meshes.show(Qm.toArray()))
      }
      dispose() {
        this.meshes.dispose(), this.cells = []
      }
    }
    var cm = Qm(23),
      Km = Qm(65959);
    const ym = "obQuestCardChanged",
      em = "obBlockPop",
      Fm = "obPhaseParty";
    class bm {
      constructor(mm) {
        this.getOneBlockPos = mm, this.card = ["none"], this.pointer = null, this.pending = null, this.holdTimeout = null
      }
      getCard() {
        return this.card
      }
      receiveCard(mm) {
        null === this.holdTimeout ? (this.card = mm, cm.k.LK(ym, mm, !0), "task" === mm[0] && mm[4] && (this.holdTimeout = setTimeout((() => {
          this.holdTimeout = null;
          const mm = this.pending;
          this.pending = null, null !== mm && this.receiveCard(mm)
        }), 1e3))) : this.pending = mm
      }
      dispose() {
        null !== this.holdTimeout && (clearTimeout(this.holdTimeout), this.holdTimeout = null), this.pending = null
      }
      receivePop(mm) {
        cm.k.LK(em, mm, !0)
      }
      receiveParty(mm) {
        cm.k.LK(Fm, mm, !0)
      }
      setPointer(mm) {
        this.pointer = mm
      }
      afterRender(mm) {
        const xm = this.pointer;
        if (null === xm) return;
        const Qm = this.getOneBlockPos(),
          am = null === Qm ? null : mm.projectWorldPosToViewport([Qm[0] + .5, Qm[1] + 1.9, Qm[2] + .5]),
          Xm = null !== am && am.x >= 0 && am.x <= 100 && am.y >= 0 && am.y <= 100;
        (0, Km.g)(xm, !Xm), Xm && (0, Km.d)(xm, Math.round(100 * am.x) / 100, Math.round(100 * am.y) / 100)
      }
    }
    var Vm = Qm(2873),
      Dm = Qm(1920),
      um = Qm(1469),
      Pm = Qm(1375);
    let tm = 1;

    function Jm() {
      const [mm, xm] = (0, am.useState)([]), [Qm, Xm] = (0, am.useState)(null);
      return (0, Dm.d)(em, (() => {
        const mm = {
          id: tm++,
          driftRem: 6 * (Math.random() - .5)
        };
        xm((xm => [...xm.slice(-4), mm])), setTimeout((() => {
          xm((xm => xm.filter((xm => xm.id !== mm.id))))
        }), 900)
      })), (0, Dm.d)(Fm, (mm => {
        Xm({
          id: tm++,
          wire: mm
        })
      })), (0, Pm.jsxs)(Pm.Fragment, {
        children: [(0, Pm.jsx)("div", {
          className: "OBBlockPops",
          children: mm.map((mm => (0, Pm.jsx)("div", {
            className: "OBBlockPop",
            style: {
              "--ob-pop-drift": `${mm.driftRem}rem`
            },
            children: (0, Pm.jsx)("span", {
              className: "OBBlockPopPlus",
              children: "+1"
            })
          }, mm.id)))
        }), null !== Qm && (0, Pm.jsx)(Zm, {
          wire: Qm.wire,
          onDone: () => {
            Xm((mm => (null === mm || void 0 === mm ? void 0 : mm.id) === Qm.id ? null : mm))
          }
        }, Qm.id)]
      })
    }
    const Am = {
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

    function Zm(mm) {
      let {
        wire: xm,
        onDone: Qm
      } = mm;
      const {
        t: Xm
      } = (0, um.A)(), [Om, nm, gm, Ym] = xm, cm = Object.hasOwn(Am, Om) ? Xm(Am[Om]) : Om, Km = (0, am.useRef)(Qm);
      return Km.current = Qm, (0, am.useEffect)((() => {
        const mm = setTimeout((() => {
          Km.current()
        }), 5200);
        return () => {
          clearTimeout(mm)
        }
      }), []), (0, Pm.jsxs)("div", {
        className: "OBPhaseParty",
        role: "status",
        children: [(0, Pm.jsx)("div", {
          className: "OBPhasePartyConfetti",
          children: Array.from({
            length: 26
          }, ((mm, xm) => (0, Pm.jsx)("span", {
            style: {
              "--ob-confetti-x": 37 * xm % 100 + "%",
              "--ob-confetti-delay": xm % 7 * 90 + "ms",
              "--ob-confetti-spin": "" + (xm % 2 === 0 ? 1 : -1)
            }
          }, xm)))
        }), (0, Pm.jsxs)("div", {
          className: "OBPhasePartyPanel",
          style: {
            "--ob-phase-colour": nm
          },
          children: [(0, Pm.jsx)("div", {
            className: "OBPhasePartyTitle",
            children: Xm("oneblockGame:obPartyUnlocked", {
              phase: cm
            })
          }), gm.length > 0 && (0, Pm.jsxs)("div", {
            className: "OBPhasePartyNew",
            children: [(0, Pm.jsx)("span", {
              className: "OBPhasePartyNewLabel",
              children: Xm("oneblockGame:obPartyNewBlocks")
            }), gm.map((mm => (0, Pm.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, Pm.jsx)(Vm.d, {
                itemName: mm,
                amount: 1
              })
            }, mm)))]
          }), Ym && (0, Pm.jsxs)("div", {
            className: "OBPhasePartyGift",
            children: [(0, Pm.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, Pm.jsx)(Vm.d, {
                itemName: "Chest",
                amount: 1
              })
            }), Xm("oneblockGame:obPartyGift")]
          })]
        })]
      })
    }
    var km = Qm(1349),
      om = Qm.n(km),
      Sm = Qm(7309);
    const Tm = {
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

    function rm(mm) {
      let {
        hud: xm
      } = mm;
      const Qm = (0, Dm.h)(ym, xm.getCard());
      if ("none" === Qm[0] || void 0 === Tm[Qm[1]]) return null;
      const [, am, Xm, Om, nm, gm, Ym, cm, Km, em] = Qm;
      return (0, Pm.jsxs)(Pm.Fragment, {
        children: [(0, Pm.jsx)(dm, {
          task: Tm[am],
          progress: Xm,
          goal: Om,
          completed: nm,
          mineFirst: gm,
          pickBlockKey: em,
          plains: "reach_plains" === am ? null : {
            blocksMined: Ym,
            plainsAt: cm
          },
          touch: Km
        }, am), "mine_1" === am && 0 === Xm && !nm && (0, Pm.jsx)(Gm, {
          hud: xm
        })]
      })
    }

    function dm(mm) {
      let {
        task: xm,
        progress: Qm,
        goal: Xm,
        completed: Om,
        mineFirst: nm,
        pickBlockKey: gm,
        plains: Ym,
        touch: cm
      } = mm;
      const {
        t: Km
      } = (0, um.A)(), [ym, em] = (0, am.useState)(null), Fm = (0, Sm.J)(ym);
      let bm = Km(cm && xm.touchKey ? xm.touchKey : xm.key);
      return null !== gm ? bm = Km("oneblockGame:obPickABlock", {
        key: gm
      }) : nm > 0 && (bm = Km("oneblockGame:obMineFirst", {
        count: nm
      })), (0, Pm.jsx)("div", {
        className: om()("OBQuestCardContainer", {
          Below: Fm
        }),
        children: (0, Pm.jsxs)("div", {
          ref: em,
          className: om()("OBQuestCard", {
            Completed: Om,
            Short: nm > 0 || null !== gm
          }),
          role: "status",
          children: [(0, Pm.jsxs)("span", {
            className: "OBQuestCardIcon",
            children: [(0, Pm.jsx)(Vm.d, {
              itemName: xm.icon,
              amount: 1
            }), Om && (0, Pm.jsx)("span", {
              className: "OBQuestCardTick"
            })]
          }), (0, Pm.jsxs)("div", {
            className: "OBQuestCardBody",
            children: [(0, Pm.jsx)("div", {
              className: "OBQuestCardLine SmallTextBold",
              children: bm
            }), Xm > 1 && (0, Pm.jsx)(sm, {
              className: "OBQuestCardTaskBar",
              progress: Qm,
              goal: Xm
            }), null !== Ym && Ym.blocksMined < Ym.plainsAt && (0, Pm.jsxs)("div", {
              className: "OBQuestCardPlains",
              children: [(0, Pm.jsx)("span", {
                className: "OBQuestCardPlainsLabel",
                children: Km("oneblockGame:obCardPlainsIn", {
                  count: Ym.plainsAt - Ym.blocksMined
                })
              }), (0, Pm.jsx)(sm, {
                className: "OBQuestCardPlainsBar",
                progress: Ym.blocksMined,
                goal: Ym.plainsAt,
                hideCount: !0
              })]
            })]
          }), Om && (0, Pm.jsx)("span", {
            className: "OBQuestCardBurst"
          })]
        })
      })
    }

    function sm(mm) {
      let {
        className: xm,
        progress: Qm,
        goal: am,
        hideCount: Xm = !1
      } = mm;
      const Om = Math.min(Qm, am);
      return (0, Pm.jsxs)("div", {
        className: om()("OBQuestCardBar", xm),
        children: [(0, Pm.jsx)("div", {
          className: "OBQuestCardBarTrack",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": am,
          "aria-valuenow": Om,
          children: (0, Pm.jsx)("div", {
            className: "OBQuestCardBarFill",
            style: {
              transform: `scaleX(${am>0?Om/am:0})`
            }
          })
        }), !Xm && (0, Pm.jsxs)("span", {
          className: "OBQuestCardBarCount",
          children: [Om, "/", am]
        })]
      })
    }

    function Gm(mm) {
      let {
        hud: xm
      } = mm;
      return (0, Pm.jsx)("div", {
        ref: mm => {
          xm.setPointer(mm)
        },
        className: "OBBlockPointer",
        hidden: !0,
        children: (0, Pm.jsx)("span", {
          className: "OBBlockPointerArrow"
        })
      })
    }
    const fm = {
      Maverick: "Portal Config",
      "Bling Bling": "Bank",
      Fred: "Farmer",
      Spencer: "Painter's Guild",
      Lorenzo: "Monster Hunter's Guild",
      Gill: "Farmer's Guild",
      Wren: "Travelling Trader"
    };
    const hm = 6400;

    function Um(mm, xm) {
      const Qm = Math.ceil((mm - 3200) / hm);
      if (Qm !== Math.ceil((xm - 3200) / hm) || Qm <= 0) return null;
      const am = Qm * hm + 6;
      return [am, 10, am]
    }
    const Nm = function(mm, xm, Qm, Om) {
      let nm, {
          localPlayerId: gm
        } = Om,
        cm = [],
        Km = null,
        ym = null;
      const em = new bm((() => {
        const mm = nm.getPositionView(gm);
        return null === mm ? null : Um(mm[0], mm[2])
      }));
      return {
        onCreate: mm => {
          nm = mm, Km = new Ym(nm), ym = (0, Xm.P)((0, am.createElement)(am.Fragment, null, (0, am.createElement)(rm, {
            hud: em
          }), (0, am.createElement)(Jm)))
        },
        onClose: () => {
          var mm, xm;
          null === (mm = ym) || void 0 === mm || mm(), em.dispose(), null === (xm = Km) || void 0 === xm || xm.dispose(), Km = null
        },
        onReceivedMessageFromServer: (mm, xm) => {
          if ("oneBlockNextBlocks" === mm) cm = xm.blocks.map((mm => nm.blockNameToBlockId(mm)));
          else if ("obQuestCard" === mm) em.receiveCard(xm);
          else if ("obGhostLedge" === mm) {
            var Qm;
            null === (Qm = Km) || void 0 === Qm || Qm.Dy(xm)
          } else "obBlockPop" === mm ? em.receivePop(xm) : "obPhaseParty" === mm && em.receiveParty(xm)
        },
        onAfterRender: (mm, xm) => {
          var Qm;
          null === (Qm = Km) || void 0 === Qm || Qm.afterRender(mm), em.afterRender(xm)
        },
        Py: () => {
          if (0 === cm.length) return;
          const mm = nm.getPositionView(gm),
            xm = Um(mm[0], mm[2]);
          if (!xm) return;
          const [Qm, am, Xm] = xm;
          if (nm.isBlockInLoadedChunk(Qm, am, Xm) && 0 === nm.getBlockId(Qm, am, Xm)) {
            const mm = cm.shift();
            nm.setBlockId(Qm, am, Xm, mm)
          }
        },
        onPlayerAltAction: (mm, xm, Qm, am, Xm, Om) => {
          ! function(mm, xm, Qm, am) {
            if (!Qm || "Mesh" !== mm.getEntityType(Qm)) return !1;
            const Xm = fm[mm.getEntityName(Qm)];
            !!Xm && mm.openShop(xm, am, Xm)
          }(nm, mm, Om, !1)
        }
      }
    }
  },
  66320: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => gm,
      f: () => Ym,
      g: () => nm,
      k: () => cm,
      l: () => Km
    });
    var am = Qm(66325),
      Xm = Qm(65784);
    const Om = .35,
      nm = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      gm = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      Ym = [.95, .2, .15];
    class cm {
      constructor() {
        this.groups = []
      }
      add(mm, xm, Qm, Xm, Om) {
        let nm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : am.d;
        for (const am of this.groups)
          if (em(am, Xm, Om)) return am.cells.push(mm, xm, Qm), void am.boxes.push(nm);
        this.groups.push({
          rgb: Xm,
          look: Om,
          cells: [mm, xm, Qm],
          boxes: [nm]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class Km {
      constructor(mm) {
        this.api = mm, this.shown = []
      }
      show(mm) {
        const xm = [];
        for (const Qm of mm) {
          const mm = this.shown.findIndex((mm => {
            let {
              group: xm
            } = mm;
            return em(xm, Qm.rgb, Qm.look) && Fm(xm, Qm)
          })); - 1 === mm ? xm.push(this.build(Qm)) : (xm.push(this.shown[mm]), this.shown.splice(mm, 1))
        }
        this.dispose(), this.shown = xm
      }
      dispose() {
        for (const {
            meshes: mm
          }
          of this.shown)
          for (const xm of mm) this.api.disposeGameMesh(xm);
        this.shown = []
      }
      build(mm) {
        const {
          rgb: xm,
          look: Qm,
          boxes: am
        } = mm, nm = [xm[0] + (1 - xm[0]) * Om, xm[1] + (1 - xm[1]) * Om, xm[2] + (1 - xm[2]) * Om], gm = [this.buildMesh(mm.cells, xm, Qm.alpha, ((mm, xm, Xm, Om) => {
          ym(mm, xm, Xm, am[Om], Qm.size, !1)
        })), this.buildMesh(mm.cells, nm, Qm.alpha, ((mm, xm, Xm, Om) => {
          ym(mm, xm, Xm, am[Om], Qm.size, !0)
        }))];
        return Qm.crossed && gm.push(this.buildMesh(mm.cells, xm, .9, ((mm, xm, am) => {
          (0, Xm.o)(mm, xm, am, Qm.size + .01, .12)
        }))), {
          group: mm,
          meshes: gm
        }
      }
      buildMesh(mm, xm, Qm, am) {
        const Xm = [mm[0], mm[1], mm[2]],
          Om = [],
          nm = [];
        for (let gm = 0; gm < mm.length; gm += 3) am(Om, nm, [mm[gm] - Xm[0] + .5, mm[gm + 1] - Xm[1] + .5, mm[gm + 2] - Xm[2] + .5], gm / 3);
        return this.api.createGameMesh({
          positions: Om,
          indices: nm
        }, {
          rgb: [xm[0], xm[1], xm[2]],
          alpha: Qm
        }, Xm)
      }
    }

    function ym(mm, xm, Qm, am, Om, nm) {
      for (let gm = 0; gm < am.length; gm += 6) {
        const Ym = [0, 0, 0],
          cm = [0, 0, 0];
        for (let mm = 0; mm < 3; mm++) Ym[mm] = Qm[mm] + ((am[gm + mm] + am[gm + mm + 3]) / 2 - .5) * Om, cm[mm] = (am[gm + mm + 3] - am[gm + mm]) * Om;
        (0, Xm.i)(mm, xm, Ym, cm, nm)
      }
    }

    function em(mm, xm, Qm) {
      return mm.rgb[0] === xm[0] && mm.rgb[1] === xm[1] && mm.rgb[2] === xm[2] && mm.look === Qm
    }

    function Fm(mm, xm) {
      if (mm.cells.length !== xm.cells.length) return !1;
      for (let Qm = 0; Qm < mm.cells.length; Qm++)
        if (mm.cells[Qm] !== xm.cells[Qm]) return !1;
      return mm.boxes.every(((mm, Qm) => mm === xm.boxes[Qm]))
    }
  },
  65959: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => nm,
      g: () => Om
    });
    const am = new WeakMap;

    function Xm(mm) {
      let xm = am.get(mm);
      return xm || (xm = {
        hidden: mm.hidden,
        x: NaN,
        y: NaN
      }, am.set(mm, xm)), xm
    }

    function Om(mm, xm) {
      const Qm = Xm(mm);
      Qm.hidden !== xm && (Qm.hidden = xm, mm.hidden = xm)
    }

    function nm(mm, xm, Qm) {
      const am = Xm(mm);
      am.x === xm && am.y === Qm || (am.x = xm, am.y = Qm, mm.style.translate = `${xm}vw ${Qm}vh`)
    }
  },
  66325: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => nm,
      h: () => ym
    });
    var am = Qm(10442),
      Xm = Qm(10463),
      Om = Qm(10480);
    const nm = [0, 0, 0, 1, 1, 1],
      gm = (0, Xm.b)([
        [2, 0, 2, 6, 6, 6]
      ]),
      Ym = (0, Xm.b)([
        [3, 0, 3, 5, 5, 5]
      ]),
      cm = (0, Xm.b)([
        [3, 3, 3, 5, 8, 5]
      ]),
      Km = [0, 1, 2, 3].map((mm => (0, Xm.b)((0, Xm.m)([
        [3, 2, 0, 5, 7, 3]
      ], mm))));

    function ym(mm) {
      const {
        pE: xm,
        model: Qm,
        blockModel: Xm,
        meta: ym
      } = am.k[mm];
      return void 0 !== xm ? xm : "CentreCross" === Qm ? gm : null !== Xm && void 0 !== Xm && Xm.startsWith("torch") ? ym.halfblockPlacement === Om.e.side ? Km[ym.rot - 1] : ym.halfblockPlacement === Om.e.top ? cm : Ym : nm
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);