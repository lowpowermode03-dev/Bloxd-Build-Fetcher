export const id = 27;
export const ids = [27];
export const modules = {
  66008: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Zh,
      d: () => Oh,
      f: () => vh,
      i: () => Rh,
      l: () => oh,
      p: () => Wh,
      t: () => nh
    });
    const xh = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      Vh = [0, 1, 2, 0, 2, 3],
      kh = [4, 5];

    function Oh(hh, bh, Bh, xh, Vh) {
      for (let Oh = 0; Oh < 6; Oh++) kh.includes(Oh) === Vh && Th(hh, bh, Bh, xh, Oh)
    }

    function vh(hh, bh, Bh, xh) {
      for (let Vh = 0; Vh < 6; Vh++) Th(hh, bh, Bh, xh, Vh)
    }

    function Zh(hh, bh, Bh, xh, Vh) {
      for (let kh = 0; kh < 3; kh++) {
        const [Oh, Zh] = [(kh + 1) % 3, (kh + 2) % 3];
        for (const Rh of [-1, 1])
          for (const nh of [-1, 1]) {
            const oh = [Bh[0], Bh[1], Bh[2]];
            oh[Oh] += Rh * xh[Oh] / 2, oh[Zh] += nh * xh[Zh] / 2;
            const Wh = [Vh, Vh, Vh];
            Wh[kh] = xh[kh] + Vh, vh(hh, bh, oh, Wh)
          }
      }
    }

    function Rh(hh, bh, Bh, kh, Oh) {
      for (let vh = 0; vh < 6; vh++)
        for (const Zh of [0, 1]) {
          const [Rh, nh, oh] = [Zh + 2, Zh + 1, (Zh + 3) % 4], Wh = hh.length / 3;
          for (const [bh, Vh] of [
              [Zh, nh],
              [Rh, nh],
              [Rh, oh],
              [Zh, oh]
            ])
            for (let Zh = 0; Zh < 3; Zh++) {
              const Rh = xh[3 * (4 * vh + bh) + Zh],
                nh = xh[3 * (4 * vh + Vh) + Zh];
              hh.push((Rh + (nh - Rh) * Oh) * kh / 2 + Bh[Zh])
            }
          for (const hh of Vh) bh.push(Wh + hh)
        }
    }

    function nh(hh, bh, Bh) {
      const xh = [bh[0] - hh[0], bh[1] - hh[1], bh[2] - hh[2]],
        Vh = [(hh[0] + bh[0]) / 2, (hh[1] + bh[1]) / 2, (hh[2] + bh[2]) / 2],
        kh = [];
      for (let Oh = 0; Oh < 3; Oh++) {
        const vh = (Oh + 1) % 3,
          Zh = (Oh + 2) % 3;
        for (const Rh of [hh[vh], bh[vh]])
          for (const nh of [hh[Zh], bh[Zh]]) {
            const hh = [0, 0, 0],
              bh = [Bh, Bh, Bh];
            hh[Oh] = Vh[Oh], bh[Oh] = xh[Oh] + Bh, hh[vh] = Rh, hh[Zh] = nh, kh.push([hh, bh])
          }
      }
      return kh
    }

    function oh(hh, bh, Bh) {
      const xh = bh[0][0],
        Vh = [],
        kh = [];
      for (const [Oh, Zh] of bh) vh(Vh, kh, [Oh[0] - xh[0], Oh[1] - xh[1], Oh[2] - xh[2]], Zh);
      return hh.createGameMesh({
        positions: Vh,
        indices: kh
      }, Bh, xh)
    }

    function Wh(hh, bh, Bh, xh) {
      const Vh = [],
        kh = [];
      for (const [Oh, Zh, Rh, nh, oh, Wh] of bh) vh(Vh, kh, [nh + .5, oh + .5, Wh + .5], [Oh, Zh, Rh]);
      return hh.createGameMesh({
        positions: Vh,
        indices: kh
      }, Bh, xh)
    }

    function Th(hh, bh, Bh, kh, Oh) {
      let [vh, Zh, Rh] = Bh, [nh, oh, Wh] = kh;
      const Th = hh.length / 3;
      for (let Vh = 4 * Oh; Vh < 4 * Oh + 4; Vh++) hh.push(xh[3 * Vh] * nh / 2 + vh, xh[3 * Vh + 1] * oh / 2 + Zh, xh[3 * Vh + 2] * Wh / 2 + Rh);
      for (const xh of Vh) bh.push(Th + xh)
    }
  },
  66543: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      default: () => gh
    });
    var xh = Bh(52),
      Vh = Bh(4905),
      kh = Bh(66548);
    const Oh = [1, .62, .05],
      vh = [.35, .45, .55, .65, .55, .45].map((hh => ({
        size: .85,
        alpha: hh,
        crossed: !1
      })));
    class Zh {
      constructor(hh) {
        this.api = hh, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new kh.o(hh)
      }
      QW(hh) {
        this.cells = hh, this.shown = "", 0 === hh.length && this.meshes.dispose()
      }
      afterRender(hh) {
        if (0 === this.cells.length) return;
        this.pulseMs += hh;
        const bh = vh[Math.floor(this.pulseMs / 160) % vh.length],
          Bh = new kh.n,
          xh = [];
        for (let kh = 0; kh < this.cells.length; kh += 3) {
          const [hh, Vh, vh] = [this.cells[kh], this.cells[kh + 1], this.cells[kh + 2]];
          this.api.isBlockInLoadedChunk(hh, Vh, vh) && 0 === this.api.getBlockId(hh, Vh, vh) && (Bh.add(hh, Vh, vh, Oh, bh), xh.push(hh, Vh, vh))
        }
        const Vh = `${vh.indexOf(bh)}|${xh.join(",")}`;
        Vh !== this.shown && (this.shown = Vh, this.meshes.show(Bh.toArray()))
      }
      dispose() {
        this.meshes.dispose(), this.cells = []
      }
    }
    var Rh = Bh(23),
      nh = Bh(66183);
    const oh = "obQuestCardChanged",
      Wh = "obBlockPop",
      Th = "obPhaseParty";
    class Hh {
      constructor(hh) {
        this.getOneBlockPos = hh, this.card = ["none"], this.pointer = null, this.pending = null, this.holdTimeout = null
      }
      getCard() {
        return this.card
      }
      receiveCard(hh) {
        null === this.holdTimeout ? (this.card = hh, Rh.i.OW(oh, hh, !0), "task" === hh[0] && hh[4] && (this.holdTimeout = setTimeout((() => {
          this.holdTimeout = null;
          const hh = this.pending;
          this.pending = null, null !== hh && this.receiveCard(hh)
        }), 1e3))) : this.pending = hh
      }
      dispose() {
        null !== this.holdTimeout && (clearTimeout(this.holdTimeout), this.holdTimeout = null), this.pending = null
      }
      receivePop(hh) {
        Rh.i.OW(Wh, hh, !0)
      }
      receiveParty(hh) {
        Rh.i.OW(Th, hh, !0)
      }
      setPointer(hh) {
        this.pointer = hh
      }
      afterRender(hh) {
        const bh = this.pointer;
        if (null === bh) return;
        const Bh = this.getOneBlockPos(),
          xh = null === Bh ? null : hh.projectWorldPosToViewport([Bh[0] + .5, Bh[1] + 1.9, Bh[2] + .5]),
          Vh = null !== xh && xh.x >= 0 && xh.x <= 100 && xh.y >= 0 && xh.y <= 100;
        (0, nh.e)(bh, !Vh), Vh && (0, nh.d)(bh, Math.round(100 * xh.x) / 100, Math.round(100 * xh.y) / 100)
      }
    }
    var th = Bh(2802),
      fh = Bh(1910),
      Xh = Bh(1467),
      Kh = Bh(1364);
    let mh = 1;

    function wh() {
      const [hh, bh] = (0, xh.useState)([]), [Bh, Vh] = (0, xh.useState)(null);
      return (0, fh.h)(Wh, (() => {
        const hh = {
          id: mh++,
          driftRem: 6 * (Math.random() - .5)
        };
        bh((bh => [...bh.slice(-4), hh])), setTimeout((() => {
          bh((bh => bh.filter((bh => bh.id !== hh.id))))
        }), 900)
      })), (0, fh.h)(Th, (hh => {
        Vh({
          id: mh++,
          wire: hh
        })
      })), (0, Kh.jsxs)(Kh.Fragment, {
        children: [(0, Kh.jsx)("div", {
          className: "OBBlockPops",
          children: hh.map((hh => (0, Kh.jsx)("div", {
            className: "OBBlockPop",
            style: {
              "--ob-pop-drift": `${hh.driftRem}rem`
            },
            children: (0, Kh.jsx)("span", {
              className: "OBBlockPopPlus",
              children: "+1"
            })
          }, hh.id)))
        }), null !== Bh && (0, Kh.jsx)(Ch, {
          wire: Bh.wire,
          onDone: () => {
            Vh((hh => (null === hh || void 0 === hh ? void 0 : hh.id) === Bh.id ? null : hh))
          }
        }, Bh.id)]
      })
    }
    const lh = {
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

    function Ch(hh) {
      let {
        wire: bh,
        onDone: Bh
      } = hh;
      const {
        t: Vh
      } = (0, Xh.D)(), [kh, Oh, vh, Zh] = bh, Rh = Object.hasOwn(lh, kh) ? Vh(lh[kh]) : kh, nh = (0, xh.useRef)(Bh);
      return nh.current = Bh, (0, xh.useEffect)((() => {
        const hh = setTimeout((() => {
          nh.current()
        }), 5200);
        return () => {
          clearTimeout(hh)
        }
      }), []), (0, Kh.jsxs)("div", {
        className: "OBPhaseParty",
        role: "status",
        children: [(0, Kh.jsx)("div", {
          className: "OBPhasePartyConfetti",
          children: Array.from({
            length: 26
          }, ((hh, bh) => (0, Kh.jsx)("span", {
            style: {
              "--ob-confetti-x": 37 * bh % 100 + "%",
              "--ob-confetti-delay": bh % 7 * 90 + "ms",
              "--ob-confetti-spin": "" + (bh % 2 === 0 ? 1 : -1)
            }
          }, bh)))
        }), (0, Kh.jsxs)("div", {
          className: "OBPhasePartyPanel",
          style: {
            "--ob-phase-colour": Oh
          },
          children: [(0, Kh.jsx)("div", {
            className: "OBPhasePartyTitle",
            children: Vh("oneblockGame:obPartyUnlocked", {
              phase: Rh
            })
          }), vh.length > 0 && (0, Kh.jsxs)("div", {
            className: "OBPhasePartyNew",
            children: [(0, Kh.jsx)("span", {
              className: "OBPhasePartyNewLabel",
              children: Vh("oneblockGame:obPartyNewBlocks")
            }), vh.map((hh => (0, Kh.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, Kh.jsx)(th.e, {
                itemName: hh,
                amount: 1
              })
            }, hh)))]
          }), Zh && (0, Kh.jsxs)("div", {
            className: "OBPhasePartyGift",
            children: [(0, Kh.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, Kh.jsx)(th.e, {
                itemName: "Chest",
                amount: 1
              })
            }), Vh("oneblockGame:obPartyGift")]
          })]
        })]
      })
    }
    var ih = Bh(1326),
      Yh = Bh.n(ih),
      Qh = Bh(7145);
    const Lh = {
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

    function ph(hh) {
      let {
        hud: bh
      } = hh;
      const Bh = (0, fh.i)(oh, bh.getCard());
      if ("none" === Bh[0] || void 0 === Lh[Bh[1]]) return null;
      const [, xh, Vh, kh, Oh, vh, Zh, Rh, nh, Wh] = Bh;
      return (0, Kh.jsxs)(Kh.Fragment, {
        children: [(0, Kh.jsx)(dh, {
          task: Lh[xh],
          progress: Vh,
          goal: kh,
          completed: Oh,
          mineFirst: vh,
          pickBlockKey: Wh,
          plains: "reach_plains" === xh ? null : {
            blocksMined: Zh,
            plainsAt: Rh
          },
          touch: nh
        }, xh), "mine_1" === xh && 0 === Vh && !Oh && (0, Kh.jsx)(Jh, {
          hud: bh
        })]
      })
    }

    function dh(hh) {
      let {
        task: bh,
        progress: Bh,
        goal: Vh,
        completed: kh,
        mineFirst: Oh,
        pickBlockKey: vh,
        plains: Zh,
        touch: Rh
      } = hh;
      const {
        t: nh
      } = (0, Xh.D)(), [oh, Wh] = (0, xh.useState)(null), Th = (0, Qh.V)(oh);
      let Hh = nh(Rh && bh.touchKey ? bh.touchKey : bh.key);
      return null !== vh ? Hh = nh("oneblockGame:obPickABlock", {
        key: vh
      }) : Oh > 0 && (Hh = nh("oneblockGame:obMineFirst", {
        count: Oh
      })), (0, Kh.jsx)("div", {
        className: Yh()("OBQuestCardContainer", {
          Below: Th
        }),
        children: (0, Kh.jsxs)("div", {
          ref: Wh,
          className: Yh()("OBQuestCard", {
            Completed: kh,
            Short: Oh > 0 || null !== vh
          }),
          role: "status",
          children: [(0, Kh.jsxs)("span", {
            className: "OBQuestCardIcon",
            children: [(0, Kh.jsx)(th.e, {
              itemName: bh.icon,
              amount: 1
            }), kh && (0, Kh.jsx)("span", {
              className: "OBQuestCardTick"
            })]
          }), (0, Kh.jsxs)("div", {
            className: "OBQuestCardBody",
            children: [(0, Kh.jsx)("div", {
              className: "OBQuestCardLine SmallTextBold",
              children: Hh
            }), Vh > 1 && (0, Kh.jsx)(Ih, {
              className: "OBQuestCardTaskBar",
              progress: Bh,
              goal: Vh
            }), null !== Zh && Zh.blocksMined < Zh.plainsAt && (0, Kh.jsxs)("div", {
              className: "OBQuestCardPlains",
              children: [(0, Kh.jsx)("span", {
                className: "OBQuestCardPlainsLabel",
                children: nh("oneblockGame:obCardPlainsIn", {
                  count: Zh.plainsAt - Zh.blocksMined
                })
              }), (0, Kh.jsx)(Ih, {
                className: "OBQuestCardPlainsBar",
                progress: Zh.blocksMined,
                goal: Zh.plainsAt,
                hideCount: !0
              })]
            })]
          }), kh && (0, Kh.jsx)("span", {
            className: "OBQuestCardBurst"
          })]
        })
      })
    }

    function Ih(hh) {
      let {
        className: bh,
        progress: Bh,
        goal: xh,
        hideCount: Vh = !1
      } = hh;
      const kh = Math.min(Bh, xh);
      return (0, Kh.jsxs)("div", {
        className: Yh()("OBQuestCardBar", bh),
        children: [(0, Kh.jsx)("div", {
          className: "OBQuestCardBarTrack",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": xh,
          "aria-valuenow": kh,
          children: (0, Kh.jsx)("div", {
            className: "OBQuestCardBarFill",
            style: {
              transform: `scaleX(${xh>0?kh/xh:0})`
            }
          })
        }), !Vh && (0, Kh.jsxs)("span", {
          className: "OBQuestCardBarCount",
          children: [kh, "/", xh]
        })]
      })
    }

    function Jh(hh) {
      let {
        hud: bh
      } = hh;
      return (0, Kh.jsx)("div", {
        ref: hh => {
          bh.setPointer(hh)
        },
        className: "OBBlockPointer",
        hidden: !0,
        children: (0, Kh.jsx)("span", {
          className: "OBBlockPointerArrow"
        })
      })
    }
    const Sh = {
      Maverick: "Portal Config",
      "Bling Bling": "Bank",
      Fred: "Farmer",
      Spencer: "Painter's Guild",
      Lorenzo: "Monster Hunter's Guild",
      Gill: "Farmer's Guild",
      Wren: "Travelling Trader"
    };
    const ah = 6400;

    function Nh(hh, bh) {
      const Bh = Math.ceil((hh - 3200) / ah);
      if (Bh !== Math.ceil((bh - 3200) / ah) || Bh <= 0) return null;
      const xh = Bh * ah + 6;
      return [xh, 10, xh]
    }
    const gh = function(hh, bh, Bh, kh) {
      let Oh, {
          localPlayerId: vh
        } = kh,
        Rh = [],
        nh = null,
        oh = null;
      const Wh = new Hh((() => {
        const hh = Oh.getPositionView(vh);
        return null === hh ? null : Nh(hh[0], hh[2])
      }));
      return {
        onCreate: hh => {
          Oh = hh, nh = new Zh(Oh), oh = (0, Vh.U)((0, xh.createElement)(xh.Fragment, null, (0, xh.createElement)(ph, {
            hud: Wh
          }), (0, xh.createElement)(wh)))
        },
        onClose: () => {
          var hh, bh;
          null === (hh = oh) || void 0 === hh || hh(), Wh.dispose(), null === (bh = nh) || void 0 === bh || bh.dispose(), nh = null
        },
        onReceivedMessageFromServer: (hh, bh) => {
          if ("oneBlockNextBlocks" === hh) Rh = bh.blocks.map((hh => Oh.blockNameToBlockId(hh)));
          else if ("obQuestCard" === hh) Wh.receiveCard(bh);
          else if ("obGhostLedge" === hh) {
            var Bh;
            null === (Bh = nh) || void 0 === Bh || Bh.QW(bh)
          } else "obBlockPop" === hh ? Wh.receivePop(bh) : "obPhaseParty" === hh && Wh.receiveParty(bh)
        },
        onAfterRender: (hh, bh) => {
          var Bh;
          null === (Bh = nh) || void 0 === Bh || Bh.afterRender(hh), Wh.afterRender(bh)
        },
        pW: () => {
          if (0 === Rh.length) return;
          const hh = Oh.getPositionView(vh),
            bh = Nh(hh[0], hh[2]);
          if (!bh) return;
          const [Bh, xh, Vh] = bh;
          if (Oh.isBlockInLoadedChunk(Bh, xh, Vh) && 0 === Oh.getBlockId(Bh, xh, Vh)) {
            const hh = Rh.shift();
            Oh.setBlockId(Bh, xh, Vh, hh)
          }
        },
        onPlayerAltAction: (hh, bh, Bh, xh, Vh, kh) => {
          ! function(hh, bh, Bh, xh) {
            if (!Bh || "Mesh" !== hh.getEntityType(Bh)) return !1;
            const Vh = Sh[hh.getEntityName(Bh)];
            !!Vh && hh.openShop(bh, xh, Vh)
          }(Oh, hh, kh, !1)
        }
      }
    }
  },
  66548: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => vh,
      h: () => Zh,
      l: () => Oh,
      n: () => Rh,
      o: () => nh
    });
    var xh = Bh(66557),
      Vh = Bh(66008);
    const kh = .35,
      Oh = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      vh = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      Zh = [.95, .2, .15];
    class Rh {
      constructor() {
        this.groups = []
      }
      add(hh, bh, Bh, Vh, kh) {
        let Oh = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : xh.e;
        for (const xh of this.groups)
          if (Wh(xh, Vh, kh)) return xh.cells.push(hh, bh, Bh), void xh.boxes.push(Oh);
        this.groups.push({
          rgb: Vh,
          look: kh,
          cells: [hh, bh, Bh],
          boxes: [Oh]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class nh {
      constructor(hh) {
        this.api = hh, this.shown = []
      }
      show(hh) {
        const bh = [];
        for (const Bh of hh) {
          const hh = this.shown.findIndex((hh => {
            let {
              group: bh
            } = hh;
            return Wh(bh, Bh.rgb, Bh.look) && Th(bh, Bh)
          })); - 1 === hh ? bh.push(this.build(Bh)) : (bh.push(this.shown[hh]), this.shown.splice(hh, 1))
        }
        this.dispose(), this.shown = bh
      }
      dispose() {
        for (const {
            meshes: hh
          }
          of this.shown)
          for (const bh of hh) this.api.disposeGameMesh(bh);
        this.shown = []
      }
      build(hh) {
        const {
          rgb: bh,
          look: Bh,
          boxes: xh
        } = hh, Oh = [bh[0] + (1 - bh[0]) * kh, bh[1] + (1 - bh[1]) * kh, bh[2] + (1 - bh[2]) * kh], vh = [this.buildMesh(hh.cells, bh, Bh.alpha, ((hh, bh, Vh, kh) => {
          oh(hh, bh, Vh, xh[kh], Bh.size, !1)
        })), this.buildMesh(hh.cells, Oh, Bh.alpha, ((hh, bh, Vh, kh) => {
          oh(hh, bh, Vh, xh[kh], Bh.size, !0)
        }))];
        return Bh.crossed && vh.push(this.buildMesh(hh.cells, bh, .9, ((hh, bh, xh) => {
          (0, Vh.i)(hh, bh, xh, Bh.size + .01, .12)
        }))), {
          group: hh,
          meshes: vh
        }
      }
      buildMesh(hh, bh, Bh, xh) {
        const Vh = [hh[0], hh[1], hh[2]],
          kh = [],
          Oh = [];
        for (let vh = 0; vh < hh.length; vh += 3) xh(kh, Oh, [hh[vh] - Vh[0] + .5, hh[vh + 1] - Vh[1] + .5, hh[vh + 2] - Vh[2] + .5], vh / 3);
        return this.api.createGameMesh({
          positions: kh,
          indices: Oh
        }, {
          rgb: [bh[0], bh[1], bh[2]],
          alpha: Bh
        }, Vh)
      }
    }

    function oh(hh, bh, Bh, xh, kh, Oh) {
      for (let vh = 0; vh < xh.length; vh += 6) {
        const Zh = [0, 0, 0],
          Rh = [0, 0, 0];
        for (let hh = 0; hh < 3; hh++) Zh[hh] = Bh[hh] + ((xh[vh + hh] + xh[vh + hh + 3]) / 2 - .5) * kh, Rh[hh] = (xh[vh + hh + 3] - xh[vh + hh]) * kh;
        (0, Vh.d)(hh, bh, Zh, Rh, Oh)
      }
    }

    function Wh(hh, bh, Bh) {
      return hh.rgb[0] === bh[0] && hh.rgb[1] === bh[1] && hh.rgb[2] === bh[2] && hh.look === Bh
    }

    function Th(hh, bh) {
      if (hh.cells.length !== bh.cells.length) return !1;
      for (let Bh = 0; Bh < hh.cells.length; Bh++)
        if (hh.cells[Bh] !== bh.cells[Bh]) return !1;
      return hh.boxes.every(((hh, Bh) => hh === bh.boxes[Bh]))
    }
  },
  66183: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Oh,
      e: () => kh
    });
    const xh = new WeakMap;

    function Vh(hh) {
      let bh = xh.get(hh);
      return bh || (bh = {
        hidden: hh.hidden,
        x: NaN,
        y: NaN
      }, xh.set(hh, bh)), bh
    }

    function kh(hh, bh) {
      const Bh = Vh(hh);
      Bh.hidden !== bh && (Bh.hidden = bh, hh.hidden = bh)
    }

    function Oh(hh, bh, Bh) {
      const xh = Vh(hh);
      xh.x === bh && xh.y === Bh || (xh.x = bh, xh.y = Bh, hh.style.translate = `${bh}vw ${Bh}vh`)
    }
  },
  66557: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Oh,
      g: () => oh
    });
    var xh = Bh(10287),
      Vh = Bh(10310),
      kh = Bh(10324);
    const Oh = [0, 0, 0, 1, 1, 1],
      vh = (0, Vh.b)([
        [2, 0, 2, 6, 6, 6]
      ]),
      Zh = (0, Vh.b)([
        [3, 0, 3, 5, 5, 5]
      ]),
      Rh = (0, Vh.b)([
        [3, 3, 3, 5, 8, 5]
      ]),
      nh = [0, 1, 2, 3].map((hh => (0, Vh.b)((0, Vh.n)([
        [3, 2, 0, 5, 7, 3]
      ], hh))));

    function oh(hh) {
      const {
        QG: bh,
        model: Bh,
        blockModel: Vh,
        meta: oh
      } = xh.l[hh];
      return void 0 !== bh ? bh : "CentreCross" === Bh ? vh : null !== Vh && void 0 !== Vh && Vh.startsWith("torch") ? oh.halfblockPlacement === kh.b.side ? nh[oh.rot - 1] : oh.halfblockPlacement === kh.b.top ? Rh : Zh : Oh
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);