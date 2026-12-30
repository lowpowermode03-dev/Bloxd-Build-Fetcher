export const id = 14;
export const ids = [14, 15];
export const modules = {
  66416: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => TD
    });
    var cD = aD(46154);
    const mD = [0, 0, 0];
    class kD {
      constructor(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mD;
        this.pool = DD, this.origin = ED, this.count = 0, this.free = []
      }
      take() {
        var DD;
        const ED = null !== (DD = this.free.pop()) && void 0 !== DD ? DD : this.count++;
        return ED >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, ED + 1)), this.hide(ED), ED
      }
      release(DD) {
        this.hide(DD), this.free.push(DD)
      }
      write(DD, ED, aD, mD) {
        const {
          records: kD
        } = this.pool, {
          origin: TD
        } = this, vD = DD * cD.d;
        kD[vD] = ED - TD[0], kD[vD + 1] = aD - TD[1], kD[vD + 2] = mD - TD[2], kD[vD + cD.e] = 0, this.pool.markDirty(DD)
      }
      hide(DD) {
        this.pool.records[DD * cD.d + cD.e] = 1, this.pool.markDirty(DD)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class TD {
      constructor(DD, ED, aD) {
        this.api = DD, this.model = ED, this.initialCapacity = aD, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(DD) {
        let ED = this.kinds.get(DD);
        if (void 0 === ED) {
          const aD = this.api.createInstancePool({
            ...this.model,
            item: DD
          }, this.initialCapacity);
          null === aD || void 0 === aD || aD.setOrigin(this.origin[0], this.origin[1], this.origin[2]), ED = aD && new kD(aD, this.origin), this.kinds.set(DD, ED)
        }
        return ED
      }
      follow(DD) {
        const {
          origin: ED
        } = this;
        if (Math.abs(DD[0] - ED[0]) <= 512 && Math.abs(DD[1] - ED[1]) <= 512 && Math.abs(DD[2] - ED[2]) <= 512) return !1;
        ED[0] = Math.floor(DD[0]), ED[1] = Math.floor(DD[1]), ED[2] = Math.floor(DD[2]);
        for (const aD of this.kinds.values()) null === aD || void 0 === aD || aD.pool.setOrigin(ED[0], ED[1], ED[2]);
        return !0
      }
      commit() {
        for (const DD of this.kinds.values()) null === DD || void 0 === DD || DD.commit()
      }
      dispose() {
        for (const DD of this.kinds.values()) null === DD || void 0 === DD || DD.dispose();
        this.kinds.clear()
      }
    }
  },
  66443: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      default: () => SD
    });
    const cD = "Pipe",
      mD = "Extractor Pipe",
      kD = (new Set([cD, mD]), new Set([cD, mD, "Splitter Pipe", "Filter Pipe", "Merger Pipe", "Wire"]));
    var TD = aD(66416);

    function vD(DD) {
      return (DD.waypoints.length - 1) / 2 * 1e3
    }
    class nD {
      constructor(DD) {
        this.api = DD, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new TD.b(DD, {
          scale: .3,
          yaw: 0
        }, 16)
      }
      onSpawn(DD) {
        if (DD.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${DD.id} with < 2 waypoints`);
        const ED = this.kinds.kindOf(DD.itemName);
        if (!ED) return void(this.unshown.has(DD.itemName) || (this.unshown.add(DD.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${DD.itemName}"`)));
        this.remove(DD.id);
        const aD = ED.take();
        this.items.set(DD.id, {
          kind: ED,
          slot: aD,
          waypoints: DD.waypoints,
          arrivedAtMs: performance.now(),
          durationMs: vD(DD)
        })
      }
      onEnd(DD) {
        this.remove(DD.id)
      }
      wW() {
        if (0 === this.items.size) return void this.kinds.commit();
        const DD = performance.now();
        this.kinds.follow(this.api.getCameraPosition());
        for (const [ED, aD] of this.items) DD - aD.arrivedAtMs > aD.durationMs + 2e3 ? this.remove(ED) : this.write(aD, DD);
        this.kinds.commit()
      }
      dispose() {
        this.kinds.dispose(), this.items.clear()
      }
      remove(DD) {
        const ED = this.items.get(DD);
        ED && (ED.kind.release(ED.slot), this.items.delete(DD))
      }
      write(DD, ED) {
        const aD = DD.waypoints.length - 1,
          cD = Math.min(1, (ED - DD.arrivedAtMs) / DD.durationMs) * aD;
        let mD = Math.floor(cD);
        mD >= aD && (mD = aD - 1);
        const kD = cD - mD,
          [TD, vD, nD] = DD.waypoints[mD],
          [sD, ID, uD] = DD.waypoints[mD + 1];
        DD.kind.write(DD.slot, TD + (sD - TD) * kD + .5, vD + (ID - vD) * kD + .5, nD + (uD - nD) * kD + .5)
      }
    }
    const sD = ["Auto Crafter", "Lunite Auto Crafter", "Auto Harvester", "Lunite Auto Harvester", "Filter Pipe", "Merger Pipe", "Auto Miner", "_Auto Miner Body", "_Auto Miner Drill Front", "_Auto Miner Drill Back", "_Auto Miner Foot Front", "Lunite Auto Miner", "_Lunite Auto Miner Body", "_Lunite Auto Miner Drill Front", "_Lunite Auto Miner Drill Back", "_Lunite Auto Miner Foot Front"],
      ID = new Set(sD);
    class uD {
      constructor() {
        this.pipeVisualizer = null, this.api = void 0
      }
      onCreate(DD) {
        this.api = DD, this.pipeVisualizer = new nD(DD)
      }
      onClose() {
        var DD;
        null === (DD = this.pipeVisualizer) || void 0 === DD || DD.dispose(), this.pipeVisualizer = null
      }
      onReceivedMessageFromServer(DD, ED) {
        const {
          pipeVisualizer: aD
        } = this;
        if (aD)
          if ("pipeItemSpawnBatch" === DD)
            for (const cD of ED.items) aD.onSpawn(cD);
          else if ("pipeItemEndBatch" === DD)
          for (const cD of ED.items) aD.onEnd(cD)
      }
      wW() {
        var DD;
        null === (DD = this.pipeVisualizer) || void 0 === DD || DD.wW()
      }
      onPlayerAttemptAltAction(DD, ED, aD, cD, mD, TD) {
        var vD;
        if (!ID.has(this.api.getMetaInfo(mD).rootName)) return;
        const nD = null === (vD = this.api.gJ(DD)) || void 0 === vD ? void 0 : vD.name;
        return void 0 !== nD && kD.has(nD) ? "preventAction" : void 0
      }
    }
    var yD = aD(66449);
    const SD = function(DD, ED, aD) {
      if ("smp2" === aD) return (0, yD.makeSmp2ClientGame)();
      if ("survivalFactory" !== aD && "survivalFactoryPersistent" !== aD) {
        return {}
      }
      const cD = new uD;
      return {
        onCreate: DD => {
          cD.onCreate(DD)
        },
        onClose: () => {
          cD.onClose()
        },
        onReceivedMessageFromServer: (DD, ED) => {
          cD.onReceivedMessageFromServer(DD, ED)
        },
        My: () => {
          cD.wW()
        },
        altVetoBlocks: sD,
        onPlayerAttemptAltAction: (DD, ED, aD, mD, kD, TD) => cD.onPlayerAttemptAltAction(DD, ED, aD, mD, kD, TD)
      }
    }
  },
  66452: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => kD,
      e: () => TD,
      h: () => vD
    });
    var cD = aD(66456),
      mD = aD(28);
    const kD = "smp2OnboardingView",
      TD = 5e3;
    class vD {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(DD) {
        let [ED, aD, mD] = DD;
        const kD = cD.d[ED];
        if (void 0 === kD) return;
        const {
          title: TD,
          steps: vD
        } = cD.c[kD];
        this.Ou({
          ...this.view,
          path: aD < vD.length ? {
            title: TD,
            steps: vD,
            step: aD,
            progress: mD
          } : null
        })
      }
      receiveReward(DD) {
        let [ED, aD] = DD;
        const mD = cD.f[ED];
        if (void 0 !== mD && !this.seenRewardIds.has(aD)) {
          var kD;
          if (this.seenRewardIds.add(aD), this.queued.push({
              ...mD,
              id: aD
            }), null === this.view.reward) this.Ou({
            ...this.view,
            reward: null !== (kD = this.queued.shift()) && void 0 !== kD ? kD : null
          });
          this.runTimers()
        }
      }
      setShowing(DD) {
        this.showing = DD, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var DD;
          this.rewardTimer = null, this.Ou({
            ...this.view,
            reward: null !== (DD = this.queued.shift()) && void 0 !== DD ? DD : null
          }), this.runTimers()
        }), TD)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      Ou(DD) {
        this.view = DD, mD.l.Ou(kD, DD)
      }
    }
  },
  66449: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      makeSmp2ClientGame: () => uD
    });
    var cD = aD(70);
    const mD = "smp2FirstSpawn",
      kD = "smp2Path",
      TD = "smp2Reward";
    var vD = aD(2338),
      nD = aD(1854),
      sD = aD(4997),
      ID = aD(66452);

    function uD() {
      let DD = !1,
        ED = !1,
        uD = "loading",
        yD = !1;
      const SD = () => {
          !DD || ED || yD || "loading" === uD || (ED = !0, (0, vD.f)({
            id: "smp2.first_spawn",
            value: uD
          }))
        },
        CD = new ID.h;
      let FD = null;
      return {
        onCreate: () => {
          aD.e(232).then((() => aD(68930))).then((DD => {
            let {
              Smp2OnboardingUi: ED
            } = DD;
            yD || (FD = (0, sD.S)((0, cD.createElement)(ED, {
              store: CD
            })), uD = "cards")
          })).catch((DD => {
            yD || (uD = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, nD.f)(DD) ? " (chunk load failed)" : ""), DD))
          })).finally(SD)
        },
        onClose: () => {
          var DD;
          "loading" === uD && (uD = "no_cards"), SD(), yD = !0, null === (DD = FD) || void 0 === DD || DD(), CD.dispose()
        },
        onReceivedMessageFromServer: (ED, aD) => {
          ED === mD ? (DD = !0, SD()) : ED === kD ? CD.receivePath(aD) : ED === TD && CD.receiveReward(aD)
        }
      }
    }
  },
  66456: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => kD,
      d: () => cD,
      f: () => vD,
      i: () => TD
    });
    const cD = ["starter_path", "portal_first"],
      mD = "Iron Pickaxe",
      kD = {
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

    function TD(DD) {
      return "logs" === DD.goal ? DD.amount : 1
    }
    const vD = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${mD} is waiting for you`,
      icon: mD
    }, {
      title: "Welcome back!",
      text: `Here's your ${mD}`,
      icon: mD
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    cD.flatMap((DD => [...kD[DD].steps.map((ED => `${DD}:${ED.key}`)), `${DD}:done`]))
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);