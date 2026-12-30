export const id = 27;
export const ids = [27];
export const modules = {
  65617: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Ww,
      e: () => vw,
      i: () => Ow,
      l: () => Sw,
      n: () => Hw,
      q: () => bw,
      s: () => Cw
    });
    const sw = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      Kw = [0, 1, 2, 0, 2, 3],
      ow = [4, 5];

    function vw(ww, dw, xw, sw, Kw) {
      for (let vw = 0; vw < 6; vw++) ow.includes(vw) === Kw && mw(ww, dw, xw, sw, vw)
    }

    function Ow(ww, dw, xw, sw) {
      for (let Kw = 0; Kw < 6; Kw++) mw(ww, dw, xw, sw, Kw)
    }

    function Ww(ww, dw, xw, sw, Kw) {
      for (let ow = 0; ow < 3; ow++) {
        const [vw, Ww] = [(ow + 1) % 3, (ow + 2) % 3];
        for (const Sw of [-1, 1])
          for (const Cw of [-1, 1]) {
            const Hw = [xw[0], xw[1], xw[2]];
            Hw[vw] += Sw * sw[vw] / 2, Hw[Ww] += Cw * sw[Ww] / 2;
            const bw = [Kw, Kw, Kw];
            bw[ow] = sw[ow] + Kw, Ow(ww, dw, Hw, bw)
          }
      }
    }

    function Sw(ww, dw, xw, ow, vw) {
      for (let Ow = 0; Ow < 6; Ow++)
        for (const Ww of [0, 1]) {
          const [Sw, Cw, Hw] = [Ww + 2, Ww + 1, (Ww + 3) % 4], bw = ww.length / 3;
          for (const [dw, Kw] of [
              [Ww, Cw],
              [Sw, Cw],
              [Sw, Hw],
              [Ww, Hw]
            ])
            for (let Ww = 0; Ww < 3; Ww++) {
              const Sw = sw[3 * (4 * Ow + dw) + Ww],
                Cw = sw[3 * (4 * Ow + Kw) + Ww];
              ww.push((Sw + (Cw - Sw) * vw) * ow / 2 + xw[Ww])
            }
          for (const ww of Kw) dw.push(bw + ww)
        }
    }

    function Cw(ww, dw, xw) {
      const sw = [dw[0] - ww[0], dw[1] - ww[1], dw[2] - ww[2]],
        Kw = [(ww[0] + dw[0]) / 2, (ww[1] + dw[1]) / 2, (ww[2] + dw[2]) / 2],
        ow = [];
      for (let vw = 0; vw < 3; vw++) {
        const Ow = (vw + 1) % 3,
          Ww = (vw + 2) % 3;
        for (const Sw of [ww[Ow], dw[Ow]])
          for (const Cw of [ww[Ww], dw[Ww]]) {
            const ww = [0, 0, 0],
              dw = [xw, xw, xw];
            ww[vw] = Kw[vw], dw[vw] = sw[vw] + xw, ww[Ow] = Sw, ww[Ww] = Cw, ow.push([ww, dw])
          }
      }
      return ow
    }

    function Hw(ww, dw, xw) {
      const sw = dw[0][0],
        Kw = [],
        ow = [];
      for (const [vw, Ww] of dw) Ow(Kw, ow, [vw[0] - sw[0], vw[1] - sw[1], vw[2] - sw[2]], Ww);
      return ww.createGameMesh({
        positions: Kw,
        indices: ow
      }, xw, sw)
    }

    function bw(ww, dw, xw, sw) {
      const Kw = [],
        ow = [];
      for (const [vw, Ww, Sw, Cw, Hw, bw] of dw) Ow(Kw, ow, [Cw + .5, Hw + .5, bw + .5], [vw, Ww, Sw]);
      return ww.createGameMesh({
        positions: Kw,
        indices: ow
      }, xw, sw)
    }

    function mw(ww, dw, xw, ow, vw) {
      let [Ow, Ww, Sw] = xw, [Cw, Hw, bw] = ow;
      const mw = ww.length / 3;
      for (let Kw = 4 * vw; Kw < 4 * vw + 4; Kw++) ww.push(sw[3 * Kw] * Cw / 2 + Ow, sw[3 * Kw + 1] * Hw / 2 + Ww, sw[3 * Kw + 2] * bw / 2 + Sw);
      for (const sw of Kw) dw.push(mw + sw)
    }
  },
  66145: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      default: () => hw
    });
    var sw = xw(66),
      Kw = xw(5027),
      ow = xw(66154);
    const vw = [1, .62, .05],
      Ow = [.35, .45, .55, .65, .55, .45].map((ww => ({
        size: .85,
        alpha: ww,
        crossed: !1
      })));
    class Ww {
      constructor(ww) {
        this.api = ww, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new ow.l(ww)
      }
      qb(ww) {
        this.cells = ww, this.shown = "", 0 === ww.length && this.meshes.dispose()
      }
      afterRender(ww) {
        if (0 === this.cells.length) return;
        this.pulseMs += ww;
        const dw = Ow[Math.floor(this.pulseMs / 160) % Ow.length],
          xw = new ow.j,
          sw = [];
        for (let ow = 0; ow < this.cells.length; ow += 3) {
          const [ww, Kw, Ow] = [this.cells[ow], this.cells[ow + 1], this.cells[ow + 2]];
          this.api.isBlockInLoadedChunk(ww, Kw, Ow) && 0 === this.api.getBlockId(ww, Kw, Ow) && (xw.add(ww, Kw, Ow, vw, dw), sw.push(ww, Kw, Ow))
        }
        const Kw = `${Ow.indexOf(dw)}|${sw.join(",")}`;
        Kw !== this.shown && (this.shown = Kw, this.meshes.show(xw.toArray()))
      }
      dispose() {
        this.meshes.dispose(), this.cells = []
      }
    }
    var Sw = xw(17),
      Cw = xw(65793);
    const Hw = "obQuestCardChanged",
      bw = "obBlockPop",
      mw = "obPhaseParty";
    class Dw {
      constructor(ww) {
        this.getOneBlockPos = ww, this.card = ["none"], this.pointer = null, this.pending = null, this.holdTimeout = null
      }
      getCard() {
        return this.card
      }
      receiveCard(ww) {
        null === this.holdTimeout ? (this.card = ww, Sw.m.Mb(Hw, ww, !0), "task" === ww[0] && ww[4] && (this.holdTimeout = setTimeout((() => {
          this.holdTimeout = null;
          const ww = this.pending;
          this.pending = null, null !== ww && this.receiveCard(ww)
        }), 1e3))) : this.pending = ww
      }
      dispose() {
        null !== this.holdTimeout && (clearTimeout(this.holdTimeout), this.holdTimeout = null), this.pending = null
      }
      receivePop(ww) {
        Sw.m.Mb(bw, ww, !0)
      }
      receiveParty(ww) {
        Sw.m.Mb(mw, ww, !0)
      }
      setPointer(ww) {
        this.pointer = ww
      }
      afterRender(ww) {
        const dw = this.pointer;
        if (null === dw) return;
        const xw = this.getOneBlockPos(),
          sw = null === xw ? null : ww.projectWorldPosToViewport([xw[0] + .5, xw[1] + 1.9, xw[2] + .5]),
          Kw = null !== sw && sw.x >= 0 && sw.x <= 100 && sw.y >= 0 && sw.y <= 100;
        (0, Cw.e)(dw, !Kw), Kw && (0, Cw.c)(dw, Math.round(100 * sw.x) / 100, Math.round(100 * sw.y) / 100)
      }
    }
    var Yw = xw(2991),
      tw = xw(2038),
      Mw = xw(1567),
      nw = xw(1446);
    let Vw = 1;

    function Iw() {
      const [ww, dw] = (0, sw.useState)([]), [xw, Kw] = (0, sw.useState)(null);
      return (0, tw.h)(bw, (() => {
        const ww = {
          id: Vw++,
          driftRem: 6 * (Math.random() - .5)
        };
        dw((dw => [...dw.slice(-4), ww])), setTimeout((() => {
          dw((dw => dw.filter((dw => dw.id !== ww.id))))
        }), 900)
      })), (0, tw.h)(mw, (ww => {
        Kw({
          id: Vw++,
          wire: ww
        })
      })), (0, nw.jsxs)(nw.Fragment, {
        children: [(0, nw.jsx)("div", {
          className: "OBBlockPops",
          children: ww.map((ww => (0, nw.jsx)("div", {
            className: "OBBlockPop",
            style: {
              "--ob-pop-drift": `${ww.driftRem}rem`
            },
            children: (0, nw.jsx)("span", {
              className: "OBBlockPopPlus",
              children: "+1"
            })
          }, ww.id)))
        }), null !== xw && (0, nw.jsx)(Pw, {
          wire: xw.wire,
          onDone: () => {
            Kw((ww => (null === ww || void 0 === ww ? void 0 : ww.id) === xw.id ? null : ww))
          }
        }, xw.id)]
      })
    }
    const Nw = {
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

    function Pw(ww) {
      let {
        wire: dw,
        onDone: xw
      } = ww;
      const {
        t: Kw
      } = (0, Mw.I)(), [ow, vw, Ow, Ww] = dw, Sw = Object.hasOwn(Nw, ow) ? Kw(Nw[ow]) : ow, Cw = (0, sw.useRef)(xw);
      return Cw.current = xw, (0, sw.useEffect)((() => {
        const ww = setTimeout((() => {
          Cw.current()
        }), 5200);
        return () => {
          clearTimeout(ww)
        }
      }), []), (0, nw.jsxs)("div", {
        className: "OBPhaseParty",
        role: "status",
        children: [(0, nw.jsx)("div", {
          className: "OBPhasePartyConfetti",
          children: Array.from({
            length: 26
          }, ((ww, dw) => (0, nw.jsx)("span", {
            style: {
              "--ob-confetti-x": 37 * dw % 100 + "%",
              "--ob-confetti-delay": dw % 7 * 90 + "ms",
              "--ob-confetti-spin": "" + (dw % 2 === 0 ? 1 : -1)
            }
          }, dw)))
        }), (0, nw.jsxs)("div", {
          className: "OBPhasePartyPanel",
          style: {
            "--ob-phase-colour": vw
          },
          children: [(0, nw.jsx)("div", {
            className: "OBPhasePartyTitle",
            children: Kw("oneblockGame:obPartyUnlocked", {
              phase: Sw
            })
          }), Ow.length > 0 && (0, nw.jsxs)("div", {
            className: "OBPhasePartyNew",
            children: [(0, nw.jsx)("span", {
              className: "OBPhasePartyNewLabel",
              children: Kw("oneblockGame:obPartyNewBlocks")
            }), Ow.map((ww => (0, nw.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, nw.jsx)(Yw.e, {
                itemName: ww,
                amount: 1
              })
            }, ww)))]
          }), Ww && (0, nw.jsxs)("div", {
            className: "OBPhasePartyGift",
            children: [(0, nw.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, nw.jsx)(Yw.e, {
                itemName: "Chest",
                amount: 1
              })
            }), Kw("oneblockGame:obPartyGift")]
          })]
        })]
      })
    }
    var yw = xw(1412),
      Ew = xw.n(yw),
      fw = xw(7265);
    const Jw = {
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

    function pw(ww) {
      let {
        hud: dw
      } = ww;
      const xw = (0, tw.j)(Hw, dw.getCard());
      if ("none" === xw[0] || void 0 === Jw[xw[1]]) return null;
      const [, sw, Kw, ow, vw, Ow, Ww, Sw, Cw, bw] = xw;
      return (0, nw.jsxs)(nw.Fragment, {
        children: [(0, nw.jsx)(Tw, {
          task: Jw[sw],
          progress: Kw,
          goal: ow,
          completed: vw,
          mineFirst: Ow,
          pickBlockKey: bw,
          plains: "reach_plains" === sw ? null : {
            blocksMined: Ww,
            plainsAt: Sw
          },
          touch: Cw
        }, sw), "mine_1" === sw && 0 === Kw && !vw && (0, nw.jsx)(iw, {
          hud: dw
        })]
      })
    }

    function Tw(ww) {
      let {
        task: dw,
        progress: xw,
        goal: Kw,
        completed: ow,
        mineFirst: vw,
        pickBlockKey: Ow,
        plains: Ww,
        touch: Sw
      } = ww;
      const {
        t: Cw
      } = (0, Mw.I)(), [Hw, bw] = (0, sw.useState)(null), mw = (0, fw.W)(Hw);
      let Dw = Cw(Sw && dw.touchKey ? dw.touchKey : dw.key);
      return null !== Ow ? Dw = Cw("oneblockGame:obPickABlock", {
        key: Ow
      }) : vw > 0 && (Dw = Cw("oneblockGame:obMineFirst", {
        count: vw
      })), (0, nw.jsx)("div", {
        className: Ew()("OBQuestCardContainer", {
          Below: mw
        }),
        children: (0, nw.jsxs)("div", {
          ref: bw,
          className: Ew()("OBQuestCard", {
            Completed: ow,
            Short: vw > 0 || null !== Ow
          }),
          role: "status",
          children: [(0, nw.jsxs)("span", {
            className: "OBQuestCardIcon",
            children: [(0, nw.jsx)(Yw.e, {
              itemName: dw.icon,
              amount: 1
            }), ow && (0, nw.jsx)("span", {
              className: "OBQuestCardTick"
            })]
          }), (0, nw.jsxs)("div", {
            className: "OBQuestCardBody",
            children: [(0, nw.jsx)("div", {
              className: "OBQuestCardLine SmallTextBold",
              children: Dw
            }), Kw > 1 && (0, nw.jsx)(Uw, {
              className: "OBQuestCardTaskBar",
              progress: xw,
              goal: Kw
            }), null !== Ww && Ww.blocksMined < Ww.plainsAt && (0, nw.jsxs)("div", {
              className: "OBQuestCardPlains",
              children: [(0, nw.jsx)("span", {
                className: "OBQuestCardPlainsLabel",
                children: Cw("oneblockGame:obCardPlainsIn", {
                  count: Ww.plainsAt - Ww.blocksMined
                })
              }), (0, nw.jsx)(Uw, {
                className: "OBQuestCardPlainsBar",
                progress: Ww.blocksMined,
                goal: Ww.plainsAt,
                hideCount: !0
              })]
            })]
          }), ow && (0, nw.jsx)("span", {
            className: "OBQuestCardBurst"
          })]
        })
      })
    }

    function Uw(ww) {
      let {
        className: dw,
        progress: xw,
        goal: sw,
        hideCount: Kw = !1
      } = ww;
      const ow = Math.min(xw, sw);
      return (0, nw.jsxs)("div", {
        className: Ew()("OBQuestCardBar", dw),
        children: [(0, nw.jsx)("div", {
          className: "OBQuestCardBarTrack",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": sw,
          "aria-valuenow": ow,
          children: (0, nw.jsx)("div", {
            className: "OBQuestCardBarFill",
            style: {
              transform: `scaleX(${sw>0?ow/sw:0})`
            }
          })
        }), !Kw && (0, nw.jsxs)("span", {
          className: "OBQuestCardBarCount",
          children: [ow, "/", sw]
        })]
      })
    }

    function iw(ww) {
      let {
        hud: dw
      } = ww;
      return (0, nw.jsx)("div", {
        ref: ww => {
          dw.setPointer(ww)
        },
        className: "OBBlockPointer",
        hidden: !0,
        children: (0, nw.jsx)("span", {
          className: "OBBlockPointerArrow"
        })
      })
    }
    const aw = {
      Maverick: "Portal Config",
      "Bling Bling": "Bank",
      Fred: "Farmer",
      Spencer: "Painter's Guild",
      Lorenzo: "Monster Hunter's Guild",
      Gill: "Farmer's Guild",
      Wren: "Travelling Trader"
    };
    const Aw = 6400;

    function jw(ww, dw) {
      const xw = Math.ceil((ww - 3200) / Aw);
      if (xw !== Math.ceil((dw - 3200) / Aw) || xw <= 0) return null;
      const sw = xw * Aw + 6;
      return [sw, 10, sw]
    }
    const hw = function(ww, dw, xw, ow) {
      let vw, {
          localPlayerId: Ow
        } = ow,
        Sw = [],
        Cw = null,
        Hw = null;
      const bw = new Dw((() => {
        const ww = vw.getPositionView(Ow);
        return null === ww ? null : jw(ww[0], ww[2])
      }));
      return {
        onCreate: ww => {
          vw = ww, Cw = new Ww(vw), Hw = (0, Kw.O)((0, sw.createElement)(sw.Fragment, null, (0, sw.createElement)(pw, {
            hud: bw
          }), (0, sw.createElement)(Iw)))
        },
        onClose: () => {
          var ww, dw;
          null === (ww = Hw) || void 0 === ww || ww(), bw.dispose(), null === (dw = Cw) || void 0 === dw || dw.dispose(), Cw = null
        },
        onReceivedMessageFromServer: (ww, dw) => {
          if ("oneBlockNextBlocks" === ww) Sw = dw.blocks.map((ww => vw.blockNameToBlockId(ww)));
          else if ("obQuestCard" === ww) bw.receiveCard(dw);
          else if ("obGhostLedge" === ww) {
            var xw;
            null === (xw = Cw) || void 0 === xw || xw.qb(dw)
          } else "obBlockPop" === ww ? bw.receivePop(dw) : "obPhaseParty" === ww && bw.receiveParty(dw)
        },
        onAfterRender: (ww, dw) => {
          var xw;
          null === (xw = Cw) || void 0 === xw || xw.afterRender(ww), bw.afterRender(dw)
        },
        rb: () => {
          if (0 === Sw.length) return;
          const ww = vw.getPositionView(Ow),
            dw = jw(ww[0], ww[2]);
          if (!dw) return;
          const [xw, sw, Kw] = dw;
          if (vw.isBlockInLoadedChunk(xw, sw, Kw) && 0 === vw.getBlockId(xw, sw, Kw)) {
            const ww = Sw.shift();
            vw.setBlockId(xw, sw, Kw, ww)
          }
        },
        onPlayerAltAction: (ww, dw, xw, sw, Kw, ow) => {
          ! function(ww, dw, xw, sw) {
            if (!xw || "Mesh" !== ww.getEntityType(xw)) return !1;
            const Kw = aw[ww.getEntityName(xw)];
            !!Kw && ww.openShop(dw, sw, Kw)
          }(vw, ww, ow, !1)
        }
      }
    }
  },
  66154: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Ow,
      f: () => Ww,
      g: () => vw,
      j: () => Sw,
      l: () => Cw
    });
    var sw = xw(66158),
      Kw = xw(65617);
    const ow = .35,
      vw = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      Ow = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      Ww = [.95, .2, .15];
    class Sw {
      constructor() {
        this.groups = []
      }
      add(ww, dw, xw, Kw, ow) {
        let vw = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : sw.e;
        for (const sw of this.groups)
          if (bw(sw, Kw, ow)) return sw.cells.push(ww, dw, xw), void sw.boxes.push(vw);
        this.groups.push({
          rgb: Kw,
          look: ow,
          cells: [ww, dw, xw],
          boxes: [vw]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class Cw {
      constructor(ww) {
        this.api = ww, this.shown = []
      }
      show(ww) {
        const dw = [];
        for (const xw of ww) {
          const ww = this.shown.findIndex((ww => {
            let {
              group: dw
            } = ww;
            return bw(dw, xw.rgb, xw.look) && mw(dw, xw)
          })); - 1 === ww ? dw.push(this.build(xw)) : (dw.push(this.shown[ww]), this.shown.splice(ww, 1))
        }
        this.dispose(), this.shown = dw
      }
      dispose() {
        for (const {
            meshes: ww
          }
          of this.shown)
          for (const dw of ww) this.api.disposeGameMesh(dw);
        this.shown = []
      }
      build(ww) {
        const {
          rgb: dw,
          look: xw,
          boxes: sw
        } = ww, vw = [dw[0] + (1 - dw[0]) * ow, dw[1] + (1 - dw[1]) * ow, dw[2] + (1 - dw[2]) * ow], Ow = [this.buildMesh(ww.cells, dw, xw.alpha, ((ww, dw, Kw, ow) => {
          Hw(ww, dw, Kw, sw[ow], xw.size, !1)
        })), this.buildMesh(ww.cells, vw, xw.alpha, ((ww, dw, Kw, ow) => {
          Hw(ww, dw, Kw, sw[ow], xw.size, !0)
        }))];
        return xw.crossed && Ow.push(this.buildMesh(ww.cells, dw, .9, ((ww, dw, sw) => {
          (0, Kw.l)(ww, dw, sw, xw.size + .01, .12)
        }))), {
          group: ww,
          meshes: Ow
        }
      }
      buildMesh(ww, dw, xw, sw) {
        const Kw = [ww[0], ww[1], ww[2]],
          ow = [],
          vw = [];
        for (let Ow = 0; Ow < ww.length; Ow += 3) sw(ow, vw, [ww[Ow] - Kw[0] + .5, ww[Ow + 1] - Kw[1] + .5, ww[Ow + 2] - Kw[2] + .5], Ow / 3);
        return this.api.createGameMesh({
          positions: ow,
          indices: vw
        }, {
          rgb: [dw[0], dw[1], dw[2]],
          alpha: xw
        }, Kw)
      }
    }

    function Hw(ww, dw, xw, sw, ow, vw) {
      for (let Ow = 0; Ow < sw.length; Ow += 6) {
        const Ww = [0, 0, 0],
          Sw = [0, 0, 0];
        for (let ww = 0; ww < 3; ww++) Ww[ww] = xw[ww] + ((sw[Ow + ww] + sw[Ow + ww + 3]) / 2 - .5) * ow, Sw[ww] = (sw[Ow + ww + 3] - sw[Ow + ww]) * ow;
        (0, Kw.e)(ww, dw, Ww, Sw, vw)
      }
    }

    function bw(ww, dw, xw) {
      return ww.rgb[0] === dw[0] && ww.rgb[1] === dw[1] && ww.rgb[2] === dw[2] && ww.look === xw
    }

    function mw(ww, dw) {
      if (ww.cells.length !== dw.cells.length) return !1;
      for (let xw = 0; xw < ww.cells.length; xw++)
        if (ww.cells[xw] !== dw.cells[xw]) return !1;
      return ww.boxes.every(((ww, xw) => ww === dw.boxes[xw]))
    }
  },
  65793: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => vw,
      e: () => ow
    });
    const sw = new WeakMap;

    function Kw(ww) {
      let dw = sw.get(ww);
      return dw || (dw = {
        hidden: ww.hidden,
        x: NaN,
        y: NaN
      }, sw.set(ww, dw)), dw
    }

    function ow(ww, dw) {
      const xw = Kw(ww);
      xw.hidden !== dw && (xw.hidden = dw, ww.hidden = dw)
    }

    function vw(ww, dw, xw) {
      const sw = Kw(ww);
      sw.x === dw && sw.y === xw || (sw.x = dw, sw.y = xw, ww.style.translate = `${dw}vw ${xw}vh`)
    }
  },
  66158: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => vw,
      g: () => Hw
    });
    var sw = xw(10389),
      Kw = xw(10419),
      ow = xw(10431);
    const vw = [0, 0, 0, 1, 1, 1],
      Ow = (0, Kw.d)([
        [2, 0, 2, 6, 6, 6]
      ]),
      Ww = (0, Kw.d)([
        [3, 0, 3, 5, 5, 5]
      ]),
      Sw = (0, Kw.d)([
        [3, 3, 3, 5, 8, 5]
      ]),
      Cw = [0, 1, 2, 3].map((ww => (0, Kw.d)((0, Kw.p)([
        [3, 2, 0, 5, 7, 3]
      ], ww))));

    function Hw(ww) {
      const {
        kR: dw,
        model: xw,
        blockModel: Kw,
        meta: Hw
      } = sw.m[ww];
      return void 0 !== dw ? dw : "CentreCross" === xw ? Ow : null !== Kw && void 0 !== Kw && Kw.startsWith("torch") ? Hw.halfblockPlacement === ow.e.side ? Cw[Hw.rot - 1] : Hw.halfblockPlacement === ow.e.top ? Sw : Ww : vw
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);