export const id = 14;
export const ids = [14, 15];
export const modules = {
  65487: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => mi
    });
    var ei = Ui(45319);
    const Ri = [0, 0, 0];
    class Wi {
      constructor(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ri;
        this.pool = ii, this.origin = ui, this.count = 0, this.free = []
      }
      take() {
        var ii;
        const ui = null !== (ii = this.free.pop()) && void 0 !== ii ? ii : this.count++;
        return ui >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, ui + 1)), this.hide(ui), ui
      }
      release(ii) {
        this.hide(ii), this.free.push(ii)
      }
      write(ii, ui, Ui, Ri) {
        const {
          records: Wi
        } = this.pool, {
          origin: mi
        } = this, li = ii * ei.c;
        Wi[li] = ui - mi[0], Wi[li + 1] = Ui - mi[1], Wi[li + 2] = Ri - mi[2], Wi[li + ei.d] = 0, this.pool.markDirty(ii)
      }
      hide(ii) {
        this.pool.records[ii * ei.c + ei.d] = 1, this.pool.markDirty(ii)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class mi {
      constructor(ii, ui, Ui) {
        this.api = ii, this.model = ui, this.initialCapacity = Ui, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(ii) {
        let ui = this.kinds.get(ii);
        if (void 0 === ui) {
          const Ui = this.api.createInstancePool({
            ...this.model,
            item: ii
          }, this.initialCapacity);
          null === Ui || void 0 === Ui || Ui.setOrigin(this.origin[0], this.origin[1], this.origin[2]), ui = Ui && new Wi(Ui, this.origin), this.kinds.set(ii, ui)
        }
        return ui
      }
      follow(ii) {
        const {
          origin: ui
        } = this;
        if (Math.abs(ii[0] - ui[0]) <= 512 && Math.abs(ii[1] - ui[1]) <= 512 && Math.abs(ii[2] - ui[2]) <= 512) return !1;
        ui[0] = Math.floor(ii[0]), ui[1] = Math.floor(ii[1]), ui[2] = Math.floor(ii[2]);
        for (const Ui of this.kinds.values()) null === Ui || void 0 === Ui || Ui.pool.setOrigin(ui[0], ui[1], ui[2]);
        return !0
      }
      commit() {
        for (const ii of this.kinds.values()) null === ii || void 0 === ii || ii.commit()
      }
      dispose() {
        for (const ii of this.kinds.values()) null === ii || void 0 === ii || ii.dispose();
        this.kinds.clear()
      }
    }
  },
  65519: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      default: () => Pi
    });
    const ei = "Pipe",
      Ri = "Extractor Pipe",
      Wi = (new Set([ei, Ri]), new Set([ei, Ri, "Splitter Pipe", "Filter Pipe", "Merger Pipe", "Wire"]));
    var mi = Ui(65487);
    class li {
      constructor(ii) {
        this.api = ii, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new mi.e(ii, {
          scale: .3,
          yaw: 0
        }, 16)
      }
      onSpawn(ii) {
        if (ii.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${ii.id} with < 2 waypoints`);
        const ui = this.kinds.kindOf(ii.itemName);
        if (!ui) return void(this.unshown.has(ii.itemName) || (this.unshown.add(ii.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${ii.itemName}"`)));
        this.remove(ii.id);
        const Ui = function(ii) {
          return (ii.waypoints.length - 1) / 2 * 1e3
        }(ii);
        if (Date.now() - ii.startTimeMs > Ui + 2e3) return;
        const ei = ui.take();
        this.items.set(ii.id, {
          kind: ui,
          slot: ei,
          waypoints: ii.waypoints,
          startTimeMs: ii.startTimeMs,
          durationMs: Ui
        })
      }
      onEnd(ii) {
        this.remove(ii.id)
      }
      EY() {
        if (0 === this.items.size) return void this.kinds.commit();
        const ii = Date.now();
        this.kinds.follow(this.api.getCameraPosition());
        for (const [ui, Ui] of this.items) ii - Ui.startTimeMs > Ui.durationMs + 2e3 ? this.remove(ui) : this.write(Ui, ii);
        this.kinds.commit()
      }
      dispose() {
        this.kinds.dispose(), this.items.clear()
      }
      remove(ii) {
        const ui = this.items.get(ii);
        ui && (ui.kind.release(ui.slot), this.items.delete(ii))
      }
      write(ii, ui) {
        const Ui = ii.waypoints.length - 1;
        let ei = (ui - ii.startTimeMs) / ii.durationMs;
        ei < 0 ? ei = 0 : ei > 1 && (ei = 1);
        const Ri = ei * Ui;
        let Wi = Math.floor(Ri);
        Wi >= Ui && (Wi = Ui - 1);
        const mi = Ri - Wi,
          [li, Gi, Ii] = ii.waypoints[Wi],
          [vi, Si, Pi] = ii.waypoints[Wi + 1];
        ii.kind.write(ii.slot, li + (vi - li) * mi + .5, Gi + (Si - Gi) * mi + .5, Ii + (Pi - Ii) * mi + .5)
      }
    }
    const Gi = ["Auto Crafter", "Lunite Auto Crafter", "Auto Harvester", "Lunite Auto Harvester", "Filter Pipe", "Merger Pipe", "Auto Miner", "_Auto Miner Body", "_Auto Miner Drill Front", "_Auto Miner Drill Back", "_Auto Miner Foot Front", "Lunite Auto Miner", "_Lunite Auto Miner Body", "_Lunite Auto Miner Drill Front", "_Lunite Auto Miner Drill Back", "_Lunite Auto Miner Foot Front"],
      Ii = new Set(Gi);
    class vi {
      constructor() {
        this.pipeVisualizer = null, this.api = void 0
      }
      onCreate(ii) {
        this.api = ii, this.pipeVisualizer = new li(ii)
      }
      onClose() {
        var ii;
        null === (ii = this.pipeVisualizer) || void 0 === ii || ii.dispose(), this.pipeVisualizer = null
      }
      onReceivedMessageFromServer(ii, ui) {
        const {
          pipeVisualizer: Ui
        } = this;
        if (Ui)
          if ("pipeItemSpawnBatch" === ii)
            for (const ei of ui.items) Ui.onSpawn(ei);
          else if ("pipeItemEndBatch" === ii)
          for (const ei of ui.items) Ui.onEnd(ei)
      }
      EY() {
        var ii;
        null === (ii = this.pipeVisualizer) || void 0 === ii || ii.EY()
      }
      onPlayerAttemptAltAction(ii, ui, Ui, ei, Ri, mi) {
        var li;
        if (!Ii.has(this.api.getMetaInfo(Ri).rootName)) return;
        const Gi = null === (li = this.api.jK(ii)) || void 0 === li ? void 0 : li.name;
        return void 0 !== Gi && Wi.has(Gi) ? "preventAction" : void 0
      }
    }
    var Si = Ui(65522);
    const Pi = function(ii, ui, Ui) {
      if ("smp2" === Ui) return (0, Si.makeSmp2ClientGame)();
      if ("survivalFactory" !== Ui && "survivalFactoryPersistent" !== Ui) {
        return {}
      }
      const ei = new vi;
      return {
        onCreate: ii => {
          ei.onCreate(ii)
        },
        onClose: () => {
          ei.onClose()
        },
        onReceivedMessageFromServer: (ii, ui) => {
          ei.onReceivedMessageFromServer(ii, ui)
        },
        xS: () => {
          ei.EY()
        },
        altVetoBlocks: Gi,
        onPlayerAttemptAltAction: (ii, ui, Ui, Ri, Wi, mi) => ei.onPlayerAttemptAltAction(ii, ui, Ui, Ri, Wi, mi)
      }
    }
  },
  65531: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Wi,
      e: () => mi,
      i: () => li
    });
    var ei = Ui(65537),
      Ri = Ui(31);
    const Wi = "smp2OnboardingView",
      mi = 5e3;
    class li {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(ii) {
        let [ui, Ui, Ri] = ii;
        const Wi = ei.d[ui];
        if (void 0 === Wi) return;
        const {
          title: mi,
          steps: li
        } = ei.b[Wi];
        this.dS({
          ...this.view,
          path: Ui < li.length ? {
            title: mi,
            steps: li,
            step: Ui,
            progress: Ri
          } : null
        })
      }
      receiveReward(ii) {
        let [ui, Ui] = ii;
        const Ri = ei.g[ui];
        if (void 0 !== Ri && !this.seenRewardIds.has(Ui)) {
          var Wi;
          if (this.seenRewardIds.add(Ui), this.queued.push({
              ...Ri,
              id: Ui
            }), null === this.view.reward) this.dS({
            ...this.view,
            reward: null !== (Wi = this.queued.shift()) && void 0 !== Wi ? Wi : null
          });
          this.runTimers()
        }
      }
      setShowing(ii) {
        this.showing = ii, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var ii;
          this.rewardTimer = null, this.dS({
            ...this.view,
            reward: null !== (ii = this.queued.shift()) && void 0 !== ii ? ii : null
          }), this.runTimers()
        }), mi)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      dS(ii) {
        this.view = ii, Ri.h.dS(Wi, ii)
      }
    }
  },
  65522: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      makeSmp2ClientGame: () => Si
    });
    var ei = Ui(80);
    const Ri = "smp2FirstSpawn",
      Wi = "smp2Path",
      mi = "smp2Reward";
    var li = Ui(2277),
      Gi = Ui(4815),
      Ii = Ui(4573),
      vi = Ui(65531);

    function Si() {
      let ii = !1,
        ui = !1,
        Si = "loading",
        Pi = !1;
      const Di = () => {
          !ii || ui || Pi || "loading" === Si || (ui = !0, (0, li.g)({
            id: "smp2.first_spawn",
            value: Si
          }))
        },
        Zi = new vi.i;
      let Xi = null;
      return {
        onCreate: () => {
          Ui.e(228).then((() => Ui(68054))).then((ii => {
            let {
              Smp2OnboardingUi: ui
            } = ii;
            Pi || (Xi = (0, Ii.J)((0, ei.createElement)(ui, {
              store: Zi
            })), Si = "cards")
          })).catch((ii => {
            Pi || (Si = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, Gi.g)(ii) ? " (chunk load failed)" : ""), ii))
          })).finally(Di)
        },
        onClose: () => {
          var ii;
          "loading" === Si && (Si = "no_cards"), Di(), Pi = !0, null === (ii = Xi) || void 0 === ii || ii(), Zi.dispose()
        },
        onReceivedMessageFromServer: (ui, Ui) => {
          ui === Ri ? (ii = !0, Di()) : ui === Wi ? Zi.receivePath(Ui) : ui === mi && Zi.receiveReward(Ui)
        }
      }
    }
  },
  65537: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Wi,
      d: () => ei,
      g: () => li,
      j: () => mi
    });
    const ei = ["starter_path", "portal_first"],
      Ri = "Iron Pickaxe",
      Wi = {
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

    function mi(ii) {
      return "logs" === ii.goal ? ii.amount : 1
    }
    const li = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${Ri} is waiting for you`,
      icon: Ri
    }, {
      title: "Welcome back!",
      text: `Here's your ${Ri}`,
      icon: Ri
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    ei.flatMap((ii => [...Wi[ii].steps.map((ui => `${ii}:${ui.key}`)), `${ii}:done`]))
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);