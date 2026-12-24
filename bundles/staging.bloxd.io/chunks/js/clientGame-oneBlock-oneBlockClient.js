export const id = 27;
export const ids = [27];
export const modules = {
  65270: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Gi,
      g: () => mi,
      h: () => li,
      k: () => Ii,
      m: () => Si,
      p: () => Pi,
      s: () => vi
    });
    const ei = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      Ri = [0, 1, 2, 0, 2, 3],
      Wi = [4, 5];

    function mi(ii, ui, Ui, ei, Ri) {
      for (let mi = 0; mi < 6; mi++) Wi.includes(mi) === Ri && Di(ii, ui, Ui, ei, mi)
    }

    function li(ii, ui, Ui, ei) {
      for (let Ri = 0; Ri < 6; Ri++) Di(ii, ui, Ui, ei, Ri)
    }

    function Gi(ii, ui, Ui, ei, Ri) {
      for (let Wi = 0; Wi < 3; Wi++) {
        const [mi, Gi] = [(Wi + 1) % 3, (Wi + 2) % 3];
        for (const Ii of [-1, 1])
          for (const vi of [-1, 1]) {
            const Si = [Ui[0], Ui[1], Ui[2]];
            Si[mi] += Ii * ei[mi] / 2, Si[Gi] += vi * ei[Gi] / 2;
            const Pi = [Ri, Ri, Ri];
            Pi[Wi] = ei[Wi] + Ri, li(ii, ui, Si, Pi)
          }
      }
    }

    function Ii(ii, ui, Ui, Wi, mi) {
      for (let li = 0; li < 6; li++)
        for (const Gi of [0, 1]) {
          const [Ii, vi, Si] = [Gi + 2, Gi + 1, (Gi + 3) % 4], Pi = ii.length / 3;
          for (const [ui, Ri] of [
              [Gi, vi],
              [Ii, vi],
              [Ii, Si],
              [Gi, Si]
            ])
            for (let Gi = 0; Gi < 3; Gi++) {
              const Ii = ei[3 * (4 * li + ui) + Gi],
                vi = ei[3 * (4 * li + Ri) + Gi];
              ii.push((Ii + (vi - Ii) * mi) * Wi / 2 + Ui[Gi])
            }
          for (const ii of Ri) ui.push(Pi + ii)
        }
    }

    function vi(ii, ui, Ui) {
      const ei = [ui[0] - ii[0], ui[1] - ii[1], ui[2] - ii[2]],
        Ri = [(ii[0] + ui[0]) / 2, (ii[1] + ui[1]) / 2, (ii[2] + ui[2]) / 2],
        Wi = [];
      for (let mi = 0; mi < 3; mi++) {
        const li = (mi + 1) % 3,
          Gi = (mi + 2) % 3;
        for (const Ii of [ii[li], ui[li]])
          for (const vi of [ii[Gi], ui[Gi]]) {
            const ii = [0, 0, 0],
              ui = [Ui, Ui, Ui];
            ii[mi] = Ri[mi], ui[mi] = ei[mi] + Ui, ii[li] = Ii, ii[Gi] = vi, Wi.push([ii, ui])
          }
      }
      return Wi
    }

    function Si(ii, ui, Ui) {
      const ei = ui[0][0],
        Ri = [],
        Wi = [];
      for (const [mi, Gi] of ui) li(Ri, Wi, [mi[0] - ei[0], mi[1] - ei[1], mi[2] - ei[2]], Gi);
      return ii.createGameMesh({
        positions: Ri,
        indices: Wi
      }, Ui, ei)
    }

    function Pi(ii, ui, Ui, ei) {
      const Ri = [],
        Wi = [];
      for (const [mi, Gi, Ii, vi, Si, Pi] of ui) li(Ri, Wi, [vi + .5, Si + .5, Pi + .5], [mi, Gi, Ii]);
      return ii.createGameMesh({
        positions: Ri,
        indices: Wi
      }, Ui, ei)
    }

    function Di(ii, ui, Ui, Wi, mi) {
      let [li, Gi, Ii] = Ui, [vi, Si, Pi] = Wi;
      const Di = ii.length / 3;
      for (let Ri = 4 * mi; Ri < 4 * mi + 4; Ri++) ii.push(ei[3 * Ri] * vi / 2 + li, ei[3 * Ri + 1] * Si / 2 + Gi, ei[3 * Ri + 2] * Pi / 2 + Ii);
      for (const ei of Ri) ui.push(Di + ei)
    }
  },
  65849: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      default: () => Ni
    });
    var ei = Ui(80),
      Ri = Ui(4573),
      Wi = Ui(65852);
    const mi = [1, .62, .05],
      li = [.35, .45, .55, .65, .55, .45].map((ii => ({
        size: .85,
        alpha: ii,
        crossed: !1
      })));
    class Gi {
      constructor(ii) {
        this.api = ii, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new Wi.o(ii)
      }
      oS(ii) {
        this.cells = ii, this.shown = "", 0 === ii.length && this.meshes.dispose()
      }
      afterRender(ii) {
        if (0 === this.cells.length) return;
        this.pulseMs += ii;
        const ui = li[Math.floor(this.pulseMs / 160) % li.length],
          Ui = new Wi.n,
          ei = [];
        for (let Wi = 0; Wi < this.cells.length; Wi += 3) {
          const [ii, Ri, li] = [this.cells[Wi], this.cells[Wi + 1], this.cells[Wi + 2]];
          this.api.isBlockInLoadedChunk(ii, Ri, li) && 0 === this.api.getBlockId(ii, Ri, li) && (Ui.add(ii, Ri, li, mi, ui), ei.push(ii, Ri, li))
        }
        const Ri = `${li.indexOf(ui)}|${ei.join(",")}`;
        Ri !== this.shown && (this.shown = Ri, this.meshes.show(Ui.toArray()))
      }
      dispose() {
        this.meshes.dispose(), this.cells = []
      }
    }
    var Ii = Ui(31),
      vi = Ui(65478);
    const Si = "obQuestCardChanged",
      Pi = "obBlockPop",
      Di = "obPhaseParty";
    class Zi {
      constructor(ii) {
        this.getOneBlockPos = ii, this.card = ["none"], this.pointer = null, this.pending = null, this.holdTimeout = null
      }
      getCard() {
        return this.card
      }
      receiveCard(ii) {
        null === this.holdTimeout ? (this.card = ii, Ii.h.dS(Si, ii, !0), "task" === ii[0] && ii[4] && (this.holdTimeout = setTimeout((() => {
          this.holdTimeout = null;
          const ii = this.pending;
          this.pending = null, null !== ii && this.receiveCard(ii)
        }), 1e3))) : this.pending = ii
      }
      dispose() {
        null !== this.holdTimeout && (clearTimeout(this.holdTimeout), this.holdTimeout = null), this.pending = null
      }
      receivePop(ii) {
        Ii.h.dS(Pi, ii, !0)
      }
      receiveParty(ii) {
        Ii.h.dS(Di, ii, !0)
      }
      setPointer(ii) {
        this.pointer = ii
      }
      afterRender(ii) {
        const ui = this.pointer;
        if (null === ui) return;
        const Ui = this.getOneBlockPos(),
          ei = null === Ui ? null : ii.projectWorldPosToViewport([Ui[0] + .5, Ui[1] + 1.9, Ui[2] + .5]),
          Ri = null !== ei && ei.x >= 0 && ei.x <= 100 && ei.y >= 0 && ei.y <= 100;
        (0, vi.c)(ui, !Ri), Ri && (0, vi.b)(ui, Math.round(100 * ei.x) / 100, Math.round(100 * ei.y) / 100)
      }
    }
    var Xi = Ui(2778),
      Qi = Ui(1928),
      zi = Ui(1470),
      Yi = Ui(1366);
    let di = 1;

    function si() {
      const [ii, ui] = (0, ei.useState)([]), [Ui, Ri] = (0, ei.useState)(null);
      return (0, Qi.h)(Pi, (() => {
        const ii = {
          id: di++,
          driftRem: 6 * (Math.random() - .5)
        };
        ui((ui => [...ui.slice(-4), ii])), setTimeout((() => {
          ui((ui => ui.filter((ui => ui.id !== ii.id))))
        }), 900)
      })), (0, Qi.h)(Di, (ii => {
        Ri({
          id: di++,
          wire: ii
        })
      })), (0, Yi.jsxs)(Yi.Fragment, {
        children: [(0, Yi.jsx)("div", {
          className: "OBBlockPops",
          children: ii.map((ii => (0, Yi.jsx)("div", {
            className: "OBBlockPop",
            style: {
              "--ob-pop-drift": `${ii.driftRem}rem`
            },
            children: (0, Yi.jsx)("span", {
              className: "OBBlockPopPlus",
              children: "+1"
            })
          }, ii.id)))
        }), null !== Ui && (0, Yi.jsx)(ti, {
          wire: Ui.wire,
          onDone: () => {
            Ri((ii => (null === ii || void 0 === ii ? void 0 : ii.id) === Ui.id ? null : ii))
          }
        }, Ui.id)]
      })
    }
    const Oi = {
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

    function ti(ii) {
      let {
        wire: ui,
        onDone: Ui
      } = ii;
      const {
        t: Ri
      } = (0, zi.H)(), [Wi, mi, li, Gi] = ui, Ii = Object.hasOwn(Oi, Wi) ? Ri(Oi[Wi]) : Wi, vi = (0, ei.useRef)(Ui);
      return vi.current = Ui, (0, ei.useEffect)((() => {
        const ii = setTimeout((() => {
          vi.current()
        }), 5200);
        return () => {
          clearTimeout(ii)
        }
      }), []), (0, Yi.jsxs)("div", {
        className: "OBPhaseParty",
        role: "status",
        children: [(0, Yi.jsx)("div", {
          className: "OBPhasePartyConfetti",
          children: Array.from({
            length: 26
          }, ((ii, ui) => (0, Yi.jsx)("span", {
            style: {
              "--ob-confetti-x": 37 * ui % 100 + "%",
              "--ob-confetti-delay": ui % 7 * 90 + "ms",
              "--ob-confetti-spin": "" + (ui % 2 === 0 ? 1 : -1)
            }
          }, ui)))
        }), (0, Yi.jsxs)("div", {
          className: "OBPhasePartyPanel",
          style: {
            "--ob-phase-colour": mi
          },
          children: [(0, Yi.jsx)("div", {
            className: "OBPhasePartyTitle",
            children: Ri("oneblockGame:obPartyUnlocked", {
              phase: Ii
            })
          }), li.length > 0 && (0, Yi.jsxs)("div", {
            className: "OBPhasePartyNew",
            children: [(0, Yi.jsx)("span", {
              className: "OBPhasePartyNewLabel",
              children: Ri("oneblockGame:obPartyNewBlocks")
            }), li.map((ii => (0, Yi.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, Yi.jsx)(Xi.c, {
                itemName: ii,
                amount: 1
              })
            }, ii)))]
          }), Gi && (0, Yi.jsxs)("div", {
            className: "OBPhasePartyGift",
            children: [(0, Yi.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, Yi.jsx)(Xi.c, {
                itemName: "Chest",
                amount: 1
              })
            }), Ri("oneblockGame:obPartyGift")]
          })]
        })]
      })
    }
    var Ti = Ui(1320),
      qi = Ui.n(Ti),
      gi = Ui(6929);
    const ri = {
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

    function ki(ii) {
      let {
        hud: ui
      } = ii;
      const Ui = (0, Qi.i)(Si, ui.getCard());
      if ("none" === Ui[0] || void 0 === ri[Ui[1]]) return null;
      const [, ei, Ri, Wi, mi, li, Gi, Ii, vi, Pi] = Ui;
      return (0, Yi.jsxs)(Yi.Fragment, {
        children: [(0, Yi.jsx)(ji, {
          task: ri[ei],
          progress: Ri,
          goal: Wi,
          completed: mi,
          mineFirst: li,
          pickBlockKey: Pi,
          plains: "reach_plains" === ei ? null : {
            blocksMined: Gi,
            plainsAt: Ii
          },
          touch: vi
        }, ei), "mine_1" === ei && 0 === Ri && !mi && (0, Yi.jsx)(Vi, {
          hud: ui
        })]
      })
    }

    function ji(ii) {
      let {
        task: ui,
        progress: Ui,
        goal: Ri,
        completed: Wi,
        mineFirst: mi,
        pickBlockKey: li,
        plains: Gi,
        touch: Ii
      } = ii;
      const {
        t: vi
      } = (0, zi.H)(), [Si, Pi] = (0, ei.useState)(null), Di = (0, gi.J)(Si);
      let Zi = vi(Ii && ui.touchKey ? ui.touchKey : ui.key);
      return null !== li ? Zi = vi("oneblockGame:obPickABlock", {
        key: li
      }) : mi > 0 && (Zi = vi("oneblockGame:obMineFirst", {
        count: mi
      })), (0, Yi.jsx)("div", {
        className: qi()("OBQuestCardContainer", {
          Below: Di
        }),
        children: (0, Yi.jsxs)("div", {
          ref: Pi,
          className: qi()("OBQuestCard", {
            Completed: Wi,
            Short: mi > 0 || null !== li
          }),
          role: "status",
          children: [(0, Yi.jsxs)("span", {
            className: "OBQuestCardIcon",
            children: [(0, Yi.jsx)(Xi.c, {
              itemName: ui.icon,
              amount: 1
            }), Wi && (0, Yi.jsx)("span", {
              className: "OBQuestCardTick"
            })]
          }), (0, Yi.jsxs)("div", {
            className: "OBQuestCardBody",
            children: [(0, Yi.jsx)("div", {
              className: "OBQuestCardLine SmallTextBold",
              children: Zi
            }), Ri > 1 && (0, Yi.jsx)(ni, {
              className: "OBQuestCardTaskBar",
              progress: Ui,
              goal: Ri
            }), null !== Gi && Gi.blocksMined < Gi.plainsAt && (0, Yi.jsxs)("div", {
              className: "OBQuestCardPlains",
              children: [(0, Yi.jsx)("span", {
                className: "OBQuestCardPlainsLabel",
                children: vi("oneblockGame:obCardPlainsIn", {
                  count: Gi.plainsAt - Gi.blocksMined
                })
              }), (0, Yi.jsx)(ni, {
                className: "OBQuestCardPlainsBar",
                progress: Gi.blocksMined,
                goal: Gi.plainsAt,
                hideCount: !0
              })]
            })]
          }), Wi && (0, Yi.jsx)("span", {
            className: "OBQuestCardBurst"
          })]
        })
      })
    }

    function ni(ii) {
      let {
        className: ui,
        progress: Ui,
        goal: ei,
        hideCount: Ri = !1
      } = ii;
      const Wi = Math.min(Ui, ei);
      return (0, Yi.jsxs)("div", {
        className: qi()("OBQuestCardBar", ui),
        children: [(0, Yi.jsx)("div", {
          className: "OBQuestCardBarTrack",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": ei,
          "aria-valuenow": Wi,
          children: (0, Yi.jsx)("div", {
            className: "OBQuestCardBarFill",
            style: {
              transform: `scaleX(${ei>0?Wi/ei:0})`
            }
          })
        }), !Ri && (0, Yi.jsxs)("span", {
          className: "OBQuestCardBarCount",
          children: [Wi, "/", ei]
        })]
      })
    }

    function Vi(ii) {
      let {
        hud: ui
      } = ii;
      return (0, Yi.jsx)("div", {
        ref: ii => {
          ui.setPointer(ii)
        },
        className: "OBBlockPointer",
        hidden: !0,
        children: (0, Yi.jsx)("span", {
          className: "OBBlockPointerArrow"
        })
      })
    }
    const Hi = {
      Maverick: "Portal Config",
      "Bling Bling": "Bank",
      Fred: "Farmer",
      Spencer: "Painter's Guild",
      Lorenzo: "Monster Hunter's Guild",
      Gill: "Farmer's Guild",
      Wren: "Travelling Trader"
    };
    const Ei = 6400;

    function fi(ii, ui) {
      const Ui = Math.ceil((ii - 3200) / Ei);
      if (Ui !== Math.ceil((ui - 3200) / Ei) || Ui <= 0) return null;
      const ei = Ui * Ei + 6;
      return [ei, 10, ei]
    }
    const Ni = function(ii, ui, Ui, Wi) {
      let mi, {
          localPlayerId: li
        } = Wi,
        Ii = [],
        vi = null,
        Si = null;
      const Pi = new Zi((() => {
        const ii = mi.getPositionView(li);
        return null === ii ? null : fi(ii[0], ii[2])
      }));
      return {
        onCreate: ii => {
          mi = ii, vi = new Gi(mi), Si = (0, Ri.J)((0, ei.createElement)(ei.Fragment, null, (0, ei.createElement)(ki, {
            hud: Pi
          }), (0, ei.createElement)(si)))
        },
        onClose: () => {
          var ii, ui;
          null === (ii = Si) || void 0 === ii || ii(), Pi.dispose(), null === (ui = vi) || void 0 === ui || ui.dispose(), vi = null
        },
        onReceivedMessageFromServer: (ii, ui) => {
          if ("oneBlockNextBlocks" === ii) Ii = ui.blocks.map((ii => mi.blockNameToBlockId(ii)));
          else if ("obQuestCard" === ii) Pi.receiveCard(ui);
          else if ("obGhostLedge" === ii) {
            var Ui;
            null === (Ui = vi) || void 0 === Ui || Ui.oS(ui)
          } else "obBlockPop" === ii ? Pi.receivePop(ui) : "obPhaseParty" === ii && Pi.receiveParty(ui)
        },
        onAfterRender: (ii, ui) => {
          var Ui;
          null === (Ui = vi) || void 0 === Ui || Ui.afterRender(ii), Pi.afterRender(ui)
        },
        xS: () => {
          if (0 === Ii.length) return;
          const ii = mi.getPositionView(li),
            ui = fi(ii[0], ii[2]);
          if (!ui) return;
          const [Ui, ei, Ri] = ui;
          if (mi.isBlockInLoadedChunk(Ui, ei, Ri) && 0 === mi.getBlockId(Ui, ei, Ri)) {
            const ii = Ii.shift();
            mi.setBlockId(Ui, ei, Ri, ii)
          }
        },
        onPlayerAltAction: (ii, ui, Ui, ei, Ri, Wi) => {
          ! function(ii, ui, Ui, ei) {
            if (!Ui || "Mesh" !== ii.getEntityType(Ui)) return !1;
            const Ri = Hi[ii.getEntityName(Ui)];
            !!Ri && ii.openShop(ui, ei, Ri)
          }(mi, ii, Wi, !1)
        }
      }
    }
  },
  65852: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => li,
      g: () => Gi,
      j: () => mi,
      n: () => Ii,
      o: () => vi
    });
    var ei = Ui(65860),
      Ri = Ui(65270);
    const Wi = .35,
      mi = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      li = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      Gi = [.95, .2, .15];
    class Ii {
      constructor() {
        this.groups = []
      }
      add(ii, ui, Ui, Ri, Wi) {
        let mi = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ei.e;
        for (const ei of this.groups)
          if (Pi(ei, Ri, Wi)) return ei.cells.push(ii, ui, Ui), void ei.boxes.push(mi);
        this.groups.push({
          rgb: Ri,
          look: Wi,
          cells: [ii, ui, Ui],
          boxes: [mi]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class vi {
      constructor(ii) {
        this.api = ii, this.shown = []
      }
      show(ii) {
        const ui = [];
        for (const Ui of ii) {
          const ii = this.shown.findIndex((ii => {
            let {
              group: ui
            } = ii;
            return Pi(ui, Ui.rgb, Ui.look) && Di(ui, Ui)
          })); - 1 === ii ? ui.push(this.build(Ui)) : (ui.push(this.shown[ii]), this.shown.splice(ii, 1))
        }
        this.dispose(), this.shown = ui
      }
      dispose() {
        for (const {
            meshes: ii
          }
          of this.shown)
          for (const ui of ii) this.api.disposeGameMesh(ui);
        this.shown = []
      }
      build(ii) {
        const {
          rgb: ui,
          look: Ui,
          boxes: ei
        } = ii, mi = [ui[0] + (1 - ui[0]) * Wi, ui[1] + (1 - ui[1]) * Wi, ui[2] + (1 - ui[2]) * Wi], li = [this.buildMesh(ii.cells, ui, Ui.alpha, ((ii, ui, Ri, Wi) => {
          Si(ii, ui, Ri, ei[Wi], Ui.size, !1)
        })), this.buildMesh(ii.cells, mi, Ui.alpha, ((ii, ui, Ri, Wi) => {
          Si(ii, ui, Ri, ei[Wi], Ui.size, !0)
        }))];
        return Ui.crossed && li.push(this.buildMesh(ii.cells, ui, .9, ((ii, ui, ei) => {
          (0, Ri.k)(ii, ui, ei, Ui.size + .01, .12)
        }))), {
          group: ii,
          meshes: li
        }
      }
      buildMesh(ii, ui, Ui, ei) {
        const Ri = [ii[0], ii[1], ii[2]],
          Wi = [],
          mi = [];
        for (let li = 0; li < ii.length; li += 3) ei(Wi, mi, [ii[li] - Ri[0] + .5, ii[li + 1] - Ri[1] + .5, ii[li + 2] - Ri[2] + .5], li / 3);
        return this.api.createGameMesh({
          positions: Wi,
          indices: mi
        }, {
          rgb: [ui[0], ui[1], ui[2]],
          alpha: Ui
        }, Ri)
      }
    }

    function Si(ii, ui, Ui, ei, Wi, mi) {
      for (let li = 0; li < ei.length; li += 6) {
        const Gi = [0, 0, 0],
          Ii = [0, 0, 0];
        for (let ii = 0; ii < 3; ii++) Gi[ii] = Ui[ii] + ((ei[li + ii] + ei[li + ii + 3]) / 2 - .5) * Wi, Ii[ii] = (ei[li + ii + 3] - ei[li + ii]) * Wi;
        (0, Ri.g)(ii, ui, Gi, Ii, mi)
      }
    }

    function Pi(ii, ui, Ui) {
      return ii.rgb[0] === ui[0] && ii.rgb[1] === ui[1] && ii.rgb[2] === ui[2] && ii.look === Ui
    }

    function Di(ii, ui) {
      if (ii.cells.length !== ui.cells.length) return !1;
      for (let Ui = 0; Ui < ii.cells.length; Ui++)
        if (ii.cells[Ui] !== ui.cells[Ui]) return !1;
      return ii.boxes.every(((ii, Ui) => ii === ui.boxes[Ui]))
    }
  },
  65478: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => mi,
      c: () => Wi
    });
    const ei = new WeakMap;

    function Ri(ii) {
      let ui = ei.get(ii);
      return ui || (ui = {
        hidden: ii.hidden,
        x: NaN,
        y: NaN
      }, ei.set(ii, ui)), ui
    }

    function Wi(ii, ui) {
      const Ui = Ri(ii);
      Ui.hidden !== ui && (Ui.hidden = ui, ii.hidden = ui)
    }

    function mi(ii, ui, Ui) {
      const ei = Ri(ii);
      ei.x === ui && ei.y === Ui || (ei.x = ui, ei.y = Ui, ii.style.translate = `${ui}vw ${Ui}vh`)
    }
  },
  65860: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => mi,
      i: () => Si
    });
    var ei = Ui(10003),
      Ri = Ui(10028),
      Wi = Ui(10042);
    const mi = [0, 0, 0, 1, 1, 1],
      li = (0, Ri.d)([
        [2, 0, 2, 6, 6, 6]
      ]),
      Gi = (0, Ri.d)([
        [3, 0, 3, 5, 5, 5]
      ]),
      Ii = (0, Ri.d)([
        [3, 3, 3, 5, 8, 5]
      ]),
      vi = [0, 1, 2, 3].map((ii => (0, Ri.d)((0, Ri.n)([
        [3, 2, 0, 5, 7, 3]
      ], ii))));

    function Si(ii) {
      const {
        dF: ui,
        model: Ui,
        blockModel: Ri,
        meta: Si
      } = ei.n[ii];
      return void 0 !== ui ? ui : "CentreCross" === Ui ? li : null !== Ri && void 0 !== Ri && Ri.startsWith("torch") ? Si.halfblockPlacement === Wi.b.side ? vi[Si.rot - 1] : Si.halfblockPlacement === Wi.b.top ? Ii : Gi : mi
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);