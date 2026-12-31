export const id = 14;
export const ids = [14, 15];
export const modules = {
  66818: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => dU
    });
    var EU = aU(46353);
    const cU = [0, 0, 0];
    class XU {
      constructor(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cU;
        this.pool = UU, this.origin = pU, this.count = 0, this.free = []
      }
      take() {
        var UU;
        const pU = null !== (UU = this.free.pop()) && void 0 !== UU ? UU : this.count++;
        return pU >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, pU + 1)), this.hide(pU), pU
      }
      release(UU) {
        this.hide(UU), this.free.push(UU)
      }
      write(UU, pU, aU, cU) {
        const {
          records: XU
        } = this.pool, {
          origin: dU
        } = this, HU = UU * EU.b;
        XU[HU] = pU - dU[0], XU[HU + 1] = aU - dU[1], XU[HU + 2] = cU - dU[2], XU[HU + EU.c] = 0, this.pool.markDirty(UU)
      }
      hide(UU) {
        this.pool.records[UU * EU.b + EU.c] = 1, this.pool.markDirty(UU)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class dU {
      constructor(UU, pU, aU) {
        this.api = UU, this.model = pU, this.initialCapacity = aU, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(UU) {
        let pU = this.kinds.get(UU);
        if (void 0 === pU) {
          const aU = this.api.createInstancePool({
            ...this.model,
            item: UU
          }, this.initialCapacity);
          null === aU || void 0 === aU || aU.setOrigin(this.origin[0], this.origin[1], this.origin[2]), pU = aU && new XU(aU, this.origin), this.kinds.set(UU, pU)
        }
        return pU
      }
      follow(UU) {
        const {
          origin: pU
        } = this;
        if (Math.abs(UU[0] - pU[0]) <= 512 && Math.abs(UU[1] - pU[1]) <= 512 && Math.abs(UU[2] - pU[2]) <= 512) return !1;
        pU[0] = Math.floor(UU[0]), pU[1] = Math.floor(UU[1]), pU[2] = Math.floor(UU[2]);
        for (const aU of this.kinds.values()) null === aU || void 0 === aU || aU.pool.setOrigin(pU[0], pU[1], pU[2]);
        return !0
      }
      commit() {
        for (const UU of this.kinds.values()) null === UU || void 0 === UU || UU.commit()
      }
      dispose() {
        for (const UU of this.kinds.values()) null === UU || void 0 === UU || UU.dispose();
        this.kinds.clear()
      }
    }
  },
  66845: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      default: () => nU
    });
    const EU = "Pipe",
      cU = "Extractor Pipe",
      XU = (new Set([EU, cU]), new Set([EU, cU, "Splitter Pipe", "Filter Pipe", "Merger Pipe", "Wire"]));
    var dU = aU(66818);

    function HU(UU) {
      return (UU.waypoints.length - 1) / 2 * 1e3
    }
    class sU {
      constructor(UU) {
        this.api = UU, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new dU.e(UU, {
          scale: .3,
          yaw: 0
        }, 16)
      }
      onSpawn(UU) {
        if (UU.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${UU.id} with < 2 waypoints`);
        const pU = this.kinds.kindOf(UU.itemName);
        if (!pU) return void(this.unshown.has(UU.itemName) || (this.unshown.add(UU.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${UU.itemName}"`)));
        this.remove(UU.id);
        const aU = pU.take();
        this.items.set(UU.id, {
          kind: pU,
          slot: aU,
          waypoints: UU.waypoints,
          arrivedAtMs: performance.now(),
          durationMs: HU(UU)
        })
      }
      onEnd(UU) {
        this.remove(UU.id)
      }
      ZC() {
        if (0 === this.items.size) return void this.kinds.commit();
        const UU = performance.now();
        this.kinds.follow(this.api.getCameraPosition());
        for (const [pU, aU] of this.items) UU - aU.arrivedAtMs > aU.durationMs + 2e3 ? this.remove(pU) : this.write(aU, UU);
        this.kinds.commit()
      }
      dispose() {
        this.kinds.dispose(), this.items.clear()
      }
      remove(UU) {
        const pU = this.items.get(UU);
        pU && (pU.kind.release(pU.slot), this.items.delete(UU))
      }
      write(UU, pU) {
        const aU = UU.waypoints.length - 1,
          EU = Math.min(1, (pU - UU.arrivedAtMs) / UU.durationMs) * aU;
        let cU = Math.floor(EU);
        cU >= aU && (cU = aU - 1);
        const XU = EU - cU,
          [dU, HU, sU] = UU.waypoints[cU],
          [hU, DU, vU] = UU.waypoints[cU + 1];
        UU.kind.write(UU.slot, dU + (hU - dU) * XU + .5, HU + (DU - HU) * XU + .5, sU + (vU - sU) * XU + .5)
      }
    }
    const hU = ["Auto Crafter", "Lunite Auto Crafter", "Auto Harvester", "Lunite Auto Harvester", "Filter Pipe", "Merger Pipe", "Auto Miner", "_Auto Miner Body", "_Auto Miner Drill Front", "_Auto Miner Drill Back", "_Auto Miner Foot Front", "Lunite Auto Miner", "_Lunite Auto Miner Body", "_Lunite Auto Miner Drill Front", "_Lunite Auto Miner Drill Back", "_Lunite Auto Miner Foot Front"],
      DU = new Set(hU);
    class vU {
      constructor() {
        this.pipeVisualizer = null, this.api = void 0
      }
      onCreate(UU) {
        this.api = UU, this.pipeVisualizer = new sU(UU)
      }
      onClose() {
        var UU;
        null === (UU = this.pipeVisualizer) || void 0 === UU || UU.dispose(), this.pipeVisualizer = null
      }
      onReceivedMessageFromServer(UU, pU) {
        const {
          pipeVisualizer: aU
        } = this;
        if (aU)
          if ("pipeItemSpawnBatch" === UU)
            for (const EU of pU.items) aU.onSpawn(EU);
          else if ("pipeItemEndBatch" === UU)
          for (const EU of pU.items) aU.onEnd(EU)
      }
      ZC() {
        var UU;
        null === (UU = this.pipeVisualizer) || void 0 === UU || UU.ZC()
      }
      onPlayerAttemptAltAction(UU, pU, aU, EU, cU, dU) {
        var HU;
        if (!DU.has(this.api.getMetaInfo(cU).rootName)) return;
        const sU = null === (HU = this.api.rY(UU)) || void 0 === HU ? void 0 : HU.name;
        return void 0 !== sU && XU.has(sU) ? "preventAction" : void 0
      }
    }
    var AU = aU(66852);
    const nU = function(UU, pU, aU) {
      if ("smp2" === aU) return (0, AU.makeSmp2ClientGame)();
      if ("survivalFactory" !== aU && "survivalFactoryPersistent" !== aU) {
        return {}
      }
      const EU = new vU;
      return {
        onCreate: UU => {
          EU.onCreate(UU)
        },
        onClose: () => {
          EU.onClose()
        },
        onReceivedMessageFromServer: (UU, pU) => {
          EU.onReceivedMessageFromServer(UU, pU)
        },
        rA: () => {
          EU.ZC()
        },
        altVetoBlocks: hU,
        onPlayerAttemptAltAction: (UU, pU, aU, cU, XU, dU) => EU.onPlayerAttemptAltAction(UU, pU, aU, cU, XU, dU)
      }
    }
  },
  66858: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => XU,
      g: () => dU,
      h: () => HU
    });
    var EU = aU(66864),
      cU = aU(31);
    const XU = "smp2OnboardingView",
      dU = 5e3;
    class HU {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(UU) {
        let [pU, aU, cU] = UU;
        const XU = EU.f[pU];
        if (void 0 === XU) return;
        const {
          title: dU,
          steps: HU
        } = EU.e[XU];
        this.Ov({
          ...this.view,
          path: aU < HU.length ? {
            title: dU,
            steps: HU,
            step: aU,
            progress: cU
          } : null
        })
      }
      receiveReward(UU) {
        let [pU, aU] = UU;
        const cU = EU.h[pU];
        if (void 0 !== cU && !this.seenRewardIds.has(aU)) {
          var XU;
          if (this.seenRewardIds.add(aU), this.queued.push({
              ...cU,
              id: aU
            }), null === this.view.reward) this.Ov({
            ...this.view,
            reward: null !== (XU = this.queued.shift()) && void 0 !== XU ? XU : null
          });
          this.runTimers()
        }
      }
      setShowing(UU) {
        this.showing = UU, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var UU;
          this.rewardTimer = null, this.Ov({
            ...this.view,
            reward: null !== (UU = this.queued.shift()) && void 0 !== UU ? UU : null
          }), this.runTimers()
        }), dU)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      Ov(UU) {
        this.view = UU, cU.n.Ov(XU, UU)
      }
    }
  },
  66852: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      makeSmp2ClientGame: () => vU
    });
    var EU = aU(76);
    const cU = "smp2FirstSpawn",
      XU = "smp2Path",
      dU = "smp2Reward";
    var HU = aU(2349),
      sU = aU(1882),
      hU = aU(5128),
      DU = aU(66858);

    function vU() {
      let UU = !1,
        pU = !1,
        vU = "loading",
        AU = !1;
      const nU = () => {
          !UU || pU || AU || "loading" === vU || (pU = !0, (0, HU.d)({
            id: "smp2.first_spawn",
            value: vU
          }))
        },
        MU = new DU.h;
      let KU = null;
      return {
        onCreate: () => {
          aU.e(233).then((() => aU(69395))).then((UU => {
            let {
              Smp2OnboardingUi: pU
            } = UU;
            AU || (KU = (0, hU.R)((0, EU.createElement)(pU, {
              store: MU
            })), vU = "cards")
          })).catch((UU => {
            AU || (vU = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, sU.d)(UU) ? " (chunk load failed)" : ""), UU))
          })).finally(nU)
        },
        onClose: () => {
          var UU;
          "loading" === vU && (vU = "no_cards"), nU(), AU = !0, null === (UU = KU) || void 0 === UU || UU(), MU.dispose()
        },
        onReceivedMessageFromServer: (pU, aU) => {
          pU === cU ? (UU = !0, nU()) : pU === XU ? MU.receivePath(aU) : pU === dU && MU.receiveReward(aU)
        }
      }
    }
  },
  66864: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => XU,
      f: () => EU,
      h: () => HU,
      k: () => dU
    });
    const EU = ["starter_path", "portal_first"],
      cU = "Iron Pickaxe",
      XU = {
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

    function dU(UU) {
      return "logs" === UU.goal ? UU.amount : 1
    }
    const HU = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${cU} is waiting for you`,
      icon: cU
    }, {
      title: "Welcome back!",
      text: `Here's your ${cU}`,
      icon: cU
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    EU.flatMap((UU => [...XU[UU].steps.map((pU => `${UU}:${pU.key}`)), `${UU}:done`]))
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);