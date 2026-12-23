export const id = 14;
export const ids = [14, 15];
export const modules = {
  65384: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => fV
    });
    var kV = FV(45272);
    const iV = [0, 0, 0];
    class lV {
      constructor(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iV;
        this.pool = VV, this.origin = GV, this.count = 0, this.free = []
      }
      take() {
        var VV;
        const GV = null !== (VV = this.free.pop()) && void 0 !== VV ? VV : this.count++;
        return GV >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, GV + 1)), this.hide(GV), GV
      }
      release(VV) {
        this.hide(VV), this.free.push(VV)
      }
      write(VV, GV, FV, iV) {
        const {
          records: lV
        } = this.pool, {
          origin: fV
        } = this, KV = VV * kV.c;
        lV[KV] = GV - fV[0], lV[KV + 1] = FV - fV[1], lV[KV + 2] = iV - fV[2], lV[KV + kV.g] = 0, this.pool.markDirty(VV)
      }
      hide(VV) {
        this.pool.records[VV * kV.c + kV.g] = 1, this.pool.markDirty(VV)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class fV {
      constructor(VV, GV, FV) {
        this.api = VV, this.model = GV, this.initialCapacity = FV, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(VV) {
        let GV = this.kinds.get(VV);
        if (void 0 === GV) {
          const FV = this.api.createInstancePool({
            ...this.model,
            item: VV
          }, this.initialCapacity);
          null === FV || void 0 === FV || FV.setOrigin(this.origin[0], this.origin[1], this.origin[2]), GV = FV && new lV(FV, this.origin), this.kinds.set(VV, GV)
        }
        return GV
      }
      follow(VV) {
        const {
          origin: GV
        } = this;
        if (Math.abs(VV[0] - GV[0]) <= 512 && Math.abs(VV[1] - GV[1]) <= 512 && Math.abs(VV[2] - GV[2]) <= 512) return !1;
        GV[0] = Math.floor(VV[0]), GV[1] = Math.floor(VV[1]), GV[2] = Math.floor(VV[2]);
        for (const FV of this.kinds.values()) null === FV || void 0 === FV || FV.pool.setOrigin(GV[0], GV[1], GV[2]);
        return !0
      }
      commit() {
        for (const VV of this.kinds.values()) null === VV || void 0 === VV || VV.commit()
      }
      dispose() {
        for (const VV of this.kinds.values()) null === VV || void 0 === VV || VV.dispose();
        this.kinds.clear()
      }
    }
  },
  65406: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      default: () => MV
    });
    const kV = "Pipe",
      iV = "Extractor Pipe",
      lV = (new Set([kV, iV]), new Set([kV, iV, "Splitter Pipe", "Filter Pipe", "Merger Pipe", "Wire"]));
    var fV = FV(65384);
    class KV {
      constructor(VV) {
        this.api = VV, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new fV.c(VV, {
          scale: .3,
          yaw: 0
        }, 16)
      }
      onSpawn(VV) {
        if (VV.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${VV.id} with < 2 waypoints`);
        const GV = this.kinds.kindOf(VV.itemName);
        if (!GV) return void(this.unshown.has(VV.itemName) || (this.unshown.add(VV.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${VV.itemName}"`)));
        this.remove(VV.id);
        const FV = function(VV) {
          return (VV.waypoints.length - 1) / 2 * 1e3
        }(VV);
        if (Date.now() - VV.startTimeMs > FV + 2e3) return;
        const kV = GV.take();
        this.items.set(VV.id, {
          kind: GV,
          slot: kV,
          waypoints: VV.waypoints,
          startTimeMs: VV.startTimeMs,
          durationMs: FV
        })
      }
      onEnd(VV) {
        this.remove(VV.id)
      }
      Jw() {
        if (0 === this.items.size) return void this.kinds.commit();
        const VV = Date.now();
        this.kinds.follow(this.api.getCameraPosition());
        for (const [GV, FV] of this.items) VV - FV.startTimeMs > FV.durationMs + 2e3 ? this.remove(GV) : this.write(FV, VV);
        this.kinds.commit()
      }
      dispose() {
        this.kinds.dispose(), this.items.clear()
      }
      remove(VV) {
        const GV = this.items.get(VV);
        GV && (GV.kind.release(GV.slot), this.items.delete(VV))
      }
      write(VV, GV) {
        const FV = VV.waypoints.length - 1;
        let kV = (GV - VV.startTimeMs) / VV.durationMs;
        kV < 0 ? kV = 0 : kV > 1 && (kV = 1);
        const iV = kV * FV;
        let lV = Math.floor(iV);
        lV >= FV && (lV = FV - 1);
        const fV = iV - lV,
          [KV, yV, IV] = VV.waypoints[lV],
          [dV, XV, MV] = VV.waypoints[lV + 1];
        VV.kind.write(VV.slot, KV + (dV - KV) * fV + .5, yV + (XV - yV) * fV + .5, IV + (MV - IV) * fV + .5)
      }
    }
    const yV = ["Auto Crafter", "Lunite Auto Crafter", "Auto Harvester", "Lunite Auto Harvester", "Filter Pipe", "Merger Pipe", "Auto Miner", "_Auto Miner Body", "_Auto Miner Drill Front", "_Auto Miner Drill Back", "_Auto Miner Foot Front", "Lunite Auto Miner", "_Lunite Auto Miner Body", "_Lunite Auto Miner Drill Front", "_Lunite Auto Miner Drill Back", "_Lunite Auto Miner Foot Front"],
      IV = new Set(yV);
    class dV {
      constructor() {
        this.pipeVisualizer = null, this.api = void 0
      }
      onCreate(VV) {
        this.api = VV, this.pipeVisualizer = new KV(VV)
      }
      onClose() {
        var VV;
        null === (VV = this.pipeVisualizer) || void 0 === VV || VV.dispose(), this.pipeVisualizer = null
      }
      onReceivedMessageFromServer(VV, GV) {
        const {
          pipeVisualizer: FV
        } = this;
        if (FV)
          if ("pipeItemSpawnBatch" === VV)
            for (const kV of GV.items) FV.onSpawn(kV);
          else if ("pipeItemEndBatch" === VV)
          for (const kV of GV.items) FV.onEnd(kV)
      }
      Jw() {
        var VV;
        null === (VV = this.pipeVisualizer) || void 0 === VV || VV.Jw()
      }
      onPlayerAttemptAltAction(VV, GV, FV, kV, iV, fV) {
        var KV;
        if (!IV.has(this.api.getMetaInfo(iV).rootName)) return;
        const yV = null === (KV = this.api.uE(VV)) || void 0 === KV ? void 0 : KV.name;
        return void 0 !== yV && lV.has(yV) ? "preventAction" : void 0
      }
    }
    var XV = FV(65414);
    const MV = function(VV, GV, FV) {
      if ("smp2" === FV) return (0, XV.makeSmp2ClientGame)();
      if ("survivalFactory" !== FV && "survivalFactoryPersistent" !== FV) {
        return {}
      }
      const kV = new dV;
      return {
        onCreate: VV => {
          kV.onCreate(VV)
        },
        onClose: () => {
          kV.onClose()
        },
        onReceivedMessageFromServer: (VV, GV) => {
          kV.onReceivedMessageFromServer(VV, GV)
        },
        PX: () => {
          kV.Jw()
        },
        altVetoBlocks: yV,
        onPlayerAttemptAltAction: (VV, GV, FV, iV, lV, fV) => kV.onPlayerAttemptAltAction(VV, GV, FV, iV, lV, fV)
      }
    }
  },
  65417: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => lV,
      f: () => fV,
      i: () => KV
    });
    var kV = FV(65426),
      iV = FV(27);
    const lV = "smp2OnboardingView",
      fV = 5e3;
    class KV {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(VV) {
        let [GV, FV, iV] = VV;
        const lV = kV.f[GV];
        if (void 0 === lV) return;
        const {
          title: fV,
          steps: KV
        } = kV.d[lV];
        this.wX({
          ...this.view,
          path: FV < KV.length ? {
            title: fV,
            steps: KV,
            step: FV,
            progress: iV
          } : null
        })
      }
      receiveReward(VV) {
        let [GV, FV] = VV;
        const iV = kV.i[GV];
        if (void 0 !== iV && !this.seenRewardIds.has(FV)) {
          var lV;
          if (this.seenRewardIds.add(FV), this.queued.push({
              ...iV,
              id: FV
            }), null === this.view.reward) this.wX({
            ...this.view,
            reward: null !== (lV = this.queued.shift()) && void 0 !== lV ? lV : null
          });
          this.runTimers()
        }
      }
      setShowing(VV) {
        this.showing = VV, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var VV;
          this.rewardTimer = null, this.wX({
            ...this.view,
            reward: null !== (VV = this.queued.shift()) && void 0 !== VV ? VV : null
          }), this.runTimers()
        }), fV)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      wX(VV) {
        this.view = VV, iV.i.wX(lV, VV)
      }
    }
  },
  65414: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      makeSmp2ClientGame: () => XV
    });
    var kV = FV(76);
    const iV = "smp2FirstSpawn",
      lV = "smp2Path",
      fV = "smp2Reward";
    var KV = FV(2316),
      yV = FV(4589),
      IV = FV(4327),
      dV = FV(65417);

    function XV() {
      let VV = !1,
        GV = !1,
        XV = "loading",
        MV = !1;
      const LV = () => {
          !VV || GV || MV || "loading" === XV || (GV = !0, (0, KV.f)({
            id: "smp2.first_spawn",
            value: XV
          }))
        },
        jV = new dV.i;
      let RV = null;
      return {
        onCreate: () => {
          FV.e(226).then((() => FV(67914))).then((VV => {
            let {
              Smp2OnboardingUi: GV
            } = VV;
            MV || (RV = (0, IV.Q)((0, kV.createElement)(GV, {
              store: jV
            })), XV = "cards")
          })).catch((VV => {
            MV || (XV = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, yV.g)(VV) ? " (chunk load failed)" : ""), VV))
          })).finally(LV)
        },
        onClose: () => {
          var VV;
          "loading" === XV && (XV = "no_cards"), LV(), MV = !0, null === (VV = RV) || void 0 === VV || VV(), jV.dispose()
        },
        onReceivedMessageFromServer: (GV, FV) => {
          GV === iV ? (VV = !0, LV()) : GV === lV ? jV.receivePath(FV) : GV === fV && jV.receiveReward(FV)
        }
      }
    }
  },
  65426: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => lV,
      f: () => kV,
      i: () => KV,
      l: () => fV
    });
    const kV = ["starter_path", "portal_first"],
      iV = "Iron Pickaxe",
      lV = {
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

    function fV(VV) {
      return "logs" === VV.goal ? VV.amount : 1
    }
    const KV = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${iV} is waiting for you`,
      icon: iV
    }, {
      title: "Welcome back!",
      text: `Here's your ${iV}`,
      icon: iV
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    kV.flatMap((VV => [...lV[VV].steps.map((GV => `${VV}:${GV.key}`)), `${VV}:done`]))
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);