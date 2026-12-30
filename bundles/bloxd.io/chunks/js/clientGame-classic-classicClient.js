export const id = 14;
export const ids = [14, 15];
export const modules = {
  65974: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => nm
    });
    var am = Qm(45687);
    const Xm = [0, 0, 0];
    class Om {
      constructor(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xm;
        this.pool = mm, this.origin = xm, this.count = 0, this.free = []
      }
      take() {
        var mm;
        const xm = null !== (mm = this.free.pop()) && void 0 !== mm ? mm : this.count++;
        return xm >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, xm + 1)), this.hide(xm), xm
      }
      release(mm) {
        this.hide(mm), this.free.push(mm)
      }
      write(mm, xm, Qm, Xm) {
        const {
          records: Om
        } = this.pool, {
          origin: nm
        } = this, gm = mm * am.e;
        Om[gm] = xm - nm[0], Om[gm + 1] = Qm - nm[1], Om[gm + 2] = Xm - nm[2], Om[gm + am.i] = 0, this.pool.markDirty(mm)
      }
      hide(mm) {
        this.pool.records[mm * am.e + am.i] = 1, this.pool.markDirty(mm)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class nm {
      constructor(mm, xm, Qm) {
        this.api = mm, this.model = xm, this.initialCapacity = Qm, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(mm) {
        let xm = this.kinds.get(mm);
        if (void 0 === xm) {
          const Qm = this.api.createInstancePool({
            ...this.model,
            item: mm
          }, this.initialCapacity);
          null === Qm || void 0 === Qm || Qm.setOrigin(this.origin[0], this.origin[1], this.origin[2]), xm = Qm && new Om(Qm, this.origin), this.kinds.set(mm, xm)
        }
        return xm
      }
      follow(mm) {
        const {
          origin: xm
        } = this;
        if (Math.abs(mm[0] - xm[0]) <= 512 && Math.abs(mm[1] - xm[1]) <= 512 && Math.abs(mm[2] - xm[2]) <= 512) return !1;
        xm[0] = Math.floor(mm[0]), xm[1] = Math.floor(mm[1]), xm[2] = Math.floor(mm[2]);
        for (const Qm of this.kinds.values()) null === Qm || void 0 === Qm || Qm.pool.setOrigin(xm[0], xm[1], xm[2]);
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
  66001: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      default: () => Fm
    });
    const am = "Pipe",
      Xm = "Extractor Pipe",
      Om = (new Set([am, Xm]), new Set([am, Xm, "Splitter Pipe", "Filter Pipe", "Merger Pipe", "Wire"]));
    var nm = Qm(65974);

    function gm(mm) {
      return (mm.waypoints.length - 1) / 2 * 1e3
    }
    class Ym {
      constructor(mm) {
        this.api = mm, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new nm.d(mm, {
          scale: .3,
          yaw: 0
        }, 16)
      }
      onSpawn(mm) {
        if (mm.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${mm.id} with < 2 waypoints`);
        const xm = this.kinds.kindOf(mm.itemName);
        if (!xm) return void(this.unshown.has(mm.itemName) || (this.unshown.add(mm.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${mm.itemName}"`)));
        this.remove(mm.id);
        const Qm = xm.take();
        this.items.set(mm.id, {
          kind: xm,
          slot: Qm,
          waypoints: mm.waypoints,
          arrivedAtMs: performance.now(),
          durationMs: gm(mm)
        })
      }
      onEnd(mm) {
        this.remove(mm.id)
      }
      qP() {
        if (0 === this.items.size) return void this.kinds.commit();
        const mm = performance.now();
        this.kinds.follow(this.api.getCameraPosition());
        for (const [xm, Qm] of this.items) mm - Qm.arrivedAtMs > Qm.durationMs + 2e3 ? this.remove(xm) : this.write(Qm, mm);
        this.kinds.commit()
      }
      dispose() {
        this.kinds.dispose(), this.items.clear()
      }
      remove(mm) {
        const xm = this.items.get(mm);
        xm && (xm.kind.release(xm.slot), this.items.delete(mm))
      }
      write(mm, xm) {
        const Qm = mm.waypoints.length - 1,
          am = Math.min(1, (xm - mm.arrivedAtMs) / mm.durationMs) * Qm;
        let Xm = Math.floor(am);
        Xm >= Qm && (Xm = Qm - 1);
        const Om = am - Xm,
          [nm, gm, Ym] = mm.waypoints[Xm],
          [cm, Km, ym] = mm.waypoints[Xm + 1];
        mm.kind.write(mm.slot, nm + (cm - nm) * Om + .5, gm + (Km - gm) * Om + .5, Ym + (ym - Ym) * Om + .5)
      }
    }
    const cm = ["Auto Crafter", "Lunite Auto Crafter", "Auto Harvester", "Lunite Auto Harvester", "Filter Pipe", "Merger Pipe", "Auto Miner", "_Auto Miner Body", "_Auto Miner Drill Front", "_Auto Miner Drill Back", "_Auto Miner Foot Front", "Lunite Auto Miner", "_Lunite Auto Miner Body", "_Lunite Auto Miner Drill Front", "_Lunite Auto Miner Drill Back", "_Lunite Auto Miner Foot Front"],
      Km = new Set(cm);
    class ym {
      constructor() {
        this.pipeVisualizer = null, this.api = void 0
      }
      onCreate(mm) {
        this.api = mm, this.pipeVisualizer = new Ym(mm)
      }
      onClose() {
        var mm;
        null === (mm = this.pipeVisualizer) || void 0 === mm || mm.dispose(), this.pipeVisualizer = null
      }
      onReceivedMessageFromServer(mm, xm) {
        const {
          pipeVisualizer: Qm
        } = this;
        if (Qm)
          if ("pipeItemSpawnBatch" === mm)
            for (const am of xm.items) Qm.onSpawn(am);
          else if ("pipeItemEndBatch" === mm)
          for (const am of xm.items) Qm.onEnd(am)
      }
      qP() {
        var mm;
        null === (mm = this.pipeVisualizer) || void 0 === mm || mm.qP()
      }
      onPlayerAttemptAltAction(mm, xm, Qm, am, Xm, nm) {
        var gm;
        if (!Km.has(this.api.getMetaInfo(Xm).rootName)) return;
        const Ym = null === (gm = this.api.yI(mm)) || void 0 === gm ? void 0 : gm.name;
        return void 0 !== Ym && Om.has(Ym) ? "preventAction" : void 0
      }
    }
    var em = Qm(66007);
    const Fm = function(mm, xm, Qm) {
      if ("smp2" === Qm) return (0, em.makeSmp2ClientGame)();
      if ("survivalFactory" !== Qm && "survivalFactoryPersistent" !== Qm) {
        return {}
      }
      const am = new ym;
      return {
        onCreate: mm => {
          am.onCreate(mm)
        },
        onClose: () => {
          am.onClose()
        },
        onReceivedMessageFromServer: (mm, xm) => {
          am.onReceivedMessageFromServer(mm, xm)
        },
        Py: () => {
          am.qP()
        },
        altVetoBlocks: cm,
        onPlayerAttemptAltAction: (mm, xm, Qm, Xm, Om, nm) => am.onPlayerAttemptAltAction(mm, xm, Qm, Xm, Om, nm)
      }
    }
  },
  66015: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Om,
      f: () => nm,
      g: () => gm
    });
    var am = Qm(66022),
      Xm = Qm(23);
    const Om = "smp2OnboardingView",
      nm = 5e3;
    class gm {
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
        let [xm, Qm, Xm] = mm;
        const Om = am.d[xm];
        if (void 0 === Om) return;
        const {
          title: nm,
          steps: gm
        } = am.b[Om];
        this.LK({
          ...this.view,
          path: Qm < gm.length ? {
            title: nm,
            steps: gm,
            step: Qm,
            progress: Xm
          } : null
        })
      }
      receiveReward(mm) {
        let [xm, Qm] = mm;
        const Xm = am.h[xm];
        if (void 0 !== Xm && !this.seenRewardIds.has(Qm)) {
          var Om;
          if (this.seenRewardIds.add(Qm), this.queued.push({
              ...Xm,
              id: Qm
            }), null === this.view.reward) this.LK({
            ...this.view,
            reward: null !== (Om = this.queued.shift()) && void 0 !== Om ? Om : null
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
          this.rewardTimer = null, this.LK({
            ...this.view,
            reward: null !== (mm = this.queued.shift()) && void 0 !== mm ? mm : null
          }), this.runTimers()
        }), nm)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      LK(mm) {
        this.view = mm, Xm.k.LK(Om, mm)
      }
    }
  },
  66007: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      makeSmp2ClientGame: () => ym
    });
    var am = Qm(54);
    const Xm = "smp2FirstSpawn",
      Om = "smp2Path",
      nm = "smp2Reward";
    var gm = Qm(2278),
      Ym = Qm(1794),
      cm = Qm(5094),
      Km = Qm(66015);

    function ym() {
      let mm = !1,
        xm = !1,
        ym = "loading",
        em = !1;
      const Fm = () => {
          !mm || xm || em || "loading" === ym || (xm = !0, (0, gm.d)({
            id: "smp2.first_spawn",
            value: ym
          }))
        },
        bm = new Km.g;
      let Vm = null;
      return {
        onCreate: () => {
          Qm.e(232).then((() => Qm(68525))).then((mm => {
            let {
              Smp2OnboardingUi: xm
            } = mm;
            em || (Vm = (0, cm.P)((0, am.createElement)(xm, {
              store: bm
            })), ym = "cards")
          })).catch((mm => {
            em || (ym = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, Ym.g)(mm) ? " (chunk load failed)" : ""), mm))
          })).finally(Fm)
        },
        onClose: () => {
          var mm;
          "loading" === ym && (ym = "no_cards"), Fm(), em = !0, null === (mm = Vm) || void 0 === mm || mm(), bm.dispose()
        },
        onReceivedMessageFromServer: (xm, Qm) => {
          xm === Xm ? (mm = !0, Fm()) : xm === Om ? bm.receivePath(Qm) : xm === nm && bm.receiveReward(Qm)
        }
      }
    }
  },
  66022: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Om,
      d: () => am,
      h: () => gm,
      l: () => nm
    });
    const am = ["starter_path", "portal_first"],
      Xm = "Iron Pickaxe",
      Om = {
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

    function nm(mm) {
      return "logs" === mm.goal ? mm.amount : 1
    }
    const gm = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${Xm} is waiting for you`,
      icon: Xm
    }, {
      title: "Welcome back!",
      text: `Here's your ${Xm}`,
      icon: Xm
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    am.flatMap((mm => [...Om[mm].steps.map((xm => `${mm}:${xm.key}`)), `${mm}:done`]))
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);