export const id = 27;
export const ids = [27];
export const modules = {
  65157: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Yt,
      f: () => gt,
      j: () => Lt,
      m: () => Dt,
      o: () => xt,
      q: () => nt,
      r: () => dt
    });
    const kt = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      St = [0, 1, 2, 0, 2, 3],
      Nt = [4, 5];

    function gt(tt, rt, Bt, kt, St) {
      for (let gt = 0; gt < 6; gt++) Nt.includes(gt) === St && Ut(tt, rt, Bt, kt, gt)
    }

    function Lt(tt, rt, Bt, kt) {
      for (let St = 0; St < 6; St++) Ut(tt, rt, Bt, kt, St)
    }

    function Yt(tt, rt, Bt, kt, St) {
      for (let Nt = 0; Nt < 3; Nt++) {
        const [gt, Yt] = [(Nt + 1) % 3, (Nt + 2) % 3];
        for (const Dt of [-1, 1])
          for (const dt of [-1, 1]) {
            const xt = [Bt[0], Bt[1], Bt[2]];
            xt[gt] += Dt * kt[gt] / 2, xt[Yt] += dt * kt[Yt] / 2;
            const nt = [St, St, St];
            nt[Nt] = kt[Nt] + St, Lt(tt, rt, xt, nt)
          }
      }
    }

    function Dt(tt, rt, Bt, Nt, gt) {
      for (let Lt = 0; Lt < 6; Lt++)
        for (const Yt of [0, 1]) {
          const [Dt, dt, xt] = [Yt + 2, Yt + 1, (Yt + 3) % 4], nt = tt.length / 3;
          for (const [rt, St] of [
              [Yt, dt],
              [Dt, dt],
              [Dt, xt],
              [Yt, xt]
            ])
            for (let Yt = 0; Yt < 3; Yt++) {
              const Dt = kt[3 * (4 * Lt + rt) + Yt],
                dt = kt[3 * (4 * Lt + St) + Yt];
              tt.push((Dt + (dt - Dt) * gt) * Nt / 2 + Bt[Yt])
            }
          for (const tt of St) rt.push(nt + tt)
        }
    }

    function dt(tt, rt, Bt) {
      const kt = [rt[0] - tt[0], rt[1] - tt[1], rt[2] - tt[2]],
        St = [(tt[0] + rt[0]) / 2, (tt[1] + rt[1]) / 2, (tt[2] + rt[2]) / 2],
        Nt = [];
      for (let gt = 0; gt < 3; gt++) {
        const Lt = (gt + 1) % 3,
          Yt = (gt + 2) % 3;
        for (const Dt of [tt[Lt], rt[Lt]])
          for (const dt of [tt[Yt], rt[Yt]]) {
            const tt = [0, 0, 0],
              rt = [Bt, Bt, Bt];
            tt[gt] = St[gt], rt[gt] = kt[gt] + Bt, tt[Lt] = Dt, tt[Yt] = dt, Nt.push([tt, rt])
          }
      }
      return Nt
    }

    function xt(tt, rt, Bt) {
      const kt = rt[0][0],
        St = [],
        Nt = [];
      for (const [gt, Yt] of rt) Lt(St, Nt, [gt[0] - kt[0], gt[1] - kt[1], gt[2] - kt[2]], Yt);
      return tt.createGameMesh({
        positions: St,
        indices: Nt
      }, Bt, kt)
    }

    function nt(tt, rt, Bt, kt) {
      const St = [],
        Nt = [];
      for (const [gt, Yt, Dt, dt, xt, nt] of rt) Lt(St, Nt, [dt + .5, xt + .5, nt + .5], [gt, Yt, Dt]);
      return tt.createGameMesh({
        positions: St,
        indices: Nt
      }, Bt, kt)
    }

    function Ut(tt, rt, Bt, Nt, gt) {
      let [Lt, Yt, Dt] = Bt, [dt, xt, nt] = Nt;
      const Ut = tt.length / 3;
      for (let St = 4 * gt; St < 4 * gt + 4; St++) tt.push(kt[3 * St] * dt / 2 + Lt, kt[3 * St + 1] * xt / 2 + Yt, kt[3 * St + 2] * nt / 2 + Dt);
      for (const kt of St) rt.push(Ut + kt)
    }
  },
  65706: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      default: () => Ct
    });
    var kt = Bt(69),
      St = Bt(4453),
      Nt = Bt(65714);
    const gt = [1, .62, .05],
      Lt = [.35, .45, .55, .65, .55, .45].map((tt => ({
        size: .85,
        alpha: tt,
        crossed: !1
      })));
    class Yt {
      constructor(tt) {
        this.api = tt, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new Nt.m(tt)
      }
      rn(tt) {
        this.cells = tt, this.shown = "", 0 === tt.length && this.meshes.dispose()
      }
      afterRender(tt) {
        if (0 === this.cells.length) return;
        this.pulseMs += tt;
        const rt = Lt[Math.floor(this.pulseMs / 160) % Lt.length],
          Bt = new Nt.l,
          kt = [];
        for (let Nt = 0; Nt < this.cells.length; Nt += 3) {
          const [tt, St, Lt] = [this.cells[Nt], this.cells[Nt + 1], this.cells[Nt + 2]];
          this.api.isBlockInLoadedChunk(tt, St, Lt) && 0 === this.api.getBlockId(tt, St, Lt) && (Bt.add(tt, St, Lt, gt, rt), kt.push(tt, St, Lt))
        }
        const St = `${Lt.indexOf(rt)}|${kt.join(",")}`;
        St !== this.shown && (this.shown = St, this.meshes.show(Bt.toArray()))
      }
      dispose() {
        this.meshes.dispose(), this.cells = []
      }
    }
    var Dt = Bt(19),
      dt = Bt(65358);
    const xt = "obQuestCardChanged",
      nt = "obBlockPop",
      Ut = "obPhaseParty";
    class Mt {
      constructor(tt) {
        this.getOneBlockPos = tt, this.card = ["none"], this.pointer = null, this.pending = null, this.holdTimeout = null
      }
      getCard() {
        return this.card
      }
      receiveCard(tt) {
        null === this.holdTimeout ? (this.card = tt, Dt.g.Fx(xt, tt, !0), "task" === tt[0] && tt[4] && (this.holdTimeout = setTimeout((() => {
          this.holdTimeout = null;
          const tt = this.pending;
          this.pending = null, null !== tt && this.receiveCard(tt)
        }), 1e3))) : this.pending = tt
      }
      dispose() {
        null !== this.holdTimeout && (clearTimeout(this.holdTimeout), this.holdTimeout = null), this.pending = null
      }
      receivePop(tt) {
        Dt.g.Fx(nt, tt, !0)
      }
      receiveParty(tt) {
        Dt.g.Fx(Ut, tt, !0)
      }
      setPointer(tt) {
        this.pointer = tt
      }
      afterRender(tt) {
        const rt = this.pointer;
        if (null === rt) return;
        const Bt = this.getOneBlockPos(),
          kt = null === Bt ? null : tt.projectWorldPosToViewport([Bt[0] + .5, Bt[1] + 1.9, Bt[2] + .5]),
          St = null !== kt && kt.x >= 0 && kt.x <= 100 && kt.y >= 0 && kt.y <= 100;
        (0, dt.e)(rt, !St), St && (0, dt.c)(rt, Math.round(100 * kt.x) / 100, Math.round(100 * kt.y) / 100)
      }
    }
    var it = Bt(2755),
      Wt = Bt(1895),
      ft = Bt(1452),
      Kt = Bt(1338);
    let Zt = 1;

    function Xt() {
      const [tt, rt] = (0, kt.useState)([]), [Bt, St] = (0, kt.useState)(null);
      return (0, Wt.e)(nt, (() => {
        const tt = {
          id: Zt++,
          driftRem: 6 * (Math.random() - .5)
        };
        rt((rt => [...rt.slice(-4), tt])), setTimeout((() => {
          rt((rt => rt.filter((rt => rt.id !== tt.id))))
        }), 900)
      })), (0, Wt.e)(Ut, (tt => {
        St({
          id: Zt++,
          wire: tt
        })
      })), (0, Kt.jsxs)(Kt.Fragment, {
        children: [(0, Kt.jsx)("div", {
          className: "OBBlockPops",
          children: tt.map((tt => (0, Kt.jsx)("div", {
            className: "OBBlockPop",
            style: {
              "--ob-pop-drift": `${tt.driftRem}rem`
            },
            children: (0, Kt.jsx)("span", {
              className: "OBBlockPopPlus",
              children: "+1"
            })
          }, tt.id)))
        }), null !== Bt && (0, Kt.jsx)(wt, {
          wire: Bt.wire,
          onDone: () => {
            St((tt => (null === tt || void 0 === tt ? void 0 : tt.id) === Bt.id ? null : tt))
          }
        }, Bt.id)]
      })
    }
    const Qt = {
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

    function wt(tt) {
      let {
        wire: rt,
        onDone: Bt
      } = tt;
      const {
        t: St
      } = (0, ft.B)(), [Nt, gt, Lt, Yt] = rt, Dt = Object.hasOwn(Qt, Nt) ? St(Qt[Nt]) : Nt, dt = (0, kt.useRef)(Bt);
      return dt.current = Bt, (0, kt.useEffect)((() => {
        const tt = setTimeout((() => {
          dt.current()
        }), 5200);
        return () => {
          clearTimeout(tt)
        }
      }), []), (0, Kt.jsxs)("div", {
        className: "OBPhaseParty",
        role: "status",
        children: [(0, Kt.jsx)("div", {
          className: "OBPhasePartyConfetti",
          children: Array.from({
            length: 26
          }, ((tt, rt) => (0, Kt.jsx)("span", {
            style: {
              "--ob-confetti-x": 37 * rt % 100 + "%",
              "--ob-confetti-delay": rt % 7 * 90 + "ms",
              "--ob-confetti-spin": "" + (rt % 2 === 0 ? 1 : -1)
            }
          }, rt)))
        }), (0, Kt.jsxs)("div", {
          className: "OBPhasePartyPanel",
          style: {
            "--ob-phase-colour": gt
          },
          children: [(0, Kt.jsx)("div", {
            className: "OBPhasePartyTitle",
            children: St("oneblockGame:obPartyUnlocked", {
              phase: Dt
            })
          }), Lt.length > 0 && (0, Kt.jsxs)("div", {
            className: "OBPhasePartyNew",
            children: [(0, Kt.jsx)("span", {
              className: "OBPhasePartyNewLabel",
              children: St("oneblockGame:obPartyNewBlocks")
            }), Lt.map((tt => (0, Kt.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, Kt.jsx)(it.e, {
                itemName: tt,
                amount: 1
              })
            }, tt)))]
          }), Yt && (0, Kt.jsxs)("div", {
            className: "OBPhasePartyGift",
            children: [(0, Kt.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, Kt.jsx)(it.e, {
                itemName: "Chest",
                amount: 1
              })
            }), St("oneblockGame:obPartyGift")]
          })]
        })]
      })
    }
    var ht = Bt(1313),
      Ot = Bt.n(ht),
      jt = Bt(6755);
    const Pt = {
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

    function ct(tt) {
      let {
        hud: rt
      } = tt;
      const Bt = (0, Wt.g)(xt, rt.getCard());
      if ("none" === Bt[0] || void 0 === Pt[Bt[1]]) return null;
      const [, kt, St, Nt, gt, Lt, Yt, Dt, dt, nt] = Bt;
      return (0, Kt.jsxs)(Kt.Fragment, {
        children: [(0, Kt.jsx)(bt, {
          task: Pt[kt],
          progress: St,
          goal: Nt,
          completed: gt,
          mineFirst: Lt,
          pickBlockKey: nt,
          plains: "reach_plains" === kt ? null : {
            blocksMined: Yt,
            plainsAt: Dt
          },
          touch: dt
        }, kt), "mine_1" === kt && 0 === St && !gt && (0, Kt.jsx)(yt, {
          hud: rt
        })]
      })
    }

    function bt(tt) {
      let {
        task: rt,
        progress: Bt,
        goal: St,
        completed: Nt,
        mineFirst: gt,
        pickBlockKey: Lt,
        plains: Yt,
        touch: Dt
      } = tt;
      const {
        t: dt
      } = (0, ft.B)(), [xt, nt] = (0, kt.useState)(null), Ut = (0, jt.K)(xt);
      let Mt = dt(Dt && rt.touchKey ? rt.touchKey : rt.key);
      return null !== Lt ? Mt = dt("oneblockGame:obPickABlock", {
        key: Lt
      }) : gt > 0 && (Mt = dt("oneblockGame:obMineFirst", {
        count: gt
      })), (0, Kt.jsx)("div", {
        className: Ot()("OBQuestCardContainer", {
          Below: Ut
        }),
        children: (0, Kt.jsxs)("div", {
          ref: nt,
          className: Ot()("OBQuestCard", {
            Completed: Nt,
            Short: gt > 0 || null !== Lt
          }),
          role: "status",
          children: [(0, Kt.jsxs)("span", {
            className: "OBQuestCardIcon",
            children: [(0, Kt.jsx)(it.e, {
              itemName: rt.icon,
              amount: 1
            }), Nt && (0, Kt.jsx)("span", {
              className: "OBQuestCardTick"
            })]
          }), (0, Kt.jsxs)("div", {
            className: "OBQuestCardBody",
            children: [(0, Kt.jsx)("div", {
              className: "OBQuestCardLine SmallTextBold",
              children: Mt
            }), St > 1 && (0, Kt.jsx)(mt, {
              className: "OBQuestCardTaskBar",
              progress: Bt,
              goal: St
            }), null !== Yt && Yt.blocksMined < Yt.plainsAt && (0, Kt.jsxs)("div", {
              className: "OBQuestCardPlains",
              children: [(0, Kt.jsx)("span", {
                className: "OBQuestCardPlainsLabel",
                children: dt("oneblockGame:obCardPlainsIn", {
                  count: Yt.plainsAt - Yt.blocksMined
                })
              }), (0, Kt.jsx)(mt, {
                className: "OBQuestCardPlainsBar",
                progress: Yt.blocksMined,
                goal: Yt.plainsAt,
                hideCount: !0
              })]
            })]
          }), Nt && (0, Kt.jsx)("span", {
            className: "OBQuestCardBurst"
          })]
        })
      })
    }

    function mt(tt) {
      let {
        className: rt,
        progress: Bt,
        goal: kt,
        hideCount: St = !1
      } = tt;
      const Nt = Math.min(Bt, kt);
      return (0, Kt.jsxs)("div", {
        className: Ot()("OBQuestCardBar", rt),
        children: [(0, Kt.jsx)("div", {
          className: "OBQuestCardBarTrack",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": kt,
          "aria-valuenow": Nt,
          children: (0, Kt.jsx)("div", {
            className: "OBQuestCardBarFill",
            style: {
              transform: `scaleX(${kt>0?Nt/kt:0})`
            }
          })
        }), !St && (0, Kt.jsxs)("span", {
          className: "OBQuestCardBarCount",
          children: [Nt, "/", kt]
        })]
      })
    }

    function yt(tt) {
      let {
        hud: rt
      } = tt;
      return (0, Kt.jsx)("div", {
        ref: tt => {
          rt.setPointer(tt)
        },
        className: "OBBlockPointer",
        hidden: !0,
        children: (0, Kt.jsx)("span", {
          className: "OBBlockPointerArrow"
        })
      })
    }
    const Ft = {
      Maverick: "Portal Config",
      "Bling Bling": "Bank",
      Fred: "Farmer",
      Spencer: "Painter's Guild",
      Lorenzo: "Monster Hunter's Guild",
      Gill: "Farmer's Guild",
      Wren: "Travelling Trader"
    };
    const pt = 6400;

    function st(tt, rt) {
      const Bt = Math.ceil((tt - 3200) / pt);
      if (Bt !== Math.ceil((rt - 3200) / pt) || Bt <= 0) return null;
      const kt = Bt * pt + 6;
      return [kt, 10, kt]
    }
    const Ct = function(tt, rt, Bt, Nt) {
      let gt, {
          localPlayerId: Lt
        } = Nt,
        Dt = [],
        dt = null,
        xt = null;
      const nt = new Mt((() => {
        const tt = gt.getPositionView(Lt);
        return null === tt ? null : st(tt[0], tt[2])
      }));
      return {
        onCreate: tt => {
          gt = tt, dt = new Yt(gt), xt = (0, St.R)((0, kt.createElement)(kt.Fragment, null, (0, kt.createElement)(ct, {
            hud: nt
          }), (0, kt.createElement)(Xt)))
        },
        onClose: () => {
          var tt, rt;
          null === (tt = xt) || void 0 === tt || tt(), nt.dispose(), null === (rt = dt) || void 0 === rt || rt.dispose(), dt = null
        },
        onReceivedMessageFromServer: (tt, rt) => {
          if ("oneBlockNextBlocks" === tt) Dt = rt.blocks.map((tt => gt.blockNameToBlockId(tt)));
          else if ("obQuestCard" === tt) nt.receiveCard(rt);
          else if ("obGhostLedge" === tt) {
            var Bt;
            null === (Bt = dt) || void 0 === Bt || Bt.rn(rt)
          } else "obBlockPop" === tt ? nt.receivePop(rt) : "obPhaseParty" === tt && nt.receiveParty(rt)
        },
        onAfterRender: (tt, rt) => {
          var Bt;
          null === (Bt = dt) || void 0 === Bt || Bt.afterRender(tt), nt.afterRender(rt)
        },
        kn: () => {
          if (0 === Dt.length) return;
          const tt = gt.getPositionView(Lt),
            rt = st(tt[0], tt[2]);
          if (!rt) return;
          const [Bt, kt, St] = rt;
          if (gt.isBlockInLoadedChunk(Bt, kt, St) && 0 === gt.getBlockId(Bt, kt, St)) {
            const tt = Dt.shift();
            gt.setBlockId(Bt, kt, St, tt)
          }
        },
        onPlayerAltAction: (tt, rt, Bt, kt, St, Nt) => {
          ! function(tt, rt, Bt, kt) {
            if (!Bt || "Mesh" !== tt.getEntityType(Bt)) return !1;
            const St = Ft[tt.getEntityName(Bt)];
            !!St && tt.openShop(rt, kt, St)
          }(gt, tt, Nt, !1)
        }
      }
    }
  },
  65714: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Lt,
      f: () => Yt,
      j: () => gt,
      l: () => Dt,
      m: () => dt
    });
    var kt = Bt(65720),
      St = Bt(65157);
    const Nt = .35,
      gt = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      Lt = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      Yt = [.95, .2, .15];
    class Dt {
      constructor() {
        this.groups = []
      }
      add(tt, rt, Bt, St, Nt) {
        let gt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : kt.d;
        for (const kt of this.groups)
          if (nt(kt, St, Nt)) return kt.cells.push(tt, rt, Bt), void kt.boxes.push(gt);
        this.groups.push({
          rgb: St,
          look: Nt,
          cells: [tt, rt, Bt],
          boxes: [gt]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class dt {
      constructor(tt) {
        this.api = tt, this.shown = []
      }
      show(tt) {
        const rt = [];
        for (const Bt of tt) {
          const tt = this.shown.findIndex((tt => {
            let {
              group: rt
            } = tt;
            return nt(rt, Bt.rgb, Bt.look) && Ut(rt, Bt)
          })); - 1 === tt ? rt.push(this.build(Bt)) : (rt.push(this.shown[tt]), this.shown.splice(tt, 1))
        }
        this.dispose(), this.shown = rt
      }
      dispose() {
        for (const {
            meshes: tt
          }
          of this.shown)
          for (const rt of tt) this.api.disposeGameMesh(rt);
        this.shown = []
      }
      build(tt) {
        const {
          rgb: rt,
          look: Bt,
          boxes: kt
        } = tt, gt = [rt[0] + (1 - rt[0]) * Nt, rt[1] + (1 - rt[1]) * Nt, rt[2] + (1 - rt[2]) * Nt], Lt = [this.buildMesh(tt.cells, rt, Bt.alpha, ((tt, rt, St, Nt) => {
          xt(tt, rt, St, kt[Nt], Bt.size, !1)
        })), this.buildMesh(tt.cells, gt, Bt.alpha, ((tt, rt, St, Nt) => {
          xt(tt, rt, St, kt[Nt], Bt.size, !0)
        }))];
        return Bt.crossed && Lt.push(this.buildMesh(tt.cells, rt, .9, ((tt, rt, kt) => {
          (0, St.m)(tt, rt, kt, Bt.size + .01, .12)
        }))), {
          group: tt,
          meshes: Lt
        }
      }
      buildMesh(tt, rt, Bt, kt) {
        const St = [tt[0], tt[1], tt[2]],
          Nt = [],
          gt = [];
        for (let Lt = 0; Lt < tt.length; Lt += 3) kt(Nt, gt, [tt[Lt] - St[0] + .5, tt[Lt + 1] - St[1] + .5, tt[Lt + 2] - St[2] + .5], Lt / 3);
        return this.api.createGameMesh({
          positions: Nt,
          indices: gt
        }, {
          rgb: [rt[0], rt[1], rt[2]],
          alpha: Bt
        }, St)
      }
    }

    function xt(tt, rt, Bt, kt, Nt, gt) {
      for (let Lt = 0; Lt < kt.length; Lt += 6) {
        const Yt = [0, 0, 0],
          Dt = [0, 0, 0];
        for (let tt = 0; tt < 3; tt++) Yt[tt] = Bt[tt] + ((kt[Lt + tt] + kt[Lt + tt + 3]) / 2 - .5) * Nt, Dt[tt] = (kt[Lt + tt + 3] - kt[Lt + tt]) * Nt;
        (0, St.f)(tt, rt, Yt, Dt, gt)
      }
    }

    function nt(tt, rt, Bt) {
      return tt.rgb[0] === rt[0] && tt.rgb[1] === rt[1] && tt.rgb[2] === rt[2] && tt.look === Bt
    }

    function Ut(tt, rt) {
      if (tt.cells.length !== rt.cells.length) return !1;
      for (let Bt = 0; Bt < tt.cells.length; Bt++)
        if (tt.cells[Bt] !== rt.cells[Bt]) return !1;
      return tt.boxes.every(((tt, Bt) => tt === rt.boxes[Bt]))
    }
  },
  65358: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => gt,
      e: () => Nt
    });
    const kt = new WeakMap;

    function St(tt) {
      let rt = kt.get(tt);
      return rt || (rt = {
        hidden: tt.hidden,
        x: NaN,
        y: NaN
      }, kt.set(tt, rt)), rt
    }

    function Nt(tt, rt) {
      const Bt = St(tt);
      Bt.hidden !== rt && (Bt.hidden = rt, tt.hidden = rt)
    }

    function gt(tt, rt, Bt) {
      const kt = St(tt);
      kt.x === rt && kt.y === Bt || (kt.x = rt, kt.y = Bt, tt.style.translate = `${rt}vw ${Bt}vh`)
    }
  },
  65720: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => gt,
      e: () => xt
    });
    var kt = Bt(9997),
      St = Bt(10019),
      Nt = Bt(10033);
    const gt = [0, 0, 0, 1, 1, 1],
      Lt = (0, St.b)([
        [2, 0, 2, 6, 6, 6]
      ]),
      Yt = (0, St.b)([
        [3, 0, 3, 5, 5, 5]
      ]),
      Dt = (0, St.b)([
        [3, 3, 3, 5, 8, 5]
      ]),
      dt = [0, 1, 2, 3].map((tt => (0, St.b)((0, St.m)([
        [3, 2, 0, 5, 7, 3]
      ], tt))));

    function xt(tt) {
      const {
        AJ: rt,
        model: Bt,
        blockModel: St,
        meta: xt
      } = kt.k[tt];
      return void 0 !== rt ? rt : "CentreCross" === Bt ? Lt : null !== St && void 0 !== St && St.startsWith("torch") ? xt.halfblockPlacement === Nt.c.side ? dt[xt.rot - 1] : xt.halfblockPlacement === Nt.c.top ? Dt : Yt : gt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);