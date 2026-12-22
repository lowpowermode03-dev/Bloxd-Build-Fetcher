export const id = 14;
export const ids = [14, 15];
export const modules = {
  65532: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => xk
    });
    var Qk = Gk(45244);
    const hk = [0, 0, 0];
    class ck {
      constructor(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hk;
        this.pool = kk, this.origin = mk, this.count = 0, this.free = []
      }
      take() {
        var kk;
        const mk = null !== (kk = this.free.pop()) && void 0 !== kk ? kk : this.count++;
        return mk >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, mk + 1)), this.hide(mk), mk
      }
      release(kk) {
        this.hide(kk), this.free.push(kk)
      }
      write(kk, mk, Gk, hk) {
        const {
          records: ck
        } = this.pool, {
          origin: xk
        } = this, Hk = kk * Qk.b;
        ck[Hk] = mk - xk[0], ck[Hk + 1] = Gk - xk[1], ck[Hk + 2] = hk - xk[2], ck[Hk + Qk.f] = 0, this.pool.markDirty(kk)
      }
      hide(kk) {
        this.pool.records[kk * Qk.b + Qk.f] = 1, this.pool.markDirty(kk)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class xk {
      constructor(kk, mk, Gk) {
        this.api = kk, this.model = mk, this.initialCapacity = Gk, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(kk) {
        let mk = this.kinds.get(kk);
        if (void 0 === mk) {
          const Gk = this.api.createInstancePool({
            ...this.model,
            item: kk
          }, this.initialCapacity);
          null === Gk || void 0 === Gk || Gk.setOrigin(this.origin[0], this.origin[1], this.origin[2]), mk = Gk && new ck(Gk, this.origin), this.kinds.set(kk, mk)
        }
        return mk
      }
      follow(kk) {
        const {
          origin: mk
        } = this;
        if (Math.abs(kk[0] - mk[0]) <= 512 && Math.abs(kk[1] - mk[1]) <= 512 && Math.abs(kk[2] - mk[2]) <= 512) return !1;
        mk[0] = Math.floor(kk[0]), mk[1] = Math.floor(kk[1]), mk[2] = Math.floor(kk[2]);
        for (const Gk of this.kinds.values()) null === Gk || void 0 === Gk || Gk.pool.setOrigin(mk[0], mk[1], mk[2]);
        return !0
      }
      commit() {
        for (const kk of this.kinds.values()) null === kk || void 0 === kk || kk.commit()
      }
      dispose() {
        for (const kk of this.kinds.values()) null === kk || void 0 === kk || kk.dispose();
        this.kinds.clear()
      }
    }
  },
  65561: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      default: () => Mk
    });
    const Qk = "Pipe",
      hk = "Extractor Pipe",
      ck = (new Set([Qk, hk]), new Set([Qk, hk, "Splitter Pipe", "Filter Pipe", "Merger Pipe", "Wire"]));
    var xk = Gk(65532);
    class Hk {
      constructor(kk) {
        this.api = kk, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new xk.c(kk, {
          scale: .3,
          yaw: 0
        }, 16)
      }
      onSpawn(kk) {
        if (kk.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${kk.id} with < 2 waypoints`);
        const mk = this.kinds.kindOf(kk.itemName);
        if (!mk) return void(this.unshown.has(kk.itemName) || (this.unshown.add(kk.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${kk.itemName}"`)));
        this.remove(kk.id);
        const Gk = function(kk) {
          return (kk.waypoints.length - 1) / 2 * 1e3
        }(kk);
        if (Date.now() - kk.startTimeMs > Gk + 2e3) return;
        const Qk = mk.take();
        this.items.set(kk.id, {
          kind: mk,
          slot: Qk,
          waypoints: kk.waypoints,
          startTimeMs: kk.startTimeMs,
          durationMs: Gk
        })
      }
      onEnd(kk) {
        this.remove(kk.id)
      }
      pC() {
        if (0 === this.items.size) return void this.kinds.commit();
        const kk = Date.now();
        this.kinds.follow(this.api.getCameraPosition());
        for (const [mk, Gk] of this.items) kk - Gk.startTimeMs > Gk.durationMs + 2e3 ? this.remove(mk) : this.write(Gk, kk);
        this.kinds.commit()
      }
      dispose() {
        this.kinds.dispose(), this.items.clear()
      }
      remove(kk) {
        const mk = this.items.get(kk);
        mk && (mk.kind.release(mk.slot), this.items.delete(kk))
      }
      write(kk, mk) {
        const Gk = kk.waypoints.length - 1;
        let Qk = (mk - kk.startTimeMs) / kk.durationMs;
        Qk < 0 ? Qk = 0 : Qk > 1 && (Qk = 1);
        const hk = Qk * Gk;
        let ck = Math.floor(hk);
        ck >= Gk && (ck = Gk - 1);
        const xk = hk - ck,
          [Hk, Jk, dk] = kk.waypoints[ck],
          [Zk, jk, Mk] = kk.waypoints[ck + 1];
        kk.kind.write(kk.slot, Hk + (Zk - Hk) * xk + .5, Jk + (jk - Jk) * xk + .5, dk + (Mk - dk) * xk + .5)
      }
    }
    const Jk = ["Auto Crafter", "Lunite Auto Crafter", "Auto Harvester", "Lunite Auto Harvester", "Filter Pipe", "Merger Pipe", "Auto Miner", "_Auto Miner Body", "_Auto Miner Drill Front", "_Auto Miner Drill Back", "_Auto Miner Foot Front", "Lunite Auto Miner", "_Lunite Auto Miner Body", "_Lunite Auto Miner Drill Front", "_Lunite Auto Miner Drill Back", "_Lunite Auto Miner Foot Front"],
      dk = new Set(Jk);
    class Zk {
      constructor() {
        this.pipeVisualizer = null, this.api = void 0
      }
      onCreate(kk) {
        this.api = kk, this.pipeVisualizer = new Hk(kk)
      }
      onClose() {
        var kk;
        null === (kk = this.pipeVisualizer) || void 0 === kk || kk.dispose(), this.pipeVisualizer = null
      }
      onReceivedMessageFromServer(kk, mk) {
        const {
          pipeVisualizer: Gk
        } = this;
        if (Gk)
          if ("pipeItemSpawnBatch" === kk)
            for (const Qk of mk.items) Gk.onSpawn(Qk);
          else if ("pipeItemEndBatch" === kk)
          for (const Qk of mk.items) Gk.onEnd(Qk)
      }
      pC() {
        var kk;
        null === (kk = this.pipeVisualizer) || void 0 === kk || kk.pC()
      }
      onPlayerAttemptAltAction(kk, mk, Gk, Qk, hk, xk) {
        var Hk;
        if (!dk.has(this.api.getMetaInfo(hk).rootName)) return;
        const Jk = null === (Hk = this.api.zK(kk)) || void 0 === Hk ? void 0 : Hk.name;
        return void 0 !== Jk && ck.has(Jk) ? "preventAction" : void 0
      }
    }
    var jk = Gk(65569);
    const Mk = function(kk, mk, Gk) {
      if ("smp2" === Gk) return (0, jk.makeSmp2ClientGame)();
      if ("survivalFactory" !== Gk && "survivalFactoryPersistent" !== Gk) {
        return {}
      }
      const Qk = new Zk;
      return {
        onCreate: kk => {
          Qk.onCreate(kk)
        },
        onClose: () => {
          Qk.onClose()
        },
        onReceivedMessageFromServer: (kk, mk) => {
          Qk.onReceivedMessageFromServer(kk, mk)
        },
        kM: () => {
          Qk.pC()
        },
        altVetoBlocks: Jk,
        onPlayerAttemptAltAction: (kk, mk, Gk, hk, ck, xk) => Qk.onPlayerAttemptAltAction(kk, mk, Gk, hk, ck, xk)
      }
    }
  },
  65578: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => ck,
      f: () => xk,
      g: () => Hk
    });
    var Qk = Gk(65585),
      hk = Gk(27);
    const ck = "smp2OnboardingView",
      xk = 5e3;
    class Hk {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(kk) {
        let [mk, Gk, hk] = kk;
        const ck = Qk.f[mk];
        if (void 0 === ck) return;
        const {
          title: xk,
          steps: Hk
        } = Qk.c[ck];
        this.Ij({
          ...this.view,
          path: Gk < Hk.length ? {
            title: xk,
            steps: Hk,
            step: Gk,
            progress: hk
          } : null
        })
      }
      receiveReward(kk) {
        let [mk, Gk] = kk;
        const hk = Qk.j[mk];
        if (void 0 !== hk && !this.seenRewardIds.has(Gk)) {
          var ck;
          if (this.seenRewardIds.add(Gk), this.queued.push({
              ...hk,
              id: Gk
            }), null === this.view.reward) this.Ij({
            ...this.view,
            reward: null !== (ck = this.queued.shift()) && void 0 !== ck ? ck : null
          });
          this.runTimers()
        }
      }
      setShowing(kk) {
        this.showing = kk, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var kk;
          this.rewardTimer = null, this.Ij({
            ...this.view,
            reward: null !== (kk = this.queued.shift()) && void 0 !== kk ? kk : null
          }), this.runTimers()
        }), xk)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      Ij(kk) {
        this.view = kk, hk.l.Ij(ck, kk)
      }
    }
  },
  65569: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      makeSmp2ClientGame: () => jk
    });
    var Qk = Gk(68);
    const hk = "smp2FirstSpawn",
      ck = "smp2Path",
      xk = "smp2Reward";
    var Hk = Gk(2194),
      Jk = Gk(4529),
      dk = Gk(4287),
      Zk = Gk(65578);

    function jk() {
      let kk = !1,
        mk = !1,
        jk = "loading",
        Mk = !1;
      const nk = () => {
          !kk || mk || Mk || "loading" === jk || (mk = !0, (0, Hk.h)({
            id: "smp2.first_spawn",
            value: jk
          }))
        },
        ek = new Zk.g;
      let Xk = null;
      return {
        onCreate: () => {
          Gk.e(225).then((() => Gk(68002))).then((kk => {
            let {
              Smp2OnboardingUi: mk
            } = kk;
            Mk || (Xk = (0, dk.S)((0, Qk.createElement)(mk, {
              store: ek
            })), jk = "cards")
          })).catch((kk => {
            Mk || (jk = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, Jk.e)(kk) ? " (chunk load failed)" : ""), kk))
          })).finally(nk)
        },
        onClose: () => {
          var kk;
          "loading" === jk && (jk = "no_cards"), nk(), Mk = !0, null === (kk = Xk) || void 0 === kk || kk(), ek.dispose()
        },
        onReceivedMessageFromServer: (mk, Gk) => {
          mk === hk ? (kk = !0, nk()) : mk === ck ? ek.receivePath(Gk) : mk === xk && ek.receiveReward(Gk)
        }
      }
    }
  },
  65585: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => ck,
      f: () => Qk,
      j: () => Hk,
      l: () => xk
    });
    const Qk = ["starter_path", "portal_first"],
      hk = "Iron Pickaxe",
      ck = {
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

    function xk(kk) {
      return "logs" === kk.goal ? kk.amount : 1
    }
    const Hk = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${hk} is waiting for you`,
      icon: hk
    }, {
      title: "Welcome back!",
      text: `Here's your ${hk}`,
      icon: hk
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    Qk.flatMap((kk => [...ck[kk].steps.map((mk => `${kk}:${mk.key}`)), `${kk}:done`]))
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);