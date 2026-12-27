export const id = 14;
export const ids = [14, 15];
export const modules = {
  66223: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => pZ
    });
    var aZ = QZ(45861);
    const sZ = [0, 0, 0];
    class GZ {
      constructor(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sZ;
        this.pool = ZZ, this.origin = fZ, this.count = 0, this.free = []
      }
      take() {
        var ZZ;
        const fZ = null !== (ZZ = this.free.pop()) && void 0 !== ZZ ? ZZ : this.count++;
        return fZ >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, fZ + 1)), this.hide(fZ), fZ
      }
      release(ZZ) {
        this.hide(ZZ), this.free.push(ZZ)
      }
      write(ZZ, fZ, QZ, sZ) {
        const {
          records: GZ
        } = this.pool, {
          origin: pZ
        } = this, yZ = ZZ * aZ.b;
        GZ[yZ] = fZ - pZ[0], GZ[yZ + 1] = QZ - pZ[1], GZ[yZ + 2] = sZ - pZ[2], GZ[yZ + aZ.e] = 0, this.pool.markDirty(ZZ)
      }
      hide(ZZ) {
        this.pool.records[ZZ * aZ.b + aZ.e] = 1, this.pool.markDirty(ZZ)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class pZ {
      constructor(ZZ, fZ, QZ) {
        this.api = ZZ, this.model = fZ, this.initialCapacity = QZ, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(ZZ) {
        let fZ = this.kinds.get(ZZ);
        if (void 0 === fZ) {
          const QZ = this.api.createInstancePool({
            ...this.model,
            item: ZZ
          }, this.initialCapacity);
          null === QZ || void 0 === QZ || QZ.setOrigin(this.origin[0], this.origin[1], this.origin[2]), fZ = QZ && new GZ(QZ, this.origin), this.kinds.set(ZZ, fZ)
        }
        return fZ
      }
      follow(ZZ) {
        const {
          origin: fZ
        } = this;
        if (Math.abs(ZZ[0] - fZ[0]) <= 512 && Math.abs(ZZ[1] - fZ[1]) <= 512 && Math.abs(ZZ[2] - fZ[2]) <= 512) return !1;
        fZ[0] = Math.floor(ZZ[0]), fZ[1] = Math.floor(ZZ[1]), fZ[2] = Math.floor(ZZ[2]);
        for (const QZ of this.kinds.values()) null === QZ || void 0 === QZ || QZ.pool.setOrigin(fZ[0], fZ[1], fZ[2]);
        return !0
      }
      commit() {
        for (const ZZ of this.kinds.values()) null === ZZ || void 0 === ZZ || ZZ.commit()
      }
      dispose() {
        for (const ZZ of this.kinds.values()) null === ZZ || void 0 === ZZ || ZZ.dispose();
        this.kinds.clear()
      }
    }
  },
  66241: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      default: () => KZ
    });
    const aZ = "Pipe",
      sZ = "Extractor Pipe",
      GZ = (new Set([aZ, sZ]), new Set([aZ, sZ, "Splitter Pipe", "Filter Pipe", "Merger Pipe", "Wire"]));
    var pZ = QZ(66223);

    function yZ(ZZ) {
      return (ZZ.waypoints.length - 1) / 2 * 1e3
    }
    class rZ {
      constructor(ZZ) {
        this.api = ZZ, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new pZ.d(ZZ, {
          scale: .3,
          yaw: 0
        }, 16)
      }
      onSpawn(ZZ) {
        if (ZZ.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${ZZ.id} with < 2 waypoints`);
        const fZ = this.kinds.kindOf(ZZ.itemName);
        if (!fZ) return void(this.unshown.has(ZZ.itemName) || (this.unshown.add(ZZ.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${ZZ.itemName}"`)));
        this.remove(ZZ.id);
        const QZ = fZ.take();
        this.items.set(ZZ.id, {
          kind: fZ,
          slot: QZ,
          waypoints: ZZ.waypoints,
          arrivedAtMs: performance.now(),
          durationMs: yZ(ZZ)
        })
      }
      onEnd(ZZ) {
        this.remove(ZZ.id)
      }
      zW() {
        if (0 === this.items.size) return void this.kinds.commit();
        const ZZ = performance.now();
        this.kinds.follow(this.api.getCameraPosition());
        for (const [fZ, QZ] of this.items) ZZ - QZ.arrivedAtMs > QZ.durationMs + 2e3 ? this.remove(fZ) : this.write(QZ, ZZ);
        this.kinds.commit()
      }
      dispose() {
        this.kinds.dispose(), this.items.clear()
      }
      remove(ZZ) {
        const fZ = this.items.get(ZZ);
        fZ && (fZ.kind.release(fZ.slot), this.items.delete(ZZ))
      }
      write(ZZ, fZ) {
        const QZ = ZZ.waypoints.length - 1,
          aZ = Math.min(1, (fZ - ZZ.arrivedAtMs) / ZZ.durationMs) * QZ;
        let sZ = Math.floor(aZ);
        sZ >= QZ && (sZ = QZ - 1);
        const GZ = aZ - sZ,
          [pZ, yZ, rZ] = ZZ.waypoints[sZ],
          [NZ, gZ, IZ] = ZZ.waypoints[sZ + 1];
        ZZ.kind.write(ZZ.slot, pZ + (NZ - pZ) * GZ + .5, yZ + (gZ - yZ) * GZ + .5, rZ + (IZ - rZ) * GZ + .5)
      }
    }
    const NZ = ["Auto Crafter", "Lunite Auto Crafter", "Auto Harvester", "Lunite Auto Harvester", "Filter Pipe", "Merger Pipe", "Auto Miner", "_Auto Miner Body", "_Auto Miner Drill Front", "_Auto Miner Drill Back", "_Auto Miner Foot Front", "Lunite Auto Miner", "_Lunite Auto Miner Body", "_Lunite Auto Miner Drill Front", "_Lunite Auto Miner Drill Back", "_Lunite Auto Miner Foot Front"],
      gZ = new Set(NZ);
    class IZ {
      constructor() {
        this.pipeVisualizer = null, this.api = void 0
      }
      onCreate(ZZ) {
        this.api = ZZ, this.pipeVisualizer = new rZ(ZZ)
      }
      onClose() {
        var ZZ;
        null === (ZZ = this.pipeVisualizer) || void 0 === ZZ || ZZ.dispose(), this.pipeVisualizer = null
      }
      onReceivedMessageFromServer(ZZ, fZ) {
        const {
          pipeVisualizer: QZ
        } = this;
        if (QZ)
          if ("pipeItemSpawnBatch" === ZZ)
            for (const aZ of fZ.items) QZ.onSpawn(aZ);
          else if ("pipeItemEndBatch" === ZZ)
          for (const aZ of fZ.items) QZ.onEnd(aZ)
      }
      zW() {
        var ZZ;
        null === (ZZ = this.pipeVisualizer) || void 0 === ZZ || ZZ.zW()
      }
      onPlayerAttemptAltAction(ZZ, fZ, QZ, aZ, sZ, pZ) {
        var yZ;
        if (!gZ.has(this.api.getMetaInfo(sZ).rootName)) return;
        const rZ = null === (yZ = this.api.dD(ZZ)) || void 0 === yZ ? void 0 : yZ.name;
        return void 0 !== rZ && GZ.has(rZ) ? "preventAction" : void 0
      }
    }
    var CZ = QZ(66244);
    const KZ = function(ZZ, fZ, QZ) {
      if ("smp2" === QZ) return (0, CZ.makeSmp2ClientGame)();
      if ("survivalFactory" !== QZ && "survivalFactoryPersistent" !== QZ) {
        return {}
      }
      const aZ = new IZ;
      return {
        onCreate: ZZ => {
          aZ.onCreate(ZZ)
        },
        onClose: () => {
          aZ.onClose()
        },
        onReceivedMessageFromServer: (ZZ, fZ) => {
          aZ.onReceivedMessageFromServer(ZZ, fZ)
        },
        oC: () => {
          aZ.zW()
        },
        altVetoBlocks: NZ,
        onPlayerAttemptAltAction: (ZZ, fZ, QZ, sZ, GZ, pZ) => aZ.onPlayerAttemptAltAction(ZZ, fZ, QZ, sZ, GZ, pZ)
      }
    }
  },
  66250: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => GZ,
      d: () => pZ,
      g: () => yZ
    });
    var aZ = QZ(66254),
      sZ = QZ(23);
    const GZ = "smp2OnboardingView",
      pZ = 5e3;
    class yZ {
      constructor() {
        this.view = {
          path: null,
          reward: null
        }, this.queued = [], this.seenRewardIds = new Set, this.showing = !1, this.rewardTimer = null
      }
      get() {
        return this.view
      }
      receivePath(ZZ) {
        let [fZ, QZ, sZ] = ZZ;
        const GZ = aZ.f[fZ];
        if (void 0 === GZ) return;
        const {
          title: pZ,
          steps: yZ
        } = aZ.d[GZ];
        this.jI({
          ...this.view,
          path: QZ < yZ.length ? {
            title: pZ,
            steps: yZ,
            step: QZ,
            progress: sZ
          } : null
        })
      }
      receiveReward(ZZ) {
        let [fZ, QZ] = ZZ;
        const sZ = aZ.g[fZ];
        if (void 0 !== sZ && !this.seenRewardIds.has(QZ)) {
          var GZ;
          if (this.seenRewardIds.add(QZ), this.queued.push({
              ...sZ,
              id: QZ
            }), null === this.view.reward) this.jI({
            ...this.view,
            reward: null !== (GZ = this.queued.shift()) && void 0 !== GZ ? GZ : null
          });
          this.runTimers()
        }
      }
      setShowing(ZZ) {
        this.showing = ZZ, this.runTimers()
      }
      dispose() {
        this.clearTimers()
      }
      runTimers() {
        this.showing ? this.view.reward && null === this.rewardTimer && (this.rewardTimer = setTimeout((() => {
          var ZZ;
          this.rewardTimer = null, this.jI({
            ...this.view,
            reward: null !== (ZZ = this.queued.shift()) && void 0 !== ZZ ? ZZ : null
          }), this.runTimers()
        }), pZ)) : this.clearTimers()
      }
      clearTimers() {
        null !== this.rewardTimer && (clearTimeout(this.rewardTimer), this.rewardTimer = null)
      }
      jI(ZZ) {
        this.view = ZZ, sZ.l.jI(GZ, ZZ)
      }
    }
  },
  66244: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      makeSmp2ClientGame: () => IZ
    });
    var aZ = QZ(74);
    const sZ = "smp2FirstSpawn",
      GZ = "smp2Path",
      pZ = "smp2Reward";
    var yZ = QZ(2232),
      rZ = QZ(1770),
      NZ = QZ(4607),
      gZ = QZ(66250);

    function IZ() {
      let ZZ = !1,
        fZ = !1,
        IZ = "loading",
        CZ = !1;
      const KZ = () => {
          !ZZ || fZ || CZ || "loading" === IZ || (fZ = !0, (0, yZ.g)({
            id: "smp2.first_spawn",
            value: IZ
          }))
        },
        vZ = new gZ.g;
      let uZ = null;
      return {
        onCreate: () => {
          QZ.e(229).then((() => QZ(68808))).then((ZZ => {
            let {
              Smp2OnboardingUi: fZ
            } = ZZ;
            CZ || (uZ = (0, NZ.J)((0, aZ.createElement)(fZ, {
              store: vZ
            })), IZ = "cards")
          })).catch((ZZ => {
            CZ || (IZ = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, rZ.i)(ZZ) ? " (chunk load failed)" : ""), ZZ))
          })).finally(KZ)
        },
        onClose: () => {
          var ZZ;
          "loading" === IZ && (IZ = "no_cards"), KZ(), CZ = !0, null === (ZZ = uZ) || void 0 === ZZ || ZZ(), vZ.dispose()
        },
        onReceivedMessageFromServer: (fZ, QZ) => {
          fZ === sZ ? (ZZ = !0, KZ()) : fZ === GZ ? vZ.receivePath(QZ) : fZ === pZ && vZ.receiveReward(QZ)
        }
      }
    }
  },
  66254: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => GZ,
      f: () => aZ,
      g: () => yZ,
      i: () => pZ
    });
    const aZ = ["starter_path", "portal_first"],
      sZ = "Iron Pickaxe",
      GZ = {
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

    function pZ(ZZ) {
      return "logs" === ZZ.goal ? ZZ.amount : 1
    }
    const yZ = [{
      title: "Starter Path done!",
      text: "+100 gold. The world is yours.",
      icon: "Gold Coin"
    }, {
      title: "Starter kit",
      text: "A pickaxe, an axe and food to get you going",
      icon: "Wood Pickaxe"
    }, {
      title: "Come back tomorrow",
      text: `A free ${sZ} is waiting for you`,
      icon: sZ
    }, {
      title: "Welcome back!",
      text: `Here's your ${sZ}`,
      icon: sZ
    }, {
      title: "Nice!",
      text: "Keep exploring: the hub's traders buy what you find",
      icon: "Maple Log"
    }];
    aZ.flatMap((ZZ => [...GZ[ZZ].steps.map((fZ => `${ZZ}:${fZ.key}`)), `${ZZ}:done`]))
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);