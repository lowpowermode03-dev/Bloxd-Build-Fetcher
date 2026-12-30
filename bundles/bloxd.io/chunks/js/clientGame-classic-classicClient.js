export const id = 14;
export const ids = [14, 15];
export const modules = {
  66252: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Dm
    });
    var dm = Um(46124);
    const xm = [0, 0, 0];
    class Am {
      constructor(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xm;
        this.pool = mm, this.origin = Hm, this.count = 0, this.free = []
      }
      take() {
        var mm;
        const Hm = null !== (mm = this.free.pop()) && void 0 !== mm ? mm : this.count++;
        return Hm >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, Hm + 1)), this.hide(Hm), Hm
      }
      release(mm) {
        this.hide(mm), this.free.push(mm)
      }
      write(mm, Hm, Um, xm) {
        const {
          records: Am
        } = this.pool, {
          origin: Dm
        } = this, Bm = mm * dm.c;
        Am[Bm] = Hm - Dm[0], Am[Bm + 1] = Um - Dm[1], Am[Bm + 2] = xm - Dm[2], Am[Bm + dm.g] = 0, this.pool.markDirty(mm)
      }
      hide(mm) {
        this.pool.records[mm * dm.c + dm.g] = 1, this.pool.markDirty(mm)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class Dm {
      constructor(mm, Hm, Um) {
        this.api = mm, this.model = Hm, this.initialCapacity = Um, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(mm) {
        let Hm = this.kinds.get(mm);
        if (void 0 === Hm) {
          const Um = this.api.createInstancePool({
            ...this.model,
            item: mm
          }, this.initialCapacity);
          null === Um || void 0 === Um || Um.setOrigin(this.origin[0], this.origin[1], this.origin[2]), Hm = Um && new Am(Um, this.origin), this.kinds.set(mm, Hm)
        }
        return Hm
      }
      follow(mm) {
        const {
          origin: Hm
        } = this;
        if (Math.abs(mm[0] - Hm[0]) <= 512 && Math.abs(mm[1] - Hm[1]) <= 512 && Math.abs(mm[2] - Hm[2]) <= 512) return !1;
        Hm[0] = Math.floor(mm[0]), Hm[1] = Math.floor(mm[1]), Hm[2] = Math.floor(mm[2]);
        for (const Um of this.kinds.values()) null === Um || void 0 === Um || Um.pool.setOrigin(Hm[0], Hm[1], Hm[2]);
        return !0
      }
      commit() {
        for (const mm of this.kinds.values()) null === mm || void 0 === mm || mm.commit()
      }
      dispose() {
        for (const mm of this.kinds.values()) null === mm || void 0 === mm || mm.dispose();
        this.kinds.clear()
      }
    }
  },
  66272: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      default: () => am
    });
    const dm = "Pipe",
      xm = "Extractor Pipe",
      Am = (new Set([dm, xm]), new Set([dm, xm, "Splitter Pipe", "Filter Pipe", "Merger Pipe", "Wire"]));
    var Dm = Um(66252);

    function Bm(mm) {
      return (mm.waypoints.length - 1) / 2 * 1e3
    }
    class Pm {
      constructor(mm) {
        this.api = mm, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new Dm.e(mm, {
          scale: .3,
          yaw: 0
        }, 16)
      }
      onSpawn(mm) {
        if (mm.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${mm.id} with < 2 waypoints`);
        const Hm = this.kinds.kindOf(mm.itemName);
        if (!Hm) return void(this.unshown.has(mm.itemName) || (this.unshown.add(mm.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${mm.itemName}"`)));
        this.remove(mm.id);
        const Um = Hm.take();
        this.items.set(mm.id, {
          kind: Hm,
          slot: Um,
          waypoints: mm.waypoints,
          arrivedAtMs: performance.now(),
          durationMs: Bm(mm)
        })
      }
      onEnd(mm) {
        this.remove(mm.id)
      }
      qN() {
        if (0 === this.items.size) return void this.kinds.commit();
        const mm = performance.now();
        this.kinds.follow(this.api.getCameraPosition());
        for (const [Hm, Um] of this.items) mm - Um.arrivedAtMs > Um.durationMs + 2e3 ? this.remove(Hm) : this.write(Um, mm);
        this.kinds.commit()
      }
      dispose() {
        this.kinds.dispose(), this.items.clear()
      }
      remove(mm) {
        const Hm = this.items.get(mm);
        Hm && (Hm.kind.release(Hm.slot), this.items.delete(mm))
      }
      write(mm, Hm) {
        const Um = mm.waypoints.length - 1,
          dm = Math.min(1, (Hm - mm.arrivedAtMs) / mm.durationMs) * Um;
        let xm = Math.floor(dm);
        xm >= Um && (xm = Um - 1);
        const Am = dm - xm,
          [Dm, Bm, Pm] = mm.waypoints[xm],
          [Lm, Fm, hm] = mm.waypoints[xm + 1];
        mm.kind.write(mm.slot, Dm + (Lm - Dm) * Am + .5, Bm + (Fm - Bm) * Am + .5, Pm + (hm - Pm) * Am + .5)
      }
    }
    const Lm = ["Auto Crafter", "Lunite Auto Crafter", "Auto Harvester", "Lunite Auto Harvester", "Filter Pipe", "Merger Pipe", "Auto Miner", "_Auto Miner Body", "_Auto Miner Drill Front", "_Auto Miner Drill Back", "_Auto Miner Foot Front", "Lunite Auto Miner", "_Lunite Auto Miner Body", "_Lunite Auto Miner Drill Front", "_Lunite Auto Miner Drill Back", "_Lunite Auto Miner Foot Front"],
      Fm = new Set(Lm);
    class hm {
      constructor() {
        this.pipeVisualizer = null, this.api = void 0
      }
      onCreate(mm) {
        this.api = mm, this.pipeVisualizer = new Pm(mm)
      }
      onClose() {
        var mm;
        null === (mm = this.pipeVisualizer) || void 0 === mm || mm.dispose(), this.pipeVisualizer = null
      }
      onReceivedMessageFromServer(mm, Hm) {
        const {
          pipeVisualizer: Um
        } = this;
        if (Um)
          if ("pipeItemSpawnBatch" === mm)
            for (const dm of Hm.items) Um.onSpawn(dm);
          else if ("pipeItemEndBatch" === mm)
          for (const dm of Hm.items) Um.onEnd(dm)
      }
      qN() {
        var mm;
        null === (mm = this.pipeVisualizer) || void 0 === mm || mm.qN()
      }
      onPlayerAttemptAltAction(mm, Hm, Um, dm, xm, Dm) {
        var Bm;
        if (!Fm.has(this.api.getMetaInfo(xm).rootName)) return;
        const Pm = null === (Bm = this.api.uE(mm)) || void 0 === Bm ? void 0 : Bm.name;
        return void 0 !== Pm && Am.has(Pm) ? "preventAction" : void 0
      }
    }
    var bm = Um(66280);
    const am = function(mm, Hm, Um) {
      if ("smp2" === Um) return (0, bm.makeSmp2ClientGame)();
      if ("survivalFactory" !== Um && "survivalFactoryPersistent" !== Um) {
        return {}
      }
      const dm = new hm;
      return {
        onCreate: mm => {
          dm.onCreate(mm)
        },
        onClose: () => {
          dm.onClose()
        },
        onReceivedMessageFromServer: (mm, Hm) => {
          dm.onReceivedMessageFromServer(mm, Hm)
        },
        Rb: () => {
          dm.qN()
        },
        altVetoBlocks: Lm,
        onPlayerAttemptAltAction: (mm, Hm, Um, xm, Am, Dm) => dm.onPlayerAttemptAltAction(mm, Hm, Um, xm, Am, Dm)
      }
    }
  },
  66284: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Am,
      h: () => Dm,
      i: () => Bm
    });
    var dm = Um(66291),
      xm = Um(17);
    const Am = "smp2OnboardingView",
      Dm = 5e3;
    class Bm {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(mm) {
        let [Hm, Um, xm] = mm;
        const Am = dm.f[Hm];
        if (void 0 === Am) return;
        const {
          title: Dm,
          steps: Bm
        } = dm.c[Am];
        this.Oh({
          ...this.view,
          path: Um < Bm.length ? {
            title: Dm,
            steps: Bm,
            step: Um,
            progress: xm
          } : null
        })
      }
      receiveReward(mm) {
        let [Hm, Um] = mm;
        const xm = dm.i[Hm];
        if (void 0 !== xm && !this.seenRewardIds.has(Um)) {
          var Am;
          if (this.seenRewardIds.add(Um), this.queued.push({
              ...xm,
              id: Um
            }), null === this.view.reward) this.Oh({
            ...this.view,
            reward: null !== (Am = this.queued.shift()) && void 0 !== Am ? Am : null
          });
          this.runTimers()
        }
      }
      setShowing(mm) {
        this.showing = mm, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var mm;
          this.rewardTimer = null, this.Oh({
            ...this.view,
            reward: null !== (mm = this.queued.shift()) && void 0 !== mm ? mm : null
          }), this.runTimers()
        }), Dm)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      Oh(mm) {
        this.view = mm, xm.l.Oh(Am, mm)
      }
    }
  },
  66280: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      makeSmp2ClientGame: () => hm
    });
    var dm = Um(50);
    const xm = "smp2FirstSpawn",
      Am = "smp2Path",
      Dm = "smp2Reward";
    var Bm = Um(2291),
      Pm = Um(1801),
      Lm = Um(5e3),
      Fm = Um(66284);

    function hm() {
      let mm = !1,
        Hm = !1,
        hm = "loading",
        bm = !1;
      const am = () => {
          !mm || Hm || bm || "loading" === hm || (Hm = !0, (0, Bm.e)({
            id: "smp2.first_spawn",
            value: hm
          }))
        },
        km = new Fm.i;
      let Rm = null;
      return {
        onCreate: () => {
          Um.e(231).then((() => Um(68746))).then((mm => {
            let {
              Smp2OnboardingUi: Hm
            } = mm;
            bm || (Rm = (0, Lm.R)((0, dm.createElement)(Hm, {
              store: km
            })), hm = "cards")
          })).catch((mm => {
            bm || (hm = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, Pm.g)(mm) ? " (chunk load failed)" : ""), mm))
          })).finally(am)
        },
        onClose: () => {
          var mm;
          "loading" === hm && (hm = "no_cards"), am(), bm = !0, null === (mm = Rm) || void 0 === mm || mm(), km.dispose()
        },
        onReceivedMessageFromServer: (Hm, Um) => {
          Hm === xm ? (mm = !0, am()) : Hm === Am ? km.receivePath(Um) : Hm === Dm && km.receiveReward(Um)
        }
      }
    }
  },
  66291: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Am,
      f: () => dm,
      i: () => Bm,
      j: () => Dm
    });
    const dm = ["starter_path", "portal_first"],
      xm = "Iron Pickaxe",
      Am = {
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

    function Dm(mm) {
      return "logs" === mm.goal ? mm.amount : 1
    }
    const Bm = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${xm} is waiting for you`,
      icon: xm
    }, {
      title: "Welcome back!",
      text: `Here's your ${xm}`,
      icon: xm
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    dm.flatMap((mm => [...Am[mm].steps.map((Hm => `${mm}:${Hm.key}`)), `${mm}:done`]))
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);