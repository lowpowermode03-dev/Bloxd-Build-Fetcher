export const id = 14;
export const ids = [14, 15];
export const modules = {
  66222: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => XK
    });
    var pK = iK(45790);
    const aK = [0, 0, 0];
    class AK {
      constructor(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aK;
        this.pool = KK, this.origin = wK, this.count = 0, this.free = []
      }
      take() {
        var KK;
        const wK = null !== (KK = this.free.pop()) && void 0 !== KK ? KK : this.count++;
        return wK >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, wK + 1)), this.hide(wK), wK
      }
      release(KK) {
        this.hide(KK), this.free.push(KK)
      }
      write(KK, wK, iK, aK) {
        const {
          records: AK
        } = this.pool, {
          origin: XK
        } = this, VK = KK * pK.b;
        AK[VK] = wK - XK[0], AK[VK + 1] = iK - XK[1], AK[VK + 2] = aK - XK[2], AK[VK + pK.e] = 0, this.pool.markDirty(KK)
      }
      hide(KK) {
        this.pool.records[KK * pK.b + pK.e] = 1, this.pool.markDirty(KK)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class XK {
      constructor(KK, wK, iK) {
        this.api = KK, this.model = wK, this.initialCapacity = iK, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(KK) {
        let wK = this.kinds.get(KK);
        if (void 0 === wK) {
          const iK = this.api.createInstancePool({
            ...this.model,
            item: KK
          }, this.initialCapacity);
          null === iK || void 0 === iK || iK.setOrigin(this.origin[0], this.origin[1], this.origin[2]), wK = iK && new AK(iK, this.origin), this.kinds.set(KK, wK)
        }
        return wK
      }
      follow(KK) {
        const {
          origin: wK
        } = this;
        if (Math.abs(KK[0] - wK[0]) <= 512 && Math.abs(KK[1] - wK[1]) <= 512 && Math.abs(KK[2] - wK[2]) <= 512) return !1;
        wK[0] = Math.floor(KK[0]), wK[1] = Math.floor(KK[1]), wK[2] = Math.floor(KK[2]);
        for (const iK of this.kinds.values()) null === iK || void 0 === iK || iK.pool.setOrigin(wK[0], wK[1], wK[2]);
        return !0
      }
      commit() {
        for (const KK of this.kinds.values()) null === KK || void 0 === KK || KK.commit()
      }
      dispose() {
        for (const KK of this.kinds.values()) null === KK || void 0 === KK || KK.dispose();
        this.kinds.clear()
      }
    }
  },
  66240: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      default: () => sK
    });
    const pK = "Pipe",
      aK = "Extractor Pipe",
      AK = (new Set([pK, aK]), new Set([pK, aK, "Splitter Pipe", "Filter Pipe", "Merger Pipe", "Wire"]));
    var XK = iK(66222);

    function VK(KK) {
      return (KK.waypoints.length - 1) / 2 * 1e3
    }
    class rK {
      constructor(KK) {
        this.api = KK, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new XK.b(KK, {
          scale: .3,
          yaw: 0
        }, 16)
      }
      onSpawn(KK) {
        if (KK.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${KK.id} with < 2 waypoints`);
        const wK = this.kinds.kindOf(KK.itemName);
        if (!wK) return void(this.unshown.has(KK.itemName) || (this.unshown.add(KK.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${KK.itemName}"`)));
        this.remove(KK.id);
        const iK = wK.take();
        this.items.set(KK.id, {
          kind: wK,
          slot: iK,
          waypoints: KK.waypoints,
          arrivedAtMs: performance.now(),
          durationMs: VK(KK)
        })
      }
      onEnd(KK) {
        this.remove(KK.id)
      }
      vI() {
        if (0 === this.items.size) return void this.kinds.commit();
        const KK = performance.now();
        this.kinds.follow(this.api.getCameraPosition());
        for (const [wK, iK] of this.items) KK - iK.arrivedAtMs > iK.durationMs + 2e3 ? this.remove(wK) : this.write(iK, KK);
        this.kinds.commit()
      }
      dispose() {
        this.kinds.dispose(), this.items.clear()
      }
      remove(KK) {
        const wK = this.items.get(KK);
        wK && (wK.kind.release(wK.slot), this.items.delete(KK))
      }
      write(KK, wK) {
        const iK = KK.waypoints.length - 1,
          pK = Math.min(1, (wK - KK.arrivedAtMs) / KK.durationMs) * iK;
        let aK = Math.floor(pK);
        aK >= iK && (aK = iK - 1);
        const AK = pK - aK,
          [XK, VK, rK] = KK.waypoints[aK],
          [QK, WK, UK] = KK.waypoints[aK + 1];
        KK.kind.write(KK.slot, XK + (QK - XK) * AK + .5, VK + (WK - VK) * AK + .5, rK + (UK - rK) * AK + .5)
      }
    }
    const QK = ["Auto Crafter", "Lunite Auto Crafter", "Auto Harvester", "Lunite Auto Harvester", "Filter Pipe", "Merger Pipe", "Auto Miner", "_Auto Miner Body", "_Auto Miner Drill Front", "_Auto Miner Drill Back", "_Auto Miner Foot Front", "Lunite Auto Miner", "_Lunite Auto Miner Body", "_Lunite Auto Miner Drill Front", "_Lunite Auto Miner Drill Back", "_Lunite Auto Miner Foot Front"],
      WK = new Set(QK);
    class UK {
      constructor() {
        this.pipeVisualizer = null, this.api = void 0
      }
      onCreate(KK) {
        this.api = KK, this.pipeVisualizer = new rK(KK)
      }
      onClose() {
        var KK;
        null === (KK = this.pipeVisualizer) || void 0 === KK || KK.dispose(), this.pipeVisualizer = null
      }
      onReceivedMessageFromServer(KK, wK) {
        const {
          pipeVisualizer: iK
        } = this;
        if (iK)
          if ("pipeItemSpawnBatch" === KK)
            for (const pK of wK.items) iK.onSpawn(pK);
          else if ("pipeItemEndBatch" === KK)
          for (const pK of wK.items) iK.onEnd(pK)
      }
      vI() {
        var KK;
        null === (KK = this.pipeVisualizer) || void 0 === KK || KK.vI()
      }
      onPlayerAttemptAltAction(KK, wK, iK, pK, aK, XK) {
        var VK;
        if (!WK.has(this.api.getMetaInfo(aK).rootName)) return;
        const rK = null === (VK = this.api.vy(KK)) || void 0 === VK ? void 0 : VK.name;
        return void 0 !== rK && AK.has(rK) ? "preventAction" : void 0
      }
    }
    var vK = iK(66249);
    const sK = function(KK, wK, iK) {
      if ("smp2" === iK) return (0, vK.makeSmp2ClientGame)();
      if ("survivalFactory" !== iK && "survivalFactoryPersistent" !== iK) {
        return {}
      }
      const pK = new UK;
      return {
        onCreate: KK => {
          pK.onCreate(KK)
        },
        onClose: () => {
          pK.onClose()
        },
        onReceivedMessageFromServer: (KK, wK) => {
          pK.onReceivedMessageFromServer(KK, wK)
        },
        wv: () => {
          pK.vI()
        },
        altVetoBlocks: QK,
        onPlayerAttemptAltAction: (KK, wK, iK, aK, AK, XK) => pK.onPlayerAttemptAltAction(KK, wK, iK, aK, AK, XK)
      }
    }
  },
  66252: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => AK,
      d: () => XK,
      g: () => VK
    });
    var pK = iK(66259),
      aK = iK(29);
    const AK = "smp2OnboardingView",
      XK = 5e3;
    class VK {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(KK) {
        let [wK, iK, aK] = KK;
        const AK = pK.c[wK];
        if (void 0 === AK) return;
        const {
          title: XK,
          steps: VK
        } = pK.b[AK];
        this.OU({
          ...this.view,
          path: iK < VK.length ? {
            title: XK,
            steps: VK,
            step: iK,
            progress: aK
          } : null
        })
      }
      receiveReward(KK) {
        let [wK, iK] = KK;
        const aK = pK.d[wK];
        if (void 0 !== aK && !this.seenRewardIds.has(iK)) {
          var AK;
          if (this.seenRewardIds.add(iK), this.queued.push({
              ...aK,
              id: iK
            }), null === this.view.reward) this.OU({
            ...this.view,
            reward: null !== (AK = this.queued.shift()) && void 0 !== AK ? AK : null
          });
          this.runTimers()
        }
      }
      setShowing(KK) {
        this.showing = KK, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var KK;
          this.rewardTimer = null, this.OU({
            ...this.view,
            reward: null !== (KK = this.queued.shift()) && void 0 !== KK ? KK : null
          }), this.runTimers()
        }), XK)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      OU(KK) {
        this.view = KK, aK.m.OU(AK, KK)
      }
    }
  },
  66249: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      makeSmp2ClientGame: () => UK
    });
    var pK = iK(59);
    const aK = "smp2FirstSpawn",
      AK = "smp2Path",
      XK = "smp2Reward";
    var VK = iK(2305),
      rK = iK(1838),
      QK = iK(5036),
      WK = iK(66252);

    function UK() {
      let KK = !1,
        wK = !1,
        UK = "loading",
        vK = !1;
      const sK = () => {
          !KK || wK || vK || "loading" === UK || (wK = !0, (0, VK.d)({
            id: "smp2.first_spawn",
            value: UK
          }))
        },
        jK = new WK.g;
      let tK = null;
      return {
        onCreate: () => {
          iK.e(231).then((() => iK(68698))).then((KK => {
            let {
              Smp2OnboardingUi: wK
            } = KK;
            vK || (tK = (0, QK.R)((0, pK.createElement)(wK, {
              store: jK
            })), UK = "cards")
          })).catch((KK => {
            vK || (UK = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, rK.f)(KK) ? " (chunk load failed)" : ""), KK))
          })).finally(sK)
        },
        onClose: () => {
          var KK;
          "loading" === UK && (UK = "no_cards"), sK(), vK = !0, null === (KK = tK) || void 0 === KK || KK(), jK.dispose()
        },
        onReceivedMessageFromServer: (wK, iK) => {
          wK === aK ? (KK = !0, sK()) : wK === AK ? jK.receivePath(iK) : wK === XK && jK.receiveReward(iK)
        }
      }
    }
  },
  66259: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => AK,
      c: () => pK,
      d: () => VK,
      f: () => XK
    });
    const pK = ["starter_path", "portal_first"],
      aK = "Iron Pickaxe",
      AK = {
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

    function XK(KK) {
      return "logs" === KK.goal ? KK.amount : 1
    }
    const VK = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${aK} is waiting for you`,
      icon: aK
    }, {
      title: "Welcome back!",
      text: `Here's your ${aK}`,
      icon: aK
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    pK.flatMap((KK => [...AK[KK].steps.map((wK => `${KK}:${wK.key}`)), `${KK}:done`]))
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);