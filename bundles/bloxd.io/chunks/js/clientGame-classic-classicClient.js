export const id = 14;
export const ids = [14, 15];
export const modules = {
  65366: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => gt
    });
    var kt = Bt(45329);
    const St = [0, 0, 0];
    class Nt {
      constructor(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : St;
        this.pool = tt, this.origin = rt, this.count = 0, this.free = []
      }
      take() {
        var tt;
        const rt = null !== (tt = this.free.pop()) && void 0 !== tt ? tt : this.count++;
        return rt >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, rt + 1)), this.hide(rt), rt
      }
      release(tt) {
        this.hide(tt), this.free.push(tt)
      }
      write(tt, rt, Bt, St) {
        const {
          records: Nt
        } = this.pool, {
          origin: gt
        } = this, Lt = tt * kt.e;
        Nt[Lt] = rt - gt[0], Nt[Lt + 1] = Bt - gt[1], Nt[Lt + 2] = St - gt[2], Nt[Lt + kt.g] = 0, this.pool.markDirty(tt)
      }
      hide(tt) {
        this.pool.records[tt * kt.e + kt.g] = 1, this.pool.markDirty(tt)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class gt {
      constructor(tt, rt, Bt) {
        this.api = tt, this.model = rt, this.initialCapacity = Bt, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(tt) {
        let rt = this.kinds.get(tt);
        if (void 0 === rt) {
          const Bt = this.api.createInstancePool({
            ...this.model,
            item: tt
          }, this.initialCapacity);
          null === Bt || void 0 === Bt || Bt.setOrigin(this.origin[0], this.origin[1], this.origin[2]), rt = Bt && new Nt(Bt, this.origin), this.kinds.set(tt, rt)
        }
        return rt
      }
      follow(tt) {
        const {
          origin: rt
        } = this;
        if (Math.abs(tt[0] - rt[0]) <= 512 && Math.abs(tt[1] - rt[1]) <= 512 && Math.abs(tt[2] - rt[2]) <= 512) return !1;
        rt[0] = Math.floor(tt[0]), rt[1] = Math.floor(tt[1]), rt[2] = Math.floor(tt[2]);
        for (const Bt of this.kinds.values()) null === Bt || void 0 === Bt || Bt.pool.setOrigin(rt[0], rt[1], rt[2]);
        return !0
      }
      commit() {
        for (const tt of this.kinds.values()) null === tt || void 0 === tt || tt.commit()
      }
      dispose() {
        for (const tt of this.kinds.values()) null === tt || void 0 === tt || tt.dispose();
        this.kinds.clear()
      }
    }
  },
  65396: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      default: () => nt
    });
    const kt = "Pipe",
      St = "Extractor Pipe",
      Nt = (new Set([kt, St]), new Set([kt, St, "Splitter Pipe", "Filter Pipe", "Merger Pipe", "Wire"]));
    var gt = Bt(65366);
    class Lt {
      constructor(tt) {
        this.api = tt, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new gt.e(tt, {
          scale: .3,
          yaw: 0
        }, 16)
      }
      onSpawn(tt) {
        if (tt.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${tt.id} with < 2 waypoints`);
        const rt = this.kinds.kindOf(tt.itemName);
        if (!rt) return void(this.unshown.has(tt.itemName) || (this.unshown.add(tt.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${tt.itemName}"`)));
        this.remove(tt.id);
        const Bt = function(tt) {
          return (tt.waypoints.length - 1) / 2 * 1e3
        }(tt);
        if (Date.now() - tt.startTimeMs > Bt + 2e3) return;
        const kt = rt.take();
        this.items.set(tt.id, {
          kind: rt,
          slot: kt,
          waypoints: tt.waypoints,
          startTimeMs: tt.startTimeMs,
          durationMs: Bt
        })
      }
      onEnd(tt) {
        this.remove(tt.id)
      }
      lK() {
        if (0 === this.items.size) return void this.kinds.commit();
        const tt = Date.now();
        this.kinds.follow(this.api.getCameraPosition());
        for (const [rt, Bt] of this.items) tt - Bt.startTimeMs > Bt.durationMs + 2e3 ? this.remove(rt) : this.write(Bt, tt);
        this.kinds.commit()
      }
      dispose() {
        this.kinds.dispose(), this.items.clear()
      }
      remove(tt) {
        const rt = this.items.get(tt);
        rt && (rt.kind.release(rt.slot), this.items.delete(tt))
      }
      write(tt, rt) {
        const Bt = tt.waypoints.length - 1;
        let kt = (rt - tt.startTimeMs) / tt.durationMs;
        kt < 0 ? kt = 0 : kt > 1 && (kt = 1);
        const St = kt * Bt;
        let Nt = Math.floor(St);
        Nt >= Bt && (Nt = Bt - 1);
        const gt = St - Nt,
          [Lt, Yt, Dt] = tt.waypoints[Nt],
          [dt, xt, nt] = tt.waypoints[Nt + 1];
        tt.kind.write(tt.slot, Lt + (dt - Lt) * gt + .5, Yt + (xt - Yt) * gt + .5, Dt + (nt - Dt) * gt + .5)
      }
    }
    const Yt = ["Auto Crafter", "Lunite Auto Crafter", "Auto Harvester", "Lunite Auto Harvester", "Filter Pipe", "Merger Pipe", "Auto Miner", "_Auto Miner Body", "_Auto Miner Drill Front", "_Auto Miner Drill Back", "_Auto Miner Foot Front", "Lunite Auto Miner", "_Lunite Auto Miner Body", "_Lunite Auto Miner Drill Front", "_Lunite Auto Miner Drill Back", "_Lunite Auto Miner Foot Front"],
      Dt = new Set(Yt);
    class dt {
      constructor() {
        this.pipeVisualizer = null, this.api = void 0
      }
      onCreate(tt) {
        this.api = tt, this.pipeVisualizer = new Lt(tt)
      }
      onClose() {
        var tt;
        null === (tt = this.pipeVisualizer) || void 0 === tt || tt.dispose(), this.pipeVisualizer = null
      }
      onReceivedMessageFromServer(tt, rt) {
        const {
          pipeVisualizer: Bt
        } = this;
        if (Bt)
          if ("pipeItemSpawnBatch" === tt)
            for (const kt of rt.items) Bt.onSpawn(kt);
          else if ("pipeItemEndBatch" === tt)
          for (const kt of rt.items) Bt.onEnd(kt)
      }
      lK() {
        var tt;
        null === (tt = this.pipeVisualizer) || void 0 === tt || tt.lK()
      }
      onPlayerAttemptAltAction(tt, rt, Bt, kt, St, gt) {
        var Lt;
        if (!Dt.has(this.api.getMetaInfo(St).rootName)) return;
        const Yt = null === (Lt = this.api.gJ(tt)) || void 0 === Lt ? void 0 : Lt.name;
        return void 0 !== Yt && Nt.has(Yt) ? "preventAction" : void 0
      }
    }
    var xt = Bt(65402);
    const nt = function(tt, rt, Bt) {
      if ("smp2" === Bt) return (0, xt.makeSmp2ClientGame)();
      if ("survivalFactory" !== Bt && "survivalFactoryPersistent" !== Bt) {
        return {}
      }
      const kt = new dt;
      return {
        onCreate: tt => {
          kt.onCreate(tt)
        },
        onClose: () => {
          kt.onClose()
        },
        onReceivedMessageFromServer: (tt, rt) => {
          kt.onReceivedMessageFromServer(tt, rt)
        },
        kn: () => {
          kt.lK()
        },
        altVetoBlocks: Yt,
        onPlayerAttemptAltAction: (tt, rt, Bt, St, Nt, gt) => kt.onPlayerAttemptAltAction(tt, rt, Bt, St, Nt, gt)
      }
    }
  },
  65406: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Nt,
      d: () => gt,
      e: () => Lt
    });
    var kt = Bt(65411),
      St = Bt(19);
    const Nt = "smp2OnboardingView",
      gt = 5e3;
    class Lt {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(tt) {
        let [rt, Bt, St] = tt;
        const Nt = kt.g[rt];
        if (void 0 === Nt) return;
        const {
          title: gt,
          steps: Lt
        } = kt.c[Nt];
        this.Fx({
          ...this.view,
          path: Bt < Lt.length ? {
            title: gt,
            steps: Lt,
            step: Bt,
            progress: St
          } : null
        })
      }
      receiveReward(tt) {
        let [rt, Bt] = tt;
        const St = kt.j[rt];
        if (void 0 !== St && !this.seenRewardIds.has(Bt)) {
          var Nt;
          if (this.seenRewardIds.add(Bt), this.queued.push({
              ...St,
              id: Bt
            }), null === this.view.reward) this.Fx({
            ...this.view,
            reward: null !== (Nt = this.queued.shift()) && void 0 !== Nt ? Nt : null
          });
          this.runTimers()
        }
      }
      setShowing(tt) {
        this.showing = tt, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var tt;
          this.rewardTimer = null, this.Fx({
            ...this.view,
            reward: null !== (tt = this.queued.shift()) && void 0 !== tt ? tt : null
          }), this.runTimers()
        }), gt)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      Fx(tt) {
        this.view = tt, St.g.Fx(Nt, tt)
      }
    }
  },
  65402: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      makeSmp2ClientGame: () => xt
    });
    var kt = Bt(69);
    const St = "smp2FirstSpawn",
      Nt = "smp2Path",
      gt = "smp2Reward";
    var Lt = Bt(2227),
      Yt = Bt(4694),
      Dt = Bt(4453),
      dt = Bt(65406);

    function xt() {
      let tt = !1,
        rt = !1,
        xt = "loading",
        nt = !1;
      const Ut = () => {
          !tt || rt || nt || "loading" === xt || (rt = !0, (0, Lt.g)({
            id: "smp2.first_spawn",
            value: xt
          }))
        },
        Mt = new dt.e;
      let it = null;
      return {
        onCreate: () => {
          Bt.e(228).then((() => Bt(67892))).then((tt => {
            let {
              Smp2OnboardingUi: rt
            } = tt;
            nt || (it = (0, Dt.R)((0, kt.createElement)(rt, {
              store: Mt
            })), xt = "cards")
          })).catch((tt => {
            nt || (xt = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, Yt.d)(tt) ? " (chunk load failed)" : ""), tt))
          })).finally(Ut)
        },
        onClose: () => {
          var tt;
          "loading" === xt && (xt = "no_cards"), Ut(), nt = !0, null === (tt = it) || void 0 === tt || tt(), Mt.dispose()
        },
        onReceivedMessageFromServer: (rt, Bt) => {
          rt === St ? (tt = !0, Ut()) : rt === Nt ? Mt.receivePath(Bt) : rt === gt && Mt.receiveReward(Bt)
        }
      }
    }
  },
  65411: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Nt,
      g: () => kt,
      j: () => Lt,
      m: () => gt
    });
    const kt = ["starter_path", "portal_first"],
      St = "Iron Pickaxe",
      Nt = {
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

    function gt(tt) {
      return "logs" === tt.goal ? tt.amount : 1
    }
    const Lt = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${St} is waiting for you`,
      icon: St
    }, {
      title: "Welcome back!",
      text: `Here's your ${St}`,
      icon: St
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    kt.flatMap((tt => [...Nt[tt].steps.map((rt => `${tt}:${rt.key}`)), `${tt}:done`]))
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);