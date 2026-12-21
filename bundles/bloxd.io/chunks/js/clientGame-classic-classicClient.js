export const id = 14;
export const ids = [14, 15];
export const modules = {
  64611: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => lE
    });
    var uE = XE(44823);
    const OE = [0, 0, 0];
    class pE {
      constructor(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OE;
        this.pool = EE, this.origin = mE, this.count = 0, this.free = []
      }
      take() {
        var EE;
        const mE = null !== (EE = this.free.pop()) && void 0 !== EE ? EE : this.count++;
        return mE >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, mE + 1)), this.hide(mE), mE
      }
      release(EE) {
        this.hide(EE), this.free.push(EE)
      }
      write(EE, mE, XE, OE) {
        const {
          records: pE
        } = this.pool, {
          origin: lE
        } = this, UE = EE * uE.e;
        pE[UE] = mE - lE[0], pE[UE + 1] = XE - lE[1], pE[UE + 2] = OE - lE[2], pE[UE + uE.h] = 0, this.pool.markDirty(EE)
      }
      hide(EE) {
        this.pool.records[EE * uE.e + uE.h] = 1, this.pool.markDirty(EE)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class lE {
      constructor(EE, mE, XE) {
        this.api = EE, this.model = mE, this.initialCapacity = XE, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(EE) {
        let mE = this.kinds.get(EE);
        if (void 0 === mE) {
          const XE = this.api.createInstancePool({
            ...this.model,
            item: EE
          }, this.initialCapacity);
          null === XE || void 0 === XE || XE.setOrigin(this.origin[0], this.origin[1], this.origin[2]), mE = XE && new pE(XE, this.origin), this.kinds.set(EE, mE)
        }
        return mE
      }
      follow(EE) {
        const {
          origin: mE
        } = this;
        if (Math.abs(EE[0] - mE[0]) <= 512 && Math.abs(EE[1] - mE[1]) <= 512 && Math.abs(EE[2] - mE[2]) <= 512) return !1;
        mE[0] = Math.floor(EE[0]), mE[1] = Math.floor(EE[1]), mE[2] = Math.floor(EE[2]);
        for (const XE of this.kinds.values()) null === XE || void 0 === XE || XE.pool.setOrigin(mE[0], mE[1], mE[2]);
        return !0
      }
      commit() {
        for (const EE of this.kinds.values()) null === EE || void 0 === EE || EE.commit()
      }
      dispose() {
        for (const EE of this.kinds.values()) null === EE || void 0 === EE || EE.dispose();
        this.kinds.clear()
      }
    }
  },
  64643: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      default: () => cE
    });
    const uE = "Pipe",
      OE = "Extractor Pipe",
      pE = (new Set([uE, OE]), new Set([uE, OE, "Splitter Pipe", "Filter Pipe", "Merger Pipe", "Wire"]));
    var lE = XE(64611);
    class UE {
      constructor(EE) {
        this.api = EE, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new lE.c(EE, {
          scale: .3,
          yaw: 0
        }, 16)
      }
      onSpawn(EE) {
        if (EE.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${EE.id} with < 2 waypoints`);
        const mE = this.kinds.kindOf(EE.itemName);
        if (!mE) return void(this.unshown.has(EE.itemName) || (this.unshown.add(EE.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${EE.itemName}"`)));
        this.remove(EE.id);
        const XE = function(EE) {
          return (EE.waypoints.length - 1) / 2 * 1e3
        }(EE);
        if (Date.now() - EE.startTimeMs > XE + 2e3) return;
        const uE = mE.take();
        this.items.set(EE.id, {
          kind: mE,
          slot: uE,
          waypoints: EE.waypoints,
          startTimeMs: EE.startTimeMs,
          durationMs: XE
        })
      }
      onEnd(EE) {
        this.remove(EE.id)
      }
      Ry() {
        if (0 === this.items.size) return void this.kinds.commit();
        const EE = Date.now();
        this.kinds.follow(this.api.getCameraPosition());
        for (const [mE, XE] of this.items) EE - XE.startTimeMs > XE.durationMs + 2e3 ? this.remove(mE) : this.write(XE, EE);
        this.kinds.commit()
      }
      dispose() {
        this.kinds.dispose(), this.items.clear()
      }
      remove(EE) {
        const mE = this.items.get(EE);
        mE && (mE.kind.release(mE.slot), this.items.delete(EE))
      }
      write(EE, mE) {
        const XE = EE.waypoints.length - 1;
        let uE = (mE - EE.startTimeMs) / EE.durationMs;
        uE < 0 ? uE = 0 : uE > 1 && (uE = 1);
        const OE = uE * XE;
        let pE = Math.floor(OE);
        pE >= XE && (pE = XE - 1);
        const lE = OE - pE,
          [UE, DE, qE] = EE.waypoints[pE],
          [CE, IE, cE] = EE.waypoints[pE + 1];
        EE.kind.write(EE.slot, UE + (CE - UE) * lE + .5, DE + (IE - DE) * lE + .5, qE + (cE - qE) * lE + .5)
      }
    }
    const DE = ["Auto Crafter", "Lunite Auto Crafter", "Auto Harvester", "Lunite Auto Harvester", "Filter Pipe", "Merger Pipe", "Auto Miner", "_Auto Miner Body", "_Auto Miner Drill Front", "_Auto Miner Drill Back", "_Auto Miner Foot Front", "Lunite Auto Miner", "_Lunite Auto Miner Body", "_Lunite Auto Miner Drill Front", "_Lunite Auto Miner Drill Back", "_Lunite Auto Miner Foot Front"],
      qE = new Set(DE);
    class CE {
      constructor() {
        this.pipeVisualizer = null, this.api = void 0
      }
      onCreate(EE) {
        this.api = EE, this.pipeVisualizer = new UE(EE)
      }
      onClose() {
        var EE;
        null === (EE = this.pipeVisualizer) || void 0 === EE || EE.dispose(), this.pipeVisualizer = null
      }
      onReceivedMessageFromServer(EE, mE) {
        const {
          pipeVisualizer: XE
        } = this;
        if (XE)
          if ("pipeItemSpawnBatch" === EE)
            for (const uE of mE.items) XE.onSpawn(uE);
          else if ("pipeItemEndBatch" === EE)
          for (const uE of mE.items) XE.onEnd(uE)
      }
      Ry() {
        var EE;
        null === (EE = this.pipeVisualizer) || void 0 === EE || EE.Ry()
      }
      onPlayerAttemptAltAction(EE, mE, XE, uE, OE, lE) {
        var UE;
        if (!qE.has(this.api.getMetaInfo(OE).rootName)) return;
        const DE = null === (UE = this.api.GV(EE)) || void 0 === UE ? void 0 : UE.name;
        return void 0 !== DE && pE.has(DE) ? "preventAction" : void 0
      }
    }
    var IE = XE(64648);
    const cE = function(EE, mE, XE) {
      if ("smp2" === XE) return (0, IE.makeSmp2ClientGame)();
      if ("survivalFactory" !== XE && "survivalFactoryPersistent" !== XE) {
        return {}
      }
      const uE = new CE;
      return {
        onCreate: EE => {
          uE.onCreate(EE)
        },
        onClose: () => {
          uE.onClose()
        },
        onReceivedMessageFromServer: (EE, mE) => {
          uE.onReceivedMessageFromServer(EE, mE)
        },
        KI: () => {
          uE.Ry()
        },
        altVetoBlocks: DE,
        onPlayerAttemptAltAction: (EE, mE, XE, OE, pE, lE) => uE.onPlayerAttemptAltAction(EE, mE, XE, OE, pE, lE)
      }
    }
  },
  64657: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => pE,
      f: () => lE,
      j: () => UE
    });
    var uE = XE(64663),
      OE = XE(33);
    const pE = "smp2OnboardingView",
      lE = 5e3;
    class UE {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(EE) {
        let [mE, XE, OE] = EE;
        const pE = uE.e[mE];
        if (void 0 === pE) return;
        const {
          title: lE,
          steps: UE
        } = uE.c[pE];
        this.DI({
          ...this.view,
          path: XE < UE.length ? {
            title: lE,
            steps: UE,
            step: XE,
            progress: OE
          } : null
        })
      }
      receiveReward(EE) {
        let [mE, XE] = EE;
        const OE = uE.g[mE];
        if (void 0 !== OE && !this.seenRewardIds.has(XE)) {
          var pE;
          if (this.seenRewardIds.add(XE), this.queued.push({
              ...OE,
              id: XE
            }), null === this.view.reward) this.DI({
            ...this.view,
            reward: null !== (pE = this.queued.shift()) && void 0 !== pE ? pE : null
          });
          this.runTimers()
        }
      }
      setShowing(EE) {
        this.showing = EE, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var EE;
          this.rewardTimer = null, this.DI({
            ...this.view,
            reward: null !== (EE = this.queued.shift()) && void 0 !== EE ? EE : null
          }), this.runTimers()
        }), lE)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      DI(EE) {
        this.view = EE, OE.n.DI(pE, EE)
      }
    }
  },
  64648: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      makeSmp2ClientGame: () => IE
    });
    var uE = XE(86);
    const OE = "smp2FirstSpawn",
      pE = "smp2Path",
      lE = "smp2Reward";
    var UE = XE(2280),
      DE = XE(4518),
      qE = XE(4274),
      CE = XE(64657);

    function IE() {
      let EE = !1,
        mE = !1,
        IE = "loading",
        cE = !1;
      const LE = () => {
          !EE || mE || cE || "loading" === IE || (mE = !0, (0, UE.g)({
            id: "smp2.first_spawn",
            value: IE
          }))
        },
        ME = new CE.j;
      let eE = null;
      return {
        onCreate: () => {
          XE.e(212).then((() => XE(67062))).then((EE => {
            let {
              Smp2OnboardingUi: mE
            } = EE;
            cE || (eE = (0, qE.P)((0, uE.createElement)(mE, {
              store: ME
            })), IE = "cards")
          })).catch((EE => {
            cE || (IE = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, DE.d)(EE) ? " (chunk load failed)" : ""), EE))
          })).finally(LE)
        },
        onClose: () => {
          var EE;
          "loading" === IE && (IE = "no_cards"), LE(), cE = !0, null === (EE = eE) || void 0 === EE || EE(), ME.dispose()
        },
        onReceivedMessageFromServer: (mE, XE) => {
          mE === OE ? (EE = !0, LE()) : mE === pE ? ME.receivePath(XE) : mE === lE && ME.receiveReward(XE)
        }
      }
    }
  },
  64663: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => pE,
      e: () => uE,
      g: () => UE,
      h: () => lE
    });
    const uE = ["starter_path", "portal_first"],
      OE = "Iron Pickaxe",
      pE = {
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

    function lE(EE) {
      return "logs" === EE.goal ? EE.amount : 1
    }
    const UE = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${OE} is waiting for you`,
      icon: OE
    }, {
      title: "Welcome back!",
      text: `Here's your ${OE}`,
      icon: OE
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    uE.flatMap((EE => [...pE[EE].steps.map((mE => `${EE}:${mE.key}`)), `${EE}:done`]))
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);