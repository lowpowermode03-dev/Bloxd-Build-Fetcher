export const id = 14;
export const ids = [14, 15];
export const modules = {
  65478: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => ZF
    });
    var EF = yF(45386);
    const VF = [0, 0, 0];
    class UF {
      constructor(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VF;
        this.pool = FF, this.origin = LF, this.count = 0, this.free = []
      }
      take() {
        var FF;
        const LF = null !== (FF = this.free.pop()) && void 0 !== FF ? FF : this.count++;
        return LF >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, LF + 1)), this.hide(LF), LF
      }
      release(FF) {
        this.hide(FF), this.free.push(FF)
      }
      write(FF, LF, yF, VF) {
        const {
          records: UF
        } = this.pool, {
          origin: ZF
        } = this, pF = FF * EF.e;
        UF[pF] = LF - ZF[0], UF[pF + 1] = yF - ZF[1], UF[pF + 2] = VF - ZF[2], UF[pF + EF.g] = 0, this.pool.markDirty(FF)
      }
      hide(FF) {
        this.pool.records[FF * EF.e + EF.g] = 1, this.pool.markDirty(FF)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class ZF {
      constructor(FF, LF, yF) {
        this.api = FF, this.model = LF, this.initialCapacity = yF, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(FF) {
        let LF = this.kinds.get(FF);
        if (void 0 === LF) {
          const yF = this.api.createInstancePool({
            ...this.model,
            item: FF
          }, this.initialCapacity);
          null === yF || void 0 === yF || yF.setOrigin(this.origin[0], this.origin[1], this.origin[2]), LF = yF && new UF(yF, this.origin), this.kinds.set(FF, LF)
        }
        return LF
      }
      follow(FF) {
        const {
          origin: LF
        } = this;
        if (Math.abs(FF[0] - LF[0]) <= 512 && Math.abs(FF[1] - LF[1]) <= 512 && Math.abs(FF[2] - LF[2]) <= 512) return !1;
        LF[0] = Math.floor(FF[0]), LF[1] = Math.floor(FF[1]), LF[2] = Math.floor(FF[2]);
        for (const yF of this.kinds.values()) null === yF || void 0 === yF || yF.pool.setOrigin(LF[0], LF[1], LF[2]);
        return !0
      }
      commit() {
        for (const FF of this.kinds.values()) null === FF || void 0 === FF || FF.commit()
      }
      dispose() {
        for (const FF of this.kinds.values()) null === FF || void 0 === FF || FF.dispose();
        this.kinds.clear()
      }
    }
  },
  65509: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      default: () => AF
    });
    const EF = "Pipe",
      VF = "Extractor Pipe",
      UF = (new Set([EF, VF]), new Set([EF, VF, "Splitter Pipe", "Filter Pipe", "Merger Pipe", "Wire"]));
    var ZF = yF(65478);
    class pF {
      constructor(FF) {
        this.api = FF, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new ZF.e(FF, {
          scale: .3,
          yaw: 0
        }, 16)
      }
      onSpawn(FF) {
        if (FF.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${FF.id} with < 2 waypoints`);
        const LF = this.kinds.kindOf(FF.itemName);
        if (!LF) return void(this.unshown.has(FF.itemName) || (this.unshown.add(FF.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${FF.itemName}"`)));
        this.remove(FF.id);
        const yF = function(FF) {
          return (FF.waypoints.length - 1) / 2 * 1e3
        }(FF);
        if (Date.now() - FF.startTimeMs > yF + 2e3) return;
        const EF = LF.take();
        this.items.set(FF.id, {
          kind: LF,
          slot: EF,
          waypoints: FF.waypoints,
          startTimeMs: FF.startTimeMs,
          durationMs: yF
        })
      }
      onEnd(FF) {
        this.remove(FF.id)
      }
      rM() {
        if (0 === this.items.size) return void this.kinds.commit();
        const FF = Date.now();
        this.kinds.follow(this.api.getCameraPosition());
        for (const [LF, yF] of this.items) FF - yF.startTimeMs > yF.durationMs + 2e3 ? this.remove(LF) : this.write(yF, FF);
        this.kinds.commit()
      }
      dispose() {
        this.kinds.dispose(), this.items.clear()
      }
      remove(FF) {
        const LF = this.items.get(FF);
        LF && (LF.kind.release(LF.slot), this.items.delete(FF))
      }
      write(FF, LF) {
        const yF = FF.waypoints.length - 1;
        let EF = (LF - FF.startTimeMs) / FF.durationMs;
        EF < 0 ? EF = 0 : EF > 1 && (EF = 1);
        const VF = EF * yF;
        let UF = Math.floor(VF);
        UF >= yF && (UF = yF - 1);
        const ZF = VF - UF,
          [pF, uF, HF] = FF.waypoints[UF],
          [NF, rF, AF] = FF.waypoints[UF + 1];
        FF.kind.write(FF.slot, pF + (NF - pF) * ZF + .5, uF + (rF - uF) * ZF + .5, HF + (AF - HF) * ZF + .5)
      }
    }
    const uF = ["Auto Crafter", "Lunite Auto Crafter", "Auto Harvester", "Lunite Auto Harvester", "Filter Pipe", "Merger Pipe", "Auto Miner", "_Auto Miner Body", "_Auto Miner Drill Front", "_Auto Miner Drill Back", "_Auto Miner Foot Front", "Lunite Auto Miner", "_Lunite Auto Miner Body", "_Lunite Auto Miner Drill Front", "_Lunite Auto Miner Drill Back", "_Lunite Auto Miner Foot Front"],
      HF = new Set(uF);
    class NF {
      constructor() {
        this.pipeVisualizer = null, this.api = void 0
      }
      onCreate(FF) {
        this.api = FF, this.pipeVisualizer = new pF(FF)
      }
      onClose() {
        var FF;
        null === (FF = this.pipeVisualizer) || void 0 === FF || FF.dispose(), this.pipeVisualizer = null
      }
      onReceivedMessageFromServer(FF, LF) {
        const {
          pipeVisualizer: yF
        } = this;
        if (yF)
          if ("pipeItemSpawnBatch" === FF)
            for (const EF of LF.items) yF.onSpawn(EF);
          else if ("pipeItemEndBatch" === FF)
          for (const EF of LF.items) yF.onEnd(EF)
      }
      rM() {
        var FF;
        null === (FF = this.pipeVisualizer) || void 0 === FF || FF.rM()
      }
      onPlayerAttemptAltAction(FF, LF, yF, EF, VF, ZF) {
        var pF;
        if (!HF.has(this.api.getMetaInfo(VF).rootName)) return;
        const uF = null === (pF = this.api.LO(FF)) || void 0 === pF ? void 0 : pF.name;
        return void 0 !== uF && UF.has(uF) ? "preventAction" : void 0
      }
    }
    var rF = yF(65514);
    const AF = function(FF, LF, yF) {
      if ("smp2" === yF) return (0, rF.makeSmp2ClientGame)();
      if ("survivalFactory" !== yF && "survivalFactoryPersistent" !== yF) {
        return {}
      }
      const EF = new NF;
      return {
        onCreate: FF => {
          EF.onCreate(FF)
        },
        onClose: () => {
          EF.onClose()
        },
        onReceivedMessageFromServer: (FF, LF) => {
          EF.onReceivedMessageFromServer(FF, LF)
        },
        Kr: () => {
          EF.rM()
        },
        altVetoBlocks: uF,
        onPlayerAttemptAltAction: (FF, LF, yF, VF, UF, ZF) => EF.onPlayerAttemptAltAction(FF, LF, yF, VF, UF, ZF)
      }
    }
  },
  65522: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => UF,
      h: () => ZF,
      l: () => pF
    });
    var EF = yF(65527),
      VF = yF(22);
    const UF = "smp2OnboardingView",
      ZF = 5e3;
    class pF {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(FF) {
        let [LF, yF, VF] = FF;
        const UF = EF.d[LF];
        if (void 0 === UF) return;
        const {
          title: ZF,
          steps: pF
        } = EF.c[UF];
        this.Hr({
          ...this.view,
          path: yF < pF.length ? {
            title: ZF,
            steps: pF,
            step: yF,
            progress: VF
          } : null
        })
      }
      receiveReward(FF) {
        let [LF, yF] = FF;
        const VF = EF.g[LF];
        if (void 0 !== VF && !this.seenRewardIds.has(yF)) {
          var UF;
          if (this.seenRewardIds.add(yF), this.queued.push({
              ...VF,
              id: yF
            }), null === this.view.reward) this.Hr({
            ...this.view,
            reward: null !== (UF = this.queued.shift()) && void 0 !== UF ? UF : null
          });
          this.runTimers()
        }
      }
      setShowing(FF) {
        this.showing = FF, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var FF;
          this.rewardTimer = null, this.Hr({
            ...this.view,
            reward: null !== (FF = this.queued.shift()) && void 0 !== FF ? FF : null
          }), this.runTimers()
        }), ZF)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      Hr(FF) {
        this.view = FF, VF.j.Hr(UF, FF)
      }
    }
  },
  65514: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      makeSmp2ClientGame: () => rF
    });
    var EF = yF(70);
    const VF = "smp2FirstSpawn",
      UF = "smp2Path",
      ZF = "smp2Reward";
    var pF = yF(2266),
      uF = yF(4504),
      HF = yF(4263),
      NF = yF(65522);

    function rF() {
      let FF = !1,
        LF = !1,
        rF = "loading",
        AF = !1;
      const CF = () => {
          !FF || LF || AF || "loading" === rF || (LF = !0, (0, pF.d)({
            id: "smp2.first_spawn",
            value: rF
          }))
        },
        JF = new NF.l;
      let GF = null;
      return {
        onCreate: () => {
          yF.e(225).then((() => yF(68013))).then((FF => {
            let {
              Smp2OnboardingUi: LF
            } = FF;
            AF || (GF = (0, HF.N)((0, EF.createElement)(LF, {
              store: JF
            })), rF = "cards")
          })).catch((FF => {
            AF || (rF = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, uF.c)(FF) ? " (chunk load failed)" : ""), FF))
          })).finally(CF)
        },
        onClose: () => {
          var FF;
          "loading" === rF && (rF = "no_cards"), CF(), AF = !0, null === (FF = GF) || void 0 === FF || FF(), JF.dispose()
        },
        onReceivedMessageFromServer: (LF, yF) => {
          LF === VF ? (FF = !0, CF()) : LF === UF ? JF.receivePath(yF) : LF === ZF && JF.receiveReward(yF)
        }
      }
    }
  },
  65527: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => UF,
      d: () => EF,
      g: () => pF,
      j: () => ZF
    });
    const EF = ["starter_path", "portal_first"],
      VF = "Iron Pickaxe",
      UF = {
        starter_path: {
          title: "Starter Path",
          steps: [{
            key: "sell",
            goal: "sell",
            text: "Sell your dirt at Instant Sell",
            icon: "Dirt"
          }, {
            key: "portal",
            goal: "portal",
            text: "Jump into the portal to go out into the world",
            icon: "Compass"
          }, {
            key: "logs",
            goal: "logs",
            amount: 4,
            text: "Chop 4 logs",
            icon: "Maple Log"
          }, {
            key: "workbench",
            goal: "craft",
            item: "Workbench",
            text: "Craft a Workbench",
            icon: "Workbench"
          }, {
            key: "pickaxe",
            goal: "craft",
            item: "Wood Pickaxe",
            text: "Craft a Wood Pickaxe",
            icon: "Wood Pickaxe"
          }]
        },
        portal_first: {
          title: "First steps",
          steps: [{
            key: "portal",
            goal: "portal",
            text: "Jump into the portal to go out into the world",
            icon: "Compass"
          }, {
            key: "logs",
            goal: "logs",
            amount: 3,
            text: "Chop 3 logs",
            icon: "Maple Log"
          }]
        }
      };

    function ZF(FF) {
      return "logs" === FF.goal ? FF.amount : 1
    }
    const pF = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${VF} is waiting for you`,
      icon: VF
    }, {
      title: "Welcome back!",
      text: `Here's your ${VF}`,
      icon: VF
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    EF.flatMap((FF => [...UF[FF].steps.map((LF => `${FF}:${LF.key}`)), `${FF}:done`]))
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);