export const id = 14;
export const ids = [14, 15];
export const modules = {
  66195: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Oh
    });
    var xh = Bh(45776);
    const Vh = [0, 0, 0];
    class kh {
      constructor(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vh;
        this.pool = hh, this.origin = bh, this.count = 0, this.free = []
      }
      take() {
        var hh;
        const bh = null !== (hh = this.free.pop()) && void 0 !== hh ? hh : this.count++;
        return bh >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, bh + 1)), this.hide(bh), bh
      }
      release(hh) {
        this.hide(hh), this.free.push(hh)
      }
      write(hh, bh, Bh, Vh) {
        const {
          records: kh
        } = this.pool, {
          origin: Oh
        } = this, vh = hh * xh.d;
        kh[vh] = bh - Oh[0], kh[vh + 1] = Bh - Oh[1], kh[vh + 2] = Vh - Oh[2], kh[vh + xh.e] = 0, this.pool.markDirty(hh)
      }
      hide(hh) {
        this.pool.records[hh * xh.d + xh.e] = 1, this.pool.markDirty(hh)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class Oh {
      constructor(hh, bh, Bh) {
        this.api = hh, this.model = bh, this.initialCapacity = Bh, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(hh) {
        let bh = this.kinds.get(hh);
        if (void 0 === bh) {
          const Bh = this.api.createInstancePool({
            ...this.model,
            item: hh
          }, this.initialCapacity);
          null === Bh || void 0 === Bh || Bh.setOrigin(this.origin[0], this.origin[1], this.origin[2]), bh = Bh && new kh(Bh, this.origin), this.kinds.set(hh, bh)
        }
        return bh
      }
      follow(hh) {
        const {
          origin: bh
        } = this;
        if (Math.abs(hh[0] - bh[0]) <= 512 && Math.abs(hh[1] - bh[1]) <= 512 && Math.abs(hh[2] - bh[2]) <= 512) return !1;
        bh[0] = Math.floor(hh[0]), bh[1] = Math.floor(hh[1]), bh[2] = Math.floor(hh[2]);
        for (const Bh of this.kinds.values()) null === Bh || void 0 === Bh || Bh.pool.setOrigin(bh[0], bh[1], bh[2]);
        return !0
      }
      commit() {
        for (const hh of this.kinds.values()) null === hh || void 0 === hh || hh.commit()
      }
      dispose() {
        for (const hh of this.kinds.values()) null === hh || void 0 === hh || hh.dispose();
        this.kinds.clear()
      }
    }
  },
  66228: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      default: () => Th
    });
    const xh = "Pipe",
      Vh = "Extractor Pipe",
      kh = (new Set([xh, Vh]), new Set([xh, Vh, "Splitter Pipe", "Filter Pipe", "Merger Pipe", "Wire"]));
    var Oh = Bh(66195);

    function vh(hh) {
      return (hh.waypoints.length - 1) / 2 * 1e3
    }
    class Zh {
      constructor(hh) {
        this.api = hh, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new Oh.e(hh, {
          scale: .3,
          yaw: 0
        }, 16)
      }
      onSpawn(hh) {
        if (hh.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${hh.id} with < 2 waypoints`);
        const bh = this.kinds.kindOf(hh.itemName);
        if (!bh) return void(this.unshown.has(hh.itemName) || (this.unshown.add(hh.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${hh.itemName}"`)));
        this.remove(hh.id);
        const Bh = bh.take();
        this.items.set(hh.id, {
          kind: bh,
          slot: Bh,
          waypoints: hh.waypoints,
          arrivedAtMs: performance.now(),
          durationMs: vh(hh)
        })
      }
      onEnd(hh) {
        this.remove(hh.id)
      }
      ZC() {
        if (0 === this.items.size) return void this.kinds.commit();
        const hh = performance.now();
        this.kinds.follow(this.api.getCameraPosition());
        for (const [bh, Bh] of this.items) hh - Bh.arrivedAtMs > Bh.durationMs + 2e3 ? this.remove(bh) : this.write(Bh, hh);
        this.kinds.commit()
      }
      dispose() {
        this.kinds.dispose(), this.items.clear()
      }
      remove(hh) {
        const bh = this.items.get(hh);
        bh && (bh.kind.release(bh.slot), this.items.delete(hh))
      }
      write(hh, bh) {
        const Bh = hh.waypoints.length - 1,
          xh = Math.min(1, (bh - hh.arrivedAtMs) / hh.durationMs) * Bh;
        let Vh = Math.floor(xh);
        Vh >= Bh && (Vh = Bh - 1);
        const kh = xh - Vh,
          [Oh, vh, Zh] = hh.waypoints[Vh],
          [Rh, nh, oh] = hh.waypoints[Vh + 1];
        hh.kind.write(hh.slot, Oh + (Rh - Oh) * kh + .5, vh + (nh - vh) * kh + .5, Zh + (oh - Zh) * kh + .5)
      }
    }
    const Rh = ["Auto Crafter", "Lunite Auto Crafter", "Auto Harvester", "Lunite Auto Harvester", "Filter Pipe", "Merger Pipe", "Auto Miner", "_Auto Miner Body", "_Auto Miner Drill Front", "_Auto Miner Drill Back", "_Auto Miner Foot Front", "Lunite Auto Miner", "_Lunite Auto Miner Body", "_Lunite Auto Miner Drill Front", "_Lunite Auto Miner Drill Back", "_Lunite Auto Miner Foot Front"],
      nh = new Set(Rh);
    class oh {
      constructor() {
        this.pipeVisualizer = null, this.api = void 0
      }
      onCreate(hh) {
        this.api = hh, this.pipeVisualizer = new Zh(hh)
      }
      onClose() {
        var hh;
        null === (hh = this.pipeVisualizer) || void 0 === hh || hh.dispose(), this.pipeVisualizer = null
      }
      onReceivedMessageFromServer(hh, bh) {
        const {
          pipeVisualizer: Bh
        } = this;
        if (Bh)
          if ("pipeItemSpawnBatch" === hh)
            for (const xh of bh.items) Bh.onSpawn(xh);
          else if ("pipeItemEndBatch" === hh)
          for (const xh of bh.items) Bh.onEnd(xh)
      }
      ZC() {
        var hh;
        null === (hh = this.pipeVisualizer) || void 0 === hh || hh.ZC()
      }
      onPlayerAttemptAltAction(hh, bh, Bh, xh, Vh, Oh) {
        var vh;
        if (!nh.has(this.api.getMetaInfo(Vh).rootName)) return;
        const Zh = null === (vh = this.api.eD(hh)) || void 0 === vh ? void 0 : vh.name;
        return void 0 !== Zh && kh.has(Zh) ? "preventAction" : void 0
      }
    }
    var Wh = Bh(66236);
    const Th = function(hh, bh, Bh) {
      if ("smp2" === Bh) return (0, Wh.makeSmp2ClientGame)();
      if ("survivalFactory" !== Bh && "survivalFactoryPersistent" !== Bh) {
        return {}
      }
      const xh = new oh;
      return {
        onCreate: hh => {
          xh.onCreate(hh)
        },
        onClose: () => {
          xh.onClose()
        },
        onReceivedMessageFromServer: (hh, bh) => {
          xh.onReceivedMessageFromServer(hh, bh)
        },
        pW: () => {
          xh.ZC()
        },
        altVetoBlocks: Rh,
        onPlayerAttemptAltAction: (hh, bh, Bh, Vh, kh, Oh) => xh.onPlayerAttemptAltAction(hh, bh, Bh, Vh, kh, Oh)
      }
    }
  },
  66238: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => kh,
      h: () => Oh,
      l: () => vh
    });
    var xh = Bh(66247),
      Vh = Bh(23);
    const kh = "smp2OnboardingView",
      Oh = 5e3;
    class vh {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(hh) {
        let [bh, Bh, Vh] = hh;
        const kh = xh.f[bh];
        if (void 0 === kh) return;
        const {
          title: Oh,
          steps: vh
        } = xh.d[kh];
        this.OW({
          ...this.view,
          path: Bh < vh.length ? {
            title: Oh,
            steps: vh,
            step: Bh,
            progress: Vh
          } : null
        })
      }
      receiveReward(hh) {
        let [bh, Bh] = hh;
        const Vh = xh.h[bh];
        if (void 0 !== Vh && !this.seenRewardIds.has(Bh)) {
          var kh;
          if (this.seenRewardIds.add(Bh), this.queued.push({
              ...Vh,
              id: Bh
            }), null === this.view.reward) this.OW({
            ...this.view,
            reward: null !== (kh = this.queued.shift()) && void 0 !== kh ? kh : null
          });
          this.runTimers()
        }
      }
      setShowing(hh) {
        this.showing = hh, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var hh;
          this.rewardTimer = null, this.OW({
            ...this.view,
            reward: null !== (hh = this.queued.shift()) && void 0 !== hh ? hh : null
          }), this.runTimers()
        }), Oh)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      OW(hh) {
        this.view = hh, Vh.i.OW(kh, hh)
      }
    }
  },
  66236: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      makeSmp2ClientGame: () => oh
    });
    var xh = Bh(52);
    const Vh = "smp2FirstSpawn",
      kh = "smp2Path",
      Oh = "smp2Reward";
    var vh = Bh(2218),
      Zh = Bh(1787),
      Rh = Bh(4905),
      nh = Bh(66238);

    function oh() {
      let hh = !1,
        bh = !1,
        oh = "loading",
        Wh = !1;
      const Th = () => {
          !hh || bh || Wh || "loading" === oh || (bh = !0, (0, vh.h)({
            id: "smp2.first_spawn",
            value: oh
          }))
        },
        Hh = new nh.l;
      let th = null;
      return {
        onCreate: () => {
          Bh.e(231).then((() => Bh(68760))).then((hh => {
            let {
              Smp2OnboardingUi: bh
            } = hh;
            Wh || (th = (0, Rh.U)((0, xh.createElement)(bh, {
              store: Hh
            })), oh = "cards")
          })).catch((hh => {
            Wh || (oh = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, Zh.d)(hh) ? " (chunk load failed)" : ""), hh))
          })).finally(Th)
        },
        onClose: () => {
          var hh;
          "loading" === oh && (oh = "no_cards"), Th(), Wh = !0, null === (hh = th) || void 0 === hh || hh(), Hh.dispose()
        },
        onReceivedMessageFromServer: (bh, Bh) => {
          bh === Vh ? (hh = !0, Th()) : bh === kh ? Hh.receivePath(Bh) : bh === Oh && Hh.receiveReward(Bh)
        }
      }
    }
  },
  66247: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => kh,
      f: () => xh,
      h: () => vh,
      k: () => Oh
    });
    const xh = ["starter_path", "portal_first"],
      Vh = "Iron Pickaxe",
      kh = {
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

    function Oh(hh) {
      return "logs" === hh.goal ? hh.amount : 1
    }
    const vh = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${Vh} is waiting for you`,
      icon: Vh
    }, {
      title: "Welcome back!",
      text: `Here's your ${Vh}`,
      icon: Vh
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    xh.flatMap((hh => [...kh[hh].steps.map((bh => `${hh}:${bh.key}`)), `${hh}:done`]))
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);