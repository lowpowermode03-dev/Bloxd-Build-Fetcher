export const id = 14;
export const ids = [14, 15];
export const modules = {
  65595: (II, LI, eI) => {
    eI.d(LI, {
      b: () => KI
    });
    var AI = eI(45210);
    const XI = [0, 0, 0];
    class aI {
      constructor(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XI;
        this.pool = II, this.origin = LI, this.count = 0, this.free = []
      }
      take() {
        var II;
        const LI = null !== (II = this.free.pop()) && void 0 !== II ? II : this.count++;
        return LI >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, LI + 1)), this.hide(LI), LI
      }
      release(II) {
        this.hide(II), this.free.push(II)
      }
      write(II, LI, eI, XI) {
        const {
          records: aI
        } = this.pool, {
          origin: KI
        } = this, SI = II * AI.e;
        aI[SI] = LI - KI[0], aI[SI + 1] = eI - KI[1], aI[SI + 2] = XI - KI[2], aI[SI + AI.g] = 0, this.pool.markDirty(II)
      }
      hide(II) {
        this.pool.records[II * AI.e + AI.g] = 1, this.pool.markDirty(II)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class KI {
      constructor(II, LI, eI) {
        this.api = II, this.model = LI, this.initialCapacity = eI, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(II) {
        let LI = this.kinds.get(II);
        if (void 0 === LI) {
          const eI = this.api.createInstancePool({
            ...this.model,
            item: II
          }, this.initialCapacity);
          null === eI || void 0 === eI || eI.setOrigin(this.origin[0], this.origin[1], this.origin[2]), LI = eI && new aI(eI, this.origin), this.kinds.set(II, LI)
        }
        return LI
      }
      follow(II) {
        const {
          origin: LI
        } = this;
        if (Math.abs(II[0] - LI[0]) <= 512 && Math.abs(II[1] - LI[1]) <= 512 && Math.abs(II[2] - LI[2]) <= 512) return !1;
        LI[0] = Math.floor(II[0]), LI[1] = Math.floor(II[1]), LI[2] = Math.floor(II[2]);
        for (const eI of this.kinds.values()) null === eI || void 0 === eI || eI.pool.setOrigin(LI[0], LI[1], LI[2]);
        return !0
      }
      commit() {
        for (const II of this.kinds.values()) null === II || void 0 === II || II.commit()
      }
      dispose() {
        for (const II of this.kinds.values()) null === II || void 0 === II || II.dispose();
        this.kinds.clear()
      }
    }
  },
  65623: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      default: () => TI
    });
    const AI = "Pipe",
      XI = "Extractor Pipe",
      aI = (new Set([AI, XI]), new Set([AI, XI, "Splitter Pipe", "Filter Pipe", "Merger Pipe", "Wire"]));
    var KI = eI(65595);
    class SI {
      constructor(II) {
        this.api = II, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new KI.b(II, {
          scale: .3,
          yaw: 0
        }, 16)
      }
      onSpawn(II) {
        if (II.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${II.id} with < 2 waypoints`);
        const LI = this.kinds.kindOf(II.itemName);
        if (!LI) return void(this.unshown.has(II.itemName) || (this.unshown.add(II.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${II.itemName}"`)));
        this.remove(II.id);
        const eI = function(II) {
          return (II.waypoints.length - 1) / 2 * 1e3
        }(II);
        if (Date.now() - II.startTimeMs > eI + 2e3) return;
        const AI = LI.take();
        this.items.set(II.id, {
          kind: LI,
          slot: AI,
          waypoints: II.waypoints,
          startTimeMs: II.startTimeMs,
          durationMs: eI
        })
      }
      onEnd(II) {
        this.remove(II.id)
      }
      eC() {
        if (0 === this.items.size) return void this.kinds.commit();
        const II = Date.now();
        this.kinds.follow(this.api.getCameraPosition());
        for (const [LI, eI] of this.items) II - eI.startTimeMs > eI.durationMs + 2e3 ? this.remove(LI) : this.write(eI, II);
        this.kinds.commit()
      }
      dispose() {
        this.kinds.dispose(), this.items.clear()
      }
      remove(II) {
        const LI = this.items.get(II);
        LI && (LI.kind.release(LI.slot), this.items.delete(II))
      }
      write(II, LI) {
        const eI = II.waypoints.length - 1;
        let AI = (LI - II.startTimeMs) / II.durationMs;
        AI < 0 ? AI = 0 : AI > 1 && (AI = 1);
        const XI = AI * eI;
        let aI = Math.floor(XI);
        aI >= eI && (aI = eI - 1);
        const KI = XI - aI,
          [SI, fI, GI] = II.waypoints[aI],
          [uI, yI, TI] = II.waypoints[aI + 1];
        II.kind.write(II.slot, SI + (uI - SI) * KI + .5, fI + (yI - fI) * KI + .5, GI + (TI - GI) * KI + .5)
      }
    }
    const fI = ["Auto Crafter", "Lunite Auto Crafter", "Auto Harvester", "Lunite Auto Harvester", "Filter Pipe", "Merger Pipe", "Auto Miner", "_Auto Miner Body", "_Auto Miner Drill Front", "_Auto Miner Drill Back", "_Auto Miner Foot Front", "Lunite Auto Miner", "_Lunite Auto Miner Body", "_Lunite Auto Miner Drill Front", "_Lunite Auto Miner Drill Back", "_Lunite Auto Miner Foot Front"],
      GI = new Set(fI);
    class uI {
      constructor() {
        this.pipeVisualizer = null, this.api = void 0
      }
      onCreate(II) {
        this.api = II, this.pipeVisualizer = new SI(II)
      }
      onClose() {
        var II;
        null === (II = this.pipeVisualizer) || void 0 === II || II.dispose(), this.pipeVisualizer = null
      }
      onReceivedMessageFromServer(II, LI) {
        const {
          pipeVisualizer: eI
        } = this;
        if (eI)
          if ("pipeItemSpawnBatch" === II)
            for (const AI of LI.items) eI.onSpawn(AI);
          else if ("pipeItemEndBatch" === II)
          for (const AI of LI.items) eI.onEnd(AI)
      }
      eC() {
        var II;
        null === (II = this.pipeVisualizer) || void 0 === II || II.eC()
      }
      onPlayerAttemptAltAction(II, LI, eI, AI, XI, KI) {
        var SI;
        if (!GI.has(this.api.getMetaInfo(XI).rootName)) return;
        const fI = null === (SI = this.api.tV(II)) || void 0 === SI ? void 0 : SI.name;
        return void 0 !== fI && aI.has(fI) ? "preventAction" : void 0
      }
    }
    var yI = eI(65626);
    const TI = function(II, LI, eI) {
      if ("smp2" === eI) return (0, yI.makeSmp2ClientGame)();
      if ("survivalFactory" !== eI && "survivalFactoryPersistent" !== eI) {
        return {}
      }
      const AI = new uI;
      return {
        onCreate: II => {
          AI.onCreate(II)
        },
        onClose: () => {
          AI.onClose()
        },
        onReceivedMessageFromServer: (II, LI) => {
          AI.onReceivedMessageFromServer(II, LI)
        },
        gy: () => {
          AI.eC()
        },
        altVetoBlocks: fI,
        onPlayerAttemptAltAction: (II, LI, eI, XI, aI, KI) => AI.onPlayerAttemptAltAction(II, LI, eI, XI, aI, KI)
      }
    }
  },
  65634: (II, LI, eI) => {
    eI.d(LI, {
      b: () => aI,
      f: () => KI,
      h: () => SI
    });
    var AI = eI(65637),
      XI = eI(29);
    const aI = "smp2OnboardingView",
      KI = 5e3;
    class SI {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(II) {
        let [LI, eI, XI] = II;
        const aI = AI.i[LI];
        if (void 0 === aI) return;
        const {
          title: KI,
          steps: SI
        } = AI.e[aI];
        this.zy({
          ...this.view,
          path: eI < SI.length ? {
            title: KI,
            steps: SI,
            step: eI,
            progress: XI
          } : null
        })
      }
      receiveReward(II) {
        let [LI, eI] = II;
        const XI = AI.l[LI];
        if (void 0 !== XI && !this.seenRewardIds.has(eI)) {
          var aI;
          if (this.seenRewardIds.add(eI), this.queued.push({
              ...XI,
              id: eI
            }), null === this.view.reward) this.zy({
            ...this.view,
            reward: null !== (aI = this.queued.shift()) && void 0 !== aI ? aI : null
          });
          this.runTimers()
        }
      }
      setShowing(II) {
        this.showing = II, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var II;
          this.rewardTimer = null, this.zy({
            ...this.view,
            reward: null !== (II = this.queued.shift()) && void 0 !== II ? II : null
          }), this.runTimers()
        }), KI)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      zy(II) {
        this.view = II, XI.i.zy(aI, II)
      }
    }
  },
  65626: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      makeSmp2ClientGame: () => yI
    });
    var AI = eI(73);
    const XI = "smp2FirstSpawn",
      aI = "smp2Path",
      KI = "smp2Reward";
    var SI = eI(2183),
      fI = eI(4419),
      GI = eI(4155),
      uI = eI(65634);

    function yI() {
      let II = !1,
        LI = !1,
        yI = "loading",
        TI = !1;
      const HI = () => {
          !II || LI || TI || "loading" === yI || (LI = !0, (0, SI.f)({
            id: "smp2.first_spawn",
            value: yI
          }))
        },
        vI = new uI.h;
      let cI = null;
      return {
        onCreate: () => {
          eI.e(225).then((() => eI(68102))).then((II => {
            let {
              Smp2OnboardingUi: LI
            } = II;
            TI || (cI = (0, GI.I)((0, AI.createElement)(LI, {
              store: vI
            })), yI = "cards")
          })).catch((II => {
            TI || (yI = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, fI.f)(II) ? " (chunk load failed)" : ""), II))
          })).finally(HI)
        },
        onClose: () => {
          var II;
          "loading" === yI && (yI = "no_cards"), HI(), TI = !0, null === (II = cI) || void 0 === II || II(), vI.dispose()
        },
        onReceivedMessageFromServer: (LI, eI) => {
          LI === XI ? (II = !0, HI()) : LI === aI ? vI.receivePath(eI) : LI === KI && vI.receiveReward(eI)
        }
      }
    }
  },
  65637: (II, LI, eI) => {
    eI.d(LI, {
      e: () => aI,
      i: () => AI,
      l: () => SI,
      m: () => KI
    });
    const AI = ["starter_path", "portal_first"],
      XI = "Iron Pickaxe",
      aI = {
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

    function KI(II) {
      return "logs" === II.goal ? II.amount : 1
    }
    const SI = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${XI} is waiting for you`,
      icon: XI
    }, {
      title: "Welcome back!",
      text: `Here's your ${XI}`,
      icon: XI
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    AI.flatMap((II => [...aI[II].steps.map((LI => `${II}:${LI.key}`)), `${II}:done`]))
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);