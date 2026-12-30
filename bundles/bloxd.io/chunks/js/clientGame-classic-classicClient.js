export const id = 14;
export const ids = [14, 15];
export const modules = {
  65805: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => vw
    });
    var sw = xw(45832);
    const Kw = [0, 0, 0];
    class ow {
      constructor(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Kw;
        this.pool = ww, this.origin = dw, this.count = 0, this.free = []
      }
      take() {
        var ww;
        const dw = null !== (ww = this.free.pop()) && void 0 !== ww ? ww : this.count++;
        return dw >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, dw + 1)), this.hide(dw), dw
      }
      release(ww) {
        this.hide(ww), this.free.push(ww)
      }
      write(ww, dw, xw, Kw) {
        const {
          records: ow
        } = this.pool, {
          origin: vw
        } = this, Ow = ww * sw.b;
        ow[Ow] = dw - vw[0], ow[Ow + 1] = xw - vw[1], ow[Ow + 2] = Kw - vw[2], ow[Ow + sw.c] = 0, this.pool.markDirty(ww)
      }
      hide(ww) {
        this.pool.records[ww * sw.b + sw.c] = 1, this.pool.markDirty(ww)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class vw {
      constructor(ww, dw, xw) {
        this.api = ww, this.model = dw, this.initialCapacity = xw, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(ww) {
        let dw = this.kinds.get(ww);
        if (void 0 === dw) {
          const xw = this.api.createInstancePool({
            ...this.model,
            item: ww
          }, this.initialCapacity);
          null === xw || void 0 === xw || xw.setOrigin(this.origin[0], this.origin[1], this.origin[2]), dw = xw && new ow(xw, this.origin), this.kinds.set(ww, dw)
        }
        return dw
      }
      follow(ww) {
        const {
          origin: dw
        } = this;
        if (Math.abs(ww[0] - dw[0]) <= 512 && Math.abs(ww[1] - dw[1]) <= 512 && Math.abs(ww[2] - dw[2]) <= 512) return !1;
        dw[0] = Math.floor(ww[0]), dw[1] = Math.floor(ww[1]), dw[2] = Math.floor(ww[2]);
        for (const xw of this.kinds.values()) null === xw || void 0 === xw || xw.pool.setOrigin(dw[0], dw[1], dw[2]);
        return !0
      }
      commit() {
        for (const ww of this.kinds.values()) null === ww || void 0 === ww || ww.commit()
      }
      dispose() {
        for (const ww of this.kinds.values()) null === ww || void 0 === ww || ww.dispose();
        this.kinds.clear()
      }
    }
  },
  65834: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      default: () => mw
    });
    const sw = "Pipe",
      Kw = "Extractor Pipe",
      ow = (new Set([sw, Kw]), new Set([sw, Kw, "Splitter Pipe", "Filter Pipe", "Merger Pipe", "Wire"]));
    var vw = xw(65805);

    function Ow(ww) {
      return (ww.waypoints.length - 1) / 2 * 1e3
    }
    class Ww {
      constructor(ww) {
        this.api = ww, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new vw.d(ww, {
          scale: .3,
          yaw: 0
        }, 16)
      }
      onSpawn(ww) {
        if (ww.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${ww.id} with < 2 waypoints`);
        const dw = this.kinds.kindOf(ww.itemName);
        if (!dw) return void(this.unshown.has(ww.itemName) || (this.unshown.add(ww.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${ww.itemName}"`)));
        this.remove(ww.id);
        const xw = dw.take();
        this.items.set(ww.id, {
          kind: dw,
          slot: xw,
          waypoints: ww.waypoints,
          arrivedAtMs: performance.now(),
          durationMs: Ow(ww)
        })
      }
      onEnd(ww) {
        this.remove(ww.id)
      }
      vI() {
        if (0 === this.items.size) return void this.kinds.commit();
        const ww = performance.now();
        this.kinds.follow(this.api.getCameraPosition());
        for (const [dw, xw] of this.items) ww - xw.arrivedAtMs > xw.durationMs + 2e3 ? this.remove(dw) : this.write(xw, ww);
        this.kinds.commit()
      }
      dispose() {
        this.kinds.dispose(), this.items.clear()
      }
      remove(ww) {
        const dw = this.items.get(ww);
        dw && (dw.kind.release(dw.slot), this.items.delete(ww))
      }
      write(ww, dw) {
        const xw = ww.waypoints.length - 1,
          sw = Math.min(1, (dw - ww.arrivedAtMs) / ww.durationMs) * xw;
        let Kw = Math.floor(sw);
        Kw >= xw && (Kw = xw - 1);
        const ow = sw - Kw,
          [vw, Ow, Ww] = ww.waypoints[Kw],
          [Sw, Cw, Hw] = ww.waypoints[Kw + 1];
        ww.kind.write(ww.slot, vw + (Sw - vw) * ow + .5, Ow + (Cw - Ow) * ow + .5, Ww + (Hw - Ww) * ow + .5)
      }
    }
    const Sw = ["Auto Crafter", "Lunite Auto Crafter", "Auto Harvester", "Lunite Auto Harvester", "Filter Pipe", "Merger Pipe", "Auto Miner", "_Auto Miner Body", "_Auto Miner Drill Front", "_Auto Miner Drill Back", "_Auto Miner Foot Front", "Lunite Auto Miner", "_Lunite Auto Miner Body", "_Lunite Auto Miner Drill Front", "_Lunite Auto Miner Drill Back", "_Lunite Auto Miner Foot Front"],
      Cw = new Set(Sw);
    class Hw {
      constructor() {
        this.pipeVisualizer = null, this.api = void 0
      }
      onCreate(ww) {
        this.api = ww, this.pipeVisualizer = new Ww(ww)
      }
      onClose() {
        var ww;
        null === (ww = this.pipeVisualizer) || void 0 === ww || ww.dispose(), this.pipeVisualizer = null
      }
      onReceivedMessageFromServer(ww, dw) {
        const {
          pipeVisualizer: xw
        } = this;
        if (xw)
          if ("pipeItemSpawnBatch" === ww)
            for (const sw of dw.items) xw.onSpawn(sw);
          else if ("pipeItemEndBatch" === ww)
          for (const sw of dw.items) xw.onEnd(sw)
      }
      vI() {
        var ww;
        null === (ww = this.pipeVisualizer) || void 0 === ww || ww.vI()
      }
      onPlayerAttemptAltAction(ww, dw, xw, sw, Kw, vw) {
        var Ow;
        if (!Cw.has(this.api.getMetaInfo(Kw).rootName)) return;
        const Ww = null === (Ow = this.api.Lk(ww)) || void 0 === Ow ? void 0 : Ow.name;
        return void 0 !== Ww && ow.has(Ww) ? "preventAction" : void 0
      }
    }
    var bw = xw(65840);
    const mw = function(ww, dw, xw) {
      if ("smp2" === xw) return (0, bw.makeSmp2ClientGame)();
      if ("survivalFactory" !== xw && "survivalFactoryPersistent" !== xw) {
        return {}
      }
      const sw = new Hw;
      return {
        onCreate: ww => {
          sw.onCreate(ww)
        },
        onClose: () => {
          sw.onClose()
        },
        onReceivedMessageFromServer: (ww, dw) => {
          sw.onReceivedMessageFromServer(ww, dw)
        },
        rb: () => {
          sw.vI()
        },
        altVetoBlocks: Sw,
        onPlayerAttemptAltAction: (ww, dw, xw, Kw, ow, vw) => sw.onPlayerAttemptAltAction(ww, dw, xw, Kw, ow, vw)
      }
    }
  },
  65845: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => ow,
      g: () => vw,
      j: () => Ow
    });
    var sw = xw(65849),
      Kw = xw(17);
    const ow = "smp2OnboardingView",
      vw = 5e3;
    class Ow {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(ww) {
        let [dw, xw, Kw] = ww;
        const ow = sw.d[dw];
        if (void 0 === ow) return;
        const {
          title: vw,
          steps: Ow
        } = sw.b[ow];
        this.Mb({
          ...this.view,
          path: xw < Ow.length ? {
            title: vw,
            steps: Ow,
            step: xw,
            progress: Kw
          } : null
        })
      }
      receiveReward(ww) {
        let [dw, xw] = ww;
        const Kw = sw.h[dw];
        if (void 0 !== Kw && !this.seenRewardIds.has(xw)) {
          var ow;
          if (this.seenRewardIds.add(xw), this.queued.push({
              ...Kw,
              id: xw
            }), null === this.view.reward) this.Mb({
            ...this.view,
            reward: null !== (ow = this.queued.shift()) && void 0 !== ow ? ow : null
          });
          this.runTimers()
        }
      }
      setShowing(ww) {
        this.showing = ww, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var ww;
          this.rewardTimer = null, this.Mb({
            ...this.view,
            reward: null !== (ww = this.queued.shift()) && void 0 !== ww ? ww : null
          }), this.runTimers()
        }), vw)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      Mb(ww) {
        this.view = ww, Kw.m.Mb(ow, ww)
      }
    }
  },
  65840: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      makeSmp2ClientGame: () => Hw
    });
    var sw = xw(66);
    const Kw = "smp2FirstSpawn",
      ow = "smp2Path",
      vw = "smp2Reward";
    var Ow = xw(2424),
      Ww = xw(1878),
      Sw = xw(5027),
      Cw = xw(65845);

    function Hw() {
      let ww = !1,
        dw = !1,
        Hw = "loading",
        bw = !1;
      const mw = () => {
          !ww || dw || bw || "loading" === Hw || (dw = !0, (0, Ow.h)({
            id: "smp2.first_spawn",
            value: Hw
          }))
        },
        Dw = new Cw.j;
      let Yw = null;
      return {
        onCreate: () => {
          xw.e(231).then((() => xw(68352))).then((ww => {
            let {
              Smp2OnboardingUi: dw
            } = ww;
            bw || (Yw = (0, Sw.O)((0, sw.createElement)(dw, {
              store: Dw
            })), Hw = "cards")
          })).catch((ww => {
            bw || (Hw = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, Ww.f)(ww) ? " (chunk load failed)" : ""), ww))
          })).finally(mw)
        },
        onClose: () => {
          var ww;
          "loading" === Hw && (Hw = "no_cards"), mw(), bw = !0, null === (ww = Yw) || void 0 === ww || ww(), Dw.dispose()
        },
        onReceivedMessageFromServer: (dw, xw) => {
          dw === Kw ? (ww = !0, mw()) : dw === ow ? Dw.receivePath(xw) : dw === vw && Dw.receiveReward(xw)
        }
      }
    }
  },
  65849: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => ow,
      d: () => sw,
      h: () => Ow,
      j: () => vw
    });
    const sw = ["starter_path", "portal_first"],
      Kw = "Iron Pickaxe",
      ow = {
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

    function vw(ww) {
      return "logs" === ww.goal ? ww.amount : 1
    }
    const Ow = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${Kw} is waiting for you`,
      icon: Kw
    }, {
      title: "Welcome back!",
      text: `Here's your ${Kw}`,
      icon: Kw
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    sw.flatMap((ww => [...ow[ww].steps.map((dw => `${ww}:${dw.key}`)), `${ww}:done`]))
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);