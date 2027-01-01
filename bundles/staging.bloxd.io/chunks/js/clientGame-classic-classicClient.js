export const id = 14;
export const ids = [14, 15];
export const modules = {
  66154: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => gC
    });
    var IC = zC(46016);
    const wC = [0, 0, 0];
    class cC {
      constructor(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wC;
        this.pool = CC, this.origin = FC, this.count = 0, this.free = []
      }
      take() {
        var CC;
        const FC = null !== (CC = this.free.pop()) && void 0 !== CC ? CC : this.count++;
        return FC >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, FC + 1)), this.hide(FC), FC
      }
      release(CC) {
        this.hide(CC), this.free.push(CC)
      }
      write(CC, FC, zC, wC) {
        const {
          records: cC
        } = this.pool, {
          origin: gC
        } = this, yC = CC * IC.c;
        cC[yC] = FC - gC[0], cC[yC + 1] = zC - gC[1], cC[yC + 2] = wC - gC[2], cC[yC + IC.g] = 0, this.pool.markDirty(CC)
      }
      hide(CC) {
        this.pool.records[CC * IC.c + IC.g] = 1, this.pool.markDirty(CC)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class gC {
      constructor(CC, FC, zC) {
        this.api = CC, this.model = FC, this.initialCapacity = zC, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(CC) {
        let FC = this.kinds.get(CC);
        if (void 0 === FC) {
          const zC = this.api.createInstancePool({
            ...this.model,
            item: CC
          }, this.initialCapacity);
          null === zC || void 0 === zC || zC.setOrigin(this.origin[0], this.origin[1], this.origin[2]), FC = zC && new cC(zC, this.origin), this.kinds.set(CC, FC)
        }
        return FC
      }
      follow(CC) {
        const {
          origin: FC
        } = this;
        if (Math.abs(CC[0] - FC[0]) <= 512 && Math.abs(CC[1] - FC[1]) <= 512 && Math.abs(CC[2] - FC[2]) <= 512) return !1;
        FC[0] = Math.floor(CC[0]), FC[1] = Math.floor(CC[1]), FC[2] = Math.floor(CC[2]);
        for (const zC of this.kinds.values()) null === zC || void 0 === zC || zC.pool.setOrigin(FC[0], FC[1], FC[2]);
        return !0
      }
      commit() {
        for (const CC of this.kinds.values()) null === CC || void 0 === CC || CC.commit()
      }
      dispose() {
        for (const CC of this.kinds.values()) null === CC || void 0 === CC || CC.dispose();
        this.kinds.clear()
      }
    }
  },
  66179: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      default: () => MC
    });
    const IC = "Pipe",
      wC = "Extractor Pipe",
      cC = (new Set([IC, wC]), new Set([IC, wC, "Splitter Pipe", "Filter Pipe", "Merger Pipe", "Wire"]));
    var gC = zC(66154);

    function yC(CC) {
      return (CC.waypoints.length - 1) / 2 * 1e3
    }
    class kC {
      constructor(CC) {
        this.api = CC, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new gC.b(CC, {
          scale: .3,
          yaw: 0
        }, 16)
      }
      onSpawn(CC) {
        if (CC.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${CC.id} with < 2 waypoints`);
        const FC = this.kinds.kindOf(CC.itemName);
        if (!FC) return void(this.unshown.has(CC.itemName) || (this.unshown.add(CC.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${CC.itemName}"`)));
        this.remove(CC.id);
        const zC = FC.take();
        this.items.set(CC.id, {
          kind: FC,
          slot: zC,
          waypoints: CC.waypoints,
          arrivedAtMs: performance.now(),
          durationMs: yC(CC)
        })
      }
      onEnd(CC) {
        this.remove(CC.id)
      }
      FW() {
        if (0 === this.items.size) return void this.kinds.commit();
        const CC = performance.now();
        this.kinds.follow(this.api.getCameraPosition());
        for (const [FC, zC] of this.items) CC - zC.arrivedAtMs > zC.durationMs + 2e3 ? this.remove(FC) : this.write(zC, CC);
        this.kinds.commit()
      }
      dispose() {
        this.kinds.dispose(), this.items.clear()
      }
      remove(CC) {
        const FC = this.items.get(CC);
        FC && (FC.kind.release(FC.slot), this.items.delete(CC))
      }
      write(CC, FC) {
        const zC = CC.waypoints.length - 1,
          IC = Math.min(1, (FC - CC.arrivedAtMs) / CC.durationMs) * zC;
        let wC = Math.floor(IC);
        wC >= zC && (wC = zC - 1);
        const cC = IC - wC,
          [gC, yC, kC] = CC.waypoints[wC],
          [GC, vC, pC] = CC.waypoints[wC + 1];
        CC.kind.write(CC.slot, gC + (GC - gC) * cC + .5, yC + (vC - yC) * cC + .5, kC + (pC - kC) * cC + .5)
      }
    }
    const GC = ["Auto Crafter", "Lunite Auto Crafter", "Auto Harvester", "Lunite Auto Harvester", "Filter Pipe", "Merger Pipe", "Auto Miner", "_Auto Miner Body", "_Auto Miner Drill Front", "_Auto Miner Drill Back", "_Auto Miner Foot Front", "Lunite Auto Miner", "_Lunite Auto Miner Body", "_Lunite Auto Miner Drill Front", "_Lunite Auto Miner Drill Back", "_Lunite Auto Miner Foot Front"],
      vC = new Set(GC);
    class pC {
      constructor() {
        this.pipeVisualizer = null, this.api = void 0
      }
      onCreate(CC) {
        this.api = CC, this.pipeVisualizer = new kC(CC)
      }
      onClose() {
        var CC;
        null === (CC = this.pipeVisualizer) || void 0 === CC || CC.dispose(), this.pipeVisualizer = null
      }
      onReceivedMessageFromServer(CC, FC) {
        const {
          pipeVisualizer: zC
        } = this;
        if (zC)
          if ("pipeItemSpawnBatch" === CC)
            for (const IC of FC.items) zC.onSpawn(IC);
          else if ("pipeItemEndBatch" === CC)
          for (const IC of FC.items) zC.onEnd(IC)
      }
      FW() {
        var CC;
        null === (CC = this.pipeVisualizer) || void 0 === CC || CC.FW()
      }
      onPlayerAttemptAltAction(CC, FC, zC, IC, wC, gC) {
        var yC;
        if (!vC.has(this.api.getMetaInfo(wC).rootName)) return;
        const kC = null === (yC = this.api.Zq(CC)) || void 0 === yC ? void 0 : yC.name;
        return void 0 !== kC && cC.has(kC) ? "preventAction" : void 0
      }
    }
    var nC = zC(66188);
    const MC = function(CC, FC, zC) {
      if ("smp2" === zC) return (0, nC.makeSmp2ClientGame)();
      if ("survivalFactory" !== zC && "survivalFactoryPersistent" !== zC) {
        return {}
      }
      const IC = new pC;
      return {
        onCreate: CC => {
          IC.onCreate(CC)
        },
        onClose: () => {
          IC.onClose()
        },
        onReceivedMessageFromServer: (CC, FC) => {
          IC.onReceivedMessageFromServer(CC, FC)
        },
        tn: () => {
          IC.FW()
        },
        altVetoBlocks: GC,
        onPlayerAttemptAltAction: (CC, FC, zC, wC, cC, gC) => IC.onPlayerAttemptAltAction(CC, FC, zC, wC, cC, gC)
      }
    }
  },
  66196: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => cC,
      g: () => gC,
      i: () => yC
    });
    var IC = zC(66201),
      wC = zC(37);
    const cC = "smp2OnboardingView",
      gC = 5e3;
    class yC {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(CC) {
        let [FC, zC, wC] = CC;
        const cC = IC.g[FC];
        if (void 0 === cC) return;
        const {
          title: gC,
          steps: yC
        } = IC.e[cC];
        this.sp({
          ...this.view,
          path: zC < yC.length ? {
            title: gC,
            steps: yC,
            step: zC,
            progress: wC
          } : null
        })
      }
      receiveReward(CC) {
        let [FC, zC] = CC;
        const wC = IC.k[FC];
        if (void 0 !== wC && !this.seenRewardIds.has(zC)) {
          var cC;
          if (this.seenRewardIds.add(zC), this.queued.push({
              ...wC,
              id: zC
            }), null === this.view.reward) this.sp({
            ...this.view,
            reward: null !== (cC = this.queued.shift()) && void 0 !== cC ? cC : null
          });
          this.runTimers()
        }
      }
      setShowing(CC) {
        this.showing = CC, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var CC;
          this.rewardTimer = null, this.sp({
            ...this.view,
            reward: null !== (CC = this.queued.shift()) && void 0 !== CC ? CC : null
          }), this.runTimers()
        }), gC)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      sp(CC) {
        this.view = CC, wC.k.sp(cC, CC)
      }
    }
  },
  66188: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      makeSmp2ClientGame: () => pC
    });
    var IC = zC(81);
    const wC = "smp2FirstSpawn",
      cC = "smp2Path",
      gC = "smp2Reward";
    var yC = zC(2318),
      kC = zC(1858),
      GC = zC(5129),
      vC = zC(66196);

    function pC() {
      let CC = !1,
        FC = !1,
        pC = "loading",
        nC = !1;
      const MC = () => {
          !CC || FC || nC || "loading" === pC || (FC = !0, (0, yC.f)({
            id: "smp2.first_spawn",
            value: pC
          }))
        },
        NC = new vC.i;
      let iC = null;
      return {
        onCreate: () => {
          zC.e(233).then((() => zC(68664))).then((CC => {
            let {
              Smp2OnboardingUi: FC
            } = CC;
            nC || (iC = (0, GC.R)((0, IC.createElement)(FC, {
              store: NC
            })), pC = "cards")
          })).catch((CC => {
            nC || (pC = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, kC.f)(CC) ? " (chunk load failed)" : ""), CC))
          })).finally(MC)
        },
        onClose: () => {
          var CC;
          "loading" === pC && (pC = "no_cards"), MC(), nC = !0, null === (CC = iC) || void 0 === CC || CC(), NC.dispose()
        },
        onReceivedMessageFromServer: (FC, zC) => {
          FC === wC ? (CC = !0, MC()) : FC === cC ? NC.receivePath(zC) : FC === gC && NC.receiveReward(zC)
        }
      }
    }
  },
  66201: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => cC,
      g: () => IC,
      k: () => yC,
      n: () => gC
    });
    const IC = ["starter_path", "portal_first"],
      wC = "Iron Pickaxe",
      cC = {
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

    function gC(CC) {
      return "logs" === CC.goal ? CC.amount : 1
    }
    const yC = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${wC} is waiting for you`,
      icon: wC
    }, {
      title: "Welcome back!",
      text: `Here's your ${wC}`,
      icon: wC
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    IC.flatMap((CC => [...cC[CC].steps.map((FC => `${CC}:${FC.key}`)), `${CC}:done`]))
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);