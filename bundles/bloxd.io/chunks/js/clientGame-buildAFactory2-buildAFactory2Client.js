export const id = 12;
export const ids = [12];
export const modules = {
  39358: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => St,
      e: () => Nt
    });
    const kt = new Map;

    function St(tt) {
      var rt;
      return null === tt ? null : null !== (rt = kt.get(tt)) && void 0 !== rt ? rt : null
    }

    function Nt(tt, rt) {
      return kt.set(tt, rt), () => {
        kt.get(tt) === rt && kt.delete(tt)
      }
    }
  },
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
  65341: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      default: () => tK
    });
    var kt = Bt(69);
    const St = [{
        nameKey: "tierBurner",
        cost: [],
        islandRadius: 11.5,
        machineAllowance: 16,
        beltAllowance: 64,
        newDeposits: [],
        unlocks: [],
        reward: null
      }, {
        nameKey: "tierCurrent",
        cost: [{
          item: "Iron Bar",
          amount: 40
        }, {
          item: "Glass",
          amount: 12
        }, {
          item: "Copper Bar",
          amount: 10
        }],
        islandRadius: 17,
        machineAllowance: 40,
        beltAllowance: 256,
        newDeposits: [{
          block: "Copper Deposit",
          offset: [-14, 0, 4]
        }],
        unlocks: ["Parts Bench", "Generator", "Wire Mill", "Press", "Motor", "Splitter", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Iron Hammer"],
        reward: null
      }, {
        nameKey: "tierPrecision",
        cost: [{
          item: "Motor",
          amount: 8
        }, {
          item: "Copper Wire",
          amount: 32
        }, {
          item: "Iron Plate",
          amount: 32
        }, {
          item: "Gold Bar",
          amount: 4
        }, {
          item: "Relay Coil",
          amount: 2
        }],
        islandRadius: 24,
        machineAllowance: 80,
        beltAllowance: 384,
        newDeposits: [{
          block: "Gold Deposit",
          offset: [16, 0, -14]
        }, {
          block: "Coal Deposit",
          offset: [-20, 0, 10]
        }],
        unlocks: ["Alloy Kiln", "Electric Drill", "Assembler", "Power Coupler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Logic Board", "Machine Hull", "Ore Lens", "Vein Breaker", "Arc Caster"],
        reward: null
      }, {
        nameKey: "tierVoltaic",
        cost: [{
          item: "Logic Board",
          amount: 12
        }, {
          item: "Steel Bar",
          amount: 48
        }, {
          item: "Motor",
          amount: 16
        }, {
          item: "Raw Voltite",
          amount: 8
        }, {
          item: "Diamond",
          amount: 2
        }],
        islandRadius: 32,
        machineAllowance: 140,
        beltAllowance: 512,
        newDeposits: [{
          block: "Iron Deposit",
          offset: [-22, 0, -20]
        }, {
          block: "Voltite Deposit",
          offset: [26, 0, 12]
        }],
        unlocks: ["Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Voltite Cell", "Sky Pack", "Charge Vault", "Homing Beacon", "Pull Charm"],
        reward: null
      }, {
        nameKey: "tierStarforge",
        cost: [{
          item: "Voltite Cell",
          amount: 12
        }, {
          item: "Logic Board",
          amount: 16
        }, {
          item: "Machine Hull",
          amount: 8
        }, {
          item: "Steel Bar",
          amount: 128
        }, {
          item: "Moonstone",
          amount: 4
        }, {
          item: "Diamond",
          amount: 4
        }],
        islandRadius: 42,
        machineAllowance: 220,
        beltAllowance: 768,
        newDeposits: [{
          block: "Copper Deposit",
          offset: [30, 0, 22]
        }, {
          block: "Stone Deposit",
          offset: [-36, 0, 8]
        }],
        unlocks: ["Crystal Vat", "Star Alloy", "Comet Core", "Starbore Drill", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"],
        reward: null
      }, {
        nameKey: "tierStage1",
        stage: 1,
        cost: [{
          item: "Star Alloy",
          amount: 8
        }, {
          item: "Machine Hull",
          amount: 20
        }, {
          item: "Comet Core",
          amount: 1
        }],
        charge: {
          items: [{
            item: "Steel Bar",
            amount: 60
          }],
          powerPerS: 0,
          seconds: 90
        },
        islandRadius: 46,
        machineAllowance: 248,
        beltAllowance: 912,
        newDeposits: [],
        unlocks: ["Belt Tunnel"],
        reward: null
      }, {
        nameKey: "tierStage2",
        stage: 2,
        cost: [{
          item: "Star Alloy",
          amount: 12
        }, {
          item: "Diamond",
          amount: 6
        }, {
          item: "Voltite Cell",
          amount: 32
        }, {
          item: "Comet Core",
          amount: 1
        }],
        charge: {
          items: [{
            item: "Iron Plate",
            amount: 60
          }, {
            item: "Copper Wire",
            amount: 120
          }],
          powerPerS: 0,
          seconds: 90
        },
        islandRadius: 50,
        machineAllowance: 280,
        beltAllowance: 1072,
        newDeposits: [{
          block: "Gold Deposit",
          offset: [-8, 0, 46]
        }],
        unlocks: [],
        reward: "Iron Trophy"
      }, {
        nameKey: "tierStage3",
        stage: 3,
        cost: [{
          item: "Star Alloy",
          amount: 16
        }, {
          item: "Logic Board",
          amount: 48
        }, {
          item: "Motor",
          amount: 32
        }, {
          item: "Comet Core",
          amount: 2
        }],
        charge: {
          items: [{
            item: "Logic Board",
            amount: 20
          }],
          powerPerS: 0,
          seconds: 120
        },
        islandRadius: 54,
        machineAllowance: 316,
        beltAllowance: 1248,
        newDeposits: [],
        unlocks: [],
        reward: "Gold Trophy"
      }, {
        nameKey: "tierStage4",
        stage: 4,
        cost: [{
          item: "Star Alloy",
          amount: 24
        }, {
          item: "Diamond",
          amount: 12
        }, {
          item: "Moonstone",
          amount: 8
        }, {
          item: "Comet Core",
          amount: 2
        }],
        charge: {
          items: [{
            item: "Voltite Cell",
            amount: 20
          }],
          powerPerS: 200,
          seconds: 120
        },
        islandRadius: 58,
        machineAllowance: 356,
        beltAllowance: 1440,
        newDeposits: [],
        unlocks: [],
        reward: "Diamond Trophy"
      }, {
        nameKey: "tierStage5",
        stage: 5,
        cost: [{
          item: "Star Alloy",
          amount: 32
        }, {
          item: "Voltite Cell",
          amount: 64
        }, {
          item: "Machine Hull",
          amount: 20
        }, {
          item: "Comet Core",
          amount: 3
        }],
        charge: {
          items: [{
            item: "Star Alloy",
            amount: 10
          }, {
            item: "Voltite Cell",
            amount: 10
          }, {
            item: "Steel Bar",
            amount: 60
          }],
          powerPerS: 300,
          seconds: 120
        },
        islandRadius: 62,
        machineAllowance: 400,
        beltAllowance: 1648,
        newDeposits: [],
        unlocks: ["Forge Hopper", "Starframe"],
        reward: "Moonstone Trophy"
      }, {
        nameKey: "tierIsotope",
        reactorTier: 1,
        cost: [{
          item: "Uranium Grit",
          amount: 256
        }, {
          item: "Star Alloy",
          amount: 8
        }, {
          item: "Comet Core",
          amount: 3
        }, {
          item: "Glass",
          amount: 16
        }],
        charge: {
          items: [{
            item: "Uranium Grit",
            amount: 24
          }, {
            item: "Star Alloy",
            amount: 4
          }],
          powerPerS: 200,
          seconds: 180
        },
        islandRadius: 66,
        machineAllowance: 448,
        beltAllowance: 1872,
        newDeposits: [{
          block: "Uranium Deposit",
          offset: [45, 0, 44]
        }, {
          block: "Uranium Deposit",
          offset: [-44, 0, -45]
        }],
        unlocks: ["Atomic Bench", "Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Heat Exchanger", "Synthesizer", "Containment Plate", "Battery Cell"],
        reward: null
      }, {
        nameKey: "tierFission",
        reactorTier: 2,
        cost: [{
          item: "Uranium Pellet",
          amount: 16
        }, {
          item: "Heat Exchanger",
          amount: 8
        }, {
          item: "Star Alloy",
          amount: 16
        }, {
          item: "Comet Core",
          amount: 2
        }],
        charge: {
          items: [{
            item: "Uranium Pellet",
            amount: 6
          }],
          powerPerS: 300,
          seconds: 120
        },
        islandRadius: 70,
        machineAllowance: 500,
        beltAllowance: 2112,
        newDeposits: [{
          block: "Uranium Deposit",
          offset: [0, 0, 67]
        }],
        unlocks: ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Jet Chestplate", "Mob Farm", "Mob Cage"],
        reward: null
      }, {
        nameKey: "tierCritical",
        reactorTier: 3,
        cost: [{
          item: "Uranium Pellet",
          amount: 24
        }, {
          item: "Spent Pellet",
          amount: 8
        }, {
          item: "Star Alloy",
          amount: 24
        }, {
          item: "Comet Core",
          amount: 3
        }],
        charge: {
          items: [{
            item: "Uranium Pellet",
            amount: 4
          }],
          powerPerS: 2e3,
          seconds: 120
        },
        islandRadius: 74,
        machineAllowance: 556,
        beltAllowance: 2368,
        newDeposits: [{
          block: "Uranium Deposit",
          offset: [71, 0, 0]
        }],
        unlocks: ["Express Belt", "Fast Loader", "Advanced Coupler", "Dense Silo", "Uranium Glass", "Glow Lamp", "Reactor Blueprint", "Coolant Mixer"],
        reward: null
      }, {
        nameKey: "tierCollider",
        reactorTier: 4,
        cost: [{
          item: "Plutonium Pellet",
          amount: 2
        }, {
          item: "Battery Cell",
          amount: 4
        }, {
          item: "Star Alloy",
          amount: 16
        }, {
          item: "Glow Dust",
          amount: 16
        }, {
          item: "Comet Core",
          amount: 3
        }],
        charge: {
          items: [{
            item: "Glow Dust",
            amount: 4
          }],
          powerPerS: 1e4,
          seconds: 120
        },
        islandRadius: 78,
        machineAllowance: 616,
        beltAllowance: 2640,
        newDeposits: [{
          block: "Uranium Deposit",
          offset: [53, 0, -53]
        }],
        unlocks: ["Collider", "Laser", "Focus Lens", "Wireless Terminal", "Comet Beacon"],
        reward: null
      }, {
        nameKey: "tierNovaCore",
        reactorTier: 5,
        cost: [{
          item: "Nova Matter",
          amount: 8
        }, {
          item: "Uranium Pellet",
          amount: 32
        }, {
          item: "Plutonium Pellet",
          amount: 6
        }, {
          item: "Comet Core",
          amount: 3
        }],
        charge: {
          items: [{
            item: "Spent Pellet",
            amount: 4
          }, {
            item: "Plutonium Pellet",
            amount: 1
          }],
          powerPerS: 1e4,
          seconds: 120
        },
        islandRadius: 80,
        machineAllowance: 680,
        beltAllowance: 2928,
        newDeposits: [],
        unlocks: ["Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool", "Nova Coupler", "Pocket Terminal", "Atomic Bomb", "Nova Wrench", "Nova Bomb"],
        reward: "Deposit Seed (Uranium)"
      }],
      Nt = 10;
    let gt = !0;

    function Lt() {
      return gt
    }

    function Yt(tt) {
      gt = tt
    }
    const Dt = {
      11: "uraniumLine",
      12: "centrifuge",
      13: "reactorOnline",
      14: "cryoCoolant",
      15: "moreLasers"
    };

    function dt() {
      return gt ? St.length : Nt
    }

    function xt(tt) {
      var rt, Bt;
      return null !== (rt = null === (Bt = St[tt - 1]) || void 0 === Bt ? void 0 : Bt.reactorTier) && void 0 !== rt ? rt : 0
    }

    function nt(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xt(tt) > 0;
      return Bt && !gt ? "hidden" : tt <= rt ? "open" : Bt ? rt < 5 ? "hidden" : rt < Nt ? "teaser" : "locked" : "locked"
    }

    function Ut(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        kind: kt,
        n: St
      } = Wt(tt);
      return {
        key: rt[kt],
        params: {
          [kt]: Bt ? String(St) : St
        }
      }
    }
    const Mt = {
      tier: "coreTierName",
      stage: "coreStageName",
      atomic: "coreAtomicName"
    };

    function it(tt, rt) {
      return xt(tt) > 0 && rt < Nt
    }

    function Wt(tt) {
      const rt = xt(tt);
      if (rt > 0) return {
        kind: "atomic",
        n: rt,
        short: `A${rt}`
      };
      const Bt = function(tt) {
        return tt >= 6 && tt <= 10 ? tt - 6 + 1 : 0
      }(tt);
      return Bt > 0 ? {
        kind: "stage",
        n: Bt,
        short: `S${Bt}`
      } : {
        kind: "tier",
        n: tt,
        short: String(tt)
      }
    }

    function ft(tt) {
      return St[Math.max(1, Math.min(tt, St.length)) - 1]
    }

    function Kt(tt, rt) {
      return tt < rt ? function(tt) {
        var rt;
        return null !== (rt = St[tt]) && void 0 !== rt ? rt : null
      }(tt) : null
    }
    const Zt = "baf2CoreRequest";

    function Xt(tt) {
      var rt;
      return null !== (rt = tt.baf2CoreOpen) && void 0 !== rt ? rt : Nt
    }
    const Qt = ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"];

    function wt(tt) {
      return Qt.includes(tt)
    }
    const ht = (tt, rt) => rt.map((rt => [rt, [tt]])),
      Ot = Object.fromEntries([...ht("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...ht("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...ht("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator", "Wire Mill", "Press", "Splitter", "Alloy Kiln", "Electric Drill", "Assembler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Charge Vault", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Crystal Vat", "Forge Hopper", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Belt Tunnel"]), ...ht("Parts Bench", ["Motor", "Logic Board", "Machine Hull", "Power Coupler", "Voltite Cell", "Star Alloy", "Starframe", "Comet Core"]), ...ht("Tool Bench", ["Recall Beacon", "Wrench", "Iron Hammer", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Sky Pack", "Starbore Drill", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"]), ...ht("Machine Bench", ["Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Synthesizer", "Coolant Mixer"]), ...ht("Parts Bench", ["Heat Exchanger", "Containment Plate"]), ...ht("Parts Bench", ["Focus Lens"]), ...ht("Machine Bench", ["Laser", "Collider"]), ...ht("Atomic Bench", ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Battery Cell", "Reactor Blueprint", "Atomic Bomb", "Nova Bomb"]), ...ht("Tool Bench", ["Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool"]), ...ht("Machine Bench", ["Express Belt", "Fast Loader", "Dense Silo", "Mob Farm", "Wireless Terminal", "Uranium Glass", "Glow Lamp"]), ...ht("Parts Bench", ["Advanced Coupler", "Nova Coupler"]), ...ht("Tool Bench", ["Mob Cage"]), ...ht("Tool Bench", ["Pocket Terminal"]), ...ht("Tool Bench", ["Comet Beacon"]), ...ht("Tool Bench", ["Nova Wrench"])]);
    new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);

    function jt(tt) {
      var rt;
      return null !== (rt = Ot[tt]) && void 0 !== rt ? rt : ["Workbench"]
    }

    function Pt(tt) {
      return jt(tt)[0]
    }
    St.slice(1).map(((tt, rt) => `Core Tier ${rt+2}`));
    var ct = Bt(9997);
    const bt = ["on", "hud", "off"];

    function mt(tt) {
      return "on" === tt
    }
    const yt = "baf2RxRequest";

    function Ft(tt, rt) {
      for (var Bt = arguments.length, kt = new Array(Bt > 2 ? Bt - 2 : 0), St = 2; St < Bt; St++) kt[St - 2] = arguments[St];
      return {
        baf2RxAt: [tt[0], tt[1], tt[2]],
        baf2RxVerb: rt,
        baf2RxArgs: kt
      }
    }
    const pt = 2,
      st = 4,
      Ct = 8,
      Vt = 16,
      Tt = 32,
      ut = 64,
      Jt = 128,
      At = 256,
      qt = 512;
    var zt = Bt(155);
    const lt = "Mob Farm",
      ot = {
        Pig: 1,
        Cow: 1,
        Sheep: 1,
        Deer: 1,
        Stag: 1,
        "Draugr Zombie": 2,
        "Draugr Skeleton": 2,
        "Draugr Huntress": 2,
        "Cave Golem": 3,
        "Magma Golem": 3
      },
      et = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
      Ht = {
        1: 20,
        2: 60,
        3: 120
      },
      vt = "Caged ",
      It = " Spawner Block";

    function Gt(tt) {
      return `lifeform:${(0,zt.md)(tt)}`
    }

    function Rt(tt) {
      if (!tt) return null;
      if (tt.startsWith(vt)) {
        const rt = tt.slice(6);
        return et.includes(rt) ? rt : null
      }
      if (tt.endsWith(It)) {
        const rt = tt.slice(0, -14);
        return void 0 !== ot[rt] ? rt : null
      }
      return null
    }

    function Et(tt) {
      return !0 === tt.mobFarm
    }

    function tr(tt, rt) {
      return Ht[ot[rt]] * tt.opMs / 1e3
    }
    const rr = new Map;
    const Br = "baf2IslandsRequest",
      kr = "baf2CoopRequest";

    function Sr(tt) {
      const rt = St.findIndex((rt => rt.unlocks.includes(tt)));
      return rt < 0 ? 1 : rt + 1
    }

    function Nr(tt) {
      return Math.floor(tt).toLocaleString("en-US")
    }
    var gr = Bt(65355);
    const Lr = "baf2TerminalRequest";

    function Yr(tt, rt) {
      const Bt = "number" === typeof tt ? tt : "one" === tt ? 1 : "stack" === tt ? 99 : rt;
      return Math.min(rt, Bt)
    }
    const Dr = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];

    function dr(tt) {
      return [0, 1, 2, 3].map((rt => 0 !== (tt & 1 << rt)))
    }

    function xr(tt) {
      const rt = [];
      for (let Bt = 8; Bt + 2 < tt.length; Bt += 3) rt.push([tt[Bt], tt[Bt + 1], tt[Bt + 2]]);
      return {
        focus: [tt[0], tt[1], tt[2]],
        lasers: dr(tt[3]),
        open: dr(tt[4]),
        live: dr(tt[5]),
        on: 1 === tt[6],
        state: Dr[tt[7]],
        blockers: rt
      }
    }
    const nr = "baf2ColRequest",
      Ur = [{
        item: "Raw Voltite",
        chance: .55
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }],
      Mr = [{
        item: "Raw Voltite",
        chance: .545
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }, {
        item: "Comet Shard",
        chance: .0025
      }, {
        item: "Dusk Moss",
        chance: .0025
      }];
    const ir = "Biomass",
      Wr = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", "Autumn Fern", "Dead Bush", "Cactus", "Red Mushroom", "Brown Mushroom", "Vines", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Palm Sapling", "Pear Sapling", "Cherry Sapling", "Spectral Sapling", "Mango Sapling"];

    function fr(tt) {
      return {
        input: ir,
        inputAmount: 1,
        output: tt,
        outputAmount: 1
      }
    }
    const Kr = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthesizer", "Mob Farm", "Coolant Mixer"],
      Zr = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
      Xr = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
      Qr = function(tt, rt) {
        return {
          input: tt,
          inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          output: rt,
          outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bonus: arguments.length > 4 ? arguments[4] : void 0
        }
      },
      wr = function(tt, rt) {
        return {
          ...Qr(tt, rt, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
          nuclear: !0
        }
      },
      hr = Zr.map((tt => wr(tt, "Biomass", 2))),
      Or = {
        "Burner Drill": {
          kind: "Burner Drill",
          opMs: 4e3,
          inputSlot: null,
          fuelSlot: 0,
          outputSlots: [1, 2, 3],
          recipes: []
        },
        Crusher: {
          kind: "Crusher",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [Qr("Raw Iron", "Iron Grit", 2, 1, {
            item: "Gold Grit",
            chance: .05
          }), Qr("Raw Copper", "Copper Grit", 2, 1, {
            item: "Iron Grit",
            chance: .1
          }), Qr("Raw Gold", "Gold Grit", 2), Qr("Messy Stone", "Sand"), Qr("Gravel", "Sand"), Qr("Raw Voltite", "Voltite Dust", 2), Qr("Moonstone", "Moonstone Dust", 4), Qr("Wheat Seeds", "Fertiliser"), Qr("Raw Uranium", "Uranium Grit", 2), wr("Mossy Messy Stone", "Sand"), ...hr],
          couplable: !0
        },
        Smelter: {
          kind: "Smelter",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [Qr("Iron Grit", "Iron Bar"), Qr("Copper Grit", "Copper Bar"), Qr("Gold Grit", "Gold Bar"), Qr("Raw Iron", "Iron Bar"), Qr("Raw Copper", "Copper Bar"), Qr("Raw Gold", "Gold Bar"), Qr("Sand", "Glass"), Qr("Messy Stone", "Stone"), ...zt.Cc.map((tt => Qr(tt, "Charcoal", 1, 4))), Qr("Wheat", "Bread", 1, 2), ...Zr.map(((tt, rt) => wr(tt, Xr[rt])))],
          couplable: !0
        },
        Generator: {
          kind: "Generator",
          opMs: 4e3,
          inputSlot: null,
          fuelSlot: 0,
          outputSlots: [],
          recipes: [],
          fuels: ["Coal", "Charcoal"],
          powerMade: 80
        },
        Press: {
          kind: "Press",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [Qr("Iron Bar", "Iron Plate"), Qr("Gold Bar", "Gold Plate")],
          powerPerOp: 24
        },
        "Wire Mill": {
          kind: "Wire Mill",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [Qr("Copper Bar", "Copper Wire", 3)],
          powerPerOp: 24
        },
        "Alloy Kiln": {
          kind: "Alloy Kiln",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [Qr("Iron Grit", "Steel Bar", 1, 2)],
          fuels: ["Coal", "Charcoal"],
          couplable: !0
        },
        "Electric Drill": {
          kind: "Electric Drill",
          opMs: 2e3,
          inputSlot: null,
          fuelSlot: null,
          outputSlots: [0, 1, 2],
          recipes: [],
          powerPerOp: 16
        },
        Assembler: {
          kind: "Assembler",
          opMs: 6e3,
          inputSlot: null,
          inputSlots: [0, 1, 2, 3],
          fuelSlot: null,
          outputSlots: [4, 5, 6],
          recipes: [],
          powerPerOp: 48,
          bench: null
        },
        "Tree Cutter": {
          kind: "Tree Cutter",
          opMs: 4e3,
          inputSlot: null,
          fuelSlot: 0,
          outputSlots: [1, 2, 3],
          recipes: [],
          treeCutter: !0
        },
        "Volt Engine": {
          kind: "Volt Engine",
          opMs: 4e3,
          inputSlot: null,
          fuelSlot: 0,
          outputSlots: [],
          recipes: [],
          fuels: ["Voltite Cell"],
          powerMade: 400
        },
        "Deep Drill": {
          kind: "Deep Drill",
          opMs: 1e3,
          inputSlot: null,
          fuelSlot: null,
          outputSlots: [0, 1, 2],
          recipes: [],
          powerPerOp: 24
        },
        "Shatter Mill": {
          kind: "Shatter Mill",
          opMs: 1e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [Qr("Raw Iron", "Iron Grit", 3, 1, {
            item: "Gold Grit",
            chance: .05
          }), Qr("Raw Copper", "Copper Grit", 3, 1, {
            item: "Iron Grit",
            chance: .1
          }), Qr("Raw Gold", "Gold Grit", 3), Qr("Raw Voltite", "Voltite Dust", 3), Qr("Messy Stone", "Sand", 2), Qr("Gravel", "Sand", 2), Qr("Moonstone", "Moonstone Dust", 6), Qr("Raw Uranium", "Uranium Grit", 3), wr("Mossy Messy Stone", "Sand", 2), ...hr],
          powerPerOp: 24
        },
        "Sky Tap": {
          kind: "Sky Tap",
          opMs: 12e3,
          inputSlot: null,
          fuelSlot: null,
          outputSlots: [0, 1, 2],
          recipes: [],
          powerPerOp: 72,
          table: Ur
        },
        "Crystal Vat": {
          kind: "Crystal Vat",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [Qr("Coal", "Diamond", 1, 24), Qr("Voltite Dust", "Moonstone", 1, 12)],
          powerPerOp: 1200
        },
        Recycler: {
          kind: "Recycler",
          opMs: 6e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [],
          powerPerOp: 48,
          recycles: !0
        },
        "Crop Harvester": {
          kind: "Crop Harvester",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [],
          powerPerOp: 16,
          field: !0
        },
        "Mob Farm": {
          kind: "Mob Farm",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3, 4, 5, 6],
          recipes: [],
          powerPerOp: 240,
          mobFarm: !0
        },
        ...gr.k
      },
      jr = {
        Crusher: [Qr("Spent Pellet", "Glow Dust"), Qr("Wheat Seeds", "Biomass"), Qr("Wheat", "Biomass"), Qr("Dead Bush", "Biomass"), Qr("Dusk Moss", "Biomass"), Qr("Rotten Flesh", "Biomass"), Qr("Bone", "Biomass", 2)],
        "Shatter Mill": [Qr("Spent Pellet", "Glow Dust"), Qr("Wheat Seeds", "Biomass"), Qr("Wheat", "Biomass"), Qr("Dead Bush", "Biomass"), Qr("Dusk Moss", "Biomass"), Qr("Rotten Flesh", "Biomass"), Qr("Bone", "Biomass", 2), ...zt.Cc.map((tt => Qr(tt, "Biomass")))],
        Smelter: [Qr("Biomass", "Fertiliser", 2)],
        Press: [Qr("Coal", "Graphite", 1, 4)]
      },
      Pr = "Power Coupler",
      cr = "Advanced Coupler",
      br = "Nova Coupler",
      mr = [{
        item: Pr,
        level: 1,
        divisor: 2,
        powerPerS: 8
      }, {
        item: cr,
        level: 2,
        divisor: 4,
        powerPerS: 32
      }, {
        item: br,
        level: 3,
        divisor: 8,
        powerPerS: 128
      }];
    const yr = new Map;

    function Fr(tt) {
      var rt, Bt;
      return null !== (rt = null !== (Bt = tt.fuelSlot) && void 0 !== Bt ? Bt : tt.couplerSlot) && void 0 !== rt ? rt : null
    }

    function pr(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!tt.couplable) throw new Error(`${tt.kind} takes no Power Coupler`);
      let Bt = yr.get(tt);
      Bt || (Bt = [], yr.set(tt, Bt));
      let kt = Bt[rt];
      if (!kt) {
        var St;
        const {
          divisor: Nt,
          powerPerS: gt
        } = mr[rt - 1], Lt = tt.opMs / Nt, Yt = void 0 !== tt.fluidMade || void 0 !== tt.cryoMade ? tt.powerPerOp : gt * Lt / 1e3;
        kt = {
          ...tt,
          fuelSlot: null,
          couplerSlot: null !== (St = Fr(tt)) && void 0 !== St ? St : void 0,
          opMs: Lt,
          powerPerOp: Yt,
          coupled: !0
        }, rt > 1 && (kt = {
          ...kt,
          couplerLevel: rt
        }), Bt[rt] = kt
      }
      return kt
    }
    const ar = new Map;
    const sr = new Map;

    function Cr(tt, rt) {
      if (null === rt || (Bt = rt, !Wr.includes(Bt))) return tt;
      var Bt;
      let kt = sr.get(rt);
      return kt || (kt = {
        ...tt,
        recipes: [fr(rt)]
      }, sr.set(rt, kt)), kt
    }

    function Vr(tt) {
      return !0 === tt.synth
    }
    const Tr = (tt, rt, Bt, kt) => ({
        output: tt,
        outputAmount: rt,
        tier: Bt,
        inputs: kt.map((tt => {
          let [rt, Bt] = tt;
          return {
            item: rt,
            amount: Bt
          }
        }))
      }),
      ur = Object.fromEntries([Tr("Conveyor Belt", 4, 1, [
        ["Iron Bar", 2]
      ]), Tr("Motor", 1, 2, [
        ["Iron Plate", 2],
        ["Copper Wire", 6],
        ["Iron Bar", 1]
      ]), Tr("Splitter", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), Tr("Logic Board", 1, 3, [
        ["Gold Plate", 1],
        ["Copper Wire", 6],
        ["Glass", 1]
      ]), Tr("Machine Hull", 1, 3, [
        ["Steel Bar", 4],
        ["Iron Plate", 2]
      ]), Tr("Power Coupler", 1, 3, [
        ["Logic Board", 1],
        ["Copper Wire", 4],
        ["Iron Plate", 2]
      ]), Tr("Sorting Gate", 2, 3, [
        ["Iron Plate", 2],
        ["Copper Wire", 4]
      ]), Tr("Belt Loader", 1, 3, [
        ["Iron Plate", 2],
        ["Motor", 1]
      ]), Tr("Voltite Cell", 1, 4, [
        ["Voltite Dust", 2],
        ["Steel Bar", 1],
        ["Copper Wire", 4]
      ]), Tr("Fast Belt", 4, 4, [
        ["Conveyor Belt", 4],
        ["Motor", 1],
        ["Steel Bar", 1]
      ]), Tr("Star Alloy", 1, 5, [
        ["Moonstone Dust", 1],
        ["Steel Bar", 2],
        ["Voltite Cell", 1]
      ]), Tr("Starframe", 1, 10, [
        ["Star Alloy", 4],
        ["Machine Hull", 2]
      ]), Tr("Comet Core", 1, 5, [
        ["Comet Shard", 8]
      ]), Tr("Belt Lift", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 2]
      ]), Tr("Belt Drop", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), Tr("Belt Tunnel", 2, 6, [
        ["Conveyor Belt", 2],
        ["Steel Bar", 4],
        ["Machine Hull", 1]
      ]), Tr("Fluid Pipe", 8, 11, [
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), Tr("Fluid Tank", 1, 11, [
        ["Glass", 4],
        ["Iron Plate", 2],
        ["Steel Bar", 1]
      ]), Tr("Heat Exchanger", 1, 11, [
        ["Copper Wire", 4],
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), Tr("Containment Plate", 2, 11, [
        ["Steel Bar", 2],
        ["Star Alloy", 1]
      ]), Tr("Focus Lens", 1, 14, [
        ["Diamond", 3],
        ["Moonstone", 2],
        ["Glass", 2],
        ["Glow Dust", 1]
      ]), Tr("Graphite Block", 1, 12, [
        ["Graphite", 4]
      ]), Tr("Fuel Rod", 1, 12, [
        ["Uranium Pellet", 1],
        ["Graphite", 1],
        ["Steel Bar", 2]
      ]), Tr("Coolant Channel", 1, 12, [
        ["Heat Exchanger", 1],
        ["Steel Bar", 1]
      ]), Tr("Reactor Frame", 4, 12, [
        ["Containment Plate", 1],
        ["Steel Bar", 1]
      ]), Tr("Reactor Glass", 4, 12, [
        ["Glass", 2],
        ["Steel Bar", 1]
      ]), Tr("Reactor Port", 1, 12, [
        ["Containment Plate", 2],
        ["Motor", 1],
        ["Logic Board", 1]
      ]), Tr("Battery Cell", 1, 11, [
        ["Voltite Cell", 1],
        ["Containment Plate", 1],
        ["Logic Board", 1]
      ]), Tr("Advanced Coupler", 1, 13, [
        ["Power Coupler", 1],
        ["Star Alloy", 1],
        ["Logic Board", 2]
      ]), Tr("Nova Coupler", 1, 15, [
        ["Nova Matter", 1],
        ["Star Alloy", 2],
        ["Logic Board", 1]
      ])].map((tt => [tt.output, tt]))),
      Jr = new Map;

    function Ar(tt, rt) {
      let Bt = Or[tt];
      if (rt.atomic && (Bt = function(tt) {
          const rt = jr[tt.kind];
          if (!rt) return tt;
          let Bt = ar.get(tt.kind);
          if (!Bt) {
            const kt = new Set(rt.map((tt => tt.input))),
              St = tt.recipes.filter((tt => !kt.has(tt.input)));
            Bt = {
              ...tt,
              recipes: [...St, ...rt]
            }, ar.set(tt.kind, Bt)
          }
          return Bt
        }(Bt)), Bt.synth) return Cr(Bt, rt.taught);
      if (rt.coupled && Bt.couplable) return pr(Bt, rt.level);
      const kt = Bt.inputSlots && null !== rt.taught ? ur[rt.taught] : void 0;
      if (!kt) return Bt;
      const St = `${tt}|${kt.output}`;
      let Nt = Jr.get(St);
      return Nt || (Nt = {
        ...Bt,
        bench: kt
      }, Jr.set(St, Nt)), Nt
    }
    const qr = ["Diamond", "Moonstone"];

    function zr(tt) {
      return new Set(tt.flatMap((tt => tt.bonus ? [tt.output, tt.bonus.item] : [tt.output])).filter((tt => !qr.includes(tt))))
    }
    const lr = Object.values(Or).flatMap((tt => tt.recipes));
    zr(lr.filter((tt => !0 !== tt.nuclear))), zr([...lr.filter((tt => !0 === tt.nuclear)), ...Object.values(jr).flat()]);

    function or(tt) {
      return null === tt.inputSlot && void 0 === tt.inputSlots && void 0 === tt.powerMade && void 0 === tt.fluidMade && !tt.treeCutter && void 0 === tt.table
    }

    function er(tt) {
      return !0 === tt.treeCutter
    }
    const Hr = ["Voltite Cell"];

    function vr(tt) {
      var rt, Bt;
      return null !== (rt = null === (Bt = tt.fuels) || void 0 === Bt ? void 0 : Bt.some((tt => Hr.includes(tt)))) && void 0 !== rt && rt
    }
    const Ir = {
        Coal: 32e3,
        Charcoal: 32e3,
        ...Object.fromEntries(zt.Cc.map((tt => [tt, 8e3]))),
        ...Object.fromEntries(zt.Rc.map((tt => [tt, 2e3]))),
        "Voltite Cell": 12e4
      },
      Gr = {
        "Coal Deposit": "Coal",
        "Iron Deposit": "Raw Iron",
        "Stone Deposit": "Messy Stone",
        "Copper Deposit": "Raw Copper",
        "Gold Deposit": "Raw Gold",
        "Voltite Deposit": "Raw Voltite",
        "Uranium Deposit": "Raw Uranium"
      },
      Rr = {
        "Uranium Deposit": 4e3
      };

    function Er(tt) {
      var rt;
      return null !== (rt = Object.keys(Gr).find((rt => Gr[rt] === tt))) && void 0 !== rt ? rt : null
    }

    function tB(tt) {
      return Kr.includes(tt)
    }

    function rB(tt) {
      return !0 !== tt.nuclear || Lt()
    }
    var BB = Bt(471);
    var kB = Bt(10065),
      SB = Bt(10004),
      NB = Bt(10076),
      gB = Bt(10059);
    const LB = "Reactor Controller",
      YB = "Reactor Port",
      DB = "Battery Cell",
      dB = ["fuel", "water", "waste"],
      xB = {
        fuel: YB,
        water: "Reactor Port|meta|rot1|Water",
        waste: "Reactor Port|meta|rot1|Waste"
      },
      nB = {
        1: [0, 0, 1],
        2: [1, 0, 0],
        3: [0, 0, -1],
        4: [-1, 0, 0]
      },
      UB = {
        reactor: {
          min: 4,
          max: 12
        },
        battery: {
          min: 2,
          max: 12
        }
      },
      MB = "Reactor Frame",
      iB = "Reactor Glass",
      WB = {
        edge: [MB],
        cap: [iB, YB],
        wall: [iB, YB],
        inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
        ctrl: [LB]
      },
      fB = {
        edge: [DB],
        cap: [DB],
        wall: [DB],
        inside: [DB],
        ctrl: [DB]
      },
      KB = ["edge", "cap", "wall", "inside"],
      ZB = ["Reactor Slag"];

    function XB(tt) {
      return ZB.includes(QB(tt))
    }

    function QB(tt) {
      const rt = tt.indexOf("|");
      return rt < 0 ? tt : tt.slice(0, rt)
    }

    function wB(tt) {
      return QB(tt) === LB ? "reactor" : null
    }

    function hB(tt) {
      return QB(tt) !== YB ? null : tt.endsWith("|Water") ? "water" : tt.endsWith("|Waste") ? "waste" : "fuel"
    }

    function OB(tt) {
      const rt = hB(tt);
      return null === rt ? null : cB(xB[dB[(dB.indexOf(rt) + 1) % dB.length]], function(tt) {
        return tt.includes(jB)
      }(tt))
    }
    const jB = "|meta|rot1|Formed",
      PB = new Set([MB, iB, YB]);

    function cB(tt, rt) {
      var Bt;
      const kt = QB(tt);
      if (!PB.has(kt)) return tt;
      if (kt !== YB) return rt ? kt + jB : kt;
      const St = null !== (Bt = hB(tt)) && void 0 !== Bt ? Bt : "fuel";
      return rt ? "fuel" === St ? kt + jB : `${kt}${jB}|${"water"===St?"Water":"Waste"}` : xB[St]
    }

    function bB(tt, rt) {
      const Bt = HB(tt, rt);
      if ("Air" === Bt) return !1;
      const kt = "reactor" === tt ? WB : fB;
      return KB.some((tt => kt[tt].includes(Bt))) || "reactor" === tt && ZB.includes(Bt)
    }

    function mB(tt) {
      return UB[tt]
    }

    function yB(tt) {
      var rt;
      return null !== (rt = nB[tt]) && void 0 !== rt ? rt : nB[1]
    }

    function FB(tt) {
      const [rt, , Bt] = yB(tt);
      return [Bt, 0, -rt]
    }

    function pB(tt, rt, Bt, kt, St, Nt) {
      return {
        ctrl: [tt[0], tt[1], tt[2]],
        rot: nB[rt] ? rt : 1,
        w: Bt,
        h: kt,
        d: St,
        cu: Nt[0],
        cv: Nt[1]
      }
    }

    function aB(tt, rt) {
      return "reactor" === tt ? [Math.floor((rt - 1) / 2), 0] : [0, 0]
    }

    function sB(tt, rt, Bt, kt, St) {
      let Nt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : tt.rot;
      if (Bt === tt.w && kt === tt.h && St === tt.d && Nt === tt.rot) return tt;
      const [gt] = aB(rt, tt.w);
      if (tt.cu === gt && tt.cv <= 1) return pB(tt.ctrl, Nt, Bt, kt, St, aB(rt, Bt));
      const Lt = (tt, rt) => Math.max(1, Math.min(rt, tt));
      return pB(tt.ctrl, Nt, Bt, kt, St, [Lt(tt.cu, Bt - 2), 0 === tt.cv ? 0 : Lt(tt.cv, kt - 2)])
    }
    const CB = 11,
      VB = 2 * CB + 1;
    new Uint8Array(VB * VB * VB);

    function TB(tt) {
      return tt.w * tt.h * tt.d
    }

    function uB(tt) {
      const rt = FB(tt.rot);
      return [tt.ctrl[0] - rt[0] * tt.cu, tt.ctrl[1] - tt.cv, tt.ctrl[2] - rt[2] * tt.cu]
    }

    function JB(tt) {
      return tt.cv * tt.d * tt.w + tt.cu
    }

    function AB(tt, rt) {
      const Bt = rt % tt.w,
        kt = Math.floor(rt / tt.w) % tt.d;
      return [Bt, Math.floor(rt / (tt.w * tt.d)), kt]
    }

    function qB(tt, rt) {
      const [Bt, kt, St] = AB(tt, rt), Nt = uB(tt), gt = yB(tt.rot), Lt = FB(tt.rot);
      return [Nt[0] + Lt[0] * Bt - gt[0] * St, Nt[1] + kt, Nt[2] + Lt[2] * Bt - gt[2] * St]
    }

    function zB(tt, rt) {
      const Bt = uB(tt),
        kt = yB(tt.rot),
        St = FB(tt.rot),
        Nt = rt[0] - Bt[0],
        gt = rt[2] - Bt[2],
        Lt = Nt * St[0] + gt * St[2],
        Yt = -(Nt * kt[0] + gt * kt[2]),
        Dt = rt[1] - Bt[1];
      return Lt < 0 || Lt >= tt.w || Dt < 0 || Dt >= tt.h || Yt < 0 || Yt >= tt.d ? -1 : (Dt * tt.d + Yt) * tt.w + Lt
    }

    function lB(tt, rt) {
      if (rt === JB(tt)) return "ctrl";
      const [Bt, kt, St] = AB(tt, rt), Nt = 0 === kt || kt === tt.h - 1, gt = Number(0 === Bt || Bt === tt.w - 1) + Number(Nt) + Number(0 === St || St === tt.d - 1);
      return gt >= 2 ? "edge" : 1 === gt ? Nt ? "cap" : "wall" : "inside"
    }

    function oB(tt, rt) {
      const [Bt, kt, St] = AB(tt, rt);
      return 0 === Bt || Bt === tt.w - 1 || 0 === kt || kt === tt.h - 1 || 0 === St || St === tt.d - 1 ? -1 : ((kt - 1) * (tt.d - 2) + (St - 1)) * (tt.w - 2) + (Bt - 1)
    }

    function eB(tt, rt) {
      const Bt = tt.w - 2,
        kt = tt.d - 2,
        St = rt % Bt + 1,
        Nt = Math.floor(rt / Bt) % kt + 1;
      return ((Math.floor(rt / (Bt * kt)) + 1) * tt.d + Nt) * tt.w + St
    }

    function HB(tt, rt) {
      const Bt = QB(rt);
      return "reactor" === tt && Bt === LB ? MB : Bt
    }

    function vB(tt, rt, Bt) {
      const kt = "ctrl" === rt ? QB(Bt) : HB(tt, Bt);
      return ("reactor" === tt ? WB : fB)[rt].includes(kt) ? "ok" : "Air" === kt ? "missing" : bB(tt, Bt) ? "wrong" : "blocked"
    }

    function IB(tt, rt) {
      return "battery" === tt ? DB : "inside" === rt ? null : function(tt, rt) {
        if ("inside" === rt || "ctrl" === rt || "battery" === tt) return null;
        return "edge" === rt ? MB : iB
      }(tt, rt)
    }
    const GB = {
        LASER_DRAW: 5e3,
        FOCUS_BY_LASERS: [0, 1e3, 2500, 5e3, 8e3],
        NOVA_FOCUS: 48e4,
        NOVA_SA: 16,
        NOVA_GD: 4,
        SA_CAP: 128,
        GD_CAP: 32,
        OUT_CAP: 16,
        MIN_SPOTS: 2,
        LASER_D: 3,
        RESERVE_MIN: 8e3,
        RESERVE_CAP_SHARE: .5,
        SHORT_BACKOFF_MS: 5e3,
        BEAM_OFF_MS: 7e3,
        HIT_MS: 250,
        HIT_HP: 10,
        WARN_CLEAR_MS: 1e4,
        GHOST_REACH: 12,
        MAX_PER_ISLAND: 8
      },
      RB = "Collider",
      EB = "Laser",
      tk = "Star Alloy",
      rk = "Glow Dust",
      Bk = [RB, "_Collider Focus"];

    function kk(tt) {
      return Bk.indexOf(QB(tt))
    }

    function Sk(tt) {
      return QB(tt) === EB
    }

    function Nk(tt) {
      return [
        [tt[0], tt[1], tt[2]],
        [tt[0], tt[1] + 1, tt[2]]
      ]
    }
    const gk = [
      [0, 0, -1],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0]
    ];

    function Lk(tt, rt, Bt) {
      const kt = gk[rt];
      return [tt[0] + kt[0] * Bt, tt[1], tt[2] + kt[2] * Bt]
    }

    function Yk(tt, rt) {
      if (rt[1] !== tt[1]) return null;
      const Bt = rt[0] - tt[0],
        kt = rt[2] - tt[2];
      if (0 !== Bt === (0 !== kt)) return null;
      const St = Math.abs(Bt + kt);
      if (St > GB.LASER_D) return null;
      return {
        dir: kt < 0 ? 0 : Bt > 0 ? 1 : kt > 0 ? 2 : 3,
        ud: St
      }
    }

    function Dk(tt, rt, Bt) {
      const kt = rt => Math.abs(tt[0] - rt[0]) <= 1 && Math.abs(tt[1] - rt[1]) <= 1;
      return kt(rt) || kt(Bt)
    }

    function dk(tt, rt) {
      return function(tt, rt, Bt, kt) {
        return [0, 1, 2, 3].map((St => {
          for (let Nt = 1; Nt <= GB.LASER_D; Nt++) {
            const gt = Lk(tt, St, Nt);
            if (Dk([gt[0], gt[2]], rt, Bt) || !kt(gt)) return !1
          }
          return !0
        }))
      }(Nk(tt)[1], rt.spawnXZ, rt.coreXZ, (tt => tt[1] >= kB.p && tt[1] < kB.p + kB.q && tt[0] >= rt.minXZ[0] && tt[0] <= rt.maxXZ[0] && tt[2] >= rt.minXZ[1] && tt[2] <= rt.maxXZ[1]))
    }
    const xk = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];

    function nk(tt) {
      return Math.max(48 + 16 * tt, ft(tt).machineAllowance)
    }
    const Uk = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];

    function Mk(tt) {
      const rt = tt.split("|")[0];
      return Uk.includes(rt) ? "Solar Panel" : rt === NB.c ? "Fluid Pipe" : kk(rt) >= 0 ? "Collider" : (Bt = rt, xk.includes(Bt) ? rt : null);
      var Bt
    }
    const ik = "buildAFactory2Game:solarPanelDescription";
    const Wk = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];

    function fk(tt, rt) {
      var Bt;
      return null !== (Bt = Wk.find((Bt => {
        var kt;
        return (null !== (kt = tt.level(Bt)) && void 0 !== kt ? kt : 0) >= rt
      }))) && void 0 !== Bt ? Bt : null
    }
    const Kk = "buildAFactory2Game:";
    let Zk = null;
    const Xk = {
        Workbench: "lookWorkbench",
        Furnace: "lookFurnace",
        Chest: "lookChest",
        Stone: "lookStone",
        "Messy Stone": "lookMessyStone",
        Gravel: "lookGravel",
        Sand: "lookSand",
        "Tilled Soil": "lookTilledSoil",
        "Fertilised Soil": "lookFertilisedSoil",
        "Wheat Seeds": "lookWheatGrowing",
        Wheat: "lookWheatRipe",
        "Loot Chest": "lookRuinChest"
      },
      Qk = {
        "Mob Farm": "lookFarmEmpty",
        "Dense Silo": "lookDenseSilo",
        "Glow Lamp": "lookGlowLamp"
      },
      wk = {
        "Forge Hopper": "lookForgeHopperNuclear"
      },
      hk = {
        "Loot Chest": `${Kk}lookRuinChestName`
      };

    function Ok(tt, rt) {
      var Bt, kt, St;
      let Nt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rt;
      if ("Solar Panel" === Mk(rt)) return {
        name: (0, zt.qd)(tt.displayName("Solar Panel")),
        detail: ik,
        detailItem: null
      };
      const gt = rt.endsWith(" Ore"),
        Yt = (Zk ??= new Set([...Object.keys((0, SB.l)()), ...Object.keys((0, NB.r)())].map((tt => tt.split("|")[0]))), Zk).has(rt),
        Dt = gt || Yt ? null : function(tt) {
          var rt;
          return tt.endsWith(" Log") && !tt.startsWith("Barkless ") ? "lookLog" : tt.endsWith(" Sapling") ? "lookSapling" : tt.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (rt = Xk[tt]) && void 0 !== rt ? rt : null
        }(rt);
      if (!tt.isBlock(rt) || !gt && !Yt && null === Dt) return null;
      const dt = null !== (Bt = hk[rt]) && void 0 !== Bt ? Bt : (0, zt.Cb)(rt, null !== (kt = tt.displayName(Nt)) && void 0 !== kt ? kt : tt.displayName(rt));
      if (null !== Dt) return {
        name: dt,
        detail: `${Kk}${Dt}`,
        detailItem: null
      };
      const xt = null !== (St = Qk[rt]) && void 0 !== St ? St : Lt() ? wk[rt] : void 0;
      if (Yt && void 0 !== xt) return {
        name: dt,
        detail: `${Kk}${xt}`,
        detailItem: null
      };
      const nt = Gr[rt];
      if (void 0 !== nt) return {
        name: dt,
        detail: `${Kk}lookDeposit`,
        detailItem: (0, zt.Cb)(nt, tt.displayName(nt))
      };
      const Ut = tt.harvestLevel(rt);
      if (gt && "rock" === tt.harvestType(rt) && 0 !== Ut) {
        const rt = fk(tt, null !== Ut && void 0 !== Ut ? Ut : 0);
        if (rt === Wk[0]) return {
          name: dt,
          detail: `${Kk}lookAnyPickaxe`,
          detailItem: null
        };
        if (null !== rt) return {
          name: dt,
          detail: `${Kk}lookPickaxe`,
          detailItem: (0, zt.Cb)(rt, tt.displayName(rt))
        }
      }
      return {
        name: dt,
        detail: (0, zt.qd)(tt.description(rt)),
        detailItem: null
      }
    }

    function jk(tt) {
      return tt < kB.p - 24
    }
    const Pk = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);
    const ck = "Wrench",
      bk = "Nova Wrench";

    function mk(tt) {
      return tt === ck || tt === bk
    }
    const yk = [...kB.H, "Belt Lift", "Belt Drop"];
    const Fk = ["Belt Lift", "Belt Drop"],
      pk = {
        leftRight: "leftFront",
        leftFront: "frontRight",
        frontRight: null
      };

    function ak(tt) {
      return tt.split("|")[0]
    }

    function sk(tt) {
      const rt = /\|rot(\d)/.exec(tt);
      return rt ? Number(rt[1]) : 1
    }

    function Ck(tt) {
      return tt % 4 + 1
    }

    function Vk(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      return 1 === rt && "" === Bt ? tt : `${tt}|meta|rot${rt}${Bt}`
    }

    function Tk(tt) {
      return ak(tt) === kB.w ? (0, kB.O)(tt) ? "gateRight" : "gateLeft" : (0, kB.U)(tt)
    }

    function uk(tt) {
      const rt = ak(tt),
        Bt = sk(tt);
      if (kB.H.includes(rt)) return (0, kB.I)(rt, Ck(Bt), null);
      if (rt === kB.h) return (0, kB.Z)(Ck(Bt), (0, kB.R)(tt));
      if (rt === kB.x) {
        const kt = pk[(0, kB.U)(tt)];
        return null === kt ? Vk(rt, Ck(Bt)) : Vk(rt, Bt, kB.z[kt])
      }
      return rt === kB.w ? (0, kB.O)(tt) ? Vk(rt, Ck(Bt)) : Vk(rt, Bt, kB.l) : gB.b.includes(rt) && !Fk.includes(rt) || tB(rt) ? Vk(rt, Ck(Bt)) : null
    }

    function Jk(tt) {
      return gB.b.includes(tt) || tB(tt) || null !== Mk(tt)
    }

    function Ak(tt) {
      return "Solar Panel" === Mk(tt)
    }
    const qk = "buildAFactory2Game:",
      zk = {
        leftFront: `${qk}lookSplitDetail_leftFront`,
        frontRight: `${qk}lookSplitDetail_frontRight`,
        gateRight: `${qk}lookGateDetail_gateRight`
      };

    function lk(tt, rt) {
      var Bt;
      let kt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const St = Tk(tt),
        Nt = null === St ? null : `${qk}${St.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${St}`,
        gt = null === St ? null : null !== (Bt = zk[St]) && void 0 !== Bt ? Bt : null;
      if (mk(rt) && kt) {
        const Bt = ak(tt);
        return rt === bk && Lt() && function(tt) {
          return yk.includes(ak(tt))
        }(tt) ? {
          mode: Nt,
          detail: gt,
          next: `${qk}lookNovaWrenchRun`,
          nextState: null
        } : {
          mode: Nt,
          detail: gt,
          next: Jk(Bt) && !Ak(Bt) ? `${qk}lookWrenchPickUp` : null,
          nextState: null
        }
      }
      const Yt = mk(rt) ? uk(tt) : null;
      if (null === Yt) return {
        mode: Nt,
        detail: gt,
        next: null,
        nextState: null
      };
      const Dt = Tk(Yt);
      return null === Dt || sk(Yt) !== sk(tt) ? {
        mode: Nt,
        detail: gt,
        next: `${qk}lookWrenchTurn`,
        nextState: null
      } : {
        mode: Nt,
        detail: gt,
        next: `${qk}lookWrenchNext`,
        nextState: `${qk}lookWrenchState_${Dt}`
      }
    }
    const ek = ["running", "noFuel", "noInput", "outputFull", "noDeposit", "badInput", "noPower", "powerFull", "notTaught", "noTree", "treeGrowing", "noSky", "noCrops", "cropsGrowing", "fluidFull", "noWater", "noSpring", "allVoided", "noOutlet"];
    const Hk = "Arc Caster",
      vk = {
        Helmet: "Voltplate Helmet",
        Chestplate: "Voltplate Chestplate",
        Gauntlets: "Voltplate Gauntlets",
        Leggings: "Voltplate Leggings",
        Boots: "Voltplate Boots"
      },
      Ik = (Object.values(vk), "Jet Chestplate"),
      Gk = "Nova Jet Chestplate",
      Rk = {
        Helmet: "Nova Helmet",
        Chestplate: "Nova Chestplate",
        Gauntlets: "Nova Gauntlets",
        Leggings: "Nova Leggings",
        Boots: "Nova Boots"
      },
      Ek = Object.values(Rk);

    function tS(tt, rt, Bt) {
      return Math.min(function(tt) {
        return Lt() && xt(tt) >= 5 ? 20 : 10
      }(Bt), Math.floor(function(tt, rt) {
        return Math.max(0, tt) + (Lt() ? Math.max(0, rt) : 0)
      }(tt, rt) / 5))
    }

    function rS(tt, rt, Bt) {
      const kt = tS(rt, Bt, tt),
        St = xt(tt),
        Nt = (St >= 3 ? 55 : St >= 1 ? 50 : tt >= 8 ? 45 : 30) + kt,
        gt = Math.max(100 + kt, 2 * Nt);
      return {
        arcDamage: Nt,
        arcPierce: tt >= 7 ? 2 : 1,
        arcChain: tt >= 10,
        barrierMax: (St >= 4 ? 100 : St >= 2 ? 90 : tt >= 9 ? 80 : tt >= 6 ? 60 : 40) + 5 * kt,
        barrierRegenPerS: St >= 5 ? 20 : tt >= 9 ? 16 : 8,
        novaShieldMax: 150 + 5 * kt,
        novaShieldRegenPerS: 32,
        bladeDamage: gt,
        bladePunch: Math.round(.5 * gt),
        forgeRank: kt
      }
    }
    const BS = {
      6: "gearPerkStage1",
      7: "gearPerkStage2",
      8: "gearPerkStage3",
      9: "gearPerkStage4",
      10: "gearPerkStage5",
      11: "gearPerkAtomic1",
      12: "gearPerkAtomic2",
      13: "gearPerkAtomic3",
      14: "gearPerkAtomic4",
      15: "gearPerkAtomic5"
    };
    var kS = Bt(39358),
      SS = Bt(4461),
      NS = Bt(4453),
      gS = Bt(13),
      LS = Bt(2127),
      YS = Bt(1316),
      DS = Bt(1326),
      dS = Bt(1313),
      xS = Bt.n(dS);

    function nS(tt) {
      return !0 === tt.field
    }
    const US = new Set(["Iron Bar", "Copper Bar", "Gold Bar", "Steel Bar", "Iron Plate", "Motor", "Logic Board", "Relay Coil", "Machine Hull", "Voltite Cell", "Diamond", "Comet Core", "Fluid Tank", "Uranium Pellet", "Spent Pellet", "Plutonium Pellet", "Heat Exchanger", "Battery Cell", "Containment Plate", "Focus Lens", "Fuel Rod"]);

    function MS(tt) {
      return US.has(tt) ? `buildAFactory2Game:itemPlural_${(0,zt.md)(tt)}` : null
    }
    var iS = Bt(1452),
      WS = Bt(1815),
      fS = Bt(2755),
      KS = Bt(2532),
      ZS = Bt(1830),
      XS = Bt(42560),
      QS = Bt(19),
      wS = Bt(42551),
      hS = Bt(45343);
    const OS = "baf2QuestView",
      jS = "baf2PlayerY",
      PS = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
    class cS {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => {};
        this.requestBook = tt, this.view = {
          name: null,
          rows: [],
          reward: null,
          goal: null,
          pulse: 0,
          itemNames: {},
          side: null,
          sideCameUpAt: 0,
          tier: null,
          core: null,
          chapters: null,
          also: [],
          depth: null,
          tutorial: "on",
          tutorialKnown: !1
        }, this.pickedTutorial = null, this.pickSeq = 0, this.serverTutorial = "on", this.pickTimer = null, this.clearTimer = null, this.sidesSeen = new Set, this.playerY = null
      }
      get() {
        return this.view
      }
      set(tt, rt) {
        var Bt, kt, St, Nt, gt, Lt, Yt, Dt;
        const dt = JSON.stringify(tt.baf2QuestName) === JSON.stringify(this.view.name),
          xt = new Set(this.view.rows.filter((tt => tt.done)).map((tt => tt.id))),
          nt = new Set(this.view.rows.filter((tt => tt.justFinished)).map((tt => tt.id))),
          Ut = tt.baf2QuestSide,
          Mt = null !== Ut && !0 === tt.baf2QuestSideFocus;
        let it = !1,
          Wt = 0;
        const ft = tt.baf2QuestSteps.map((tt => {
            const rt = CS(tt, PS.has(tt[0]) ? tt[0] : "" + Wt++),
              Bt = dt && rt.done && !xt.has(rt.id);
            return rt.justFinished = Bt || dt && rt.done && nt.has(rt.id), it ||= Bt, rt
          })),
          Kt = sS(ft);
        Kt >= 0 && !Mt && (ft[Kt].current = !0);
        const Zt = !dt && null !== tt.baf2QuestName,
          Xt = JSON.stringify(Ut && [Ut[0], Ut[1]]),
          Qt = Xt === JSON.stringify(null !== (Bt = null === (kt = this.view.side) || void 0 === kt ? void 0 : kt.name) && void 0 !== Bt ? Bt : null),
          wt = null !== Ut && !this.sidesSeen.has(Xt);
        wt && this.sidesSeen.add(Xt), this.serverTutorial = null !== (St = tt.baf2QuestTutorial) && void 0 !== St ? St : "on", (null !== (Nt = tt.baf2QuestTutorialSeq) && void 0 !== Nt ? Nt : 0) >= this.pickSeq && this.endPick();
        const ht = !dt || !Qt || tt.baf2QuestTier !== this.view.tier;
        this.view = {
          name: tt.baf2QuestName,
          rows: ft,
          reward: tt.baf2QuestReward,
          goal: tt.baf2QuestGoal,
          pulse: this.view.pulse + (it || Zt ? 1 : 0),
          itemNames: rt,
          side: Ut && {
            name: [Ut[0], Ut[1]],
            row: {
              ...CS(Ut[2], "side"),
              current: Mt
            },
            goal: null !== (gt = Ut[3]) && void 0 !== gt ? gt : null
          },
          sideCameUpAt: wt ? Date.now() : this.view.sideCameUpAt,
          tier: tt.baf2QuestTier,
          core: tt.baf2QuestCore,
          chapters: this.view.chapters,
          also: null !== (Lt = tt.baf2QuestAlso) && void 0 !== Lt ? Lt : [],
          depth: null !== (Yt = tt.baf2QuestDepth) && void 0 !== Yt ? Yt : null,
          tutorial: null !== (Dt = this.pickedTutorial) && void 0 !== Dt ? Dt : this.serverTutorial,
          tutorialKnown: !0
        }, this.Fx(), it && this.scheduleClear(), ht && this.requestBook()
      }
      setTutorial(tt) {
        return this.endPick(), this.pickedTutorial = tt, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
          this.pickTimer = null, this.pickedTutorial = null, this.view = {
            ...this.view,
            tutorial: this.serverTutorial
          }, this.Fx()
        }), hS.e), this.view = {
          ...this.view,
          tutorial: tt
        }, this.Fx(), this.pickSeq
      }
      onPlayerY(tt) {
        const rt = Math.floor(tt);
        rt !== this.playerY && (this.playerY = rt, this.view.depth && QS.g.Fx(jS, rt))
      }
      lastPlayerY() {
        return this.playerY
      }
      setBook(tt) {
        this.view = {
          ...this.view,
          chapters: tt.baf2BookChapters
        }, this.Fx()
      }
      dispose() {
        this.stopClear(), this.endPick()
      }
      endPick() {
        this.pickedTutorial = null, null !== this.pickTimer && (clearTimeout(this.pickTimer), this.pickTimer = null)
      }
      stopClear() {
        null !== this.clearTimer && (clearTimeout(this.clearTimer), this.clearTimer = null)
      }
      scheduleClear() {
        this.stopClear(), this.clearTimer = setTimeout((() => {
          this.clearTimer = null, this.view = {
            ...this.view,
            rows: this.view.rows.map((tt => tt.justFinished ? {
              ...tt,
              justFinished: !1
            } : tt))
          }, this.Fx()
        }), 2400)
      }
      Fx() {
        QS.g.Fx(OS, this.view, !0)
      }
    }

    function bS(tt, rt) {
      return tt.sideCameUpAt > 0 && rt - tt.sideCameUpAt < 2400
    }

    function mS(tt) {
      return (null === tt.name || yS(tt)) && null === tt.side && null !== tt.chapters
    }

    function yS(tt) {
      var rt;
      return "quest_forgeOngoing" === (null === (rt = tt.name) || void 0 === rt ? void 0 : rt[0])
    }

    function FS(tt) {
      return tt.filter((tt => !PS.has(tt.key)))
    }

    function pS(tt) {
      return tt.key.startsWith("stepCraft")
    }

    function aS(tt, rt) {
      const Bt = new Set,
        kt = tt.side ? [...tt.rows, tt.side.row] : tt.rows;
      for (const Nt of kt)
        if (!Nt.done) {
          !Nt.item || rt && !pS(Nt) || Bt.add(Nt.item);
          for (const [tt, rt, kt] of null !== (St = Nt.chips) && void 0 !== St ? St : []) {
            var St;
            rt < kt && Bt.add(tt)
          }
        } return Bt
    }

    function sS(tt) {
      const rt = tt.findIndex((tt => !tt.done && !tt.away));
      return rt >= 0 ? rt : tt.findIndex((tt => !tt.done))
    }

    function CS(tt, rt) {
      let [Bt, kt, St, Nt, gt, Lt, Yt, Dt, dt, xt] = tt;
      return {
        id: rt,
        key: Bt,
        params: kt,
        item: St,
        amount: Nt,
        total: gt,
        done: Lt,
        chips: null !== Yt && void 0 !== Yt ? Yt : null,
        current: !1,
        away: !0 === Dt,
        madeFor: null !== dt && void 0 !== dt ? dt : [],
        also: null !== xt && void 0 !== xt ? xt : [],
        justFinished: !1
      }
    }
    const VS = "baf2QuestItems",
      TS = new Set;
    let uS = new Set,
      JS = null;

    function AS(tt) {
      var rt;
      const Bt = mt(tt.tutorial),
        kt = Bt ? aS(tt, !0) : TS;
      "inventory" === (null === (rt = YS.g.topDialog()) || void 0 === rt ? void 0 : rt.menu) ? (JS = null, (0, wS.m)(kt)) : JS = kt;
      const St = Bt ? aS(tt, !1) : TS;
      (0, XS.b)(St, uS) || (uS = St, QS.g.Fx(VS, uS))
    }

    function qS() {
      const tt = QS.g.subscribe(OS, AS),
        rt = QS.g.subscribe("appManagerUpdated|menuStack", (tt => {
          "inventory" === (0, DS.A)(tt) && (() => {
            if (JS) {
              const tt = JS;
              JS = null, (0, wS.m)(tt)
            }
          })()
        }));
      return () => {
        QS.g.unsubscribe(tt), QS.g.unsubscribe(rt)
      }
    }

    function zS() {
      return (0, ZS.c)(VS, (() => uS))
    }
    var lS = Bt(65343);
    const oS = [{
      item: "Relay Coil",
      amount: 1,
      weight: 25,
      fromTier: 1,
      untilTier: 2,
      prize: !0
    }, {
      item: "Iron Bar",
      amount: 4,
      weight: 12,
      fromTier: 1,
      later: {
        tier: 3,
        weight: 2
      }
    }, {
      item: "Copper Bar",
      amount: 4,
      weight: 14,
      fromTier: 1,
      later: {
        tier: 3,
        weight: 2
      }
    }, {
      item: "Copper Wire",
      amount: 6,
      weight: 12,
      fromTier: 2,
      later: {
        tier: 3,
        weight: 2
      }
    }, {
      item: "Iron Plate",
      amount: 3,
      weight: 12,
      fromTier: 2,
      later: {
        tier: 3,
        weight: 2
      }
    }, {
      item: "Gold Bar",
      amount: 2,
      weight: 10,
      fromTier: 2,
      later: {
        tier: 3,
        weight: 2
      }
    }, {
      item: "Motor",
      amount: 1,
      weight: 8,
      fromTier: 2,
      later: {
        tier: 3,
        weight: 2
      }
    }, {
      item: "Deposit Seed (Copper)",
      amount: 1,
      weight: 4,
      fromTier: 2,
      later: {
        tier: 3,
        weight: 6
      },
      prize: !0
    }, {
      item: "Steel Bar",
      amount: 2,
      weight: 2,
      fromTier: 3
    }, {
      item: "Logic Board",
      amount: 1,
      weight: 6,
      fromTier: 3
    }, {
      item: "Raw Voltite",
      amount: 2,
      weight: 10,
      fromTier: 3,
      later: {
        tier: 4,
        weight: 3
      }
    }, {
      item: "Machine Hull",
      amount: 1,
      weight: 4,
      fromTier: 3
    }, {
      item: "Diamond",
      amount: 1,
      weight: 6,
      fromTier: 3,
      prize: !0
    }, {
      item: "Deposit Seed (Gold)",
      amount: 1,
      weight: 6,
      fromTier: 3,
      prize: !0
    }, {
      item: "Deposit Seed (Voltite)",
      amount: 1,
      weight: 6,
      fromTier: 4,
      prize: !0
    }, {
      item: "Voltite Cell",
      amount: 1,
      weight: 4,
      fromTier: 4
    }, {
      item: "Dusk Moss",
      amount: 1,
      weight: 6,
      fromTier: 4,
      prize: !0
    }, {
      item: "Moonstone",
      amount: 1,
      weight: 12,
      fromTier: 4,
      later: {
        tier: 5,
        weight: 6
      },
      prize: !0
    }, {
      item: "Comet Shard",
      amount: 2,
      weight: 12,
      fromTier: 5,
      prize: !0
    }];

    function eS(tt, rt) {
      return [`Deposit Seed (${tt})`, {
        item: Gr[`${tt} Deposit`],
        amount: rt
      }]
    }
    const HS = Object.fromEntries([eS("Coal", 8), eS("Iron", 8), eS("Copper", 8), eS("Gold", 6), eS("Voltite", 4), eS("Uranium", 4)]),
      vS = "Relay Coil",
      IS = new Map;

    function GS(tt) {
      let rt = IS.get(tt);
      if (!rt) {
        const Bt = Math.max(1, tt);
        rt = oS.filter((tt => {
          var rt;
          return Bt >= tt.fromTier && Bt <= (null !== (rt = tt.untilTier) && void 0 !== rt ? rt : 1 / 0)
        })).map((tt => tt.later && Bt >= tt.later.tier ? {
          ...tt,
          weight: tt.later.weight
        } : tt)), IS.set(tt, rt)
      }
      return rt
    }

    function RS(tt) {
      return GS(tt).some((tt => {
        let {
          item: rt
        } = tt;
        return rt === vS
      }))
    }

    function ES(tt, rt) {
      var Bt, kt;
      const St = null !== (Bt = null === (kt = oS.find((rt => rt.item === tt))) || void 0 === kt ? void 0 : kt.amount) && void 0 !== Bt ? Bt : 1;
      return rt && tt === vS ? 2 * St : St
    }

    function tN(tt) {
      return tt.startsWith("Deposit Seed (")
    }

    function rN(tt, rt) {
      const Bt = GS(tt);
      return rt ? Bt.filter((tt => rt(tt.item))) : Bt
    }

    function BN(tt) {
      return tt.reduce(((tt, rt) => tt + rt.weight), 0)
    }

    function kN(tt, rt) {
      const Bt = rN(tt, rt),
        kt = BN(Bt);
      return Bt.map((tt => ({
        find: tt,
        chance: tt.weight / kt
      })))
    }
    const SN = 6e4,
      NN = new Intl.NumberFormat("en-US");

    function gN(tt, rt) {
      const Bt = tt >= 10 ? Math.round(tt) : Math.round(10 * tt) / 10;
      return 0 === Bt ? "0" : `${rt}${NN.format(Bt)}`
    }

    function LN(tt) {
      return tt < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? NN.format(tt) : tt < 1e6 ? `${tt<1e5?Math.floor(tt/100)/10:Math.floor(tt/1e3)}k` : Math.floor(tt / 1e5) / 10 + "M"
    }

    function YN(tt) {
      return tt < 0 ? "\u2212" + -tt : String(tt)
    }

    function DN(tt, rt) {
      const Bt = Math.max(1, Math.round(rt));
      if (Bt < 60) return tt("buildAFactory2Game:durationSeconds", {
        seconds: String(Bt)
      });
      const kt = Math.round(Bt / 60);
      if (kt < 60) return tt("buildAFactory2Game:durationMinutes", {
        minutes: String(kt)
      });
      const St = String(Math.floor(kt / 60));
      return kt % 60 === 0 ? tt("buildAFactory2Game:durationWholeHours", {
        hours: St
      }) : tt("buildAFactory2Game:durationHours", {
        hours: St,
        minutes: String(kt % 60)
      })
    }
    var dN = Bt(65346),
      xN = Bt(1338);

    function nN(tt, rt) {
      return null !== tt && tt > rt + 1
    }

    function UN(tt) {
      const rt = 100 * tt;
      return String(rt <= 0 || rt >= 1 ? Math.round(rt) : Math.max(.1, Math.round(10 * rt) / 10))
    }

    function MN(tt) {
      let {
        item: rt,
        amount: Bt
      } = tt;
      return (0, xN.jsxs)("span", {
        className: "Baf2RecipeItem",
        children: [(0, xN.jsx)("span", {
          className: "Baf2RecipeIcon",
          children: (0, xN.jsx)(fS.e, {
            itemName: rt,
            amount: 0
          })
        }), Bt > 1 && (0, xN.jsxs)("span", {
          className: "Baf2RecipeAmount",
          children: ["\xd7", Bt]
        })]
      })
    }

    function iN(tt) {
      let {
        label: rt,
        names: Bt
      } = tt;
      const [St, Nt] = (0, kt.useState)(!1), gt = Bt.join(" / ");
      return (0, xN.jsxs)(xN.Fragment, {
        children: [(0, xN.jsx)("button", {
          type: "button",
          className: "Baf2RecipeMore",
          title: gt,
          "aria-expanded": St,
          onClick: () => {
            Nt(!St)
          },
          children: rt
        }), St && (0, xN.jsx)("span", {
          className: "Baf2RecipeAlts",
          children: gt
        })]
      })
    }

    function WN(tt) {
      let {
        tier: rt
      } = tt;
      const {
        t: Bt
      } = (0, iS.B)(), {
        key: kt,
        params: St
      } = Ut(rt, {
        tier: "recipeLockedTier",
        stage: "recipeLockedStage",
        atomic: "recipeLockedAtomic"
      }), Nt = Bt(`buildAFactory2Game:${kt}`, St);
      return (0, xN.jsxs)("span", {
        className: "Baf2TierTag Baf2RecipeLock",
        children: [(0, xN.jsx)(WS.b, {
          name: "lock"
        }), Nt]
      })
    }
    const fN = (0, kt.createContext)(null);

    function KN() {
      const {
        t: tt
      } = (0, iS.B)(), rt = (0, kt.useContext)(fN);
      return (0, kt.useEffect)((() => null === rt || void 0 === rt ? void 0 : rt()), [rt]), (0, xN.jsx)("span", {
        className: "Baf2RecipeQuest",
        role: "img",
        title: tt("buildAFactory2Game:recipeForQuest"),
        "aria-label": tt("buildAFactory2Game:recipeForQuest"),
        children: "!"
      })
    }

    function ZN(tt) {
      let {
        title: rt,
        count: Bt,
        children: St,
        startOpen: Nt = !0
      } = tt;
      const {
        t: gt
      } = (0, iS.B)(), [Lt, Yt] = (0, kt.useState)((() => Nt && !(0, dN.b)())), [Dt, dt] = (0, kt.useState)(0), xt = (0, kt.useCallback)((() => (dt((tt => tt + 1)), () => {
        dt((tt => tt - 1))
      })), []);
      return (0, xN.jsxs)("div", {
        className: xS()("Baf2Recipes", {
          Open: Lt
        }),
        children: [(0, xN.jsxs)("button", {
          type: "button",
          className: "Baf2RecipesToggle SmallTextBold",
          onClick: () => {
            Yt(!Lt)
          },
          "aria-expanded": Lt,
          children: [gt("buildAFactory2Game:recipesToggle", {
            title: rt,
            count: String(Bt)
          }), (0, xN.jsx)("span", {
            className: "Baf2RecipesChevron",
            children: Lt ? "\u25be" : "\u25b8"
          })]
        }), Lt && (0, xN.jsxs)(fN.Provider, {
          value: xt,
          children: [(0, xN.jsx)("ul", {
            className: "Baf2RecipeList",
            children: St
          }), Dt > 0 && (0, xN.jsxs)("div", {
            className: "Baf2RecipeQuestNote",
            children: [(0, xN.jsx)("span", {
              className: "Baf2RecipeQuest",
              "aria-hidden": "true",
              children: "!"
            }), gt("buildAFactory2Game:recipeForQuest")]
          })]
        })]
      })
    }
    const XN = "buildAFactory2Game:",
      QN = new Set(["Coal Deposit", "Iron Deposit", "Stone Deposit"]);
    const wN = {
        "Moonstone Dust": "Star Alloy",
        Fertiliser: "Crop Harvester"
      },
      hN = {
        "Uranium Grit": Nt,
        "Raw Uranium": Nt
      };

    function ON(tt) {
      var rt;
      return null !== (rt = hN[tt]) && void 0 !== rt ? rt : Math.max(Sr(tt), wN[tt] ? Sr(wN[tt]) : 1, function(tt) {
        const rt = St.findIndex((rt => rt.cost.some((rt => rt.item === tt))));
        return rt > Nt ? rt : 1
      }(tt))
    }

    function jN(tt, rt) {
      return PN(rt) ? ON(rt) : function(tt) {
        if (QN.has(tt)) return 1;
        const rt = St.findIndex((rt => rt.newDeposits.some((rt => {
          let {
            block: Bt
          } = rt;
          return Bt === tt
        }))));
        return rt < 0 ? 1 : rt + 1
      }(tt)
    }

    function PN(tt) {
      return tt in hN || xt(ON(tt)) > 0
    }

    function cN(tt, rt) {
      return Ar(tt, {
        coupled: !1,
        taught: null,
        atomic: Lt() && rt >= 11
      }).recipes
    }

    function bN(tt, rt) {
      const Bt = nt(tt, rt, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xt(tt) > 0);
      return "open" === Bt || "locked" === Bt
    }

    function mN(tt, rt) {
      return tt.map(((tt, Bt) => ({
        value: tt,
        idx: Bt,
        tier: rt(tt)
      }))).sort(((tt, rt) => tt.tier - rt.tier || tt.idx - rt.idx)).map((tt => {
        let {
          value: rt
        } = tt;
        return rt
      }))
    }

    function yN(tt, rt, Bt) {
      const kt = nt(tt, rt);
      if ("hidden" === kt || "open" === kt) return null;
      if ("teaser" === kt) return {
        tag: {
          translationKey: `${XN}${Bt?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
        },
        reason: {
          translationKey: `${XN}recipeLockedAtomicTeaser`
        },
        hideIngredients: !0
      };
      const St = Ut(tt, {
          tier: Bt ? "craftLockTierShort" : "craftLockTier",
          stage: "craftLockStage",
          atomic: "craftLockAtomic"
        }),
        Nt = Ut(tt, {
          tier: "recipeLockedTier",
          stage: "recipeLockedStage",
          atomic: "recipeLockedAtomic"
        });
      return {
        tag: {
          translationKey: `${XN}${St.key}`,
          params: St.params
        },
        reason: {
          translationKey: `${XN}${Nt.key}`,
          params: Nt.params
        }
      }
    }

    function FN(tt) {
      return !tN(tt)
    }

    function pN(tt) {
      let {
        seconds: rt
      } = tt;
      const {
        t: Bt
      } = (0, iS.B)();
      return (0, xN.jsx)(ZN, {
        title: Bt("buildAFactory2Game:recipesCuts", {
          seconds: rt
        }),
        count: 1,
        children: (0, xN.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, xN.jsx)(MN, {
            item: "Maple Sapling",
            amount: 1
          }), (0, xN.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, xN.jsx)(MN, {
            item: "Maple Log",
            amount: 1
          }), (0, xN.jsx)("span", {
            className: "Baf2RecipeName",
            children: Bt("buildAFactory2Game:recipeAnyTree")
          })]
        })
      })
    }

    function aN(tt) {
      let {
        fertilised: rt
      } = tt;
      const {
        t: Bt
      } = (0, iS.B)();
      return (0, xN.jsxs)(ZN, {
        title: Bt("buildAFactory2Game:recipesHarvests"),
        count: 2,
        children: [(0, xN.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, xN.jsx)(MN, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, xN.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, xN.jsx)(MN, {
            item: "Wheat",
            amount: 1
          }), (0, xN.jsx)(MN, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, xN.jsx)("span", {
            className: "Baf2RecipeName",
            children: Bt("buildAFactory2Game:recipeField")
          })]
        }), (0, xN.jsxs)("li", {
          className: xS()("Baf2Recipe", {
            InUse: rt
          }),
          children: [(0, xN.jsx)(MN, {
            item: "Fertiliser",
            amount: 1
          }), (0, xN.jsx)("span", {
            className: "Baf2RecipeName",
            children: Bt("buildAFactory2Game:recipeFieldFertiliser")
          })]
        })]
      })
    }

    function sN(tt) {
      let {
        tier: rt,
        seconds: Bt
      } = tt;
      const {
        t: kt
      } = (0, iS.B)(), St = function(tt) {
        return tt >= 5 ? Mr : Ur
      }(rt);
      return (0, xN.jsx)(ZN, {
        title: kt("buildAFactory2Game:recipesBringsUp", {
          seconds: Bt
        }),
        count: St.length,
        children: St.map((tt => {
          let {
            item: rt,
            chance: Bt
          } = tt;
          return (0, xN.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, xN.jsx)(MN, {
              item: rt,
              amount: 1
            }), (0, xN.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, lS.g)(kt, rt)
            }), (0, xN.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: kt("buildAFactory2Game:recipeChance", {
                percent: UN(Bt)
              })
            })]
          }, rt)
        }))
      })
    }

    function CN(tt) {
      let {
        tier: rt,
        seconds: Bt,
        noSeeds: kt,
        doubleRelay: St
      } = tt;
      const {
        t: Nt
      } = (0, iS.B)(), gt = zS(), Lt = kN(rt, kt ? FN : void 0), Yt = kt && kN(rt).length > Lt.length, Dt = RS(rt);
      return (0, xN.jsxs)(ZN, {
        title: Nt("buildAFactory2Game:recipesRecycles", {
          seconds: Bt
        }),
        count: Lt.length,
        children: [Lt.map((tt => {
          let {
            find: rt,
            chance: Bt
          } = tt;
          return (0, xN.jsxs)("li", {
            className: "Baf2Recipe",
            children: [gt.has(rt.item) && (0, xN.jsx)(KN, {}), (0, xN.jsx)(MN, {
              item: rt.item,
              amount: ES(rt.item, St)
            }), (0, xN.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, lS.g)(Nt, rt.item)
            }), (0, xN.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: Nt("buildAFactory2Game:recipeChance", {
                percent: UN(Bt)
              })
            })]
          }, rt.item)
        })), Yt && (0, xN.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, xN.jsx)("span", {
            className: "Baf2RecipeName",
            children: Nt("buildAFactory2Game:recipesRecyclerNoSeeds")
          })
        }), Dt && (0, xN.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, xN.jsx)("span", {
            className: "Baf2RecipeName",
            children: Nt("buildAFactory2Game:recipesRecyclerPity", {
              amount: String(2)
            })
          })
        })]
      })
    }

    function VN(tt) {
      let {
        tier: rt,
        seconds: Bt
      } = tt;
      const {
        t: kt
      } = (0, iS.B)(), St = Object.entries(HS).filter((tt => {
        let [, {
          item: Bt
        }] = tt;
        return bN(ON(Bt), rt, PN(Bt))
      }));
      return (0, xN.jsx)(ZN, {
        title: kt("buildAFactory2Game:recipesRecyclesSeeds", {
          seconds: Bt
        }),
        count: St.length,
        children: St.map((tt => {
          let [rt, {
            item: Bt,
            amount: St
          }] = tt;
          return (0, xN.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, xN.jsx)(MN, {
              item: rt,
              amount: 1
            }), (0, xN.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, xN.jsx)(MN, {
              item: Bt,
              amount: St
            }), (0, xN.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, lS.g)(kt, Bt)
            })]
          }, rt)
        }))
      })
    }

    function TN(tt) {
      let {
        tier: rt,
        seconds: Bt
      } = tt;
      const {
        t: kt
      } = (0, iS.B)(), St = zS(), Nt = mN(Object.entries(Gr).filter((tt => {
        let [Bt, kt] = tt;
        return bN(jN(Bt, kt), rt, PN(kt))
      })), (tt => {
        let [rt, Bt] = tt;
        return jN(rt, Bt)
      }));
      return (0, xN.jsx)(ZN, {
        title: kt("buildAFactory2Game:recipesDigs", {
          seconds: Bt
        }),
        count: Nt.length,
        children: Nt.map((tt => {
          let [Bt, Nt] = tt;
          const gt = jN(Bt, Nt),
            Lt = gt > rt ? gt : null,
            Yt = Rr[Bt],
            Dt = null === Lt && St.has(Nt);
          return (0, xN.jsxs)("li", {
            className: xS()("Baf2Recipe", {
              Locked: null !== Lt,
              Far: nN(Lt, rt)
            }),
            children: [Dt && (0, xN.jsx)(KN, {}), (0, xN.jsx)(MN, {
              item: Bt,
              amount: 1
            }), (0, xN.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, xN.jsx)(MN, {
              item: Nt,
              amount: 1
            }), (0, xN.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, lS.g)(kt, Nt)
            }), void 0 !== Yt && (0, xN.jsx)("span", {
              className: "Baf2RecipeMore",
              children: kt("buildAFactory2Game:recipesDigsFixed", {
                perMin: String(6e4 / Yt)
              })
            }), null !== Lt && (0, xN.jsx)(WN, {
              tier: Lt
            })]
          }, Bt)
        }))
      })
    }

    function uN(tt) {
      var rt;
      let {
        def: Bt,
        seconds: kt
      } = tt;
      const {
        t: St
      } = (0, iS.B)();
      return (0, xN.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, xN.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(null !== (rt = Bt.fuels) && void 0 !== rt ? rt : []).map((tt => (0, xN.jsx)(MN, {
            item: tt,
            amount: 1
          }, tt))), (0, xN.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, xN.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, xN.jsx)(WS.b, {
              name: "bolt"
            }), St("buildAFactory2Game:recipePower", {
              power: Nr(Bt.powerMade),
              seconds: kt
            })]
          })]
        })
      })
    }

    function JN(tt) {
      let {
        def: rt
      } = tt;
      const {
        t: Bt
      } = (0, iS.B)();
      return (0, xN.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, xN.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, xN.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, xN.jsx)(WS.b, {
              name: "bolt"
            }), Bt("buildAFactory2Game:recipeMixer", {
              cryo: gN((0, gr.J)(rt, rt.cryoMade), "")
            })]
          })
        })
      })
    }

    function AN(tt) {
      let {
        def: rt
      } = tt;
      const {
        t: Bt
      } = (0, iS.B)();
      return (0, xN.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, xN.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, xN.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, xN.jsx)(WS.b, {
              name: "bolt"
            }), Bt("buildAFactory2Game:recipeCondenser", {
              power: gN((0, gr.J)(rt, rt.powerPerOp), ""),
              water: gN((0, gr.J)(rt, rt.fluidMade), "")
            })]
          })
        })
      })
    }

    function qN(tt) {
      let {
        kind: rt,
        def: Bt,
        input: kt,
        tier: St,
        noSeeds: Nt = !1,
        doubleRelay: gt = !1
      } = tt;
      const Lt = String(Bt.opMs / 1e3);
      return er(Bt) ? (0, xN.jsx)(pN, {
        seconds: Lt
      }) : Bt.field ? (0, xN.jsx)(aN, {
        fertilised: null !== kt
      }) : Bt.table ? (0, xN.jsx)(sN, {
        tier: St,
        seconds: Lt
      }) : Bt.recycles ? (0, xN.jsxs)(xN.Fragment, {
        children: [(0, xN.jsx)(CN, {
          tier: St,
          seconds: Lt,
          noSeeds: Nt,
          doubleRelay: gt
        }), (0, xN.jsx)(VN, {
          tier: St,
          seconds: Lt
        })]
      }) : or(Bt) ? (0, xN.jsx)(TN, {
        tier: St,
        seconds: Lt
      }) : void 0 !== Bt.fluidMade ? (0, xN.jsx)(AN, {
        def: Bt
      }) : void 0 !== Bt.cryoMade ? (0, xN.jsx)(JN, {
        def: Bt
      }) : void 0 !== Bt.powerMade ? (0, xN.jsx)(uN, {
        def: Bt,
        seconds: Lt
      }) : (0, xN.jsx)(zN, {
        kind: rt,
        input: kt,
        tier: St,
        seconds: Lt
      })
    }

    function zN(tt) {
      let {
        kind: rt,
        input: Bt,
        tier: kt,
        seconds: St
      } = tt;
      const {
        t: Nt
      } = (0, iS.B)(), gt = zS(), Lt = mN(function(tt) {
        const rt = new Map;
        for (const St of tt) {
          var Bt, kt;
          const tt = [St.output, St.outputAmount, St.inputAmount, null === (Bt = St.bonus) || void 0 === Bt ? void 0 : Bt.item, null === (kt = St.bonus) || void 0 === kt ? void 0 : kt.chance].join("|"),
            Nt = rt.get(tt);
          Nt ? Nt.inputs.push(St.input) : rt.set(tt, {
            inputs: [St.input],
            inputAmount: St.inputAmount,
            output: St.output,
            outputAmount: St.outputAmount,
            bonus: St.bonus
          })
        }
        return [...rt.values()]
      }(cN(rt, kt).filter(rB)), (tt => ON(tt.output))).filter((tt => bN(ON(tt.output), kt, PN(tt.output))));
      return (0, xN.jsx)(ZN, {
        title: Nt("buildAFactory2Game:recipesEach", {
          seconds: St
        }),
        count: Lt.length,
        children: Lt.map((tt => {
          const rt = null !== Bt && tt.inputs.includes(Bt),
            St = tt.inputs.length > 3 ? [rt ? Bt : tt.inputs[0]] : tt.inputs,
            Lt = ON(tt.output) > kt ? ON(tt.output) : null,
            Yt = null === Lt && gt.has(tt.output);
          return (0, xN.jsxs)("li", {
            className: xS()("Baf2Recipe", {
              InUse: rt,
              Locked: null !== Lt,
              Far: nN(Lt, kt)
            }),
            children: [Yt && (0, xN.jsx)(KN, {}), St.map(((rt, Bt) => (0, xN.jsxs)("span", {
              className: "Baf2RecipeInput",
              children: [Bt > 0 && (0, xN.jsx)("span", {
                className: "Baf2RecipeOr",
                children: "/"
              }), (0, xN.jsx)(MN, {
                item: rt,
                amount: tt.inputAmount
              })]
            }, rt))), St.length < tt.inputs.length && (0, xN.jsx)(iN, {
              label: Nt("buildAFactory2Game:recipeMore", {
                count: String(tt.inputs.length - St.length)
              }),
              names: tt.inputs.filter((tt => !St.includes(tt))).map((tt => (0, lS.g)(Nt, tt)))
            }), (0, xN.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, xN.jsx)(MN, {
              item: tt.output,
              amount: tt.outputAmount
            }), (0, xN.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, lS.g)(Nt, tt.output)
            }), tt.bonus && (0, xN.jsxs)("span", {
              className: "Baf2RecipeBonus",
              children: [Nt("buildAFactory2Game:recipeBonus", {
                percent: UN(tt.bonus.chance)
              }), (0, xN.jsx)(MN, {
                item: tt.bonus.item,
                amount: 1
              })]
            }), null !== Lt && (0, xN.jsx)(WN, {
              tier: Lt
            })]
          }, `${tt.output}|${tt.inputs[0]}`)
        }))
      })
    }

    function lN(tt) {
      let {
        taught: rt,
        tier: Bt
      } = tt;
      const {
        t: kt
      } = (0, iS.B)(), St = zS(), Nt = mN(Object.values(ur), (tt => tt.tier)).filter((tt => bN(tt.tier, Bt)));
      return (0, xN.jsx)(ZN, {
        title: kt("buildAFactory2Game:benchCanMake"),
        count: Nt.length,
        startOpen: !1,
        children: Nt.map((tt => {
          const Nt = tt.tier > Bt,
            gt = !Nt && St.has(tt.output);
          return (0, xN.jsxs)("li", {
            className: xS()("Baf2Recipe", {
              InUse: tt.output === rt,
              Locked: Nt,
              Far: nN(Nt ? tt.tier : null, Bt)
            }),
            children: [gt && (0, xN.jsx)(KN, {}), (0, xN.jsx)(MN, {
              item: tt.output,
              amount: tt.outputAmount
            }), (0, xN.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, lS.g)(kt, tt.output)
            }), (0, xN.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2190"
            }), tt.inputs.map((tt => (0, xN.jsx)(MN, {
              item: tt.item,
              amount: tt.amount
            }, tt.item))), Nt && (0, xN.jsx)(WN, {
              tier: tt.tier
            })]
          }, tt.output)
        }))
      })
    }
    var oN, eN, HN, vN, IN;
    const GN = Or.Generator,
      RN = ["buildAFactory2Game:powerCoupledName", "buildAFactory2Game:powerCoupledNameAdvanced", "buildAFactory2Game:powerCoupledNameNova"],
      EN = 1e3 * (null !== (oN = GN.powerMade) && void 0 !== oN ? oN : 0) / GN.opMs,
      tg = Math.min(...(null !== (eN = GN.fuels) && void 0 !== eN ? eN : []).map((tt => Ir[tt]))) / 1e3,
      rg = Or["Volt Engine"],
      Bg = 1e3 * (null !== (HN = rg.powerMade) && void 0 !== HN ? HN : 0) / rg.opMs,
      kg = Ir[null !== (vN = null === (IN = rg.fuels) || void 0 === IN ? void 0 : IN[0]) && void 0 !== vN ? vN : ""] / 1e3;

    function Sg(tt) {
      let {
        item: rt,
        label: Bt,
        value: kt,
        note: St,
        dim: Nt
      } = tt;
      return (0, xN.jsxs)("li", {
        className: xS()("Baf2PowerRow", {
          Dim: Nt
        }),
        children: [(0, xN.jsx)("span", {
          className: "Baf2PowerRowIcon",
          children: (0, xN.jsx)(fS.e, {
            itemName: rt,
            amount: 0
          })
        }), (0, xN.jsxs)("span", {
          className: "Baf2PowerRowText",
          children: [(0, xN.jsx)("span", {
            className: "Baf2PowerRowLabel",
            children: Bt
          }), St && (0, xN.jsx)("span", {
            className: "Baf2PowerRowNote",
            children: St
          })]
        }), (0, xN.jsx)("span", {
          className: "Baf2PowerRowValue",
          children: kt
        })]
      })
    }

    function Ng(tt, rt, Bt, kt) {
      var St;
      const Nt = void 0 === kt ? Or[tt] : function(tt, rt) {
          if (null === rt) return tt;
          let Bt = rr.get(rt);
          return Bt || (Bt = {
            ...tt,
            powerPerOp: tr(tt, rt),
            farmMob: rt
          }, rr.set(rt, Bt)), Bt
        }(Or[tt], kt),
        gt = rt && Nt.couplable ? pr(Nt, Bt) : Nt;
      return 1e3 * (null !== (St = gt.powerPerOp) && void 0 !== St ? St : 0) / gt.opMs
    }

    function gg(tt) {
      var rt, Bt, kt, St, Nt, gt, Lt, Yt;
      let {
        message: Dt
      } = tt;
      const {
        t: dt
      } = (0, iS.B)(), xt = (tt, rt) => dt("buildAFactory2Game:powerPerSecond", {
        rate: gN(tt, rt)
      }), [nt, Ut] = Dt.baf2PowerGenerators, Mt = Dt.baf2PowerGeneratorFuel, it = Dt.baf2PowerSunPanels, Wt = null !== (rt = Dt.baf2PowerSunShare) && void 0 !== rt ? rt : 1, ft = Dt.baf2PowerVaults, Kt = Dt.baf2PowerUsers, [Zt, Xt] = null !== (Bt = Dt.baf2PowerEngines) && void 0 !== Bt ? Bt : [0, 0], Qt = null !== (kt = Dt.baf2PowerEngineCells) && void 0 !== kt ? kt : 0, wt = null !== (St = Dt.baf2PowerPads) && void 0 !== St ? St : 0, ht = null !== (Nt = Dt.baf2PowerCharge) && void 0 !== Nt ? Nt : 0, [Ot, jt] = null !== (gt = Dt.baf2PowerReactors) && void 0 !== gt ? gt : [0, 0], [Pt, ct] = null !== (Lt = Dt.baf2PowerBatteries) && void 0 !== Lt ? Lt : [0, 0];
      let bt = dt("buildAFactory2Game:powerEngineCells", {
        amount: String(Qt)
      });
      Qt > 0 && Xt > 0 && (bt = dt("buildAFactory2Game:powerEngineCellsTime", {
        amount: String(Qt),
        time: DN(dt, Qt * kg / Xt)
      }));
      let mt = dt("buildAFactory2Game:powerGeneratorFuel", {
        amount: String(Mt)
      });
      Mt > 0 && Ut > 0 && (mt = dt("buildAFactory2Game:powerGeneratorFuelTime", {
        amount: String(Mt),
        time: DN(dt, Mt * tg / Ut)
      }));
      const yt = nt + Zt + it + Ot;
      return (0, xN.jsxs)("div", {
        className: "Baf2PowerDetails",
        children: [(0, xN.jsxs)("section", {
          children: [(0, xN.jsxs)("h3", {
            children: [dt("buildAFactory2Game:powerMaking"), (0, xN.jsx)("span", {
              children: xt(Dt.baf2PowerMadePerS, "+")
            })]
          }), (0, xN.jsxs)("ul", {
            children: [0 === yt && (0, xN.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: dt("buildAFactory2Game:powerNoMakers")
            }), nt > 0 && (0, xN.jsx)(Sg, {
              item: "Generator",
              label: `${(0,lS.g)(dt,"Generator")} \xd7${nt}`,
              note: `${dt("buildAFactory2Game:powerRunning",{amount:String(Ut)})} \xb7 ${mt}`,
              value: xt(Ut * EN, "+"),
              dim: 0 === Ut
            }), Zt > 0 && (0, xN.jsx)(Sg, {
              item: "Volt Engine",
              label: `${(0,lS.g)(dt,"Volt Engine")} \xd7${Zt}`,
              note: `${dt("buildAFactory2Game:powerRunning",{amount:String(Xt)})} \xb7 ${bt}`,
              value: xt(Xt * Bg, "+"),
              dim: 0 === Xt
            }), it > 0 && (0, xN.jsx)(Sg, {
              item: "Solar Panel",
              label: `${(0,lS.g)(dt,"Solar Panel")} \xd7${it}`,
              note: dt(Wt < 1 ? "buildAFactory2Game:powerSunNoteNight" : "buildAFactory2Game:powerSunNote", {
                rate: String(4),
                night: String(2)
              }),
              value: xt(4 * it * Wt, "+")
            }), Ot > 0 && (0, xN.jsx)(Sg, {
              item: "Reactor Frame",
              label: `${dt("buildAFactory2Game:powerReactors")} \xd7${Ot}`,
              note: dt("buildAFactory2Game:powerRunning", {
                amount: String(jt)
              }),
              value: xt(null !== (Yt = Dt.baf2PowerReactorPerS) && void 0 !== Yt ? Yt : 0, "+"),
              dim: 0 === jt
            })]
          })]
        }), (0, xN.jsxs)("section", {
          children: [(0, xN.jsxs)("h3", {
            children: [dt("buildAFactory2Game:powerStorage"), (0, xN.jsx)("span", {
              children: Nr(Dt.baf2PowerCap)
            })]
          }), (ft > 0 || Pt > 0) && (0, xN.jsxs)("ul", {
            children: [ft > 0 && (0, xN.jsx)(Sg, {
              item: "Charge Vault",
              label: `${(0,lS.g)(dt,"Charge Vault")} \xd7${ft}`,
              value: `+${Nr(8e3*ft)}`
            }), Pt > 0 && (0, xN.jsx)(Sg, {
              item: "Battery Cell",
              label: `${dt("buildAFactory2Game:powerBatteries")} \xd7${Pt}`,
              value: `+${Nr(ct)}`
            })]
          })]
        }), (0, xN.jsxs)("section", {
          children: [(0, xN.jsxs)("h3", {
            children: [dt("buildAFactory2Game:powerUsing"), (0, xN.jsx)("span", {
              children: xt(Dt.baf2PowerUsedPerS, "\u2212")
            })]
          }), (0, xN.jsxs)("ul", {
            children: [0 === Kt.length && 0 === wt && 0 === ht && (0, xN.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: dt("buildAFactory2Game:powerNoUsers")
            }), Kt.map((tt => {
              let [rt, Bt, kt, St, Nt = 1, gt] = tt, Lt = Bt ? dt(RN[Nt - 1], {
                name: (0, lS.g)(dt, rt)
              }) : (0, lS.g)(dt, rt);
              return void 0 !== gt && (Lt = dt("buildAFactory2Game:powerFarmName", {
                name: Lt,
                mob: dt(Gt(gt))
              })), (0, xN.jsx)(Sg, {
                item: rt,
                label: `${Lt} \xd7${kt}`,
                note: dt("buildAFactory2Game:powerRunning", {
                  amount: String(St)
                }),
                value: St > 0 ? xt(St * Ng(rt, Bt, Nt, gt), "\u2212") : dt("buildAFactory2Game:powerIdle"),
                dim: 0 === St
              }, `${rt}|${Bt}|${Nt}|${gt}`)
            })), wt > 0 && (0, xN.jsx)(Sg, {
              item: "Charging Pad",
              label: `${(0,lS.g)(dt,"Charging Pad")} \xd7${wt}`,
              value: dt("buildAFactory2Game:powerPadRate", {
                amount: String(60)
              })
            }), ht > 0 && (0, xN.jsx)(Sg, {
              item: "Homestead Core",
              label: dt("buildAFactory2Game:powerCharge"),
              value: xt(ht, "\u2212")
            }), Dt.baf2PowerStarved > 0 && (0, xN.jsxs)("li", {
              className: "Baf2PowerStarved",
              children: [(0, xN.jsx)(WS.b, {
                name: "triangle-exclamation"
              }), dt("buildAFactory2Game:powerStarved", {
                amount: String(Dt.baf2PowerStarved)
              })]
            })]
          })]
        })]
      })
    }
    var Lg = Bt(7135),
      Yg = Bt(1902),
      Dg = Bt(6778);
    class dg extends Dg.e {}

    function xg(tt, rt) {
      const Bt = () => {
          const Bt = tt.get();
          if (!Bt || !rt) return Bt;
          const [kt, St, Nt] = Bt.baf2PowerAt;
          return kt === rt[0] && St === rt[1] && Nt === rt[2] ? Bt : null
        },
        [St, Nt] = (0, kt.useState)(Bt);
      return (0, kt.useEffect)((() => (Nt(Bt()), tt.subscribe((() => {
        Nt(Bt())
      })))), [tt, ...null !== rt && void 0 !== rt ? rt : []]), St
    }

    function ng(tt) {
      return {
        stored: tt.baf2PowerStored,
        cap: tt.baf2PowerCap,
        madePerS: tt.baf2PowerMadePerS,
        usedPerS: tt.baf2PowerUsedPerS
      }
    }

    function Ug(tt) {
      let {
        stored: rt,
        cap: Bt
      } = tt;
      return (0, xN.jsx)("div", {
        className: "Baf2PowerBar",
        children: (0, xN.jsx)("div", {
          style: {
            width: `${Math.min(100,100*rt/Math.max(1,Bt))}%`
          }
        })
      })
    }

    function Mg(tt) {
      let {
        figures: rt,
        labelled: Bt = !1
      } = tt;
      const {
        t: kt
      } = (0, iS.B)(), St = rt.madePerS - rt.usedPerS, {
        text: Nt,
        draining: gt
      } = function(tt, rt) {
        let {
          stored: Bt,
          cap: kt,
          madePerS: St,
          usedPerS: Nt
        } = rt;
        const gt = St - Nt;
        return Bt >= kt ? {
          text: tt("buildAFactory2Game:powerFull"),
          draining: !1
        } : gt > .05 ? {
          text: tt("buildAFactory2Game:powerFullIn", {
            time: DN(tt, (kt - Bt) / gt)
          }),
          draining: !1
        } : gt < -.05 ? {
          text: tt("buildAFactory2Game:powerEmptyIn", {
            time: DN(tt, Bt / -gt)
          }),
          draining: !0
        } : {
          text: tt("buildAFactory2Game:powerSteady"),
          draining: !1
        }
      }(kt, rt);
      return (0, xN.jsxs)("div", {
        className: "Baf2PowerHeadline",
        children: [(0, xN.jsx)(Ug, {
          stored: rt.stored,
          cap: rt.cap
        }), (0, xN.jsxs)("div", {
          className: "Baf2PowerNumbers",
          children: [(0, xN.jsx)("span", {
            children: kt(Bt ? "buildAFactory2Game:powerStoredLabelled" : "buildAFactory2Game:powerStored", {
              stored: Nr(rt.stored),
              cap: Nr(rt.cap)
            })
          }), (0, xN.jsxs)("span", {
            className: xS()("Baf2PowerNet", {
              Draining: gt
            }),
            children: [kt("buildAFactory2Game:powerPerSecond", {
              rate: gN(Math.abs(St), St < 0 ? "\u2212" : "+")
            }), " \xb7 ", Nt]
          })]
        })]
      })
    }

    function ig(tt) {
      let {
        stored: rt,
        cap: Bt,
        rates: kt
      } = tt;
      const {
        t: St
      } = (0, iS.B)();
      return kt ? (0, xN.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, xN.jsx)(Mg, {
          figures: {
            stored: rt,
            cap: Bt,
            madePerS: kt[0],
            usedPerS: kt[1]
          },
          labelled: !0
        })
      }) : (0, xN.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, xN.jsxs)("div", {
          className: "Baf2PowerHeadline",
          children: [(0, xN.jsx)(Ug, {
            stored: rt,
            cap: Bt
          }), (0, xN.jsx)("div", {
            className: "Baf2PowerNumbers",
            children: (0, xN.jsx)("span", {
              children: St("buildAFactory2Game:powerStoredLabelled", {
                stored: Nr(rt),
                cap: Nr(Bt)
              })
            })
          })]
        })
      })
    }

    function Wg(tt) {
      let {
        store: rt,
        close: Bt
      } = tt;
      const {
        t: kt
      } = (0, iS.B)(), St = xg(rt);
      return (0, xN.jsx)(Lg.d, {
        close: Bt,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, xN.jsxs)("section", {
          className: "Baf2Panel Baf2PowerPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2PowerTitle",
          children: [(0, xN.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, xN.jsxs)("div", {
              children: [(0, xN.jsx)("h2", {
                id: "baf2PowerTitle",
                children: kt("buildAFactory2Game:powerTitle")
              }), (0, xN.jsx)("p", {
                children: kt("buildAFactory2Game:powerSubtitle")
              })]
            }), (0, xN.jsx)(Yg.k, {
              onClick: Bt
            })]
          }), St && (0, xN.jsxs)("div", {
            className: "Baf2PowerBody",
            children: [(0, xN.jsx)(Mg, {
              figures: ng(St)
            }), (0, xN.jsx)(gg, {
              message: St
            })]
          })]
        })
      })
    }

    function fg(tt) {
      var rt;
      let {
        kind: Bt,
        def: St,
        dk: Nt,
        power: gt,
        stored: Lt,
        cap: Yt
      } = tt;
      const {
        t: Dt
      } = (0, iS.B)(), dt = xg(gt, Nt), [xt, nt] = (0, kt.useState)(!1);
      return (0, xN.jsxs)("div", {
        className: "Baf2GeneratorPower",
        children: [(0, xN.jsx)(qN, {
          kind: Bt,
          def: St,
          input: null,
          tier: null !== (rt = null === dt || void 0 === dt ? void 0 : dt.baf2PowerTier) && void 0 !== rt ? rt : 1
        }), (0, xN.jsx)("div", {
          className: "Baf2PowerCardTitle SmallTextBold",
          children: Dt("buildAFactory2Game:powerTitle")
        }), dt && (0, xN.jsx)(Mg, {
          figures: ng(dt)
        }), !dt && (0, xN.jsx)(ig, {
          stored: Lt,
          cap: Yt,
          rates: null
        }), dt && (0, xN.jsx)("button", {
          type: "button",
          className: "Baf2PowerDetailsToggle SmallTextBold",
          onClick: () => {
            nt(!xt)
          },
          "aria-expanded": xt,
          children: Dt(xt ? "buildAFactory2Game:powerHideDetails" : "buildAFactory2Game:powerDetails")
        }), dt && xt && (0, xN.jsx)(gg, {
          message: dt
        })]
      })
    }
    class Kg {
      constructor(tt) {
        this.sendMessageToServer = tt, this.islandEdits = {
          count: 0,
          lastAtMs: -1 / 0
        }
      }
      send(tt, rt) {
        this.sendMessageToServer(tt, rt)
      }
      sendIslandEdit(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        return this.islandEdits.count += 1, this.islandEdits.lastAtMs = Bt, this.send(tt, rt), this.islandEdits.count
      }
      syncIslandEdits(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const {
          islandEdits: Bt
        } = this, kt = rt - Bt.lastAtMs < hS.e;
        Bt.count = kt ? Math.max(Bt.count, tt) : tt
      }
    }
    const Zg = (0, kt.createContext)(null);

    function Xg() {
      const tt = (0, kt.useContext)(Zg);
      if (!tt) throw new Error("A Build a Factory 2 panel or pane outside Baf2RequestsRoot");
      return tt
    }

    function Qg(tt, rt) {
      return null !== rt && void 0 !== rt ? rt : 1 === tt
    }

    function wg(tt, rt) {
      return tt.every((tt => {
        var Bt;
        let [kt, , St] = tt;
        return !Qg(St, null === (Bt = rt.get(kt)) || void 0 === Bt ? void 0 : Bt.Vx)
      }))
    }

    function hg(tt, rt, Bt) {
      if (0 === tt.size) return tt;
      const kt = new Map(tt);
      for (const [St, Nt] of tt) {
        const tt = rt.find((tt => {
          let [rt] = tt;
          return rt === St
        }));
        (!tt || Nt.Vx === (1 === tt[2]) || Nt.atMs < Bt) && kt.delete(St)
      }
      return kt
    }

    function Og(tt) {
      var rt;
      let {
        dk: Bt,
        input: St,
        drops: Nt,
        seconds: gt
      } = tt;
      const {
        t: Lt
      } = (0, iS.B)(), Yt = Xg(), [Dt, dt] = (0, kt.useState)(new Map);
      (0, kt.useEffect)((() => {
        Nt && dt((tt => hg(tt, Nt, Date.now() - hS.e)))
      }), [Nt]), (0, kt.useEffect)((() => {
        const tt = function(tt, rt) {
          let Bt = null;
          for (const {
              atMs: kt
            }
            of tt.values()) Bt = null === Bt ? kt : Math.min(Bt, kt);
          return null === Bt ? null : Bt + rt
        }(Dt, hS.e);
        if (null === tt || !Nt) return;
        const rt = setTimeout((() => {
          dt((tt => hg(tt, Nt, Date.now() - hS.e)))
        }), Math.max(0, tt - Date.now()) + 1);
        return () => {
          clearTimeout(rt)
        }
      }), [Dt, Nt]);
      const xt = Rt(St),
        nt = null !== xt && null !== Nt && wg(Nt, Dt),
        Ut = function(tt, rt, Bt) {
          return null === tt || null === rt || wg(rt, Bt) ? 0 : Ht[ot[tt]]
        }(xt, Nt, Dt);
      return (0, xN.jsxs)(ZN, {
        title: Lt("buildAFactory2Game:farmDropsTitle", {
          seconds: gt
        }),
        count: null !== (rt = null === Nt || void 0 === Nt ? void 0 : Nt.length) && void 0 !== rt ? rt : 0,
        children: [Ut > 0 && (0, xN.jsx)("li", {
          className: "Baf2Recipe Baf2FarmPower SmallTextLight",
          children: Lt("buildAFactory2Game:farmDropsPower", {
            power: String(Ut)
          })
        }), (null === xt || !Nt) && (0, xN.jsx)("li", {
          className: "Baf2Recipe SmallTextLight",
          children: Lt("buildAFactory2Game:farmDropsEmpty")
        }), nt && (0, xN.jsx)("li", {
          className: "Baf2Recipe Baf2FarmWarning SmallTextBold",
          children: Lt("buildAFactory2Game:farmDropsAllVoided")
        }), null !== xt && (null === Nt || void 0 === Nt ? void 0 : Nt.map((tt => {
          var rt;
          let [kt, St, Nt] = tt;
          const gt = St < .1 ? "buildAFactory2Game:farmDropRateLow" : "buildAFactory2Game:farmDropRate",
            xt = Qg(Nt, null === (rt = Dt.get(kt)) || void 0 === rt ? void 0 : rt.Vx);
          return (0, xN.jsxs)("li", {
            className: xS()("Baf2Recipe Baf2FarmDrop", {
              Voided: !xt
            }),
            children: [(0, xN.jsx)(MN, {
              item: kt,
              amount: 1
            }), (0, xN.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, lS.g)(Lt, kt)
            }), (0, xN.jsx)("span", {
              className: "Baf2FarmRate",
              children: Lt(gt, {
                amount: String(St)
              })
            }), (0, xN.jsx)("button", {
              type: "button",
              className: xS()("Baf2FarmToggle SmallTextBold", {
                Kept: xt
              }),
              "aria-pressed": xt,
              onClick: () => {
                dt(new Map(Dt).set(kt, {
                  Vx: !xt,
                  atMs: Date.now()
                })), Yt.send("baf2FarmVoid", {
                  baf2FarmVoidAt: [Bt[0], Bt[1], Bt[2]],
                  baf2FarmVoidItem: kt
                })
              },
              children: Lt(xt ? "buildAFactory2Game:farmDropKeep" : "buildAFactory2Game:farmDropVoid")
            })]
          }, kt)
        })))]
      })
    }
    var jg;
    const Pg = String(null !== (jg = Or.Synthesizer.waterPerOp) && void 0 !== jg ? jg : 0);

    function cg(tt) {
      let {
        dk: rt,
        taught: Bt
      } = tt;
      const {
        t: St
      } = (0, iS.B)(), Nt = Xg(), [gt, Lt] = (0, kt.useState)(null);
      (0, kt.useEffect)((() => {
        null !== gt && Bt === gt && Lt(null)
      }), [gt, Bt]);
      const Yt = null !== gt && void 0 !== gt ? gt : Bt;
      let Dt = St("buildAFactory2Game:synthPick");
      return null !== Yt && (Dt = St("buildAFactory2Game:synthGrows", {
        name: (0, lS.g)(St, Yt),
        input: (0, lS.g)(St, ir),
        water: Pg
      })), (0, xN.jsxs)("div", {
        className: "Baf2SynthPicker",
        children: [(0, xN.jsx)("div", {
          className: xS()("Baf2SynthHeader SmallTextBold", {
            Untaught: null === Yt
          }),
          children: Dt
        }), (0, xN.jsx)("ul", {
          className: "Baf2SynthGrid",
          children: Wr.map(((tt, Bt) => {
            const kt = (0, lS.g)(St, tt),
              gt = tt === Yt;
            return (0, xN.jsx)("li", {
              children: (0, xN.jsx)("button", {
                type: "button",
                className: xS()("Baf2SynthTile", {
                  Selected: gt
                }),
                title: kt,
                "aria-label": kt,
                "aria-pressed": gt,
                onClick: () => {
                  gt || (Lt(tt), Nt.send("baf2Synth", {
                    baf2SynthAt: [rt[0], rt[1], rt[2]],
                    baf2SynthChoice: Bt
                  }))
                },
                children: (0, xN.jsx)(fS.e, {
                  itemName: tt,
                  amount: 0
                })
              })
            }, tt)
          }))
        })]
      })
    }
    const bg = ["buildAFactory2Game:machineCoupled", "buildAFactory2Game:machineCoupledAdvanced", "buildAFactory2Game:machineCoupledNova"];

    function mg(tt) {
      let {
        kind: rt,
        tier: Bt,
        coupled: kt,
        level: St,
        slot: Nt
      } = tt;
      const {
        t: gt
      } = (0, iS.B)(), Yt = Sr(Pr);
      if (!kt && null !== Bt && Bt < Yt) return (0, xN.jsxs)("div", {
        className: "Baf2UpgradeSocket Locked",
        children: [(0, xN.jsx)("span", {
          className: "Baf2UpgradeLock",
          children: (0, xN.jsx)(WS.b, {
            name: "lock"
          })
        }), (0, xN.jsx)("div", {
          className: "Baf2UpgradeCaption SmallTextLight",
          children: gt("buildAFactory2Game:upgradeLocked")
        }), (0, xN.jsx)("span", {
          className: "Baf2TierTag",
          children: gt("buildAFactory2Game:tierTag", {
            tier: String(Yt)
          })
        })]
      });
      const Dt = function(tt, rt) {
          if (Lt() && "Crusher" !== tt && null !== rt) {
            if (yg(br, rt)) return {
              item: br,
              emptyKey: "buildAFactory2Game:upgradeEmptyNova"
            };
            if (yg(cr, rt)) return {
              item: cr,
              emptyKey: "buildAFactory2Game:upgradeEmptyAdvanced"
            }
          }
          return {
            item: Pr,
            emptyKey: "buildAFactory2Game:upgradeEmpty"
          }
        }(rt, Bt),
        dt = gt(kt ? bg[St - 1] : Dt.emptyKey),
        xt = null !== Bt ? function(tt, rt, Bt, kt) {
          if (!Lt() || !Bt || "Crusher" === tt || rt < 10) return null;
          const St = Sr(br);
          if (kt < 3 && St > 1 && (2 === kt || rt >= St)) return {
            tier: St,
            lockedKey: "buildAFactory2Game:upgradeNovaLocked",
            nextKey: "buildAFactory2Game:upgradeNovaNext"
          };
          const Nt = Sr(cr);
          if (1 === kt && Nt > 1) return {
            tier: Nt,
            lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
            nextKey: "buildAFactory2Game:upgradeAdvancedNext"
          };
          return null
        }(rt, Bt, kt, St) : null;
      return (0, xN.jsxs)("div", {
        className: xS()("Baf2UpgradeSocket", {
          Fitted: kt
        }),
        children: [(0, xN.jsxs)("div", {
          className: "Baf2UpgradeSlot",
          children: [kt && Nt, !kt && (0, xN.jsx)("div", {
            className: "Baf2UpgradeGhost",
            children: (0, xN.jsx)(fS.e, {
              itemName: Dt.item,
              amount: 0
            })
          })]
        }), (0, xN.jsxs)("div", {
          className: "Baf2UpgradeText",
          children: [(0, xN.jsx)("div", {
            className: "Baf2UpgradeTitle SmallTextBold",
            children: gt("buildAFactory2Game:upgradeTitle")
          }), (0, xN.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: dt
          }), kt && St >= 2 && "Crusher" === rt && (0, xN.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: gt("buildAFactory2Game:couplerCrusherHint")
          }), xt && null !== Bt && Bt < xt.tier && (0, xN.jsxs)("div", {
            className: "Baf2UpgradeNext Locked SmallTextLight",
            children: [(0, xN.jsx)("span", {
              className: "Baf2UpgradeLock",
              children: (0, xN.jsx)(WS.b, {
                name: "lock"
              })
            }), gt(xt.lockedKey), (0, xN.jsx)("span", {
              className: "Baf2TierTag",
              children: gt("buildAFactory2Game:tierTag", {
                tier: String(xt.tier)
              })
            })]
          }), xt && null !== Bt && Bt >= xt.tier && (0, xN.jsx)("div", {
            className: "Baf2UpgradeNext SmallTextLight",
            children: gt(xt.nextKey)
          })]
        })]
      })
    }

    function yg(tt, rt) {
      const Bt = Sr(tt);
      return Bt > 1 && rt >= Bt
    }
    var Fg = Bt(9991);
    const pg = (0, gr.J)(Or.Condenser, Or.Condenser.fluidMade),
      ag = .05;
    class sg extends Dg.e {}

    function Cg(tt) {
      return gN(tt, "")
    }

    function Vg(tt, rt, Bt) {
      return tt(rt ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
        rate: Bt
      })
    }

    function Tg(tt, rt, Bt, kt) {
      return Bt <= ag && kt <= ag ? null : kt <= ag || Bt <= ag ? Vg(tt, rt, kt <= ag ? gN(Bt, "+") : gN(kt, "\u2212")) : tt(rt ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
        made: Cg(Bt),
        used: Cg(kt)
      })
    }

    function ug(tt, rt) {
      return Math.min(100, 100 * tt / Math.max(1, rt))
    }

    function Jg(tt) {
      let {
        stored: rt,
        cap: Bt,
        netPerS: kt,
        rates: St,
        cryo: Nt
      } = tt;
      const {
        t: gt
      } = (0, iS.B)(), Lt = function(tt, rt, Bt, kt) {
        return Bt <= 0 ? tt("buildAFactory2Game:waterNoStorage") : rt >= Bt ? tt("buildAFactory2Game:powerFull") : kt > ag ? tt("buildAFactory2Game:powerFullIn", {
          time: DN(tt, (Bt - rt) / kt)
        }) : kt < -.05 ? rt <= 0 ? tt("buildAFactory2Game:waterEmpty") : tt("buildAFactory2Game:powerEmptyIn", {
          time: DN(tt, rt / -kt)
        }) : tt("buildAFactory2Game:powerSteady")
      }(gt, rt, Bt, kt), Yt = Bt > 0 && rt < Bt && Math.abs(kt) <= ag, Dt = gt(Nt ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), dt = null !== St ? `${St} \xb7 ${Lt}` : Yt ? Dt : `${Dt} \xb7 ${Lt}`;
      return (0, xN.jsxs)(xN.Fragment, {
        children: [(0, xN.jsx)("div", {
          className: "Baf2WaterBar",
          children: (0, xN.jsx)("div", {
            style: {
              width: `${ug(rt,Bt)}%`
            }
          })
        }), (0, xN.jsxs)("div", {
          className: "Baf2WaterNumbers",
          children: [(0, xN.jsx)("span", {
            children: Bt > 0 && gt("buildAFactory2Game:powerStored", {
              stored: (0, gr.T)(rt),
              cap: (0, gr.T)(Bt)
            })
          }), (0, xN.jsx)("span", {
            className: xS()("Baf2WaterNet", {
              Draining: kt < -.05
            }),
            children: dt
          })]
        })]
      })
    }

    function Ag(tt) {
      let {
        water: rt,
        at: Bt,
        side: kt = null
      } = tt;
      const {
        t: St
      } = (0, iS.B)(), Nt = Xg(), [gt, Lt, Yt] = rt;
      return (0, xN.jsxs)("div", {
        className: "Baf2WaterStrip",
        children: [(0, xN.jsxs)("div", {
          className: "Baf2WaterStripHead",
          children: [(0, xN.jsx)("span", {
            className: "Baf2WaterStripTitle SmallTextBold",
            children: St(null === kt ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${kt}`)
          }), (0, xN.jsx)("button", {
            type: "button",
            className: "Baf2WaterStripOpen SmallTextBold",
            onClick: () => {
              Nt.send(gr.E, {
                baf2WaterAction: "open",
                baf2WaterOpenAt: [Bt[0], Bt[1], Bt[2]],
                baf2WaterOpenCryo: "cryoOut" === kt
              })
            },
            children: St("buildAFactory2Game:waterDetails")
          })]
        }), (0, xN.jsx)(Jg, {
          stored: gt,
          cap: Lt,
          netPerS: Yt,
          rates: Vg(St, "cryoOut" === kt, gN(Math.abs(Yt), Yt < 0 ? "\u2212" : "+")),
          cryo: "cryoOut" === kt
        })]
      })
    }

    function qg(tt, rt) {
      var Bt, kt, St;
      const Nt = !0 === rt.baf2WaterCryo,
        gt = null !== (Bt = null === (kt = rt.baf2WaterMakers.find((tt => tt[0] === (Nt ? gr.e : "Condenser")))) || void 0 === kt ? void 0 : kt[1]) && void 0 !== Bt ? Bt : 0,
        Lt = [],
        Yt = (rt, Bt, kt) => {
          rt > 0 && Lt.push(tt(1 === rt ? Bt : kt, {
            count: String(rt)
          }))
        };
      return Nt ? Yt(gt, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : Yt(gt, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), Yt(null !== (St = rt.baf2WaterPipes) && void 0 !== St ? St : 0, "buildAFactory2Game:waterPipe", "buildAFactory2Game:waterPipes"), Yt(rt.baf2WaterTanks, "buildAFactory2Game:waterTank", "buildAFactory2Game:waterTanks"), Lt.join(" \xb7 ")
    }

    function zg(tt, rt) {
      if (!0 === rt.baf2WaterCryo) return function(tt, rt) {
        const Bt = Or[gr.e];
        switch (rt.baf2WaterThis) {
          case "pipe":
            return {
              text: tt("buildAFactory2Game:cryoThisPipe"), bad: !1
            };
          case "condenserFull":
            return {
              text: tt("buildAFactory2Game:cryoThisMixerFull"), bad: !1
            };
          case "condenserNoPower":
            return {
              text: tt("buildAFactory2Game:cryoThisMixerNoPower"), bad: !0
            };
          case "condenserNoOutlet":
            return {
              text: tt("buildAFactory2Game:cryoThisMixerNoOutlet"), bad: !0
            };
          case "mixerNoInput":
            return {
              text: tt("buildAFactory2Game:cryoThisMixerNoInput"), bad: !0
            };
          case "mixerBadInput":
            return {
              text: tt("buildAFactory2Game:cryoThisMixerBadInput"), bad: !0
            };
          case "mixerNoWater":
            return {
              text: tt("buildAFactory2Game:cryoThisMixerNoWater"), bad: !0
            };
          case "condenser": {
            var kt;
            const [St, Nt] = null !== (kt = rt.baf2WaterThisRates) && void 0 !== kt ? kt : [(0, gr.J)(Bt, Bt.cryoMade), (0, gr.J)(Bt, Bt.powerPerOp)];
            return !0 === rt.baf2WaterDriven ? {
              text: tt("buildAFactory2Game:cryoThisMixerDriven", {
                rate: Cg(St)
              }),
              bad: !1
            } : {
              text: tt("buildAFactory2Game:cryoThisMixer", {
                rate: Cg(St),
                power: Cg(Nt)
              }),
              bad: !1
            }
          }
          default:
            return {
              text: tt("buildAFactory2Game:cryoThisUser"), bad: !1
            }
        }
      }(tt, rt);
      const Bt = !0 === rt.baf2WaterDriven,
        kt = Or.Condenser;
      switch (rt.baf2WaterThis) {
        case "pipe":
          return {
            text: tt("buildAFactory2Game:waterThisPipe"), bad: !1
          };
        case "condenserFull":
          return {
            text: tt("buildAFactory2Game:waterThisCondenserFull"), bad: !1
          };
        case "condenserNoPower":
          return {
            text: tt("buildAFactory2Game:waterThisCondenserNoPower"), bad: !0
          };
        case "condenserNoOutlet":
          return {
            text: tt("buildAFactory2Game:waterThisCondenserNoOutlet"), bad: !0
          };
        case "tank":
          return {
            text: tt("buildAFactory2Game:waterThisTank", {
              tank: (0, gr.T)(gr.u),
              cap: (0, gr.T)(rt.baf2WaterCap)
            }), bad: !1
          };
        case "condenser": {
          var St;
          const [Nt, gt] = null !== (St = rt.baf2WaterThisRates) && void 0 !== St ? St : [pg, (0, gr.J)(kt, kt.powerPerOp)];
          return Bt ? {
            text: tt("buildAFactory2Game:waterThisCondenserDriven", {
              rate: Cg(Nt)
            }),
            bad: !1
          } : {
            text: tt("buildAFactory2Game:waterThisCondenser", {
              rate: Cg(Nt),
              power: Cg(gt)
            }),
            bad: !1
          }
        }
        default:
          return {
            text: tt("buildAFactory2Game:waterThisUser"), bad: !1
          }
      }
    }

    function lg(tt, rt) {
      const Bt = rt.baf2WaterMakers.some((tt => !0 === tt[5]));
      if (!0 === rt.baf2WaterCryo) {
        const kt = rt.baf2WaterUsedPerS - rt.baf2WaterMadePerS,
          St = Bt || kt <= ag ? 0 : (0, gr.G)(kt);
        return 0 === St ? null : St > 1 ? tt("buildAFactory2Game:cryoNextMixers", {
          mixers: String(St)
        }) : tt("buildAFactory2Game:cryoNextOne")
      }
      const kt = Bt ? null : function(tt, rt) {
        const Bt = rt - tt;
        return Bt <= ag ? null : Math.ceil(Bt / pg)
      }(rt.baf2WaterMadePerS, rt.baf2WaterUsedPerS);
      return null === kt ? null : kt > 1 ? tt("buildAFactory2Game:waterNextCondensers", {
        condensers: String(kt)
      }) : tt("buildAFactory2Game:waterNextOne")
    }

    function og(tt) {
      let {
        item: rt,
        label: Bt,
        note: kt,
        value: St,
        dim: Nt,
        bad: gt
      } = tt;
      return (0, xN.jsxs)("li", {
        className: xS()("Baf2WaterRow", {
          Dim: Nt,
          Bad: gt
        }),
        children: [(0, xN.jsx)("span", {
          className: "Baf2WaterRowIcon",
          children: (0, xN.jsx)(fS.e, {
            itemName: rt,
            amount: 0
          })
        }), (0, xN.jsxs)("span", {
          className: "Baf2WaterRowText",
          children: [(0, xN.jsx)("span", {
            className: "Baf2WaterRowLabel",
            children: Bt
          }), kt && (0, xN.jsx)("span", {
            className: "Baf2WaterRowNote",
            children: kt
          })]
        }), (0, xN.jsx)("span", {
          className: "Baf2WaterRowValue",
          children: St
        })]
      })
    }

    function eg(tt) {
      return Fg.f[tt] ? tt : "Reactor Port"
    }

    function Hg(tt) {
      let {
        message: rt
      } = tt;
      const {
        t: Bt
      } = (0, iS.B)(), kt = !0 === rt.baf2WaterCryo, St = (tt, rt) => Vg(Bt, kt, gN(tt, rt));
      return (0, xN.jsxs)("div", {
        className: "Baf2WaterLists",
        children: [(0, xN.jsxs)("section", {
          children: [(0, xN.jsxs)("h3", {
            children: [Bt("buildAFactory2Game:waterMakes"), (0, xN.jsx)("span", {
              children: St(rt.baf2WaterMadePerS, "+")
            })]
          }), (0, xN.jsxs)("ul", {
            children: [0 === rt.baf2WaterMakers.length && (0, xN.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: Bt(kt ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
            }), rt.baf2WaterMakers.map((tt => {
              let [rt, kt, Nt, gt, Lt, Yt] = tt;
              const Dt = Bt("buildAFactory2Game:powerRunning", {
                amount: String(Nt)
              });
              let dt = Lt > 0 ? Bt("buildAFactory2Game:waterMakerPower", {
                running: Dt,
                power: Cg(Lt)
              }) : Dt;
              return Yt && (dt = Bt(0 === Nt && gt <= 0 ? "buildAFactory2Game:waterMakerNoPower" : "buildAFactory2Game:waterMakerShort")), (0, xN.jsx)(og, {
                item: rt,
                label: `${(0,lS.g)(Bt,rt)} \xd7${kt}`,
                note: dt,
                value: Nt > 0 || Yt && gt > 0 ? St(gt, "+") : Bt("buildAFactory2Game:powerIdle"),
                dim: 0 === Nt && !Yt,
                bad: Yt
              }, rt)
            }))]
          })]
        }), (0, xN.jsxs)("section", {
          children: [(0, xN.jsxs)("h3", {
            children: [Bt("buildAFactory2Game:waterUses"), (0, xN.jsx)("span", {
              children: St(rt.baf2WaterUsedPerS, "\u2212")
            })]
          }), (0, xN.jsxs)("ul", {
            children: [0 === rt.baf2WaterUsers.length && (0, xN.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: Bt(kt ? "buildAFactory2Game:cryoNoUsers" : "buildAFactory2Game:waterNoUsers")
            }), rt.baf2WaterUsers.map((tt => {
              let [rt, kt, Nt, gt] = tt;
              const Lt = Fg.f[rt] ? (0, lS.g)(Bt, rt) : rt;
              return (0, xN.jsx)(og, {
                item: eg(rt),
                label: kt > 1 ? `${Lt} \xd7${kt}` : Lt,
                note: gt ? Bt("buildAFactory2Game:waterPortFirst") : void 0,
                value: Nt > 0 ? St(Nt, "\u2212") : Bt("buildAFactory2Game:powerIdle"),
                dim: 0 === Nt
              }, rt)
            }))]
          })]
        })]
      })
    }

    function vg(tt) {
      var rt, Bt, kt, St, Nt;
      let {
        store: gt,
        close: Lt
      } = tt;
      const {
        t: Yt
      } = (0, iS.B)(), Dt = (0, Dg.i)(gt), dt = null !== (rt = null === Dt || void 0 === Dt ? void 0 : Dt.baf2WaterStored) && void 0 !== rt ? rt : 0, xt = null !== (Bt = null === Dt || void 0 === Dt ? void 0 : Dt.baf2WaterCap) && void 0 !== Bt ? Bt : 0, nt = null !== (kt = null === Dt || void 0 === Dt ? void 0 : Dt.baf2WaterMadePerS) && void 0 !== kt ? kt : 0, Ut = null !== (St = null === Dt || void 0 === Dt ? void 0 : Dt.baf2WaterUsedPerS) && void 0 !== St ? St : 0, Mt = null !== (Nt = null === Dt || void 0 === Dt ? void 0 : Dt.baf2WaterNetPerS) && void 0 !== Nt ? Nt : nt - Ut, it = Dt && zg(Yt, Dt), Wt = Dt && lg(Yt, Dt), ft = !0 === (null === Dt || void 0 === Dt ? void 0 : Dt.baf2WaterCryo);
      return (0, xN.jsx)(Lg.d, {
        close: Lt,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, xN.jsxs)("section", {
          className: "Baf2Panel Baf2WaterPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2WaterTitle",
          children: [(0, xN.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, xN.jsxs)("div", {
              className: "Baf2WaterTitle",
              children: [null !== Dt && xt <= 0 ? (0, xN.jsx)("span", {
                className: "Baf2TankIcon NoTank"
              }) : (0, xN.jsx)("span", {
                className: "Baf2TankIcon",
                children: (0, xN.jsx)(fS.e, {
                  itemName: ft ? NB.g : gr.m,
                  amount: 0
                })
              }), (0, xN.jsxs)("div", {
                children: [(0, xN.jsx)("h2", {
                  id: "baf2WaterTitle",
                  children: Yt(ft ? "buildAFactory2Game:cryoTitle" : "buildAFactory2Game:waterTitle")
                }), Dt && (0, xN.jsx)("p", {
                  children: qg(Yt, Dt)
                })]
              })]
            }), (0, xN.jsx)(Yg.k, {
              onClick: Lt
            })]
          }), Dt && it && (0, xN.jsxs)("div", {
            className: "Baf2WaterBody",
            children: [(0, xN.jsx)("div", {
              className: "Baf2WaterHead",
              children: (0, xN.jsx)(Jg, {
                stored: dt,
                cap: xt,
                netPerS: Mt,
                cryo: ft,
                rates: Tg(Yt, ft, nt, Ut)
              })
            }), (0, xN.jsx)("div", {
              className: xS()("Baf2WaterThis", {
                Bad: it.bad
              }),
              children: it.text
            }), Dt.baf2WaterDriven && (0, xN.jsxs)("div", {
              className: "Baf2WaterDriven",
              children: [(0, xN.jsx)(WS.b, {
                name: "bolt"
              }), Yt(ft ? "buildAFactory2Game:cryoDriven" : "buildAFactory2Game:waterDriven")]
            }), Wt && (0, xN.jsx)("p", {
              className: "Baf2WaterNext",
              children: Wt
            }), (0, xN.jsx)(Hg, {
              message: Dt
            })]
          })]
        })
      })
    }

    function Ig(tt) {
      let {
        requests: rt,
        children: Bt
      } = tt;
      return (0, xN.jsx)(Zg.Provider, {
        value: rt,
        children: (0, xN.jsx)("div", {
          style: {
            display: "contents"
          },
          onKeyDownCapture: tt => {
            tt.repeat && "Enter" === tt.key && (tt.preventDefault(), tt.stopPropagation())
          },
          children: Bt
        })
      })
    }
    class Gg {
      constructor() {
        this.pos = null, this.view = null, this.updates = 0, this.listeners = new Set
      }
      set(tt, rt) {
        const Bt = this.get(tt);
        Bt && null === rt.opLeftMs && null === rt.fuelLeftMs && rt.status === Bt.status ? rt = {
          ...rt,
          opLeftMs: Bt.opLeftMs,
          fuelLeftMs: Bt.fuelLeftMs,
          burning: Bt.burning
        } : this.updates++, this.pos = tt, this.view = rt;
        for (const kt of this.listeners) kt()
      }
      get(tt) {
        return null !== this.pos && this.pos[0] === tt[0] && this.pos[1] === tt[1] && this.pos[2] === tt[2] ? this.view : null
      }
      forget(tt) {
        null !== this.get(tt) && (this.pos = null, this.view = null)
      }
      get updateCount() {
        return this.updates
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
    }

    function Rg(tt, rt, Bt, kt) {
      return "noFuel" === rt && kt && !vr(Or[tt]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === rt && !0 === (null === Bt || void 0 === Bt ? void 0 : Bt.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === rt && !0 === (null === Bt || void 0 === Bt ? void 0 : Bt.waterUnpowered) ? "buildAFactory2Game:machineStatus_noWaterPower" : "noPower" === rt && !0 === (null === Bt || void 0 === Bt ? void 0 : Bt.powerShort) ? "buildAFactory2Game:machineStatus_noPowerShort" : "noPower" === rt && !0 === (null === Bt || void 0 === Bt ? void 0 : Bt.powerWait) ? "buildAFactory2Game:machineStatus_noPowerWait" : Eg(rt, Bt) ? "buildAFactory2Game:machineStatus_noInputShort" : function(tt, rt) {
        const Bt = Or[tt];
        if ("noFuel" === rt && void 0 !== Bt.fuels) return vr(Bt) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal";
        if (Bt.mobFarm && ("noInput" === rt || "badInput" === rt)) return `buildAFactory2Game:machineStatus_${rt}MobFarm`;
        if ("outputFull" === rt && (void 0 !== Bt.table || Bt.recycles)) return "buildAFactory2Game:machineStatus_outputFullSkyTap";
        if ("notTaught" === rt && Vr(Bt)) return "buildAFactory2Game:machineStatus_notTaughtSynth";
        if (void 0 !== Bt.cryoMade && ("noInput" === rt || "noOutlet" === rt || "fluidFull" === rt)) return `buildAFactory2Game:machineStatus_${rt}Mixer`;
        return `buildAFactory2Game:machineStatus_${rt}`
      }(tt, rt)
    }

    function Eg(tt, rt) {
      return "noInput" === tt && null !== rt && void 0 !== rt && rt.input && rt.inputShort ? {
        input: rt.input,
        short: rt.inputShort
      } : null
    }

    function tL(tt) {
      return nS(tt) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== tt.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
    }

    function rL(tt) {
      const rt = (0, zt.md)(tt);
      return `Baf2Pane Baf2Pane${rt.charAt(0).toUpperCase()}${rt.slice(1)}`
    }

    function BL(tt, rt) {
      const [Bt, St] = (0, kt.useState)((() => tt.get(rt)));
      return (0, kt.useEffect)((() => {
        St(tt.get(rt));
        const Bt = tt.subscribe((() => {
          St(tt.get(rt))
        }));
        return () => {
          Bt(), tt.forget(rt)
        }
      }), [tt, ...rt]), Bt
    }

    function kL(tt, rt, Bt, kt) {
      const St = Or[tt],
        Nt = rt && St.couplable ? pr(St, Bt) : St,
        gt = null !== kt && or(Nt) ? function(tt, rt) {
          var Bt;
          return null !== (Bt = null !== rt && or(tt) ? Rr[rt] : void 0) && void 0 !== Bt ? Bt : tt.opMs
        }(Nt, Er(kt)) : Nt.opMs;
      return gt === Nt.opMs ? Nt : {
        ...Nt,
        opMs: gt
      }
    }

    function SL(tt) {
      let {
        running: rt,
        opMs: Bt,
        opLeftMs: kt,
        updateCount: St
      } = tt;
      return (0, xN.jsx)("div", {
        className: xS()("Baf2MachineProgress", {
          Running: rt
        }),
        children: (0, xN.jsx)("div", {
          className: "Baf2MachineProgressFill",
          style: {
            animationDuration: Bt / 1e3 + "s",
            animationDelay: null === kt ? void 0 : (kt - Bt) / 1e3 + "s"
          }
        }, St)
      })
    }

    function NL(tt) {
      let {
        running: rt,
        leftMs: Bt,
        periodMs: kt,
        updateCount: St
      } = tt;
      const {
        t: Nt
      } = (0, iS.B)(), gt = Math.min(Math.max(null !== Bt && void 0 !== Bt ? Bt : 0, 0), kt), Lt = rt && gt > 0, Yt = Nt("buildAFactory2Game:machineBarFuel");
      return (0, xN.jsx)("div", {
        className: xS()("Baf2FuelBurn", {
          Draining: Lt
        }),
        role: "img",
        title: Yt,
        "aria-label": Yt,
        children: (0, xN.jsx)("div", {
          className: "Baf2FuelBurnFill",
          style: Lt ? {
            animationDuration: kt / 1e3 + "s",
            animationDelay: (gt - kt) / 1e3 + "s"
          } : {
            transform: `scaleY(${gt/kt})`
          }
        }, St)
      })
    }

    function gL(tt, rt, Bt) {
      let [kt, St] = Bt;
      const Nt = 1 !== kt ? MS(rt) : null;
      return {
        amount: kt,
        have: St,
        item: tt(Nt || (0, lS.e)(rt))
      }
    }

    function LL(tt) {
      return or(tt) ? "buildAFactory2Game:machineBarMining" : er(tt) ? "buildAFactory2Game:machineBarCutting" : void 0 !== tt.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
    }

    function YL(tt) {
      var rt, Bt, kt, St, Nt, gt, Lt, Yt, Dt, dt, xt, nt, Ut, Mt, it, Wt, ft, Kt, Zt;
      let {
        kind: Xt,
        dk: Qt,
        store: wt,
        power: ht,
        renderSlot: Ot
      } = tt;
      const {
        t: jt
      } = (0, iS.B)(), Pt = BL(wt, Qt), ct = Or[Xt], bt = null !== (rt = null === Pt || void 0 === Pt ? void 0 : Pt.coupled) && void 0 !== rt && rt, mt = null !== (Bt = null === Pt || void 0 === Pt ? void 0 : Pt.couplerLevel) && void 0 !== Bt ? Bt : 1, yt = kL(Xt, bt, mt, null !== (kt = null === Pt || void 0 === Pt || null === (St = Pt.dug) || void 0 === St ? void 0 : St.item) && void 0 !== kt ? kt : null), Ft = null !== (Nt = null === Pt || void 0 === Pt ? void 0 : Pt.status) && void 0 !== Nt ? Nt : null, pt = null !== (gt = null === Pt || void 0 === Pt ? void 0 : Pt.power) && void 0 !== gt ? gt : null, st = null !== (Lt = null === Pt || void 0 === Pt ? void 0 : Pt.opLeftMs) && void 0 !== Lt ? Lt : null, Ct = null !== (Yt = null === Pt || void 0 === Pt ? void 0 : Pt.dug) && void 0 !== Yt ? Yt : null, Vt = null !== Ct && or(ct) ? Rr[null !== (Dt = Er(Ct.item)) && void 0 !== Dt ? Dt : ""] : void 0, Tt = void 0 === Vt ? null : 6e4 / Vt, ut = null !== (dt = null === Pt || void 0 === Pt ? void 0 : Pt.powerCap) && void 0 !== dt ? dt : 4e3, Jt = null !== (xt = null === Pt || void 0 === Pt ? void 0 : Pt.tier) && void 0 !== xt ? xt : null, At = void 0 !== yt.powerMade, qt = null !== ct.fuelSlot ? Ot(ct.fuelSlot) : null, zt = Fr(ct), lt = !bt && !0 === (null === Pt || void 0 === Pt ? void 0 : Pt.fuelFed), ot = !bt && !0 === (null === Pt || void 0 === Pt ? void 0 : Pt.fuelFeeds), et = null !== ct.fuelSlot && !bt, Ht = null !== (nt = null === Pt || void 0 === Pt ? void 0 : Pt.fuelLeftMs) && void 0 !== nt ? nt : null, vt = function(tt, rt, Bt) {
        var kt;
        const St = null === rt ? void 0 : Ir[rt];
        return Math.max(null !== (kt = null !== St && void 0 !== St ? St : Bt) && void 0 !== kt ? kt : 0, tt.opMs)
      }(yt, null !== (Ut = null === Pt || void 0 === Pt ? void 0 : Pt.burning) && void 0 !== Ut ? Ut : null, Ht), It = null !== (Mt = null === Pt || void 0 === Pt ? void 0 : Pt.fuelKeep) && void 0 !== Mt ? Mt : null, Gt = null === Ft ? null : Rg(Xt, Ft, Pt, lt), Rt = null === Ft ? null : Eg(Ft, Pt);
      return (0, xN.jsxs)("div", {
        className: "Baf2MachinePane",
        children: [(0, xN.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, xN.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: jt((0, lS.e)(Xt))
          }), Ct && (0, xN.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [jt("Tree Cutter" === Xt ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, xN.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, xN.jsx)(fS.e, {
                itemName: Ct.item,
                amount: 0
              })
            }), (0, xN.jsx)(KS.c, {
              text: Ct.name
            })]
          }), null !== Tt && (0, xN.jsx)("div", {
            className: "Baf2MachineDugNote SmallTextLight",
            children: jt("buildAFactory2Game:machineDigsFixed", {
              perMin: String(Tt)
            })
          }), (null === Pt || void 0 === Pt ? void 0 : Pt.field) && (0, xN.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [(0, xN.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, xN.jsx)(fS.e, {
                itemName: "Wheat",
                amount: 0
              })
            }), jt("buildAFactory2Game:machineField", {
              planted: String(Pt.field[0]),
              ripe: String(Pt.field[1])
            })]
          }), (0, xN.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, xN.jsxs)("div", {
              className: xS()("Baf2MachineColumn", {
                Baf2Burns: et
              }),
              children: [null !== yt.inputSlot && (0, xN.jsxs)("div", {
                className: "Baf2MachineSlot",
                children: [(0, xN.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: jt(tL(yt))
                }), Ot(yt.inputSlot)]
              }), null !== ct.fuelSlot && !bt && (0, xN.jsxs)("div", {
                className: xS()("Baf2MachineSlot", {
                  Baf2FuelFed: lt
                }),
                children: [(0, xN.jsxs)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: [lt && (0, xN.jsx)(WS.b, {
                    name: "fire"
                  }), jt("buildAFactory2Game:machineFuel")]
                }), (0, xN.jsxs)("div", {
                  className: "Baf2FuelSlot",
                  children: [(0, xN.jsx)(NL, {
                    running: "running" === Ft,
                    leftMs: Ht,
                    periodMs: vt,
                    updateCount: wt.updateCount
                  }), qt]
                })]
              }), null !== ct.fuelSlot && bt && (0, xN.jsxs)("div", {
                className: "Baf2MachineSlot Baf2FuelNotNeeded",
                children: [(0, xN.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: jt("buildAFactory2Game:machineFuel")
                }), (0, xN.jsx)("div", {
                  className: "Baf2FuelNotNeededBox",
                  role: "img",
                  title: jt("buildAFactory2Game:upgradeFuelNotNeeded"),
                  "aria-label": jt("buildAFactory2Game:upgradeFuelNotNeeded"),
                  children: (0, xN.jsx)(WS.b, {
                    name: "bolt"
                  })
                })]
              })]
            }), (0, xN.jsxs)("div", {
              className: "Baf2MachineMeter",
              children: [(0, xN.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: jt(LL(yt))
              }), (0, xN.jsx)(SL, {
                running: "running" === Ft,
                opMs: yt.opMs,
                opLeftMs: st,
                updateCount: wt.updateCount
              })]
            }), yt.outputSlots.length > 0 && (0, xN.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, xN.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: jt("buildAFactory2Game:machineOutput")
              }), (0, xN.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: yt.outputSlots.map((tt => (0, xN.jsx)("div", {
                  children: Ot(tt)
                }, tt)))
              })]
            }), null !== pt && At && (0, xN.jsx)("div", {
              className: "Baf2MachinePowerStore",
              children: (0, xN.jsx)("div", {
                style: {
                  height: 100 * pt / ut + "%"
                }
              })
            })]
          }), et && null !== It && (0, xN.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, xN.jsx)(WS.b, {
              name: "arrows-rotate"
            }), jt(er(yt) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
              amount: String(It)
            })]
          }), (lt || ot) && (0, xN.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, xN.jsx)(WS.b, {
              name: "fire"
            }), jt(lt ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
          }), ct.couplable && (0, xN.jsx)(mg, {
            kind: Xt,
            tier: Jt,
            coupled: bt,
            level: mt,
            slot: zt === ct.fuelSlot ? qt : null !== zt ? Ot(zt) : null
          }), null !== pt && !At && !0 === (null === Pt || void 0 === Pt ? void 0 : Pt.reactorPowered) && (0, xN.jsx)("div", {
            className: "Baf2PowerStrip SmallTextBold",
            children: jt("buildAFactory2Game:machineReactorPowered")
          }), null !== pt && !At && !0 !== (null === Pt || void 0 === Pt ? void 0 : Pt.reactorPowered) && (0, xN.jsx)(ig, {
            stored: pt,
            cap: ut,
            rates: null !== (it = null === Pt || void 0 === Pt ? void 0 : Pt.powerRates) && void 0 !== it ? it : null
          }), (null === Pt || void 0 === Pt ? void 0 : Pt.water) && (0, xN.jsx)(Ag, {
            water: Pt.water,
            at: Qt,
            side: Pt.cryo ? "waterIn" : null
          }), (null === Pt || void 0 === Pt ? void 0 : Pt.cryo) && (0, xN.jsx)(Ag, {
            water: Pt.cryo,
            at: Qt,
            side: "cryoOut"
          }), null !== Pt && void 0 !== Pt && Pt.inertCoupler ? (0, xN.jsx)("div", {
            className: "Baf2MachineStatus Stalled SmallTextBold",
            children: jt("buildAFactory2Game:machineStatus_couplerOff", {
              item: (0, lS.g)(jt, Pt.inertCoupler)
            })
          }) : null !== Gt && (0, xN.jsx)("div", {
            className: xS()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== Ft
            }),
            children: jt(Gt, Rt ? gL(jt, Rt.input, Rt.short) : void 0)
          })]
        }), (0, xN.jsxs)("div", {
          className: xS()("Baf2MachineSide", {
            Baf2SynthSide: Vr(ct)
          }),
          children: [Vr(ct) && (0, xN.jsx)(cg, {
            dk: Qt,
            taught: null !== (Wt = null === Pt || void 0 === Pt ? void 0 : Pt.taught) && void 0 !== Wt ? Wt : null
          }, Qt.join(",")), At && (0, xN.jsx)(fg, {
            kind: Xt,
            def: yt,
            dk: Qt,
            power: ht,
            stored: null !== pt && void 0 !== pt ? pt : 0,
            cap: ut
          }), Et(ct) && (0, xN.jsx)(Og, {
            dk: Qt,
            input: null !== (ft = null === Pt || void 0 === Pt ? void 0 : Pt.input) && void 0 !== ft ? ft : null,
            drops: null !== (Kt = null === Pt || void 0 === Pt ? void 0 : Pt.farm) && void 0 !== Kt ? Kt : null,
            seconds: String(yt.opMs / 1e3)
          }), !At && !Et(ct) && !Vr(ct) && (0, xN.jsx)(qN, {
            kind: Xt,
            def: yt,
            input: null !== (Zt = null === Pt || void 0 === Pt ? void 0 : Pt.input) && void 0 !== Zt ? Zt : null,
            tier: null !== Jt && void 0 !== Jt ? Jt : 1,
            noSeeds: !0 === (null === Pt || void 0 === Pt ? void 0 : Pt.noSeeds),
            doubleRelay: !0 === (null === Pt || void 0 === Pt ? void 0 : Pt.doubleRelay)
          })]
        })]
      })
    }

    function DL(tt, rt, Bt, kt) {
      var St;
      const Nt = Or[tt],
        gt = [Nt.inputSlot, Nt.fuelSlot, ...null !== (St = Nt.inputSlots) && void 0 !== St ? St : []].filter((tt => null !== tt));
      return {
        render: St => {
          let {
            dk: Nt,
            renderSlot: gt
          } = St;
          return (0, xN.jsx)(Ig, {
            requests: kt,
            children: (0, xN.jsx)(YL, {
              kind: tt,
              dk: Nt,
              store: rt,
              power: Bt,
              renderSlot: gt
            })
          })
        },
        quickMoveRange: gt.length > 0 ? [Math.min(...gt), Math.max(...gt) + 1] : [0, 0],
        className: rL(tt)
      }
    }
    const dL = "Assembler";

    function xL(tt) {
      var rt, Bt, kt, St, Nt, gt, Lt, Yt, Dt;
      let {
        dk: dt,
        store: xt,
        renderSlot: nt
      } = tt;
      const {
        t: Ut
      } = (0, iS.B)(), Mt = BL(xt, dt), it = null !== (rt = null === Mt || void 0 === Mt ? void 0 : Mt.tier) && void 0 !== rt ? rt : 1, Wt = null !== (Bt = null === Mt || void 0 === Mt ? void 0 : Mt.taught) && void 0 !== Bt ? Bt : null, ft = Ar(dL, {
        coupled: !1,
        taught: Wt
      }), Kt = null !== (kt = ft.bench) && void 0 !== kt ? kt : null, Zt = null !== (St = null === Mt || void 0 === Mt ? void 0 : Mt.status) && void 0 !== St ? St : null, Xt = null !== (Nt = null === Mt || void 0 === Mt ? void 0 : Mt.power) && void 0 !== Nt ? Nt : null, Qt = null !== (gt = null === Mt || void 0 === Mt ? void 0 : Mt.powerCap) && void 0 !== gt ? gt : 4e3;
      return (0, xN.jsxs)("div", {
        className: "Baf2MachinePane Baf2BenchPane",
        children: [(0, xN.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, xN.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: Ut((0, lS.e)(dL))
          }), Kt && (0, xN.jsxs)("div", {
            className: "Baf2BenchMakes SmallTextBold",
            children: [Ut("buildAFactory2Game:benchMakes"), (0, xN.jsx)("span", {
              className: "Baf2BenchMakesIcon",
              children: (0, xN.jsx)(fS.e, {
                itemName: Kt.output,
                amount: 0
              })
            }), (null === Mt || void 0 === Mt ? void 0 : Mt.taughtName) && (0, xN.jsx)(KS.c, {
              text: Mt.taughtName
            }), Kt.outputAmount > 1 && (0, xN.jsxs)("span", {
              children: ["\xd7", Kt.outputAmount]
            })]
          }), !Kt && (0, xN.jsx)("div", {
            className: "Baf2BenchMakes Untaught SmallTextBold",
            children: Ut("buildAFactory2Game:benchTeachHint")
          }), (0, xN.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, xN.jsx)("div", {
              className: "Baf2BenchInputs",
              children: (null !== (Lt = ft.inputSlots) && void 0 !== Lt ? Lt : []).map(((tt, rt) => {
                const Bt = null === Kt || void 0 === Kt ? void 0 : Kt.inputs[rt];
                return (0, xN.jsxs)("div", {
                  className: xS()("Baf2BenchInput", {
                    Spare: !Bt
                  }),
                  children: [(0, xN.jsxs)("div", {
                    className: "Baf2BenchSlot",
                    children: [nt(tt), Bt && (0, xN.jsx)("div", {
                      className: "Baf2BenchGhost",
                      children: (0, xN.jsx)(fS.e, {
                        itemName: Bt.item,
                        amount: 0
                      })
                    })]
                  }), (0, xN.jsx)("div", {
                    className: "Baf2BenchNeed SmallTextLight",
                    children: Bt ? `\xd7${Bt.amount}` : "\xa0"
                  })]
                }, tt)
              }))
            }), (0, xN.jsx)(SL, {
              running: "running" === Zt,
              opMs: ft.opMs,
              opLeftMs: null !== (Yt = null === Mt || void 0 === Mt ? void 0 : Mt.opLeftMs) && void 0 !== Yt ? Yt : null,
              updateCount: xt.updateCount
            }), (0, xN.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, xN.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: Ut("buildAFactory2Game:machineOutput")
              }), (0, xN.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: ft.outputSlots.map((tt => (0, xN.jsx)("div", {
                  children: nt(tt)
                }, tt)))
              })]
            })]
          }), null !== Xt && (0, xN.jsx)(ig, {
            stored: Xt,
            cap: Qt,
            rates: null !== (Dt = null === Mt || void 0 === Mt ? void 0 : Mt.powerRates) && void 0 !== Dt ? Dt : null
          }), null !== Zt && (0, xN.jsx)("div", {
            className: xS()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== Zt
            }),
            children: Ut(Rg(dL, Zt, Mt, !1))
          }), Kt && Kt.inputs.length > 1 && (0, xN.jsx)("div", {
            className: "Baf2BenchTip SmallTextLight",
            children: Ut("buildAFactory2Game:benchOneBeltEach")
          })]
        }), (0, xN.jsxs)("div", {
          className: "Baf2MachineSide",
          children: [(0, xN.jsx)(lN, {
            taught: Wt,
            tier: it
          }), Kt && (0, xN.jsx)("div", {
            className: "Baf2BenchTeachTip SmallTextLight",
            children: Ut("buildAFactory2Game:benchTeachHint")
          })]
        })]
      })
    }

    function nL(tt) {
      var rt;
      const Bt = null !== (rt = Or[dL].inputSlots) && void 0 !== rt ? rt : [];
      return {
        render: rt => {
          let {
            dk: Bt,
            renderSlot: kt
          } = rt;
          return (0, xN.jsx)(xL, {
            dk: Bt,
            store: tt,
            renderSlot: kt
          })
        },
        quickMoveRange: [Math.min(...Bt), Math.max(...Bt) + 1],
        className: rL(dL)
      }
    }
    var UL = Bt(112),
      ML = Bt(1366),
      iL = Bt(3846);
    const WL = 600,
      fL = .5,
      KL = 4,
      ZL = 1200,
      XL = 140,
      QL = 100,
      wL = 32,
      hL = 16,
      OL = 100.5,
      jL = 90,
      PL = 1.5,
      cL = 50;

    function bL(tt) {
      switch (QB(tt)) {
        case "Fuel Rod":
          return 1;
        case "Graphite Block":
          return 2;
        case "Coolant Channel":
          return 3;
        default:
          return 0
      }
    }
    const mL = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function yL(tt) {
      const rt = Math.ceil(60 * tt / QL);
      return {
        fuel: Math.max(wL, rt),
        waste: Math.max(hL, rt)
      }
    }

    function FL(tt, rt, Bt) {
      const [kt, St, Nt] = [tt - 2, rt - 2, Bt - 2];
      return 2 * (kt * St + St * Nt + Nt * kt) * XL
    }

    function pL(tt, rt, Bt) {
      return Math.max(0, tt - 2) * Math.max(0, rt - 2) * Math.max(0, Bt - 2)
    }

    function aL(tt, rt) {
      const [Bt, kt, St] = tt, Nt = Bt * kt * St, gt = new Float32Array(Nt);
      let Lt = 0,
        Yt = 0,
        Dt = 0,
        dt = 0,
        xt = 0;
      const nt = (tt, Nt, gt) => tt < 0 || tt >= Bt || Nt < 0 || Nt >= kt || gt < 0 || gt >= St ? 0 : rt[(Nt * St + gt) * Bt + tt];
      for (let Wt = 0; Wt < kt; Wt++)
        for (let tt = 0; tt < St; tt++)
          for (let kt = 0; kt < Bt; kt++) {
            const Nt = (Wt * St + tt) * Bt + kt,
              Ut = rt[Nt];
            if (1 === Ut) {
              Lt++;
              let rt = 0;
              for (const [Bt, St, Nt] of mL) {
                const gt = nt(kt + Bt, Wt + St, tt + Nt);
                1 !== gt && 2 !== gt || rt++
              }
              gt[Nt] = WL * (1 + fL * Math.min(rt, KL)), dt += gt[Nt]
            } else if (2 === Ut) Yt++;
            else if (3 === Ut) {
              Dt++;
              mL.some((rt => {
                let [Bt, St, Nt] = rt;
                return 1 === nt(kt + Bt, Wt + St, tt + Nt)
              })) && (xt += ZL)
            }
          }
      const Ut = FL(Bt + 2, kt + 2, St + 2),
        Mt = Math.min(dt, xt, Ut),
        it = Lt > 0 ? dt * QL / Lt : 0;
      return {
        rods: Lt,
        graphite: Yt,
        channels: Dt,
        fuelHeat: dt,
        cooling: xt,
        size: Ut,
        max: Mt,
        vol: Nt,
        powerPerUnit: it,
        pelletsPerMin: it > 0 ? Mt / it * 60 : 0,
        waterPerS: Mt * gr.s,
        rodHeat: gt
      }
    }
    const sL = 0,
      CL = 1,
      VL = 6,
      TL = 7,
      uL = 8;

    function JL(tt, rt) {
      const [Bt, kt, St] = tt, Nt = new Uint8Array(Bt * kt * St), gt = (tt, Nt, gt) => tt < 0 || tt >= Bt || Nt < 0 || Nt >= kt || gt < 0 || gt >= St ? 0 : rt[(Nt * St + gt) * Bt + tt];
      for (let Lt = 0; Lt < kt; Lt++)
        for (let tt = 0; tt < St; tt++)
          for (let kt = 0; kt < Bt; kt++) {
            const Yt = (Lt * St + tt) * Bt + kt,
              Dt = rt[Yt];
            if (1 === Dt) {
              let rt = 0;
              for (const [Bt, St, Nt] of mL) {
                const Yt = gt(kt + Bt, Lt + St, tt + Nt);
                rt += 1 === Yt || 2 === Yt ? 1 : 0
              }
              Nt[Yt] = CL + Math.min(rt, KL)
            } else if (3 === Dt) {
              const rt = mL.some((rt => {
                let [Bt, St, Nt] = rt;
                return 1 === gt(kt + Bt, Lt + St, tt + Nt)
              }));
              Nt[Yt] = rt ? VL : TL
            } else 2 === Dt && (Nt[Yt] = uL)
          }
      return Nt
    }

    function AL(tt) {
      return tt.fuelHeat <= tt.cooling && tt.fuelHeat <= tt.size ? "fuel" : tt.cooling <= tt.size ? "cooling" : "size"
    }
    const qL = jL;

    function zL(tt, rt, Bt) {
      return Math.round(tt * rt * Bt * 25e3 * (1 + .25 * (Math.min(tt, rt, Bt) - 2)))
    }

    function lL(tt) {
      return Math.max(0, Math.min(gr.i, tt))
    }

    function oL(tt, rt, Bt) {
      const kt = rt * lL(Bt);
      return tt <= 0 ? 0 : kt > 0 ? Math.min(200, 100 * tt / kt) : 200
    }

    function eL(tt, rt) {
      const Bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? PL : 1;
      return Math.min(tt.fuelHeat * Bt, tt.cooling * lL(rt), tt.size * Bt)
    }

    function HL(tt) {
      return 2 + tt / 10
    }
    const vL = "buildAFactory2Game:";

    function IL(tt) {
      var rt;
      return null !== (rt = tt.baf2RxMood) && void 0 !== rt ? rt : function(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "off";
        const Bt = [
          ["calm", 50],
          ["warm", qL],
          ["hot", OL]
        ];
        for (const [kt, St] of Bt)
          if (tt < St + (kt === rt ? 3 : 0)) return kt;
        return "alarm"
      }(tt.baf2RxHeat)
    }
    const GL = 120;

    function RL(tt) {
      const rt = tt.baf2RxState;
      if ("running" === rt && tt.baf2RxHeat > OL) return {
        label: `${vL}rxState_tooHot`,
        tone: "bad",
        fix: `${vL}rxFix_tooHot`
      };
      switch (rt) {
        case "running":
          return {
            label: `${vL}rxState_running`, tone: "good", fix: null
          };
        case "idle":
          return {
            label: `${vL}rxState_idle`, tone: "off", fix: `${vL}rxFix_idle`
          };
        case "scram":
          return {
            label: `${vL}rxState_scram`, tone: "off", fix: tt.baf2RxHeat < cL ? `${vL}rxFix_scramCool` : `${vL}rxFix_scram`
          };
        case "paused":
        case "unformed":
          return {
            label: `${vL}rxState_${rt}`, tone: "off", fix: `${vL}rxFix_${rt}`
          };
        case "melted":
          return {
            label: `${vL}rxState_melted`, tone: "bad", fix: `${vL}rxFix_melted`
          };
        default:
          return {
            label: `${vL}rxState_${rt}`, tone: "warn", fix: `${vL}rxFix_${rt}`
          }
      }
    }

    function EL(tt) {
      const [rt, Bt, kt] = tt.baf2RxStats;
      return {
        fuelHeat: rt,
        cooling: Bt * (tt.baf2RxCryo ? Math.max(1, lL(tt.baf2RxWater / 100)) : 1),
        size: kt
      }
    }

    function tY(tt) {
      var rt;
      const Bt = "idle" === tt.baf2RxState || "running" === tt.baf2RxState && tt.baf2RxHeat <= OL || "scram" === tt.baf2RxState && tt.baf2RxHeat < cL;
      if (0 === (tt.baf2RxFlags & qt) || !tt.baf2RxFormed || !Bt) return null;
      const {
        fuelHeat: kt,
        cooling: St,
        size: Nt
      } = EL(tt), gt = Math.min(kt, St, Nt), Lt = AL({
        fuelHeat: kt,
        cooling: St,
        size: Nt
      }), Yt = "cooling" === Lt && !0 === tt.baf2RxCryoOpen && !tt.baf2RxCryo, Dt = null !== (rt = tt.baf2RxCells) && void 0 !== rt ? rt : "", dt = ("fuel" === Lt || "cooling" === Lt && !0 === tt.baf2RxCryo) && Dt.length > 0 && !Dt.includes(String(0)), xt = Yt ? "Cryo" : "scram" === tt.baf2RxState ? "Off" : "";
      return gt < 12e3 ? {
        key: `${vL}rxGrow_${dt?"full":Lt}${xt}`,
        amount: gt
      } : null
    }

    function rY(tt, rt) {
      return tt[0] === rt[0] && tt[1] === rt[1] && tt[2] === rt[2]
    }

    function BY(tt) {
      return [...tt].sort(((tt, rt) => Number(rt[2] < rt[1]) - Number(tt[2] < tt[1])))
    }

    function kY(tt, rt) {
      return rt.some((rt => {
        let [Bt, kt] = rt;
        return !(kt <= 0) && ["edge", "cap", "wall", "inside"].some((rt => Bt === IB(tt, rt)))
      }))
    }

    function SY(tt, rt, Bt) {
      const kt = tt.baf2RxFuel - tt.baf2RxPu > 0 ? Bt : 0;
      return {
        full: tt.baf2RxWaste > rt - 3,
        fullInS: kt > 0 ? Math.max(0, rt - tt.baf2RxWaste) / kt : null
      }
    }
    const NY = {
      frame: {
        size: .4,
        colour: [.2, .24, .32],
        alpha: .55
      },
      casing: {
        size: .4,
        colour: [.9, .94, 1],
        alpha: .55
      },
      cell: {
        size: .35,
        colour: [1, .82, .3],
        alpha: .55
      },
      rod: {
        size: .3,
        colour: [.71, 1, .23],
        alpha: .55
      },
      channel: {
        size: .3,
        colour: [.25, .82, .94],
        alpha: .55
      },
      graphite: {
        size: .3,
        colour: [.12, .12, .14],
        alpha: .6
      },
      wrong: {
        size: 1.04,
        colour: [1, .22, .18],
        alpha: .35
      }
    };

    function gY(tt) {
      return LY[tt]
    }
    const LY = {
      "Reactor Frame": "frame",
      "Reactor Glass": "casing",
      "Battery Cell": "cell",
      "Fuel Rod": "rod",
      "Coolant Channel": "channel",
      "Graphite Block": "graphite"
    };

    function YY(tt) {
      let [rt, Bt, kt] = tt;
      return Math.ceil(FL(rt, Bt, kt) * gr.s)
    }

    function DY(tt, rt) {
      return "battery" === tt ? rt[0] * rt[1] * rt[2] : function(tt) {
        let [rt, Bt, kt] = tt;
        return rt * Bt * kt - Math.max(0, rt - 2) * Math.max(0, Bt - 2) * Math.max(0, kt - 2)
      }(rt) - 1
    }

    function dY(tt) {
      const rt = Math.max(0, tt);
      if (rt < 10) return String(Math.round(10 * rt) / 10);
      if (rt < 1e4) return Math.round(rt).toLocaleString("en-US");
      if (rt < 1e6) return `${rt<1e5?(Math.floor(rt/100)/10).toFixed(1):Math.floor(rt/1e3)}k`;
      const Bt = rt / 1e6;
      return `${Bt<10?(Math.floor(100*Bt)/100).toFixed(2):Bt<100?(Math.floor(10*Bt)/10).toFixed(1):Math.floor(Bt)}M`
    }

    function xY(tt) {
      return tt <= 0 ? "0" : tt >= 10 ? String(Math.round(tt)) : tt.toFixed(tt >= 1 ? 1 : 2)
    }

    function nY(tt) {
      const rt = qB(tt, 0),
        Bt = qB(tt, TB(tt) - 1);
      return {
        lo: [Math.min(rt[0], Bt[0]), Math.min(rt[1], Bt[1]), Math.min(rt[2], Bt[2])],
        hi: [Math.max(rt[0], Bt[0]) + 1, Math.max(rt[1], Bt[1]) + 1, Math.max(rt[2], Bt[2]) + 1]
      }
    }
    const UY = "buildAFactory2Game:",
      MY = [`${UY}colNorth`, `${UY}colEast`, `${UY}colSouth`, `${UY}colWest`];

    function iY(tt) {
      return function(tt) {
        if (!Number.isFinite(tt)) return "";
        const rt = Math.max(1, Math.round(tt));
        if (rt < 60) return `${rt}s`;
        const Bt = rt % 60;
        return 0 === Bt ? rt / 60 + "m" : `${Math.floor(rt/60)}m ${Bt}s`
      }(function(tt) {
        const rt = GB.FOCUS_BY_LASERS[Math.max(0, Math.min(4, tt))];
        return rt > 0 ? GB.NOVA_FOCUS / rt : 1 / 0
      }(tt))
    }

    function WY(tt) {
      const rt = Math.abs(Math.round(tt));
      return rt < 1e3 ? Math.round(tt).toLocaleString("en-US") : rt < 1e6 ? `${rt<1e5?(tt/1e3).toFixed(1).replace(/\.0$/,""):Math.round(tt/1e3)}k` : `${(tt/1e6).toFixed(rt<1e7?2:1).replace(/\.?0+$/,"")}M`
    }

    function fY(tt, rt, Bt) {
      if (kk(rt) >= 0) {
        const rt = function(tt, rt) {
          return tt.find((tt => {
            let {
              focus: Bt
            } = tt;
            return Bt[0] === rt[0] && Bt[2] === rt[2] && (rt[1] === Bt[1] || rt[1] === Bt[1] - 1)
          }))
        }(tt, Bt);
        if (!rt) return null;
        const St = function(tt) {
          let rt = 0,
            Bt = 0;
          for (let kt = 0; kt < 4; kt++) rt += tt.laser[kt] ? 1 : 0, Bt += tt.live[kt] ? 1 : 0;
          return {
            lasers: rt,
            live: Bt,
            focusPerS: GB.FOCUS_BY_LASERS[Bt],
            drawPerS: GB.LASER_DRAW * Bt
          }
        }({
          laser: rt.lasers,
          live: rt.live
        });
        if (0 === St.lasers || "noLasers" === rt.state) return {
          key: `${UY}lookColNoLasers`
        };
        if (0 === St.live) return {
          key: `${UY}lookColOff_blocked`
        };
        if (!(rt.on && St.live > 0) && ("running" !== (kt = rt.state) && "slowed" !== kt)) return {
          key: `${UY}lookColOff_${rt.state}`
        };
        if (St.live < St.lasers) return {
          key: `${UY}lookColLasersSome`,
          params: {
            lasers: String(St.lasers),
            live: String(St.live)
          }
        };
        const Nt = rt.open.filter(Boolean).length;
        return Nt < 4 ? {
          key: `${UY}lookColLasersSpots`,
          params: {
            live: String(St.live),
            spots: String(Nt),
            time: iY(St.live)
          }
        } : {
          key: `${UY}lookColLasers`,
          params: {
            live: String(St.live),
            time: iY(St.live)
          }
        }
      }
      var kt;
      if (!Sk(rt)) return null;
      const St = function(tt, rt) {
        for (const Bt of tt) {
          const tt = Yk(Bt.focus, [rt[0], rt[1], rt[2]]);
          if (tt && tt.ud === GB.LASER_D && Bt.lasers[tt.dir]) return {
            entry: Bt,
            dir: tt.dir
          }
        }
        return null
      }(tt, Bt);
      if (!St) return {
        key: `${UY}lookLaserNoCollider`
      };
      const {
        entry: Nt,
        dir: gt
      } = St;
      return Nt.open[gt] ? Nt.live[gt] ? {
        key: Nt.on ? `${UY}lookLaserFiring` : `${UY}lookLaserReady`
      } : {
        key: `${UY}lookLaserBlocked`
      } : {
        key: `${UY}lookLaserClosed`
      }
    }

    function KY(tt, rt) {
      const Bt = [];
      for (let kt = 1; kt < GB.LASER_D; kt++) tt & 1 << rt * (GB.LASER_D - 1) + kt - 1 && Bt.push(kt);
      return Bt
    }
    const ZY = {
      firing: `${UY}colSlotFiring`,
      ready: `${UY}colSlotReady`,
      blocked: `${UY}colSlotBlocked`,
      empty: `${UY}colSlotEmpty`,
      closed: `${UY}colSlotClosed`
    };

    function XY(tt, rt, Bt, kt) {
      let St = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const Nt = dr(tt),
        gt = dr(rt),
        Lt = dr(Bt),
        Yt = Lt.filter(Boolean).length,
        Dt = Nt.filter(Boolean).length,
        dt = [0, 1, 2, 3].map((tt => gt[tt] ? Nt[tt] ? Lt[tt] ? kt ? "firing" : "ready" : "blocked" : (tt => KY(St, tt).length > 0)(tt) ? "blocked" : "empty" : "closed")),
        xt = dt.indexOf("blocked"),
        nt = xt < 0 && Dt > 0 ? dt.indexOf("empty") : -1;
      return dt.map(((tt, rt) => {
        const Bt = rt === xt ? {
          key: `${UY}colSlotClear`
        } : rt === nt ? {
          key: `${UY}colSlotAdd`,
          params: {
            time: iY(Math.min(4, Yt + 1))
          }
        } : null;
        return {
          dir: rt,
          tone: tt,
          title: {
            key: "blocked" !== tt || Nt[rt] ? ZY[tt] : `${UY}colSlotGap`,
            keys: {
              dir: MY[rt]
            }
          },
          hint: Bt
        }
      }))
    }

    function QY(tt) {
      var rt;
      return "noPower" === tt.baf2ColState && tt.baf2ColRxState ? RL({
        baf2RxState: tt.baf2ColRxState,
        baf2RxFlags: 0,
        baf2RxHeat: null !== (rt = tt.baf2ColRxHeat) && void 0 !== rt ? rt : 0
      }) : null
    }

    function wY(tt) {
      const rt = dr(tt.baf2ColSpots).filter(Boolean).length,
        Bt = dr(tt.baf2ColLive);
      let kt = 0,
        St = 0;
      return dr(tt.baf2ColLasers).forEach(((tt, rt) => {
        tt && (kt++, St += Bt[rt] ? 0 : 1)
      })), St > 0 ? {
        key: `${UY}colSubSome`,
        params: {
          blocked: String(St),
          lasers: String(kt)
        }
      } : rt < 4 ? {
        key: `${UY}colSubSpots`,
        params: {
          lasers: String(kt),
          spots: String(rt)
        }
      } : {
        key: `${UY}colSub`,
        params: {
          lasers: String(kt)
        }
      }
    }

    function hY(tt) {
      const rt = QY(tt);
      if ("idle" === tt.baf2ColRxState && rt) return {
        key: `${UY}colState_noPowerIdle`
      };
      if (rt) return {
        key: `${UY}colState_noPowerReactor`,
        keys: {
          state: rt.label
        }
      };
      if ("noInput" !== tt.baf2ColState) return {
        key: `${UY}colState_${tt.baf2ColState}`
      };
      const Bt = String(Math.max(0, GB.NOVA_SA - tt.baf2ColSa)),
        kt = String(Math.max(0, GB.NOVA_GD - tt.baf2ColGd));
      return "0" !== Bt && "0" !== kt ? {
        key: `${UY}colState_noInput`,
        params: {
          sa: Bt,
          gd: kt
        }
      } : "0" !== Bt ? {
        key: `${UY}colState_noStarAlloy`,
        params: {
          sa: Bt
        }
      } : "0" !== kt ? {
        key: `${UY}colState_noGlowDust`,
        params: {
          gd: kt
        }
      } : {
        key: `${UY}colState_running`
      }
    }

    function OY(tt) {
      return tt.baf2ColP < 0 ? `${UY}colNext` : function(tt) {
        const rt = tt.baf2ColState;
        return tt.baf2ColP >= 0 && ("blocked" === rt || "noLasers" === rt || "noPower" === rt)
      }(tt) ? `${UY}colStalled` : null === jY(tt) ? `${UY}colMaking` : `${UY}colNovaIn`
    }

    function jY(tt) {
      if (tt.baf2ColP < 0 || tt.baf2ColWant <= 0) return null;
      const rt = tt.baf2ColFocusPerS * Math.min(1, tt.baf2ColDraw / tt.baf2ColWant);
      return rt > 0 ? Math.max(0, GB.NOVA_FOCUS - tt.baf2ColP) / rt : null
    }

    function PY(tt, rt) {
      const Bt = [];
      for (let kt = 1; kt <= 3; kt++) {
        const St = [tt[0], tt[1] - kt, tt[2]];
        if (!rt(St)) return Bt;
        Bt.push(St)
      }
      return []
    }

    function cY(tt, rt) {
      const Bt = {
        free: [],
        blocked: [],
        gaps: [],
        supports: []
      };
      for (let kt = 0; kt < 4; kt++) {
        const St = kt,
          Nt = Lk(tt.focus, St, GB.LASER_D);
        if (tt.lasers[kt] || !tt.open[kt] || !rt(Nt)) continue;
        const gt = [];
        for (let Bt = 1; Bt < GB.LASER_D; Bt++) {
          const kt = Lk(tt.focus, St, Bt);
          rt(kt) || gt.push(kt)
        }
        Bt.supports.push(...PY(Nt, rt)), 0 === gt.length ? Bt.free.push(Nt) : (Bt.blocked.push(Nt), Bt.gaps.push(...gt))
      }
      return Bt
    }
    const bY = GB.LASER_D - .25,
      mY = 4,
      yY = 2,
      FY = 16;
    const pY = {
        colours: [
          [90, 255, 60],
          [30, 200, 40]
        ],
        alpha: .9,
        size: [.07, .14],
        life: [.8, 1.4],
        power: [.2, .45],
        lift: .5,
        spread: .35,
        count: 2,
        blendMode: iL.b.Standard,
        soft: !0
      },
      aY = {
        green: pY,
        pink: {
          ...pY,
          colours: [
            [255, 60, 170],
            [225, 30, 120]
          ],
          alpha: .95
        }
      };

    function sY(tt, rt) {
      const Bt = {
        ...rt.params
      };
      for (const [St, Nt] of Object.entries(null !== (kt = rt.keys) && void 0 !== kt ? kt : {})) {
        var kt;
        Bt[St] = tt(Nt)
      }
      return Bt
    }
    const CY = "buildAFactory2Game:",
      VY = 2 * GB.LASER_D + 1,
      TY = GB.LASER_D;

    function uY(tt) {
      return tt(`${CY}colFocusTip`, {
        need: WY(GB.NOVA_FOCUS)
      })
    }

    function JY(tt, rt) {
      return tt(rt.key, sY(tt, rt))
    }

    function AY(tt) {
      const rt = tt.getStatus();
      return {
        status: rt,
        entry: rt ? tt.entryAtRoot(rt.baf2ColAt) : void 0
      }
    }

    function qY(tt, rt) {
      return {
        left: 100 * (TY + tt) / VY + "%",
        top: 100 * (TY + rt) / VY + "%"
      }
    }

    function zY(tt) {
      let {
        status: rt,
        entry: Bt
      } = tt;
      const kt = dr(rt.baf2ColLasers),
        St = dr(rt.baf2ColSpots),
        Nt = dr(rt.baf2ColLive),
        gt = !0 === (null === Bt || void 0 === Bt ? void 0 : Bt.on),
        Lt = GB.LASER_D,
        Yt = [];
      for (let Ut = 0; Ut < 4; Ut++) {
        const [tt, , rt] = gk[Ut];
        if (Nt[Ut]) {
          const Bt = 100 * (Lt - 1) / VY,
            kt = tt + rt > 0 ? 100 * (TY + 1) / VY : 100 * (TY - (Lt - 1)) / VY,
            St = 100 * (TY + .35) / VY,
            Nt = 30 / VY,
            Dt = 0 !== tt ? {
              left: `${kt}%`,
              width: `${Bt}%`,
              top: `${St}%`,
              height: `${Nt}%`
            } : {
              top: `${kt}%`,
              height: `${Bt}%`,
              left: `${St}%`,
              width: `${Nt}%`
            };
          Yt.push((0, xN.jsx)("i", {
            className: xS()("Baf2ColDiagramBeam", {
              Off: !gt
            }),
            style: Dt
          }, `beam${Ut}`))
        }
        const Bt = kt[Ut] ? "Baf2ColDiagramLaser" : St[Ut] ? "Baf2ColDiagramGhost" : "Baf2ColDiagramClosed";
        Yt.push((0, xN.jsx)("i", {
          className: Bt,
          style: qY(tt * Lt, rt * Lt)
        }, `spot${Ut}`))
      }
      for (let Ut = 0; Ut < 4; Ut++) {
        if (kt[Ut] || !St[Ut]) continue;
        const [tt, , Bt] = gk[Ut];
        for (const kt of KY(null !== (Dt = rt.baf2ColGaps) && void 0 !== Dt ? Dt : 0, Ut)) {
          var Dt;
          Yt.push((0, xN.jsx)("i", {
            className: "Baf2ColDiagramBlocker",
            style: qY(tt * kt, Bt * kt)
          }, `gap${Ut},${kt}`))
        }
      }
      for (const [Ut, , Mt] of null !== (dt = null === Bt || void 0 === Bt ? void 0 : Bt.blockers) && void 0 !== dt ? dt : []) {
        var dt, xt, nt;
        const tt = Ut - (null !== (xt = null === Bt || void 0 === Bt ? void 0 : Bt.focus[0]) && void 0 !== xt ? xt : 0),
          rt = Mt - (null !== (nt = null === Bt || void 0 === Bt ? void 0 : Bt.focus[2]) && void 0 !== nt ? nt : 0);
        Yt.push((0, xN.jsx)("i", {
          className: "Baf2ColDiagramBlocker",
          style: qY(tt, rt)
        }, `block${tt},${rt}`))
      }
      return (0, xN.jsxs)("div", {
        className: "Baf2ColDiagram",
        "aria-hidden": "true",
        children: [Yt, (0, xN.jsx)("i", {
          className: "Baf2ColDiagramFocus"
        })]
      })
    }

    function lY(tt) {
      let {
        status: rt
      } = tt;
      const {
        t: Bt
      } = (0, iS.B)(), kt = dr(rt.baf2ColLive).filter(Boolean).length;
      return (0, xN.jsxs)("div", {
        className: "Baf2ColLadder",
        children: [(0, xN.jsx)("span", {
          className: "Baf2ColLadderHead",
          title: uY(Bt),
          children: Bt(`${CY}colLadder`)
        }), (0, xN.jsx)("ul", {
          children: [1, 2, 3, 4].map((tt => (0, xN.jsx)("li", {
            className: xS()({
              On: tt === kt
            }),
            children: Bt(`${CY}colLadderChip`, {
              lasers: String(tt),
              time: iY(tt)
            })
          }, tt)))
        })]
      })
    }

    function oY(tt) {
      let {
        item: rt,
        held: Bt,
        need: kt,
        cap: St
      } = tt;
      const {
        t: Nt
      } = (0, iS.B)(), gt = Math.min(Bt, kt);
      return (0, xN.jsxs)("li", {
        className: xS()("Baf2ColTile", {
          Short: Bt < kt
        }),
        children: [(0, xN.jsx)(eY, {
          item: rt
        }), (0, xN.jsx)("b", {
          className: "Baf2ColTileValue",
          children: Nt(`${CY}colOutOf`, {
            amount: String(gt),
            cap: String(kt)
          })
        }), (0, xN.jsx)("span", {
          className: "Baf2ColBar",
          children: (0, xN.jsx)("i", {
            style: {
              width: 100 * gt / kt + "%"
            }
          })
        }), Bt > kt && (0, xN.jsx)("span", {
          className: "Baf2ColTileSoft",
          children: Nt(`${CY}colIntakeHeld`, {
            amount: String(Bt),
            cap: String(St)
          })
        })]
      })
    }

    function eY(tt) {
      let {
        item: rt
      } = tt;
      const {
        t: Bt
      } = (0, iS.B)();
      return (0, xN.jsxs)("span", {
        className: "Baf2ColTileHead",
        children: [(0, xN.jsx)("span", {
          className: "Baf2ColItemIcon",
          children: (0, xN.jsx)(fS.e, {
            itemName: rt,
            amount: 0
          })
        }), (0, xN.jsx)("span", {
          className: "Baf2ColTileName",
          children: (0, lS.g)(Bt, rt)
        })]
      })
    }

    function HY(tt) {
      switch (tt.baf2ColState) {
        case "running":
          return "Good";
        case "hold":
          return "Off";
        default:
          return "Warn"
      }
    }

    function vY(tt) {
      var rt, Bt, St;
      let {
        store: Nt,
        close: gt
      } = tt;
      const {
        t: Lt
      } = (0, iS.B)(), Yt = Xg(), {
        status: Dt,
        entry: dt
      } = function(tt) {
        const [rt, Bt] = (0, kt.useState)((() => AY(tt)));
        return (0, kt.useEffect)((() => (Bt(AY(tt)), tt.subscribe((() => {
          Bt(AY(tt))
        })))), [tt]), rt
      }(Nt), [xt, nt] = (0, kt.useState)(null), Ut = null === Dt || void 0 === Dt ? void 0 : Dt.baf2ColHold;
      (0, kt.useEffect)((() => {
        nt(null)
      }), [Ut]);
      const Mt = (0, kt.useRef)({
          p: -1,
          n: 0
        }),
        it = null !== (rt = null === Dt || void 0 === Dt ? void 0 : Dt.baf2ColP) && void 0 !== rt ? rt : -1;
      it < Mt.current.p && Mt.current.n++, Mt.current.p = it;
      const Wt = (0, kt.useRef)(null),
        [ft] = (0, kt.useState)((() => {
          return (tt = Nt.heldAtOpen()) === tk || tt === rk ? {
            key: `${UY}colBeltItIn`,
            item: tt
          } : null;
          var tt
        }));
      if (!Dt) return null;
      const Kt = Dt.baf2ColMember,
        Zt = Dt.baf2ColP >= 0,
        Xt = function(tt, rt) {
          if (tt.baf2ColP >= 0 && tt.baf2ColDraw > 0) {
            const rt = tt.baf2ColWant > 0 ? Math.min(1, tt.baf2ColDraw / tt.baf2ColWant) : 0;
            return {
              focus: tt.baf2ColFocusPerS * rt,
              draw: tt.baf2ColDraw,
              beamsOn: !0
            }
          }
          return "running" === tt.baf2ColState && rt && rt.draw > 0 ? {
            ...rt,
            beamsOn: !0
          } : {
            focus: 0,
            draw: 0,
            beamsOn: !1
          }
        }(Dt, Wt.current);
      Wt.current = Xt.draw > 0 ? Xt : null;
      const Qt = "slowed" === Dt.baf2ColState || "noPower" === Dt.baf2ColState,
        wt = jY(Dt),
        ht = null !== xt && void 0 !== xt ? xt : Dt.baf2ColHold,
        Ot = function(tt) {
          var rt, Bt;
          return "idle" === tt.baf2ColRxState ? null : null !== (rt = null === (Bt = QY(tt)) || void 0 === Bt ? void 0 : Bt.fix) && void 0 !== rt ? rt : null
        }(Dt),
        jt = null === Ot && null === ft ? function(tt) {
          var rt;
          const Bt = tt.baf2ColSentTo;
          if (!Bt) return null;
          const kt = null !== (rt = tt.baf2ColSentHeld) && void 0 !== rt ? rt : null;
          return {
            key: null === kt ? `${UY}colNovaSentToMachine` : `${UY}colNovaSentTo`,
            target: Bt,
            held: kt
          }
        }(Dt) : null,
        Pt = Zt ? Lt(`${CY}colFocusOf`, {
          focus: WY(Dt.baf2ColP),
          need: WY(GB.NOVA_FOCUS)
        }) : null;
      return (0, xN.jsx)(Lg.d, {
        close: gt,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2ColOverlay",
        children: (0, xN.jsxs)("section", {
          className: "Baf2Panel Baf2ColliderPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2ColTitle",
          children: [(0, xN.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, xN.jsxs)("div", {
              className: "Baf2ColTitle",
              children: [(0, xN.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, xN.jsx)(fS.e, {
                  itemName: RB,
                  amount: 0
                })
              }), (0, xN.jsxs)("div", {
                children: [(0, xN.jsx)("h2", {
                  id: "baf2ColTitle",
                  children: (0, lS.g)(Lt, RB)
                }), (0, xN.jsx)("p", {
                  children: JY(Lt, wY(Dt))
                })]
              })]
            }), (0, xN.jsx)(Yg.k, {
              onClick: gt
            })]
          }), (0, xN.jsxs)("div", {
            className: "Baf2ColBody",
            children: [(0, xN.jsxs)("div", {
              className: "Baf2ColMain",
              children: [(0, xN.jsxs)("div", {
                className: "Baf2ColHero",
                children: [(0, xN.jsx)("b", {
                  className: "Baf2ColHeroLine",
                  children: Lt(OY(Dt), {
                    time: null === wt ? "" : DN(Lt, wt)
                  })
                }), (0, xN.jsx)("span", {
                  className: "Baf2ColBar Big",
                  children: (0, xN.jsx)("i", {
                    style: {
                      width: (Zt ? 100 * Dt.baf2ColP / GB.NOVA_FOCUS : 0) + "%"
                    }
                  }, Mt.current.n)
                }), (0, xN.jsxs)("div", {
                  className: "Baf2ColRate",
                  children: [(0, xN.jsxs)("span", {
                    title: uY(Lt),
                    children: [(0, xN.jsx)("b", {
                      children: WY(Xt.focus)
                    }), " ", Lt(`${CY}colFocusPerS`)]
                  }), (0, xN.jsxs)("span", {
                    className: xS()("Baf2ColDraw", {
                      Short: Qt
                    }),
                    children: [(0, xN.jsx)(WS.b, {
                      name: "bolt"
                    }), Qt ? Lt(`${CY}colDrawOf`, {
                      draw: WY(Dt.baf2ColDraw),
                      want: WY(Dt.baf2ColWant)
                    }) : Lt(`${CY}colPowerPerS`, {
                      rate: WY(Xt.draw)
                    })]
                  }), null !== Pt && (0, xN.jsx)("span", {
                    className: "Soft",
                    children: Pt
                  })]
                })]
              }), (0, xN.jsx)("p", {
                className: xS()("Baf2ColState", HY(Dt)),
                children: JY(Lt, hY(Dt))
              }), null !== Ot && (0, xN.jsx)("p", {
                className: "Baf2ColStateFix",
                children: Lt(Ot)
              }), null === Ot && null !== ft && (0, xN.jsx)("p", {
                className: "Baf2ColStateFix",
                children: Lt(ft.key, {
                  item: (0, lS.g)(Lt, ft.item)
                })
              }), jt && (0, xN.jsx)("p", {
                className: "Baf2ColStateFix",
                children: Lt(jt.key, {
                  target: (0, lS.g)(Lt, jt.target),
                  amount: String(null !== (Bt = jt.held) && void 0 !== Bt ? Bt : 0)
                })
              }), (0, xN.jsxs)("ul", {
                className: "Baf2ColTiles",
                children: [(0, xN.jsx)(oY, {
                  item: tk,
                  held: Dt.baf2ColSa,
                  need: GB.NOVA_SA,
                  cap: GB.SA_CAP
                }), (0, xN.jsx)(oY, {
                  item: rk,
                  held: Dt.baf2ColGd,
                  need: GB.NOVA_GD,
                  cap: GB.GD_CAP
                }), (0, xN.jsxs)("li", {
                  className: "Baf2ColTile",
                  children: [(0, xN.jsx)(eY, {
                    item: "Nova Matter"
                  }), (0, xN.jsx)("b", {
                    className: "Baf2ColTileValue",
                    children: Lt(`${CY}colNovaHeld`, {
                      amount: String(Dt.baf2ColOut),
                      cap: String(GB.OUT_CAP)
                    })
                  }), Kt && (0, xN.jsx)(Yg.l, {
                    className: "Baf2ColTake",
                    disabled: 0 === Dt.baf2ColOut,
                    onClick: () => {
                      Yt.send(nr, {
                        baf2ColAt: Dt.baf2ColAt,
                        baf2ColAction: "takeOut"
                      })
                    },
                    children: Lt(`${CY}colTake`)
                  })]
                })]
              }), Kt && (0, xN.jsxs)("button", {
                type: "button",
                role: "switch",
                "aria-checked": ht,
                className: xS()("Baf2ColHold", {
                  On: ht
                }),
                onClick: tt => {
                  tt.detail > 0 && tt.currentTarget.blur(), nt(!ht), Yt.send(nr, {
                    baf2ColAt: Dt.baf2ColAt,
                    baf2ColAction: "hold",
                    baf2ColHold: !ht
                  })
                },
                children: [(0, xN.jsx)("span", {
                  className: "Baf2ColHoldKnob"
                }), (0, xN.jsxs)("span", {
                  className: "Baf2ColHoldText",
                  children: [(0, xN.jsx)("b", {
                    children: Lt(`${CY}colHold`)
                  }), (0, xN.jsx)("span", {
                    children: Lt(`${CY}colHoldNote`)
                  })]
                })]
              })]
            }), (0, xN.jsxs)("div", {
              className: "Baf2ColSide",
              children: [(0, xN.jsx)(zY, {
                status: Dt,
                entry: dt
              }), (0, xN.jsx)("ul", {
                className: "Baf2ColSlots",
                children: XY(Dt.baf2ColLasers, Dt.baf2ColSpots, Dt.baf2ColLive, Xt.beamsOn, null !== (St = Dt.baf2ColGaps) && void 0 !== St ? St : 0).map((tt => (0, xN.jsxs)("li", {
                  className: tt.tone,
                  children: [(0, xN.jsx)("b", {
                    children: JY(Lt, tt.title)
                  }), null !== tt.hint && (0, xN.jsx)("span", {
                    children: JY(Lt, tt.hint)
                  })]
                }, tt.dir)))
              }), (0, xN.jsx)(lY, {
                status: Dt
              })]
            })]
          })]
        })
      })
    }
    const IY = "buildAFactory2Game:",
      GY = 36e5,
      RY = 864e5;

    function EY(tt, rt, Bt) {
      return Math.max(0, Math.ceil((tt + rt - Math.max(Bt, tt)) / 1e3))
    }

    function tD(tt) {
      return tt.trim().replace(/\s+/g, " ").slice(0, 24).trim()
    }

    function rD(tt) {
      return "Homestead" === tt
    }

    function BD(tt) {
      return function(tt) {
        let rt = 0;
        for (const Bt of tt) {
          const tt = /^Island ([1-9]\d{0,5})$/.exec(Bt);
          tt && (rt = Math.max(rt, Number(tt[1])))
        }
        return `Island ${rt+1}`
      }(tt.map((tt => tt.baf2IslandName)))
    }

    function kD(tt, rt) {
      return function(tt) {
        return `${IY}islandsBlocked${tt[0].toUpperCase()}${tt.slice(1)}`
      }("degraded" === tt && 0 === rt ? "stuck" : tt)
    }

    function SD(tt) {
      return tt.filter((tt => {
        var rt;
        return !tt.baf2IslandActive && void 0 === tt.baf2IslandUnreadable && void 0 === (null === (rt = tt.baf2IslandCoop) || void 0 === rt ? void 0 : rt.baf2CoopState)
      })).length
    }

    function ND(tt) {
      return "coopMoving" === tt || "coopUnreachable" === tt
    }

    function gD(tt, rt) {
      const Bt = rt > 0;
      return {
        change: null === tt && !Bt,
        switch: (null === tt || "degraded" === tt || ND(tt)) && !Bt,
        rename: "loading" !== tt && "degraded" !== tt && "stuck" !== tt
      }
    }

    function LD(tt, rt) {
      return void 0 === tt || "corrupt" === tt && rt
    }
    const YD = hS.e + 15e3;

    function DD(tt, rt, Bt) {
      if (null !== tt && void 0 !== tt && tt.untilGone) {
        var kt;
        return !("dismiss" === tt.untilGone && void 0 === (null === (kt = rt.baf2IslandCoop) || void 0 === kt ? void 0 : kt.baf2CoopState)) && Bt - tt.atMs < YD
      }
      return void 0 !== tt && Bt - tt.atMs < hS.e && rt.baf2IslandName === tt.from
    }

    function dD(tt) {
      return "core" === (null === tt || void 0 === tt ? void 0 : tt.kind) ? tt.core : "islands" === (null === tt || void 0 === tt ? void 0 : tt.kind) ? tt.backToCore : void 0
    }

    function xD(tt) {
      return `\0${tt}\0`
    }

    function nD(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const kt = {
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
      };
      for (const Nt of Object.keys(Bt)) kt[Nt] = xD(Nt);
      let St = Object.keys(kt).length > 0 ? tt(rt, kt) : tt(rt);
      for (const [Nt, gt] of Object.entries(Bt)) St = St.split(xD(Nt)).join(gt);
      return St
    }

    function UD(tt, rt) {
      return tt ? rt ? "enabled" : "disabled" : "hidden"
    }
    const MD = {
      removed: `${IY}islandsCoopRemoved`,
      deleted: `${IY}islandsCoopDeleted`,
      notReady: `${IY}islandsCoopNotReady`,
      gone: `${IY}islandsCoopGone`
    };

    function iD(tt) {
      var rt;
      return "member" !== (null === (rt = tt.baf2IslandCoop) || void 0 === rt ? void 0 : rt.baf2CoopRole) && "newer" !== tt.baf2IslandUnreadable
    }

    function WD(tt, rt, Bt, kt, St, Nt) {
      const gt = tt.baf2IslandActive,
        Lt = tt.baf2IslandUnreadable,
        Yt = tt.baf2IslandCoop,
        Dt = function(tt, rt, Bt) {
          return {
            switch: tt.switch && void 0 === rt,
            delete: tt.change && LD(rt, Bt)
          }
        }(rt, Lt, kt),
        dt = gt && void 0 !== Yt && void 0 === Yt.baf2CoopState && "coopUnreachable" === Nt,
        xt = {
          switch: UD((!gt || dt) && void 0 === Lt, dt || Dt.switch),
          switchLabel: dt ? "tryAgain" : "switch",
          rename: UD(!0, rt.rename),
          delete: UD(!gt, Dt.delete),
          deleteWaits: !gt && LD(Lt, kt),
          people: UD(void 0 !== tt.baf2IslandInvitable || St && gt && void 0 === Lt && void 0 === Yt, !0),
          peopleLabel: "invite",
          leave: "hidden",
          dismiss: "hidden",
          unshare: "hidden",
          remove: !1,
          note: null
        },
        nt = !gt && Dt.delete;
      if (void 0 === Yt) return Bt ? {
        ...xt,
        delete: UD(!gt, !1),
        deleteWaits: !1,
        note: nt ? {
          key: `${IY}islandsCoopKeepOwn`
        } : null
      } : xt;
      const Ut = Yt.baf2CoopState,
        Mt = Yt.baf2CoopMembers.length > 1,
        it = {
          ...xt,
          switch: "hidden",
          rename: "hidden",
          delete: "hidden",
          deleteWaits: !1,
          people: "hidden"
        };
      if (void 0 !== Ut && "member" === Yt.baf2CoopRole) return {
        ...it,
        dismiss: UD(!0, rt.rename),
        note: {
          key: MD[Ut],
          names: {
            owner: Yt.baf2CoopOwner
          }
        }
      };
      if (void 0 !== Ut) {
        let tt = {
          key: `${IY}islandsCoopOwnLost`
        };
        return nt && Mt ? tt = {
          key: `${IY}islandsCoopDeleteMembers`
        } : nt && Bt && (tt = {
          key: `${IY}islandsCoopKeepOwn`
        }), {
          ...it,
          delete: UD(!gt, Dt.delete && !Mt && !Bt),
          deleteWaits: xt.deleteWaits && !Mt && !Bt,
          note: tt
        }
      }
      if ("member" === Yt.baf2CoopRole) return {
        ...xt,
        rename: "hidden",
        delete: "hidden",
        deleteWaits: !1,
        people: "hidden",
        leave: UD(!0, gt ? rt.switch : rt.rename)
      };
      const Wt = Yt.baf2CoopManageHere;
      let ft = null;
      var Kt;
      Wt || gt ? nt && Mt ? ft = {
        key: `${IY}islandsCoopDeleteMembers`
      } : nt && Bt && (ft = {
        key: `${IY}islandsCoopKeepOwn`
      }) : ft = {
        key: null !== (Kt = Yt.baf2CoopLeft) && void 0 !== Kt && Kt.length ? `${IY}islandsCoopManageThereClaim` : `${IY}islandsCoopManageThere`
      };
      return {
        ...xt,
        rename: UD(!0, rt.rename && Wt),
        delete: UD(!gt, Dt.delete && !Mt && !Bt),
        deleteWaits: xt.deleteWaits && !Mt && !Bt,
        people: "enabled",
        peopleLabel: "players",
        unshare: UD(Wt && gt && !Mt, rt.change),
        remove: Wt,
        note: ft
      }
    }

    function fD(tt) {
      var rt;
      const Bt = tt.baf2IslandCoop;
      if ("owner" !== (null === Bt || void 0 === Bt ? void 0 : Bt.baf2CoopRole) || void 0 !== Bt.baf2CoopState || null === (rt = Bt.baf2CoopLeft) || void 0 === rt || !rt.length) return null;
      const kt = tt.baf2IslandActive && Bt.baf2CoopManageHere;
      return {
        left: Bt.baf2CoopLeft,
        claim: kt,
        goThere: !kt && Bt.baf2CoopManageHere
      }
    }

    function KD(tt) {
      return tt.baf2CoopMembers.length >= tt.baf2CoopMax
    }

    function ZD(tt, rt, Bt) {
      return void 0 !== tt && rt < tt.answer && Bt - tt.atMs < hS.e
    }
    const XD = "buildAFactory2Game:";

    function QD(tt, rt) {
      return {
        onKeyDown: Bt => {
          Bt.stopPropagation(), Bt.nativeEvent.isComposing || 229 === Bt.nativeEvent.keyCode || ("Enter" === Bt.key ? (Bt.preventDefault(), tt()) : "Escape" === Bt.key && (Bt.preventDefault(), rt()))
        }
      }
    }

    function wD(tt) {
      return {
        onKeyDown: rt => {
          "Escape" !== rt.key || rt.nativeEvent.isComposing || (rt.preventDefault(), rt.stopPropagation(), tt())
        }
      }
    }

    function hD(tt) {
      tt.currentTarget.select()
    }

    function OD(tt, rt) {
      (0, kt.useEffect)((() => {
        var Bt;
        tt && (null === (Bt = rt.current) || void 0 === Bt || Bt.scrollIntoView({
          block: "nearest"
        }))
      }), [tt, rt])
    }

    function jD(tt) {
      const [rt, Bt] = (0, kt.useState)(null);
      return (0, kt.useEffect)((() => {
        const rt = document.querySelector(".UiRequests"),
          kt = tt.current;
        if (!rt || !kt || "undefined" === typeof ResizeObserver) return;
        const St = () => {
          const tt = rt.getBoundingClientRect(),
            St = kt.getBoundingClientRect(),
            Nt = kt.parentElement,
            gt = Nt && parseFloat(getComputedStyle(Nt).paddingTop) || 0,
            Lt = function(tt, rt, Bt, kt) {
              if (!tt || tt.height <= 0 || tt.right <= rt.left || tt.left >= rt.right) return null;
              const St = Math.max(kt, tt.bottom + 8);
              return {
                marginTop: Math.round(St - kt),
                maxHeight: Math.max(0, Math.floor(Bt - St - kt))
              }
            }(tt, St, window.innerHeight, gt);
          Bt((tt => (null === tt || void 0 === tt ? void 0 : tt.marginTop) === (null === Lt || void 0 === Lt ? void 0 : Lt.marginTop) && (null === tt || void 0 === tt ? void 0 : tt.maxHeight) === (null === Lt || void 0 === Lt ? void 0 : Lt.maxHeight) ? tt : Lt))
        };
        St();
        const Nt = new ResizeObserver(St);
        return Nt.observe(rt), window.addEventListener("resize", St), () => {
          Nt.disconnect(), window.removeEventListener("resize", St)
        }
      }), [tt]), rt
    }

    function PD() {
      (0, kt.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
        document.documentElement.classList.remove("Baf2IslandsOverlayShown")
      })), [])
    }

    function cD(tt) {
      (0, kt.useEffect)((() => {
        var rt;
        null === (rt = tt.current) || void 0 === rt || rt.focus()
      }), [tt])
    }

    function bD(tt) {
      const [rt, Bt] = (0, kt.useState)(Date.now);
      return (0, kt.useEffect)((() => {
        const rt = window.setInterval((() => {
          Bt(Date.now())
        }), tt);
        return () => {
          window.clearInterval(rt)
        }
      }), [tt]), rt
    }

    function mD(tt) {
      let {
        tier: rt,
        t: Bt
      } = tt;
      const {
        kind: kt,
        short: St
      } = Wt(rt), Nt = Ut(rt, Mt), gt = Bt(`${XD}${Nt.key}`, {
        ...Nt.params,
        name: Bt(`${XD}${ft(rt).nameKey}`)
      });
      return (0, xN.jsxs)("span", {
        className: "Baf2IslandTier",
        children: [(0, xN.jsx)("span", {
          className: xS()("Baf2IslandTierPip", {
            Stage: "tier" !== kt
          }),
          "aria-hidden": "true",
          children: St
        }), gt]
      })
    }

    function yD(tt) {
      let {
        note: rt,
        className: Bt,
        t: kt
      } = tt;
      return (0, xN.jsx)("p", {
        className: xS()("Baf2IslandNote", Bt),
        children: nD(kt, rt.key, rt.names, rt.params)
      })
    }
    const FD = "buildAFactory2Game:";

    function pD(tt) {
      let {
        message: rt,
        arrivedAtMs: Bt,
        close: St,
        leave: Nt
      } = tt;
      const gt = Xg(),
        {
          t: Lt
        } = (0, iS.B)(),
        Yt = bD(1e3),
        Dt = (0, kt.useRef)(null);
      PD(), (0, kt.useEffect)((() => {
        var tt;
        null === (tt = Dt.current) || void 0 === tt || tt.focus()
      }), []);
      const dt = EY(Bt, rt.baf2TransferInMs, Yt),
        xt = Bt + rt.baf2TransferInMs - 1e3,
        [nt, Ut] = (0, kt.useState)(null);
      (0, kt.useEffect)((() => {
        const tt = window.setTimeout((() => {
          Ut(xt)
        }), Math.max(0, xt - Date.now()));
        return () => {
          window.clearTimeout(tt)
        }
      }), [xt]);
      const Mt = nt === xt || Yt >= xt,
        it = rt.baf2TransferIsland,
        Wt = rt.baf2TransferOwner;
      return (0, xN.jsx)(Lg.d, {
        close: St,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, xN.jsxs)("section", {
          ref: Dt,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel Baf2TransferPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TransferTitle",
          children: [(0, xN.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, xN.jsxs)("div", {
              children: [(0, xN.jsx)("h2", {
                id: "baf2TransferTitle",
                children: void 0 === Wt ? nD(Lt, `${FD}islandsTransferOwn`, {
                  island: it
                }) : nD(Lt, `${FD}islandsTransfer`, {
                  island: it,
                  owner: Wt
                })
              }), (0, xN.jsx)("p", {
                children: Mt ? Lt(`${FD}islandsTransferNow`) : Lt(`${FD}islandsTransferIn`, {
                  time: DN(Lt, dt)
                })
              })]
            }), (0, xN.jsx)(Yg.k, {
              ariaLabel: Lt(`${FD}islandsClose`),
              onClick: St
            })]
          }), !Mt && (0, xN.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [(0, xN.jsx)("p", {
              className: "Baf2TransferNote",
              children: Lt(`${FD}islandsTransferNote`)
            }), (0, xN.jsx)("div", {
              className: "Baf2IslandButtons",
              children: (0, xN.jsx)(Yg.g, {
                onClick: () => {
                  gt.send(kr, {
                    baf2CoopAction: "stay"
                  }), Nt()
                },
                children: Lt(`${FD}islandsTransferStay`)
              })
            })]
          })]
        })
      })
    }
    var aD = Bt(1895),
      sD = Bt(1382),
      CD = Bt.n(sD);
    const VD = new Set(["stepItemForCore", "stepItemInCore", "stepBeltItem", "stepBeltItemCarried", "stepBeltCount", "stepBeltCountCarried", "stepHandOverItem", "stepTakeBars", "stepCharge", "stepChargePower", "stepCraftHxForCondenser", "stepCollectFromAssembler"]);
    const TD = "buildAFactory2Game:",
      uD = {
        "--baf2-quest-step-flash": "1600ms",
        "--baf2-quest-step-pop": "600ms"
      };

    function JD(tt, rt, Bt) {
      return void 0 === rt ? Bt : "string" === typeof rt ? rt : Array.isArray(rt) ? rt.map((rt => "string" === typeof rt ? rt : "translationKey" in rt ? tt(rt.translationKey) : "")).join("") : tt(rt.translationKey)
    }

    function AD(tt) {
      const rt = {};
      for (const [Bt, kt] of Object.entries(null !== tt && void 0 !== tt ? tt : {})) rt[Bt] = kt < 0 ? YN(kt) : kt.toLocaleString("en-US");
      return rt
    }

    function qD(tt, rt) {
      const Bt = rt ? "touch" : "mouse";
      return {
        use: tt(`${TD}lookUse_${Bt}`),
        Use: tt(`${TD}lookUseStart_${Bt}`)
      }
    }
    const zD = (0, kt.memo)((function(tt) {
      let {
        item: rt
      } = tt;
      return (0, xN.jsx)("span", {
        className: "Baf2QuestStepIcon",
        "aria-hidden": "true",
        children: (0, xN.jsx)(fS.e, {
          itemName: rt,
          amount: 0
        })
      })
    }));

    function lD(tt) {
      let {
        label: rt,
        percent: Bt,
        progress: kt
      } = tt;
      return (0, xN.jsxs)("span", {
        className: "Baf2QuestStepBar",
        children: [(0, xN.jsx)("span", {
          className: "Baf2QuestProgressBar",
          role: "progressbar",
          "aria-label": `${rt}: ${kt}`,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": Bt,
          children: (0, xN.jsx)("span", {
            className: "Baf2QuestProgressBarFill",
            style: {
              width: `${Bt}%`
            }
          })
        }), (0, xN.jsx)("span", {
          className: "Baf2QuestStepBarLabel",
          children: kt
        })]
      })
    }

    function oD(tt) {
      let {
        chips: rt
      } = tt;
      return (0, xN.jsx)("span", {
        className: "Baf2QuestChips",
        children: rt.map((tt => {
          let [rt, Bt, kt] = tt;
          const St = Bt >= kt;
          return (0, xN.jsxs)("span", {
            className: xS()("Baf2QuestChip", {
              Met: St
            }),
            children: [(0, xN.jsx)(zD, {
              item: rt
            }), (0, xN.jsx)("span", {
              className: "Baf2QuestChipCount",
              children: St ? `\u2713${kt}` : `${Bt}/${kt}`
            })]
          }, rt)
        }))
      })
    }

    function eD(tt, rt) {
      const {
        key: Bt,
        params: kt
      } = Ut(rt, {
        tier: "questChapter",
        stage: "questChapterStage",
        atomic: "questChapterAtomic"
      });
      return tt(`${TD}${Bt}`, {
        ...kt,
        name: tt(`${TD}${ft(rt).nameKey}`)
      })
    }

    function HD(tt) {
      let {
        core: rt,
        t: Bt
      } = tt;
      const [kt, St] = rt, Nt = St > 0 ? Math.floor(100 * kt / St) : 100;
      return (0, xN.jsxs)("span", {
        className: "Baf2QuestCore",
        role: "progressbar",
        "aria-label": Bt(`${TD}questCoreLabel`, {
          have: String(kt),
          need: String(St)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Nt,
        children: [(0, xN.jsx)("span", {
          className: "Baf2QuestCoreText",
          children: Bt(`${TD}questCore`, {
            percent: String(Nt)
          })
        }), (0, xN.jsx)("span", {
          className: "Baf2QuestCoreBar",
          children: (0, xN.jsx)("span", {
            className: "Baf2QuestCoreBarFill",
            style: {
              width: `${Nt}%`
            }
          })
        })]
      })
    }

    function vD(tt) {
      let {
        rows: rt,
        t: Bt
      } = tt;
      const kt = rt.filter((tt => tt.done)).length;
      return (0, xN.jsx)("span", {
        className: "Baf2QuestSegments",
        role: "progressbar",
        "aria-label": Bt(`${TD}questStepsProgress`, {
          done: String(kt),
          total: String(rt.length)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": rt.length,
        "aria-valuenow": kt,
        children: rt.map((tt => (0, xN.jsx)("span", {
          className: xS()("Baf2QuestSegment", {
            Done: tt.done,
            Current: tt.current
          })
        }, tt.id)))
      })
    }
    const ID = (0, kt.memo)(RD, GD);

    function GD(tt, rt) {
      const Bt = Bt => tt.view.itemNames[Bt] === rt.view.itemNames[Bt];
      return tt.t === rt.t && tt.extra === rt.extra && (null === tt.row.item || Bt(tt.row.item)) && tt.row.madeFor.every(Bt) && tt.row.also.every(Bt) && CD()(tt.row, rt.row)
    }

    function RD(tt) {
      let {
        row: rt,
        view: Bt,
        t: kt,
        extra: St
      } = tt;
      const {
        isTouchScreen: Nt
      } = (0, gS.j)(["isTouchScreen"]), gt = rt.item ? function(tt, rt, Bt) {
        return 1 !== Bt && VD.has(tt) ? MS(rt) : null
      }(rt.key, rt.item, rt.total) : null, Lt = gt ? kt(gt) : rt.item ? JD(kt, Bt.itemNames[rt.item], rt.item) : "", Yt = rt.also.map((tt => JD(kt, Bt.itemNames[tt], tt))), Dt = Yt.join(", "), dt = function(tt, rt) {
        var Bt;
        return rt.length < 2 ? null !== (Bt = rt[0]) && void 0 !== Bt ? Bt : "" : tt(`${TD}listAnd`, {
          rest: rt.slice(0, -1).join(tt(`${TD}listComma`)),
          last: rt[rt.length - 1]
        })
      }(kt, [Lt, ...Yt]), xt = kt(`${TD}${rt.key}`, {
        ...qD(kt, Nt),
        ...AD(rt.params),
        item: Lt,
        also: Dt,
        itemList: dt,
        total: String(rt.total)
      }), [nt, ...Ut] = xt.split("\n"), Mt = rt.total > 1 && !rt.done && !rt.away;
      return (0, xN.jsxs)("li", {
        className: xS()("Baf2QuestStep", {
          Done: rt.done,
          Current: rt.current,
          JustFinished: rt.justFinished,
          Away: rt.away
        }),
        children: [!rt.done && null !== rt.item && (0, xN.jsx)(zD, {
          item: rt.item
        }), (rt.done || null === rt.item) && (0, xN.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: rt.done ? "\u2713" : "\u25cb"
        }), (0, xN.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, xN.jsx)("strong", {
            children: nt
          }), Ut.length > 0 && (0, xN.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: Ut.join(" ")
          }), !rt.done && rt.madeFor.length > 0 && (0, xN.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: kt("buildAFactory2Game:questRowFor", {
              items: rt.madeFor.map((tt => JD(kt, Bt.itemNames[tt], tt))).join(" \u2192 ")
            })
          }), Mt && (0, xN.jsx)(lD, {
            label: nt,
            percent: Math.round(100 * rt.amount / rt.total),
            progress: `${rt.amount.toLocaleString("en-US")}/${rt.total.toLocaleString("en-US")}`
          }), !rt.done && !rt.away && rt.chips && rt.chips.length > 0 && (0, xN.jsx)(oD, {
            chips: rt.chips
          }), St]
        })]
      })
    }
    const ED = "buildAFactory2Game:",
      td = {
        on: "lightbulb",
        hud: "list",
        off: "eye-slash"
      },
      rd = {
        on: `${ED}tutorialButtonOn`,
        hud: `${ED}tutorialButtonHud`,
        off: `${ED}tutorialButtonOff`
      },
      Bd = {
        on: `${ED}tutorialPickedOn`,
        hud: `${ED}tutorialPickedHud`,
        off: `${ED}tutorialPickedOff`
      };
    class kd {
      constructor(tt, rt, Bt) {
        this.requests = tt, this.quests = rt, this.toasts = Bt
      }
      next() {
        const tt = function(tt) {
            return bt[(bt.indexOf(tt) + 1) % bt.length]
          }(this.quests.get().tutorial),
          rt = this.quests.setTutorial(tt);
        this.requests.send("baf2Tutorial", {
          baf2TutorialMode: tt,
          baf2TutorialSeq: rt
        }), this.toasts.show({
          baf2ToastText: [(0, zt.$c)({
            translationKey: Bd[tt]
          }, zt.w.whiteUiText)],
          baf2ToastMs: 3e3,
          baf2ToastStyle: "baf2ToastInfo"
        })
      }
    }

    function Sd(tt, rt) {
      let [Bt, kt] = rt;
      return tt(`${TD}${Bt}`, AD(kt))
    }

    function Nd(tt) {
      let [rt, Bt] = tt;
      return rt + JSON.stringify(Bt)
    }

    function gd(tt) {
      let {
        goal: rt,
        t: Bt
      } = tt;
      return rt ? (0, xN.jsx)("span", {
        className: "Baf2BookGoal",
        children: Bt(`${TD}${rt}`)
      }) : null
    }

    function Ld(tt) {
      let {
        view: rt,
        t: Bt
      } = tt;
      if (!rt.name) return null;
      const kt = FS(rt.rows);
      return (0, xN.jsxs)("li", {
        className: "Baf2BookQuest Current",
        children: [(0, xN.jsx)("span", {
          className: "Baf2BookEyebrow",
          children: Bt(`${TD}currentQuest`)
        }), (0, xN.jsx)("strong", {
          className: "Baf2BookTitle",
          children: Sd(Bt, rt.name)
        }), (0, xN.jsx)(gd, {
          goal: rt.goal,
          t: Bt
        }), kt.length > 1 && (0, xN.jsx)(vD, {
          rows: kt,
          t: Bt
        }), (0, xN.jsx)("ul", {
          className: "Baf2QuestChecklist",
          children: rt.rows.map((tt => (0, xN.jsx)(ID, {
            row: tt,
            view: rt,
            t: Bt
          }, tt.id)))
        }), rt.reward && (0, xN.jsxs)("span", {
          className: "Baf2BookReward",
          children: [Bt(`${TD}questReward`), (0, xN.jsx)(zD, {
            item: rt.reward
          }), JD(Bt, rt.itemNames[rt.reward], rt.reward)]
        })]
      })
    }

    function Yd(tt) {
      let {
        quest: rt,
        upcoming: Bt,
        t: kt
      } = tt;
      return (0, xN.jsxs)("li", {
        className: xS()("Baf2BookQuest", {
          Done: rt[3],
          Upcoming: Bt
        }),
        children: [(0, xN.jsx)("span", {
          className: "Baf2BookMark",
          "aria-hidden": "true",
          children: rt[3] ? "\u2713" : "\u25cb"
        }), (0, xN.jsxs)("span", {
          className: "Baf2BookQuestText",
          children: [(0, xN.jsx)("strong", {
            className: "Baf2BookTitle",
            children: Sd(kt, rt)
          }), (0, xN.jsx)(gd, {
            goal: rt[2],
            t: kt
          })]
        })]
      })
    }

    function Dd(tt) {
      let {
        done: rt,
        total: Bt,
        t: kt
      } = tt;
      const St = Bt > 0 ? Math.round(100 * rt / Bt) : 0,
        Nt = kt(`${TD}questBookChapterProgress`, {
          done: String(rt),
          total: String(Bt)
        });
      return (0, xN.jsxs)("span", {
        className: "Baf2BookProgress",
        children: [(0, xN.jsx)("span", {
          className: "Baf2BookProgressBar",
          role: "progressbar",
          "aria-label": Nt,
          "aria-valuemin": 0,
          "aria-valuemax": Bt,
          "aria-valuenow": rt,
          children: (0, xN.jsx)("span", {
            className: "Baf2BookProgressFill",
            style: {
              width: `${St}%`
            }
          })
        }), (0, xN.jsx)("span", {
          className: "Baf2BookProgressText",
          children: Nt
        })]
      })
    }

    function dd(tt) {
      let {
        view: rt,
        tier: Bt,
        quests: kt,
        t: St
      } = tt;
      const Nt = Bt === rt.tier,
        gt = (null !== kt && void 0 !== kt ? kt : []).filter((tt => !tt[4])),
        Lt = (null !== kt && void 0 !== kt ? kt : []).filter((tt => tt[4])),
        Yt = gt.filter((tt => tt[3])).length,
        Dt = Nt && rt.name ? Nd(rt.name) : null,
        dt = gt.findIndex((tt => !tt[3] && Nd(tt) === Dt));
      return (0, xN.jsxs)("div", {
        className: "Baf2BookChapter",
        children: [(0, xN.jsxs)("div", {
          className: "Baf2BookChapterHead",
          children: [(0, xN.jsx)("h3", {
            children: eD(St, Bt)
          }), gt.length > 0 && (0, xN.jsx)(Dd, {
            done: Yt,
            total: gt.length,
            t: St
          }), Nt && rt.core && (0, xN.jsx)(HD, {
            core: rt.core,
            t: St
          })]
        }), (0, xN.jsxs)("ol", {
          className: "Baf2BookQuests",
          children: [null === kt && Nt && (0, xN.jsx)(Ld, {
            view: rt,
            t: St
          }), gt.map(((tt, Bt) => Bt === dt ? (0, xN.jsx)(Ld, {
            view: rt,
            t: St
          }, Nd(tt)) : (0, xN.jsx)(Yd, {
            quest: tt,
            upcoming: !tt[3],
            t: St
          }, Nd(tt))))]
        }), Nt && rt.side && (0, xN.jsxs)("div", {
          className: "Baf2BookSide",
          children: [(0, xN.jsx)("span", {
            className: "Baf2BookEyebrow",
            children: St(`${TD}questSide`)
          }), (0, xN.jsx)("strong", {
            className: "Baf2BookTitle",
            children: Sd(St, rt.side.name)
          }), (0, xN.jsx)(gd, {
            goal: rt.side.goal,
            t: St
          }), (0, xN.jsx)("ul", {
            className: "Baf2QuestChecklist",
            children: (0, xN.jsx)(ID, {
              row: rt.side.row,
              view: rt,
              t: St
            })
          })]
        }), Lt.length > 0 && (0, xN.jsxs)(xN.Fragment, {
          children: [(0, xN.jsx)("h4", {
            className: "Baf2BookSubhead",
            children: St(`${TD}questBookSidesDone`)
          }), (0, xN.jsx)("ol", {
            className: "Baf2BookQuests",
            children: Lt.map((tt => (0, xN.jsx)(Yd, {
              quest: tt,
              upcoming: !1,
              t: St
            }, Nd(tt))))
          })]
        })]
      })
    }

    function xd(tt) {
      var rt, Bt, Nt;
      let {
        store: gt,
        tutorial: Lt,
        close: Yt
      } = tt;
      const {
        t: Dt
      } = (0, iS.B)(), xt = (0, aD.g)(OS, gt.get()), nt = null !== (rt = xt.tier) && void 0 !== rt ? rt : 1, [Ut, Mt] = (0, kt.useState)(null), ft = (null === Ut || void 0 === Ut ? void 0 : Ut.at) === nt ? Ut.tier : nt, Kt = (0, kt.useRef)(null), Zt = null !== xt.chapters;
      (0, kt.useEffect)((() => {
        var tt;
        Kt.current && (Kt.current.scrollTop = 0);
        const rt = null === (tt = Kt.current) || void 0 === tt ? void 0 : tt.querySelector(".Baf2BookQuest.Current");
        if (Kt.current && rt) {
          const tt = rt.getBoundingClientRect().bottom - Kt.current.getBoundingClientRect().bottom;
          tt > 0 && (Kt.current.scrollTop += Math.min(tt, rt.getBoundingClientRect().top - Kt.current.getBoundingClientRect().top))
        }
      }), [ft, Zt]);
      const Xt = null === (Bt = xt.chapters) || void 0 === Bt ? void 0 : Bt.find((tt => {
        let [rt] = tt;
        return rt === ft
      }));
      return (0, xN.jsx)(Lg.d, {
        close: Yt,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, xN.jsxs)("section", {
          className: "Baf2Panel Baf2QuestBook",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2QuestBookTitle",
          style: uD,
          children: [(0, xN.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, xN.jsx)("h2", {
              id: "baf2QuestBookTitle",
              children: Dt(`${TD}questBookTitle`)
            }), (0, xN.jsx)(Yg.l, {
              className: "Baf2BookTutorialButton",
              disabled: !xt.tutorialKnown,
              ariaLabel: Dt(rd[xt.tutorial]),
              title: Dt(rd[xt.tutorial]),
              onClick: () => {
                Lt.next()
              },
              children: (0, xN.jsx)(WS.b, {
                name: td[xt.tutorial]
              })
            }), (0, xN.jsx)(Yg.k, {
              onClick: Yt
            })]
          }), (0, xN.jsx)("ol", {
            className: "Baf2BookChapters",
            "aria-label": Dt(`${TD}questBookChapters`),
            "data-pad-initial-area": !0,
            children: St.slice(0, dt()).map(((tt, rt) => {
              const Bt = rt + 1,
                {
                  kind: kt,
                  short: St
                } = Wt(Bt),
                Nt = it(Bt, nt),
                gt = Nt ? Dt(`${TD}coreAtomicHidden`) : eD(Dt, Bt);
              return (0, xN.jsx)("li", {
                children: (0, xN.jsx)("button", {
                  type: "button",
                  className: xS()({
                    Stage: "tier" !== kt,
                    Atomic: "atomic" === kt,
                    Current: Bt === nt,
                    Selected: Bt === ft
                  }),
                  disabled: Bt > nt,
                  "aria-pressed": Bt === ft,
                  "aria-label": gt,
                  title: Nt ? void 0 : gt,
                  onClick: () => {
                    Mt({
                      tier: Bt,
                      at: nt
                    })
                  },
                  children: Nt ? "?" : St
                })
              }, tt.nameKey)
            }))
          }), (0, xN.jsxs)("div", {
            ref: Kt,
            className: "Baf2BookBody",
            children: [mS(xt) && ft === nt && (0, xN.jsx)("p", {
              className: "Baf2BookEmpty",
              children: Dt(`${TD}questBookAllDone`)
            }), (0, xN.jsx)(dd, {
              view: xt,
              tier: ft,
              quests: null !== (Nt = null === Xt || void 0 === Xt ? void 0 : Xt[1]) && void 0 !== Nt ? Nt : null,
              t: Dt
            })]
          })]
        })
      })
    }
    const nd = "buildAFactory2Game:";

    function Ud(tt) {
      let {
        tiers: rt,
        from: Bt,
        tier: kt,
        shown: St,
        iM: Nt
      } = tt;
      const {
        t: gt
      } = (0, iS.B)(), Lt = rt.map(((tt, rt) => {
        const Lt = Bt + rt,
          {
            kind: Yt,
            short: Dt
          } = Wt(Lt),
          dt = it(Lt, kt);
        return (0, xN.jsx)("li", {
          children: (0, xN.jsx)("button", {
            type: "button",
            className: xS()({
              Stage: "tier" !== Yt,
              Silhouette: dt,
              Reached: Lt <= kt,
              Current: Lt === kt,
              Next: Lt === kt + 1,
              Selected: Lt === St
            }),
            disabled: dt,
            "aria-pressed": Lt === St,
            "aria-label": dt ? gt(`${nd}coreAtomicHidden`) : void 0,
            title: dt ? void 0 : gt(`${nd}${tt.nameKey}`),
            onClick: () => {
              Nt(Lt)
            },
            children: dt ? "?" : Dt
          })
        }, tt.nameKey)
      }));
      return (0, xN.jsx)(xN.Fragment, {
        children: Lt
      })
    }

    function Md(tt) {
      let {
        id: rt,
        label: Bt,
        tiers: kt,
        from: St,
        ...Nt
      } = tt;
      return (0, xN.jsxs)("div", {
        className: "Baf2CoreLadderGroup",
        children: [(0, xN.jsx)("span", {
          id: rt,
          className: "Baf2CoreLadderLabel",
          children: Bt
        }), (0, xN.jsx)("ol", {
          "aria-labelledby": rt,
          children: (0, xN.jsx)(Ud, {
            ...Nt,
            tiers: kt,
            from: St
          })
        })]
      })
    }

    function Wd(tt) {
      const {
        t: rt
      } = (0, iS.B)(), Bt = St.findIndex((tt => void 0 !== tt.stage)), kt = St.findIndex((tt => void 0 !== tt.reactorTier)), Nt = Bt < 0 ? St : St.slice(0, Bt), gt = Bt < 0 ? [] : St.slice(Bt, kt < 0 ? void 0 : kt), Yt = kt < 0 || !Lt() ? [] : St.slice(kt);
      return (0, xN.jsxs)("div", {
        className: "Baf2CoreLadder",
        children: [(0, xN.jsx)(Md, {
          ...tt,
          id: "baf2CoreTiersLabel",
          label: rt(`${nd}coreTiersLabel`),
          tiers: Nt,
          from: 1
        }), gt.length > 0 && (0, xN.jsx)(Md, {
          ...tt,
          id: "baf2CoreStagesLabel",
          label: rt(`${nd}coreStagesLabel`),
          tiers: gt,
          from: Bt + 1
        }), Yt.length > 0 && (0, xN.jsx)(Md, {
          ...tt,
          id: "baf2CoreAtomicLabel",
          label: rt(`${nd}coreAtomicLabel`),
          tiers: Yt,
          from: kt + 1
        })]
      })
    }
    const fd = "buildAFactory2Game:";

    function Kd(tt) {
      let {
        item: rt,
        itemNames: Bt,
        children: kt
      } = tt;
      return (0, xN.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, xN.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, xN.jsx)(fS.e, {
            itemName: rt,
            amount: 0
          })
        }), (0, xN.jsx)(KS.c, {
          text: Bt[rt]
        }), kt]
      })
    }

    function Zd(tt) {
      const rt = new Map;
      for (const {
          block: kt
        }
        of tt.newDeposits) {
        var Bt;
        rt.set(kt, (null !== (Bt = rt.get(kt)) && void 0 !== Bt ? Bt : 0) + 1)
      }
      return [...rt]
    }

    function Xd(tt) {
      let {
        value: rt,
        label: Bt,
        more: kt
      } = tt;
      return (0, xN.jsxs)("li", {
        children: [(0, xN.jsx)("strong", {
          children: rt
        }), (0, xN.jsx)("span", {
          children: Bt
        }), kt > 0 && (0, xN.jsxs)("em", {
          children: ["+", kt]
        })]
      })
    }

    function Qd(tt) {
      let {
        items: rt,
        itemNames: Bt
      } = tt;
      const {
        t: St
      } = (0, iS.B)(), [Nt, gt] = (0, kt.useState)(null), Lt = null !== Nt && rt.includes(Nt) ? Nt : null;
      return (0, xN.jsxs)("div", {
        className: "Baf2CoreRecipes",
        children: [(0, xN.jsx)("div", {
          className: "Baf2CoreGainLabel",
          children: St(`${fd}coreRewardUnlocks`)
        }), (0, xN.jsx)("ul", {
          children: rt.map((tt => (0, xN.jsx)("li", {
            children: (0, xN.jsx)("button", {
              type: "button",
              className: xS()("Baf2PanelIcon", {
                Picked: tt === Lt
              }),
              title: (0, lS.g)(St, tt),
              "aria-label": (0, lS.g)(St, tt),
              "aria-pressed": tt === Lt,
              onClick: () => {
                gt(tt === Lt ? null : tt)
              },
              children: (0, xN.jsx)(fS.e, {
                itemName: tt,
                amount: 0
              })
            })
          }, tt)))
        }), (0, xN.jsxs)("p", {
          className: "Baf2CoreRecipeName",
          children: [null !== Lt && (0, xN.jsxs)(xN.Fragment, {
            children: [(0, xN.jsx)(KS.c, {
              text: Bt[Lt]
            }), " \xb7 ", (0, xN.jsx)(KS.c, {
              text: Bt[Pt(Lt)]
            })]
          }), null === Lt && St(`${fd}coreRecipeTap`)]
        })]
      })
    }

    function wd(tt) {
      var rt, Bt;
      let {
        def: kt,
        tier: St,
        itemNames: Nt
      } = tt;
      const {
        t: gt
      } = (0, iS.B)(), Lt = St > 1 ? ft(St - 1) : void 0, Yt = Math.round(2 * kt.islandRadius), Dt = Lt ? Math.round(2 * Lt.islandRadius) : Yt, dt = St >= 3 ? nk(St) : null;
      return (0, xN.jsxs)("div", {
        className: "Baf2CoreGains",
        children: [(0, xN.jsxs)("ul", {
          className: xS()("Baf2CoreStats", {
            Four: null !== dt
          }),
          children: [(0, xN.jsx)(Xd, {
            value: `${Yt}\xd7${Yt}`,
            label: gt(`${fd}coreStatIsland`),
            more: Yt - Dt
          }), (0, xN.jsx)(Xd, {
            value: String(kt.machineAllowance),
            label: gt(`${fd}coreStatMachines`),
            more: kt.machineAllowance - (null !== (rt = null === Lt || void 0 === Lt ? void 0 : Lt.machineAllowance) && void 0 !== rt ? rt : kt.machineAllowance)
          }), (0, xN.jsx)(Xd, {
            value: String(kt.beltAllowance),
            label: gt(`${fd}coreStatBelts`),
            more: kt.beltAllowance - (null !== (Bt = null === Lt || void 0 === Lt ? void 0 : Lt.beltAllowance) && void 0 !== Bt ? Bt : kt.beltAllowance)
          }), null !== dt && (0, xN.jsx)(Xd, {
            value: String(dt),
            label: gt(`${fd}coreStatStorage`),
            more: dt - (Lt ? nk(St - 1) : dt)
          })]
        }), kt.reward && (0, xN.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, xN.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: gt(`${fd}coreRewardItem`)
          }), (0, xN.jsx)(Kd, {
            item: kt.reward,
            itemNames: Nt
          })]
        }), kt.newDeposits.length > 0 && (0, xN.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, xN.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: gt(kt.newDeposits.length > 1 ? `${fd}coreRewardDeposits` : `${fd}coreRewardDeposit`)
          }), Zd(kt).map((tt => {
            let [rt, Bt] = tt;
            return (0, xN.jsx)(Kd, {
              item: rt,
              itemNames: Nt,
              children: Bt > 1 && ` \xd7${Bt}`
            }, rt)
          }))]
        }), kt.unlocks.length > 0 && (0, xN.jsx)(Qd, {
          items: kt.unlocks,
          itemNames: Nt
        }), (0, xN.jsx)(hd, {
          tier: St
        })]
      })
    }

    function hd(tt) {
      let {
        tier: rt
      } = tt;
      const {
        t: Bt
      } = (0, iS.B)(), kt = BS[rt];
      if (!kt) return null;
      const St = rS(rt, 0, 0).barrierMax !== rS(rt - 1, 0, 0).barrierMax;
      return (0, xN.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, xN.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, xN.jsx)(fS.e, {
            itemName: St ? vk.Chestplate : Hk,
            amount: 0
          })
        }), Bt(`${fd}gearPerkLine`, {
          perk: Bt(`${fd}${kt}`)
        })]
      })
    }

    function Od(tt, rt) {
      return null === tt ? rt : tt.value
    }

    function jd(tt, rt, Bt, kt) {
      return null === tt || Bt - tt.atMs >= kt ? null : Object.is(tt.value, rt) ? tt.armed ? null : tt : tt.armed ? tt : {
        ...tt,
        armed: !0
      }
    }

    function Pd(tt, rt) {
      const Bt = rt.filter((rt => {
        var Bt;
        return !1 !== (null === (Bt = tt.get(rt)) || void 0 === Bt ? void 0 : Bt.value)
      }));
      for (const [kt, St] of tt) St.value && !rt.includes(kt) && Bt.push(kt);
      return Bt
    }

    function cd(tt, rt) {
      const [Bt, St] = (0, kt.useState)((() => new Map)), Nt = () => {
        St((rt => function(tt, rt, Bt, kt) {
          var St;
          let Nt = null;
          for (const [gt, Lt] of tt) {
            const St = jd(Lt, rt(gt), Bt, kt);
            St !== Lt && (Nt ??= new Map(tt), null === St ? Nt.delete(gt) : Nt.set(gt, St))
          }
          return null !== (St = Nt) && void 0 !== St ? St : tt
        }(rt, tt, Date.now(), hS.e)))
      };
      (0, kt.useEffect)((() => {
        Nt()
      }), [rt]), (0, kt.useEffect)((() => {
        if (0 === Bt.size) return;
        const tt = Math.min(...[...Bt.values()].map((tt => tt.atMs))),
          rt = setTimeout(Nt, Math.max(0, tt + hS.e - Date.now()) + 1);
        return () => {
          clearTimeout(rt)
        }
      }), [Bt, rt]);
      return [Bt, (rt, Bt) => {
        St((kt => {
          const St = new Map(kt);
          return St.set(rt, function(tt, rt, Bt) {
            return {
              value: tt,
              atMs: Bt,
              armed: !Object.is(tt, rt)
            }
          }(Bt, tt(rt), Date.now())), St
        }))
      }]
    }
    const bd = "buildAFactory2Game:";

    function md(tt) {
      let {
        message: rt,
        itemNames: Bt
      } = tt;
      const St = Xg(),
        {
          t: Nt
        } = (0, iS.B)(),
        [gt, Lt] = (0, kt.useState)(!1),
        [Yt, Dt] = function(tt) {
          const [rt, Bt] = cd((rt => tt.includes(rt)), tt);
          return [Pd(rt, tt), Bt]
        }(rt.baf2CoreBankPaused),
        dt = new Set(Yt),
        xt = [...rt.baf2CoreBanked];
      for (const kt of dt) xt.some((tt => {
        let [rt] = tt;
        return rt === kt
      })) || xt.push([kt, 0]);
      return 0 === xt.length ? null : (0, xN.jsxs)("div", {
        className: "Baf2CoreBank",
        children: [(0, xN.jsxs)("button", {
          type: "button",
          className: "Baf2CoreBankSummary",
          "aria-expanded": gt,
          onClick: () => {
            Lt(!gt)
          },
          children: [(0, xN.jsx)("span", {
            className: "Baf2CoreBankTitle",
            children: Nt(`${bd}coreBankedLater`)
          }), (0, xN.jsx)("span", {
            className: "Baf2CoreBankIcons",
            children: xt.map((tt => {
              let [rt, Bt] = tt;
              const kt = dt.has(rt);
              return (0, xN.jsxs)("span", {
                className: xS()({
                  Paused: kt
                }),
                title: kt ? Nt(`${bd}coreBankPausedTag`) : void 0,
                children: [(0, xN.jsx)("span", {
                  className: "Baf2PanelIcon",
                  children: (0, xN.jsx)(fS.e, {
                    itemName: rt,
                    amount: 0
                  })
                }), Bt, kt && (0, xN.jsx)(WS.b, {
                  name: "pause"
                })]
              }, rt)
            }))
          }), (0, xN.jsx)(WS.b, {
            name: gt ? "angle-up" : "angle-down"
          })]
        }), gt && (0, xN.jsxs)(xN.Fragment, {
          children: [(0, xN.jsx)("ul", {
            children: xt.map((tt => {
              let [rt, kt] = tt;
              const gt = dt.has(rt);
              return (0, xN.jsxs)("li", {
                children: [(0, xN.jsxs)(Kd, {
                  item: rt,
                  itemNames: Bt,
                  children: [(0, xN.jsx)("span", {
                    className: "Baf2CoreBankAmount",
                    children: kt
                  }), gt && (0, xN.jsx)("em", {
                    className: "Baf2CoreBankPausedTag",
                    children: Nt(`${bd}coreBankPausedTag`)
                  })]
                }), (0, xN.jsxs)("span", {
                  className: "Baf2CoreBankActions",
                  children: [(0, xN.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton",
                    disabled: 0 === kt,
                    onClick: () => {
                      St.send(Zt, {
                        baf2CoreAction: "withdraw",
                        baf2CoreItem: rt,
                        baf2CoreAmount: kt
                      })
                    },
                    children: Nt(`${bd}coreTake`)
                  }), (0, xN.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton Secondary",
                    onClick: () => {
                      St.send(Zt, {
                        baf2CoreAction: "bankPause",
                        baf2CoreItem: rt
                      }), Dt(rt, !gt)
                    },
                    children: Nt(gt ? `${bd}coreBankResume` : `${bd}coreBankStop`)
                  })]
                })]
              }, rt)
            }))
          }), (0, xN.jsx)("p", {
            className: "Baf2CoreHint",
            children: Nt(`${bd}coreBankNote`)
          })]
        })]
      })
    }
    const yd = "buildAFactory2Game:";

    function Fd(tt) {
      const rt = Math.max(0, Math.floor(tt));
      return `${Math.floor(rt/60)}:${String(rt%60).padStart(2,"0")}`
    }

    function pd(tt) {
      let {
        item: rt
      } = tt;
      return (0, xN.jsx)("div", {
        className: "Baf2PanelIcon",
        children: (0, xN.jsx)(fS.e, {
          itemName: rt,
          amount: 0
        })
      })
    }

    function sd() {
      return (0, xN.jsx)("div", {
        className: "Baf2PanelIcon Baf2CoreChargeBolt",
        children: (0, xN.jsx)(WS.b, {
          name: "bolt"
        })
      })
    }

    function Cd(tt) {
      let {
        charge: rt,
        hint: Bt,
        itemNames: kt
      } = tt;
      const St = Xg(),
        {
          t: Nt
        } = (0, iS.B)(),
        [gt, Lt, Yt, Dt, dt, xt, nt] = rt,
        [Ut, Mt] = function(tt) {
          var rt;
          const [Bt, kt] = cd((() => tt), tt);
          return [Od(null !== (rt = Bt.get("")) && void 0 !== rt ? rt : null, tt), tt => {
            kt("", tt)
          }]
        }(nt),
        it = Ut === nt ? xt : !Ut,
        Wt = Dt >= dt,
        ft = gt.find((tt => {
          let [, rt, Bt] = tt;
          return Bt < .9 * rt
        }));
      let Kt = `${yd}coreChargeWaiting`,
        Xt = {};
      return Wt ? Kt = `${yd}coreChargeDone` : Ut ? Kt = `${yd}coreChargeStopped` : it && Bt ? (Kt = `${yd}${Bt[0]}`, Xt = {
        item: (0, lS.g)(Nt, Bt[1])
      }) : it && ft ? (Kt = `${yd}coreChargeShort`, Xt = {
        item: (0, lS.g)(Nt, ft[0])
      }) : it && Lt > 0 && !Yt ? Kt = `${yd}coreChargePower` : it && (Kt = `${yd}coreChargeRunning`), (0, xN.jsxs)("div", {
        className: xS()("Baf2CoreCharge", {
          Waiting: !it && !Wt,
          Done: Wt
        }),
        children: [(0, xN.jsxs)("h4", {
          children: [Nt(`${yd}coreChargeTitle`), (0, xN.jsx)("span", {
            children: Nt(`${yd}coreChargeProgress`, {
              done: Fd(Dt),
              need: Fd(dt)
            })
          })]
        }), (0, xN.jsx)("div", {
          className: "Baf2CoreChargeProgress",
          children: (0, xN.jsx)("div", {
            style: {
              width: 100 * Math.min(Dt, dt) / dt + "%"
            }
          })
        }), (0, xN.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [gt.map((tt => {
            var rt;
            let [Bt, St, gt] = tt;
            const Lt = gt >= .9 * St;
            return (0, xN.jsxs)("li", {
              className: xS()({
                Done: Lt,
                Short: it && !Lt
              }),
              children: [(0, xN.jsx)(pd, {
                item: Bt
              }), (0, xN.jsxs)("div", {
                className: "Baf2CoreNeedText",
                children: [(0, xN.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, xN.jsx)(KS.c, {
                    text: null !== (rt = kt[Bt]) && void 0 !== rt ? rt : Bt
                  }), (0, xN.jsx)("span", {
                    children: Nt(`${yd}coreChargeItem`, {
                      now: String(gt),
                      need: String(St)
                    })
                  })]
                }), (0, xN.jsx)("div", {
                  className: "Baf2CoreBar",
                  children: (0, xN.jsx)("div", {
                    style: {
                      width: `${Math.min(100,100*gt/St)}%`
                    }
                  })
                })]
              })]
            }, Bt)
          })), Lt > 0 && (0, xN.jsxs)("li", {
            className: xS()("Baf2CoreChargePower", {
              Short: it && !Yt
            }),
            children: [(0, xN.jsx)(sd, {}), (0, xN.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, xN.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, xN.jsx)("span", {
                  children: Nt(`${yd}coreChargePowerRow`, {
                    power: Nr(Lt)
                  })
                })
              })
            })]
          })]
        }), (0, xN.jsx)("p", {
          className: "Baf2CoreHint",
          children: Nt(Kt, Xt)
        }), !Wt && (it || Ut) && (0, xN.jsx)("button", {
          type: "button",
          className: xS()("Baf2CoreChargeToggle", {
            Stopped: Ut
          }),
          onClick: () => {
            St.send(Zt, {
              baf2CoreAction: "chargePause"
            }), Mt(!Ut)
          },
          children: Nt(Ut ? `${yd}coreChargeRestart` : `${yd}coreChargeStop`)
        })]
      })
    }

    function Vd(tt) {
      let {
        charge: rt,
        reached: Bt,
        itemNames: kt
      } = tt;
      const {
        t: St
      } = (0, iS.B)();
      return (0, xN.jsxs)("div", {
        className: xS()("Baf2CoreCharge", {
          Done: Bt
        }),
        children: [(0, xN.jsxs)("h4", {
          children: [St(`${yd}coreChargeTitle`), (0, xN.jsx)("span", {
            children: St(`${yd}coreChargeSpecTime`, {
              time: Fd(rt.seconds)
            })
          })]
        }), (0, xN.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [rt.items.map((tt => {
            var rt;
            let {
              item: Nt,
              amount: gt
            } = tt;
            return (0, xN.jsxs)("li", {
              className: xS()({
                Done: Bt
              }),
              children: [(0, xN.jsx)(pd, {
                item: Nt
              }), (0, xN.jsx)("div", {
                className: "Baf2CoreNeedText",
                children: (0, xN.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, xN.jsx)(KS.c, {
                    text: null !== (rt = kt[Nt]) && void 0 !== rt ? rt : Nt
                  }), (0, xN.jsx)("span", {
                    children: St(`${yd}coreChargeSpecItem`, {
                      need: String(gt)
                    })
                  })]
                })
              })]
            }, Nt)
          })), rt.powerPerS > 0 && (0, xN.jsxs)("li", {
            className: "Baf2CoreChargePower",
            children: [(0, xN.jsx)(sd, {}), (0, xN.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, xN.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, xN.jsx)("span", {
                  children: St(`${yd}coreChargePowerRow`, {
                    power: Nr(rt.powerPerS)
                  })
                })
              })
            })]
          })]
        })]
      })
    }
    const Td = "buildAFactory2Game:";

    function ud(tt) {
      let {
        def: rt,
        reached: Bt,
        banked: kt,
        itemNames: St
      } = tt;
      const {
        t: Nt
      } = (0, iS.B)();
      return (0, xN.jsx)("ul", {
        className: "Baf2CoreCost",
        children: rt.cost.map((tt => {
          let {
            item: rt,
            amount: gt
          } = tt;
          const Lt = Bt ? 0 : kt(rt);
          return (0, xN.jsx)("li", {
            children: (0, xN.jsx)(Kd, {
              item: rt,
              itemNames: St,
              children: (0, xN.jsx)("span", {
                className: "Baf2CoreCostAmount",
                children: Lt > 0 ? Nt(`${Td}coreBankedFor`, {
                  amount: String(Lt),
                  total: String(gt)
                }) : `\xd7${gt}`
              })
            })
          }, rt)
        }))
      })
    }

    function Jd(tt, rt) {
      if (rt >= dt()) return tt(`${Td}coreMaxTier`);
      const Bt = Dt[rt + 1];
      return Bt && !Bt.startsWith("upgradeCore") ? tt(`${Td}coreGateQuest`, {
        quest: tt(`${Td}quest_${Bt}`)
      }) : tt(`${Td}coreGateClosed`)
    }

    function Ad() {
      const {
        t: tt
      } = (0, iS.B)(), rt = Xg(), Bt = (0, kt.useRef)(null), St = (0, kt.useRef)(Date.now());
      return OD(!0, Bt), (0, xN.jsx)("div", {
        ref: Bt,
        className: "Baf2CoreGrow",
        children: (0, xN.jsx)(Yg.l, {
          className: "Baf2CoreGrowButton",
          onClick: () => {
            Date.now() - St.current >= 600 && rt.send(Zt, {
              baf2CoreAction: "submit"
            })
          },
          children: tt(`${Td}coreGrow`)
        })
      })
    }

    function qd(tt) {
      let {
        message: rt,
        itemNames: Bt,
        next: kt
      } = tt;
      const St = Xg(),
        {
          t: Nt
        } = (0, iS.B)(),
        gt = rt.baf2CoreTier,
        Lt = rt.baf2CoreReady,
        Yt = rt.baf2CoreNeeds.filter((tt => {
          let [, rt, Bt, kt] = tt;
          return kt > 0 && rt < Bt
        })),
        Dt = rt.baf2CoreNeeds.every((tt => {
          let [, rt, Bt] = tt;
          return rt >= Bt
        })),
        dt = rt.baf2CoreKeep;
      return (0, xN.jsxs)("div", {
        className: "Baf2CoreBody",
        children: [(0, xN.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [Lt && (0, xN.jsx)(Ad, {}), (0, xN.jsx)("h3", {
            children: Nt(`${Td}coreBring`)
          }), (0, xN.jsx)("ul", {
            className: "Baf2CoreNeeds",
            children: rt.baf2CoreNeeds.map((tt => {
              let [rt, kt, gt, Lt] = tt;
              return (0, xN.jsxs)("li", {
                className: xS()({
                  Done: kt >= gt
                }),
                children: [(0, xN.jsx)("div", {
                  className: "Baf2PanelIcon",
                  children: (0, xN.jsx)(fS.e, {
                    itemName: rt,
                    amount: 0
                  })
                }), (0, xN.jsxs)("div", {
                  className: "Baf2CoreNeedText",
                  children: [(0, xN.jsxs)("div", {
                    className: "Baf2CoreNeedName",
                    children: [(0, xN.jsx)(KS.c, {
                      text: Bt[rt]
                    }), (0, xN.jsxs)("span", {
                      children: [kt, "/", gt]
                    })]
                  }), (0, xN.jsxs)("div", {
                    className: "Baf2CoreBar",
                    children: [(0, xN.jsx)("div", {
                      style: {
                        width: 100 * kt / gt + "%"
                      }
                    }), Lt > 0 && (0, xN.jsx)("div", {
                      className: "Baf2CoreBarHeld",
                      style: {
                        width: 100 * Lt / gt + "%"
                      }
                    })]
                  })]
                }), Lt > 0 && kt < gt && (0, xN.jsx)("button", {
                  type: "button",
                  className: "Baf2CoreDepositButton",
                  onClick: () => {
                    St.send(Zt, {
                      baf2CoreAction: "deposit",
                      baf2CoreItem: rt
                    })
                  },
                  children: Nt(`${Td}coreDeposit`, {
                    amount: String(Lt)
                  })
                })]
              }, rt)
            }))
          }), rt.baf2CoreCharge && (0, xN.jsx)(Cd, {
            charge: rt.baf2CoreCharge,
            hint: rt.baf2CoreChargeHint,
            itemNames: Bt
          }), !Lt && Yt.length > 1 && (0, xN.jsx)(Yg.l, {
            className: "Baf2CoreHandOver",
            onClick: () => {
              St.send(Zt, {
                baf2CoreAction: "submit"
              })
            },
            children: Nt(`${Td}coreHandOver`)
          }), !Lt && void 0 !== dt && (0, xN.jsx)("p", {
            className: "Baf2CoreHint",
            children: Nt(`${Td}coreKeepRest`, {
              item: (0, lS.g)(Nt, dt)
            })
          }), !Lt && !Dt && 0 === Yt.length && void 0 === dt && (0, xN.jsx)("p", {
            className: "Baf2CoreHint",
            children: Nt(`${Td}coreNothingHeld`)
          }), (0, xN.jsx)(md, {
            message: rt,
            itemNames: Bt
          })]
        }), (0, xN.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, xN.jsx)("h3", {
            children: Nt(`${Td}coreRewards`)
          }), (0, xN.jsx)(wd, {
            def: kt,
            tier: gt + 1,
            itemNames: Bt
          })]
        })]
      })
    }

    function zd(tt) {
      let {
        message: rt,
        itemNames: Bt,
        shown: kt
      } = tt;
      const {
        t: St
      } = (0, iS.B)(), Nt = rt.baf2CoreTier, gt = ft(kt), Lt = kt <= Nt, Yt = new Map(rt.baf2CoreBanked), Dt = !Kt(Nt, Xt(rt)) && kt === Nt;
      return (0, xN.jsxs)("div", {
        className: xS()("Baf2CoreBody", {
          Locked: !Lt
        }),
        children: [(0, xN.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, xN.jsx)("h3", {
            children: St(Lt ? `${Td}coreItTook` : `${Td}coreItNeeds`)
          }), 0 === gt.cost.length && (0, xN.jsx)("p", {
            className: "Baf2CoreHint",
            children: St(`${Td}coreTierStart`)
          }), gt.cost.length > 0 && (0, xN.jsx)(ud, {
            def: gt,
            reached: Lt,
            banked: tt => {
              var rt;
              return function(tt, rt, Bt, kt) {
                let St = tt;
                for (let gt = rt + 2; gt <= Bt; gt++) {
                  var Nt;
                  const tt = ft(gt).cost.find((tt => tt.item === kt)),
                    rt = Math.min(St, null !== (Nt = null === tt || void 0 === tt ? void 0 : tt.amount) && void 0 !== Nt ? Nt : 0);
                  if (gt === Bt) return rt;
                  St -= rt
                }
                return 0
              }(null !== (rt = Yt.get(tt)) && void 0 !== rt ? rt : 0, Nt, kt, tt)
            },
            itemNames: Bt
          }), gt.charge && (0, xN.jsx)(Vd, {
            charge: gt.charge,
            reached: Lt,
            itemNames: Bt
          }), Dt && (0, xN.jsxs)(xN.Fragment, {
            children: [(0, xN.jsx)("p", {
              className: "Baf2CoreHint",
              children: Jd(St, Nt)
            }), (0, xN.jsx)(md, {
              message: rt,
              itemNames: Bt
            })]
          })]
        }), (0, xN.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, xN.jsx)("h3", {
            children: St(Lt ? `${Td}coreGave` : `${Td}coreLockedRewards`)
          }), (0, xN.jsx)(wd, {
            def: gt,
            tier: kt,
            itemNames: Bt
          })]
        })]
      })
    }

    function ld(tt, rt) {
      const {
        key: Bt,
        params: kt
      } = Ut(rt - 1, {
        tier: "coreLockedHint",
        stage: "coreLockedStageHint",
        atomic: "coreLockedAtomicHint"
      });
      return tt(`${Td}${Bt}`, kt)
    }
    const od = "buildAFactory2Game:",
      ed = {
        coreTierReached: "coreStageReached",
        coreTierNext: "coreStageNext",
        coreTierLocked: "coreStageLocked"
      },
      Hd = {
        coreTierReached: "coreAtomicReached",
        coreTierNext: "coreAtomicNext",
        coreTierLocked: "coreAtomicLocked"
      };

    function vd(tt) {
      let {
        view: rt,
        close: Bt,
        askIslands: St
      } = tt;
      const {
        t: Nt
      } = (0, iS.B)(), [gt, Lt] = (0, kt.useState)(!1);
      (0, kt.useEffect)((() => {
        if (!gt) return;
        const tt = window.setTimeout((() => {
          Lt(!1)
        }), hS.e);
        return () => {
          window.clearTimeout(tt)
        }
      }), [gt]);
      const {
        message: Yt,
        itemNames: Dt
      } = rt, dt = Yt.baf2CoreTier, xt = ft(dt), nt = Kt(dt, Xt(Yt)), [it, Wt] = Yt.baf2CoreMachines, [Zt, Qt] = Yt.baf2CoreBelts, wt = Yt.baf2CoreStorage, ht = Yt.baf2CoreReady, [Ot, jt] = (0, kt.useState)(null), Pt = (null === Ot || void 0 === Ot ? void 0 : Ot.at) === dt && Ot.ready === ht ? Ot.tier : nt ? dt + 1 : dt;
      let ct = "coreTierLocked";
      Pt <= dt ? ct = "coreTierReached" : Pt === dt + 1 && (ct = "coreTierNext");
      const bt = Nt(`${od}${ft(Pt).nameKey}`),
        mt = Pt === dt + 1 ? nt : null,
        yt = Ut(Pt, {
          tier: ct,
          stage: ed[ct],
          atomic: Hd[ct]
        }),
        Ft = Nt(`${od}${yt.key}`, {
          ...yt.params,
          name: bt
        }),
        pt = Ut(dt, Mt),
        st = Nt(`${od}${pt.key}`, {
          ...pt.params,
          name: Nt(`${od}${xt.nameKey}`)
        });
      return (0, xN.jsx)(Lg.d, {
        close: Bt,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2CoreOverlay",
        children: (0, xN.jsxs)("section", {
          className: "Baf2Panel Baf2CorePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2CoreTitle",
          children: [(0, xN.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, xN.jsxs)("div", {
              children: [(0, xN.jsx)("h2", {
                id: "baf2CoreTitle",
                children: Nt(`${od}coreTitle`)
              }), void 0 !== Yt.baf2CoreIslandName && (0, xN.jsx)("p", {
                className: "Baf2CoreIsland",
                children: Yt.baf2CoreIslandName
              }), (0, xN.jsxs)("p", {
                className: "Baf2CoreStatus",
                children: [(0, xN.jsx)("span", {
                  children: st
                }), (0, xN.jsx)("span", {
                  className: xS()({
                    Full: it >= Wt
                  }),
                  children: Nt(`${od}coreMachineCount`, {
                    amount: String(it),
                    total: String(Wt)
                  })
                }), (0, xN.jsx)("span", {
                  className: xS()({
                    Full: Zt >= Qt
                  }),
                  children: Nt(`${od}coreBeltCount`, {
                    amount: String(Zt),
                    total: String(Qt)
                  })
                }), void 0 !== wt && (0, xN.jsx)("span", {
                  className: xS()({
                    Full: wt[0] >= wt[1]
                  }),
                  children: Nt(`${od}coreStorageCount`, {
                    amount: String(wt[0]),
                    total: String(wt[1])
                  })
                })]
              })]
            }), (0, xN.jsxs)("div", {
              className: "Baf2CoreHeaderActions",
              children: [Yt.baf2CoreIslands && (0, xN.jsx)(Yg.g, {
                className: "Baf2CoreIslandsButton",
                disabled: gt,
                onClick: () => {
                  Lt(!0), St()
                },
                children: Nt(`${od}islandsOpenButton`)
              }), (0, xN.jsx)(Yg.k, {
                onClick: Bt
              })]
            })]
          }), (0, xN.jsx)(Wd, {
            tier: dt,
            shown: Pt,
            iM: tt => {
              jt({
                tier: tt,
                at: dt,
                ready: ht
              })
            }
          }), (0, xN.jsxs)("p", {
            className: "Baf2CoreLadderCaption",
            children: [Ft, Pt > dt + 1 && (0, xN.jsx)("span", {
              className: "Baf2CoreLockedHint",
              children: ld(Nt, Pt)
            })]
          }), 6 === Pt && Pt > dt && (0, xN.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: Nt(`${od}coreStagesNote`)
          }), 11 === Pt && Pt > dt && (0, xN.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: Nt(`${od}coreAtomicNote`)
          }), mt && (0, xN.jsx)(qd, {
            message: Yt,
            itemNames: Dt,
            next: mt
          }), !mt && (0, xN.jsx)(zd, {
            message: Yt,
            itemNames: Dt,
            shown: Pt
          })]
        })
      })
    }
    const Id = {
      stepDropToRuin: "ruin",
      stepDropToOldWorks: "works",
      stepCometDrop: "comet",
      stepIsotopeAfterComet: "comet",
      stepCometOwedReady: "owed",
      stepIsotopeReady: "owed",
      stepIsotopeAgain: "owed",
      stepIsotopeAgainHome: "owed",
      stepCometThenDig: "owed",
      stepDropToDig: "dig"
    };
    const Gd = [{
      item: "Machine Parts",
      nameKey: "item:machineParts",
      useKey: "buildAFactory2Game:dropSalvageParts"
    }, {
      item: vS,
      nameKey: "item:relayCoil",
      useKey: "buildAFactory2Game:dropSalvageCoil",
      params: {
        amount: String(2)
      }
    }, {
      item: "Deposit Seed (Copper)",
      nameKey: "buildAFactory2Game:dropSalvageSeedName",
      useKey: "buildAFactory2Game:dropSalvageSeed"
    }];

    function Rd(tt) {
      return tt.baf2DropCometOreOnly ? "dropCometOre" : tt.baf2DropCometIsotope ? "seed" === tt.baf2DropCometIsotope ? "dropCometIsotopeSeed" : "dropCometIsotope" : "dropCometDistance"
    }

    function Ed(tt) {
      let {
        message: rt,
        quests: Bt,
        close: St,
        leave: Nt
      } = tt;
      const gt = Xg(),
        {
          t: Lt
        } = (0, iS.B)(),
        Yt = (0, aD.g)(OS, Bt.get()),
        Dt = function(tt) {
          var rt;
          if (!mt(tt.tutorial)) return null;
          const Bt = tt.rows.find((tt => tt.current)),
            kt = Bt ? Id[Bt.key] : void 0;
          return null !== (rt = null !== kt && void 0 !== kt ? kt : tt.side ? Id[tt.side.row.key] : void 0) && void 0 !== rt ? rt : null
        }(Yt),
        dt = null === Yt.tier || RS(Yt.tier),
        xt = dt ? Gd : Gd.filter((tt => {
          let {
            item: rt
          } = tt;
          return rt !== vS
        })),
        [nt, Ut] = (0, kt.useState)(null),
        Mt = null !== nt && void 0 !== nt ? nt : !rt.baf2DropFoundSalvage && dt,
        it = rt.baf2DropRuinDistance,
        Wt = rt.baf2DropComet,
        ft = rt.baf2DropOldWorks,
        Kt = rt.baf2DropGrove,
        Zt = function(tt) {
          return 2 + Number(void 0 !== tt.baf2DropComet) + Number(!!tt.baf2DropOwedComet || void 0 !== tt.baf2DropOwedWaitMinutes) + Number(void 0 !== tt.baf2DropDigDistance) + Number(void 0 !== tt.baf2DropOldWorks) + Number(void 0 !== tt.baf2DropGrove)
        }(rt),
        Xt = tt => {
          gt.send("baf2Drop", {
            baf2DropTo: tt
          }), Nt()
        };
      let Qt = Lt("buildAFactory2Game:dropRuinNone");
      if (null !== it) {
        let tt = rt.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
        rt.baf2DropRuinOldWorks && (tt = "dropRuinOldWorks");
        const Bt = void 0 === rt.baf2DropRuinCluster ? Lt("buildAFactory2Game:dropRuinOpen") : Lt("buildAFactory2Game:dropRuinCluster", {
          count: String(rt.baf2DropRuinCluster)
        });
        Qt = `${Lt(`buildAFactory2Game:${tt}`,{distance:String(it)})} ${Bt}`
      }
      let wt = Lt("buildAFactory2Game:dropBelowDescription");
      void 0 !== rt.baf2DropBelowLook && (wt = Lt("buildAFactory2Game:dropBelowLook", {
        look: Lt(rt.baf2DropBelowLook)
      }));
      const ht = "buildAFactory2Game:wildsRegion_survivorGrove" === rt.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
        Ot = DN(Lt, 60 * function(tt) {
          const [rt, Bt] = (0, kt.useState)((() => Date.now())), [St, Nt] = (0, kt.useState)(rt);
          return (0, kt.useEffect)((() => {
            const tt = Date.now();
            Bt(tt), Nt(tt)
          }), [tt]), (0, kt.useEffect)((() => {
            const tt = window.setInterval((() => {
              Nt(Date.now())
            }), 1e4);
            return () => {
              window.clearInterval(tt)
            }
          }), []), Math.max(1, tt.baf2DropRenewMinutes - Math.floor((St - rt) / 6e4))
        }(rt)),
        jt = function(tt, rt, Bt) {
          return "ruin" === tt && !Bt || "owed" === tt && !rt.baf2DropOwedComet ? null : tt
        }(Dt, rt, null !== it),
        Pt = function(tt) {
          for (var rt = arguments.length, Bt = new Array(rt > 1 ? rt - 1 : 0), kt = 1; kt < rt; kt++) Bt[kt - 1] = arguments[kt];
          return xS()("Baf2DropTile", ...Bt, {
            Wanted: jt === tt
          })
        };
      return (0, xN.jsx)(Lg.d, {
        close: St,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, xN.jsxs)("section", {
          className: xS()("Baf2Panel Baf2DropMap", {
            Many: Zt >= 5
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2DropMapTitle",
          children: [(0, xN.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, xN.jsxs)("div", {
              children: [(0, xN.jsx)("h2", {
                id: "baf2DropMapTitle",
                children: Lt("buildAFactory2Game:dropMapTitle")
              }), (0, xN.jsx)("p", {
                children: Lt("buildAFactory2Game:dropMapSubtitle")
              })]
            }), (0, xN.jsx)(Yg.k, {
              onClick: St
            })]
          }), (0, xN.jsxs)("div", {
            className: "Baf2DropTiles",
            children: [void 0 !== Wt && (0, xN.jsxs)(Yg.D, {
              className: Pt("comet", "Baf2DropComet"),
              onClick: () => {
                Xt("comet")
              },
              children: [(0, xN.jsx)("strong", {
                children: Lt("buildAFactory2Game:dropComet")
              }), (0, xN.jsx)("span", {
                children: Lt(`buildAFactory2Game:${Rd(rt)}`, {
                  distance: String(Wt)
                })
              })]
            }), rt.baf2DropOwedComet && (0, xN.jsxs)(Yg.D, {
              className: Pt("owed", "Baf2DropComet"),
              onClick: () => {
                Xt("owed")
              },
              children: [(0, xN.jsx)("strong", {
                children: Lt("buildAFactory2Game:dropOwedComet")
              }), (0, xN.jsx)("span", {
                children: rt.baf2DropOwedIsotope ? Lt("buildAFactory2Game:dropOwedIsotopeDescription") : Lt("buildAFactory2Game:dropOwedCometDescription")
              })]
            }), void 0 !== rt.baf2DropOwedWaitMinutes && (0, xN.jsxs)(Yg.D, {
              className: Pt("owed", "Baf2DropComet"),
              disabled: !0,
              onClick: () => {},
              children: [(0, xN.jsx)("strong", {
                children: Lt("buildAFactory2Game:dropOwedComet")
              }), (0, xN.jsx)("span", {
                children: Lt("buildAFactory2Game:dropOwedCometWait", {
                  minutes: String(rt.baf2DropOwedWaitMinutes)
                })
              })]
            }), (0, xN.jsxs)(Yg.g, {
              className: Pt("below"),
              onClick: () => {
                Xt("below")
              },
              children: [(0, xN.jsx)("strong", {
                children: Lt("buildAFactory2Game:dropBelow")
              }), (0, xN.jsx)("span", {
                children: wt
              })]
            }), void 0 !== rt.baf2DropDigDistance && (0, xN.jsxs)(Yg.n, {
              className: Pt("dig"),
              onClick: () => {
                Xt("dig")
              },
              children: [(0, xN.jsx)("strong", {
                children: Lt("buildAFactory2Game:dropDig")
              }), (0, xN.jsx)("span", {
                children: Lt("buildAFactory2Game:dropDigDescription", {
                  distance: String(rt.baf2DropDigDistance),
                  y: YN(rt.baf2DropDigY)
                })
              })]
            }), void 0 !== Kt && (0, xN.jsxs)(Yg.n, {
              className: Pt("grove", "Baf2DropGrove"),
              onClick: () => {
                Xt("grove")
              },
              children: [(0, xN.jsx)("strong", {
                children: Lt("buildAFactory2Game:dropGrove")
              }), (0, xN.jsx)("span", {
                children: Lt(`buildAFactory2Game:${ht}`, {
                  distance: String(Kt)
                })
              })]
            }), (0, xN.jsxs)(Yg.l, {
              className: Pt("ruin"),
              disabled: null === it,
              onClick: () => {
                Xt("ruin")
              },
              children: [(0, xN.jsx)("strong", {
                children: Lt("buildAFactory2Game:dropRuin")
              }), (0, xN.jsx)("span", {
                children: Qt
              })]
            }), void 0 !== ft && (0, xN.jsxs)(Yg.R, {
              className: Pt("works"),
              onClick: () => {
                Xt("works")
              },
              children: [(0, xN.jsx)("strong", {
                children: Lt("buildAFactory2Game:dropOldWorks")
              }), (0, xN.jsx)("span", {
                children: Lt("buildAFactory2Game:dropOldWorksDescription", {
                  distance: String(ft)
                })
              })]
            })]
          }), (0, xN.jsx)("p", {
            className: "Baf2DropRenew",
            children: Lt("buildAFactory2Game:dropRenew", {
              time: Ot
            })
          }), (0, xN.jsxs)("details", {
            className: "Baf2DropSalvage",
            open: Mt,
            onToggle: tt => {
              tt.currentTarget.open !== Mt && Ut(tt.currentTarget.open)
            },
            children: [(0, xN.jsx)("summary", {
              children: Lt("buildAFactory2Game:dropSalvageWhat")
            }), (0, xN.jsx)("p", {
              children: Lt("buildAFactory2Game:dropSalvageIntro")
            }), (0, xN.jsx)("ul", {
              children: xt.map((tt => {
                let {
                  item: rt,
                  nameKey: Bt,
                  useKey: kt,
                  params: St
                } = tt;
                return (0, xN.jsxs)("li", {
                  children: [(0, xN.jsx)("span", {
                    className: "Baf2PanelIcon",
                    children: (0, xN.jsx)(fS.e, {
                      itemName: rt,
                      amount: 0
                    })
                  }), (0, xN.jsxs)("span", {
                    children: [(0, xN.jsx)("strong", {
                      children: Lt(Bt)
                    }), ": ", Lt(kt, St)]
                  })]
                }, rt)
              }))
            })]
          })]
        })
      })
    }
    const tx = "buildAFactory2Game:";

    function rx(tt, rt) {
      return tt.sendIslandEdit(kr, {
        baf2CoopAction: "leave",
        baf2IslandId: rt.baf2IslandId
      })
    }

    function Bx(tt) {
      let {
        card: rt,
        canRename: Bt,
        done: St,
        t: Nt
      } = tt;
      const gt = Xg(),
        [Lt, Yt] = (0, kt.useState)(rt.baf2IslandName),
        Dt = tD(Lt),
        dt = "" === Dt || rD(Dt),
        xt = () => {
          !dt && Bt && (Dt !== rt.baf2IslandName ? St(gt.sendIslandEdit(Br, {
            baf2IslandsAction: "rename",
            baf2IslandId: rt.baf2IslandId,
            baf2IslandName: Dt
          })) : St(null))
        },
        nt = () => {
          St(null)
        };
      return (0, xN.jsxs)("div", {
        className: "Baf2IslandForm",
        ...wD(nt),
        children: [(0, xN.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [Nt(`${tx}islandsRenameLabel`), (0, xN.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: Lt,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: hD,
            onChange: tt => {
              Yt(tt.target.value)
            },
            ...QD(xt, nt)
          })]
        }), "" === Dt && (0, xN.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: Nt(`${tx}islandsRenameEmpty`)
        }), rD(Dt) && (0, xN.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: Nt(`${tx}islandsNameReserved`)
        }), (0, xN.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, xN.jsx)(Yg.n, {
            disabled: dt || !Bt,
            onClick: xt,
            children: Nt(`${tx}islandsRenameSave`)
          }), (0, xN.jsx)(Yg.g, {
            onClick: nt,
            children: Nt(`${tx}islandsCancel`)
          })]
        })]
      })
    }

    function kx(tt) {
      let {
        card: rt,
        canDelete: Bt,
        done: St,
        t: Nt
      } = tt;
      const gt = Xg(),
        [Lt, Yt] = (0, kt.useState)(""),
        Dt = function(tt, rt) {
          return tD(tt).toLowerCase() === tD(rt).toLowerCase()
        }(Lt, rt.baf2IslandName),
        dt = () => {
          Dt && Bt && St(gt.sendIslandEdit(Br, {
            baf2IslandsAction: "deleteIsland",
            baf2IslandId: rt.baf2IslandId
          }))
        },
        xt = () => {
          St(null)
        },
        nt = xD("name"),
        [Ut, Mt = ""] = Nt(`${tx}islandsDeleteConfirm`, {
          name: nt
        }).split(nt);
      return (0, xN.jsxs)("div", {
        className: "Baf2IslandForm Delete",
        ...wD(xt),
        children: [(0, xN.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [(0, xN.jsxs)("span", {
            children: [Ut, (0, xN.jsx)("strong", {
              children: rt.baf2IslandName
            }), Mt]
          }), (0, xN.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: Lt,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: hD,
            onChange: tt => {
              Yt(tt.target.value)
            },
            ...QD(dt, xt)
          })]
        }), fD(rt) && (0, xN.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Nt(`${tx}islandsDeleteLeftBack`)
        }), (0, xN.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, xN.jsx)(Yg.R, {
            disabled: !Dt || !Bt,
            onClick: dt,
            children: Nt(`${tx}islandsDeleteForGood`)
          }), (0, xN.jsx)(Yg.g, {
            onClick: xt,
            children: Nt(`${tx}islandsCancel`)
          })]
        })]
      })
    }

    function Sx(tt) {
      let {
        members: rt,
        t: Bt
      } = tt;
      const kt = rt.length;
      return (0, xN.jsxs)("p", {
        className: "Baf2IslandMembers",
        children: [(0, xN.jsxs)("span", {
          children: [1 === kt ? Bt(`${tx}islandsPlayersOne`) : Bt(`${tx}islandsPlayers`, {
            count: String(kt)
          }), " "]
        }), rt.map(((tt, rt) => (0, xN.jsxs)("span", {
          className: xS()("Baf2IslandMember", {
            Here: tt.baf2MemberHere
          }),
          title: tt.baf2MemberHere ? Bt(`${tx}islandsPlayerHere`) : void 0,
          children: [tt.baf2MemberName, rt < kt - 1 ? ", " : ""]
        }, tt.baf2MemberKey)))]
      })
    }

    function Nx(tt) {
      let {
        card: rt,
        answered: Bt,
        nowMs: St,
        t: Nt
      } = tt;
      const gt = Xg(),
        [Lt, Yt] = (0, kt.useState)(new Map),
        Dt = fD(rt);
      if (!Dt) return null;
      return (0, xN.jsxs)("div", {
        className: "Baf2IslandLeft",
        children: [(0, xN.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: Nt(`${tx}islandsLeftTitle`)
        }), (0, xN.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: Dt.left.map((tt => {
            const kt = tt.baf2LeftKey,
              dt = ZD(Lt.get(kt), Bt, St),
              xt = function(tt) {
                return 1 === tt ? [`${IY}islandsLeftItemsOne`] : [`${IY}islandsLeftItems`, {
                  count: String(tt)
                }]
              }(tt.baf2LeftItems);
            return (0, xN.jsx)("li", {
              className: xS()("Baf2IslandPerson", {
                Pending: dt
              }),
              children: (0, xN.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, xN.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: tt.baf2LeftName
                }), (0, xN.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: Nt(xt[0], xt[1])
                }), Dt.claim && (0, xN.jsx)(Yg.n, {
                  className: "Baf2IslandPersonButton",
                  disabled: dt,
                  onClick: () => {
                    (tt => {
                      const Bt = gt.sendIslandEdit(kr, {
                        baf2CoopAction: "claim",
                        baf2IslandId: rt.baf2IslandId,
                        baf2LeftKey: tt
                      });
                      Yt((rt => new Map(rt).set(tt, {
                        atMs: Date.now(),
                        answer: Bt
                      })))
                    })(kt)
                  },
                  children: Nt(`${tx}islandsClaim`)
                })]
              })
            }, kt)
          }))
        }), Dt.goThere && (0, xN.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Nt(`${tx}islandsClaimGoThere`)
        })]
      })
    }

    function gx(tt) {
      let {
        card: rt,
        view: Bt,
        blocked: St,
        maxIslands: Nt,
        answered: gt,
        nowMs: Lt,
        done: Yt,
        openSocial: Dt,
        t: dt
      } = tt;
      const xt = Xg(),
        [nt, Ut] = (0, kt.useState)(new Map),
        [Mt, it] = (0, kt.useState)(new Map),
        [Wt, ft] = (0, kt.useState)(null),
        Kt = (0, kt.useRef)(null);
      cD(Kt);
      const Zt = rt.baf2IslandId,
        Xt = rt.baf2IslandCoop,
        Qt = null !== Xt && void 0 !== Xt && Xt.baf2CoopMembers.some((tt => tt.baf2MemberKey === Wt)) ? Wt : null,
        wt = function(tt, rt) {
          const Bt = tt.baf2IslandCoop;
          return Bt && KD(Bt) || null !== rt ? void 0 : tt.baf2IslandInvitable
        }(rt, St),
        ht = function(tt, rt) {
          const Bt = tt.baf2IslandCoop;
          return Bt && KD(Bt) ? {
            key: `${IY}islandsCoopFull`,
            params: {
              max: String(Bt.baf2CoopMax)
            }
          } : void 0 !== tt.baf2IslandInvitable && null === rt || Bt && !Bt.baf2CoopManageHere ? null : "degraded" === rt || "stuck" === rt ? {
            key: `${IY}islandsInviteNotLoaded`
          } : null === rt || function(tt) {
            return "notHome" === tt || "wilds" === tt || "visiting" === tt
          }(rt) || ND(rt) ? {
            key: `${IY}islandsInviteGoThere`
          } : {
            key: `${IY}islandsInviteBusy`
          }
        }(rt, St),
        Ot = () => {
          var tt;
          ft(null), null === (tt = Kt.current) || void 0 === tt || tt.focus()
        };
      return (0, xN.jsxs)("div", {
        ref: Kt,
        tabIndex: -1,
        className: "Baf2IslandForm Baf2IslandPeople",
        ...wD(null === Qt ? Yt : Ot),
        children: [Xt && (0, xN.jsxs)(xN.Fragment, {
          children: [(0, xN.jsx)("p", {
            className: "Baf2IslandFormTitle",
            children: dt(`${tx}islandsPlayersTitle`, {
              count: String(Xt.baf2CoopMembers.length),
              max: String(Xt.baf2CoopMax)
            })
          }), (0, xN.jsx)("ul", {
            className: "Baf2IslandPeopleList",
            children: Xt.baf2CoopMembers.map(((tt, rt) => {
              const kt = tt.baf2MemberKey,
                St = ZD(nt.get(kt), gt, Lt);
              return (0, xN.jsxs)("li", {
                className: xS()("Baf2IslandPerson", {
                  Pending: St
                }),
                children: [(0, xN.jsxs)("div", {
                  className: "Baf2IslandPersonRow",
                  children: [(0, xN.jsx)("span", {
                    className: xS()("Baf2IslandPersonName", {
                      Here: tt.baf2MemberHere
                    }),
                    children: tt.baf2MemberName
                  }), tt.baf2MemberHere && (0, xN.jsx)("span", {
                    className: "Baf2IslandPersonTag",
                    children: dt(`${tx}islandsPlayerHere`)
                  }), 0 === rt && (0, xN.jsx)("span", {
                    className: "Baf2IslandPersonTag Owner",
                    children: dt(`${tx}islandsPlayerOwner`)
                  }), Bt.remove && rt > 0 && !St && Qt !== kt && (0, xN.jsx)(Yg.T, {
                    className: "Baf2IslandPersonButton",
                    onClick: () => {
                      var tt;
                      ft(kt), null === (tt = Kt.current) || void 0 === tt || tt.focus()
                    },
                    children: dt(`${tx}islandsRemove`)
                  })]
                }), Qt === kt && (0, xN.jsxs)("div", {
                  className: "Baf2IslandConfirm",
                  children: [(0, xN.jsx)("p", {
                    children: nD(dt, `${tx}islandsRemoveConfirm`, {
                      player: tt.baf2MemberName
                    })
                  }), (0, xN.jsxs)("div", {
                    className: "Baf2IslandButtons",
                    children: [(0, xN.jsx)(Yg.R, {
                      onClick: () => {
                        (tt => {
                          const rt = xt.sendIslandEdit(kr, {
                            baf2CoopAction: "removeMember",
                            baf2IslandId: Zt,
                            baf2MemberKey: tt.baf2MemberKey
                          });
                          Ut((Bt => new Map(Bt).set(tt.baf2MemberKey, {
                            atMs: Date.now(),
                            answer: rt
                          }))), Ot()
                        })(tt)
                      },
                      children: dt(`${tx}islandsRemoveYes`)
                    }), (0, xN.jsx)(Yg.g, {
                      onClick: Ot,
                      children: dt(`${tx}islandsCancel`)
                    })]
                  })]
                })]
              }, kt)
            }))
          })]
        }), (void 0 !== wt || null !== ht) && (0, xN.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: dt(`${tx}islandsInviteTitle`)
        }), !Xt && (void 0 !== wt || null !== ht) && (0, xN.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: dt(`${tx}islandsInviteShareNote`)
        }), 0 === (null === wt || void 0 === wt ? void 0 : wt.length) && (0, xN.jsx)(Lx, {
          openSocial: Dt,
          t: dt
        }), void 0 !== wt && wt.length > 0 && (0, xN.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: wt.map((tt => {
            const rt = !0 === tt.baf2InvitableSent || ZD(Mt.get(tt.baf2InvitableId), gt, Lt);
            return (0, xN.jsx)("li", {
              className: "Baf2IslandPerson",
              children: (0, xN.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, xN.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: tt.baf2InvitableName
                }), tt.baf2InvitableFull && !rt && (0, xN.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: dt(`${tx}islandsInviteTheirFull`, {
                    max: String(Nt)
                  })
                }), (rt || !tt.baf2InvitableFull) && (0, xN.jsx)(Yg.n, {
                  className: "Baf2IslandPersonButton",
                  disabled: rt,
                  onClick: () => {
                    (tt => {
                      const rt = xt.sendIslandEdit(kr, {
                        baf2CoopAction: "invite",
                        baf2IslandId: Zt,
                        baf2InvitableId: tt
                      });
                      it((Bt => new Map(Bt).set(tt, {
                        atMs: Date.now(),
                        answer: rt
                      })))
                    })(tt.baf2InvitableId)
                  },
                  children: dt(rt ? `${tx}islandsInvited` : `${tx}islandsInvite`)
                })]
              })
            }, tt.baf2InvitableId)
          }))
        }), ht && (0, xN.jsx)(yD, {
          note: ht,
          t: dt
        }), (0, xN.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, xN.jsx)(Yg.g, {
            onClick: Yt,
            children: dt(`${tx}islandsDone`)
          })
        })]
      })
    }

    function Lx(tt) {
      let {
        openSocial: rt,
        t: Bt
      } = tt;
      return (0, xN.jsxs)(xN.Fragment, {
        children: [(0, xN.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Bt(rt ? `${tx}islandsInviteNobody` : `${tx}islandsInviteNobodyGuest`)
        }), rt && (0, xN.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, xN.jsx)(Yg.g, {
            onClick: rt,
            children: Bt("socialBar:social")
          })
        })]
      })
    }

    function Yx(tt) {
      let {
        className: rt,
        text: Bt,
        ConfirmButton: St,
        confirmLabel: Nt,
        canConfirm: gt,
        send: Lt,
        done: Yt,
        t: Dt
      } = tt;
      const dt = (0, kt.useRef)(null);
      cD(dt);
      const xt = () => {
        Yt(null)
      };
      return (0, xN.jsxs)("div", {
        ref: dt,
        tabIndex: -1,
        className: xS()("Baf2IslandForm", rt),
        ...wD(xt),
        children: [(0, xN.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: Bt
        }), (0, xN.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, xN.jsx)(St, {
            disabled: !gt,
            onClick: () => {
              gt && Yt(Lt())
            },
            children: Nt
          }), (0, xN.jsx)(Yg.g, {
            onClick: xt,
            children: Dt(`${tx}islandsCancel`)
          })]
        })]
      })
    }

    function Dx(tt) {
      return "hidden" !== tt
    }

    function dx(tt) {
      var rt, Bt;
      let {
        card: St,
        keepOwn: Nt,
        blocked: gt,
        maxIslands: Lt,
        serverNowMs: Yt,
        nowMs: Dt,
        actions: dt,
        full: xt,
        waits: nt,
        answered: Ut,
        mode: Mt,
        setMode: it,
        pending: Wt,
        onSent: ft,
        switchTo: Kt,
        leave: Zt,
        coopOn: Xt,
        openSocial: Qt,
        t: wt
      } = tt;
      const ht = Xg(),
        Ot = St.baf2IslandActive,
        jt = Ot ? null : function(tt, rt) {
          if (tt <= 0) return null;
          const Bt = rt - tt;
          if (Bt < SN) return [`${IY}islandsPlayedJustNow`];
          if (Bt < GY) return [`${IY}islandsPlayedMinutes`, {
            minutes: String(Math.floor(Bt / SN))
          }];
          if (Bt < RY) return [`${IY}islandsPlayedHours`, {
            hours: String(Math.floor(Bt / GY))
          }];
          const kt = Math.floor(Bt / RY);
          return 1 === kt ? [`${IY}islandsPlayedDay`] : [`${IY}islandsPlayedDays`, {
            days: String(kt)
          }]
        }(St.baf2IslandLastPlayedMs, Yt),
        Pt = void 0 === (ct = St.baf2IslandItems) ? null : 0 === ct ? [`${IY}islandsItemsNone`] : 1 === ct ? [`${IY}islandsItemsOne`] : [`${IY}islandsItems`, {
          count: String(ct)
        }];
      var ct;
      const bt = function(tt) {
          return tt ? 1 === tt ? [`${IY}islandsWaitingOne`] : [`${IY}islandsWaiting`, {
            count: String(tt)
          }] : null
        }(St.baf2IslandWaiting),
        mt = St.baf2IslandUnreadable,
        yt = St.baf2IslandCoop,
        Ft = WD(St, dt, Nt, xt, Xt, gt),
        pt = (0, kt.useRef)(null);
      OD(null !== Mt, pt);
      const st = () => {
          var tt;
          it(null), null === (tt = pt.current) || void 0 === tt || tt.focus()
        },
        Ct = (tt, rt) => {
          st(), null !== tt && ft(tt, rt)
        },
        Vt = (tt, rt) => wt(`${tx}${tt}`, {
          time: DN(wt, rt)
        });
      return (0, xN.jsxs)("li", {
        ref: pt,
        tabIndex: -1,
        className: xS()("Baf2IslandCard", {
          Active: Ot,
          Pending: Wt,
          Shared: void 0 !== yt
        }),
        children: [(0, xN.jsxs)("div", {
          className: "Baf2IslandHead",
          children: [(0, xN.jsx)("strong", {
            className: "Baf2IslandName",
            children: St.baf2IslandName
          }), Ot && (0, xN.jsx)("span", {
            className: "Baf2IslandBadge",
            children: wt(`${tx}islandsOnThis`)
          }), yt && (0, xN.jsx)("span", {
            className: "Baf2IslandBadge Shared",
            children: wt(`${tx}islandsShared`)
          })]
        }), "member" === (null === yt || void 0 === yt ? void 0 : yt.baf2CoopRole) && (0, xN.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: nD(wt, `${tx}islandsSharedBy`, {
            owner: yt.baf2CoopOwner
          })
        }), void 0 !== mt && (0, xN.jsx)("p", {
          className: "Baf2IslandUnreadable",
          children: wt("newer" === mt ? `${tx}islandsUnreadable` : `${tx}islandsDamaged`)
        }), "corrupt" === mt && xt && (0, xN.jsx)("p", {
          className: "Baf2IslandStats",
          children: wt(`${tx}islandsDamagedFull`)
        }), void 0 === mt && (0, xN.jsxs)(xN.Fragment, {
          children: [(0, xN.jsx)(mD, {
            tier: St.baf2IslandTier,
            t: wt
          }), (0, xN.jsxs)("p", {
            className: "Baf2IslandStats",
            children: [(0, xN.jsx)("span", {
              children: 1 === St.baf2IslandQuestsDone ? wt(`${tx}islandsQuestsDoneOne`) : wt(`${tx}islandsQuestsDone`, {
                count: String(St.baf2IslandQuestsDone)
              })
            }), (0, xN.jsx)("span", {
              children: 1 === St.baf2IslandMachines ? wt(`${tx}islandsMachinesOne`) : wt(`${tx}islandsMachines`, {
                count: String(St.baf2IslandMachines)
              })
            }), Pt && (0, xN.jsx)("span", {
              children: wt(Pt[0], Pt[1])
            }), bt && (0, xN.jsx)("span", {
              className: "Baf2IslandWaiting",
              children: wt(bt[0], bt[1])
            }), jt && (0, xN.jsx)("span", {
              children: wt(jt[0], jt[1])
            })]
          })]
        }), yt && void 0 === yt.baf2CoopState && "people" !== Mt && (0, xN.jsx)(Sx, {
          members: yt.baf2CoopMembers,
          t: wt
        }), null === Mt && (0, xN.jsx)(Nx, {
          card: St,
          answered: Ut,
          nowMs: Dt,
          t: wt
        }), Ft.note && (0, xN.jsx)(yD, {
          note: Ft.note,
          className: xS()({
            Unreachable: void 0 !== (null === yt || void 0 === yt ? void 0 : yt.baf2CoopState)
          }),
          t: wt
        }), "rename" === Mt && (0, xN.jsx)(Bx, {
          card: St,
          canRename: "enabled" === Ft.rename,
          done: Ct,
          t: wt
        }), "delete" === Mt && (0, xN.jsx)(kx, {
          card: St,
          canDelete: "enabled" === Ft.delete,
          done: tt => {
            Ct(tt, yt ? "delete" : void 0)
          },
          t: wt
        }), "people" === Mt && (0, xN.jsx)(gx, {
          card: St,
          view: Ft,
          blocked: gt,
          maxIslands: Lt,
          answered: Ut,
          nowMs: Dt,
          done: st,
          openSocial: Qt,
          t: wt
        }), "leave" === Mt && (0, xN.jsx)(Yx, {
          className: "Leave",
          text: nD(wt, `${tx}islandsLeaveConfirm`, {
            island: St.baf2IslandName,
            owner: null !== (rt = null === (Bt = St.baf2IslandCoop) || void 0 === Bt ? void 0 : Bt.baf2CoopOwner) && void 0 !== rt ? rt : ""
          }),
          ConfirmButton: Yg.R,
          confirmLabel: wt(`${tx}islandsLeaveYes`),
          canConfirm: "enabled" === Ft.leave,
          send: () => rx(ht, St),
          done: tt => {
            Ct(tt, "leave"), null !== tt && Ot && Zt()
          },
          t: wt
        }), "unshare" === Mt && (0, xN.jsx)(Yx, {
          className: "Unshare",
          text: nD(wt, `${tx}islandsStopSharingConfirm`, {
            island: St.baf2IslandName
          }),
          ConfirmButton: Yg.n,
          confirmLabel: wt(`${tx}islandsStopSharing`),
          canConfirm: "enabled" === Ft.unshare,
          send: () => ht.sendIslandEdit(kr, {
            baf2CoopAction: "unshare",
            baf2IslandId: St.baf2IslandId
          }),
          done: tt => {
            Ct(tt), null !== tt && Zt()
          },
          t: wt
        }), null === Mt && !Wt && (0, xN.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": St.baf2IslandName,
          children: [Dx(Ft.switch) && (0, xN.jsx)(Yg.n, {
            disabled: "enabled" !== Ft.switch,
            onClick: Kt,
            children: "tryAgain" === Ft.switchLabel ? wt(`${tx}islandsTryAgain`) : nt.switch > 0 ? Vt("islandsSwitchIn", nt.switch) : wt(`${tx}islandsSwitch`)
          }), Dx(Ft.rename) && (0, xN.jsx)(Yg.g, {
            disabled: "enabled" !== Ft.rename,
            onClick: () => {
              it("rename")
            },
            children: wt(`${tx}islandsRename`)
          }), Dx(Ft.people) && (0, xN.jsx)(Yg.g, {
            disabled: "enabled" !== Ft.people,
            onClick: () => {
              it("people")
            },
            children: wt("players" === Ft.peopleLabel ? `${tx}islandsPlayersButton` : `${tx}islandsInviteButton`)
          }), Dx(Ft.unshare) && (0, xN.jsx)(Yg.g, {
            disabled: "enabled" !== Ft.unshare,
            onClick: () => {
              it("unshare")
            },
            children: wt(`${tx}islandsStopSharing`)
          }), Dx(Ft.dismiss) && (0, xN.jsx)(Yg.g, {
            disabled: "enabled" !== Ft.dismiss,
            onClick: () => {
              ft(rx(ht, St), "dismiss"), Ot && Zt()
            },
            children: wt(`${tx}islandsDismiss`)
          }), Dx(Ft.leave) && (0, xN.jsx)(Yg.T, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== Ft.leave,
            onClick: () => {
              it("leave")
            },
            children: Ot && nt.switch > 0 ? Vt("islandsLeaveIn", nt.switch) : wt(`${tx}islandsLeave`)
          }), Dx(Ft.delete) && (0, xN.jsx)(Yg.T, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== Ft.delete,
            onClick: () => {
              it("delete")
            },
            children: nt.change > 0 && Ft.deleteWaits ? Vt("islandsDeleteIn", nt.change) : wt(`${tx}islandsDelete`)
          })]
        })]
      })
    }
    const xx = "buildAFactory2Game:";

    function nx(tt) {
      let {
        invite: rt,
        actions: Bt,
        full: St,
        maxIslands: Nt,
        waitSeconds: gt,
        focus: Lt,
        focused: Yt,
        join: Dt,
        decline: dt,
        t: xt
      } = tt;
      const [nt, Ut] = (0, kt.useState)(!1), Mt = (0, kt.useRef)(null);
      OD(nt, Mt), (0, kt.useEffect)((() => {
        var tt;
        Lt && (Ut(!0), null === (tt = Mt.current) || void 0 === tt || tt.focus(), Yt())
      }), [Lt, Yt]);
      const it = function(tt, rt, Bt, kt, St) {
          return Bt ? {
            join: !1,
            note: {
              key: `${IY}islandsJoinTooMany`,
              params: {
                max: String(kt)
              }
            }
          } : tt.baf2InvitePlayers >= St ? {
            join: !1,
            note: {
              key: `${IY}islandsJoinFull`
            }
          } : {
            join: rt.switch,
            note: null
          }
        }(rt, Bt, St, Nt, 10),
        Wt = rt.baf2InviteIsland,
        ft = rt.baf2InvitePlayers,
        Kt = () => {
          var tt;
          Ut(!1), null === (tt = Mt.current) || void 0 === tt || tt.focus()
        },
        Zt = gt > 0 && null === it.note ? xt(`${xx}islandsJoinIn`, {
          time: DN(xt, gt)
        }) : xt(`${xx}islandsJoin`);
      return (0, xN.jsxs)("li", {
        ref: Mt,
        tabIndex: -1,
        className: "Baf2IslandCard Invite",
        ...nt ? wD(Kt) : {},
        children: [(0, xN.jsx)("div", {
          className: "Baf2IslandHead",
          children: (0, xN.jsx)("strong", {
            className: "Baf2IslandName",
            children: Wt
          })
        }), (0, xN.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: nD(xt, `${xx}islandsInvitedBy`, {
            owner: rt.baf2InviteOwner
          })
        }), (0, xN.jsx)(mD, {
          tier: rt.baf2InviteTier,
          t: xt
        }), (0, xN.jsx)("p", {
          className: "Baf2IslandStats",
          children: (0, xN.jsx)("span", {
            children: 1 === ft ? xt(`${xx}islandsPlayersCountOne`) : xt(`${xx}islandsPlayersCount`, {
              count: String(ft)
            })
          })
        }), it.note && (0, xN.jsx)(yD, {
          note: it.note,
          t: xt
        }), nt && (0, xN.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: nD(xt, `${xx}islandsJoinConfirm`, {
            island: Wt
          })
        }), !nt && (0, xN.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": Wt,
          children: [(0, xN.jsx)(Yg.n, {
            disabled: !it.join,
            onClick: () => {
              var tt;
              Ut(!0), null === (tt = Mt.current) || void 0 === tt || tt.focus()
            },
            children: Zt
          }), (0, xN.jsx)(Yg.g, {
            onClick: dt,
            children: xt(`${xx}islandsDecline`)
          })]
        }), nt && (0, xN.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, xN.jsx)(Yg.n, {
            disabled: !it.join,
            onClick: Dt,
            children: xt(`${xx}islandsJoinYes`)
          }), (0, xN.jsx)(Yg.g, {
            onClick: Kt,
            children: xt(`${xx}islandsCancel`)
          })]
        })]
      })
    }

    function Ux(tt) {
      let {
        invites: rt,
        actions: Bt,
        full: kt,
        maxIslands: St,
        waitSeconds: Nt,
        focus: gt,
        focused: Lt,
        leave: Yt,
        declined: Dt,
        t: dt
      } = tt;
      const xt = Xg();
      return (0, xN.jsxs)("section", {
        className: "Baf2IslandInvites",
        "aria-labelledby": "baf2IslandInvitesTitle",
        children: [(0, xN.jsx)("h3", {
          id: "baf2IslandInvitesTitle",
          children: dt(`${xx}islandsInvitesTitle`)
        }), (0, xN.jsx)("ul", {
          className: "Baf2IslandCards",
          children: rt.map((tt => {
            const rt = tt.baf2InviteId;
            return (0, xN.jsx)(nx, {
              invite: tt,
              actions: Bt,
              full: kt,
              maxIslands: St,
              waitSeconds: Nt,
              focus: gt === rt,
              focused: Lt,
              join: () => {
                xt.send(kr, {
                  baf2CoopAction: "accept",
                  baf2InviteId: rt
                }), Yt()
              },
              decline: () => {
                xt.send(kr, {
                  baf2CoopAction: "decline",
                  baf2InviteId: rt
                }), Dt(rt)
              },
              t: dt
            }, rt)
          }))
        })]
      })
    }
    const Mx = "buildAFactory2Game:";

    function ix(tt) {
      let {
        cards: rt,
        activeName: Bt,
        canStart: St,
        waitSeconds: Nt,
        leave: gt,
        t: Lt
      } = tt;
      const Yt = Xg(),
        [Dt, dt] = (0, kt.useState)(!1),
        [xt, nt] = (0, kt.useState)(""),
        Ut = (0, kt.useRef)(null);
      OD(Dt, Ut), (0, kt.useEffect)((() => {
        var tt;
        Dt && (null === (tt = Ut.current) || void 0 === tt || tt.focus())
      }), [Dt]);
      const Mt = BD(rt),
        it = tD(xt),
        Wt = rD(it),
        ft = () => {
          St && !Wt && (Yt.send(Br, {
            baf2IslandsAction: "new",
            baf2IslandName: it === Mt ? "" : it
          }), gt())
        },
        Kt = () => {
          var tt;
          dt(!1), null === (tt = Ut.current) || void 0 === tt || tt.focus()
        };
      return (0, xN.jsxs)("li", {
        ref: Ut,
        tabIndex: -1,
        className: "Baf2IslandCard New",
        ...Dt ? wD(Kt) : {},
        children: [(0, xN.jsx)("strong", {
          className: "Baf2IslandName",
          children: Lt(`${Mx}islandsNewTitle`)
        }), !Dt && (0, xN.jsx)("p", {
          className: "Baf2IslandStats",
          children: Lt(`${Mx}islandsNewNote`)
        }), Dt && (0, xN.jsxs)(xN.Fragment, {
          children: [(0, xN.jsx)("p", {
            className: "Baf2IslandNewConfirm",
            children: nD(Lt, `${Mx}islandsNewConfirm`, {
              name: Bt
            })
          }), (0, xN.jsxs)("label", {
            className: "Baf2IslandFormLabel",
            children: [Lt(`${Mx}islandsNewNameLabel`), (0, xN.jsx)("input", {
              type: "text",
              className: "Baf2IslandInput",
              value: xt,
              placeholder: Mt,
              maxLength: 24,
              autoComplete: "off",
              spellCheck: !1,
              enterKeyHint: "go",
              onFocus: hD,
              onChange: tt => {
                nt(tt.target.value)
              },
              ...QD(ft, Kt)
            })]
          }), Wt && (0, xN.jsx)("p", {
            className: "Baf2IslandFormNote",
            children: Lt(`${Mx}islandsNameReserved`)
          })]
        }), (0, xN.jsxs)("div", {
          className: xS()("Baf2IslandButtons", {
            Stacked: Dt
          }),
          children: [(0, xN.jsx)(Yg.n, {
            disabled: !St || Dt && Wt,
            onClick: () => {
              if (!Dt) return nt(Mt), void dt(!0);
              ft()
            },
            children: Nt > 0 ? Lt(`${Mx}islandsNewIn`, {
              time: DN(Lt, Nt)
            }) : Lt(Dt ? `${Mx}islandsNewConfirmButton` : `${Mx}islandsNew`)
          }), Dt && (0, xN.jsx)(Yg.g, {
            onClick: Kt,
            children: Lt(`${Mx}islandsCancel`)
          })]
        })]
      })
    }

    function Wx(tt) {
      var rt, Bt;
      let {
        message: St,
        arrivedAtMs: Nt,
        close: gt,
        leave: Lt,
        openSocial: Yt
      } = tt;
      const Dt = Xg(),
        {
          t: dt
        } = (0, iS.B)(),
        xt = bD(1e3),
        [nt, Ut] = (0, kt.useState)(null),
        [Mt, it] = (0, kt.useState)(new Map),
        [Wt, ft] = (0, kt.useState)(new Set),
        Kt = St.baf2IslandCards,
        Zt = function(tt, rt, Bt, kt) {
          return (null !== tt && void 0 !== tt ? tt : []).filter((tt => rt + tt.baf2InviteLeftMs > Bt && !kt.has(tt.baf2InviteId)))
        }(St.baf2IslandsInvites, Nt, xt, Wt),
        Xt = Zt.map((tt => tt.baf2InviteId)).join(" "),
        Qt = (0, kt.useRef)(null),
        wt = jD(Qt);
      PD(), (0, kt.useEffect)((() => {
        var tt, rt;
        null !== (tt = Qt.current) && void 0 !== tt && tt.contains(document.activeElement) || (null === (rt = Qt.current) || void 0 === rt || rt.focus())
      }), [St, Xt]), (0, kt.useEffect)((() => {
        it((tt => function(tt, rt, Bt, kt) {
          const St = new Map;
          for (const Nt of rt) {
            const rt = tt.get(Nt.baf2IslandId);
            rt && (void 0 !== rt.untilGone || kt < rt.answer) && DD(rt, Nt, Bt) && St.set(Nt.baf2IslandId, rt)
          }
          return St.size === tt.size ? tt : St
        }(tt, St.baf2IslandCards, Date.now(), St.baf2IslandsAnswered)))
      }), [St]);
      const ht = EY(Nt, St.baf2IslandsWaitMs, xt),
        Ot = St.baf2IslandsBlocked,
        jt = gD(Ot, ht),
        Pt = function(tt, rt) {
          const Bt = gD(tt, 0);
          return {
            switch: Bt.switch ? rt : 0,
            change: Bt.change ? rt : 0
          }
        }(Ot, ht),
        ct = Kt.length >= St.baf2IslandsMax,
        bt = Kt.length > 0,
        mt = function(tt, rt, Bt) {
          return tt + Math.max(0, Bt - rt)
        }(St.baf2IslandsNowMs, Nt, xt),
        yt = null !== (rt = null === (Bt = Kt.find((tt => tt.baf2IslandActive))) || void 0 === Bt ? void 0 : Bt.baf2IslandName) && void 0 !== rt ? rt : "",
        Ft = function(tt) {
          const rt = tt.filter(iD).length;
          return rt <= 1 && rt < tt.length
        }(Kt),
        pt = !0 === St.baf2IslandsCoop,
        st = function(tt, rt) {
          const Bt = tt.find((tt => tt.baf2IslandActive)),
            kt = null === Bt || void 0 === Bt ? void 0 : Bt.baf2IslandCoop;
          return Bt && "member" === (null === kt || void 0 === kt ? void 0 : kt.baf2CoopRole) ? {
            key: `${IY}islandsKeepOwnMember`,
            names: {
              owner: kt.baf2CoopOwner,
              island: Bt.baf2IslandName
            }
          } : {
            key: rt ? `${IY}islandsKeepOwn` : `${IY}islandsKeepOwnSolo`
          }
        }(Kt, pt),
        [Ct, Vt] = (0, kt.useState)(null);
      (0, kt.useEffect)((() => {
        void 0 !== St.baf2IslandsFocusInvite && Vt(St.baf2IslandsFocusInvite)
      }), [St]);
      const Tt = (0, kt.useCallback)((() => {
          Vt(null)
        }), []),
        ut = nt ? Kt.find((tt => tt.baf2IslandId === nt.id)) : void 0,
        Jt = nt && ut && "hidden" !== WD(ut, jt, Ft, ct, pt, Ot)[nt.mode] ? nt : null;
      return (0, xN.jsx)(Lg.d, {
        close: gt,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, xN.jsxs)("section", {
          ref: Qt,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel",
          style: wt ? {
            marginTop: `${wt.marginTop}px`,
            maxHeight: `${wt.maxHeight}px`
          } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2IslandsTitle",
          children: [(0, xN.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, xN.jsxs)("div", {
              children: [(0, xN.jsx)("h2", {
                id: "baf2IslandsTitle",
                children: dt(`${Mx}islandsTitle`)
              }), bt && (0, xN.jsx)("p", {
                children: dt(`${Mx}islandsSubtitle`, {
                  count: String(Kt.length),
                  max: String(St.baf2IslandsMax)
                })
              })]
            }), (0, xN.jsx)(Yg.k, {
              ariaLabel: dt(`${Mx}islandsClose`),
              onClick: gt
            })]
          }), (0, xN.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [null !== Ot && (0, xN.jsx)("p", {
              className: "Baf2IslandsBlocked",
              children: nD(dt, kD(Ot, SD(Kt)), {
                island: yt
              })
            }), bt && Zt.length > 0 && (0, xN.jsx)(Ux, {
              invites: Zt,
              actions: jt,
              full: ct,
              maxIslands: St.baf2IslandsMax,
              waitSeconds: Pt.switch,
              focus: Ct,
              focused: Tt,
              leave: Lt,
              declined: tt => {
                ft((rt => new Set(rt).add(tt)))
              },
              t: dt
            }), bt && (0, xN.jsxs)(xN.Fragment, {
              children: [ct && (0, xN.jsx)("p", {
                className: "Baf2IslandsNote Full",
                children: dt(`${Mx}islandsFull`, {
                  max: String(St.baf2IslandsMax)
                })
              }), (0, xN.jsx)("p", {
                className: "Baf2IslandsNote",
                children: nD(dt, st.key, st.names)
              }), (0, xN.jsxs)("ul", {
                className: "Baf2IslandCards",
                children: [Kt.map((tt => {
                  const rt = tt.baf2IslandId;
                  return (0, xN.jsx)(dx, {
                    card: tt,
                    keepOwn: Ft,
                    coopOn: pt,
                    openSocial: Yt,
                    blocked: Ot,
                    maxIslands: St.baf2IslandsMax,
                    serverNowMs: mt,
                    nowMs: xt,
                    actions: jt,
                    full: ct,
                    waits: Pt,
                    answered: St.baf2IslandsAnswered,
                    mode: (null === Jt || void 0 === Jt ? void 0 : Jt.id) === rt ? Jt.mode : null,
                    setMode: tt => {
                      Ut(null === tt ? null : {
                        id: rt,
                        mode: tt
                      })
                    },
                    pending: DD(Mt.get(rt), tt, xt),
                    onSent: (Bt, kt) => {
                      it((St => {
                        const Nt = {
                          atMs: Date.now(),
                          from: tt.baf2IslandName,
                          answer: Bt
                        };
                        return new Map(St).set(rt, kt ? {
                          ...Nt,
                          untilGone: kt
                        } : Nt)
                      }))
                    },
                    leave: Lt,
                    switchTo: () => {
                      Dt.send(Br, {
                        baf2IslandsAction: "switch",
                        baf2IslandId: rt
                      }), Lt()
                    },
                    t: dt
                  }, rt)
                })), !ct && (0, xN.jsx)(ix, {
                  cards: Kt,
                  activeName: yt,
                  canStart: jt.change,
                  waitSeconds: Pt.change,
                  leave: Lt,
                  t: dt
                })]
              })]
            })]
          })]
        })
      })
    }
    var fx = Bt(5200);
    const Kx = {
        all: "buildAFactory2Game:terminalChip_all",
        recent: "buildAFactory2Game:terminalChip_recent",
        pr: "buildAFactory2Game:terminalChip_ores",
        bars: "buildAFactory2Game:terminalChip_bars",
        parts: "buildAFactory2Game:terminalChip_parts",
        nuclear: "buildAFactory2Game:terminalChip_nuclear",
        farm: "buildAFactory2Game:terminalChip_farm",
        other: "buildAFactory2Game:terminalChip_other"
      },
      Zx = Object.keys(Kx),
      Xx = new Set([...Object.keys(ur), ...[...Or.Press.recipes, ...Or["Wire Mill"].recipes].map((tt => tt.output))]),
      Qx = /Uranium|Plutonium|Pellet|Glow Dust|Nova|Isotope|Graphite|Coolant|Nuclear/,
      wx = / Ore$|^Raw |^Coal$|Voltite|Diamond|Moonstone|Crystal/,
      hx = / Bar$|Alloy$/,
      Ox = /Porkchop|Beef|Mutton|Venison|Steak/,
      jx = /Wheat|Seed|Biomass|Fertiliser|Log$|Sapling|Planks|Wool|Leather|Bone|Moss|Bush|Melon|Carrot|Potato|Pumpkin|Apple|Flower/;
    const Px = (0, kt.memo)((function(tt) {
      let {
        item: rt,
        name: Bt,
        amount: kt,
        selected: St,
        small: Nt,
        onPick: gt
      } = tt;
      return (0, xN.jsxs)("button", {
        type: "button",
        className: xS()("Baf2TermTile", {
          On: St,
          Small: Nt
        }),
        "aria-label": `${Bt}: ${kt}`,
        "aria-pressed": St,
        onClick: () => {
          gt(rt)
        },
        children: [(0, xN.jsx)("span", {
          className: "Baf2TermIcon",
          children: (0, xN.jsx)(fS.e, {
            itemName: rt,
            amount: 0
          })
        }), (0, xN.jsx)("span", {
          className: "Baf2TermCount",
          children: LN(kt, 1e4)
        }), !Nt && (0, xN.jsx)("span", {
          className: "Baf2TermName",
          children: Bt
        })]
      })
    }));

    function cx(tt) {
      let {
        store: rt,
        close: Bt,
        send: St
      } = tt;
      const {
        t: Nt
      } = (0, iS.B)(), {
        isTouchScreen: gt
      } = (0, gS.j)(["isTouchScreen"]);
      ! function(tt) {
        const [rt, Bt] = (0, kt.useState)(tt.version);
        (0, kt.useEffect)((() => (Bt(tt.version), tt.subscribe((() => {
          Bt(tt.version)
        })))), [tt])
      }(rt);
      const [Lt, Yt] = (0, kt.useState)("all"), [Dt, dt] = (0, kt.useState)(!1), [xt, nt] = (0, kt.useState)(""), [Ut, Mt] = (0, kt.useState)(""), [it, Wt] = (0, kt.useState)(null), [ft, Kt] = (0, kt.useState)(!1), [Zt, Xt, Qt] = function() {
        const tt = (0, kt.useRef)(null),
          [rt, Bt] = (0, kt.useState)(!1),
          St = () => {
            const rt = tt.current;
            Bt(null !== rt && rt.scrollLeft + rt.clientWidth < rt.scrollWidth - 1)
          };
        return (0, kt.useEffect)(St), (0, kt.useEffect)((() => {
          const rt = tt.current;
          if (!rt) return;
          const Bt = new ResizeObserver(St);
          return Bt.observe(rt), () => {
            Bt.disconnect()
          }
        }), []), [tt, rt, St]
      }(), wt = (0, kt.useMemo)((() => new Map), [Nt]), ht = tt => {
        let rt = wt.get(tt);
        return void 0 === rt && (rt = function(tt, rt) {
          const Bt = /^(.+) \((.+)\)$/.exec(tt);
          return Bt ? rt(Bt[2], Bt[1]) : tt
        }((0, lS.g)(Nt, tt), ((tt, rt) => Nt("buildAFactory2Game:terminalTileKind", {
          kind: tt,
          base: rt
        }))), wt.set(tt, rt)), rt
      }, Ot = rt.isReadOnly(), jt = ft && !Ot, Pt = rt.recent(), ct = rt.items(), bt = Ut.trim().toLowerCase(), mt = jt ? rt.heldItems(it) : ("recent" === Lt ? Pt : ct).filter((tt => {
        const rt = ht(tt);
        return ("all" === Lt || "recent" === Lt || function(tt) {
          return tN(tt) ? "farm" : Qx.test(tt) ? "nuclear" : hx.test(tt) ? "bars" : Ox.test(tt) ? "farm" : wx.test(tt) ? "pr" : Xx.has(tt) ? "parts" : jx.test(tt) ? "farm" : "other"
        }(tt) === Lt) && ("" === bt || rt.toLowerCase().includes(bt)) && ("" === xt || rt.toUpperCase().startsWith(xt))
      })), yt = new Set(ct.map((tt => ht(tt).charAt(0).toUpperCase()))), Ft = tt => jt ? rt.heldAmount(tt) : rt.amount(tt), pt = !jt && "recent" !== Lt && Pt.length > 0, st = function(tt, rt) {
        return null !== tt && rt.includes(tt) ? tt : null
      }(it, pt ? [...mt, ...Pt] : mt), Ct = null === st ? 0 : rt.amount(st), Vt = null === st ? 0 : Ft(st), Tt = (0, kt.useCallback)((tt => {
        Wt((rt => rt === tt ? null : tt))
      }), []), ut = tt => Vt > 0 || jt && null === st && "fill" === tt && mt.length > 0, Jt = jt ? [
        ["one", Nt("buildAFactory2Game:terminalStoreOne")],
        ["stack", Nt("buildAFactory2Game:terminalStoreStack", {
          amount: String(99)
        })],
        ["fill", Nt(null === st ? "buildAFactory2Game:terminalStoreEverything" : "buildAFactory2Game:terminalStoreAll")]
      ] : [
        ["one", Nt("buildAFactory2Game:terminalTakeOne")],
        ["stack", Nt("buildAFactory2Game:terminalTakeStack", {
          amount: String(99)
        })],
        ["fill", Nt("buildAFactory2Game:terminalFill")]
      ], At = jt ? Nt("buildAFactory2Game:terminalStoreEmpty") : "" !== xt ? Nt("buildAFactory2Game:terminalEmptyLetter", {
        letter: xt
      }) : "" !== bt ? Nt("buildAFactory2Game:terminalEmptySearch", {
        query: Ut
      }) : Nt("buildAFactory2Game:terminalEmpty");
      return (0, xN.jsx)(Lg.d, {
        close: Bt,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2TermOverlay",
        children: (0, xN.jsxs)("section", {
          className: "Baf2Panel Baf2TerminalPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TerminalTitle",
          children: [(0, xN.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, xN.jsxs)("div", {
              children: [(0, xN.jsx)("h2", {
                id: "baf2TerminalTitle",
                children: Nt(rt.isPocket() ? "item:pocketTerminal" : "item:wirelessTerminal")
              }), (0, xN.jsxs)("p", {
                className: "Baf2TermSubtitle",
                children: [(0, xN.jsx)("span", {
                  className: xS()({
                    Off: jt
                  }),
                  children: Nt("buildAFactory2Game:terminalSubtitle", {
                    count: String(rt.siloCount())
                  })
                }), !Ot && (0, xN.jsx)("span", {
                  className: xS()({
                    Off: !jt
                  }),
                  children: Nt("buildAFactory2Game:terminalStoreSubtitle")
                })]
              })]
            }), !Ot && (0, xN.jsx)(fx.c, {
              className: "Baf2TermModes",
              options: [{
                value: "take",
                label: Nt("buildAFactory2Game:terminalModeTake")
              }, {
                value: "store",
                label: Nt("buildAFactory2Game:terminalModeStore")
              }],
              value: jt ? "store" : "take",
              onChange: tt => {
                Kt("store" === tt), Wt(null)
              },
              ariaLabel: Nt("buildAFactory2Game:terminalModes")
            }), (0, xN.jsx)(Yg.k, {
              onClick: Bt
            })]
          }), (0, xN.jsxs)("div", {
            className: "Baf2TermBody",
            children: [(0, xN.jsxs)("div", {
              className: xS()("Baf2TermTools", {
                Hidden: jt
              }),
              children: [(0, xN.jsx)("div", {
                ref: Zt,
                className: xS()("Baf2TermChips", {
                  MoreRight: Xt
                }),
                onScroll: Qt,
                children: Dt ? (0, xN.jsxs)(xN.Fragment, {
                  children: [(0, xN.jsx)("button", {
                    type: "button",
                    "aria-label": Nt("buildAFactory2Game:terminalCategories"),
                    onClick: () => {
                      dt(!1), nt("")
                    },
                    children: "\u2190"
                  }), [...yt].sort().map((tt => (0, xN.jsx)("button", {
                    type: "button",
                    className: xS()({
                      On: xt === tt
                    }),
                    onClick: () => {
                      nt(xt === tt ? "" : tt)
                    },
                    children: tt
                  }, tt)))]
                }) : (0, xN.jsxs)(xN.Fragment, {
                  children: [(0, xN.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      dt(!0)
                    },
                    children: Nt("buildAFactory2Game:terminalLetters")
                  }), Zx.map((tt => (0, xN.jsx)("button", {
                    type: "button",
                    className: xS()({
                      On: Lt === tt
                    }),
                    onClick: () => {
                      Yt(tt)
                    },
                    children: Nt(Kx[tt])
                  }, tt)))]
                })
              }), !gt && (0, xN.jsx)("input", {
                className: "Baf2TermSearch",
                type: "search",
                value: Ut,
                placeholder: Nt("buildAFactory2Game:terminalSearch"),
                "aria-label": Nt("buildAFactory2Game:terminalSearch"),
                onChange: tt => {
                  Mt(tt.target.value)
                },
                onKeyDown: tt => {
                  tt.stopPropagation()
                }
              }), (0, xN.jsx)("button", {
                type: "button",
                className: "Baf2TermResort",
                "aria-label": Nt("buildAFactory2Game:terminalResort"),
                title: Nt("buildAFactory2Game:terminalResort"),
                onClick: () => {
                  rt.resort()
                },
                children: "\u21c5"
              })]
            }), pt && (0, xN.jsxs)("div", {
              className: "Baf2TermRecents",
              children: [(0, xN.jsx)("span", {
                children: Nt(Kx.recent)
              }), Pt.map((tt => (0, xN.jsx)(Px, {
                item: tt,
                name: ht(tt),
                amount: rt.amount(tt),
                selected: st === tt,
                small: !0,
                onPick: Tt
              }, tt)))]
            }), (0, xN.jsx)("div", {
              className: "Baf2TermTiles",
              children: mt.length > 0 ? mt.map((tt => (0, xN.jsx)(Px, {
                item: tt,
                name: ht(tt),
                amount: Ft(tt),
                selected: st === tt,
                onPick: Tt
              }, tt))) : (0, xN.jsx)("p", {
                className: "Baf2TermEmpty",
                children: At
              })
            }), (0, xN.jsxs)("div", {
              className: xS()("Baf2TermActions", {
                Hidden: jt && 0 === mt.length
              }),
              children: [(0, xN.jsx)("span", {
                className: "Baf2TermPicked",
                children: Ot ? (0, xN.jsxs)(xN.Fragment, {
                  children: [null !== st && Ct > 0 ? ht(st) : Nt("buildAFactory2Game:terminalVisiting"), (0, xN.jsx)("small", {
                    children: Nt("buildAFactory2Game:terminalVisitorNote")
                  })]
                }) : null !== st ? (0, xN.jsxs)(xN.Fragment, {
                  children: [ht(st), (0, xN.jsx)("small", {
                    children: Nt("buildAFactory2Game:terminalStored", {
                      amount: Ct.toLocaleString()
                    })
                  })]
                }) : Nt(jt ? "buildAFactory2Game:terminalStorePick" : "buildAFactory2Game:terminalPick")
              }), !Ot && Jt.map((tt => {
                let [Bt, kt] = tt;
                const Nt = "fill" === Bt ? Yg.l : Yg.g;
                return (0, xN.jsx)(Nt, {
                  className: "Baf2TermTake",
                  disabled: !ut(Bt),
                  onClick: () => {
                    (tt => {
                      ut(tt) && St(null === st ? rt.putAll() : jt ? rt.put(tt, st) : rt.take(tt, st))
                    })(Bt)
                  },
                  children: kt
                }, Bt)
              }))]
            })]
          })]
        })
      })
    }

    function bx(tt) {
      let {
        kind: rt,
        icon: Bt,
        label: kt,
        number: St,
        preview: Nt,
        note: gt,
        tone: Lt = null,
        share: Yt,
        onExplain: Dt
      } = tt;
      return (0, xN.jsxs)("button", {
        type: "button",
        className: xS()("NxLane", rt, {
          Warn: "warn" === Lt,
          Danger: "danger" === Lt
        }),
        onClick: Dt,
        children: [(0, xN.jsxs)("span", {
          className: "NxLaneHead",
          children: [Bt, (0, xN.jsx)("span", {
            className: "NxLaneLabel",
            children: kt
          })]
        }), (0, xN.jsxs)("span", {
          className: "NxLaneNum",
          children: [St, Nt && (0, xN.jsxs)("small", {
            className: "NxLanePreview",
            children: [" \u2192 ", Nt]
          })]
        }), (0, xN.jsx)("span", {
          className: "NxLaneNote",
          children: gt
        }), void 0 !== Yt && (0, xN.jsx)("i", {
          className: "NxLaneFill",
          style: {
            width: 100 * Math.max(0, Math.min(1, Yt)) + "%"
          }
        })]
      })
    }

    function mx(tt) {
      let {
        kind: rt,
        step: Bt,
        short: kt,
        planned: St
      } = tt;
      return (0, xN.jsx)("i", {
        className: xS()("NxPipe", rt, `Step${Bt}`, {
          Short: kt,
          Planned: St
        }),
        "aria-hidden": "true"
      })
    }

    function yx(tt) {
      let {
        max: rt,
        bands: Bt,
        ticks: kt,
        now: St,
        settle: Nt,
        settleTone: gt,
        onExplain: Lt
      } = tt;
      const Yt = tt => Math.max(0, Math.min(rt, tt)) / rt * 100 + "%";
      let Dt = 0;
      return (0, xN.jsxs)("button", {
        type: "button",
        className: "NxGauge",
        onClick: Lt,
        children: [(0, xN.jsxs)("span", {
          className: "NxGaugeTrack",
          children: [Bt.map((tt => {
            const rt = {
              bottom: Yt(Dt),
              height: `calc(${Yt(tt.upTo)} - ${Yt(Dt)})`
            };
            return Dt = tt.upTo, (0, xN.jsx)("i", {
              className: xS()("NxGaugeBand", tt.kind),
              style: rt
            }, tt.kind)
          })), null !== St && (0, xN.jsx)("i", {
            className: "NxGaugeNow",
            style: {
              bottom: Yt(St)
            }
          }), void 0 !== Nt && null !== Nt && (0, xN.jsx)("i", {
            className: xS()("NxGaugeSettle", {
              Bad: "bad" === gt
            }),
            style: {
              bottom: Yt(Nt)
            }
          })]
        }), (0, xN.jsx)("span", {
          className: "NxGaugeTicks",
          children: kt.map((tt => (0, xN.jsx)("small", {
            style: {
              bottom: Yt(tt)
            },
            children: tt
          }, tt)))
        })]
      })
    }

    function Fx(tt) {
      const [rt, Bt] = (0, kt.useState)(null), [St, Nt] = (0, kt.useState)((() => {
        try {
          return null === window.localStorage.getItem(tt)
        } catch {
          return !1
        }
      })), gt = (0, kt.useRef)(null);
      (0, kt.useEffect)((() => () => {
        null !== gt.current && clearTimeout(gt.current)
      }), []);
      const Lt = (0, kt.useCallback)((rt => {
          Bt(rt), Nt(!1);
          try {
            window.localStorage.setItem(tt, "1")
          } catch {}
          null !== gt.current && clearTimeout(gt.current), gt.current = setTimeout((() => {
            gt.current = null, Bt(null)
          }), 5e3)
        }), [tt]),
        Yt = (0, kt.useCallback)(((rt, Bt) => {
          const kt = `${tt}:${rt}`;
          try {
            if (null !== window.localStorage.getItem(kt)) return;
            window.localStorage.setItem(kt, "1")
          } catch {
            return
          }
          Lt(Bt)
        }), [Lt, tt]);
      return {
        explained: rt,
        hinting: St,
        explain: Lt,
        explainOnce: Yt
      }
    }

    function px(tt) {
      let {
        text: rt,
        tone: Bt,
        explained: kt
      } = tt;
      return (0, xN.jsxs)("p", {
        className: xS()("NxStatus", null === kt ? Bt : "Explain"),
        "aria-live": "polite",
        children: [null !== kt && (0, xN.jsx)("b", {
          className: "NxStatusWhy",
          children: "?"
        }), null !== kt && void 0 !== kt ? kt : rt]
      })
    }
    const ax = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];

    function sx(tt, rt) {
      const Bt = Number(tt[rt]);
      return 1 === Bt || 2 === Bt || 3 === Bt ? Bt : 0
    }

    function Cx(tt) {
      return !!kY("reactor", tt.baf2RxNeed) || void 0 !== tt.baf2RxLayout && tt.baf2RxNeed.some((tt => {
        let [rt, Bt] = tt;
        return Bt > 0 && ax.includes(rt)
      }))
    }
    const Vx = "buildAFactory2Game:";

    function Tx(tt) {
      let {
        status: rt,
        store: Bt,
        busy: kt
      } = tt;
      const {
        t: St
      } = (0, iS.B)();
      return function(tt) {
        return 0 !== (tt.baf2RxFlags & Vt) && (!tt.baf2RxFormed || void 0 !== tt.baf2RxLayout)
      }(rt) ? (0, xN.jsx)(Yg.l, {
        disabled: !Cx(rt) || kt,
        onClick: () => {
          Bt.tap("fill", (() => {
            Bt.send("fill")
          }))
        },
        children: St(void 0 !== rt.baf2RxLayout ? `${Vx}rxFillLayout` : `${Vx}rxFill`)
      }) : null
    }

    function ux(tt) {
      let {
        status: rt,
        store: Bt,
        readOnly: St,
        bare: Nt = !1
      } = tt;
      const {
        t: gt
      } = (0, iS.B)(), Lt = rt.baf2RxLayout, [Yt, Dt, dt] = rt.baf2RxDims, xt = (0, kt.useMemo)((() => {
        if (void 0 === Lt) return 0;
        const tt = Uint8Array.from(Lt, ((tt, rt) => sx(Lt, rt)));
        return aL([Yt - 2, Dt - 2, dt - 2], tt).max
      }), [Lt, Yt, Dt, dt]);
      return void 0 === Lt ? null : (0, xN.jsxs)("div", {
        className: "Baf2RxRow",
        children: [!Nt && (0, xN.jsx)("span", {
          className: "Baf2RxHint",
          children: gt(`${Vx}rxLayoutLine`, {
            amount: dY(xt)
          })
        }), !St && (0, xN.jsx)(Yg.g, {
          onClick: () => {
            Bt.send("layout", 0)
          },
          children: gt(`${Vx}rxLayoutHide`)
        })]
      })
    }
    const Jx = "buildAFactory2Game:",
      Ax = {
        off: {
          colour: "#6b717c",
          rows: ["........", "........", ".oo..oo.", "........", "........", "..oooo..", "........", "........"]
        },
        calm: {
          colour: "#5aa9ff",
          rows: ["........", ".oo..oo.", ".oo..oo.", "........", ".o....o.", "..oooo..", "........", "........"]
        },
        warm: {
          colour: "#ffb020",
          rows: ["........", ".oo..oo.", ".oo..oo.", "........", "........", ".oooooo.", "........", "........"]
        },
        hot: {
          colour: "#ff7a2b",
          rows: [".......w", "oo....ow", ".oo..oo.", "........", "..oooo..", ".o....o.", "........", "........"]
        },
        alarm: {
          colour: "#ff3b30",
          rows: ["o......o", ".oo..oo.", ".oo..oo.", "........", "..oooo..", "..o..o..", "..oooo..", "........"]
        }
      };

    function qx(tt) {
      let {
        id: rt,
        title: Bt,
        body: kt,
        bodyParams: St,
        yes: Nt,
        cancel: gt,
        confirm: Lt
      } = tt;
      const {
        t: Yt
      } = (0, iS.B)();
      return (0, xN.jsxs)("div", {
        className: "Baf2RxConfirm",
        role: "alertdialog",
        "aria-labelledby": rt,
        children: [(0, xN.jsx)("h3", {
          id: rt,
          children: Yt(Bt)
        }), (0, xN.jsx)("p", {
          children: Yt(kt, St)
        }), (0, xN.jsxs)("div", {
          className: "Baf2RxActions",
          children: [(0, xN.jsx)(Yg.j, {
            onClick: gt,
            children: Yt(`${Jx}rxCancel`)
          }), (0, xN.jsx)(Yg.R, {
            onClick: Lt,
            children: Yt(Nt)
          })]
        })]
      })
    }

    function zx(tt) {
      const [rt, Bt] = (0, kt.useState)((() => tt.get()));
      return (0, kt.useEffect)((() => (Bt(tt.get()), tt.subscribe((() => {
        Bt(tt.get())
      })))), [tt]), rt
    }

    function lx(tt) {
      let {
        kind: rt,
        cap: Bt,
        busy: St = !1,
        whyNot: Nt = null,
        apart: gt
      } = tt;
      const {
        t: Lt
      } = (0, iS.B)(), [Yt, Dt] = (0, kt.useState)(!1), dt = null !== Nt, xt = (0, kt.useRef)(null);
      if ((0, kt.useEffect)((() => {
          dt && Dt(!1)
        }), [dt]), (0, kt.useLayoutEffect)((() => {
          var tt;
          const rt = null === (tt = xt.current) || void 0 === tt ? void 0 : tt.firstElementChild;
          dt ? null === rt || void 0 === rt || rt.setAttribute("aria-disabled", "true") : St || null === rt || void 0 === rt || rt.removeAttribute("aria-disabled")
        })), !Yt || dt) return (0, xN.jsx)("span", {
        ref: xt,
        className: "Baf2RxApartWrap",
        children: (0, xN.jsx)(Yg.j, {
          disabled: St,
          className: xS()({
            Baf2RxNotYet: dt
          }),
          onClick: () => {
            Nt ? Nt() : Dt(!0)
          },
          children: Lt(`${Jx}rxApart`)
        })
      });
      const nt = "battery" === rt,
        Ut = void 0 === Bt ? `${Jx}batApartConfirmBodyPlan` : `${Jx}batApartConfirmBody`;
      return (0, xN.jsx)(qx, {
        id: `baf2ApartTitle_${rt}`,
        title: nt ? `${Jx}batApartConfirmTitle` : `${Jx}rxApartConfirmTitle`,
        body: nt ? Ut : `${Jx}rxApartConfirmBody`,
        bodyParams: void 0 === Bt ? void 0 : {
          cap: Bt
        },
        yes: `${Jx}rxApart`,
        cancel: () => {
          Dt(!1)
        },
        confirm: () => {
          Dt(!1), gt()
        }
      })
    }

    function ox(tt) {
      let {
        mood: rt,
        big: Bt
      } = tt;
      const kt = Ax[rt],
        St = [];
      return kt.rows.forEach(((tt, rt) => {
        for (let Bt = 0; Bt < tt.length; Bt++) "." !== tt[Bt] && St.push((0, xN.jsx)("rect", {
          x: Bt + 1,
          y: rt + 1,
          width: 1,
          height: 1,
          fill: "w" === tt[Bt] ? "#8fd3ff" : kt.colour
        }, `${Bt},${rt}`))
      })), (0, xN.jsxs)("svg", {
        className: xS()("Baf2RxFace", {
          Big: Bt,
          Alarm: "alarm" === rt
        }),
        viewBox: "0 0 10 10",
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: [(0, xN.jsx)("rect", {
          width: 10,
          height: 10,
          fill: "#2f333a"
        }), (0, xN.jsx)("rect", {
          x: 1,
          y: 1,
          width: 8,
          height: 8,
          fill: "#14161b"
        }), St]
      })
    }

    function ex(tt) {
      return gN(tt, "+").replace("+", "")
    }

    function Hx(tt) {
      let {
        kind: rt,
        dims: Bt,
        cap: kt,
        disabled: St,
        compact: Nt,
        resize: gt
      } = tt;
      const {
        t: Lt
      } = (0, iS.B)(), {
        min: Yt,
        max: Dt
      } = mB(rt), dt = Math.min(kt, Dt), xt = [`${Jx}rxWide`, `${Jx}rxTall`, `${Jx}rxDeep`], nt = {
        w: String(Bt[0]),
        h: String(Bt[1]),
        d: String(Bt[2]),
        blocks: String(DY(rt, Bt))
      };
      return (0, xN.jsxs)("div", {
        className: "Baf2RxSteppersWrap",
        children: [(0, xN.jsx)("div", {
          className: "Baf2RxSteppers",
          children: Bt.map(((tt, rt) => {
            const Nt = kt => {
                const St = [Bt[0], Bt[1], Bt[2]];
                St[rt] = tt + kt, gt(St)
              },
              nt = tt >= dt;
            return (0, xN.jsxs)("div", {
              className: "Baf2RxStepper",
              children: [(0, xN.jsx)("button", {
                type: "button",
                "aria-label": Lt(`${Jx}rxSmaller`),
                disabled: St || tt <= Yt,
                onClick: () => {
                  Nt(-1)
                },
                children: "\u2212"
              }), (0, xN.jsxs)("div", {
                className: "Baf2RxStepperValue",
                children: [tt, (0, xN.jsx)("small", {
                  children: Lt(xt[rt])
                })]
              }), (0, xN.jsx)("button", {
                type: "button",
                "aria-label": Lt(`${Jx}rxBigger`),
                disabled: St || nt,
                onClick: () => {
                  Nt(1)
                },
                children: nt && kt < Dt ? "\ud83d\udd12" : "+"
              })]
            }, xt[rt])
          }))
        }), !Nt && (0, xN.jsx)("span", {
          className: "Baf2RxHint",
          children: "reactor" === rt ? Lt(`${Jx}rxSizeLine`, {
            ...nt,
            water: String(YY(Bt))
          }) : Lt(`${Jx}batSizeLine`, nt)
        })]
      })
    }

    function vx(tt) {
      let {
        on: rt,
        label: Bt,
        disabled: kt,
        locked: St,
        pending: Nt,
        toggle: gt
      } = tt;
      return (0, xN.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": rt,
        disabled: kt,
        "aria-disabled": St || void 0,
        className: xS()("Baf2RxSwitch", {
          On: rt,
          Locked: St,
          Pending: Nt
        }),
        onClick: gt,
        children: [(0, xN.jsx)("span", {
          className: "Baf2RxKnob"
        }), Bt]
      })
    }
    const Ix = "buildAFactory2Game:",
      Gx = .95;

    function Rx(tt, rt) {
      return 0 !== (tt.baf2RxFlags & rt)
    }

    function Ex(tt) {
      return "cryo" === tt ? gr.q : gr.s
    }

    function tn(tt) {
      var rt, Bt, kt, St, Nt, gt, Lt, Yt, Dt;
      return tt.baf2RxCryo ? {
        Mn: "cryo",
        usePerS: null !== (St = tt.baf2RxCryoUse) && void 0 !== St ? St : 0,
        needPerS: null !== (Nt = tt.baf2RxCryoNeed) && void 0 !== Nt ? Nt : 0,
        inPerS: null !== (gt = tt.baf2RxCryoIn) && void 0 !== gt ? gt : 0,
        stored: null !== (Lt = tt.baf2RxCryoStored) && void 0 !== Lt ? Lt : 0,
        makersShort: null !== (Yt = tt.baf2RxMixersShort) && void 0 !== Yt ? Yt : 0,
        waterBeside: null !== (Dt = tt.baf2RxWaterUse) && void 0 !== Dt ? Dt : 0,
        pct: tt.baf2RxWater
      } : {
        Mn: "water",
        usePerS: null !== (rt = tt.baf2RxWaterUse) && void 0 !== rt ? rt : 0,
        needPerS: null !== (Bt = tt.baf2RxWaterNeed) && void 0 !== Bt ? Bt : 0,
        inPerS: tt.baf2RxWaterIn,
        stored: tt.baf2RxWaterStored,
        makersShort: null !== (kt = tt.baf2RxCondensersShort) && void 0 !== kt ? kt : 0,
        waterBeside: 0,
        pct: tt.baf2RxWater
      }
    }

    function rn(tt) {
      const rt = "running" === tt.baf2RxState || "idle" === tt.baf2RxState;
      return tt.baf2RxFormed && tt.baf2RxTarget !== tt.baf2RxThrottle && rt ? Bn(tt, tt.baf2RxTarget) : null
    }

    function Bn(tt, rt) {
      const [Bt, kt, St, , , , Nt, , gt] = tt.baf2RxStats, Lt = Rx(tt, st), Yt = tn(tt), Dt = Yt.pct / 100, {
        gen: dt,
        out: xt,
        load: nt
      } = function(tt, rt, Bt, kt) {
        const St = Bt ? PL : 1,
          Nt = Math.min(tt.fuelHeat * St * Math.max(0, Math.min(1, rt)), tt.size * St);
        return {
          gen: Nt,
          out: Nt,
          load: oL(Nt, tt.cooling, kt)
        }
      }({
        fuelHeat: Bt,
        cooling: kt,
        size: St
      }, rt / 100, Lt, Dt), Ut = HL(Nt || pL(...tt.baf2RxDims)), Mt = tt.baf2RxHeat, it = Math.abs(nt - Mt), Wt = function(tt, rt, Bt, kt) {
        let St = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : gr.s;
        const Nt = Bt ? PL : 1,
          gt = Math.min(tt.fuelHeat * Nt * rt / 100, tt.size * Nt),
          Lt = gt,
          Yt = tt.fuelHeat * Nt,
          Dt = tt.cooling * lL(kt.pct / 100),
          dt = Yt > 0 && Dt < tt.size * Nt ? Math.floor(100 * Dt / Yt) : 100,
          xt = gt * St - kt.inPerS;
        return {
          out: Lt,
          hotAbove: dt >= 100 ? null : Math.max(0, dt),
          waterSecs: kt.pct >= 100 && xt > 1e-6 ? Math.max(0, kt.stored) / xt : null
        }
      }({
        fuelHeat: Bt,
        cooling: kt,
        size: St
      }, rt, Lt, {
        pct: Yt.pct,
        inPerS: Yt.inPerS,
        stored: Yt.stored
      }, Ex(Yt.Mn));
      return {
        pct: rt,
        out: xt,
        coolPerS: dt * Ex(Yt.Mn),
        pelletsPerMin: gt > 0 ? xt / gt * 60 : 0,
        settle: nt,
        settleS: it > 2 ? Ut * Math.log(it / 2) : 0,
        overheatS: nt > 100 && Mt < 100 ? Ut * Math.log((nt - Mt) / (nt - 100)) : null,
        hotAbove: Wt.hotAbove,
        coolantSecs: Wt.waterSecs
      }
    }

    function kn(tt) {
      return tt.baf2RxThrottle <= 0 && "running" !== tt.baf2RxState ? 0 : Bn(tt, tt.baf2RxTarget).pelletsPerMin / 60
    }

    function Sn(tt, rt) {
      if (tt <= 0 || rt <= 0) return 0;
      const Bt = tt / rt;
      return Bt < .25 ? 1 : Bt < .5 ? 2 : Bt < .8 ? 3 : 4
    }

    function Nn(tt, rt) {
      const Bt = {};
      for (const [kt, St] of Object.entries(rt.params)) Bt[kt] = "time" === kt ? DN(tt, St) : "amount" === kt ? dY(St) : String(Math.round(St));
      return tt(rt.key, Bt)
    }

    function gn(tt, rt) {
      return {
        key: `${Ix}${tt}`,
        params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tone: rt
      }
    }

    function Ln(tt) {
      var rt;
      const Bt = Rx(tt, st),
        kt = "running" === tt.baf2RxState,
        St = RL(tt),
        Nt = tt.baf2RxHeat;
      var gt;
      if (kt && Nt > OL) return {
        key: null !== (gt = St.fix) && void 0 !== gt ? gt : `${Ix}rxFix_tooHot`,
        params: {},
        tone: "bad"
      };
      const Lt = kt ? Bn(tt, tt.baf2RxTarget).coolantSecs : null,
        Yt = "cryo" === tn(tt).Mn;
      if (null !== Lt && Lt >= 1 && Lt <= 30) return gn(Yt ? "rxWarnCryo" : "rxWarnWater", "bad");
      const Dt = yL(pL(...tt.baf2RxDims)).waste,
        dt = kt ? SY(tt, Dt, kn(tt)).fullInS : null;
      if (null !== dt && dt <= 120 && tt.baf2RxWaste >= .5 * Dt) return gn("rxWarnWaste", "warn");
      if (null !== Lt && Lt >= 1) return gn(Yt ? "rxThrottleCryoOut" : "rxThrottleWaterOut", "warn", {
        time: Lt
      });
      const xt = "noWater" === tt.baf2RxState && Nt > OL;
      if (tt.baf2RxDamage >= 1 && !xt) return gn("rxDamagedHeals", "warn", {
        pct: tt.baf2RxDamage
      });
      if (tt.baf2RxCryoCut) return gn("rxFix_cryoCut", "warn");
      const nt = tn(tt);
      if ("noWater" === tt.baf2RxState && "cryo" === nt.Mn) return gn("noWater" === tt.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
      const Ut = St.fix === `${Ix}rxFix_scramCool` || "idle" === tt.baf2RxState && tt.baf2RxTarget <= 0;
      if (Ut && tt.baf2RxFuel <= 0) return gn("rxFix_noFuel", "warn");
      if (Ut && tt.baf2RxWaterIn <= 0 && (null !== (rt = tt.baf2RxCryoIn) && void 0 !== rt ? rt : 0) <= 0) return gn("rxFix_noWater", "warn");
      const Mt = St.fix === `${Ix}rxFix_scramCool` ? tY(tt) : null;
      if (null !== Mt) return {
        key: Mt.key,
        params: {
          amount: Mt.amount
        },
        tone: "info"
      };
      if ("running" !== tt.baf2RxState && "idle" !== tt.baf2RxState && null !== St.fix) return {
        key: St.fix,
        params: {},
        tone: "scram" === tt.baf2RxState ? "info" : xt ? "bad" : "warn"
      };
      var it;
      if ("idle" === tt.baf2RxState && tt.baf2RxTarget <= 0) return {
        key: null !== (it = St.fix) && void 0 !== it ? it : `${Ix}rxFix_idle`,
        params: {},
        tone: "info"
      };
      const Wt = tt.baf2RxCryoStarved;
      if ("cryo" === nt.Mn && Wt && nt.needPerS > 0 && nt.usePerS < Gx * nt.needPerS) return gn("noWater" === Wt ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
      const ft = "cryo" === nt.Mn,
        Kt = nt.needPerS > 0 && nt.usePerS < Gx * nt.needPerS;
      if (ft ? Kt || nt.makersShort > 0 && nt.pct < 100 : nt.pct < 100) {
        const rt = ft && Kt ? Math.floor(100 * nt.usePerS / nt.needPerS) : Math.min(100, nt.pct);
        if (nt.makersShort > 0) {
          return gn(`${ft?"rxCryoShortLine":"rxWaterShortLine"}${1===nt.makersShort?"One":""}${!ft&&tt.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
            pct: rt,
            count: nt.makersShort
          })
        }
        return gn(ft ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
          pct: rt
        })
      }
      const Zt = function(tt) {
        const [rt, Bt, kt] = tt.baf2RxStats, St = tn(tt), Nt = eL({
          fuelHeat: rt,
          cooling: Bt,
          size: kt
        }, "cryo" === St.Mn ? gr.i : 1, !0);
        return Math.max(0, Nt * Ex(St.Mn) - St.inPerS)
      }(tt);
      if (Bt && Zt > 0) return gn("cryo" === nt.Mn ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
        rate: Math.ceil(Zt)
      });
      if (Nt >= qL) return gn("rxHotLine", "warn");
      const Xt = Bn(tt, tt.baf2RxTarget);
      var Qt;
      if (null !== Xt.overheatS) return gn("rxWillOverheat", "bad", {
        pct: tt.baf2RxTarget,
        time: Xt.overheatS,
        safe: null !== (Qt = Xt.hotAbove) && void 0 !== Qt ? Qt : 100
      });
      if (Math.abs(Xt.settle - Nt) >= 3) return gn("rxSettling", "info", {
        pct: tt.baf2RxTarget,
        heat: Math.round(Xt.settle),
        time: Xt.settleS
      });
      const wt = tY(tt);
      if (null !== wt) return {
        key: wt.key,
        params: {
          amount: wt.amount
        },
        tone: "info"
      };
      const ht = function(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return null !== rt && ("running" !== rt || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === tt.rods ? `${vL}rxLimitNoRods` : `${vL}rxLimit_${AL(tt)}`
      }({
        rods: tt.baf2RxStats[3],
        ...EL(tt)
      }, tt.baf2RxState, tt.baf2RxOut >= Gx * tt.baf2RxMaxNow, !1);
      if (ht === `${Ix}rxLimit_size`) {
        const [rt, , Bt, kt] = tt.baf2RxStats, St = kt > 0 && rt > 0 ? Math.ceil(Bt / (rt / kt) - 1e-9) : kt, Nt = tt.baf2RxDims.every((tt => tt >= mB("reactor").max));
        if (St < kt) return gn(Nt ? "rxLimitSizeRodsMax" : "rxLimitSizeRods", "info", {
          rods: St,
          have: kt
        });
        if (Nt) return gn("rxLimit_sizeMax", "info")
      }
      return null !== ht ? {
        key: ht,
        params: {},
        tone: "info"
      } : gn("rxSteady", "ok", {
        pct: tt.baf2RxTarget
      })
    }

    function Yn(tt) {
      var rt;
      if (tt.melted) return gn("rxMeltedBody", "bad");
      if (-1 === tt.bad) return gn("rxFix_noRoom", "warn");
      if (tt.bad > 0) return gn(1 === tt.bad ? "rxBadOne" : "rxBad", "warn", {
        count: tt.bad
      });
      if (tt.left > 0) {
        const rt = 1 === tt.left ? "One" : "";
        return gn(tt.canFill ? `rxPlanLeft${rt}` : `rxPlanLeftNoFill${rt}`, "info", {
          count: tt.left
        })
      }
      if (0 === tt.rods) return gn("rxLimitNoRods", "warn");
      const Bt = null !== (rt = tt.idle) && void 0 !== rt ? rt : 0;
      return Bt > 0 ? gn(1 === Bt ? "rxIdleChannelOne" : "rxIdleChannels", "warn", {
        count: Bt
      }) : gn("rxPlanReady", "ok")
    }

    function Dn(tt) {
      return Math.floor(Math.max(0, tt[1] - 1) / 2)
    }

    function dn(tt) {
      if (tt >= CL && tt < VL) {
        const rt = tt - CL;
        return {
          key: 0 === rt ? `${Ix}rxWhy_rodAlone` : 1 === rt ? `${Ix}rxWhy_rodOne` : `${Ix}rxWhy_rod`,
          params: {
            count: String(rt),
            heat: String(WL * (1 + fL * rt))
          }
        }
      }
      return tt === VL ? {
        key: `${Ix}rxWhy_channel`,
        params: {
          amount: String(ZL)
        }
      } : tt === TL ? {
        key: `${Ix}rxWhy_deadChannel`,
        params: {}
      } : tt === uL ? {
        key: `${Ix}rxWhy_graphite`,
        params: {}
      } : {
        key: `${Ix}rxWhy_core`,
        params: {}
      }
    }
    const xn = "buildAFactory2Game:";

    function nn(tt, rt) {
      return 0 !== (tt.baf2RxFlags & rt)
    }

    function Un(tt) {
      let {
        status: rt,
        pending: Bt,
        store: kt,
        explain: St
      } = tt;
      const {
        t: Nt
      } = (0, iS.B)(), gt = nn(rt, pt), Lt = rt.baf2RxTarget, Yt = rt.baf2RxThrottle, Dt = function(tt) {
        return {
          press: () => {
            tt.throttlePress()
          },
          drag: rt => {
            tt.throttleDrag(rt)
          },
          release: () => {
            tt.throttleRelease()
          }
        }
      }(kt), dt = null === (xt = Bn(rt, 100).hotAbove) ? {
        amber: 100,
        red: 100
      } : {
        amber: Math.max(0, xt - 10),
        red: xt
      };
      var xt;
      return (0, xN.jsxs)("div", {
        className: xS()("Baf2RxThrottle", {
          Off: gt
        }),
        onClick: () => {
          gt && St(`${xn}rxWhy_startFirst`)
        },
        children: [(0, xN.jsx)("span", {
          className: "HideNarrow",
          children: Nt(`${xn}rxThrottle`)
        }), (0, xN.jsxs)("div", {
          className: "Baf2RxSlider",
          children: [(0, xN.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: Lt,
            disabled: gt,
            style: gt ? {
              pointerEvents: "none"
            } : void 0,
            "aria-label": Nt(`${xn}rxThrottle`),
            onPointerDown: () => {
              Dt.press();
              const tt = () => {
                window.removeEventListener("pointerup", tt), window.removeEventListener("pointercancel", tt), Dt.release()
              };
              window.addEventListener("pointerup", tt), window.addEventListener("pointercancel", tt)
            },
            onKeyUp: Dt.release,
            onChange: tt => {
              Dt.drag(Number(tt.target.value))
            }
          }), (0, xN.jsx)("i", {
            className: "Baf2RxZones",
            style: {
              background: `linear-gradient(90deg, #4cc46a 0 ${dt.amber}%, #ffb020 ${dt.amber}% ${dt.red}%, #ff3b30 ${dt.red}%)`
            },
            "aria-hidden": "true"
          }), (0, xN.jsx)("i", {
            className: "Baf2RxRodTick",
            style: {
              left: `calc(${Yt}% + ${8*(1-Yt/50)}px)`
            },
            "aria-hidden": "true"
          })]
        }), (0, xN.jsxs)("b", {
          children: [`${Lt}%`, (0, xN.jsx)("i", {
            className: xS()("Baf2RxPendingDot", {
              On: Bt
            }),
            "aria-hidden": "true"
          })]
        })]
      })
    }

    function Mn(tt) {
      let {
        status: rt
      } = tt;
      const {
        t: Bt
      } = (0, iS.B)(), kt = Bn(rt, rt.baf2RxTarget), St = tn(rt).Mn, Nt = Bt("cryo" === St ? `${xn}rxRateCryo` : `${xn}rxRateWater`, {
        rate: ex(kt.coolPerS)
      }), gt = Bt(`${xn}rxChain`, {
        pct: String(rt.baf2RxTarget),
        out: dY(kt.out),
        heat: String(Math.round(kt.settle)),
        coolant: Nt
      }), Lt = null !== kt.coolantSecs ? kt.coolantSecs >= 1 ? Bt("cryo" === St ? `${xn}rxThrottleCryoOut` : `${xn}rxThrottleWaterOut`, {
        time: DN(Bt, kt.coolantSecs)
      }) : Bt("cryo" === St ? `${xn}rxThrottleCryoDry` : `${xn}rxThrottleWaterDry`) : null;
      return (0, xN.jsxs)("p", {
        className: "Baf2RxChain",
        children: [gt, null !== Lt ? (0, xN.jsxs)("span", {
          className: "Baf2RxChainWarn",
          children: [" \xb7 ", Lt]
        }) : (0, xN.jsxs)("span", {
          children: [" \xb7 ", Bt(`${xn}rxChainPellets`, {
            amount: xY(kt.pelletsPerMin)
          })]
        })]
      })
    }

    function Wn(tt) {
      let {
        view: rt,
        store: Bt,
        explain: St,
        explainOnce: Nt
      } = tt;
      const {
        t: gt
      } = (0, iS.B)(), {
        status: Lt
      } = rt, [Yt, Dt] = (0, kt.useState)(!1), dt = nn(Lt, pt), nt = nn(Lt, st), Ut = !nn(Lt, Tt), Mt = Lt.baf2RxHeat > 100;
      return (0, xN.jsxs)(xN.Fragment, {
        children: [(0, xN.jsxs)("div", {
          className: "Baf2RxCtl",
          children: [(0, xN.jsx)(Un, {
            status: Lt,
            pending: rt.throttlePending,
            store: Bt,
            explain: St
          }), (0, xN.jsx)(vx, {
            on: nt,
            label: nt ? gt(`${xn}rxOdLeft`, {
              time: DN(gt, Lt.baf2RxOdLeft)
            }) : gt(`${xn}rxOverdrive`),
            locked: Ut,
            pending: 0 !== (rt.pendingFlags & st),
            toggle: () => {
              Ut ? St(`${xn}rxOverdriveTier`, {
                amount: String(xt(13))
              }) : nt ? Bt.setFlag(st, !1) : rt.odConfirmed ? Bt.setFlag(st, !0) : Dt(!0)
            }
          }), dt || rt.startGuard ? (0, xN.jsx)(Yg.n, {
            disabled: rt.busy.has("start") || rt.startGuard,
            onClick: () => {
              Bt.tap("start", (() => {
                Bt.setFlag(pt, !1)
              }))
            },
            children: gt(rt.startGuard ? `${xn}rxStarting` : `${xn}rxStart`)
          }) : (0, xN.jsx)("span", {
            className: xS()("Baf2RxScram", {
              Pulse: Mt
            }),
            children: (0, xN.jsx)(Yg.R, {
              onClick: () => {
                Bt.shutDown()
              },
              children: gt(`${xn}rxScram`)
            })
          })]
        }), (0, xN.jsx)(Mn, {
          status: Lt
        }), Yt && (0, xN.jsx)(qx, {
          id: "baf2RxOdTitle",
          title: `${xn}rxOdConfirmTitle`,
          body: `${xn}rxOdConfirmBody`,
          yes: `${xn}rxOdConfirm`,
          cancel: () => {
            Dt(!1)
          },
          confirm: () => {
            Dt(!1), Bt.tap("odConfirm", (() => {
              Bt.confirmOverdrive(), Bt.setFlag(st, !0)
            })), Nt(`${xn}rxWhy_overdrive`)
          }
        })]
      })
    }

    function fn(tt) {
      let {
        view: rt,
        store: Bt,
        keepSize: kt
      } = tt;
      const {
        t: St
      } = (0, iS.B)(), {
        status: Nt
      } = rt;
      return (0, xN.jsxs)("div", {
        className: "Baf2RxCtl Baf2RxBuild",
        children: [(0, xN.jsx)(Hx, {
          kind: "reactor",
          dims: rt.dims,
          cap: Nt.baf2RxSizeCap,
          disabled: !1,
          compact: !0,
          resize: tt => {
            Bt.resize(tt)
          }
        }), kt ? (0, xN.jsx)(Yg.j, {
          onClick: kt,
          children: St(`${xn}rxKeepSize`)
        }) : (0, xN.jsxs)(xN.Fragment, {
          children: [(0, xN.jsx)(vx, {
            on: rt.guide,
            label: St(`${xn}rxGuide`),
            toggle: () => {
              Bt.toggleGuide()
            }
          }), nn(Nt, Jt) && (0, xN.jsx)(vx, {
            on: rt.starter,
            label: St(`${xn}rxStarter`),
            toggle: () => {
              Bt.toggleStarter()
            }
          }), (0, xN.jsx)(Tx, {
            status: Nt,
            store: Bt,
            busy: rt.busy.has("fill")
          })]
        })]
      })
    }

    function Kn(tt) {
      let {
        need: rt,
        kind: Bt = "reactor",
        explain: kt
      } = tt;
      const {
        t: St
      } = (0, iS.B)(), Nt = rt.length <= 3, gt = rt.reduce(((tt, rt) => {
        let [, Bt] = rt;
        return tt + Bt
      }), 0);
      return (0, xN.jsxs)("div", {
        className: xS()("Baf2RxParts", {
          Compact: !Nt
        }),
        onClick: () => {
          kt("battery" === Bt ? `${xn}batWhy_store` : `${xn}rxShellHint`)
        },
        children: [gt > 0 && (0, xN.jsx)("span", {
          className: "Baf2RxPartsSize",
          children: 1 === gt ? St(`${xn}rxBlocksOne`) : St(`${xn}rxBlocks`, {
            blocks: String(gt)
          })
        }), 0 === rt.length ? (0, xN.jsx)("span", {
          className: "Baf2RxShopHave Ok",
          children: St("battery" === Bt ? `${xn}batPartsDone` : `${xn}rxShellDone`)
        }) : BY(rt).map((tt => {
          let [rt, Bt, kt] = tt;
          const gt = function(tt) {
            const rt = LY[tt];
            if (void 0 === rt) return null;
            const [Bt, kt, St] = NY[rt].colour.map((tt => Math.round(255 * tt)));
            return `rgb(${Bt}, ${kt}, ${St})`
          }(rt);
          return (0, xN.jsxs)("span", {
            className: "Baf2RxChip",
            title: (0, lS.g)(St, rt),
            children: [(0, xN.jsx)("i", {
              className: "Baf2RxShopSwatch",
              style: null === gt ? {
                visibility: "hidden"
              } : {
                background: gt
              },
              title: St(`${xn}rxShopGhost`)
            }), (0, xN.jsx)("span", {
              className: "Baf2PanelIcon Baf2RxShopIcon",
              children: (0, xN.jsx)(fS.e, {
                itemName: rt,
                amount: 0
              })
            }), (0, xN.jsx)("span", {
              className: "Baf2RxChipName",
              children: Nt ? `${Bt} ${Lt=(0,lS.g)(St,rt),Lt.replace(/^(Reactor|Battery) (?=\S)/,"")}` : Bt
            }), kt >= Bt ? (0, xN.jsx)("span", {
              className: "Baf2RxShopHave Ok",
              children: "\u2713"
            }) : (0, xN.jsx)("span", {
              className: "Baf2RxShopHave Short",
              children: Nt ? St(`${xn}rxShopShort`, {
                count: String(Bt - kt)
              }) : "\u2212" + (Bt - kt)
            })]
          }, rt);
          var Lt
        }))]
      })
    }
    const Zn = "buildAFactory2Game:";

    function Xn(tt) {
      var rt, Bt, St, Nt, gt, Lt, Yt;
      let {
        store: Dt,
        close: dt
      } = tt;
      const {
        t: xt
      } = (0, iS.B)(), nt = Xg(), Ut = zx(Dt), {
        explained: Mt,
        explain: it
      } = Fx("baf2RxExplained"), Wt = (0, kt.useCallback)(((tt, rt) => {
        it(xt(tt, rt))
      }), [it, xt]), ft = null === Ut || void 0 === Ut ? void 0 : Ut.status, Kt = !0 === (null === ft || void 0 === ft ? void 0 : ft.baf2BatReadOnly), Zt = tt => {
        ft && nt.send(yt, Ft(ft.baf2BatAt, tt))
      }, [Xt, Qt, wt] = null !== (rt = null === Ut || void 0 === Ut ? void 0 : Ut.dims) && void 0 !== rt ? rt : [0, 0, 0], ht = dY(null !== (Bt = null === Ut || void 0 === Ut ? void 0 : Ut.capacity) && void 0 !== Bt ? Bt : 0), Ot = !0 === (null === ft || void 0 === ft ? void 0 : ft.baf2BatFormed), jt = null !== (St = null === ft || void 0 === ft ? void 0 : ft.baf2BatStored) && void 0 !== St ? St : 0, Pt = Math.max(1, null !== (Nt = null === ft || void 0 === ft ? void 0 : ft.baf2BatIslandCap) && void 0 !== Nt ? Nt : 1), ct = Math.min(100, 100 * jt / Pt), bt = null === ft || void 0 === ft ? void 0 : ft.baf2BatNetPerS, mt = function(tt, rt, Bt) {
        return Bt > 0 && rt >= Bt ? "full" : void 0 !== tt && tt >= .05 ? "charging" : void 0 !== tt && tt <= -.05 && rt > 0 ? "draining" : "steady"
      }(bt, jt, null !== (gt = null === ft || void 0 === ft ? void 0 : ft.baf2BatIslandCap) && void 0 !== gt ? gt : 0), pt = null !== (Lt = null === ft || void 0 === ft ? void 0 : ft.baf2BatMadePerS) && void 0 !== Lt ? Lt : 0, st = null !== (Yt = null === ft || void 0 === ft ? void 0 : ft.baf2BatUsedPerS) && void 0 !== Yt ? Yt : 0;
      let Ct, Vt = {},
        Tt = "info";
      if (ft)
        if (Ot) "charging" === mt ? (Ct = `${Zn}batLine_charging`, Vt = {
          time: DN(xt, (Pt - jt) / Math.max(.05, null !== bt && void 0 !== bt ? bt : 0))
        }, Tt = "ok") : "draining" === mt ? (Ct = `${Zn}batLine_draining`, Vt = {
          time: DN(xt, jt / Math.max(.05, -(null !== bt && void 0 !== bt ? bt : 0)))
        }, Tt = "warn") : Ct = "full" === mt ? `${Zn}batLine_full` : jt <= 0 && st > 0 ? `${Zn}batLine_empty` : `${Zn}batLine_steady`;
        else {
          var ut;
          const tt = Yn({
            left: ft.baf2BatNeed.reduce(((tt, rt) => {
              let [, Bt] = rt;
              return tt + Bt
            }), 0),
            bad: ft.baf2BatBad,
            rods: 1,
            canFill: !0 === ft.baf2BatCanFill,
            melted: !1
          });
          Ct = tt.key, Vt = {
            count: String(null !== (ut = tt.params.count) && void 0 !== ut ? ut : 0)
          }, Tt = tt.tone
        }
      else Ct = `${Zn}batLine_steady`;
      const Jt = Math.max(pt, st, 1);
      return (0, xN.jsx)(Lg.d, {
        close: dt,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, xN.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel Baf2BatPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2BatTitle",
          children: [(0, xN.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, xN.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, xN.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, xN.jsx)(fS.e, {
                  itemName: "Battery Cell",
                  amount: 0
                })
              }), (0, xN.jsxs)("div", {
                children: [(0, xN.jsx)("h2", {
                  id: "baf2BatTitle",
                  children: xt(`${Zn}batTitle`)
                }), ft && (0, xN.jsxs)("p", {
                  className: xS()("Baf2RxSubtitle", {
                    good: Ot && "charging" === mt,
                    warn: Ot && "draining" === mt
                  }),
                  children: [Xt, "\xd7", Qt, "\xd7", wt, " \xb7 ", xt(Ot ? `${Zn}batState_${mt}` : `${Zn}rxSubPlanShort`)]
                })]
              })]
            }), (0, xN.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [ft && !Kt && (0, xN.jsx)(lx, {
                kind: "battery",
                cap: Ot ? ht : void 0,
                busy: null === Ut || void 0 === Ut ? void 0 : Ut.busy.has("apart"),
                apart: () => {
                  Dt.tap("apart", (() => {
                    Zt("apart")
                  }))
                }
              }), (0, xN.jsx)(Yg.k, {
                onClick: dt
              })]
            })]
          }), Ut && ft && (0, xN.jsxs)("div", {
            className: "Baf2RxBody",
            children: [(0, xN.jsxs)("div", {
              className: xS()("Baf2RxFlow Baf2BatFlow", {
                Plan: !Ot
              }),
              children: [(0, xN.jsx)(bx, {
                kind: "Power",
                label: xt(`${Zn}batMade`),
                number: Ot ? `\u26a1 ${dY(pt)}/s` : "\u2014",
                note: xt(`${Zn}batMadeNote`),
                share: Ot ? pt / Jt : void 0,
                onExplain: () => {
                  Wt(`${Zn}batWhy_made`)
                }
              }), (0, xN.jsx)(mx, {
                kind: "Power",
                step: Ot ? Sn(pt, Jt) : 0,
                planned: !Ot
              }), (0, xN.jsxs)("div", {
                className: "Baf2RxCore Baf2BatCore",
                onClick: () => {
                  Wt(`${Zn}batWhy_store`)
                },
                children: [(0, xN.jsx)(yx, {
                  max: 100,
                  bands: [{
                    upTo: Ot ? ct : 0,
                    kind: "Store"
                  }, {
                    upTo: 100,
                    kind: "Empty"
                  }],
                  ticks: [],
                  now: null
                }), (0, xN.jsxs)("span", {
                  className: "Baf2BatText",
                  children: [(0, xN.jsx)("b", {
                    className: "Baf2BatStored",
                    children: Ot ? xt(`${Zn}batStoredOf`, {
                      amount: dY(jt),
                      cap: dY(ft.baf2BatIslandCap)
                    }) : xt(`${Zn}batWillHold`, {
                      cap: ht
                    })
                  }), (0, xN.jsx)("span", {
                    children: xt(`${Zn}batAdds`, {
                      cap: ht
                    })
                  }), Ot && (0, xN.jsx)("small", {
                    children: xt(`${Zn}batBreakNote`, {
                      cap: ht
                    })
                  })]
                })]
              }), (0, xN.jsx)(mx, {
                kind: "Power",
                step: Ot ? Sn(st, Jt) : 0,
                planned: !Ot
              }), (0, xN.jsx)(bx, {
                kind: "Power",
                label: xt(`${Zn}batUsed`),
                number: Ot ? `\u26a1 ${dY(st)}/s` : "\u2014",
                note: xt(`${Zn}batUsedNote`),
                share: Ot ? st / Jt : void 0,
                onExplain: () => {
                  Wt(`${Zn}batWhy_used`)
                }
              })]
            }), (0, xN.jsx)(px, {
              text: xt(Ct, Vt),
              tone: Tt,
              explained: Mt
            }), Kt ? (0, xN.jsx)("p", {
              className: "Baf2RxHint Baf2RxNotYours",
              children: xt(`${Zn}rxNotYours`)
            }) : !Ot && (0, xN.jsxs)(xN.Fragment, {
              children: [(0, xN.jsxs)("div", {
                className: "Baf2RxCtl Baf2RxBuild",
                children: [(0, xN.jsx)(Hx, {
                  kind: "battery",
                  dims: Ut.dims,
                  cap: ft.baf2BatSizeCap,
                  disabled: !1,
                  compact: !0,
                  resize: tt => {
                    Dt.resize(tt)
                  }
                }), (0, xN.jsx)(vx, {
                  on: Ut.guide,
                  label: xt(`${Zn}rxGuide`),
                  toggle: () => {
                    Dt.toggleGuide()
                  }
                }), ft.baf2BatCanFill && (0, xN.jsx)(Yg.l, {
                  disabled: !kY("battery", ft.baf2BatNeed) || Ut.busy.has("fill"),
                  onClick: () => {
                    Dt.tap("fill", (() => {
                      Zt("fill")
                    }))
                  },
                  children: xt(`${Zn}rxFill`)
                })]
              }), (0, xN.jsx)(Kn, {
                need: ft.baf2BatNeed,
                kind: "battery",
                explain: Wt
              })]
            })]
          })]
        })
      })
    }
    const Qn = "buildAFactory2Game:",
      wn = ["#4d7a12", "#6a9e1a", "#8cc42a", "#acdf3c", "#d2ff63"];

    function hn(tt, rt) {
      return tt === sL ? null : rt ? "#4a4440" : tt < VL ? wn[tt - CL] : tt === VL ? "#3fd0f0" : tt === TL ? "#2c3e4c" : "#55585e"
    }

    function On(tt) {
      let {
        inner: rt,
        looks: Bt,
        layer: kt,
        setLayer: St,
        glow: Nt,
        melted: gt,
        explain: Lt
      } = tt;
      const {
        t: Yt
      } = (0, iS.B)(), [Dt, dt, xt] = rt, nt = Math.max(0, Math.min(dt - 1, kt)), Ut = [];
      for (let it = 0; it < xt; it++)
        for (let tt = 0; tt < Dt; tt++) {
          var Mt;
          const rt = null !== (Mt = Bt[(nt * xt + it) * Dt + tt]) && void 0 !== Mt ? Mt : sL,
            kt = hn(rt, gt),
            St = rt >= CL && rt < VL;
          Ut.push(null === kt ? (0, xN.jsx)("circle", {
            cx: tt + .5,
            cy: it + .5,
            r: .08,
            className: "Baf2RxMapAir"
          }, `${tt},${it}`) : (0, xN.jsx)("rect", {
            x: tt + .06,
            y: it + .06,
            width: .88,
            height: .88,
            fill: kt,
            opacity: St && !gt ? .5 + .5 * Nt : 1,
            onClick: tt => {
              tt.stopPropagation();
              const Bt = dn(rt);
              Lt(Bt.key, Bt.params)
            }
          }, `${tt},${it}`))
        }
      return (0, xN.jsxs)("div", {
        className: "Baf2RxMap",
        children: [(0, xN.jsx)("svg", {
          className: xS()("Baf2RxMapGrid", {
            Melted: gt
          }),
          viewBox: `0 0 ${Math.max(1,Dt)} ${Math.max(1,xt)}`,
          shapeRendering: "crispEdges",
          role: "img",
          "aria-label": Yt(`${Qn}rxWhy_core`),
          onClick: () => {
            Lt(`${Qn}rxWhy_core`, {})
          },
          children: Ut
        }), dt > 1 && (0, xN.jsxs)("div", {
          className: "Baf2RxLayers",
          children: [(0, xN.jsx)("button", {
            type: "button",
            "aria-label": Yt(`${Qn}rxLayerDown`),
            disabled: nt <= 0,
            onClick: () => {
              St(nt - 1)
            },
            children: "\u25bc"
          }), (0, xN.jsxs)("span", {
            children: [(0, xN.jsx)("span", {
              className: "HideNarrow",
              children: Yt(`${Qn}rxLayer`, {
                n: String(nt + 1),
                of: String(dt)
              })
            }), (0, xN.jsx)("span", {
              className: "ShowNarrow",
              children: Yt(`${Qn}rxLayerShort`, {
                n: String(nt + 1),
                of: String(dt)
              })
            })]
          }), (0, xN.jsx)("button", {
            type: "button",
            "aria-label": Yt(`${Qn}rxLayerUp`),
            disabled: nt >= dt - 1,
            onClick: () => {
              St(nt + 1)
            },
            children: "\u25b2"
          })]
        })]
      })
    }
    const jn = "buildAFactory2Game:",
      Pn = [{
        upTo: 50,
        kind: "cold"
      }, {
        upTo: jL,
        kind: "warm"
      }, {
        upTo: 100,
        kind: "hot"
      }, {
        upTo: GL,
        kind: "red"
      }],
      cn = [50, jL, 100];

    function bn(tt) {
      let {
        stats: rt,
        t: Bt,
        explain: kt
      } = tt;
      const St = AL(rt),
        Nt = Math.max(1, rt.fuelHeat, rt.cooling, rt.size),
        gt = [
          ["fuel", `${jn}rxBarRods`, rt.fuelHeat],
          ["cooling", `${jn}rxBarCooling`, rt.cooling],
          ["size", `${jn}rxBarSize`, rt.size]
        ];
      return (0, xN.jsxs)("button", {
        type: "button",
        className: "Baf2RxMost",
        onClick: () => {
          kt(`${jn}rxWhy_bars`)
        },
        children: [(0, xN.jsx)("span", {
          className: "Baf2RxMostLine",
          children: Bt(`${jn}rxMost`, {
            amount: dY(Math.min(rt.fuelHeat, rt.cooling, rt.size))
          })
        }), (0, xN.jsx)("span", {
          className: "Baf2RxMostBars",
          children: gt.map((tt => {
            let [rt, kt, gt] = tt;
            return (0, xN.jsxs)("span", {
              className: xS()("Baf2RxMostBar", rt, {
                Low: rt === St
              }),
              children: [(0, xN.jsx)("small", {
                children: Bt(kt)
              }), (0, xN.jsx)("i", {
                children: (0, xN.jsx)("b", {
                  style: {
                    width: 100 * gt / Nt + "%"
                  }
                })
              })]
            }, rt)
          }))
        })]
      })
    }

    function mn(tt) {
      var rt;
      let {
        view: Bt,
        heat: St,
        settle: Nt,
        settleLine: gt,
        settleBad: Lt,
        explain: Yt
      } = tt;
      const {
        t: Dt
      } = (0, iS.B)(), {
        status: dt
      } = Bt, xt = dt.baf2RxAt.join(","), [nt, Ut] = (0, kt.useState)((() => Dn(Bt.inner)));
      (0, kt.useEffect)((() => {
        Ut(Dn(Bt.inner))
      }), [xt, Bt.inner[1]]);
      const Mt = null !== (rt = Bt.plan) && void 0 !== rt ? rt : EL(dt),
        it = Bt.plan ? Bt.plan.powerPerUnit : dt.baf2RxStats[8],
        Wt = null === St ? null : "alarm" === (ft = IL(dt)) ? "red" : "hot" === ft ? "hot" : "warm" === ft ? "warm" : "cold";
      var ft;
      const Kt = !dt.baf2RxFormed && function(tt, rt) {
          return 0 !== (tt.baf2RxFlags & rt)
        }(dt, Ct),
        Zt = dt.baf2RxDamage,
        Xt = dt.baf2RxDamageTrend;
      return (0, xN.jsxs)("div", {
        className: xS()("Baf2RxCore", null !== Wt && void 0 !== Wt ? Wt : "plan"),
        children: [(0, xN.jsxs)("div", {
          className: "Baf2RxCoreTop",
          children: [(0, xN.jsx)(On, {
            inner: Bt.inner,
            looks: Bt.looks,
            layer: nt,
            setLayer: Ut,
            glow: dt.baf2RxFormed ? dt.baf2RxThrottle / 100 : 1,
            melted: Kt,
            explain: Yt
          }), (0, xN.jsxs)("button", {
            type: "button",
            className: "Baf2RxHeatText",
            onClick: () => {
              Yt(`${jn}rxWhy_heat`)
            },
            children: [null !== St ? (0, xN.jsxs)(xN.Fragment, {
              children: [(0, xN.jsx)("b", {
                children: Dt(`${jn}rxHeatPct`, {
                  pct: String(St)
                })
              }), (0, xN.jsx)("span", {
                className: xS()("Baf2RxBand", Wt),
                children: Dt(`${jn}rxBand_${Wt}`)
              })]
            }) : (0, xN.jsx)("b", {
              children: Dt(`${jn}rxHeat`)
            }), null !== gt && (0, xN.jsx)("span", {
              className: xS()("Baf2RxSettle", {
                Bad: Lt
              }),
              children: gt
            }), Zt >= 1 && (0, xN.jsxs)("span", {
              className: xS()("Baf2RxDamage", Xt),
              children: [Dt(`${jn}rxDamageLine`, {
                pct: String(Zt)
              }), " \xb7 ", Dt(`${jn}rxDamage_${Xt}`), (0, xN.jsx)("i", {
                children: (0, xN.jsx)("b", {
                  style: {
                    width: `${Math.min(100,Zt)}%`
                  }
                })
              })]
            })]
          }), (0, xN.jsx)(yx, {
            max: GL,
            bands: Pn,
            ticks: cn,
            now: St,
            settle: Nt,
            settleTone: Lt ? "bad" : null,
            onExplain: () => {
              Yt(`${jn}rxWhy_heat`)
            }
          })]
        }), (0, xN.jsx)(bn, {
          stats: Mt,
          t: Dt,
          explain: Yt
        }), it > 0 && (0, xN.jsx)("button", {
          type: "button",
          className: "Baf2RxPerPellet",
          onClick: () => {
            Yt(`${jn}rxWhy_perPellet`)
          },
          children: Dt(`${jn}rxPerPellet`, {
            amount: dY(it)
          })
        })]
      })
    }

    function yn(tt, rt) {
      var Bt;
      if (!tt.baf2RxStore) return {
        note: rt(`${jn}rxUpTo`, {
          amount: dY(tt.baf2RxMaxNow)
        }),
        share: void 0
      };
      const [kt, St] = tt.baf2RxStore, Nt = St > 0 ? kt / St : 0, gt = String(Math.floor(100 * Nt)), Lt = null !== (Bt = tt.baf2RxStoreNetPerS) && void 0 !== Bt ? Bt : 0, Yt = function(tt) {
        var rt, Bt;
        const [kt, St] = null !== (rt = tt.baf2RxStore) && void 0 !== rt ? rt : [0, 0], Nt = null !== (Bt = tt.baf2RxStoreNetPerS) && void 0 !== Bt ? Bt : 0;
        return St > 0 && kt >= St - 1 ? "running" === tt.baf2RxState ? `${Ix}rxStoreFull` : `${Ix}rxStoreFullOnly` : Nt > .05 ? `${Ix}rxStoreLine` : Nt < -.05 ? "running" === tt.baf2RxState ? `${Ix}rxStoreUsesMore` : `${Ix}rxStoreDraining` : `${Ix}rxStorePct`
      }(tt);
      return {
        note: rt(Yt, Yt === `${jn}rxStoreLine` ? {
          pct: gt,
          time: DN(rt, (St - kt) / Lt)
        } : {
          pct: gt
        }),
        share: Nt
      }
    }

    function Fn(tt) {
      let {
        view: rt,
        explain: Bt,
        preview: kt
      } = tt;
      const {
        t: St
      } = (0, iS.B)(), {
        status: Nt
      } = rt, gt = yL(pL(...rt.dims)), Lt = kn(Nt), Yt = Math.min(Math.round(Nt.baf2RxFuel), gt.fuel), Dt = "running" === Nt.baf2RxState, dt = Dt ? Sn(Nt.baf2RxOut, Nt.baf2RxMaxNow) : 0, xt = function(tt, rt, Bt) {
        const kt = tn(tt),
          St = "cryo" === kt.Mn,
          Nt = Bt ? Bt.coolantSecs : kt.pct >= 100 && tt.baf2RxOut >= 1 ? Bn(tt, tt.baf2RxThrottle).coolantSecs : null;
        let gt, Lt = !1;
        if (kt.pct < 100) {
          const Bt = 1 === kt.makersShort,
            Nt = !St && tt.baf2RxCryoOpen ? "OrCryo" : "";
          gt = kt.makersShort > 0 ? rt(St ? `${jn}rxCryoAddMixer${Bt?"":"s"}` : `${jn}rxWaterAddCondenser${Bt?"":"s"}${Nt}`, {
            count: String(kt.makersShort)
          }) : rt(`${jn}rxWaterNeeds`, {
            rate: ex(kt.needPerS)
          })
        } else if (null !== Nt) gt = rt(`${jn}rxWaterRunsOut`, {
          time: DN(rt, Nt)
        });
        else if (kt.waterBeside > 0) gt = rt(`${jn}rxCryoPlusWater`, {
          rate: ex(kt.waterBeside)
        });
        else {
          const tt = function(tt) {
            return tt.inPerS <= 0 ? "rxWaterNoSupply" : tt.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
          }(kt);
          Lt = "rxWaterNoSupply" === tt, gt = rt(`${jn}${tt}`, {
            amount: dY(kt.stored)
          })
        }
        return {
          kind: St ? "Cryo" : "Water",
          label: rt(St ? `${jn}rxCryo` : `${jn}rxWater`),
          number: `${ex(kt.usePerS)}/s`,
          preview: Bt ? `${ex(Bt.coolPerS)}/s` : null,
          note: gt,
          tone: "noWater" === tt.baf2RxState ? "danger" : Lt ? "warn" : (Yt = kt.pct, Dt = Nt, Yt < 100 ? "danger" : null === Dt ? null : Dt < 300 ? "danger" : "warn"),
          share: kt.pct / 100,
          why: St ? `${jn}rxWhy_cryo` : `${jn}rxWhy_water`,
          short: kt.pct < 100
        };
        var Yt, Dt
      }(Nt, St, kt), nt = SY(Nt, gt.waste, Lt), Ut = yn(Nt, St), Mt = Bn(Nt, Nt.baf2RxTarget), it = Dt && Math.abs(Mt.settle - Nt.baf2RxHeat) >= 3, Wt = kt ? kt.pelletsPerMin / 60 : null;
      return (0, xN.jsxs)("div", {
        className: "Baf2RxFlow",
        children: [(0, xN.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, xN.jsx)(bx, {
            kind: "Fuel",
            label: St(`${jn}rxFuel`),
            number: String(Yt),
            preview: null !== Wt && Wt > 0 && Nt.baf2RxFuel > 0 ? DN(St, Nt.baf2RxFuel / Wt) : null,
            note: Nt.baf2RxFuel <= 0 ? St(`${jn}rxFuelEmpty`) : Lt > 0 ? St(`${jn}rxFuelLeft`, {
              time: DN(St, Nt.baf2RxFuel / Lt)
            }) : St(1 === Yt ? `${jn}rxFuelPellet` : `${jn}rxFuelPellets`),
            tone: "noFuel" === Nt.baf2RxState ? "danger" : Nt.baf2RxFuel < 2 ? "warn" : null,
            share: Nt.baf2RxFuel / gt.fuel,
            onExplain: () => {
              Bt(`${jn}rxWhy_fuel`)
            }
          }), (0, xN.jsx)(bx, {
            kind: xt.kind,
            label: xt.label,
            number: xt.number,
            preview: xt.preview,
            note: xt.note,
            tone: xt.tone,
            share: xt.share,
            onExplain: () => {
              Bt(xt.why)
            }
          })]
        }), (0, xN.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, xN.jsx)(mx, {
            kind: "Fuel",
            step: dt,
            short: "noFuel" === Nt.baf2RxState
          }), (0, xN.jsx)(mx, {
            kind: xt.kind,
            step: dt,
            short: xt.short || "noWater" === Nt.baf2RxState
          })]
        }), (0, xN.jsx)(mn, {
          view: rt,
          heat: Nt.baf2RxHeat,
          settle: Math.min(GL, Mt.settle),
          settleLine: it ? St(`${jn}rxHeatSettles`, {
            pct: String(Math.round(Mt.settle)),
            time: DN(St, Mt.settleS)
          }) : null,
          settleBad: Mt.settle > 100,
          explain: Bt
        }), (0, xN.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, xN.jsx)(mx, {
            kind: "Power",
            step: dt
          }), (0, xN.jsx)(mx, {
            kind: "Waste",
            step: Dt && Nt.baf2RxFuel - Nt.baf2RxPu > 0 ? dt : 0,
            short: nt.full
          })]
        }), (0, xN.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, xN.jsx)(bx, {
            kind: "Power",
            label: St(`${jn}rxPowerOut`),
            number: `\u26a1 ${dY(Nt.baf2RxOut)}/s`,
            preview: kt ? dY(kt.out) : null,
            note: Ut.note,
            share: Ut.share,
            onExplain: () => {
              Bt(`${jn}rxWhy_power`)
            }
          }), (0, xN.jsx)(bx, {
            kind: "Waste",
            label: St(`${jn}rxWaste`),
            number: `${Math.floor(Nt.baf2RxWaste)}/${gt.waste}`,
            note: nt.full ? St(`${jn}rxWasteFull`) : null !== nt.fullInS ? St(`${jn}rxWasteFullIn`, {
              time: DN(St, nt.fullInS)
            }) : St(`${jn}rxWasteSpent`),
            tone: "wasteFull" === Nt.baf2RxState ? "danger" : nt.full ? "warn" : null,
            share: Nt.baf2RxWaste / gt.waste,
            onExplain: () => {
              Bt(`${jn}rxWhy_waste`)
            }
          })]
        })]
      })
    }

    function pn(tt) {
      let {
        view: rt,
        explain: Bt
      } = tt;
      const {
        t: kt
      } = (0, iS.B)(), St = rt.plan;
      if (!St) return null;
      const Nt = St.fuelHeat <= 0 ? null : St.cooling > 0 ? Math.min(GL, 100 * St.fuelHeat / St.cooling) : GL,
        gt = kt(`${jn}rxPlanAtFull`);
      return (0, xN.jsxs)("div", {
        className: "Baf2RxFlow Plan",
        children: [(0, xN.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, xN.jsx)(bx, {
            kind: "Fuel",
            label: kt(`${jn}rxFuel`),
            number: kt(`${jn}rxPlanPerMin`, {
              amount: xY(St.pelletsPerMin)
            }),
            note: kt(`${jn}rxPlanPellets`),
            onExplain: () => {
              Bt(`${jn}rxWhy_fuel`)
            }
          }), (0, xN.jsx)(bx, {
            kind: "Water",
            label: kt(`${jn}rxWater`),
            number: `${ex(St.waterPerS)}/s`,
            note: rt.status.baf2RxCryoOpen && St.waterPerS > 0 ? kt(`${jn}rxPlanOrCryo`, {
              rate: ex(eL(St, gr.i) * gr.q)
            }) : gt,
            onExplain: () => {
              Bt(`${jn}rxWhy_water`)
            }
          })]
        }), (0, xN.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, xN.jsx)(mx, {
            kind: "Fuel",
            step: 0,
            planned: !0
          }), (0, xN.jsx)(mx, {
            kind: "Water",
            step: 0,
            planned: !0
          })]
        }), (0, xN.jsx)(mn, {
          view: rt,
          heat: null,
          settle: Nt,
          settleLine: null === Nt ? null : kt(`${jn}rxPlanHeat`, {
            pct: String(Math.round(Nt))
          }),
          settleBad: null !== Nt && Nt > 100,
          explain: Bt
        }), (0, xN.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, xN.jsx)(mx, {
            kind: "Power",
            step: 0,
            planned: !0
          }), (0, xN.jsx)(mx, {
            kind: "Waste",
            step: 0,
            planned: !0
          })]
        }), (0, xN.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, xN.jsx)(bx, {
            kind: "Power",
            label: kt(`${jn}rxPowerOut`),
            number: `\u26a1 ${dY(St.max)}/s`,
            note: gt,
            onExplain: () => {
              Bt(`${jn}rxWhy_power`)
            }
          }), (0, xN.jsx)(bx, {
            kind: "Waste",
            label: kt(`${jn}rxWaste`),
            number: kt(`${jn}rxPlanPerMin`, {
              amount: xY(St.pelletsPerMin)
            }),
            note: kt(`${jn}rxWasteSpent`),
            onExplain: () => {
              Bt(`${jn}rxWhy_waste`)
            }
          })]
        })]
      })
    }
    const an = "buildAFactory2Game:";

    function sn(tt, rt) {
      return 0 !== (tt.baf2RxFlags & rt)
    }

    function Cn(tt) {
      var rt, Bt;
      let {
        store: St,
        close: Nt
      } = tt;
      const {
        t: gt
      } = (0, iS.B)(), Lt = zx(St), {
        explained: Yt,
        hinting: Dt,
        explain: dt,
        explainOnce: xt
      } = Fx("baf2RxExplained"), nt = (0, kt.useCallback)(((tt, rt) => {
        dt(gt(tt, rt))
      }), [dt, gt]), Ut = (0, kt.useCallback)(((tt, rt) => {
        xt(tt, gt(tt, rt))
      }), [xt, gt]), [Mt, it] = (0, kt.useState)(!1), [Wt, ft] = (0, kt.useState)(!1), Kt = null === Lt || void 0 === Lt ? void 0 : Lt.status, Zt = null === Kt || void 0 === Kt ? void 0 : Kt.baf2RxAt.join(","), Xt = !0 === (null === Kt || void 0 === Kt ? void 0 : Kt.baf2RxFormed);
      (0, kt.useEffect)((() => {
        ft(!1), it(!1)
      }), [Zt, Xt]), (0, kt.useEffect)((() => () => {
        St.closed()
      }), [St]);
      const Qt = void 0 !== Kt && sn(Kt, ut),
        wt = Kt ? Xt ? IL(Kt) : null !== Lt && void 0 !== Lt && Lt.plan ? function(tt, rt) {
          if (tt <= 0) return "off";
          if (rt <= 0) return "alarm";
          const Bt = 100 * tt / rt;
          return Bt < 50 ? "calm" : Bt < qL ? "warm" : Bt <= 100 ? "hot" : "alarm"
        }(Lt.plan.fuelHeat, Lt.plan.cooling) : "off" : "off",
        ht = Kt ? RL(Kt) : null,
        Ot = Lt ? Xt ? Ln(Lt.status) : function(tt) {
          var rt, Bt;
          const {
            status: kt
          } = tt;
          return Yn({
            left: kt.baf2RxNeed.reduce(((tt, rt) => {
              let [, Bt] = rt;
              return tt + Bt
            }), 0),
            bad: kt.baf2RxBad,
            rods: null !== (rt = null === (Bt = tt.plan) || void 0 === Bt ? void 0 : Bt.rods) && void 0 !== rt ? rt : 0,
            canFill: sn(kt, Vt),
            melted: sn(kt, Ct),
            idle: tt.looks.reduce(((tt, rt) => tt + (rt === TL ? 1 : 0)), 0)
          })
        }(Lt) : null,
        jt = Dt && null !== Ot && ("ok" === Ot.tone || "info" === Ot.tone),
        Pt = Kt ? function(tt) {
          const rt = 0 !== (tt.baf2RxFlags & pt),
            Bt = tt.baf2RxHeat < cL;
          return 0 !== (tt.baf2RxFlags & Ct) || Bt && (rt || !tt.baf2RxFormed) ? null : tt.baf2RxFormed && !rt ? {
            key: `${vL}rxApartScram`,
            params: {}
          } : {
            key: `${vL}rxApartCooling`,
            params: {
              pct: String(cL)
            }
          }
        }(Kt) : null,
        [ct, bt, mt] = null !== (rt = null === Lt || void 0 === Lt ? void 0 : Lt.dims) && void 0 !== rt ? rt : [0, 0, 0],
        yt = `${ct}\xd7${bt}\xd7${mt}`;
      return (0, xN.jsx)(Lg.d, {
        close: Nt,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, xN.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2RxTitle",
          children: [(0, xN.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, xN.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, xN.jsx)(ox, {
                mood: wt
              }), (0, xN.jsxs)("div", {
                children: [(0, xN.jsx)("h2", {
                  id: "baf2RxTitle",
                  children: gt(`${an}rxTitle`)
                }), Lt && (0, xN.jsxs)("p", {
                  className: xS()("Baf2RxSubtitle", Xt && (null === ht || void 0 === ht ? void 0 : ht.tone)),
                  children: [Xt && !Qt ? (0, xN.jsxs)("button", {
                    type: "button",
                    className: "Baf2RxSizeButton",
                    "aria-label": gt(`${an}rxChangeSize`),
                    onClick: () => {
                      if (!Kt) return;
                      const tt = sn(Kt, pt);
                      var rt;
                      (rt = {
                        scram: tt,
                        heat: Kt.baf2RxHeat
                      }).scram && rt.heat < cL ? it(!0) : nt(tt ? `${an}rxResizeCooling` : `${an}rxResizeHot`, {
                        pct: String(cL)
                      })
                    },
                    children: [yt, " \u270e"]
                  }) : yt, " \xb7 ", gt(Xt ? null !== (Bt = null === ht || void 0 === ht ? void 0 : ht.label) && void 0 !== Bt ? Bt : `${an}rxState_running` : `${an}rxSubPlanShort`)]
                })]
              })]
            }), (0, xN.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [Lt && !Qt && (0, xN.jsx)(lx, {
                kind: "reactor",
                busy: Lt.busy.has("apart"),
                whyNot: Pt ? () => {
                  nt(Pt.key, Pt.params)
                } : null,
                apart: () => {
                  St.tap("apart", (() => {
                    St.send("apart")
                  }))
                }
              }), (0, xN.jsx)(Yg.k, {
                onClick: Nt
              })]
            })]
          }), Lt && Ot && (0, xN.jsxs)("div", {
            className: "Baf2RxBody",
            children: [Xt ? (0, xN.jsx)(Fn, {
              view: Lt,
              explain: nt,
              preview: rn(Lt.status)
            }) : (0, xN.jsx)(pn, {
              view: Lt,
              explain: nt
            }), (0, xN.jsx)(px, {
              text: jt ? `${Nn(gt,Ot)} ${gt(`${an}rxTapHint`)}` : Nn(gt, Ot),
              tone: Ot.tone,
              explained: Yt
            }), Qt ? (0, xN.jsxs)(xN.Fragment, {
              children: [(0, xN.jsx)("p", {
                className: "Baf2RxHint Baf2RxNotYours",
                children: gt(`${an}rxNotYours`)
              }), (0, xN.jsx)(ux, {
                status: Lt.status,
                store: St,
                readOnly: !0
              })]
            }) : Xt && !Wt ? (0, xN.jsxs)(xN.Fragment, {
              children: [(0, xN.jsx)(Wn, {
                view: Lt,
                store: St,
                explain: nt,
                explainOnce: Ut
              }), void 0 !== Lt.status.baf2RxLayout && Cx(Lt.status) && (0, xN.jsxs)("div", {
                className: "Baf2RxLayoutRow",
                children: [(0, xN.jsx)(ux, {
                  status: Lt.status,
                  store: St,
                  readOnly: !1,
                  bare: !0
                }), (0, xN.jsx)(Tx, {
                  status: Lt.status,
                  store: St,
                  busy: Lt.busy.has("fill")
                })]
              })]
            }) : (0, xN.jsxs)(xN.Fragment, {
              children: [(0, xN.jsx)(fn, {
                view: Lt,
                store: St,
                keepSize: Xt ? () => {
                  ft(!1)
                } : void 0
              }), rY(Lt.dims, Lt.status.baf2RxDims) && (0, xN.jsx)(Kn, {
                need: Lt.status.baf2RxNeed,
                explain: nt
              }), (0, xN.jsx)(ux, {
                status: Lt.status,
                store: St,
                readOnly: !1
              })]
            }), Mt && (0, xN.jsx)(qx, {
              id: "baf2ResizeTitle",
              title: `${an}rxResizeConfirmTitle`,
              body: `${an}rxResizeConfirmBody`,
              yes: `${an}rxChangeSize`,
              cancel: () => {
                it(!1)
              },
              confirm: () => {
                it(!1), ft(!0)
              }
            })]
          })]
        })
      })
    }
    class Vn {
      constructor() {
        this.view = null, this.listeners = new Set
      }
      set(tt) {
        this.view = tt;
        for (const rt of this.listeners) rt()
      }
      get() {
        return this.view
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
    }

    function Tn(tt) {
      let {
        requests: rt,
        store: Bt,
        power: St,
        water: Nt,
        reactor: gt,
        battery: Lt,
        collider: Yt,
        terminal: Dt,
        quests: dt,
        tutorial: xt,
        close: nt,
        leave: Ut,
        askIslands: Mt,
        showCore: it,
        openSocial: Wt
      } = tt;
      const {
        userContext: ft
      } = (0, ML.e)(), Kt = UL.featureFlags.useSocialFeatures && ft.isLoggedIn(), [Zt, Xt] = (0, kt.useState)((() => Bt.get()));
      (0, kt.useEffect)((() => Bt.subscribe((() => {
        Xt(Bt.get())
      }))), [Bt]);
      const Qt = "islands" === (null === Zt || void 0 === Zt ? void 0 : Zt.kind) ? Zt.backToCore : void 0;
      return (0, xN.jsxs)(Ig, {
        requests: rt,
        children: ["core" === (null === Zt || void 0 === Zt ? void 0 : Zt.kind) && (0, xN.jsx)(vd, {
          view: Zt.core,
          close: nt,
          askIslands: Mt
        }), "dropMap" === (null === Zt || void 0 === Zt ? void 0 : Zt.kind) && (0, xN.jsx)(Ed, {
          message: Zt.dropMap,
          quests: dt,
          close: nt,
          leave: Ut
        }), "islands" === (null === Zt || void 0 === Zt ? void 0 : Zt.kind) && (0, xN.jsx)(Wx, {
          message: Zt.islands,
          arrivedAtMs: Zt.arrivedAtMs,
          close: Qt ? () => {
            it(Qt)
          } : nt,
          leave: Ut,
          openSocial: Kt ? Wt : null
        }), "quests" === (null === Zt || void 0 === Zt ? void 0 : Zt.kind) && (0, xN.jsx)(xd, {
          store: dt,
          tutorial: xt,
          close: nt
        }), "transfer" === (null === Zt || void 0 === Zt ? void 0 : Zt.kind) && (0, xN.jsx)(pD, {
          message: Zt.transfer,
          arrivedAtMs: Zt.arrivedAtMs,
          close: nt,
          leave: Ut
        }), "power" === (null === Zt || void 0 === Zt ? void 0 : Zt.kind) && (0, xN.jsx)(Wg, {
          store: St,
          close: nt
        }), "water" === (null === Zt || void 0 === Zt ? void 0 : Zt.kind) && (0, xN.jsx)(vg, {
          store: Nt,
          close: nt
        }), "reactor" === (null === Zt || void 0 === Zt ? void 0 : Zt.kind) && (0, xN.jsx)(Cn, {
          store: gt,
          close: nt
        }), "battery" === (null === Zt || void 0 === Zt ? void 0 : Zt.kind) && (0, xN.jsx)(Xn, {
          store: Lt,
          close: nt
        }), "collider" === (null === Zt || void 0 === Zt ? void 0 : Zt.kind) && (0, xN.jsx)(vY, {
          store: Yt,
          close: nt
        }), "terminal" === (null === Zt || void 0 === Zt ? void 0 : Zt.kind) && (0, xN.jsx)(cx, {
          store: Dt,
          close: nt,
          send: tt => {
            rt.send(Lr, tt)
          }
        })]
      })
    }
    var un = Bt(65358);

    function Jn(tt, rt) {
      return tt.distSq - rt.distSq
    }
    class An {
      constructor() {
        this.list = [], this.pool = []
      }
      add(tt, rt, Bt, kt) {
        let St = this.pool[this.list.length];
        St || (St = {
          x: 0,
          y: 0,
          distSq: 0,
          element: rt,
          liftRem: Bt,
          dot: kt
        }, this.pool.push(St)), St.x = tt.x, St.y = tt.y, St.distSq = tt.distSq, St.element = rt, St.liftRem = Bt, St.dot = kt, this.list.push(St)
      }
    }
    class qn {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.hud = tt, this.sizes = new WeakMap, this.observer = new ResizeObserver((tt => {
          this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          for (const rt of tt) {
            const tt = rt.borderBoxSize[0];
            "dot" !== rt.target.dataset.crowded && 0 !== tt.inlineSize && 0 !== tt.blockSize && this.sizes.set(rt.target, {
              width: tt.inlineSize,
              height: tt.blockSize
            })
          }
        })), this.remPx = 16, this.Vx = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.jK = () => {
          this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
        }, window.addEventListener("resize", this.jK)
      }
      observe(tt) {
        this.observer.observe(tt)
      }
      unobserve(tt) {
        this.observer.unobserve(tt)
      }
      run(tt) {
        const rt = tt.list;
        rt.sort(Jn);
        const Bt = this.pxPerVw,
          kt = this.pxPerVh;
        this.Vx.length = 0, this.hud && this.Vx.push(...this.hud.boxes(performance.now()));
        for (const Nt of rt) {
          var St;
          const tt = this.sizes.get(Nt.element);
          let rt = "no";
          if (tt && tt.width > 0) {
            const St = Nt.x * Bt,
              gt = Nt.y * kt - Nt.liftRem * this.remPx;
            this.fit(St, gt, tt.width, tt.height) || (rt = Nt.dot && this.fit(St, gt, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
          }(null !== (St = Nt.element.dataset.crowded) && void 0 !== St ? St : "no") !== rt && ("no" === rt ? delete Nt.element.dataset.crowded : Nt.element.dataset.crowded = rt), "hidden" !== rt && (0, un.c)(Nt.element, Nt.x, Nt.y)
        }
        rt.length = 0
      }
      fit(tt, rt, Bt, kt) {
        const St = tt - Bt / 2,
          Nt = tt + Bt / 2,
          gt = rt - kt,
          Lt = this.Vx;
        for (let Yt = 0; Yt < Lt.length; Yt += 4)
          if (St < Lt[Yt + 1] - 2 && Nt > Lt[Yt] + 2 && gt < Lt[Yt + 3] - 2 && rt > Lt[Yt + 2] + 2) return !1;
        return Lt.push(St, Nt, gt, rt), !0
      }
      dispose() {
        this.observer.disconnect(), window.removeEventListener("resize", this.jK)
      }
    }
    const zn = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer", "LeftMenuButtons"];
    class en {
      constructor() {
        this.cards = zn.map((tt => document.getElementsByClassName(tt))), this.watched = zn.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
          this.stale = !0
        }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
      }
      boxes(tt) {
        tt - this.refreshedAt > 1e3 && (this.refreshedAt = tt, this.stale = !0);
        for (let Bt = 0; Bt < this.cards.length; Bt++) {
          var rt;
          const tt = null !== (rt = this.cards[Bt][0]) && void 0 !== rt ? rt : null;
          tt !== this.watched[Bt] && this.watch(Bt, tt)
        }
        return this.stale && (this.stale = !1, this.measure()), this.list
      }
      dispose() {
        for (let tt = 0; tt < this.watched.length; tt++) this.watch(tt, null);
        this.sizes.disconnect(), window.removeEventListener("resize", this.onChange)
      }
      measure() {
        const tt = this.list;
        tt.length = 0;
        for (const rt of this.watched) {
          if (!rt || rt.closest(".NoRoom")) continue;
          const Bt = rt.getBoundingClientRect();
          let kt = Bt.top,
            St = Bt.bottom;
          if (rt === this.watched[0] && this.hud) {
            const tt = this.hud.getBoundingClientRect();
            kt = Math.max(kt, tt.top), St = Math.min(St, tt.bottom)
          }
          Bt.width > 0 && St > kt && tt.push(Bt.left, Bt.right, kt, St)
        }
      }
      watch(tt, rt) {
        const Bt = this.watched[tt];
        var kt, St;
        (Bt && this.sizes.unobserve(Bt), this.watched[tt] = rt, this.stale = !0, rt && this.sizes.observe(rt), 0 === tt) && (null === (kt = this.hud) || void 0 === kt || kt.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (St = null === rt || void 0 === rt ? void 0 : rt.closest(".Baf2QuestHud")) && void 0 !== St ? St : null, this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        })))
      }
    }
    var Hn = Bt(65364);
    class vn {
      constructor(tt) {
        this.onElement = tt, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
      }
      set(tt) {
        const rt = [];
        for (let Bt = 0; Bt + 4 < tt.length; Bt += 5) {
          const kt = [tt[Bt], tt[Bt + 1], tt[Bt + 2]];
          rt.push({
            key: kt.join(","),
            pos: kt,
            status: ek[tt[Bt + 3]],
            kind: Kr[tt[Bt + 4]]
          })
        }
        this.markers = rt, this.keys = new Set(rt.map((tt => {
          let {
            key: rt
          } = tt;
          return rt
        }))), this.notify()
      }
      covers(tt) {
        return this.keys.has(tt)
      }
      get() {
        return this.markers
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
      bind(tt) {
        let rt = this.refs.get(tt);
        return rt || (rt = rt => {
          const Bt = this.elements.get(tt);
          var kt, St;
          Bt && (null === (kt = this.onElement) || void 0 === kt || kt.call(this, Bt, !1));
          rt ? (this.elements.set(tt, rt), null === (St = this.onElement) || void 0 === St || St.call(this, rt, !0)) : (this.elements.delete(tt), this.refs.delete(tt))
        }, this.refs.set(tt, rt)), rt
      }
      onAfterRender(tt, rt, Bt) {
        for (const kt of this.markers) {
          const St = this.elements.get(kt.key);
          if (!St) continue;
          const Nt = (0, Hn.b)(St, tt, rt, kt.pos, 1.05, 24);
          Nt && Bt.add(Nt, St, .45, !0)
        }
      }
      notify() {
        for (const tt of this.listeners) tt()
      }
    }
    const In = {
      noFuel: "Coal",
      outputFull: "Chest",
      noDeposit: "Iron Deposit",
      noPower: "Generator",
      noTree: "Maple Log",
      noSky: "Sky Tap",
      noCrops: "Wheat Seeds",
      noWater: "Fluid Tank",
      noOutlet: "Fluid Pipe"
    };
    const Gn = (0, kt.memo)((function(tt) {
        let {
          status: rt,
          kind: Bt,
          bindRef: kt
        } = tt;
        const {
          t: St
        } = (0, iS.B)(), Nt = function(tt, rt) {
          var Bt;
          if ("noFuel" === tt) {
            var kt, St;
            const tt = null === (kt = Or[rt]) || void 0 === kt || null === (St = kt.fuels) || void 0 === St ? void 0 : St.find((tt => Hr.includes(tt)));
            return null !== tt && void 0 !== tt ? tt : In.noFuel
          }
          return void 0 !== (null === (Bt = Or[rt]) || void 0 === Bt ? void 0 : Bt.cryoMade) ? "noOutlet" === tt ? "Fluid Pipe" : "noInput" === tt ? "Biomass" : In[tt] : In[tt]
        }(rt, Bt);
        return (0, xN.jsxs)("div", {
          className: xS()("Baf2StallMarker", rt),
          ref: kt,
          hidden: !0,
          children: [Nt && (0, xN.jsx)("div", {
            className: "Baf2StallMarkerIcon",
            children: (0, xN.jsx)(fS.e, {
              itemName: Nt,
              amount: 0
            })
          }), (0, xN.jsx)("span", {
            className: "Baf2StallMarkerBang",
            children: "notTaught" === rt ? "?" : "!"
          }), (0, xN.jsx)("span", {
            className: "Baf2StallMarkerTag SmallTextBold",
            children: St(`buildAFactory2Game:stallTag_${rt}`)
          })]
        })
      })),
      Rn = (0, kt.memo)((function(tt) {
        let {
          controller: rt
        } = tt;
        const [Bt, St] = (0, kt.useState)((() => rt.get()));
        return (0, kt.useEffect)((() => (St(rt.get()), rt.subscribe((() => {
          St(rt.get())
        })))), [rt]), (0, xN.jsx)("div", {
          className: "Baf2StallMarkers",
          children: Bt.map((tt => (0, xN.jsx)(Gn, {
            status: tt.status,
            kind: tt.kind,
            bindRef: rt.bind(tt.key)
          }, tt.key)))
        })
      })),
      En = gB.k + 150;
    class tU {
      constructor() {
        this.offset = null, this.sampledAt = 0
      }
      sample(tt, rt) {
        const Bt = rt - tt;
        null === this.offset || Bt < this.offset ? this.offset = Bt : this.offset = Math.min(Bt, this.offset + .02 * (rt - this.sampledAt)), this.sampledAt = rt
      }
      toLocal(tt) {
        var rt;
        return tt + (null !== (rt = this.offset) && void 0 !== rt ? rt : 0) + En
      }
    }
    var rU = Bt(65366);
    const BU = 15 * Math.PI / 180,
      kU = Math.SQRT2,
      SU = [4, 2];

    function NU(tt, rt) {
      const Bt = [1 / 0, 1 / 0, 1 / 0],
        kt = [-1 / 0, -1 / 0, -1 / 0];
      for (const Yt of tt)
        for (let tt = 0; tt < 3; tt++) Bt[tt] = Math.min(Bt[tt], Yt[tt]), kt[tt] = Math.max(kt[tt], Yt[tt]);
      const St = (Bt[0] + kt[0]) / 2,
        Nt = (Bt[1] + kt[1]) / 2,
        gt = (Bt[2] + kt[2]) / 2;
      let Lt = 0;
      for (const Yt of tt) Lt = Math.max(Lt, Math.hypot(Yt[0] - St, Yt[1] - Nt, Yt[2] - gt));
      return {
        x: St,
        y: Nt,
        z: gt,
        r: Lt + rt
      }
    }

    function gU(tt, rt, Bt) {
      const kt = rt.x - tt.x,
        St = rt.y - tt.y,
        Nt = rt.z - tt.z,
        gt = Math.sqrt(kt * kt + St * St + Nt * Nt);
      if (gt <= rt.r + 8) return 1;
      const Lt = rt.r / gt,
        Yt = Math.sqrt(1 - Lt * Lt),
        Dt = Yt < -tt.cosHalf,
        dt = (kt * tt.dx + St * tt.dy + Nt * tt.dz) / gt;
      if (!Dt && dt < tt.cosHalf * Yt - tt.sinHalf * Lt) return 0;
      const xt = Bt * kU * tt.frameMs * tt.pxPerBlock / (gt - rt.r);
      for (let nt = 0; nt < SU.length; nt++)
        if (xt * SU[nt] <= 1) return SU[nt];
      return 1
    }

    function LU(tt, rt) {
      return {
        name: tt,
        at: rt,
        kind: null,
        slot: -1,
        hidden: !0,
        drawn: NaN
      }
    }
    const YU = [0, 0, 0];

    function DU(tt, rt, Bt) {
      let [, kt, St, Nt, gt, Lt] = rt;
      const Yt = gB.d * (null !== gt && void 0 !== gt ? gt : 1),
        Dt = [];
      for (let Ut = 0; Ut < kt.length; Ut += 3) Dt.push([kt[Ut] + .5, kt[Ut + 1] + .65, kt[Ut + 2] + .5]);
      const dt = [];
      for (let Ut = 0; Ut < Dt.length - 1; Ut++) {
        const [tt, rt] = [Dt[Ut], Dt[Ut + 1]];
        dt.push([(tt[0] + rt[0]) / 2, (tt[1] + rt[1]) / 2, (tt[2] + rt[2]) / 2])
      }
      const xt = Dt.slice(1, -1),
        nt = new Uint8Array(xt.length);
      for (const Ut of null !== Lt && void 0 !== Lt ? Lt : []) nt[Ut >> 1] |= 1 & Ut ? 2 : 1;
      return {
        island: tt,
        length: xt.length,
        loop: Nt,
        cellsPerMs: Yt,
        edges: dt,
        Qp: xt,
        bounds: NU([...dt, ...xt], .3),
        changed: !0,
        culled: !1,
        hide: nt,
        items: St.map((tt => {
          let [rt, kt] = tt;
          return LU(rt, (0, gB.B)(rt, kt, Bt, Yt).at)
        }))
      }
    }

    function dU(tt, rt) {
      const {
        items: Bt
      } = tt;
      if (0 === Bt.length) return;
      const kt = tt.length / tt.cellsPerMs,
        St = Math.floor((rt - Bt[0].at) / kt) - 1;
      if (St > 0)
        for (const Nt of Bt) Nt.at += St * kt
    }

    function xU(tt, rt) {
      const Bt = Math.min(Math.floor(rt), tt.length - 1),
        kt = tt.hide[Bt];
      return 0 !== kt && 0 !== (kt & (rt - Bt < .5 ? 1 : 2))
    }

    function nU(tt, rt) {
      const Bt = Math.min(Math.floor(rt), tt.length - 1),
        kt = rt - Bt,
        St = kt < .5,
        Nt = St ? tt.edges[Bt] : tt.Qp[Bt],
        gt = St ? tt.Qp[Bt] : tt.edges[Bt + 1],
        Lt = St ? 2 * kt : 2 * kt - 1;
      YU[0] = Nt[0] + (gt[0] - Nt[0]) * Lt, YU[1] = Nt[1] + (gt[1] - Nt[1]) * Lt, YU[2] = Nt[2] + (gt[2] - Nt[2]) * Lt
    }
    const UU = Math.PI / 4;
    class MU {
      constructor() {
        this.lines = new Map, this.shown = [], this.clock = new tU, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
          x: 0,
          y: 0,
          z: 0,
          dx: 0,
          dy: 0,
          dz: 1,
          cosHalf: -1,
          sinHalf: 0,
          pxPerBlock: 0,
          frameMs: 0
        }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.jK = () => {
          this.width = window.innerWidth, this.height = window.innerHeight
        }
      }
      onLines(tt) {
        const rt = performance.now();
        this.clock.sample(tt.baf2BeltLinesAt, rt), this.queue(tt.baf2BeltLinesAt, tt, 0, null, null, 0), this.applyDue(rt)
      }
      onMoves(tt) {
        const rt = performance.now(),
          Bt = tt.baf2BeltMovesAt;
        this.clock.sample(Bt, rt);
        for (const [kt, St, Nt, gt] of tt.baf2BeltMoveList) null === St ? this.queue(Bt - Nt, null, kt, null, null, null !== gt && void 0 !== gt ? gt : 0) : this.queue(Bt - Nt, null, kt, St, null !== gt && void 0 !== gt ? gt : null, 0);
        this.applyDue(rt)
      }
      start(tt) {
        this.pool = new rU.e(tt, {
          scale: .3,
          yaw: UU
        }, 64), this.jK(), window.addEventListener("resize", this.jK)
      }
      onAfterRender(tt) {
        const {
          pool: rt
        } = this;
        if (!rt) return;
        const Bt = performance.now(),
          kt = Bt - this.lastRenderAt;
        this.lastRenderAt = Bt, kt < 100 && (this.frameMs += .1 * (kt - this.frameMs));
        const St = Bt + this.frameMs;
        this.applyDue(St);
        const Nt = tt.cameraPosition,
          gt = rt.follow(Nt);
        this.setView(tt, Nt);
        const Lt = this.frame++;
        for (let Yt = 0; Yt < this.shown.length; Yt++) {
          const tt = this.shown[Yt],
            Bt = gU(this.view, tt.bounds, tt.cellsPerMs),
            kt = tt.culled && 0 !== Bt;
          if (tt.culled = 0 === Bt, !gt && !tt.changed && !kt && (0 === Bt || (Lt + Yt) % Bt !== 0)) continue;
          tt.changed = !1, tt.loop && (dU(tt, St), (0, gB.v)(tt.items, tt.length, St, tt.cellsPerMs));
          let Nt = tt.length;
          for (let Lt = 0; Lt < tt.items.length; Lt++) {
            const Bt = tt.items[Lt],
              kt = (0, gB.F)(Bt.at, Nt, St, tt.cellsPerMs);
            if (Nt = kt - gB.p, xU(tt, kt)) {
              null === Bt.kind || Bt.hidden || (Bt.kind.hide(Bt.slot), Bt.hidden = !0);
              continue
            }
            let Yt = Bt.kind;
            if (null === Yt) {
              if (Yt = rt.kindOf(Bt.name), null === Yt) continue;
              Bt.kind = Yt, Bt.slot = Yt.take(), Bt.hidden = !0, Bt.drawn = NaN
            } else if (kt === Bt.drawn && !Bt.hidden && !gt) continue;
            nU(tt, kt), Yt.write(Bt.slot, YU[0], YU[1], YU[2]), Bt.hidden = !1, Bt.drawn = kt
          }
        }
        rt.commit()
      }
      dispose() {
        var tt;
        window.removeEventListener("resize", this.jK), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (tt = this.pool) || void 0 === tt || tt.dispose(), this.pool = null
      }
      setView(tt, rt) {
        const {
          cameraDir: Bt,
          lastDir: kt
        } = this, St = tt.cameraDirection;
        for (let dt = 0; dt < 3; dt++) kt[dt] = Bt[dt], Bt[dt] = St[dt];
        const Nt = Bt[0] * kt[0] + Bt[1] * kt[1] + Bt[2] * kt[2],
          gt = Number.isNaN(Nt) ? 0 : Math.acos(Math.min(1, Math.max(-1, Nt))),
          {
            width: Lt,
            height: Yt
          } = this,
          Dt = tt.tanHalfFovX;
        ! function(tt, rt, Bt, kt, St, Nt, gt) {
          let Lt = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          tt.x = rt[0], tt.y = rt[1], tt.z = rt[2], tt.dx = Bt[0], tt.dy = Bt[1], tt.dz = Bt[2];
          const Yt = Math.min(Math.PI, Math.atan(Math.sqrt(kt * kt + St * St)) + BU + Lt);
          tt.cosHalf = Math.cos(Yt), tt.sinHalf = Math.sin(Yt), tt.pxPerBlock = Nt / (2 * St), tt.frameMs = gt
        }(this.view, rt, Bt, Dt, Dt * Yt / Lt, Yt * window.devicePixelRatio, this.frameMs, gt)
      }
      queue(tt, rt, Bt, kt, St, Nt) {
        const gt = Math.max(this.clock.toLocal(tt), this.lastPendingAt);
        this.lastPendingAt = gt, this.pending.push({
          at: gt,
          lines: rt,
          line: Bt,
          name: kt,
          pos: St,
          idx: Nt
        })
      }
      applyDue(tt) {
        const {
          pending: rt
        } = this;
        for (; this.pendingHead < rt.length && rt[this.pendingHead].at <= tt;) {
          const tt = rt[this.pendingHead++];
          if (tt.lines) this.applyLines(tt.lines, tt.at), tt.lines = null;
          else {
            const rt = this.lines.get(tt.line);
            rt && this.applyMove(rt, tt, tt.at)
          }
        }
        this.pendingHead === rt.length ? (rt.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > rt.length && (rt.splice(0, this.pendingHead), this.pendingHead = 0)
      }
      applyLines(tt, rt) {
        this.clearIsland(tt.baf2BeltIsland);
        for (const Bt of tt.baf2BeltLineList) this.lines.set(Bt[0], DU(tt.baf2BeltIsland, Bt, rt));
        this.shown = [...this.lines.values()]
      }
      applyMove(tt, rt, Bt) {
        let {
          name: kt,
          pos: St,
          idx: Nt
        } = rt;
        tt.changed = !0, tt.loop && (dU(tt, Bt), (0, gB.v)(tt.items, tt.length, Bt, tt.cellsPerMs)), null !== kt && null !== St ? (0, gB.y)(tt.items, tt.length, LU(kt, Bt), St, Bt, tt.cellsPerMs) : null !== kt ? tt.items.push(LU(kt, Bt)) : tt.items.length > Nt && this.release((0, gB.I)(tt.items, tt.length, Bt, tt.cellsPerMs, Nt))
      }
      clearIsland(tt) {
        for (const [rt, Bt] of this.lines)
          if (Bt.island === tt) {
            for (const tt of Bt.items) this.release(tt);
            this.lines.delete(rt)
          }
      }
      release(tt) {
        null !== tt.kind && (tt.kind.release(tt.slot), tt.kind = null, tt.slot = -1, tt.hidden = !0, tt.drawn = NaN)
      }
    }
    var iU = Bt(42447),
      WU = Bt(65373);

    function fU(tt) {
      let {
        depth: rt,
        store: Bt,
        t: St
      } = tt;
      const Nt = function(tt) {
        const [rt, Bt] = (0, kt.useState)(tt.lastPlayerY());
        return (0, aD.e)(jS, Bt), (0, kt.useEffect)((() => {
          Bt(tt.lastPlayerY())
        }), [tt]), rt
      }(Bt);
      if (null === Nt) return null;
      const [gt, Lt] = rt, Yt = Nt > gt ? gt : null !== Lt && Nt < Lt ? Lt : null, Dt = {
        y: YN(Nt),
        target: null === Yt ? "" : YN(Yt)
      };
      return (0, xN.jsx)("span", {
        className: xS()("Baf2QuestDepth", {
          Reached: null === Yt
        }),
        children: St(`${TD}${null===Yt?"questDepthReached":"questDepth"}`, Dt)
      })
    }

    function KU(tt) {
      let {
        also: rt,
        view: Bt,
        t: kt
      } = tt;
      return (0, xN.jsxs)("li", {
        className: "Baf2QuestStep Baf2QuestAlso",
        children: [(0, xN.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "+"
        }), (0, xN.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, xN.jsx)("strong", {
            children: kt(`${TD}questAlsoDownHere`)
          }), (0, xN.jsx)("span", {
            className: "Baf2QuestChips",
            children: rt.map((tt => {
              let [rt, St, Nt, gt] = tt;
              return (0, xN.jsxs)("span", {
                className: "Baf2QuestChip",
                "aria-label": kt(`${TD}questAlsoItem`, {
                  item: JD(kt, Bt.itemNames[rt], rt),
                  have: String(St),
                  need: String(Nt)
                }),
                children: [(0, xN.jsx)(zD, {
                  item: rt
                }), (0, xN.jsx)("span", {
                  className: "Baf2QuestChipCount",
                  children: `${St}/${Nt}`
                }), null !== gt && (0, xN.jsx)("span", {
                  className: "Baf2QuestChipDepth",
                  children: kt(`${TD}questAlsoDepth`, {
                    y: YN(gt)
                  })
                })]
              }, rt)
            }))
          })]
        })]
      })
    }

    function ZU(tt) {
      const rt = tt.firstElementChild,
        Bt = rt ? rt.scrollHeight - rt.clientHeight : 0;
      return tt.getBoundingClientRect().height + Math.max(0, Bt)
    }

    function XU(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (rt.every((rt => rt.bottom <= tt))) return tt;
      let kt = 0;
      for (const {
          bottom: St
        }
        of rt) {
        if (St > tt + Bt || St <= kt) continue;
        rt.some((tt => tt.top < St - .5 && tt.bottom > St + .5)) || (kt = St)
      }
      return kt > 0 ? kt : tt
    }

    function QU(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt;
      const Bt = tt.getBoundingClientRect().top,
        kt = [],
        St = document.createTreeWalker(rt, NodeFilter.SHOW_TEXT),
        Nt = document.createRange(),
        gt = tt => {
          tt.height > 0 && kt.push({
            top: tt.top - Bt,
            bottom: tt.bottom - Bt
          })
        };
      for (let Dt = St.nextNode(); Dt; Dt = St.nextNode()) {
        var Lt, Yt;
        if (null !== (Lt = Dt.textContent) && void 0 !== Lt && Lt.trim() && (null === (Yt = Dt.parentElement) || void 0 === Yt || !Yt.closest(".Baf2QuestStepMark"))) {
          Nt.selectNodeContents(Dt);
          for (const tt of Nt.getClientRects()) gt(tt)
        }
      }
      for (const Dt of rt.querySelectorAll(".Baf2QuestChip, .Baf2QuestStepBar, .Baf2QuestToggle")) gt(Dt.getBoundingClientRect());
      return kt
    }
    var wU = Bt(6548),
      hU = Bt(7017);

    function OU(tt) {
      let {
        expanded: rt,
        inventoryOpen: Bt,
        children: St
      } = tt;
      const Nt = (0, kt.useRef)(null);
      return (0, kt.useEffect)((() => {
        const tt = Nt.current,
          kt = null === tt || void 0 === tt ? void 0 : tt.closest(".RightElements"),
          St = null === tt || void 0 === tt ? void 0 : tt.firstElementChild;
        if (!tt || !kt || !St) return;
        const gt = ".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner, .HudInfo.TopRight",
          Lt = `${gt}, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory`;
        return (0, WU.b)(Lt, [kt, St], (() => {
          const Nt = [...document.querySelectorAll(gt)];
          if (0 === Nt.length && !(0, hU.e)()) return;
          const Lt = kt.getBoundingClientRect(),
            Yt = 0 === Nt.length ? Lt.top : Math.max(...Nt.map((tt => tt.getBoundingClientRect().bottom))),
            Dt = Bt ? document.querySelector(".InventoryWrapper .Inventory") : null;
          if (Dt) {
            const rt = parseFloat(getComputedStyle(St).marginLeft) + parseFloat(getComputedStyle(St).marginRight),
              Bt = Lt.right - Dt.getBoundingClientRect().right - 8 - rt;
            tt.style.setProperty("--baf2-quest-room", `${Bt}px`), tt.classList.toggle("NoRoom", Bt < 150)
          } else tt.style.removeProperty("--baf2-quest-room"), tt.classList.remove("NoRoom");
          const dt = Yt - Lt.top + 8,
            xt = function(tt, rt, Bt) {
              const kt = rt.getBoundingClientRect(),
                St = tt.getBoundingClientRect(),
                Nt = (0, wU.m)(St.left, St.right, kt.top + Bt);
              if (null !== Nt && Nt < kt.bottom) return Nt - kt.top;
              return kt.height - (parseFloat(getComputedStyle(rt).paddingBottom) || 0)
            }(tt, kt, dt) - 8,
            nt = window.innerHeight / 2 - Lt.top;
          tt.classList.remove("Tight");
          const Ut = ZU(St),
            {
              top: Mt,
              maxHeight: it
            } = function(tt, rt, Bt, kt, St) {
              const Nt = Math.min(Bt, Math.max(0, rt - tt)),
                gt = St ? tt : Math.max(tt, Math.min(kt - Nt / 2, rt - Nt));
              return {
                top: gt,
                maxHeight: Math.max(0, rt - gt)
              }
            }(dt, xt, Ut, nt, (0, dN.b)());
          let Wt = it;
          if (!rt && Ut > it) {
            Wt = Ut <= it + 8 ? Ut : XU(it, QU(St), 8);
            const rt = St.querySelector(".Baf2QuestTrackerBody:not(.Baf2QuestSideCard) .Baf2QuestStep.Current");
            if (rt && QU(St, rt).some((tt => tt.bottom > Wt))) {
              tt.classList.add("Tight");
              const rt = ZU(St);
              Wt = rt <= it + 8 ? rt : XU(it, QU(St), 8)
            }
          }
          tt.style.top = `${Mt}px`, tt.style.maxHeight = `${Wt}px`
        }))
      }), [Bt, rt]), (0, xN.jsx)("div", {
        ref: Nt,
        className: xS()("Baf2QuestHud", {
          Expanded: rt
        }),
        children: St
      })
    }

    function jU(tt) {
      let {
        amount: rt,
        t: Bt
      } = tt;
      return (0, xN.jsxs)("li", {
        className: "Baf2QuestStep Done Folded",
        children: [(0, xN.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "\u2713"
        }), (0, xN.jsx)("span", {
          className: "Baf2QuestStepBody",
          children: Bt(`${TD}questStepsDone`, {
            amount: String(rt)
          })
        })]
      })
    }

    function PU(tt) {
      let {
        pulse: rt
      } = tt;
      return 0 === rt ? null : (0, xN.jsx)("span", {
        className: "Baf2QuestTrackerPulse",
        "aria-hidden": "true"
      }, rt)
    }

    function cU(tt) {
      var rt;
      let {
        store: Bt
      } = tt;
      const St = (0, aD.g)(OS, Bt.get()),
        [Nt, gt] = (0, kt.useState)(!1),
        {
          t: Lt
        } = (0, iS.B)(),
        Yt = (0, dN.c)(),
        Dt = (0, YS.m)(),
        dt = "inventory" === (0, DS.A)(Dt),
        xt = Dt.length > 0 && !dt;
      if (! function(tt) {
          return null !== tt.name || null !== tt.side
        }(St) || xt || "off" === St.tutorial) return null;
      const nt = FS(St.rows),
        Ut = nt.filter((tt => tt.done)).length,
        Mt = function(tt, rt) {
          const Bt = sS(tt);
          let kt = 0;
          return tt.filter(((tt, St) => !!tt.justFinished || !(tt.done || St < Bt || kt > rt) && (kt++, !0)))
        }(St.rows, Yt ? 0 : 2),
        it = Yt ? Mt : function(tt, rt) {
          const Bt = rt.filter((tt => !tt.justFinished));
          if (Bt.length < 2) return [...rt];
          const kt = tt.indexOf(Bt[0]),
            St = tt.indexOf(Bt[Bt.length - 1]),
            Nt = new Set(FS(tt));
          return tt.filter(((tt, Bt) => rt.includes(tt) || tt.done && Nt.has(tt) && Bt > kt && Bt < St))
        }(St.rows, Mt),
        Wt = Nt ? St.rows : it,
        ft = Nt || Yt ? [] : function(tt, rt) {
          const Bt = new Array(rt.length + 1).fill(0),
            kt = new Set(FS(tt));
          let St = 0;
          for (const Nt of tt) St < rt.length && Nt === rt[St] ? St++ : Nt.done && kt.has(Nt) && Bt[St]++;
          return Bt
        }(St.rows, it),
        Kt = Nt || it.length < St.rows.length || null !== St.reward,
        Zt = yS(St),
        Xt = Zt ? Lt(`${TD}questLineComplete`) : St.tier ? eD(Lt, St.tier) : Lt(`${TD}currentQuest`),
        Qt = function(tt) {
          var rt, Bt;
          if (yS(tt)) return null;
          const kt = null === (rt = tt.chapters) || void 0 === rt ? void 0 : rt.find((rt => {
            let [Bt] = rt;
            return Bt === tt.tier
          }));
          if (!kt) return null;
          const St = kt[1].filter((tt => !tt[4]));
          if (0 === St.length) return null;
          const Nt = null === (Bt = tt.name) || void 0 === Bt ? void 0 : Bt[0],
            gt = tt => St.findIndex((rt => rt[0] === Nt && (!tt || !rt[3]))),
            Lt = gt(!0),
            Yt = Lt >= 0 ? Lt : gt(!1);
          if (Yt >= 0) return [Yt + 1, St.length];
          const Dt = St.filter((tt => tt[3])).length;
          return [Math.min(Dt + 1, St.length), St.length]
        }(St);
      return (0, xN.jsx)(iU.i, {
        placement: "topRight",
        children: (0, xN.jsx)(OU, {
          expanded: Nt,
          inventoryOpen: dt,
          children: (0, xN.jsxs)("div", {
            className: "Baf2QuestTracker",
            style: uD,
            children: [null !== St.name && (0, xN.jsxs)("div", {
              className: "Baf2QuestTrackerBody",
              children: [(0, xN.jsx)(PU, {
                pulse: St.pulse
              }), (0, xN.jsx)("div", {
                className: "Baf2QuestTrackerHead",
                children: (0, xN.jsxs)("span", {
                  className: "Baf2QuestEyebrow",
                  children: [Xt, Qt && (0, xN.jsx)("span", {
                    className: "Baf2QuestPlace",
                    role: "img",
                    "aria-label": Lt(`${TD}questPlaceLabel`, {
                      n: String(Qt[0]),
                      total: String(Qt[1])
                    }),
                    children: Lt(`${TD}questPlace`, {
                      n: String(Qt[0]),
                      total: String(Qt[1])
                    })
                  }), St.tier && St.core && !Zt && (0, xN.jsx)(HD, {
                    core: St.core,
                    t: Lt
                  })]
                })
              }), (0, xN.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: Lt(`${TD}${St.name[0]}`, AD(St.name[1]))
              }), (nt.length > 1 || Kt) && (0, xN.jsxs)("div", {
                className: "Baf2QuestStepsLine",
                children: [nt.length > 1 && (0, xN.jsx)(vD, {
                  rows: nt,
                  t: Lt
                }), Kt && (0, xN.jsxs)("button", {
                  type: "button",
                  className: "Baf2QuestToggle",
                  "aria-expanded": Nt,
                  onClick: () => {
                    gt(!Nt)
                  },
                  children: [(0, xN.jsx)("span", {
                    className: "Baf2QuestToggleCount",
                    children: Lt(`${TD}questStepsToggle`, {
                      done: String(Ut),
                      total: String(nt.length)
                    })
                  }), (0, xN.jsx)("span", {
                    className: "Baf2QuestToggleChevron",
                    "aria-hidden": "true",
                    children: Nt ? "\u25b4" : "\u25be"
                  })]
                })]
              }), (0, xN.jsxs)("ul", {
                className: "Baf2QuestChecklist",
                children: [Wt.map(((tt, rt) => {
                  var Nt;
                  const gt = tt.current && St.depth;
                  return (0, xN.jsxs)(kt.Fragment, {
                    children: [(null !== (Nt = ft[rt]) && void 0 !== Nt ? Nt : 0) > 0 && (0, xN.jsx)(jU, {
                      amount: ft[rt],
                      t: Lt
                    }), (0, xN.jsx)(ID, {
                      row: tt,
                      view: St,
                      t: Lt,
                      extra: gt && (0, xN.jsx)(fU, {
                        depth: gt,
                        store: Bt,
                        t: Lt
                      })
                    })]
                  }, tt.id)
                })), (null !== (rt = ft[Wt.length]) && void 0 !== rt ? rt : 0) > 0 && (0, xN.jsx)(jU, {
                  amount: ft[Wt.length],
                  t: Lt
                }), St.also.length > 0 && (0, xN.jsx)(KU, {
                  also: St.also,
                  view: St,
                  t: Lt
                })]
              }), Nt && St.reward && (0, xN.jsxs)("span", {
                className: "Baf2QuestReward",
                children: [Lt(`${TD}questReward`), (0, xN.jsx)(zD, {
                  item: St.reward
                }), JD(Lt, St.itemNames[St.reward], St.reward)]
              })]
            }), St.side && (0, xN.jsxs)("div", {
              className: "Baf2QuestTrackerBody Baf2QuestSideCard",
              children: [bS(St, Date.now()) && (0, xN.jsx)(PU, {
                pulse: St.sideCameUpAt
              }), (0, xN.jsx)("span", {
                className: "Baf2QuestEyebrow",
                children: Lt(`${TD}questSide`)
              }), (0, xN.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: Lt(`${TD}${St.side.name[0]}`, AD(St.side.name[1]))
              }), (0, xN.jsx)("ul", {
                className: "Baf2QuestChecklist",
                children: (0, xN.jsx)(ID, {
                  row: St.side.row,
                  view: St,
                  t: Lt
                })
              })]
            })]
          })
        })
      })
    }
    const bU = "baf2ToastView";
    class mU {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
        this.covered = tt, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
      }
      get() {
        return this.view
      }
      show(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.covered()) return this.covering = {
          message: tt,
          holdMs: rt
        }, void(this.coveredTimer ??= setInterval((() => {
          if (this.covered()) return;
          const tt = this.dropCovered();
          tt && this.show(tt.message, tt.holdMs)
        }), 250));
        const Bt = this.dropCovered();
        null !== Bt && (Bt.holdMs > 0 || "baf2ToastCelebrate" === Bt.message.baf2ToastStyle) && "baf2ToastCelebrate" !== tt.baf2ToastStyle && this.show(Bt.message, Bt.holdMs);
        const kt = this.holdUntil - Date.now();
        if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== tt.baf2ToastStyle && kt > 0) return this.pending = {
          message: tt,
          holdMs: rt
        }, void(this.pendingTimer ??= setTimeout((() => {
          this.pendingTimer = null;
          const tt = this.pending;
          this.pending = null, tt && this.present(tt.message, tt.holdMs)
        }), kt));
        this.present(tt, rt)
      }
      dispose() {
        this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
      }
      present(tt, rt) {
        this.clearTimers(), this.pending = null;
        const Bt = null !== this.view && !this.view.leaving;
        this.view = {
          id: this.nextId++,
          text: tt.baf2ToastText,
          style: tt.baf2ToastStyle,
          swapped: Bt,
          leaving: !1
        }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === tt.baf2ToastStyle ? 1500 : rt), this.Fx();
        const kt = Math.min(8e3, Math.max(1e3, tt.baf2ToastMs));
        this.timer = setTimeout((() => {
          this.leave()
        }), kt)
      }
      leave() {
        this.view && (this.view = {
          ...this.view,
          leaving: !0
        }, this.Fx(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.Fx()
        }), 200))
      }
      clearTimers() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      dropCovered() {
        null !== this.coveredTimer && (clearInterval(this.coveredTimer), this.coveredTimer = null);
        const tt = this.covering;
        return this.covering = null, tt
      }
      Fx() {
        QS.g.Fx(bU, this.view, !0)
      }
    }
    var yU = Bt(91);
    const FU = {
      baf2ToastInfo: "Info",
      baf2ToastWarn: "Warn",
      baf2ToastGold: "Gold",
      baf2ToastCelebrate: "Celebrate"
    };

    function pU(tt) {
      let {
        store: rt
      } = tt;
      const Bt = (0, aD.g)(bU, rt.get()),
        kt = null !== (0, YS.r)(),
        St = Bt && (0, xN.jsxs)("div", {
          className: xS()("Baf2Toast", FU[Bt.style], {
            Swapped: Bt.swapped,
            Leaving: Bt.leaving
          }),
          role: "status",
          "data-passing-over-row": "",
          children: ["baf2ToastCelebrate" === Bt.style && (0, xN.jsx)("span", {
            className: "Baf2ToastStar",
            "aria-hidden": "true",
            children: "\u2605"
          }), (0, xN.jsx)("span", {
            className: "Baf2ToastText SmallTextBold",
            children: (0, xN.jsx)(KS.c, {
              text: Bt.text
            })
          })]
        }, Bt.id);
      return kt ? (0, yU.createPortal)((0, xN.jsx)("div", {
        className: "Baf2ToastAboveMenu",
        children: St
      }), document.body) : (0, xN.jsx)(iU.i, {
        children: St
      })
    }
    const aU = "baf2AreaView";
    class sU {
      constructor() {
        this.view = null, this.nextId = 1, this.timer = null, this.held = null
      }
      get() {
        return this.view
      }
      dropHeld() {
        this.held = null
      }
      arrive(tt, rt) {
        rt && function(tt) {
          return "home" === tt.baf2AreaPlace && void 0 !== tt.baf2AreaNameText
        }(tt) ? this.held = tt : this.show(tt)
      }
      release() {
        const tt = this.held;
        null !== tt && this.show(tt)
      }
      show(tt) {
        this.clearTimer(), this.held = null;
        const rt = void 0 === tt.baf2AreaResetMinutes ? 3800 : 5e3;
        this.view = {
          id: this.nextId++,
          area: tt,
          ms: rt
        }, this.Fx(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.Fx()
        }), rt)
      }
      dispose() {
        this.clearTimer(), this.held = null, this.view = null
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      Fx() {
        QS.g.Fx(aU, this.view, !0)
      }
    }

    function CU(tt) {
      var rt;
      let {
        store: Bt
      } = tt;
      const {
        t: kt
      } = (0, iS.B)(), St = (0, aD.g)(aU, Bt.get());
      if (!St) return null;
      const {
        area: Nt
      } = St, gt = Nt.baf2AreaResetMinutes;
      return (0, xN.jsxs)("div", {
        className: "Baf2AreaBanner",
        "data-baf2-place": Nt.baf2AreaPlace,
        style: {
          "--baf2-area-ms": `${St.ms}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, xN.jsx)("div", {
          className: "Baf2AreaBannerBand",
          "aria-hidden": "true"
        }), Nt.baf2AreaHeading && (0, xN.jsx)("span", {
          className: "Baf2AreaBannerHeading",
          children: kt(Nt.baf2AreaHeading)
        }), (0, xN.jsx)("strong", {
          className: "Baf2AreaBannerName",
          children: null !== (rt = Nt.baf2AreaNameText) && void 0 !== rt ? rt : kt(Nt.baf2AreaName)
        }), Nt.baf2AreaNote && (0, xN.jsx)("span", {
          className: "Baf2AreaBannerNote",
          children: kt(Nt.baf2AreaNote)
        }), void 0 !== gt && (0, xN.jsx)("span", {
          className: "Baf2AreaBannerReset",
          children: kt("buildAFactory2Game:areaWildsReset", {
            time: DN(kt, 60 * gt)
          })
        })]
      }, St.id)
    }
    const VU = "baf2GearGauge";
    class TU {
      constructor() {
        this.view = null, this.lingerTimer = null
      }
      get() {
        return this.view
      }
      Wn(tt) {
        var rt;
        if (this.clearLinger(), null === tt.gearPowerKind) return void this.set(null);
        const Bt = "jetpack" === tt.gearPowerKind && (kt = tt.gearChargeState, St = tt.gearCharge, "flying" === kt || "charging" === kt || "outOfCharge" === kt || "ceiling" === kt || "offPlot" === kt || "noPower" === kt && St <= 0);
        var kt, St;
        const Nt = !0 === (null === (rt = this.view) || void 0 === rt ? void 0 : rt.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
          gt = Bt || "jetpack" === tt.gearPowerKind && Nt;
        this.set({
          gauge: tt,
          jetShown: gt
        }), gt && !Bt && (this.lingerTimer = setTimeout((() => {
          this.lingerTimer = null, this.view && this.set({
            ...this.view,
            jetShown: !1
          })
        }), 1500))
      }
      dispose() {
        this.clearLinger(), this.view = null
      }
      set(tt) {
        this.view = tt, QS.g.Fx(VU, tt, !0)
      }
      clearLinger() {
        null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
      }
    }
    const uU = {
      charging: "buildAFactory2Game:gearJetCharging",
      noPower: "buildAFactory2Game:gearJetNoPower",
      offPlot: "buildAFactory2Game:gearJetOffPlotLine",
      ceiling: "buildAFactory2Game:gearJetCeilingLine"
    };

    function JU(tt) {
      let {
        store: rt
      } = tt;
      const Bt = (0, aD.g)(VU, rt.get());
      return Bt ? "jetpack" === Bt.gauge.gearPowerKind ? (0, xN.jsx)(AU, {
        view: Bt
      }) : (0, xN.jsx)(qU, {
        gauge: Bt.gauge
      }) : null
    }

    function AU(tt) {
      let {
        view: rt
      } = tt;
      const {
        t: Bt
      } = (0, iS.B)(), {
        gauge: kt
      } = rt, St = kt.gearChargeMax > 0 ? Math.max(0, Math.min(1, kt.gearCharge / kt.gearChargeMax)) : 0, Nt = uU[kt.gearChargeState], gt = Nt ? Bt(Nt) : null;
      return (0, xN.jsxs)("div", {
        className: xS()("Baf2JetArc", {
          Shown: rt.jetShown,
          Low: St < .2,
          Warm: St >= .2 && St < .5
        }),
        style: {
          "--baf2-jet-fill": "" + 100 * (1 - St)
        },
        "aria-hidden": !rt.jetShown,
        children: [(0, xN.jsxs)("svg", {
          viewBox: "-50 -50 100 100",
          children: [(0, xN.jsx)("path", {
            className: "Baf2JetArcTrack",
            d: zU,
            pathLength: 100
          }), (0, xN.jsx)("path", {
            className: "Baf2JetArcFill",
            d: zU,
            pathLength: 100
          })]
        }), (0, xN.jsxs)("span", {
          className: "Baf2JetArcPct",
          children: [Math.round(100 * St), "%"]
        }), gt && (0, xN.jsx)("span", {
          className: "Baf2JetArcLine SmallTextBold",
          children: gt
        })]
      })
    }

    function qU(tt) {
      let {
        gauge: rt
      } = tt;
      const {
        t: Bt
      } = (0, iS.B)(), kt = function(tt, rt) {
        switch (rt.gearPowerKind) {
          case "skyPack":
            return tt("buildAFactory2Game:gearSkyPack", {
              charge: rt.gearCharge,
              max: rt.gearChargeMax
            });
          case "arcCaster":
          case "novaBlade":
            return tt("buildAFactory2Game:gearIslandDraw", {
              power: Nr(rt.gearIslandPower),
              cost: Nr(rt.gearCostPerUse)
            });
          case "barrier":
            return tt("buildAFactory2Game:gearBarrier", {
              shield: Math.round(rt.gearCharge),
              max: rt.gearChargeMax,
              power: Nr(rt.gearIslandPower)
            });
          default:
            return null
        }
      }(Bt, rt);
      return null === kt ? null : (0, xN.jsx)(iU.i, {
        children: (0, xN.jsx)("div", {
          className: xS()("Baf2GearPill SmallTextBold", {
            NoPower: "noPower" === rt.gearChargeState || "outOfCharge" === rt.gearChargeState
          }),
          role: "status",
          children: kt
        })
      })
    }
    const zU = (() => {
      const tt = tt => {
        const rt = tt * Math.PI / 180;
        return `${(40*Math.cos(rt)).toFixed(2)} ${(40*Math.sin(rt)).toFixed(2)}`
      };
      return `M ${tt(160)} A 40 40 0 1 1 ${tt(380)}`
    })();
    class lU {
      constructor(tt) {
        this.onElement = tt, this.island = null, this.labels = new Map, this.snapshot = [], this.changes = 0, this.elements = new Map, this.refs = new Map, this.countElements = new Map, this.countRefs = new Map, this.countWords = String, this.listeners = new Set
      }
      Wn(tt) {
        let rt = tt.baf2LabelsReset || tt.baf2LabelsIsland !== this.island;
        rt && (this.labels.clear(), this.island = tt.baf2LabelsIsland);
        for (const [Bt, kt, St, Nt, gt] of tt.baf2LabelsList) {
          const tt = `${Bt},${kt},${St}`,
            Lt = this.labels.get(tt);
          null === Nt ? rt = this.labels.delete(tt) || rt : Lt && Lt.item === Nt && (Lt.count === gt || Lt.count >= 0 && gt >= 0) ? Lt.count !== gt && (Lt.count = gt, this.writeCount(tt, gt)) : (this.labels.set(tt, {
            key: tt,
            pos: [Bt, kt, St],
            item: Nt,
            count: gt
          }), this.writeCount(tt, gt), rt = !0)
        }
        if (this.changes++, rt) {
          this.snapshot = [...this.labels.values()];
          for (const tt of this.listeners) tt()
        }
      }
      bindCount(tt) {
        const rt = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${tt}`;
        let Bt = this.countRefs.get(rt);
        return Bt || (Bt = Bt => {
          var kt, St;
          Bt ? (this.countElements.set(rt, Bt), this.writeCount(tt, null !== (kt = null === (St = this.labels.get(tt)) || void 0 === St ? void 0 : St.count) && void 0 !== kt ? kt : -1)) : (this.countElements.delete(rt), this.countRefs.delete(rt))
        }, this.countRefs.set(rt, Bt)), Bt
      }
      setCountWords(tt) {
        this.countWords = tt;
        for (const [rt, Bt] of this.labels) this.writePart(`words|${rt}`, tt(Bt.count), Bt.count)
      }
      writeCount(tt, rt) {
        this.writePart(`bare|${tt}`, LN(rt), rt), this.countElements.has(`words|${tt}`) && this.writePart(`words|${tt}`, this.countWords(rt), rt)
      }
      writePart(tt, rt, Bt) {
        const kt = this.countElements.get(tt);
        if (!kt || Bt < 0) return;
        const St = kt.firstChild;
        St && 3 === St.nodeType && !St.nextSibling ? St.nodeValue !== rt && (St.nodeValue = rt) : kt.textContent !== rt && (kt.textContent = rt)
      }
      list() {
        return this.snapshot
      }
      at(tt) {
        return this.labels.get(`${tt[0]},${tt[1]},${tt[2]}`)
      }
      version() {
        return this.changes
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
      bind(tt) {
        let rt = this.refs.get(tt);
        return rt || (rt = rt => {
          const Bt = this.elements.get(tt);
          var kt, St;
          Bt && (null === (kt = this.onElement) || void 0 === kt || kt.call(this, Bt, !1));
          rt ? (this.elements.set(tt, rt), null === (St = this.onElement) || void 0 === St || St.call(this, rt, !0)) : (this.elements.delete(tt), this.refs.delete(tt))
        }, this.refs.set(tt, rt)), rt
      }
      onAfterRender(tt, rt, Bt, kt) {
        for (const St of this.snapshot) {
          const Nt = this.elements.get(St.key);
          if (!Nt) continue;
          if (kt(St.key)) {
            (0, un.e)(Nt, !0);
            continue
          }
          const gt = (0, Hn.b)(Nt, tt, rt, St.pos, 1.1, 24);
          gt && Bt.add(gt, Nt, 0, !1)
        }
      }
    }
    const oU = (0, kt.memo)((function(tt) {
        let {
          item: rt
        } = tt;
        return (0, xN.jsx)("div", {
          className: "Baf2IslandLabelIcon",
          children: (0, xN.jsx)(fS.e, {
            itemName: rt,
            amount: 0
          })
        })
      })),
      eU = (0, kt.memo)((function(tt) {
        let {
          label: rt,
          bindRef: Bt,
          countRef: kt,
          wordsRef: St
        } = tt;
        return (0, xN.jsxs)("div", {
          className: "Baf2IslandLabel",
          ref: Bt,
          hidden: !0,
          children: [(0, xN.jsx)(oU, {
            item: rt.item
          }), rt.count >= 0 && (0, xN.jsxs)("span", {
            className: "Baf2IslandLabelCount SmallTextBold",
            children: [(0, xN.jsx)("span", {
              className: "Baf2IslandLabelWords",
              ref: St
            }), (0, xN.jsx)("span", {
              className: "Baf2IslandLabelBare",
              ref: kt
            })]
          })]
        })
      })),
      HU = (0, kt.memo)((function(tt) {
        let {
          store: rt
        } = tt;
        const {
          t: Bt
        } = (0, iS.B)(), [St, Nt] = (0, kt.useState)((() => rt.list()));
        return (0, kt.useEffect)((() => (Nt(rt.list()), rt.subscribe((() => {
          Nt(rt.list())
        })))), [rt]), (0, kt.useEffect)((() => {
          rt.setCountWords((tt => Bt("buildAFactory2Game:labelSiloCount", {
            count: LN(tt)
          })))
        }), [rt, Bt]), (0, xN.jsx)("div", {
          className: "Baf2IslandLabels",
          children: St.map((tt => -2 === tt.count ? null : (0, xN.jsx)(eU, {
            label: tt,
            bindRef: rt.bind(tt.key),
            countRef: rt.bindCount(tt.key),
            wordsRef: rt.bindCount(tt.key, "words")
          }, tt.key)))
        })
      })),
      vU = {
        read: () => !0,
        write: () => {}
      };

    function IU(tt) {
      return `${tt[0]},${tt[1]},${tt[2]}`
    }

    function GU(tt) {
      let [rt, Bt, kt, St, Nt, gt, Lt, Yt, Dt, dt, xt, nt] = tt;
      const Ut = void 0 === xt || void 0 === nt ? function(tt) {
        return [Math.floor((tt - 1) / 2), 0]
      }(Nt) : [xt, nt];
      return {
        kind: 0 === Yt ? "reactor" : "battery",
        box: pB([rt, Bt, kt], St, Nt, gt, Lt, Ut),
        formed: 1 === Dt,
        level: dt
      }
    }
    class RU {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vU;
        this.guideSetting = tt, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = tt.read()
      }
      Wn(tt) {
        var rt;
        const Bt = new Map;
        for (const kt of tt.baf2RxPlanList) {
          const tt = GU(kt);
          Bt.set(IU(tt.box.ctrl), tt)
        }
        this.plans = Bt, this.layouts = new Map((null !== (rt = tt.baf2RxLayouts) && void 0 !== rt ? rt : []).map((tt => {
          let [rt, Bt, kt, St] = tt;
          return [IU([rt, Bt, kt]), St]
        }))), this.predicted.clear(), tt.baf2RxFormedAt && (this.formed = {
          ctrl: tt.baf2RxFormedAt,
          receivedAt: performance.now()
        });
        for (const kt of [...this.startersOff]) {
          const tt = Bt.get(kt);
          tt && !tt.formed || this.startersOff.delete(kt)
        }
        this.changed()
      }
      all() {
        return [...this.plans.keys()].map((tt => this.planByKey(tt)))
      }
      planAt(tt) {
        return this.planByKey(IU(tt))
      }
      predictSize(tt, rt) {
        this.predicted.set(IU(tt), rt), this.changed()
      }
      unpredict(tt) {
        this.predicted.delete(IU(tt)) && this.changed()
      }
      lastFormed() {
        return this.formed
      }
      layoutOf(tt) {
        var rt;
        const Bt = IU(tt);
        return this.predicted.has(Bt) ? null : null !== (rt = this.layouts.get(Bt)) && void 0 !== rt ? rt : null
      }
      showsStarter(tt) {
        return !this.startersOff.has(IU(tt))
      }
      setStarter(tt, rt) {
        const Bt = IU(tt);
        rt ? this.startersOff.delete(Bt) : this.startersOff.add(Bt), this.changed()
      }
      guideOn() {
        return this.guide
      }
      setGuide(tt) {
        this.guide = tt, this.guideSetting.write(tt), this.changed()
      }
      getVersion() {
        return this.version
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
      dispose() {
        this.plans.clear(), this.predicted.clear(), this.startersOff.clear(), this.layouts.clear(), this.listeners.clear(), this.formed = null
      }
      planByKey(tt) {
        const rt = this.plans.get(tt);
        if (!rt) return null;
        const Bt = this.predicted.get(tt);
        return Bt ? {
          ...rt,
          box: sB(rt.box, rt.kind, Bt[0], Bt[1], Bt[2])
        } : rt
      }
      changed() {
        this.version++;
        for (const tt of this.listeners) tt()
      }
    }
    var EU = Bt(931),
      tM = Bt(65157);

    function rM(tt, rt) {
      const Bt = tt.w - 2,
        kt = tt.d - 2;
      return 1 === function(tt, rt, Bt, kt) {
        const [St, Nt, gt] = tt;
        if (Number(St <= 2) + Number(Nt <= 2) + Number(gt <= 2) >= 2) return function(tt, rt, Bt) {
          return (tt + rt + Bt) % 2 === 0 ? 1 : 3
        }(rt, Bt, kt);
        const [Lt, Yt] = St >= Nt && St >= gt ? [Bt, kt] : Nt >= gt ? [rt, kt] : [rt, Bt];
        return Lt % 2 === 0 && Yt % 2 === 0 ? 1 : 3
      }([Bt, tt.h - 2, kt], rt % Bt, Math.floor(rt / (Bt * kt)), Math.floor(rt / Bt) % kt) ? "rod" : "channel"
    }

    function BM(tt, rt, Bt) {
      if ("reactor" !== tt.kind || tt.formed || !rt) return !1;
      const kt = TB(tt.box);
      for (let St = 0; St < kt; St++) {
        const tt = Bt(St);
        if (null !== tt && XB(tt)) return !1
      }
      return !0
    }

    function kM(tt, rt, Bt, kt, St) {
      var Nt;
      let gt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const Lt = lB(tt.box, rt),
        Yt = vB(tt.kind, Lt, Bt);
      if ("wrong" === Yt || "blocked" === Yt) return "wrong";
      if (!St) return null;
      if ("inside" === Lt && "reactor" === tt.kind && "Air" === QB(Bt)) {
        if (null !== gt) {
          var Dt;
          const Bt = ax[sx(gt, oB(tt.box, rt))];
          return Bt && null !== (Dt = gY(Bt)) && void 0 !== Dt ? Dt : null
        }
        if (kt) return rM(tt.box, oB(tt.box, rt))
      }
      if ("missing" !== Yt) return null;
      const dt = IB(tt.kind, Lt);
      return null === dt ? null : null !== (Nt = gY(dt)) && void 0 !== Nt ? Nt : null
    }
    const SM = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function NM(tt, rt, Bt) {
      const kt = Bt => {
        const kt = rt(qB(tt.box, Bt));
        return null !== kt && function(tt, rt) {
          return "reactor" !== tt.kind || rt !== JB(tt.box) && "inside" !== lB(tt.box, rt)
        }(tt, Bt) && "ok" !== vB(tt.kind, lB(tt.box, Bt), kt)
      };
      if (Bt) {
        const Nt = zB(tt.box, [Math.floor(Bt[0]), Math.floor(Bt[1]), Math.floor(Bt[2])]);
        if (Nt >= 0 && (kt(Nt) || (St = Nt, "reactor" === tt.kind && "inside" === lB(tt.box, St) && "Air" === rt(qB(tt.box, St))))) return Nt
      }
      var St;
      const Nt = TB(tt.box);
      for (let gt = 0; gt < Nt; gt++)
        if (kt(gt)) return gt;
      return -1
    }

    function gM(tt, rt) {
      return Math.floor(rt / (tt.w * tt.d))
    }

    function LM(tt, rt, Bt) {
      return Bt >= 0 && gM(tt, rt) > gM(tt, Bt)
    }

    function YM(tt, rt) {
      return rt >= 0 && tt.h >= 3 && gM(tt, rt) === tt.h - 1
    }

    function DM(tt) {
      const rt = QB(tt);
      return rt === DB || "Collider" === rt || "Laser" === rt || rt.startsWith("_Collider ")
    }

    function dM(tt, rt, Bt, kt) {
      if (kt(tt)) return null;
      if (!SM.every((rt => {
          let [kt, St, Nt] = rt;
          const gt = Bt([tt[0] + kt, tt[1] + St, tt[2] + Nt]);
          return null !== gt && !bB("reactor", gt) && "reactor" !== wB(gt)
        }))) return null;
      const St = mB("reactor").min,
        Nt = pB([tt[0], tt[1], tt[2]], function(tt, rt) {
          const Bt = rt[0] - (tt[0] + .5),
            kt = rt[2] - (tt[2] + .5);
          return Math.abs(Bt) >= Math.abs(kt) ? Bt >= 0 ? 2 : 4 : kt >= 0 ? 1 : 3
        }(tt, rt), St, St, St, aB("reactor", St)),
        gt = JB(Nt);
      let Lt = !0;
      for (let Yt = 0; Yt < TB(Nt) && Lt; Yt++) {
        if (Yt === gt) continue;
        const tt = qB(Nt, Yt),
          rt = Bt(tt);
        Lt = !kt(tt) && (null === rt || !DM(rt))
      }
      return {
        box: Nt,
        fits: Lt
      }
    }
    const xM = NY,
      nM = "baf2Goal",
      UM = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 0],
        [1, 1, 0],
        [0, 1, 1],
        [1, 1, 1]
      ],
      MM = {
        rgb: [1, .93, .45],
        alpha: 1
      },
      iM = .4;

    function WM(tt, rt) {
      let [Bt, kt, St] = tt;
      const Nt = (0, tM.r)([Bt - .02, kt - .02, St - .02], [Bt + 1.02, kt + 1.02, St + 1.02], .07);
      return rt && (Nt.push([
        [Bt + .5, kt + 1 + .7, St + .5],
        [.08, 1.4, .08]
      ]), Nt.push([
        [Bt + .5, kt + 1 + 1.4 + .2, St + .5],
        [iM, iM, iM]
      ])), Nt
    }

    function fM(tt, rt) {
      let [Bt, kt, St] = rt;
      return tt.isBlockInLoadedChunk(Bt, kt, St) ? tt.blockIdToBlockName(tt.getBlockId(Bt, kt, St)) : null
    }
    let KM = null;
    const ZM = new Set;
    let XM = null;

    function QM(tt) {
      KM = tt;
      for (const rt of ZM) rt(tt)
    }
    class wM {
      constructor(tt) {
        var rt;
        this.plans = tt, this.lastCheckMs = -1 / 0, this.lastRescanMs = -1 / 0, this.storeVersion = -1, this.chunkVersions = new Map, this.shownKey = "", this.meshes = [], this.cues = [], this.goal = null, this.startsBattery = !1, this.unwatch = void 0, this.unwatch = (rt = tt => {
          var rt, Bt;
          this.setGoal(null !== (rt = null === tt || void 0 === tt ? void 0 : tt.goal) && void 0 !== rt ? rt : null, null !== (Bt = null === tt || void 0 === tt ? void 0 : tt.startsBattery) && void 0 !== Bt && Bt)
        }, XM ??= [QS.g.subscribe("setDirectionArrow", (tt => {
          let {
            id: rt,
            position: Bt,
            text: kt
          } = tt;
          rt === nM && QM({
            goal: [Math.floor(Bt[0]), Math.floor(Bt[1]), Math.floor(Bt[2])],
            startsBattery: JSON.stringify(null !== kt && void 0 !== kt ? kt : null).includes("arrowStartBattery")
          })
        })), QS.g.subscribe("clearDirectionArrow", (tt => {
          let {
            id: rt
          } = tt;
          null !== rt && rt !== nM || QM(null)
        }))], ZM.add(rt), rt(KM), () => {
          ZM.delete(rt)
        })
      }
      onAfterRender(tt, rt) {
        const Bt = performance.now();
        if (this.cues.length > 0) {
          const rt = .55 + .45 * Math.sin(Bt / 1100 * Math.PI * 2);
          for (const Bt of this.cues) tt.setGameMesh(Bt, {
            visibility: rt
          })
        }
        if (Bt - this.lastCheckMs < 150) return;
        this.lastCheckMs = Bt;
        const kt = this.plans.all().filter((tt => {
            const [Bt, kt, St] = tt.box.ctrl;
            return (!tt.formed || null !== this.plans.layoutOf(tt.box.ctrl)) && (Bt - rt[0]) ** 2 + (kt - rt[1]) ** 2 + (St - rt[2]) ** 2 <= 2304
          })),
          St = function(tt, rt) {
            const Bt = EU.h.vx,
              kt = new Map;
            for (const Nt of rt) {
              const rt = qB(Nt.box, 0),
                gt = qB(Nt.box, TB(Nt.box) - 1),
                Lt = [Math.min(rt[0], gt[0]), Math.min(rt[1], gt[1]), Math.min(rt[2], gt[2])].map((tt => Math.floor(tt / Bt))),
                Yt = [Math.max(rt[0], gt[0]), Math.max(rt[1], gt[1]), Math.max(rt[2], gt[2])].map((tt => Math.floor(tt / Bt)));
              for (let Bt = Lt[0]; Bt <= Yt[0]; Bt++)
                for (let rt = Lt[1]; rt <= Yt[1]; rt++)
                  for (let Nt = Lt[2]; Nt <= Yt[2]; Nt++) {
                    var St;
                    kt.set(`${Bt},${rt},${Nt}`, null !== (St = tt.getChunkVersion(Bt, rt, Nt)) && void 0 !== St ? St : -1)
                  }
            }
            return kt
          }(tt, kt);
        this.plans.getVersion() === this.storeVersion && (function(tt, rt) {
          if (tt.size !== rt.size) return !1;
          for (const [Bt, kt] of tt)
            if (rt.get(Bt) !== kt) return !1;
          return !0
        }(St, this.chunkVersions) || Bt - this.lastRescanMs < 600) || (this.lastRescanMs = Bt, this.storeVersion = this.plans.getVersion(), this.chunkVersions = St, this.redraw(tt, kt))
      }
      dispose(tt) {
        this.unwatch(), KM = null, this.clearMeshes(tt), this.chunkVersions.clear(), this.shownKey = ""
      }
      setGoal(tt, rt) {
        var Bt;
        (null === tt || void 0 === tt ? void 0 : tt.join()) === (null === (Bt = this.goal) || void 0 === Bt ? void 0 : Bt.join()) && rt === this.startsBattery || (this.goal = tt, this.startsBattery = rt, this.storeVersion = -1)
      }
      redraw(tt, rt) {
        const Bt = rt => fM(tt, rt),
          kt = new Map,
          St = [],
          Nt = this.plans.guideOn();
        for (const Dt of rt) {
          const tt = Nt && BM(Dt, this.plans.showsStarter(Dt.box.ctrl), (tt => Bt(qB(Dt.box, tt)))),
            rt = "reactor" === Dt.kind ? this.plans.layoutOf(Dt.box.ctrl) : null,
            gt = Nt && !Dt.formed ? NM(Dt, Bt, this.goal) : -1;
          gt >= 0 && St.push([qB(Dt.box, gt), YM(Dt.box, gt)]);
          const Lt = TB(Dt.box);
          for (let St = 0; St < Lt; St++) {
            const Lt = qB(Dt.box, St),
              Yt = Bt(Lt),
              dt = null === Yt ? null : kM(Dt, St, Yt, tt, Nt, rt);
            if (null !== dt) {
              const tt = "wrong" !== dt && LM(Dt.box, St, gt),
                rt = tt ? `${dt}Dim` : dt;
              let Bt = kt.get(rt);
              Bt || (Bt = {
                draw: {
                  ghost: dt,
                  dim: tt
                },
                list: []
              }, kt.set(rt, Bt)), Bt.list.push(Lt)
            }
          }
        }
        if (Nt && this.startsBattery && this.goal) {
          const [tt, rt, St] = this.goal, Nt = [];
          for (const [kt, gt, Lt] of UM) {
            const Yt = [tt + kt, rt + gt, St + Lt];
            "Air" === Bt(Yt) && Nt.push(Yt)
          }
          if (Nt.length > 0) {
            var gt;
            const tt = null !== (gt = kt.get("cell")) && void 0 !== gt ? gt : {
              draw: {
                ghost: "cell",
                dim: !1
              },
              list: []
            };
            tt.list.push(...Nt), kt.set("cell", tt)
          }
        }
        const Lt = [...kt.keys()].sort(),
          Yt = [...Lt.map((tt => `${tt}:${kt.get(tt).list.join(";")}`)), `cue:${St.join(";")}`].join("|");
        if (Yt !== this.shownKey) {
          this.shownKey = Yt, this.clearMeshes(tt);
          for (const rt of Lt) {
            const {
              draw: Bt,
              list: St
            } = kt.get(rt);
            this.meshes.push(this.build(tt, Bt, St))
          }
          for (const [rt, Bt] of St) this.cues.push((0, tM.o)(tt, WM(rt, Bt), MM))
        }
      }
      build(tt, rt, Bt) {
        let {
          ghost: kt,
          dim: St
        } = rt;
        const {
          size: Nt,
          colour: gt,
          alpha: Lt
        } = xM[kt], Yt = Bt[0], Dt = [], dt = [];
        for (const [xt, nt, Ut] of Bt)(0, tM.j)(Dt, dt, [xt - Yt[0] + .5, nt - Yt[1] + .5, Ut - Yt[2] + .5], [Nt, Nt, Nt]);
        return tt.createGameMesh({
          positions: Dt,
          indices: dt
        }, {
          rgb: gt,
          alpha: Lt * (St ? .3 : 1)
        }, Yt)
      }
      clearMeshes(tt) {
        for (const rt of [...this.meshes, ...this.cues]) tt.disposeGameMesh(rt);
        this.meshes = [], this.cues = []
      }
    }
    const hM = [.56, .83, 1],
      OM = [1, .3, .25];
    class jM {
      constructor(tt) {
        this.plans = tt, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(tt, rt, Bt) {
        var kt;
        const St = performance.now();
        if (St - this.lastCheckMs < 150) return;
        this.lastCheckMs = St;
        const Nt = rt => fM(tt, rt),
          gt = null === (kt = tt.gJ(rt)) || void 0 === kt ? void 0 : kt.name,
          Lt = gt && "Reactor Frame" === QB(gt) ? tt.getTargetedBlock() : null,
          Yt = Lt ? [Lt.vF[0], Lt.vF[1], Lt.vF[2]] : null,
          Dt = null !== Yt && "Air" === Nt(Yt) && Yt.every(((tt, rt) => Math.abs(tt + .5 - Bt[rt]) <= 8)) ? dM(Yt, Bt, Nt, (tt => this.inPlan(tt))) : null,
          dt = Dt ? `${Dt.box.ctrl.join()}|${Dt.box.rot}|${Dt.fits}` : "";
        dt !== this.shownKey && this.show(tt, dt, Dt)
      }
      dispose(tt) {
        this.clear(tt), this.shownKey = ""
      }
      inPlan(tt) {
        return this.plans.all().some((rt => zB(rt.box, tt) >= 0))
      }
      show(tt, rt, Bt) {
        if (this.clear(tt), this.shownKey = rt, !Bt) return;
        const {
          box: kt,
          fits: St
        } = Bt, Nt = St ? hM : OM, {
          lo: gt,
          hi: Lt
        } = nY(kt);
        this.meshes.push((0, tM.o)(tt, (0, tM.r)(gt, Lt, .05), {
          rgb: Nt,
          alpha: 1
        }));
        const Yt = [],
          Dt = qB(kt, 0)[1];
        for (let dt = 0; dt < kt.w * kt.d; dt++) {
          const [tt, , rt] = qB(kt, dt);
          Yt.push([
            [tt + .5, Dt + .02 + .01, rt + .5],
            [.94, .04, .94]
          ])
        }
        this.meshes.push((0, tM.o)(tt, Yt, {
          rgb: Nt,
          alpha: .25
        }))
      }
      clear(tt) {
        for (const rt of this.meshes) tt.disposeGameMesh(rt);
        this.meshes = []
      }
    }
    const PM = "buildAFactory2Game:";

    function cM(tt, rt, Bt) {
      const kt = tt => {
          const [Bt, kt, St] = tt.box.ctrl;
          return Bt === rt[0] && kt === rt[1] && St === rt[2]
        },
        St = tt.find((tt => kt(tt) || zB(tt.box, rt) >= 0));
      if (!St) return null;
      const Nt = function(tt, rt, Bt) {
        const {
          w: kt,
          h: St,
          d: Nt
        } = tt.box, gt = "reactor" === tt.kind ? `${PM}rxTitle` : `${PM}batTitle`;
        if (tt.formed) return {
          key: `${PM}lookPlanFormed`,
          kindKey: gt,
          w: kt,
          h: St,
          d: Nt,
          count: 0
        };
        let Lt = 0,
          Yt = 0;
        for (let dt = 0; dt < TB(tt.box); dt++) {
          const rt = Bt(qB(tt.box, dt)),
            kt = null === rt ? "ok" : vB(tt.kind, lB(tt.box, dt), rt);
          Lt += "missing" === kt ? 1 : 0, Yt += "wrong" === kt || "blocked" === kt ? 1 : 0
        }
        const Dt = function(tt, rt, Bt) {
          if (rt < 0 || null === Bt) return;
          const kt = lB(tt.box, rt),
            St = vB(tt.kind, kt, Bt);
          return "blocked" === St ? `${PM}lookWhy_blocked` : "wrong" === St ? "ctrl" === kt ? `${PM}lookWhy_ctrl` : `${PM}lookWhy_reactor_${kt}` : void 0
        }(tt, zB(tt.box, rt), Bt([rt[0], rt[1], rt[2]]));
        if (Lt > 0) return {
          key: `${PM}lookPlanToBuild`,
          kindKey: gt,
          w: kt,
          h: St,
          d: Nt,
          count: Lt,
          why: Dt
        };
        if (Yt > 0) return {
          key: `${PM}lookPlanTakeOut`,
          kindKey: gt,
          w: kt,
          h: St,
          d: Nt,
          count: Yt,
          why: Dt
        };
        return {
          key: "reactor" === tt.kind ? `${PM}lookPlanNoRods` : `${PM}lookPlanDone`,
          kindKey: gt,
          w: kt,
          h: St,
          d: Nt,
          count: 0
        }
      }(St, rt, Bt);
      return "reactor" === St.kind && kt(St) ? {
        ...Nt,
        ctrl: !0
      } : Nt
    }

    function bM(tt, rt) {
      return tt === rt || null !== tt && null !== rt && tt.key === rt.key && tt.kindKey === rt.kindKey && tt.w === rt.w && tt.h === rt.h && tt.d === rt.d && tt.count === rt.count && tt.why === rt.why && tt.ctrl === rt.ctrl
    }

    function mM() {
      return performance.now()
    }
    class yM {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mM;
        this.now = tt, this.sentAt = void 0, this.sentAt = tt()
      }
      answered() {
        return this.age() > hS.e
      }
      age() {
        return this.now() - this.sentAt
      }
    }
    class FM {
      constructor() {
        this.echoes = []
      }
      add(tt) {
        this.echoes = this.echoes.filter((tt => !tt.answered())), this.echoes.push(tt)
      }
      answered() {
        var tt, rt;
        return null === (tt = null === (rt = this.echoes.at(-1)) || void 0 === rt ? void 0 : rt.answered()) || void 0 === tt || tt
      }
      agreeCounts() {
        return this.echoes.slice(0, -1).every((tt => tt.answered()))
      }
      age() {
        var tt, rt;
        return null !== (tt = null === (rt = this.echoes.at(-1)) || void 0 === rt ? void 0 : rt.age()) && void 0 !== tt ? tt : null
      }
      clear() {
        this.echoes = []
      }
    }
    class pM {
      constructor(tt) {
        this.send = tt, this.value = null, this.sent = null, this.echoes = new FM, this.down = !1, this.timer = null
      }
      shown(tt) {
        return null === this.value ? tt : this.down || this.value !== this.sent ? this.value : tt === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), tt) : this.value
      }
      pendingFor(tt) {
        return null !== this.value && this.value === this.sent && tt !== this.value ? this.echoes.age() : null
      }
      assume(tt, rt) {
        this.disarm(), this.down = !1, this.value = tt, this.sent = tt, this.echoes.clear(), this.echoes.add(rt)
      }
      press() {
        this.down = !0
      }
      drag(tt) {
        this.value = tt, this.arm(this.down ? 1e3 : 400)
      }
      release() {
        this.down = !1, this.flush()
      }
      flush() {
        this.disarm(), null !== this.value && this.value !== this.sent && (this.sent = this.value, this.echoes.add(this.send(this.value)))
      }
      clear() {
        this.disarm(), this.value = null, this.sent = null, this.echoes.clear(), this.down = !1
      }
      arm(tt) {
        this.disarm(), this.timer = setTimeout((() => {
          this.timer = null, this.flush()
        }), tt)
      }
      disarm() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class aM {
      constructor() {
        this.pending = new Map
      }
      set(tt, rt, Bt) {
        var kt;
        const St = null !== (kt = this.pending.get(tt)) && void 0 !== kt ? kt : {
          on: rt,
          echoes: new FM
        };
        St.on = rt, St.echoes.add(Bt), this.pending.set(tt, St)
      }
      shown(tt) {
        let rt = tt;
        for (const [Bt, {
            on: kt,
            echoes: St
          }] of this.pending) 0 !== (tt & Bt) === kt && St.agreeCounts() || St.answered() ? this.pending.delete(Bt) : rt = kt ? rt | Bt : rt & ~Bt;
        return rt
      }
      pendingMask() {
        let tt = 0;
        for (const rt of this.pending.keys()) tt |= rt;
        return tt
      }
      pendingFor(tt) {
        let rt = null;
        for (const [kt, {
            on: St,
            echoes: Nt
          }] of this.pending) {
          if (void 0 !== tt && 0 !== (tt & kt) === St) continue;
          const gt = Nt.age();
          var Bt;
          if (null !== gt) rt = Math.max(null !== (Bt = rt) && void 0 !== Bt ? Bt : 0, gt)
        }
        return rt
      }
      clear() {
        this.pending.clear()
      }
    }
    class sM {
      constructor() {
        this.dims = null, this.echoes = new FM, this.unmet = null
      }
      shown(tt) {
        var rt;
        return this.dims && (CM(this.dims, tt) && this.echoes.agreeCounts() || this.echoes.answered()) && (CM(this.dims, tt) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (rt = this.dims) && void 0 !== rt ? rt : tt
      }
      takeUnmet() {
        const tt = this.unmet;
        return this.unmet = null, tt
      }
      set(tt, rt) {
        this.dims = tt, this.echoes.add(rt)
      }
      pendingFor(tt) {
        return null === this.dims || tt && CM(this.dims, tt) ? null : this.echoes.age()
      }
      clear() {
        this.dims = null, this.unmet = null, this.echoes.clear()
      }
    }

    function CM(tt, rt) {
      return tt[0] === rt[0] && tt[1] === rt[1] && tt[2] === rt[2]
    }
    class VM {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mM;
        this.now = tt, this.taps = new Map
      }
      tap(tt, rt, Bt) {
        return !this.busy(tt) && (this.taps.set(tt, {
          at: this.now(),
          done: rt
        }), Bt(), !0)
      }
      settle(tt) {
        for (const [rt, Bt] of [...this.taps]) Bt.done(tt) && this.taps.delete(rt)
      }
      busy(tt) {
        const rt = this.taps.get(tt);
        return !!rt && (!(this.now() - rt.at >= hS.e) || (this.taps.delete(tt), !1))
      }
      busyIds() {
        const tt = new Set;
        for (const rt of [...this.taps.keys()]) this.busy(rt) && tt.add(rt);
        return tt
      }
      clear() {
        this.taps.clear()
      }
    }

    function TM() {
      return performance.now()
    }

    function uM(tt) {
      const rt = tt.baf2RxNeed.map((tt => {
        let [rt, Bt] = tt;
        return [rt, Bt]
      }));
      return JSON.stringify([tt.baf2RxFormed, rt, tt.baf2RxBad, tt.baf2RxCells])
    }

    function JM(tt, rt) {
      const Bt = 0 !== (rt & pt),
        kt = 0 !== (tt.baf2RxFlags & pt);
      return !Bt || kt || "running" !== tt.baf2RxState && "idle" !== tt.baf2RxState ? !Bt && kt && "scram" === tt.baf2RxState && tt.baf2RxFuel > 0 ? "idle" : tt.baf2RxState : "scram"
    }

    function AM(tt) {
      return JSON.stringify([tt.baf2BatFormed, tt.baf2BatNeed, tt.baf2BatBad])
    }

    function qM(tt) {
      return tt.join(",")
    }
    class zM {
      constructor() {
        this.listeners = new Set
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
      notify() {
        for (const tt of this.listeners) tt()
      }
      clear() {
        this.listeners.clear()
      }
    }
    class lM {
      constructor() {
        this.lastAt = -1 / 0, this.lastUntil = -1 / 0
      }
      heard(tt, rt) {
        this.lastAt = tt, this.lastUntil = tt + rt
      }
      answered(tt) {
        return this.lastAt >= tt || tt < this.lastUntil
      }
    }
    class oM {
      constructor(tt, rt) {
        this.send = tt, this.now = rt, this.hold = new sM, this.picked = null, this.notTaken = null
      }
      shown(tt) {
        const rt = this.hold.shown(tt);
        if (this.hold.takeUnmet() && this.picked) {
          var Bt;
          const {
            plans: rt,
            ctrl: kt,
            at: St
          } = this.picked;
          this.picked = null, rt.unpredict(kt), null === (Bt = this.notTaken) || void 0 === Bt || Bt.call(this, tt, St)
        }
        return rt
      }
      pendingFor(tt) {
        return this.hold.pendingFor(tt)
      }
      iM(tt, rt, Bt) {
        tt.predictSize(rt, Bt), this.picked = {
          plans: tt,
          ctrl: rt,
          at: this.now()
        }, this.send(Ft(rt, "plan", ...Bt)), this.hold.set(Bt, new yM(this.now))
      }
      clear() {
        this.hold.clear(), this.picked = null
      }
    }
    class eM {
      constructor(tt, rt, Bt) {
        let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : TM;
        this.plans = tt, this.readInterior = rt, this.sendRequest = Bt, this.now = kt, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new aM, this.throttle = void 0, this.oneShots = void 0, this.listeners = new zM, this.redraw = null, this.size = new oM(Bt, kt), this.oneShots = new VM(kt), this.throttle = new pM((tt => this.sendEchoed("throttle", tt)))
      }
      set(tt) {
        !tt.baf2RxOpen && this.raw && qM(this.raw.baf2RxAt) === qM(tt.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(tt), this.Fx(tt)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(tt) {
        this.size.notTaken = tt
      }
      resize(tt) {
        this.raw && (this.size.iM(this.plans, this.raw.baf2RxAt, tt), this.Fx(this.raw))
      }
      toggleStarter() {
        if (!this.raw) return;
        const tt = this.raw.baf2RxAt;
        this.plans.setStarter(tt, !this.plans.showsStarter(tt)), this.Fx(this.raw)
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.raw && this.Fx(this.raw)
      }
      confirmOverdrive() {
        this.odConfirmed = !0, this.raw && this.Fx(this.raw)
      }
      send(tt) {
        if (this.raw) {
          for (var rt = arguments.length, Bt = new Array(rt > 1 ? rt - 1 : 0), kt = 1; kt < rt; kt++) Bt[kt - 1] = arguments[kt];
          this.sendRequest(Ft(this.raw.baf2RxAt, tt, ...Bt))
        }
      }
      tap(tt, rt) {
        this.raw && this.oneShots.tap(tt, function(tt, rt) {
          if ("start" === tt) return tt => 0 === (tt.baf2RxFlags & pt);
          if ("odConfirm" === tt) return tt => 0 !== (tt.baf2RxFlags & st);
          const Bt = uM(rt);
          return tt => uM(tt) !== Bt
        }(tt, this.raw), rt) && ("start" === tt && (this.startedAt = this.now()), this.Fx(this.raw))
      }
      shutDown() {
        this.startGuard() || this.setFlag(pt, !0)
      }
      startGuard() {
        return null !== this.startedAt && this.now() - this.startedAt < 400
      }
      setFlag(tt, rt) {
        if (!this.raw) return;
        const Bt = tt === pt ? this.sendEchoed(rt ? "scram" : "start") : this.sendEchoed("od", rt ? 1 : 0);
        this.flags.set(tt, rt, Bt), rt && tt === pt && this.throttle.assume(0, Bt), this.Fx(this.raw)
      }
      throttlePress() {
        this.throttle.press()
      }
      throttleDrag(tt) {
        this.throttle.drag(tt), this.raw && this.Fx(this.raw)
      }
      throttleRelease() {
        this.throttle.release(), this.raw && this.Fx(this.raw)
      }
      subscribe(tt) {
        return this.listeners.subscribe(tt)
      }
      closed() {
        this.throttle.release()
      }
      dispose() {
        this.closed(), this.throttle.clear(), this.flags.clear(), this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.raw = null, this.looksOf = null, this.listeners.clear()
      }
      sendEchoed(tt) {
        for (var rt = arguments.length, Bt = new Array(rt > 1 ? rt - 1 : 0), kt = 1; kt < rt; kt++) Bt[kt - 1] = arguments[kt];
        return this.sendRequest(Ft(this.raw.baf2RxAt, tt, ...Bt)), new yM(this.now)
      }
      Fx(tt) {
        var rt;
        this.raw = tt;
        const Bt = this.flags.shown(tt.baf2RxFlags),
          kt = {
            ...tt,
            baf2RxFlags: Bt,
            baf2RxTarget: this.throttle.shown(tt.baf2RxTarget),
            baf2RxState: JM(tt, Bt)
          },
          St = this.size.shown(kt.baf2RxDims),
          Nt = this.throttle.pendingFor(),
          gt = [this.throttle.pendingFor(tt.baf2RxTarget), this.flags.pendingFor(tt.baf2RxFlags), this.size.pendingFor(tt.baf2RxDims)].some((tt => null !== tt)),
          Lt = this.oneShots.busyIds(),
          Yt = kt.baf2RxAt;
        let Dt, dt, xt = null,
          nt = [Math.max(0, St[0] - 2), Math.max(0, St[1] - 2), Math.max(0, St[2] - 2)];
        if (kt.baf2RxFormed) {
          const [tt, rt, Bt] = kt.baf2RxDims;
          nt = [Math.max(0, tt - 2), Math.max(0, rt - 2), Math.max(0, Bt - 2)], Dt = Array.from(kt.baf2RxCells, Number), dt = `${nt.join(",")}:${kt.baf2RxCells}`
        } else {
          var Ut;
          const tt = null === (Ut = this.plans.planAt(Yt)) || void 0 === Ut ? void 0 : Ut.box,
            rt = tt ? sB(tt, "reactor", ...St) : pB(Yt, 1, ...St, aB("reactor", St[0])),
            Bt = this.readInterior(rt);
          xt = aL(nt, Bt), Dt = Bt, dt = `${nt.join(",")}:${Bt.join("")}`
        }(null === (rt = this.looksOf) || void 0 === rt ? void 0 : rt.key) !== dt && (this.looksOf = {
          key: dt,
          looks: JL(nt, Dt)
        }), this.view = {
          status: kt,
          dims: St,
          plan: xt,
          inner: nt,
          looks: this.looksOf.looks,
          starter: this.plans.showsStarter(Yt),
          odConfirmed: this.odConfirmed || 0 !== (kt.baf2RxFlags & At),
          guide: this.plans.guideOn(),
          throttlePending: null !== Nt,
          pendingFlags: this.flags.pendingMask(),
          busy: Lt,
          startGuard: this.startGuard()
        }, this.listeners.notify(), (gt || Lt.size > 0 || this.startGuard()) && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.raw && this.Fx(this.raw)
        }), 250))
      }
    }
    class HM {
      constructor(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : TM;
        this.plans = tt, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new zM, this.redraw = null, this.size = new oM(rt, Bt), this.oneShots = new VM(Bt)
      }
      set(tt) {
        !tt.baf2BatOpen && this.view && qM(this.view.status.baf2BatAt) === qM(tt.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(tt), this.Fx(tt)
      }
      tap(tt, rt) {
        if (!this.view) return;
        const Bt = AM(this.view.status);
        this.oneShots.tap(tt, (tt => AM(tt) !== Bt), rt) && this.Fx(this.view.status)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(tt) {
        this.size.notTaken = tt
      }
      resize(tt) {
        this.view && (this.size.iM(this.plans, this.view.status.baf2BatAt, tt), this.Fx(this.view.status))
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.view && this.Fx(this.view.status)
      }
      subscribe(tt) {
        return this.listeners.subscribe(tt)
      }
      dispose() {
        this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
      }
      Fx(tt) {
        const rt = this.size.shown(tt.baf2BatDims),
          Bt = this.oneShots.busyIds();
        this.view = {
          status: tt,
          dims: rt,
          capacity: rY(rt, tt.baf2BatDims) ? tt.baf2BatCapacity : zL(...rt),
          guide: this.plans.guideOn(),
          busy: Bt
        }, this.listeners.notify(), Bt.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.view && this.Fx(this.view.status)
        }), 250))
      }
    }
    const vM = "buildAFactory2Game:";

    function IM() {
      var tt;
      const rt = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
      if (!rt) return null;
      const Bt = rt.querySelector(".ExitButton");
      return function(tt, rt) {
        const Bt = rt ? rt.left - 8 : tt.right;
        return {
          left: tt.left,
          top: tt.top,
          width: Math.max(0, Bt - tt.left),
          height: tt.height
        }
      }(rt.getBoundingClientRect(), null !== (tt = null === Bt || void 0 === Bt ? void 0 : Bt.getBoundingClientRect()) && void 0 !== tt ? tt : null)
    }
    const GM = (0, kt.memo)((function(tt) {
      let {
        store: rt
      } = tt;
      const {
        t: Bt
      } = (0, iS.B)(), [St, Nt] = (0, kt.useState)((() => rt.get())), [gt, Lt] = (0, kt.useState)((() => performance.now()));
      (0, kt.useEffect)((() => (Nt(rt.get()), rt.subscribe((() => {
        Nt(rt.get()), Lt(performance.now())
      })))), [rt]);
      const {
        alarm: Yt,
        boomAt: Dt
      } = St, dt = null !== Yt && null !== Yt.secs, [xt, nt] = (0, kt.useState)(null);
      (0, kt.useEffect)((() => {
        if (!dt) return;
        nt(IM());
        const tt = setInterval((() => {
          Lt(performance.now()), nt(IM())
        }), 250);
        return () => {
          clearInterval(tt)
        }
      }), [dt]);
      const [Ut, Mt] = (0, kt.useState)(!1);
      return (0, kt.useEffect)((() => {
        if (Dt === -1 / 0) return;
        Mt(!0);
        const tt = setTimeout((() => {
          Mt(!1)
        }), 1300);
        return () => {
          clearTimeout(tt)
        }
      }), [Dt]), (0, xN.jsxs)(xN.Fragment, {
        children: [null !== Yt && (0, xN.jsx)("div", {
          className: "Baf2RxSiren",
          role: "alert",
          children: Bt(Yt.hot ? `${vM}rxAlarmSiren` : `${vM}rxAlarmDamaged`, {
            amount: String(Yt.damage)
          })
        }), null !== Yt && null !== Yt.secs && (0, xN.jsx)("div", {
          className: xt ? "Baf2RxCountdown Docked" : "Baf2RxCountdown",
          style: null !== xt && void 0 !== xt ? xt : void 0,
          "aria-live": "assertive",
          children: Bt(`${vM}rxAlarmCountdown`, {
            amount: String((it = Yt.secs, Wt = gt - Yt.receivedAt, Math.max(1, Math.ceil(it - Wt / 1e3))))
          })
        }), Ut && (0, xN.jsx)("div", {
          className: "Baf2RxBoom"
        })]
      });
      var it, Wt
    }));
    class RM {
      constructor() {
        this.byReactor = new Map, this.snapshot = {
          alarm: null,
          boomAt: -1 / 0
        }, this.listeners = new Set
      }
      Wn(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const Bt = tt.baf2RxAlarmAt.join(",");
        let kt = this.snapshot.boomAt;
        if (tt.baf2RxAlarmBoom) this.byReactor.delete(Bt), kt = rt;
        else if (tt.baf2RxAlarmDamage <= 0) this.byReactor.delete(Bt);
        else {
          var St;
          this.byReactor.set(Bt, {
            damage: tt.baf2RxAlarmDamage,
            secs: null !== (St = tt.baf2RxAlarmSecs) && void 0 !== St ? St : null,
            hot: !0 === tt.baf2RxAlarmHot,
            receivedAt: rt
          })
        }
        this.Fx(kt)
      }
      retain(tt) {
        let rt = !1;
        for (const Bt of [...this.byReactor.keys()]) tt.has(Bt) || (this.byReactor.delete(Bt), rt = !0);
        rt && this.Fx(this.snapshot.boomAt)
      }
      has(tt) {
        return this.byReactor.has(tt)
      }
      get() {
        return this.snapshot
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
      dispose() {
        this.listeners.clear(), this.byReactor.clear()
      }
      Fx(tt) {
        let rt = null;
        for (const Bt of this.byReactor.values())(!rt || Bt.damage > rt.damage) && (rt = Bt);
        this.snapshot = {
          alarm: rt,
          boomAt: tt
        };
        for (const Bt of this.listeners) Bt()
      }
    }
    const EM = {
      formed: {
        colour: [1, 1, .85],
        ms: 1200,
        thick: .18
      },
      on: {
        colour: [.45, 1, .35],
        ms: 900,
        thick: .14
      }
    };

    function ti(tt) {
      return [tt[0], tt[1], tt[2]]
    }

    function ri(tt) {
      return `${tt[0]},${tt[1]},${tt[2]}`
    }
    class Bi {
      constructor(tt) {
        if (this.plans = tt, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
            var tt;
            return {
              active: this.glows.flatMap((tt => {
                let {
                  record: rt
                } = tt;
                return rt ? [rt] : []
              })),
              log: [...null !== (tt = this.devLog) && void 0 !== tt ? tt : []]
            }
          }, this.devLog && "undefined" !== typeof window) {
          window.baf2Glows = this.devAccessor
        }
      }
      glowLog() {
        var tt;
        return null !== (tt = this.devLog) && void 0 !== tt ? tt : []
      }
      check(tt, rt, Bt) {
        const kt = new Set(rt.map((tt => ri(tt.box.ctrl))));
        for (const gt of function(tt, rt) {
            const Bt = [],
              kt = new Map(tt);
            tt.clear();
            for (const St of rt) {
              const rt = IU(St.box.ctrl),
                Nt = St.formed ? St.level : 0;
              tt.set(rt, Nt), Nt > 0 && 0 === kt.get(rt) && Bt.push(St)
            }
            return Bt
          }(this.levels, this.plans.all())) kt.has(ri(gt.box.ctrl)) && this.show(tt, gt, "on", Bt);
        const St = this.plans.lastFormed();
        if (null === St || St.receivedAt <= this.flashedAt) return null;
        this.flashedAt = St.receivedAt;
        const Nt = function(tt, rt) {
          var Bt;
          const kt = IU(tt);
          return null !== (Bt = rt.find((tt => IU(tt.box.ctrl) === kt))) && void 0 !== Bt ? Bt : null
        }(St.ctrl, rt);
        return Nt && this.show(tt, Nt, "formed", Bt), Nt
      }
      fade(tt, rt) {
        0 !== this.glows.length && (this.glows = this.glows.filter((Bt => {
          let {
            mesh: kt,
            glow: St,
            startMs: Nt,
            record: gt
          } = Bt;
          const Lt = (rt - Nt) / EM[St].ms;
          return Lt >= 1 ? (tt.disposeGameMesh(kt), gt && (gt.endMs = rt), !1) : (tt.setGameMesh(kt, {
            visibility: "formed" === St ? 1 - Lt : Math.sin(Math.PI * Lt)
          }), !0)
        })))
      }
      dispose(tt) {
        for (const {
            mesh: Bt
          }
          of this.glows) tt.disposeGameMesh(Bt);
        this.glows = [], this.levels.clear();
        const rt = "undefined" !== typeof window ? window : null;
        (null === rt || void 0 === rt ? void 0 : rt.baf2Glows) === this.devAccessor && delete rt.baf2Glows
      }
      show(tt, rt, Bt, kt) {
        const {
          lo: St,
          hi: Nt
        } = nY(rt.box);
        let gt = null;
        this.devLog && (gt = {
          glow: Bt,
          ctrl: ti(rt.box.ctrl),
          lo: ti(St),
          hi: ti(Nt),
          startMs: kt,
          endMs: null
        }, this.devLog.push(gt), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
          mesh: this.build(tt, Bt, (0, tM.r)(St, Nt, EM[Bt].thick)),
          glow: Bt,
          startMs: kt,
          record: gt
        })
      }
      build(tt, rt, Bt) {
        const kt = (0, tM.o)(tt, Bt, {
          rgb: EM[rt].colour,
          alpha: 1
        });
        return tt.setGameMesh(kt, {
          visibility: 0
        }), kt
      }
    }
    const ki = 1 / .6,
      Si = {
        colours: [
          [150, 150, 156],
          [104, 104, 110]
        ],
        alpha: .55,
        size: [.16, .3],
        life: [1.2, 2],
        power: [.3, .6],
        lift: .15,
        spread: .15,
        count: 1,
        blendMode: iL.b.Standard,
        soft: !0
      },
      Ni = {
        ...Si,
        size: [.25, .4],
        count: 2
      };

    function gi(tt) {
      return {
        colours: [tt, tt],
        alpha: 1,
        size: [.05, .08],
        life: [.4, .7],
        power: [.8, 1.4],
        lift: -3,
        spread: .6,
        count: 2,
        blendMode: iL.b.Add,
        soft: !1
      }
    }
    const Li = gi([150, 225, 255]),
      Yi = gi([185, 145, 255]),
      Di = ["Deep Drill", "Shatter Mill", "Sky Tap"];

    function di(tt) {
      const rt = Or[tt];
      return null === rt.fuelSlot || vr(rt) ? Di.includes(tt) ? Yi : Li : Si
    }
    const xi = {
        kind: "smokePuff"
      },
      ni = [.2, .025, .2];

    function Ui(tt, rt) {
      const [
        [Bt, kt, St],
        [Nt, gt, Lt]
      ] = tt.colours;
      return {
        texture: tt.soft ? xi : "square_particle",
        capacity: rt,
        minLifeTime: tt.life[0] / ki,
        maxLifeTime: tt.life[1] / ki,
        minEmitPower: tt.power[0] * ki,
        maxEmitPower: tt.power[1] * ki,
        minSize: tt.size[0],
        maxSize: tt.size[1],
        emitRate: 0,
        gravity: [0, tt.lift * ki * ki, 0],
        dir1: [-tt.spread, 1, -tt.spread],
        dir2: [tt.spread, 1, tt.spread],
        colorGradients: [{
          timeFraction: 0,
          minColor: [Bt, kt, St, tt.alpha],
          maxColor: [Nt, gt, Lt, tt.alpha]
        }, {
          timeFraction: 1,
          minColor: [Bt, kt, St, 0],
          maxColor: [Nt, gt, Lt, 0]
        }],
        blendMode: tt.blendMode
      }
    }
    class Mi {
      constructor(tt) {
        this.fixed = tt, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
      }
      puff(tt, rt, Bt) {
        var kt;
        if (Bt === this.lastFrame) return !1;
        this.lastFrame = Bt;
        const St = this.at;
        St[0] = rt[0] + .5, St[1] = rt[1] + 1.025, St[2] = rt[2] + .5;
        const Nt = null !== (kt = this.fixed) && void 0 !== kt ? kt : Lt() ? Ni : Si;
        let gt = this.particles.get(Nt);
        return gt || (gt = tt.createParticles(function(tt) {
          return Ui(tt, Math.ceil(12 * tt.count * tt.life[1]) + tt.count)
        }(Nt), {
          pos: St,
          half: ni
        }), this.particles.set(Nt, gt)), gt.moveTo(St), gt.emit(Nt.count), !0
      }
      dispose() {
        for (const tt of this.particles.values()) tt.stop();
        this.particles.clear()
      }
    }
    class ii {
      constructor() {
        this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this.frame = 0
      }
      index(tt) {
        this.indexed = !0;
        for (const rt of Kr) {
          const Bt = di(rt);
          for (let kt = 1; kt <= 4; kt++) {
            const St = tt.blockNameToBlockId(`${rt}|meta|rot${kt}|Running`, !0);
            if (null === St) continue;
            let Nt = this.pufferIndexByStyle.get(Bt);
            void 0 === Nt && (Nt = this.pufferList.push(new Mi(Bt === Si ? null : Bt)) - 1, this.pufferIndexByStyle.set(Bt, Nt)), this.pufferIndexById[St] = Nt + 1
          }
        }
      }
      onAfterRender(tt, rt) {
        this.indexed || this.index(tt);
        const Bt = performance.now(),
          kt = 0 === this.lastMs ? 0 : Math.min(Bt - this.lastMs, 250) / 1e3;
        this.lastMs = Bt, this.frame++, tt.particlesEnabled() ? (this.scan(tt, rt), this.puff(tt, kt)) : this.sources = []
      }
      dispose() {
        for (const tt of this.pufferList) tt.dispose();
        this.sources = [], this.found = []
      }
      scan(tt, rt) {
        0 === this.scanRow && (this.origin = [Math.floor(rt[0]) - 12, Math.floor(rt[1]) - 6, Math.floor(rt[2]) - 12]);
        const Bt = Math.min(this.scanRow + 16, 325),
          [kt, St, Nt] = this.origin,
          gt = this.hits;
        gt.length = 0;
        for (let Lt = this.scanRow; Lt < Bt; Lt++) {
          const rt = kt + Lt % 25,
            Bt = St + Math.floor(Lt / 25);
          tt.scanBlocks(rt, Bt, Nt, rt + 1, Bt + 1, Nt + 25, this.pufferIndexById, gt)
        }
        for (let Lt = 0; Lt < gt.length; Lt += 4) {
          const tt = gt[Lt + 3];
          this.found.push({
            pos: [gt[Lt], gt[Lt + 1], gt[Lt + 2]],
            Id: tt,
            puffer: this.pufferList[this.pufferIndexById[tt] - 1]
          })
        }
        this.scanRow = Bt, 325 === Bt && (this.sources = this.found, this.found = [], this.scanRow = 0)
      }
      puff(tt, rt) {
        const Bt = this.sources.length;
        if (0 !== Bt) {
          this.budget = Math.min(this.budget + Math.min(Bt / 1.2, 12) * rt, 2);
          for (let rt = 0; rt < Bt && this.budget >= 1; rt++) {
            const rt = this.sources[this.cursor % Bt];
            this.cursor = (this.cursor + 1) % Bt, tt.getBlockId(rt.pos[0], rt.pos[1], rt.pos[2]) === rt.Id && (rt.puffer.puff(tt, rt.pos, this.frame) && this.budget--)
          }
        } else this.budget = 0
      }
    }
    const Wi = {
        ...gi([190, 255, 150]),
        size: [.16, .26],
        life: [.6, 1],
        power: [1, 1.8],
        count: 5
      },
      fi = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];

    function Ki(tt) {
      return 0 === tt.spots.length ? 0 : Math.min(1 * tt.level, 4)
    }

    function Zi(tt) {
      return 0 === tt.glass.length ? 0 : Math.min(.75 * tt.level, 3)
    }

    function Xi(tt) {
      return `${tt.ctrl.join(",")}:${tt.rot}:${tt.cu},${tt.cv}:${tt.w},${tt.h},${tt.d}`
    }

    function Qi(tt, rt) {
      const Bt = rt.w - 2,
        kt = rt.h - 2,
        St = rt.d - 2,
        Nt = [];
      for (let gt = 0; gt < Bt * kt * St; gt++) {
        const Lt = gt % Bt,
          Yt = Math.floor(gt / Bt) % St,
          Dt = Math.floor(gt / (Bt * St));
        if (Lt > 0 && Lt < Bt - 1 && Yt > 0 && Yt < St - 1 && Dt > 0 && Dt < kt - 1) continue;
        const dt = qB(rt, eB(rt, gt)),
          xt = fM(tt, dt);
        if (null !== xt && "Fuel Rod" === QB(xt))
          for (const rt of fi) {
            const Bt = [dt[0] + rt[0], dt[1] + rt[1], dt[2] + rt[2]];
            Oi(tt, Bt) && Nt.push(ji(Bt, rt))
          }
      }
      return Nt
    }

    function wi(tt, rt) {
      const {
        lo: Bt,
        hi: kt
      } = nY(rt), St = [];
      for (let Nt = Bt[0]; Nt < kt[0]; Nt++)
        for (let rt = Bt[1]; rt < kt[1]; rt++) {
          const gt = Nt === Bt[0] || Nt === kt[0] - 1 || rt === Bt[1] || rt === kt[1] - 1 ? 1 : Math.max(1, kt[2] - 1 - Bt[2]);
          for (let Lt = Bt[2]; Lt < kt[2]; Lt += gt) {
            const gt = [Nt, rt, Lt];
            if (!Oi(tt, gt)) continue;
            const Yt = Nt === Bt[0] ? fi[1] : Nt === kt[0] - 1 ? fi[0] : Lt === Bt[2] ? fi[5] : Lt === kt[2] - 1 ? fi[4] : rt === Bt[1] ? fi[3] : fi[2];
            St.push(ji(gt, Yt))
          }
        }
      return St
    }

    function Oi(tt, rt) {
      const Bt = fM(tt, rt);
      return null !== Bt && "Reactor Glass" === QB(Bt)
    }

    function ji(tt, rt) {
      return [
        [tt[0] + .5 + .55 * rt[0], tt[1] + .5 + .55 * rt[1], tt[2] + .5 + .55 * rt[2]],
        [0 === rt[0] ? .4 : .02, 0 === rt[1] ? .4 : .02, 0 === rt[2] ? .4 : .02]
      ]
    }
    class Pi {
      constructor() {
        this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
      }
      update(tt, rt, Bt, kt) {
        const St = [],
          Nt = new Set;
        for (const Dt of rt) {
          var gt, Lt, Yt;
          const {
            box: rt
          } = Dt;
          if ("reactor" !== Dt.kind || Dt.level <= 0 || (rt.ctrl[0] - Bt[0]) ** 2 + (rt.ctrl[1] - Bt[1]) ** 2 + (rt.ctrl[2] - Bt[2]) ** 2 > 576) continue;
          const dt = Xi(rt);
          Nt.add(dt);
          let xt = this.spots.get(dt);
          if ((!xt || kt - xt.at > 3e3) && (xt = {
              at: kt,
              spots: Qi(tt, rt),
              glass: wi(tt, rt)
            }, this.spots.set(dt, xt)), 0 === xt.spots.length && 0 === xt.glass.length) continue;
          const nt = this.sparking.find((tt => tt.key === dt));
          St.push({
            key: dt,
            level: Dt.level,
            spots: xt.spots,
            glass: xt.glass,
            budget: null !== (gt = null === nt || void 0 === nt ? void 0 : nt.budget) && void 0 !== gt ? gt : 0,
            cursor: null !== (Lt = null === nt || void 0 === nt ? void 0 : nt.cursor) && void 0 !== Lt ? Lt : 0,
            glassBudget: null !== (Yt = null === nt || void 0 === nt ? void 0 : nt.glassBudget) && void 0 !== Yt ? Yt : 0
          })
        }
        for (const Dt of this.spots.keys()) Nt.has(Dt) || this.spots.delete(Dt);
        this.sparking = St
      }
      emit(tt, rt, Bt) {
        var kt;
        if (0 === this.sparking.length || !tt.particlesEnabled() || Bt === this.lastFrame) return;
        this.lastFrame = Bt;
        let St = 0,
          Nt = 0;
        for (const Mt of this.sparking) St += Ki(Mt), Nt += Zi(Mt);
        const gt = St > 8 ? 8 / St : 1,
          Lt = Nt > 6 ? 6 / Nt : 1;
        let Yt, Dt = null,
          dt = null;
        for (const Mt of this.sparking) Mt.budget = Math.min(Mt.budget + Ki(Mt) * gt * rt, 2), Mt.budget >= 1 && (!Dt || Mt.budget > Dt.budget) && (Dt = Mt), Mt.glassBudget = Math.min(Mt.glassBudget + Zi(Mt) * Lt * rt, 2), Mt.glassBudget >= 1 && (!dt || Mt.glassBudget > dt.glassBudget) && (dt = Mt);
        if (Dt) Dt.budget--, Yt = Dt.spots[Dt.cursor++ % Dt.spots.length];
        else {
          if (!dt) return;
          dt.glassBudget--, Yt = dt.glass[Math.floor(Math.random() * dt.glass.length)]
        }
        const [xt, nt] = Yt, Ut = null !== (kt = this.emitter) && void 0 !== kt ? kt : this.create(tt, xt, nt);
        Ut.moveTo(xt, nt), Ut.emit(Wi.count)
      }
      dispose() {
        var tt;
        null === (tt = this.emitter) || void 0 === tt || tt.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
      }
      create(tt, rt, Bt) {
        const kt = Math.ceil(14 * Wi.count * Wi.life[1]) + Wi.count;
        return this.emitter = tt.createParticles(Ui(Wi, kt), {
          pos: rt,
          half: Bt
        }), this.emitter
      }
    }
    const ci = [2, 3.2],
      bi = 1 / 3,
      mi = 1 / .6,
      yi = {
        texture: xi,
        capacity: Math.ceil(18 * ci[1]) + 4,
        minLifeTime: ci[0] / mi,
        maxLifeTime: ci[1] / mi,
        minEmitPower: 1,
        maxEmitPower: 1.8333333333333335,
        minSize: .5,
        maxSize: .9,
        emitRate: 0,
        gravity: [0, .6944444444444445, 0],
        dir1: [-.2, 1, -.2],
        dir2: [.2, 1, .2],
        colorGradients: [{
          timeFraction: 0,
          minColor: [235, 245, 240, .55],
          maxColor: [215, 232, 226, .5]
        }, {
          timeFraction: 1,
          minColor: [235, 245, 240, 0],
          maxColor: [215, 232, 226, 0]
        }],
        blendMode: iL.b.Standard
      };
    class Fi {
      constructor(tt) {
        this.plans = tt, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new Pi, this.frame = 0, this.outline = new Bi(tt)
      }
      onAfterRender(tt, rt, Bt) {
        const kt = performance.now(),
          St = 0 === this.lastMs ? 0 : Math.min(kt - this.lastMs, 250) / 1e3;
        if (this.lastMs = kt, this.outline.fade(tt, kt), this.puff(tt, St, Bt), this.sparks.emit(tt, St, this.frame++), kt - this.lastCheckMs < 150) return;
        this.lastCheckMs = kt;
        const Nt = this.plans.all().filter((tt => tt.formed && ai(tt.box.ctrl, Bt) <= 4096));
        this.plumes = Nt.filter((tt => "reactor" === tt.kind && tt.level > 0)).map((tt => ({
          box: tt.box,
          level: tt.level
        }))), this.updateHums(tt, rt, Nt, Bt), this.sparks.update(tt, Nt, Bt, kt), this.chimeFormed(tt, rt, Nt, kt)
      }
      dispose(tt) {
        var rt;
        this.outline.dispose(tt), null === (rt = this.steam) || void 0 === rt || rt.dispose(), this.steam = null, this.sparks.dispose();
        for (const Bt of this.hums.values()) Bt.stop();
        this.hums.clear()
      }
      chimeFormed(tt, rt, Bt, kt) {
        const St = this.outline.check(tt, Bt, kt);
        St && tt.playSound(rt, "exp_levelup", .6, 1, {
          ut: [St.box.ctrl[0] + .5, St.box.ctrl[1], St.box.ctrl[2] + .5],
          maxHearDist: 64
        })
      }
      puff(tt, rt, Bt) {
        const kt = this.plumes;
        if (0 === kt.length || !tt.particlesEnabled()) return void(this.plumeBudget = 0);
        const St = kt.reduce(((tt, rt) => tt + 3 * rt.level), 0);
        if (this.plumeBudget = Math.min(this.plumeBudget + St * rt, 3), this.plumeBudget < 1) return;
        this.plumeBudget--;
        let Nt = this.plumeCursor % (St / 3);
        this.plumeCursor++;
        let gt = kt[0];
        for (const xt of kt) {
          if (Nt < xt.level) {
            gt = xt;
            break
          }
          Nt -= xt.level
        }
        const {
          lo: Lt,
          hi: Yt
        } = nY(gt.box);
        if (function(tt, rt, Bt) {
            const kt = Math.max(tt[0] - Bt[0], 0, Bt[0] - rt[0]),
              St = Math.max(tt[2] - Bt[2], 0, Bt[2] - rt[2]);
            return Math.hypot(kt, Bt[1] - rt[1], St)
          }(Lt, Yt, Bt) < 6 && Math.random() > bi) return;
        const Dt = [(Lt[0] + Yt[0]) / 2, Yt[1] + .05, (Lt[2] + Yt[2]) / 2],
          dt = [(Yt[0] - Lt[0]) / 2 - .5, .05, (Yt[2] - Lt[2]) / 2 - .5];
        this.steam ??= tt.createParticles(yi, {
          pos: Dt,
          half: dt
        }), this.steam.moveTo(Dt, dt), this.steam.emit(1)
      }
      updateHums(tt, rt, Bt, kt) {
        const St = new Map;
        for (const gt of Bt) "reactor" === gt.kind && gt.level > 0 && ai(gt.box.ctrl, kt) <= 576 && St.set(`${Nt=gt.box.ctrl,`${Nt[0]},${Nt[1]},${Nt[2]}`}:${gt.level}`, gt);
        var Nt;
        for (const [gt, Lt] of this.hums) St.has(gt) || (Lt.stop(), this.hums.delete(gt));
        for (const [gt, Lt] of St) {
          if (this.hums.has(gt)) continue;
          const {
            lo: Bt,
            hi: kt
          } = nY(Lt.box), St = [(Bt[0] + kt[0]) / 2, Bt[1], (Bt[2] + kt[2]) / 2], Nt = tt.playSound(rt, "rocketEngineLoop", .08 + .06 * Lt.level, .55, {
            ut: St,
            maxHearDist: 26,
            refDistance: 4
          }, !0);
          Nt && this.hums.set(gt, Nt)
        }
      }
    }

    function ai(tt, rt) {
      return (tt[0] - rt[0]) ** 2 + (tt[1] - rt[1]) ** 2 + (tt[2] - rt[2]) ** 2
    }
    class si {
      constructor() {
        this.snapshot = {
          fuse: null,
          blast: null
        }, this.listeners = new Set
      }
      Wn(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
        const kt = [tt.baf2BombAt[0], tt.baf2BombAt[1], tt.baf2BombAt[2]],
          St = tt.baf2BombR;
        if (tt.baf2BombBoom) {
          const tt = Math.hypot(rt[0] - kt[0], rt[1] - kt[1], rt[2] - kt[2]);
          this.Fx({
            fuse: null,
            blast: {
              at: kt,
              r: St,
              receivedAt: Bt,
              distance: tt,
              flash: tt <= 3 * St
            }
          })
        } else this.Fx({
          ...this.snapshot,
          fuse: tt.baf2BombMs > 0 ? {
            at: kt,
            r: St,
            endsAt: Bt + tt.baf2BombMs
          } : null
        })
      }
      get() {
        return this.snapshot
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
      dispose() {
        this.listeners.clear(), this.snapshot = {
          fuse: null,
          blast: null
        }
      }
      Fx(tt) {
        this.snapshot = tt;
        for (const rt of this.listeners) rt()
      }
    }
    const Ci = (0, kt.memo)((function(tt) {
      var rt;
      let {
        store: Bt
      } = tt;
      const {
        t: St
      } = (0, iS.B)(), [Nt, gt] = (0, kt.useState)((() => Bt.get())), [Lt, Yt] = (0, kt.useState)((() => performance.now()));
      (0, kt.useEffect)((() => (gt(Bt.get()), Bt.subscribe((() => {
        gt(Bt.get()), Yt(performance.now())
      })))), [Bt]);
      const {
        fuse: Dt,
        blast: dt
      } = Nt;
      (0, kt.useEffect)((() => {
        if (!Dt) return;
        const tt = setInterval((() => {
          Yt(performance.now())
        }), 250);
        return () => {
          clearInterval(tt)
        }
      }), [Dt]);
      const [xt, nt] = (0, kt.useState)(!1);
      (0, kt.useEffect)((() => {
        if (null === dt || void 0 === dt || !dt.flash) return;
        nt(!0);
        const tt = setTimeout((() => {
          nt(!1)
        }), 2500);
        return () => {
          clearTimeout(tt)
        }
      }), [dt]);
      const Ut = Dt ? function(tt, rt) {
        return tt.endsAt <= rt ? 0 : Math.ceil((tt.endsAt - rt) / 1e3)
      }(Dt, Lt) : 0;
      return (0, xN.jsxs)(xN.Fragment, {
        children: [Ut > 0 && (0, xN.jsx)("div", {
          className: "Baf2RxSiren Baf2BombSiren",
          role: "alert",
          children: St("buildAFactory2Game:bombCountdown", {
            amount: String(Ut),
            radius: String(null !== (rt = null === Dt || void 0 === Dt ? void 0 : Dt.r) && void 0 !== rt ? rt : 0)
          })
        }), xt && (0, xN.jsx)("div", {
          className: "Baf2RxBoom Baf2BombFlash"
        })]
      })
    }));

    function Vi(tt) {
      const rt = Math.min(4, Math.max(1, tt / 32));
      return {
        capHeight: Math.min(160, Math.max(40, 5 * tt / 4)),
        capSpread: Math.min(5 * tt / 8, 24 * rt),
        capThick: 6 * rt,
        stemHalfWidth: 3 * rt,
        puffScale: rt
      }
    }
    class Ti {
      constructor() {
        this.held = !1
      }
      hold(tt) {
        tt.getCameraFar() < 1e3 && (tt.setCameraFar(1e3), this.held = !0)
      }
      release(tt) {
        this.held && (this.held = !1, tt.setCameraFar(null))
      }
    }
    const ui = 1 / .6,
      Ji = [.2, .1, .2],
      Ai = [
        ["cannonFire1", 1, .3],
        ["cannonFire2", .8, .25]
      ],
      qi = {
        count: 200,
        fromMs: 0,
        toMs: 2e4,
        life: [8, 10],
        size: [3, 5],
        blend: iL.b.Standard,
        from: [
          [255, 170, 60, .95],
          [255, 120, 40, .9]
        ],
        to: [
          [90, 85, 80, 0],
          [70, 66, 62, 0]
        ],
        gravity: 0
      },
      zi = {
        count: 280,
        fromMs: 2e3,
        toMs: 2e4,
        life: [10, 12],
        size: [7, 11],
        blend: iL.b.Standard,
        from: [
          [255, 190, 110, .9],
          [200, 150, 110, .85]
        ],
        to: [
          [80, 76, 72, 0],
          [60, 58, 56, 0]
        ],
        gravity: .08
      },
      li = {
        count: 100,
        fromMs: 0,
        toMs: 900,
        life: [4, 5.5],
        size: [2, 3.5],
        blend: iL.b.Standard,
        from: [
          [220, 200, 160, .85],
          [200, 180, 140, .8]
        ],
        to: [
          [170, 150, 120, 0],
          [150, 130, 110, 0]
        ],
        gravity: 0
      },
      oi = {
        texture: xi,
        capacity: Math.ceil(120) + 4,
        minLifeTime: 1.62,
        maxLifeTime: 1.7999999999999998,
        minEmitPower: 33.333333333333336,
        maxEmitPower: 33.333333333333336,
        minSize: .6,
        maxSize: 1,
        emitRate: 0,
        colorGradients: [{
          timeFraction: 0,
          minColor: [140, 255, 100, .95],
          maxColor: [90, 255, 120, .9]
        }, {
          timeFraction: 1,
          minColor: [60, 200, 80, 0],
          maxColor: [40, 160, 60, 0]
        }],
        blendMode: iL.b.Add
      };
    class ei {
      constructor(tt) {
        this.store = tt, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new Ti, this.timers = []
      }
      onAfterRender(tt, rt) {
        const Bt = performance.now(),
          kt = 0 === this.lastMs ? 0 : Math.min(Bt - this.lastMs, 250) / 1e3;
        this.lastMs = Bt;
        const {
          fuse: St,
          blast: Nt
        } = this.store.get();
        null !== Nt && Nt !== this.shownBlast && (this.shownBlast = Nt, this.startBlast(tt, rt, Nt, Bt));
        const gt = tt.particlesEnabled();
        null !== St && St.endsAt > Bt && gt ? this.emitBeacon(tt, St, kt, Bt) : this.beaconBudget = 0, null !== this.cloud && (Bt - this.cloud.startMs > 33e3 ? this.disposeCloud(tt) : (this.far.hold(tt), gt && this.emitCloud(tt, kt, Bt)))
      }
      dispose(tt) {
        var rt;
        null === (rt = this.beacon) || void 0 === rt || rt.dispose(), this.beacon = null, this.disposeCloud(tt);
        for (const Bt of this.timers) clearTimeout(Bt);
        this.timers.length = 0
      }
      emitBeacon(tt, rt, Bt, kt) {
        const St = rt.endsAt - kt < 5e3 ? 350 : 1e3,
          Nt = .5 + .5 * Math.sin(2 * Math.PI * kt / St);
        if (this.beaconBudget = Math.min(this.beaconBudget + 40 * Nt * Bt, 4), this.beaconBudget < 1) return;
        const gt = Math.floor(this.beaconBudget);
        this.beaconBudget -= gt;
        const [Lt, Yt, Dt] = rt.at, dt = [Lt + .5, Yt + 1.1, Dt + .5];
        this.beacon ??= tt.createParticles(oi, {
          pos: dt,
          half: Ji
        }), this.beacon.moveTo(dt), this.beacon.emit(gt)
      }
      startBlast(tt, rt, Bt, kt) {
        var St;
        null === (St = this.beacon) || void 0 === St || St.dispose(), this.beacon = null, this.disposeCloud(tt);
        const Nt = (0, UL.isMobile)() ? .5 : 1;
        this.streams = [qi, zi, li].map((tt => {
          const rt = Math.round(tt.count * Nt);
          return {
            spec: tt,
            particles: null,
            rate: rt / ((tt.toMs - tt.fromMs) / 1e3),
            budget: 0,
            left: rt
          }
        })), this.cloud = {
          blast: Bt,
          startMs: kt
        };
        const gt = Math.max(.25, 1 - Bt.distance / (6 * Bt.r)),
          Lt = Bt.distance / 150 * 1e3;
        this.timers.push(setTimeout((() => {
          for (const [Bt, kt, St] of Ai) vi(tt, rt, Bt, gt * kt, St)
        }), Lt))
      }
      emitCloud(tt, rt, Bt) {
        const {
          blast: kt,
          startMs: St
        } = this.cloud, Nt = Bt - St, [gt, Lt, Yt] = kt.at, Dt = Vi(kt.r);
        for (const dt of this.streams) {
          const {
            spec: Bt
          } = dt;
          if (dt.left <= 0 || Nt < Bt.fromMs) continue;
          dt.budget += dt.rate * rt;
          const St = Math.min(Math.floor(dt.budget), dt.left);
          if (St < 1) continue;
          dt.budget -= St, dt.left -= St;
          const xt = dt.particles ??= this.createStream(tt, Bt, kt);
          if (Bt === qi) {
            const tt = Dt.stemHalfWidth;
            xt.moveTo([gt, Lt + 1, Yt], [tt, 1, tt])
          } else if (Bt === zi) {
            const tt = Dt.capSpread * Math.min(1, (Nt - Bt.fromMs) / 3e3),
              rt = Math.sqrt(Math.random()),
              kt = 2 * Math.random() * Math.PI,
              St = Math.cos(kt) * rt,
              dt = Math.sin(kt) * rt,
              nt = gt + St * tt,
              Ut = Yt + dt * tt,
              Mt = Dt.capThick,
              it = Lt + Dt.capHeight + Mt * (1 - rt * rt) * 2;
            xt.setDirections([.7 * St, .05, .7 * dt], [St, .2, dt]), xt.moveTo([nt, it, Ut], [Mt, Mt, Mt])
          } else {
            this.ringAngle += 2.39996;
            const tt = Math.cos(this.ringAngle),
              rt = Math.sin(this.ringAngle);
            xt.setDirections([tt, .05, rt], [tt, .1, rt]), xt.moveTo([gt + 2 * tt, Lt + .5, Yt + 2 * rt], [0, .5, 0])
          }
          xt.emit(St)
        }
      }
      createStream(tt, rt, Bt) {
        const {
          r: kt
        } = Bt, St = Math.max(rt.life[0], kt / 25), Nt = rt === li ? [.9 * St, St] : rt.life, gt = Vi(kt), Lt = rt === li ? 1 : gt.puffScale, Yt = {
          texture: xi,
          capacity: rt.count + 4,
          minLifeTime: Nt[0] / ui,
          maxLifeTime: Nt[1] / ui,
          minSize: rt.size[0] * Lt,
          maxSize: rt.size[1] * Lt,
          minEmitPower: 0,
          maxEmitPower: 0,
          emitRate: 0,
          gravity: [0, rt.gravity * ui * ui, 0],
          colorGradients: [{
            timeFraction: 0,
            minColor: rt.from[0],
            maxColor: rt.from[1]
          }, {
            timeFraction: .6,
            minColor: Hi(rt.from[0], rt.to[0]),
            maxColor: Hi(rt.from[1], rt.to[1])
          }, {
            timeFraction: 1,
            minColor: rt.to[0],
            maxColor: rt.to[1]
          }],
          blendMode: rt.blend
        };
        if (rt === qi) {
          const tt = gt.capHeight / ((Nt[0] + Nt[1]) / 2);
          Yt.minEmitPower = .9 * tt * ui, Yt.maxEmitPower = 1.05 * tt * ui, Yt.dir1 = [-.1, 1, -.1], Yt.dir2 = [.1, 1, .1]
        } else rt === zi ? (Yt.minEmitPower = 1.2, Yt.maxEmitPower = 2, Yt.dir1 = [-1, .05, -1], Yt.dir2 = [1, .2, 1]) : (Yt.minEmitPower = 39.583333333333336, Yt.maxEmitPower = 41.66666666666667, Yt.dir1 = [1, 0, 0], Yt.dir2 = [1, 0, 0]);
        return tt.createParticles(Yt, {
          pos: Bt.at
        })
      }
      disposeCloud(tt) {
        for (const Bt of this.streams) {
          var rt;
          null === (rt = Bt.particles) || void 0 === rt || rt.dispose()
        }
        this.streams = [], this.cloud = null, this.far.release(tt)
      }
    }

    function Hi(tt, rt) {
      return [(tt[0] + rt[0]) / 2, (tt[1] + rt[1]) / 2, (tt[2] + rt[2]) / 2, .75 * tt[3]]
    }

    function vi(tt, rt, Bt, kt, St) {
      try {
        tt.playSound(rt, Bt, kt, St)
      } catch (Nt) {
        console.error(Nt)
      }
    }
    const Ii = {
        capacity: 720,
        perS: 100
      },
      Gi = {
        capacity: 320,
        perS: 44
      };
    class Ri {
      constructor() {
        this.zone = null, this.endsAt = 0
      }
      start(tt, rt) {
        this.zone = {
          centre: [...tt.centre],
          r: tt.r,
          band: tt.band ? [tt.band[0], tt.band[1]] : void 0
        }, this.endsAt = rt
      }
      stop() {
        this.zone = null
      }
      Wn(tt, rt) {
        const {
          baf2FalloutMs: Bt,
          baf2FalloutAt: kt,
          baf2FalloutR: St,
          baf2FalloutY: Nt
        } = tt;
        Bt > 0 && kt && void 0 !== St ? this.start({
          centre: kt,
          r: St,
          band: Nt
        }, rt + Bt) : this.stop()
      }
      perS(tt, rt, Bt) {
        const kt = this.zone;
        if (!kt) return 0;
        const St = this.endsAt - tt;
        return St <= 0 ? (this.zone = null, 0) : kt.band && (rt[1] < kt.band[0] || rt[1] > kt.band[1]) || Math.hypot(rt[0] - kt.centre[0], rt[2] - kt.centre[2]) > kt.r ? 0 : Bt.perS * Math.min(1, St / 5e3)
      }
    }
    const Ei = [5, 7],
      tW = [24, 8, 24],
      rW = .5,
      BW = 1 / .6,
      kW = [{
        rgba: [150, 150, 140, .85],
        share: .7
      }, {
        rgba: [120, 225, 90, .9],
        share: .3
      }];
    class SW {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, UL.isMobile)();
        this.state = new Ri, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(tt) {
          return tt ? Gi : Ii
        }(tt)
      }
      startFallout(tt, rt) {
        this.state.start(tt, rt)
      }
      stopFallout() {
        this.state.stop()
      }
      Wn(tt) {
        this.state.Wn(tt, performance.now())
      }
      onAfterRender(tt, rt) {
        var Bt;
        const kt = performance.now(),
          St = 0 === this.lastMs ? 0 : Math.min(kt - this.lastMs, 250) / 1e3;
        this.lastMs = kt;
        const Nt = this.state.perS(kt, rt, this.tier);
        if (Nt <= 0 || !tt.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + Nt * St, Nt / 4);
        const gt = Math.floor(this.budget);
        if (gt < 1) return;
        this.budget -= gt;
        const Lt = this.at;
        Lt[0] = rt[0], Lt[1] = rt[1] + 12, Lt[2] = rt[2];
        const Yt = null !== (Bt = this.systems) && void 0 !== Bt ? Bt : this.create(tt, Lt),
          Dt = this.amounts;
        Dt[0] = 0, Dt[1] = 0;
        for (let dt = 0; dt < gt; dt++) Dt[Math.random() < .3 ? 1 : 0]++;
        for (let dt = 0; dt < Yt.length; dt++) Dt[dt] > 0 && (Yt[dt].moveTo(Lt, tW), Yt[dt].emit(Dt[dt]))
      }
      dispose() {
        for (const rt of null !== (tt = this.systems) && void 0 !== tt ? tt : []) {
          var tt;
          rt.dispose()
        }
        this.systems = null, this.state.stop()
      }
      create(tt, rt) {
        return this.systems = kW.map((Bt => {
          let {
            rgba: [kt, St, Nt, gt],
            share: Lt
          } = Bt;
          const Yt = {
            texture: "square_particle",
            capacity: Math.ceil(this.tier.capacity * Lt),
            minLifeTime: Ei[0] / BW,
            maxLifeTime: Ei[1] / BW,
            minEmitPower: 1.3333333333333335,
            maxEmitPower: 1.3333333333333335,
            minSize: .16,
            maxSize: .36,
            emitRate: 0,
            gravity: [0, 0, 0],
            dir1: [-.5, -1, -.5],
            dir2: [rW, -1, rW],
            colorGradients: [{
              timeFraction: 0,
              minColor: [kt, St, Nt, 0]
            }, {
              timeFraction: .15,
              minColor: [kt, St, Nt, gt]
            }, {
              timeFraction: .8,
              minColor: [kt, St, Nt, gt]
            }, {
              timeFraction: 1,
              minColor: [kt, St, Nt, 0]
            }],
            blendMode: iL.b.Standard
          };
          return tt.createParticles(Yt, {
            pos: rt,
            half: tW
          })
        })), this.systems
      }
    }
    const NW = {
      1: [0, 0, 1],
      2: [1, 0, 0],
      3: [0, 0, -1],
      4: [-1, 0, 0]
    };

    function gW(tt) {
      const rt = /\|rot(\d)/.exec(tt);
      return NW[rt ? Number(rt[1]) : 1]
    }
    var LW = Bt(463),
      YW = Bt(65378);
    const DW = new Set(LW.g);

    function dW(tt) {
      if (-2 !== tt.count) return null;
      const rt = Rt(tt.item);
      return null !== rt && DW.has(rt) ? rt : null
    }

    function xW(tt) {
      const {
        width: rt,
        height: Bt
      } = (0, YW.d)(tt).hitBoxDimensions;
      return .55 / Math.max(rt, Bt)
    }

    function nW(tt, rt, Bt) {
      if (!Bt) return !1;
      const kt = tt[0] + .5 - rt[0],
        St = tt[1] + .5 - rt[1],
        Nt = tt[2] + .5 - rt[2];
      return kt * kt + St * St + Nt * Nt <= 576
    }

    function UW(tt, rt) {
      return Math.atan2(tt[0], tt[2]) + Math.PI + rt
    }

    function MW(tt, rt) {
      const Bt = 2 * Math.PI;
      return (tt + Bt * rt / 1e4) % Bt
    }
    class iW {
      constructor(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.labels = tt, this.now = rt, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = tt.subscribe((() => {
          this.sync()
        }))
      }
      onAfterRender(tt, rt) {
        if (0 === this.farms.size) return;
        const Bt = this.now(),
          kt = Number.isNaN(this.frameMs) ? 0 : Math.min(Bt - this.frameMs, 100);
        this.frameMs = Bt, Bt - this.checkedMs >= 1e3 && (this.checkedMs = Bt, this.check(tt, rt));
        for (const St of this.farms.values()) St.shown && St.running && null !== St.model && kt > 0 && (St.spin = MW(St.spin, kt), St.model.setPose(St.feet, UW(St.front, St.spin)))
      }
      dispose() {
        this.unsubscribe();
        for (const tt of this.farms.values()) this.drop(tt);
        this.farms.clear()
      }
      sync() {
        const tt = new Set;
        for (const rt of this.labels.list()) {
          const Bt = dW(rt);
          if (null === Bt) continue;
          tt.add(rt.key);
          const kt = this.farms.get(rt.key);
          if ((null === kt || void 0 === kt ? void 0 : kt.mob) === Bt) continue;
          kt && this.drop(kt);
          const [St, Nt, gt] = rt.pos;
          this.farms.set(rt.key, {
            pos: rt.pos,
            feet: [St + .5, Nt + 1, gt + .5],
            mob: Bt,
            model: null,
            shown: !1,
            running: !1,
            front: [0, 0, 1],
            spin: 0
          })
        }
        for (const [rt, Bt] of this.farms) tt.has(rt) || (this.drop(Bt), this.farms.delete(rt));
        this.checkedMs = -1 / 0
      }
      check(tt, rt) {
        for (const Bt of this.farms.values()) {
          const [kt, St, Nt] = Bt.pos, gt = fM(tt, Bt.pos);
          null !== gt && QB(gt) === lt && nW(Bt.pos, rt, "Air" === fM(tt, [kt, St + 1, Nt])) ? (Bt.running = gt.endsWith("|Running"), Bt.front = gW(gt), null === Bt.model && (Bt.model = tt.createMobModel(Bt.mob, xW(Bt.mob)), null === Bt.model) || (Bt.model.setPose(Bt.feet, UW(Bt.front, Bt.spin)), Bt.shown || (Bt.model.setVisible(!0), Bt.shown = !0))) : (Bt.shown && null !== Bt.model && Bt.model.setVisible(!1), Bt.shown = !1)
        }
      }
      drop(tt) {
        var rt;
        null === (rt = tt.model) || void 0 === rt || rt.dispose(), tt.model = null, tt.shown = !1
      }
    }
    class WW {
      constructor() {
        this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
      }
      onBeams(tt) {
        var rt;
        this.island = tt.baf2ColIsland, this.islandSite = (rt = tt.baf2ColSite) && 8 === rt.length ? {
          spawnXZ: [rt[0], rt[1]],
          coreXZ: [rt[2], rt[3]],
          minXZ: [rt[4], rt[5]],
          maxXZ: [rt[6], rt[7]]
        } : null, this.views = tt.baf2ColList.map((tt => ({
          entry: xr(tt)
        }))), this.beamsVersion++, this.emit()
      }
      onStatus(tt) {
        this.status = tt, this.emit()
      }
      onOpen(tt) {
        this.openHeld = tt
      }
      heldAtOpen() {
        return this.openHeld
      }
      site() {
        return this.islandSite
      }
      colliders() {
        return this.views
      }
      entries() {
        return this.views.map((tt => tt.entry))
      }
      entryAtRoot(tt) {
        var rt;
        return null === (rt = this.views.find((rt => {
          let {
            entry: Bt
          } = rt;
          return Bt.focus[0] === tt[0] && Bt.focus[1] === tt[1] + 1 && Bt.focus[2] === tt[2]
        }))) || void 0 === rt ? void 0 : rt.entry
      }
      getStatus() {
        return this.status
      }
      version() {
        return this.beamsVersion
      }
      lookLine(tt, rt) {
        return fY(this.entries(), tt, rt)
      }
      lookSource() {
        return {
          handles: tt => kk(tt) >= 0 || Sk(tt),
          line: (tt, rt) => this.lookLine(tt, rt),
          version: () => this.beamsVersion
        }
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
      dispose() {
        this.listeners.clear(), this.island = null, this.views = [], this.status = null, this.openHeld = null
      }
      emit() {
        for (const tt of this.listeners) tt()
      }
    }
    const fW = {
      positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((tt => tt / 2)),
      indices: [0, 4, 8, 12, 16, 20].flatMap((tt => [tt, tt + 1, tt + 2, tt, tt + 2, tt + 3]))
    };

    function KW(tt, rt, Bt, kt, St, Nt, gt) {
      let Lt = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      const Yt = Math.cos(Lt),
        Dt = Math.sin(Lt),
        dt = tt.positions.length / 3,
        {
          positions: xt,
          indices: nt
        } = fW;
      for (let Ut = 0; Ut < xt.length; Ut += 3) {
        const Lt = xt[Ut] * St,
          dt = xt[Ut + 2] * gt;
        tt.positions.push(rt + Lt * Yt + dt * Dt, Bt + xt[Ut + 1] * Nt, kt - Lt * Dt + dt * Yt)
      }
      for (const Ut of nt) tt.indices.push(dt + Ut)
    }

    function ZW(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return rt < 1 ? {
        rgb: tt,
        alpha: rt
      } : {
        rgb: tt,
        alpha: 1,
        opaque: !0
      }
    }
    class XW {
      constructor(tt, rt) {
        this.style = tt, this.perSource = rt, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
      }
      setSources(tt) {
        this.sources = tt, 0 === tt.length && (this.budget = 0)
      }
      kn(tt, rt, Bt) {
        const kt = this.sources.length;
        if (0 !== kt) {
          var St, Nt;
          this.budget = Math.min(this.budget + (St = kt, Nt = this.perSource, Math.min(St * Nt, FY) * rt), 2);
          for (let rt = 0; rt < kt && this.budget >= 1; rt++) {
            const rt = this.sources[this.cursor % kt];
            this.cursor = (this.cursor + 1) % kt;
            if (!(Math.max(Math.abs(rt.x - Bt[0]), Math.abs(rt.y - Bt[1]), Math.abs(rt.z - Bt[2])) > 32)) return this.puff(tt, rt), void this.budget--
          }
        }
      }
      dispose() {
        var tt;
        null === (tt = this.particles) || void 0 === tt || tt.dispose(), this.particles = null, this.sources = []
      }
      puff(tt, rt) {
        let {
          x: Bt,
          y: kt,
          z: St,
          h: Nt,
          faces: gt
        } = rt;
        const Lt = function(tt, rt, Bt, kt, St) {
            const [Nt, gt, Lt] = St[Math.floor(Math.random() * St.length)], Yt = .04, Dt = (tt, rt, Bt) => tt > 0 ? rt + Bt + Yt : tt < 0 ? rt - Yt : rt + .1, dt = (tt, rt, Bt) => tt > 0 ? rt + Bt + Yt : tt < 0 ? rt - Yt : rt + Bt - .1, xt = [Dt(Nt, tt, 1), Dt(gt, rt, kt), Dt(Lt, Bt, 1)], nt = [dt(Nt, tt, 1), dt(gt, rt, kt), dt(Lt, Bt, 1)];
            return {
              pos: [(xt[0] + nt[0]) / 2, (xt[1] + nt[1]) / 2, (xt[2] + nt[2]) / 2],
              half: [(nt[0] - xt[0]) / 2, (nt[1] - xt[1]) / 2, (nt[2] - xt[2]) / 2],
              out: [Nt, gt, Lt]
            }
          }(Bt, kt, St, Nt, gt),
          {
            style: Yt
          } = this,
          Dt = this.particles ??= tt.createParticles(Ui(Yt, Math.ceil(Yt.count * FY * Yt.life[1]) + 4), Lt);
        Dt.moveTo(Lt.pos, Lt.half);
        const [dt, xt, nt] = Lt.out, Ut = Yt.spread;
        Dt.setDirections([dt - Ut, .6 + xt, nt - Ut], [dt + Ut, 1 + xt, nt + Ut]), Dt.emit(Yt.count)
      }
    }
    const QW = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0]
    ];
    class wW {
      constructor() {
        this.green = new XW(aY.green, mY), this.pink = new XW(aY.pink, yY), this.colliders = [], this.lastMs = 0
      }
      setSources(tt) {
        this.colliders = tt;
        const rt = [],
          Bt = [];
        for (const kt of tt) {
          const [tt, St, Nt] = kt.focus;
          rt.push({
            x: tt,
            y: St - 1,
            z: Nt,
            h: 2,
            faces: QW
          });
          for (let rt = 0; rt < 4; rt++) {
            if (!kt.live[rt]) continue;
            const [tt, St, Nt] = Lk(kt.focus, rt, GB.LASER_D), [gt, , Lt] = gk[rt], Yt = QW.filter((tt => tt[0] !== gt || tt[2] !== Lt || 0 !== tt[1]));
            Bt.push({
              x: tt,
              y: St,
              z: Nt,
              h: 1,
              faces: Yt
            })
          }
        }
        this.green.setSources(rt), this.pink.setSources(Bt)
      }
      onAfterRender(tt) {
        const rt = performance.now(),
          Bt = 0 === this.lastMs ? 0 : Math.min(rt - this.lastMs, 250) / 1e3;
        if (this.lastMs = rt, 0 === this.colliders.length || !tt.particlesEnabled()) return;
        const kt = tt.getCameraPosition();
        this.green.kn(tt, Bt, kt), this.pink.kn(tt, Bt, kt)
      }
      dispose() {
        this.green.dispose(), this.pink.dispose(), this.colliders = []
      }
    }
    const hW = 1.04,
      OW = ZW([1, 120 / 255, 220 / 255]),
      jW = ZW([1, .25, .25], .35);
    class PW {
      constructor(tt) {
        this.store = tt, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new wW
      }
      onAfterRender(tt) {
        this.store.version() !== this.builtVersion && this.rebuild(tt);
        const rt = performance.now();
        for (const Bt of this.beams) {
          const kt = 1 + .35 * Math.sin(rt / 700 * Math.PI * 2 + Bt.phase);
          tt.setGameMesh(Bt.mesh, {
            scale: [Bt.alongX ? 1 : kt, kt, Bt.alongX ? kt : 1]
          })
        }
        this.glow.onAfterRender(tt)
      }
      dispose(tt) {
        this.clear(tt), this.glow.dispose(), this.builtVersion = -1
      }
      rebuild(tt) {
        this.clear(tt), this.builtVersion = this.store.version();
        const rt = [];
        for (const {
            entry: Bt
          }
          of this.store.colliders()) Bt.on && Bt.live.some(Boolean) && (this.addBeams(tt, Bt), rt.push(Bt)), Bt.blockers.length > 0 && this.addMarkers(tt, Bt);
        this.glow.setSources(rt)
      }
      addBeams(tt, rt) {
        const [Bt, kt, St] = rt.focus, Nt = bY - .25, gt = (.25 + bY) / 2;
        for (let Lt = 0; Lt < 4; Lt++) {
          if (!rt.live[Lt]) continue;
          const [Yt, , Dt] = gk[Lt], dt = 0 !== Yt, xt = {
            positions: [],
            indices: []
          };
          KW(xt, 0, 0, 0, dt ? Nt : .2, .2, dt ? .2 : Nt);
          const nt = [Bt + .5 + Yt * gt, kt + .5, St + .5 + Dt * gt],
            Ut = tt.createGameMesh(xt, OW, nt);
          this.meshes.push(Ut), this.beams.push({
            mesh: Ut,
            alongX: dt,
            phase: Lt * Math.PI / 2
          })
        }
      }
      addMarkers(tt, rt) {
        const Bt = rt.blockers[0],
          kt = {
            positions: [],
            indices: []
          };
        for (const [St, Nt, gt] of rt.blockers) KW(kt, St - Bt[0] + .5, Nt - Bt[1] + .5, gt - Bt[2] + .5, hW, hW, hW);
        this.meshes.push(tt.createGameMesh(kt, jW, Bt))
      }
      clear(tt) {
        for (const rt of this.meshes) tt.disposeGameMesh(rt);
        this.meshes = [], this.beams = []
      }
    }
    const cW = [.56, .83, 1],
      bW = [1, .73, .08],
      mW = [1, .25, .25],
      yW = [.85, .85, .85],
      FW = [.3, .45, .6];

    function pW(tt, rt, Bt, kt) {
      let St = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
        Nt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
      const gt = St / 2,
        Lt = St + Nt;
      for (const Yt of [-gt, gt])
        for (const St of [-gt, gt]) KW(tt, rt, Bt + Yt, kt + St, Lt, Nt, Nt), KW(tt, rt + Yt, Bt, kt + St, Nt, Lt, Nt), KW(tt, rt + Yt, Bt + St, kt, Nt, Nt, Lt)
    }

    function aW(tt) {
      return rt => tt.isBlockInLoadedChunk(rt[0], rt[1], rt[2]) && 0 === tt.getBlockId(rt[0], rt[1], rt[2])
    }

    function sW(tt) {
      return tt.map((tt => {
        let {
          free: rt,
          blocked: Bt,
          gaps: kt,
          supports: St
        } = tt;
        return `${rt.join(";")}|${Bt.join(";")}|${kt.join(";")}|${St.join(";")}`
      })).join("/")
    }

    function CW(tt, rt, Bt) {
      let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
        St = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
      const Nt = rt[0],
        gt = {
          positions: [],
          indices: []
        };
      for (const [Lt, Yt, Dt] of rt) pW(gt, Lt - Nt[0] + .5, Yt - Nt[1] + .5, Dt - Nt[2] + .5, kt, St);
      return tt.createGameMesh(gt, Bt, Nt)
    }
    class VW {
      constructor(tt) {
        this.store = tt, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(tt, rt, Bt) {
        var kt;
        const St = null === (kt = tt.gJ(rt)) || void 0 === kt ? void 0 : kt.name;
        if (St !== EB && St !== RB) return void("" !== this.shownKey && this.show(tt, "", []));
        const Nt = performance.now();
        if (Nt - this.lastCheckMs >= 200 && (this.lastCheckMs = Nt, St === EB ? this.check(tt, Bt) : this.preview(tt, Bt)), this.pulses.length > 0) {
          const rt = 1 + .12 * Math.sin(Nt / 1e3 * 1.25 * Math.PI * 2),
            Bt = [rt, rt, rt];
          for (const kt of this.pulses) tt.setGameMesh(kt, {
            scale: Bt
          })
        }
      }
      dispose(tt) {
        this.clear(tt), this.shownKey = ""
      }
      check(tt, rt) {
        const Bt = aW(tt),
          kt = [];
        for (const {
            entry: Nt
          }
          of this.store.colliders()) {
          Nt.focus.every(((tt, Bt) => Math.abs(tt + .5 - rt[Bt]) <= GB.GHOST_REACH)) && kt.push(cY(Nt, Bt))
        }
        const St = sW(kt);
        St !== this.shownKey && this.show(tt, St, kt)
      }
      preview(tt, rt) {
        const Bt = tt.getTargetedBlock(),
          kt = Bt ? [Bt.vF[0], Bt.vF[1], Bt.vF[2]] : null,
          St = null !== kt && kt.every(((tt, Bt) => Math.abs(tt + .5 - rt[Bt]) <= 8)),
          Nt = this.store.site(),
          gt = St && Nt ? function(tt, rt, Bt) {
            const kt = Nk(tt);
            if (!kt.every(rt)) return null;
            const St = dk(tt, Bt);
            return {
              column: kt,
              spots: cY({
                focus: kt[1],
                lasers: [!1, !1, !1, !1],
                open: St,
                live: [!1, !1, !1, !1],
                on: !1,
                state: "noLasers",
                blockers: []
              }, rt),
              fits: St.filter(Boolean).length >= GB.MIN_SPOTS
            }
          }(kt, aW(tt), Nt) : null,
          Lt = gt ? [gt.spots] : [],
          Yt = gt ? `preview ${kt.join(",")}|${gt.fits}|${sW(Lt)}` : "";
        var Dt, dt;
        Yt !== this.shownKey && this.show(tt, Yt, Lt, null !== (Dt = null === gt || void 0 === gt ? void 0 : gt.column) && void 0 !== Dt ? Dt : [], null === (dt = null === gt || void 0 === gt ? void 0 : gt.fits) || void 0 === dt || dt)
      }
      show(tt, rt, Bt) {
        let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          St = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        this.clear(tt), this.shownKey = rt, kt.length > 0 && this.meshes.push(CW(tt, kt, ZW(St ? yW : mW)));
        for (const {
            free: Nt,
            blocked: gt,
            gaps: Lt,
            supports: Yt
          }
          of Bt) {
          for (const [rt, Bt, kt] of Nt) {
            const St = {
              positions: [],
              indices: []
            };
            pW(St, 0, 0, 0);
            const Nt = tt.createGameMesh(St, ZW(cW), [rt + .5, Bt + .5, kt + .5]);
            this.meshes.push(Nt), this.pulses.push(Nt)
          }
          gt.length > 0 && this.meshes.push(CW(tt, gt, ZW(bW))), Lt.length > 0 && this.meshes.push(CW(tt, Lt, ZW(mW), 1.06, .07)), Yt.length > 0 && this.meshes.push(CW(tt, Yt, ZW(FW)))
        }
      }
      clear(tt) {
        for (const rt of this.meshes) tt.disposeGameMesh(rt);
        this.meshes = [], this.pulses = []
      }
    }
    class TW {
      constructor() {
        this.stored = new Map, this.held = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
      }
      apply(tt) {
        if (!tt.baf2TermOpen) return !1;
        tt.baf2TermReset && (this.stored.clear(), this.pending = []);
        for (const [rt, Bt] of tt.baf2TermItems) Bt > 0 ? this.stored.set(rt, Bt) : this.stored.delete(rt);
        if (tt.baf2TermHeld && (this.held = new Map(tt.baf2TermHeld)), this.pending = this.pending.filter((rt => rt.seq > tt.baf2TermAcked)), this.silos = tt.baf2TermSilos, this.readOnly = tt.baf2TermReadOnly, this.pocket = !0 === tt.baf2TermPocket, tt.baf2TermReset) this.resort();
        else {
          const tt = new Set(this.order);
          for (const rt of this.stored.keys()) tt.has(rt) || this.order.push(rt)
        }
        return this.changed(), !0
      }
      resort() {
        this.order = [...this.stored.keys()].sort(((tt, rt) => this.amount(rt) - this.amount(tt) || tt.localeCompare(rt))), this.changed()
      }
      take(tt, rt) {
        const Bt = Yr(tt, this.amount(rt));
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: rt,
          amount: Bt,
          put: !1
        }), this.recents = [rt, ...this.recents.filter((tt => tt !== rt))].slice(0, 6), this.changed(), {
          baf2TerminalAction: "takeOut",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: tt,
          baf2TerminalItem: rt
        }
      }
      put(tt, rt) {
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: rt,
          amount: Yr(tt, this.heldAmount(rt)),
          put: !0
        }), this.changed(), {
          baf2TerminalAction: "put",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: tt,
          baf2TerminalItem: rt
        }
      }
      putAll() {
        this.seq++;
        for (const tt of this.heldItems()) this.pending.push({
          seq: this.seq,
          item: tt,
          amount: this.heldAmount(tt),
          put: !0
        });
        return this.changed(), {
          baf2TerminalAction: "putAll",
          baf2TerminalSeq: this.seq
        }
      }
      amount(tt) {
        var rt;
        let Bt = null !== (rt = this.stored.get(tt)) && void 0 !== rt ? rt : 0;
        for (const kt of this.pending) kt.item === tt && (Bt += kt.put ? kt.amount : -kt.amount);
        return Math.max(0, Bt)
      }
      heldAmount(tt) {
        var rt;
        let Bt = null !== (rt = this.held.get(tt)) && void 0 !== rt ? rt : 0;
        for (const kt of this.pending) kt.put && kt.item === tt && (Bt -= kt.amount);
        return Math.max(0, Bt)
      }
      heldItems() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this.order.filter((rt => rt === tt || this.heldAmount(rt) > 0))
      }
      items() {
        return this.order.filter((tt => this.amount(tt) > 0))
      }
      recent() {
        return this.recents.filter((tt => this.amount(tt) > 0))
      }
      siloCount() {
        return this.silos
      }
      isReadOnly() {
        return this.readOnly
      }
      isPocket() {
        return this.pocket
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
      changed() {
        this.version++;
        for (const tt of this.listeners) tt()
      }
    }
    var uW = Bt(65383);
    const JW = {
      isBlock: tt => void 0 !== ct.k[tt],
      harvestType: tt => {
        var rt;
        return null === (rt = ct.k[tt]) || void 0 === rt ? void 0 : rt.harvestType
      },
      harvestLevel: tt => {
        var rt;
        return null === (rt = ct.k[tt]) || void 0 === rt ? void 0 : rt.harvestLevel
      },
      dropsNothing: tt => {
        var rt;
        return null === (null === (rt = ct.k[tt]) || void 0 === rt ? void 0 : rt.drops)
      },
      displayName: tt => {
        var rt;
        return null === (rt = Fg.f[tt]) || void 0 === rt ? void 0 : rt.displayName
      },
      description: tt => {
        var rt;
        return null === (rt = Fg.f[tt]) || void 0 === rt ? void 0 : rt.description
      },
      harvests: tt => {
        var rt;
        return null === (rt = Fg.f[tt]) || void 0 === rt ? void 0 : rt.harvests
      },
      level: tt => {
        var rt;
        return null === (rt = Fg.f[tt]) || void 0 === rt ? void 0 : rt.level
      }
    };

    function AW(tt, rt, Bt) {
      return function(tt, rt, Bt, kt) {
        var St, Nt;
        const gt = rt.split("|")[0],
          Lt = tt.isBlock(rt) ? rt : tt.isBlock(gt) ? gt : null;
        if (null === Lt || "rock" !== tt.harvestType(Lt) || tt.dropsNothing(Lt) && !Pk.has(gt)) return null;
        const Yt = Bt && "rock" === tt.harvests(Bt) ? null !== (St = tt.level(Bt)) && void 0 !== St ? St : 0 : null,
          Dt = null !== (Nt = null !== kt && void 0 !== kt ? kt : tt.harvestLevel(Lt)) && void 0 !== Nt ? Nt : 0;
        return (null !== Yt ? Dt <= Yt : 0 === tt.harvestLevel(Lt)) ? null : fk(tt, Dt)
      }(JW, tt, rt, Bt)
    }

    function qW(tt, rt) {
      return function(tt, rt, Bt) {
        if (rt === Wk[0]) return [(0, zt.$c)({
          translationKey: "buildAFactory2Game:toolNeededAny"
        }, zt.w.whiteUiText)];
        const kt = Bt.split("|")[0],
          St = tt.isBlock(kt) ? tt.displayName(kt) : void 0,
          Nt = "string" === typeof St ? St : St && "translationKey" in St ? `$t(${St.translationKey})` : kt;
        return [(0, zt.$c)({
          translationKey: "buildAFactory2Game:toolNeeded",
          params: {
            block: Nt
          }
        }, zt.w.whiteUiText), (0, zt.$c)({
          translationKey: `item:${(0,zt.md)(rt)}`
        }, zt.w.yellowUiText)]
      }(JW, tt, rt)
    }
    const zW = "buildAFactory2Game:";
    const lW = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function oW(tt) {
      return tt.endsWith(" Ore")
    }
    const eW = {
        mode: null,
        detail: null,
        next: null,
        nextState: null
      },
      HW = [],
      vW = {
        info: null,
        visible: !1,
        tool: null,
        live: null,
        wrench: eW,
        plan: null,
        atomic: HW
      },
      IW = "buildAFactory2Game:",
      GW = new Set(["Splitter", "Sorting Gate"]),
      RW = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
    class EW {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
          Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
        this.live = tt, this.planAt = rt, this.tierOf = Bt, this.Id = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.held = null, this.express = !1, this.crouching = !1, this.tier = null, this.snapshot = vW, this.rowsByKey = new Map, this.byRootId = new Map, this.listeners = new Set, this.livePos = [NaN, NaN, NaN], this.liveVersion = -1, this.targetsLive = !1, this.planPos = "", this.planMs = -1 / 0, this.plan = null
      }
      onAfterRender(tt, rt, Bt) {
        var kt, St, Nt;
        let gt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const Lt = null !== (kt = null === (St = tt.gJ(rt)) || void 0 === St ? void 0 : St.name) && void 0 !== kt ? kt : null,
          Yt = tt.isPlayerCrouching(rt),
          Dt = 0 === Bt ? null : this.resolve(tt, Bt),
          dt = null !== Dt && null !== gt && GW.has(Dt.rootName) && function(tt, rt) {
            return RW.some((Bt => {
              let [kt, St] = Bt;
              const Nt = tt.getBlockId(rt[0] + kt, rt[1], rt[2] + St);
              return 0 !== Nt && "Express Belt" === tt.getMetaInfo(Nt).rootName
            }))
          }(tt, gt),
          xt = this.updatePlan(0 === Bt ? null : gt),
          nt = this.tierOf(),
          Ut = null === gt ? null : (0, uW.c)(Bt),
          Mt = null !== Ut && null !== gt && (0, uW.d)(function(tt) {
            return (rt, Bt, kt) => tt.getBlockId(rt, Bt, kt)
          }(tt), gt[0], gt[1], gt[2], Ut),
          it = this.readAfloat(tt, Bt, gt);
        if (Bt === this.Id && Mt === this.missesMaker && it === this.afloat && Lt === this.held && Yt === this.crouching && dt === this.express && nt === this.tier && !xt && (!this.targetsLive || !this.liveMoved(gt))) return;
        this.Id = Bt, this.missesMaker = Mt, this.afloat = it, this.held = Lt, this.crouching = Yt, this.express = dt;
        const Wt = dt && Dt ? function(tt) {
          if (null === tt.info) return null;
          return tt.express ??= {
            ...tt.info,
            detail: `${IW}lookKeepsUpExpress`,
            detailItem: null
          }, tt.express
        }(Dt) : null !== Dt && Mt && null !== Ut ? this.besideMaker(Dt, Bt, Ut) : null !== Dt && it ? this.hanging(Dt) : null !== (Nt = null === Dt || void 0 === Dt ? void 0 : Dt.info) && void 0 !== Nt ? Nt : null;
        this.tier = nt;
        const ft = Dt && Wt ? function(tt, rt) {
          var Bt, kt;
          const St = ct.k[tt];
          if (!tt.endsWith(" Ore") || "rock" !== (null === St || void 0 === St ? void 0 : St.harvestType) || 0 === St.harvestLevel) return null;
          const Nt = null !== (Bt = St.harvestLevel) && void 0 !== Bt ? Bt : 0,
            gt = rt ? Fg.f[rt] : void 0;
          if ("rock" === (null === gt || void 0 === gt ? void 0 : gt.harvests) && (null !== (kt = gt.level) && void 0 !== kt ? kt : 0) >= Nt) return null;
          const Lt = (Yt = Nt, fk(JW, Yt));
          var Yt;
          if (null === Lt) return null;
          const Dt = (0, lS.e)(Lt),
            dt = /^[AEIOU]/.test(Lt) ? "An" : "";
          if ("rock" === (null === gt || void 0 === gt ? void 0 : gt.harvests) && rt) return {
            key: `${IW}lookToolTooWeak${dt}`,
            held: (0, lS.e)(rt),
            needed: Dt
          };
          return {
            key: Lt === Wk[0] ? `${IW}lookNeedAnyPickaxe` : `${IW}lookNeedPickaxe${dt}`,
            held: null,
            needed: Dt
          }
        }(Dt.rootName, Lt) : null;
        this.targetsLive = !0 === (null === Dt || void 0 === Dt ? void 0 : Dt.live) && null !== gt;
        let Kt = null;
        this.targetsLive && Dt && gt && this.live && (this.livePos[0] = gt[0], this.livePos[1] = gt[1], this.livePos[2] = gt[2], this.liveVersion = this.live.version(), Kt = this.live.line(Dt.rootName, gt));
        const Zt = null === Wt ? eW : function(tt, rt, Bt) {
            const kt = function(tt, rt, Bt) {
              const kt = hB(tt);
              if (null === kt) return null;
              const St = `${zW}lookPortMode_${kt}`,
                Nt = mk(rt);
              if (Nt && Bt) return {
                mode: null,
                detail: St,
                next: `${zW}lookWrenchPickUp`,
                nextState: null
              };
              const gt = OB(tt),
                Lt = null === gt ? null : hB(gt);
              return null === Lt ? {
                mode: null,
                detail: St,
                next: null,
                nextState: null
              } : {
                mode: null,
                detail: St,
                next: Nt ? `${zW}lookWrenchNext` : `${zW}lookPortWrench`,
                nextState: `${zW}lookPortState_${Lt}`
              }
            }(tt, rt, Bt);
            if (null !== kt) return kt;
            const St = lk(tt, rt, Bt);
            return null === St.mode && null === St.next ? eW : St
          }(tt.blockIdToBlockName(Bt), Lt, Yt),
          Xt = this.plan,
          Qt = Dt && Wt ? this.rowsOf(Dt.rootName, nt) : HW,
          wt = this.snapshot;
        if (!(null === Wt ? !wt.visible : wt.visible && Wt === wt.info && (ht = ft, Ot = wt.tool, ht === Ot || null !== ht && null !== Ot && ht.key === Ot.key && ht.held === Ot.held && ht.needed === Ot.needed) && function(tt, rt) {
            return tt === rt || null !== tt && null !== rt && tt.key === rt.key && JSON.stringify([tt.params, tt.keys]) === JSON.stringify([rt.params, rt.keys])
          }(Kt, wt.live) && function(tt, rt) {
            return tt.mode === rt.mode && tt.detail === rt.detail && tt.next === rt.next && tt.nextState === rt.nextState
          }(Zt, wt.wrench) && bM(Xt, wt.plan) && Qt === wt.atomic)) {
          var ht, Ot;
          this.snapshot = null === Wt ? {
            ...wt,
            visible: !1
          } : {
            info: Wt,
            visible: !0,
            tool: ft,
            live: Kt,
            wrench: Zt,
            plan: Xt,
            atomic: Qt
          };
          for (const tt of this.listeners) tt()
        }
      }
      get() {
        return this.snapshot
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
      dispose() {
        this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = vW, this.Id = 0, this.held = null, this.express = !1, this.crouching = !1, this.targetsLive = !1, this.plan = null, this.planPos = ""
      }
      readAfloat(tt, rt, Bt) {
        if (null === Bt || 0 === rt || !Lt() || !oW(this.resolve(tt, rt).rootName)) return !1;
        const kt = `${Bt[0]},${Bt[1]},${Bt[2]},${rt}`,
          St = performance.now();
        return kt === this.afloatKey && St - this.afloatAt < tf ? this.afloat : (this.afloatKey = kt, this.afloatAt = St, function(tt, rt) {
          for (const [Bt, kt, St] of lW) {
            const Nt = rt(tt[0] + Bt, tt[1] + kt, tt[2] + St);
            if (void 0 === Nt || null !== Nt && !oW(Nt)) return !1
          }
          return !0
        }(Bt, ((rt, Bt, kt) => function(tt, rt, Bt, kt) {
          if (!tt.isBlockInLoadedChunk(rt, Bt, kt)) return;
          const St = tt.getBlockId(rt, Bt, kt);
          return 0 === St ? null : tt.getMetaInfo(St).rootName
        }(tt, rt, Bt, kt))))
      }
      liveMoved(tt) {
        var rt;
        const {
          livePos: Bt
        } = this;
        return null === tt || tt[0] !== Bt[0] || tt[1] !== Bt[1] || tt[2] !== Bt[2] || (null === (rt = this.live) || void 0 === rt ? void 0 : rt.version()) !== this.liveVersion
      }
      updatePlan(tt) {
        const rt = null === tt ? "" : tt.join(","),
          Bt = performance.now();
        if (rt === this.planPos && Bt - this.planMs < 250) return !1;
        this.planPos = rt, this.planMs = Bt;
        const kt = null === tt ? null : this.planAt([tt[0], tt[1], tt[2]]),
          St = !bM(kt, this.plan);
        return this.plan = kt, St
      }
      besideMaker(tt, rt, Bt) {
        let {
          info: kt
        } = tt;
        if (null === kt) return null;
        let St = this.besideMakerById.get(rt);
        if (void 0 === St) {
          const tt = "cryo" === Bt ? "lookPipeMixerSide" : "lookPipeCondenserSide";
          St = {
            ...kt,
            detail: `${IW}${tt}`,
            detailItem: null
          }, this.besideMakerById.set(rt, St)
        }
        return St
      }
      hanging(tt) {
        let {
          info: rt,
          rootName: Bt
        } = tt;
        if (null === rt) return null;
        let kt = this.afloatByRoot.get(Bt);
        return void 0 === kt && (kt = {
          ...rt,
          detail: `${IW}lookOreAfloat`,
          detailItem: null
        }, this.afloatByRoot.set(Bt, kt)), kt
      }
      rowsOf(tt, rt) {
        if (null === rt) return HW;
        const Bt = `${tt}|${rt}`;
        let kt = this.rowsByKey.get(Bt);
        if (void 0 === kt) {
          const St = function(tt, rt) {
            var Bt;
            if (!(tt in Or)) return [];
            const kt = null !== (Bt = jr[tt]) && void 0 !== Bt ? Bt : [],
              St = new Map;
            for (const gt of cN(tt, rt))
              if ((kt.includes(gt) || PN(gt.output) && ON(gt.output) > Sr(tt)) && ON(gt.output) <= rt) {
                var Nt;
                const tt = null !== (Nt = St.get(gt.output)) && void 0 !== Nt ? Nt : [];
                tt.push(gt.input), St.set(gt.output, tt)
              } return mN([...St], (tt => {
              let [rt] = tt;
              return -ON(rt)
            })).map((tt => {
              let [rt, Bt] = tt;
              return {
                output: rt,
                inputs: Bt
              }
            }))
          }(tt, rt);
          kt = St.length > 0 ? St : HW, this.rowsByKey.set(Bt, kt)
        }
        return kt
      }
      resolve(tt, rt) {
        const {
          rootId: Bt,
          rootName: kt
        } = tt.getMetaInfo(rt), St = (0, NB.j)(kt) ? rt : Bt;
        let Nt = this.byRootId.get(St);
        const gt = Lt();
        if (void 0 === Nt || Nt.nuclear !== gt) {
          var Yt;
          const Bt = function(tt) {
            return Ok(JW, tt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt)
          }(kt, tt.blockIdToBlockName(rt));
          Nt = {
            info: Bt,
            rootName: kt,
            live: null !== Bt && !0 === (null === (Yt = this.live) || void 0 === Yt ? void 0 : Yt.handles(kt)),
            nuclear: gt
          }, this.byRootId.set(St, Nt)
        }
        return Nt
      }
    }
    const tf = 500;
    var rf = Bt(6755);
    const Bf = (0, kt.memo)((function(tt) {
        var rt, Bt;
        let {
          store: St
        } = tt;
        const {
          t: Nt
        } = (0, iS.B)(), [gt, Lt] = (0, kt.useState)(null), {
          top: Yt
        } = (0, rf.L)(gt), [Dt, dt] = (0, kt.useState)((() => St.get()));
        (0, kt.useEffect)((() => (dt(St.get()), St.subscribe((() => {
          dt(St.get())
        })))), [St]);
        const xt = null !== Dt.info;
        (0, kt.useEffect)((() => {
          if (null === Yt || !xt) return;
          const tt = document.documentElement;
          return tt.style.setProperty("--baf2-look-target-top", `${Yt}px`), () => {
            tt.style.removeProperty("--baf2-look-target-top")
          }
        }), [Yt, xt]);
        const {
          isTouchScreen: nt
        } = (0, gS.j)(["isTouchScreen"]), Ut = (0, YS.m)().length > 0, {
          info: Mt,
          tool: it,
          live: Wt,
          wrench: ft,
          atomic: Kt
        } = Dt, Zt = Dt.visible && !Ut;
        if (null === Mt) return null;
        const Xt = null !== ft.detail ? Nt(ft.detail) : null !== (rt = Dt.plan) && void 0 !== rt && rt.ctrl ? Nt("buildAFactory2Game:lookPlanCtrl") : null !== Mt.detail ? Nt(Mt.detail, null === Mt.detailItem ? void 0 : {
          item: Nt(Mt.detailItem)
        }) : null;
        return (0, xN.jsxs)("div", {
          ref: Lt,
          className: xS()("Baf2LookTarget", {
            Visible: Zt
          }),
          style: null === Yt ? void 0 : {
            top: Yt
          },
          "aria-hidden": !Zt,
          children: [(0, xN.jsx)("div", {
            className: "Baf2LookTargetName SmallTextBold",
            children: Nt(Mt.name)
          }), null !== Dt.plan && (0, xN.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Nt(Dt.plan.key, {
              kind: Nt(Dt.plan.kindKey),
              w: String(Dt.plan.w),
              h: String(Dt.plan.h),
              d: String(Dt.plan.d),
              count: String(Dt.plan.count)
            })
          }), void 0 !== (null === (Bt = Dt.plan) || void 0 === Bt ? void 0 : Bt.why) && (0, xN.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: Nt(Dt.plan.why)
          }), null !== ft.mode && (0, xN.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Nt(ft.mode)
          }), null !== it ? (0, xN.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: Nt(it.key, {
              item: Nt(it.needed),
              held: null === it.held ? "" : Nt(it.held)
            })
          }) : null !== Wt ? (0, xN.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Nt(Wt.key, sY(Nt, Wt))
          }) : null !== Xt && (0, xN.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Xt
          }), Kt.length > 0 && (0, xN.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Nt("buildAFactory2Game:lookAtomicRecipes", {
              list: Kt.map((tt => {
                let {
                  output: rt,
                  inputs: Bt
                } = tt;
                const kt = Bt.length > 1 ? ` ${Nt("buildAFactory2Game:recipeMore",{count:String(Bt.length-1)})}` : "";
                return `${Nt((0,lS.e)(Bt[0]))}${kt} \u2192 ${Nt((0,lS.e)(rt))}`
              })).join(", ")
            })
          }), null !== ft.next && (0, xN.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Nt(ft.next, {
              state: null === ft.nextState ? "" : Nt(ft.nextState),
              use: Nt(nt ? "buildAFactory2Game:lookUse_touch" : "buildAFactory2Game:lookUse_mouse")
            })
          })]
        })
      })),
      kf = [],
      Sf = [
        [0, -1, 0]
      ];

    function Nf(tt) {
      const rt = [tt];
      for (let Bt = 1; Bt <= 4; Bt++) Bt > 1 && rt.push(`${tt}|meta|rot${Bt}`), rt.push(`${tt}|meta|rot${Bt}|Running`);
      return rt
    }

    function gf(tt, rt) {
      return [Math.floor(tt[0] / rt), Math.floor(tt[1] / rt), Math.floor(tt[2] / rt)]
    }

    function Lf(tt, rt, Bt) {
      return `${tt},${rt},${Bt}`
    }

    function Yf(tt) {
      const rt = tt.split("|")[0];
      if (!tB(rt)) return kf;
      const Bt = Or[rt];
      if (or(Bt)) return Sf;
      const kt = gW(tt);
      return er(Bt) ? [
        [-kt[0], -kt[1], -kt[2]]
      ] : nS(Bt) ? function(tt, rt) {
        const Bt = tt[0] - 2 * rt[0],
          kt = tt[2] - 2 * rt[2],
          St = [];
        for (let Nt = -1; Nt <= 1; Nt++)
          for (let rt = -1; rt <= 1; rt++) St.push([Bt + Nt, tt[1], kt + rt]);
        return St
      }([0, 0, 0], kt) : kf
    }
    const Df = [.5, .5, .5],
      df = [.2, .8, .3],
      xf = [.45, 1, .5];
    class nf {
      constructor() {
        this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
      }
      index(tt) {
        this.indexed = !0;
        for (const rt of Kr)
          for (const Bt of Nf(rt)) {
            const rt = tt.blockNameToBlockId(Bt, !0),
              kt = Yf(Bt);
            null !== rt && kt.length > 0 && (this.offsetsList.push(kt), this.offsetsIndexById[rt] = this.offsetsList.length)
          }
      }
      onAfterRender(tt, rt) {
        this.indexed || this.index(tt);
        const Bt = performance.now();
        if (Bt - this.lastCheckMs < 100) return;
        this.lastCheckMs = Bt, this.checks++;
        const kt = EU.h.vx,
          [St, Nt, gt] = gf(rt, kt);
        let Lt = !1;
        const Yt = [];
        let Dt = 0;
        for (let dt = St - 2; dt <= St + 2; dt++)
          for (let rt = Nt - 1; rt <= Nt + 1; rt++)
            for (let St = gt - 2; St <= gt + 2; St++) {
              const Nt = Dt++,
                gt = Lf(dt, rt, St),
                xt = tt.getChunkVersion(dt, rt, St);
              let nt = this.chunks.get(gt);
              null !== xt ? (nt || (nt = {
                checkedVersion: -1,
                scannedVersion: -1,
                scannedAt: -1 / 0,
                machines: [],
                cellChunks: [],
                seenAt: 0
              }, this.chunks.set(gt, nt)), nt.seenAt = this.checks, nt.checkedVersion !== xt && (nt.checkedVersion = xt, Lt = !0), nt.scannedVersion !== xt && Bt - nt.scannedAt >= 500 && Yt.push({
                slot: Nt,
                entry: nt,
                origin: [dt * kt, rt * kt, St * kt]
              })) : (Lt ||= void 0 !== nt, this.chunks.delete(gt))
            }
        this.scanDue(tt, Yt) && (Lt = !0);
        for (const [dt, xt] of this.chunks) xt.seenAt !== this.checks && (Lt ||= xt.machines.length > 0, this.chunks.delete(dt));
        for (const dt of this.chunks.values())
          for (const [rt, Bt, kt] of dt.cellChunks)(Math.abs(rt - St) > 2 || Math.abs(Bt - Nt) > 1 || Math.abs(kt - gt) > 2) && this.watchCellChunk(tt, rt, Bt, kt) && (Lt = !0);
        for (const [dt, xt] of this.cellChunks) xt.seenAt !== this.checks && this.cellChunks.delete(dt);
        Lt && this.refresh(tt)
      }
      dispose(tt) {
        this.clearMeshes(tt), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
      }
      scanDue(tt, rt) {
        const Bt = Math.max(rt.findIndex((tt => {
          let {
            slot: rt
          } = tt;
          return rt >= this.scanFrom
        })), 0);
        let kt = 96;
        for (let St = 0; St < rt.length; St++) {
          const {
            slot: Nt,
            entry: gt,
            origin: Lt
          } = rt[(Bt + St) % rt.length];
          if (kt -= this.scan(tt, gt, Lt), kt <= 0) {
            this.scanFrom = Nt + 1;
            break
          }
        }
        return rt.length > 0
      }
      scan(tt, rt, Bt) {
        let [kt, St, Nt] = Bt;
        const gt = EU.h.vx,
          Lt = this.hits;
        Lt.length = 0;
        const Yt = tt.scanBlocks(kt, St, Nt, kt + gt, St + gt, Nt + gt, this.offsetsIndexById, Lt),
          Dt = [];
        for (let dt = 0; dt < Lt.length; dt += 4) Dt.push({
          pos: [Lt[dt], Lt[dt + 1], Lt[dt + 2]],
          offsets: this.offsetsList[this.offsetsIndexById[Lt[dt + 3]] - 1]
        });
        return rt.machines = Dt, rt.cellChunks = function(tt, rt) {
          const Bt = new Set,
            kt = [];
          for (const {
              pos: St,
              offsets: Nt
            }
            of tt)
            for (const [tt, gt, Lt] of Nt) {
              const Nt = gf([St[0] + tt, St[1] + gt, St[2] + Lt], rt),
                Yt = Lf(...Nt);
              Bt.has(Yt) || (Bt.add(Yt), kt.push(Nt))
            }
          return kt
        }(Dt, gt), rt.scannedVersion = rt.checkedVersion, rt.scannedAt = performance.now(), Math.max(Yt, 1)
      }
      watchCellChunk(tt, rt, Bt, kt) {
        const St = Lf(rt, Bt, kt),
          Nt = tt.getChunkVersion(rt, Bt, kt),
          gt = this.cellChunks.get(St);
        return null === Nt ? this.cellChunks.delete(St) : (null === gt || void 0 === gt ? void 0 : gt.version) === Nt ? (gt.seenAt = this.checks, !1) : (this.cellChunks.set(St, {
          version: Nt,
          seenAt: this.checks
        }), !0)
      }
      refresh(tt) {
        const rt = function(tt, rt) {
            const Bt = new Set,
              kt = [];
            for (const {
                pos: St,
                offsets: Nt
              }
              of tt)
              for (const [tt, gt, Lt] of Nt) {
                const Nt = St[0] + tt,
                  Yt = St[1] + gt,
                  Dt = St[2] + Lt,
                  dt = `${Nt},${Yt},${Dt}`;
                Bt.has(dt) || (Bt.add(dt), rt(Nt, Yt, Dt) && kt.push([Nt, Yt, Dt]))
              }
            return kt
          }([...this.chunks.values()].flatMap((tt => tt.machines)), ((rt, Bt, kt) => tt.isBlockInLoadedChunk(rt, Bt, kt) && 0 === tt.getBlockId(rt, Bt, kt))),
          Bt = rt.join(";");
        Bt !== this.shownKey && (this.shownKey = Bt, this.clearMeshes(tt), rt.length > 0 && (this.meshes = [this.build(tt, rt, !1), this.build(tt, rt, !0)]))
      }
      build(tt, rt, Bt) {
        const kt = rt[0],
          St = [],
          Nt = [];
        for (const [gt, Lt, Yt] of rt)(0, tM.f)(St, Nt, [gt - kt[0] + .5, Lt - kt[1] + .5, Yt - kt[2] + .5], Df, Bt);
        return tt.createGameMesh({
          positions: St,
          indices: Nt
        }, {
          rgb: Bt ? xf : df,
          alpha: .4
        }, kt)
      }
      clearMeshes(tt) {
        for (const rt of this.meshes) tt.disposeGameMesh(rt);
        this.meshes = []
      }
    }
    const Uf = 1 / .6,
      Mf = 200,
      Wf = {
        colours: [
          [127, 233, 255],
          [180, 140, 255]
        ],
        life: [.12, .22],
        size: [.12, .2],
        perBlock: 3
      },
      ff = {
        colours: [
          [120, 255, 150],
          [200, 255, 120]
        ],
        life: [.3, .5],
        size: [.25, .4],
        perBlock: 6
      },
      Kf = 2 * Math.PI / 3;
    class Zf {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Wf;
        this.style = tt, this.particles = null, this.points = new Float32Array(800), this.budget = Mf, this.lastMs = 0
      }
      static blade() {
        return new Zf(ff)
      }
      Wn(tt, rt) {
        const Bt = Math.min(rt.arcStruck, rt.arcPoints.length);
        this.draw(tt, [rt.arcFrom, ...rt.arcPoints], rt.arcPoints.slice(0, Bt))
      }
      onBlade(tt, rt) {
        const [Bt, kt, St] = rt.bladeCentre, [Nt, gt] = rt.bladeFacing, Lt = Bt - 1.5 * Nt, Yt = St - 1.5 * gt, Dt = Math.atan2(gt, Nt), dt = [];
        for (let xt = 0; xt <= 8; xt++) {
          const tt = Dt - Kf / 2 + Kf * xt / 8;
          dt.push([Lt + 2.5 * Math.cos(tt), kt, Yt + 2.5 * Math.sin(tt)])
        }
        this.draw(tt, dt, rt.bladeStruck)
      }
      dispose() {
        var tt;
        null === (tt = this.particles) || void 0 === tt || tt.stop(), this.particles = null
      }
      draw(tt, rt, Bt) {
        if (!tt.particlesEnabled() || rt.length < 2) return;
        const kt = performance.now();
        this.budget = Math.min(Mf, this.budget + (kt - this.lastMs) / 1e3 * Mf), this.lastMs = kt;
        const St = [];
        let Nt = 0,
          gt = rt[0];
        for (const ft of rt.slice(1)) {
          const tt = Math.min(48, Math.round(Math.hypot(ft[0] - gt[0], ft[1] - gt[1], ft[2] - gt[2]) * this.style.perBlock));
          St.push([gt, ft, tt]), Nt += tt, gt = ft
        }
        const Lt = Bt.length;
        Nt += 10 * Lt;
        const Yt = Nt > this.budget ? this.budget / Nt : 1;
        if (0 === Nt || Yt * Nt < 1) return;
        const Dt = rt[0],
          [dt, xt, nt] = Dt,
          Ut = this.points;
        let Mt = 0;
        const it = (tt, rt, Bt, kt) => {
          const St = 4 * Mt;
          Ut[St] = tt - dt, Ut[St + 1] = rt - xt, Ut[St + 2] = Bt - nt, Ut[St + 3] = kt, Mt++
        };
        St.forEach(((tt, rt) => {
          let [Bt, kt, St] = tt;
          const Nt = Math.min(Math.floor(St * Yt), Mf - Mt),
            gt = Math.hypot(kt[0] - Bt[0], kt[1] - Bt[1], kt[2] - Bt[2]),
            Lt = 0 === rt && gt > 0 ? Math.min(.5, .1 * gt) / gt : 0;
          for (let Yt = 0; Yt < Nt; Yt++) {
            const tt = Lt + (Yt + .5) / Nt * (1 - Lt);
            it(Bt[0] + (kt[0] - Bt[0]) * tt, Bt[1] + (kt[1] - Bt[1]) * tt, Bt[2] + (kt[2] - Bt[2]) * tt, .15)
          }
        }));
        const Wt = Math.floor(10 * Yt);
        for (let ft = 0; ft < Lt; ft++) {
          const [tt, rt, kt] = Bt[ft];
          for (let Bt = 0; Bt < Wt && Mt < Mf; Bt++) it(tt, rt, kt, 2.5)
        }
        this.budget -= Mt, this.particles ??= tt.createParticles(function(tt) {
          const [rt, Bt] = tt.colours;
          return {
            texture: "square_particle",
            capacity: 400,
            minLifeTime: tt.life[0] / Uf,
            maxLifeTime: tt.life[1] / Uf,
            minSize: tt.size[0],
            maxSize: tt.size[1],
            minEmitPower: 1,
            maxEmitPower: 1,
            emitRate: 0,
            colorGradients: [{
              timeFraction: 0,
              minColor: [rt[0], rt[1], rt[2], 1],
              maxColor: [Bt[0], Bt[1], Bt[2], 1]
            }, {
              timeFraction: 1,
              minColor: [rt[0], rt[1], rt[2], 0],
              maxColor: [Bt[0], Bt[1], Bt[2], 0]
            }],
            blendMode: iL.b.Add
          }
        }(this.style), {
          pos: Dt
        }), this.particles.emitPoints(Dt, Ut, Mt)
      }
    }
    const Xf = new Set(["Sky Spring"]);

    function Qf(tt, rt, Bt) {
      const kt = tt.split("|")[0];
      return "Air" !== rt || Bt || ! function(tt) {
        const rt = tt.split("|")[0];
        return void 0 !== Gr[rt] || Xf.has(rt)
      }(kt) ? null : tt
    }
    class wf {
      constructor() {
        this.lastTapAt = -1 / 0
      }
      isNewPress(tt) {
        const rt = tt - this.lastTapAt >= 300;
        return this.lastTapAt = tt, rt
      }
    }
    class hf {
      constructor() {
        this.presses = new wf, this.predicted = null
      }
      tap(tt, rt) {
        const Bt = this.presses.isNewPress(rt);
        return Bt && (this.predicted = {
          station: tt,
          at: rt
        }), Bt
      }
      consumeServerOpen(tt, rt) {
        const Bt = this.predicted;
        return !(null === Bt || Bt.station !== tt || rt - Bt.at > 2e3) && (this.predicted = null, !0)
      }
    }
    class Of {
      constructor() {
        this.thrustAt = -1 / 0
      }
      lit(tt, rt) {
        return tt && (this.thrustAt = rt), rt - this.thrustAt < 200
      }
    }
    const jf = [.1, .05, .1],
      Pf = {
        texture: "effect_5",
        capacity: Math.ceil(48),
        minLifeTime: .35,
        maxLifeTime: .8,
        minEmitPower: 1,
        maxEmitPower: 2,
        minSize: .2,
        maxSize: .45,
        emitRate: 0,
        gravity: [0, -2, 0],
        dir1: [-.15, -1, -.15],
        dir2: [.15, -1, .15],
        colorGradients: [{
          timeFraction: 0,
          minColor: [255, 217, 77, 1],
          maxColor: [255, 242, 128, 1]
        }, {
          timeFraction: 1,
          minColor: [120, 30, 0, 1],
          maxColor: [150, 45, 5, 1]
        }],
        blendMode: iL.b.OneOne
      };
    class bf {
      constructor() {
        this.flames = new Map, this.lit = new Set, this.hold = new Of, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
      }
      Wn(tt, rt) {
        for (const [Bt, kt] of rt.baf2JetFlames) tt.isLocalPlayer(Bt) || (kt ? this.lit.add(Bt) : this.lit.delete(Bt))
      }
      onAfterRender(tt, rt) {
        const Bt = performance.now(),
          kt = this.hold.lit(this.selfThrusting(tt, rt), Bt);
        for (const [St, Nt] of this.flames)(St === rt ? kt : this.lit.has(St)) || this.setEmitting(Nt, !1), St === rt || tt.getPositionView(St) ? !Nt.emitting && Bt - Nt.offAt >= 1300 && (Nt.particles.stop(), this.flames.delete(St)) : (Nt.particles.dispose(), this.flames.delete(St), this.lit.delete(St));
        kt && this.draw(tt, rt, rt);
        for (const St of this.lit) this.draw(tt, rt, St)
      }
      dispose() {
        for (const tt of this.flames.values()) tt.particles.dispose();
        this.flames.clear(), this.lit.clear()
      }
      selfThrusting(tt, rt) {
        var Bt;
        const kt = tt.getLocalPlayerMovement();
        return !!kt && (null !== (St = {
          option: null !== (Bt = tt.getClientOption(rt, "jumpHoldThrust")) && void 0 !== Bt ? Bt : null,
          jumping: kt.jumpHeld,
          onGround: kt.onGround,
          alive: tt.isAlive(rt)
        }).option && St.option.maxUpSpeed >= 0 && St.jumping && !St.onGround && St.alive);
        var St
      }
      draw(tt, rt, Bt) {
        var kt, St;
        const Nt = this.pos;
        if (!tt.readDrawnPosition(Bt, Nt)) return;
        const gt = tt.readDrawnPosition(rt, this.camera) ? this.camera : Nt;
        if (!((Nt[0] - gt[0]) ** 2 + (Nt[1] - gt[1]) ** 2 + (Nt[2] - gt[2]) ** 2 < 1600) || !tt.particlesEnabled()) {
          const tt = this.flames.get(Bt);
          return void(tt && this.setEmitting(tt, !1))
        }
        const Lt = null !== (kt = this.flames.get(Bt)) && void 0 !== kt ? kt : this.create(tt, Bt, Nt),
          Yt = null !== (St = tt.getDrawnHeading(Bt)) && void 0 !== St ? St : 0,
          Dt = this.at;
        Dt[0] = Nt[0] - .35 * Math.sin(Yt), Dt[1] = Nt[1] + 1.05, Dt[2] = Nt[2] - .35 * Math.cos(Yt), Lt.particles.moveTo(Dt), this.setEmitting(Lt, !0)
      }
      setEmitting(tt, rt) {
        tt.emitting !== rt && (tt.emitting = rt, rt || (tt.offAt = performance.now()), tt.particles.setEmitRate(rt ? 60 : 0))
      }
      create(tt, rt, Bt) {
        const kt = {
          particles: tt.createParticles(Pf, {
            pos: Bt,
            half: jf
          }),
          emitting: !1,
          offAt: performance.now()
        };
        return this.flames.set(rt, kt), kt
      }
    }

    function mf(tt) {
      return "Reactor Frame" === HB("reactor", tt)
    }

    function yf(tt) {
      return bB("reactor", tt) && !mf(tt) && (tt.startsWith("Reactor Glass") || tt.startsWith("Reactor Port"))
    }
    const Ff = "baf2Goal";
    class pf {
      constructor() {
        this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [QS.g.subscribe("setDirectionArrow", (tt => {
          let {
            id: rt,
            position: Bt
          } = tt;
          rt === Ff && (this.goal = Bt, this.checkedAt = -1 / 0)
        })), QS.g.subscribe("clearDirectionArrow", (tt => {
          let {
            id: rt
          } = tt;
          null !== rt && rt !== Ff || (this.goal = null, this.open = null)
        }))]
      }
      dispose() {
        for (const tt of this.subs) QS.g.unsubscribe(tt)
      }
      sideOf(tt, rt, Bt, kt) {
        const St = this.goal;
        if (!St) return 0;
        Bt - this.checkedAt > 1e3 && (this.checkedAt = Bt, this.open = function(tt, rt) {
          const [Bt, kt, St] = tt.map(Math.floor);
          if (!yf(rt(Bt, kt, St))) return null;
          for (const [Nt, gt] of [
              [1, 0],
              [0, 1]
            ]) {
            const tt = rt(Bt + Nt, kt, St + gt),
              Lt = rt(Bt - Nt, kt, St - gt);
            if (mf(Lt) && yf(tt)) return [Nt, 0, gt];
            if (mf(tt) && yf(Lt)) return [0 - Nt, 0, 0 - gt]
          }
          return null
        }(St, ((rt, Bt, kt) => tt.blockIdToBlockName(tt.getBlockId(rt, Bt, kt)))));
        const Nt = this.open;
        if (!Nt) return 0;
        const gt = kt(St);
        if (Math.abs(gt.x - rt.x) > .05 || Math.abs(gt.y - rt.y) > .05) return 0;
        const Lt = kt([St[0] + Nt[0], St[1], St[2] + Nt[2]]).x - gt.x;
        return Math.abs(Lt) < .3 ? 0 : Lt > 0 ? 1 : -1
      }
    }
    class af {
      constructor() {
        this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), this.moved = new Map, this.sideLabels = new Map, this.labelOffsets = new WeakMap, this.side = new pf, this.project = null, this.api = null, this.anchors = new WeakMap, this.halfWidths = new WeakMap, this.labels = new Set, this.queued = !1, this.nM = !1, this.em = 12, this.refreshedAt = -1 / 0, this.tracker = null, this.hud = null, this.box = null, this.boxStale = !0, this.bars = null, this.barsStale = !0, this.toastEl = null, this.toast = null, this.onChange = () => {
          this.boxStale = !0
        }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.jK = () => {
          this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
        }, this.sizes = new ResizeObserver((tt => {
          for (const rt of tt) rt.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(rt.target, rt.borderBoxSize[0].inlineSize / 2)
        })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
          this.queued = !1, this.nM || this.clear()
        }, window.addEventListener("resize", this.jK)
      }
      onAfterRender(tt, rt) {
        var Bt;
        this.api = tt, this.project = null !== (Bt = null === rt || void 0 === rt ? void 0 : rt.projectWorldPosToScreenPos) && void 0 !== Bt ? Bt : null, this.queued || this.nM || (this.queued = !0, queueMicrotask(this.run))
      }
      dispose() {
        this.nM = !0;
        for (const tt of this.moved.keys()) tt.style.transform = "";
        this.moved.clear();
        for (const tt of this.sideLabels.keys()) tt.style.transform = "";
        this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.jK)
      }
      clear() {
        for (const Nt of this.moved.keys()) Nt.isConnected || this.moved.delete(Nt);
        for (const Nt of this.sideLabels.keys()) Nt.isConnected || this.sideLabels.delete(Nt);
        if (0 === this.arrows.length) return;
        const tt = performance.now(),
          rt = tt - this.refreshedAt > 1e3;
        rt && (this.refreshedAt = tt, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
        const Bt = this.trackerBox(),
          kt = this.barsBox(),
          St = this.toastBox(rt);
        (Bt || kt || St) && rt && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
        for (let Nt = 0; Nt < this.arrows.length; Nt++) {
          const rt = this.arrows[Nt];
          this.labelOffsets.set(rt, this.runLabelAside(rt, tt));
          const gt = (Bt ? this.shiftLeftOf(rt, Bt) : 0) || this.shiftOnScreen(rt),
            Lt = Math.min(kt ? this.liftAbove(rt, kt, gt) : 0, St ? this.liftAbove(rt, St, gt) : 0),
            Yt = this.moved.get(rt);
          if (0 !== gt || 0 !== Lt) {
            const tt = 0 === Lt ? `translateX(${gt}px)` : `translate(${gt}px, ${Lt}px)`;
            Yt !== tt && (rt.style.transform = tt, this.moved.set(rt, tt))
          } else void 0 !== Yt && (rt.style.transform = "", this.moved.delete(rt))
        }
      }
      trackerBox() {
        var tt, rt;
        const Bt = null !== (tt = this.tracker) && void 0 !== tt && tt.isConnected ? this.tracker : null !== (rt = this.trackers[0]) && void 0 !== rt ? rt : null;
        if (Bt !== this.tracker && this.watch(Bt), this.boxStale && Bt) {
          var kt, St, Nt;
          this.boxStale = !1;
          const tt = Bt.closest(".NoRoom") ? null : Bt.getBoundingClientRect(),
            rt = tt && tt.width > 0 ? null === (kt = this.hud) || void 0 === kt ? void 0 : kt.getBoundingClientRect() : void 0,
            gt = tt && rt ? Math.max(tt.top, rt.top) : null !== (St = null === tt || void 0 === tt ? void 0 : tt.top) && void 0 !== St ? St : 0,
            Lt = tt && rt ? Math.min(tt.bottom, rt.bottom) : null !== (Nt = null === tt || void 0 === tt ? void 0 : tt.bottom) && void 0 !== Nt ? Nt : 0;
          this.box = tt && tt.width > 0 && Lt > gt ? {
            left: tt.left,
            top: gt,
            right: tt.right,
            bottom: Lt
          } : null
        }
        return Bt ? this.box : null
      }
      barsBox() {
        if (this.barsStale) {
          var tt;
          this.barsStale = !1;
          const rt = null === (tt = this.statBars[0]) || void 0 === tt ? void 0 : tt.getBoundingClientRect();
          this.bars = rt && rt.width > 0 && rt.height > 0 ? {
            left: rt.left,
            top: rt.top,
            right: rt.right,
            bottom: rt.bottom
          } : null
        }
        return this.bars
      }
      toastBox(tt) {
        var rt;
        const Bt = null !== (rt = this.toasts[0]) && void 0 !== rt ? rt : null;
        if (Bt !== this.toastEl || tt && Bt) {
          this.toastEl = Bt;
          const tt = null === Bt || void 0 === Bt ? void 0 : Bt.getBoundingClientRect();
          this.toast = tt && tt.width > 0 && tt.height > 0 ? {
            left: tt.left,
            top: tt.top,
            right: tt.right,
            bottom: tt.bottom
          } : null
        }
        return this.toast
      }
      liftAbove(tt, rt, Bt) {
        var kt;
        const St = this.anchorOf(tt);
        if (!St) return 0;
        const Nt = St.x + Bt + (null !== (kt = this.labelOffsets.get(tt)) && void 0 !== kt ? kt : 0),
          {
            halfWidth: gt,
            labelled: Lt
          } = this.extentOf(tt),
          Yt = St.y + this.em * (Lt ? 6.2 : 3);
        return Yt < rt.top - 6 || Nt + gt < rt.left - 6 || Nt - gt > rt.right + 6 ? 0 : rt.top - 6 - Yt
      }
      watch(tt) {
        var rt, Bt;
        this.tracker && this.sizes.unobserve(this.tracker), null === (rt = this.hud) || void 0 === rt || rt.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = tt, this.hud = null !== (Bt = null === tt || void 0 === tt ? void 0 : tt.closest(".Baf2QuestHud")) && void 0 !== Bt ? Bt : null, this.box = null, this.boxStale = !0, tt && this.sizes.observe(tt), this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }))
      }
      shiftLeftOf(tt, rt) {
        var Bt;
        const kt = this.anchorOf(tt);
        if (!kt) return 0;
        const {
          y: St
        } = kt, Nt = kt.x + (null !== (Bt = this.labelOffsets.get(tt)) && void 0 !== Bt ? Bt : 0), gt = this.em, {
          halfWidth: Lt,
          labelled: Yt
        } = this.extentOf(tt), Dt = St - gt, dt = Nt + Lt;
        return St + gt * (Yt ? 6.2 : 3) < rt.top || Dt > rt.bottom || dt < rt.left - 6 || Nt - Lt > rt.right ? 0 : Math.max(rt.left - 6 - dt, 6 - (Nt - Lt))
      }
      shiftOnScreen(tt) {
        var rt;
        const Bt = this.anchorOf(tt);
        if (!Bt) return 0;
        const {
          halfWidth: kt
        } = this.extentOf(tt), St = Bt.x + (null !== (rt = this.labelOffsets.get(tt)) && void 0 !== rt ? rt : 0), Nt = St + kt - (this.innerWidth - 6);
        return Nt > 0 ? -Nt : Math.max(0, 6 - (St - kt))
      }
      runLabelAside(tt, rt) {
        var Bt;
        let kt = null;
        for (let gt = 0; gt < tt.children.length; gt++) tt.children[gt].classList.contains("DirectionArrowLabel") && (kt = tt.children[gt]);
        if (!kt) return 0;
        const St = tt.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(tt) : null,
          Nt = (St && this.api ? this.side.sideOf(this.api, {
            x: St.x / this.innerWidth * 100,
            y: St.y / this.innerHeight * 100
          }, rt, this.project) : 0) * this.halfWidthOf(kt);
        return Nt !== (null !== (Bt = this.sideLabels.get(kt)) && void 0 !== Bt ? Bt : 0) && (kt.style.transform = 0 === Nt ? "" : `translateX(-50%) translateX(${Nt}px)`, 0 === Nt ? this.sideLabels.delete(kt) : this.sideLabels.set(kt, Nt)), Nt
      }
      extentOf(tt) {
        let rt = this.em,
          Bt = !1;
        for (let kt = 0; kt < tt.children.length; kt++) {
          const St = tt.children[kt],
            Nt = St.classList.contains("DirectionArrowLabel");
          Bt ||= Nt, (Nt || St.classList.contains("DirectionArrowDistance")) && (rt = Math.max(rt, this.halfWidthOf(St)))
        }
        return {
          halfWidth: rt,
          labelled: Bt
        }
      }
      halfWidthOf(tt) {
        let rt = this.halfWidths.get(tt);
        return void 0 === rt && (rt = tt.offsetWidth / 2, this.halfWidths.set(tt, rt), this.sizes.observe(tt), this.labels.add(tt)), rt
      }
      forgetGoneLabels() {
        for (const tt of this.labels) tt.isConnected || (this.sizes.unobserve(tt), this.halfWidths.delete(tt), this.labels.delete(tt))
      }
      anchorOf(tt) {
        const rt = tt.style.translate,
          Bt = this.anchors.get(tt);
        if (Bt && Bt.translate === rt && Bt.innerWidth === this.innerWidth && Bt.innerHeight === this.innerHeight) return Bt;
        const kt = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(rt);
        if (!kt) return null;
        const St = {
          translate: rt,
          x: parseFloat(kt[1]) / 100 * this.innerWidth,
          y: parseFloat(kt[2]) / 100 * this.innerHeight,
          innerWidth: this.innerWidth,
          innerHeight: this.innerHeight
        };
        return this.anchors.set(tt, St), St
      }
    }
    const sf = "Baf2ArrowText";

    function Cf(tt, rt) {
      const Bt = tt.rows.find((tt => tt.current));
      return mt(tt.tutorial) && null !== Bt && void 0 !== Bt && Bt.item && pS(Bt) && jt(Bt.item).includes(rt) ? Bt.item : null
    }
    const Vf = new class {
      constructor(tt) {
        this.select = tt, this.picks = new Map
      }
      open(tt, rt, Bt) {
        const kt = Cf(rt, tt);
        null !== kt && this.iM(tt, kt, Bt)
      }
      follow(tt, rt) {
        if (Lt())
          for (const [Bt, {
              item: kt,
              had: St
            }] of this.picks) {
            const Nt = Cf(tt, Bt);
            Nt !== kt && (null !== Nt && rt(kt) > St ? this.iM(Bt, Nt, rt) : this.picks.delete(Bt))
          } else this.picks.clear()
      }
      clear() {
        this.picks.clear()
      }
      iM(tt, rt, Bt) {
        this.picks.set(tt, {
          item: rt,
          had: Bt(rt)
        }), this.select(tt, rt)
      }
    }(wS.k);

    function Tf(tt) {
      return rt => {
        let Bt = 0;
        for (const kt of tt.getInventoryItems())(null === kt || void 0 === kt ? void 0 : kt.name) === rt && (Bt += null === kt.amount ? 1 : Math.max(kt.amount, 0));
        return Bt
      }
    }

    function uf(tt, rt, Bt, kt) {
      var St;
      tt.getClientOption(rt, "canCraft") && "inventory" !== (null === (St = YS.g.topDialog()) || void 0 === St ? void 0 : St.menu) && (Vf.open(Bt, kt.get(), Tf(tt)), YS.g.toggleDialog("inventory", Bt))
    }
    let Jf = null,
      Af = !1;

    function qf(tt) {
      const rt = (0, dN.b)();
      tt === Jf && rt === Af || (Jf = tt, Af = rt, (0, wS.l)(function(tt, rt) {
        const Bt = new Map;
        for (let kt = tt + 1; kt <= St.length; kt++) {
          const St = yN(kt, tt, rt);
          if (St)
            for (const rt of ft(kt).unlocks) Bt.set(rt, {
              ...St,
              stepsAway: kt - tt
            })
        }
        return Bt
      }(tt, rt)))
    }

    function zf() {
      return (0, wS.q)(mN(Object.keys(Ot), ON)), () => {
        (0, wS.q)([])
      }
    }

    function lf(tt, rt, Bt) {
      var kt, St;
      const Nt = tt.getTargetedBlock();
      if (!Nt || ! function(tt, rt, Bt) {
          if ("Chest" !== rt) return !1;
          const kt = tt.split("|")[0];
          if (!tB(kt) || 0 === Or[kt].outputSlots.length) return !1;
          const St = gW(tt);
          return Bt[0] === St[0] && Bt[1] === St[1] && Bt[2] === St[2]
        }(Bt, null === (kt = tt.gJ(rt)) || void 0 === kt ? void 0 : kt.name, Nt.normal)) return !1;
      const [gt, Lt, Yt] = Nt.vF, Dt = tt.getBlockId(gt, Lt, Yt);
      return 0 === Dt || !0 === (null === (St = ct.k[Dt]) || void 0 === St ? void 0 : St.canBePlacedOver)
    }
    var of = Bt(13672);
    const ef = new Set(gB.b);
    class Hf {
      constructor(tt) {
        this.toasts = tt, this.lastAt = -1 / 0
      }
      onAltAction(tt, rt, Bt) {
        const kt = tt.getTargetedBlock();
        if (!kt || function(tt) {
            const rt = tt.split("|")[0];
            return tB(rt) || null !== Mk(rt) || wt(rt) || gB.b.includes(rt)
          }(Bt) && !ef.has(Bt.split("|")[0])) return;
        const St = tt.gJ(rt);
        if (!St || !ef.has(St.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
        const Nt = St.typeObj.id,
          [gt, Lt, Yt] = kt.vF,
          Dt = tt.getBlockId(gt, Lt, Yt),
          dt = ct.k[Dt];
        (0 === Dt || null !== dt && void 0 !== dt && dt.Mn || null !== dt && void 0 !== dt && dt.canBePlacedOver) && tt.isSolidToPlayerBlockId(Nt) && tt.canModifyBlockAt(gt, Lt, Yt) && tt.Ett(gt, Lt, Yt, Nt) && !tt.Ett(gt, Lt, Yt, Nt, rt) && (this.lastAt = Date.now(), this.toasts.show({
          baf2ToastText: [(0, zt.$c)({
            translationKey: "buildAFactory2Game:beltStepBack"
          }, zt.w.whiteUiText)],
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastInfo"
        }))
      }
    }
    class vf {
      constructor(tt) {
        this.show = tt, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
      }
      onMining(tt, rt, Bt) {
        var kt;
        if (!rt) return this.started = null, void this.gatedThisHold.clear();
        if (!tt) return void(this.started = null);
        const St = `${tt.x},${tt.y},${tt.z},${tt.held}`;
        if (St === this.started) return;
        this.started = St;
        const Nt = jk(tt.y) ? AW(tt.block, tt.held, tt.level) : null;
        if (null === Nt || this.gatedThisHold.has(St)) return;
        this.gatedThisHold.add(St);
        const gt = tt.block.split("|")[0];
        Bt - (null !== (kt = this.hintedAt.get(gt)) && void 0 !== kt ? kt : -1 / 0) < 5e3 || (this.hintedAt.set(gt, Bt), this.show({
          baf2ToastText: qW(Nt, tt.block),
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastWarn"
        }))
      }
    }
    var If = Bt(31);

    function Gf(tt, rt) {
      const Bt = [...tt.baf2CoreBankPaused];
      for (const [St] of tt.baf2CoreBanked) Bt.push(St);
      for (const gt of St) {
        for (const {
            item: tt
          }
          of gt.cost) Bt.push(tt);
        for (const tt of gt.newDeposits) Bt.push(tt.block);
        for (const tt of gt.unlocks) Bt.push(tt, Pt(tt));
        gt.reward && Bt.push(gt.reward);
        for (const {
            item: tt
          }
          of null !== (kt = null === (Nt = gt.charge) || void 0 === Nt ? void 0 : Nt.items) && void 0 !== kt ? kt : []) {
          var kt, Nt;
          Bt.push(tt)
        }
      }
      return {
        message: tt,
        itemNames: rt([...new Set(Bt)])
      }
    }
    const Rf = "baf2MultiblockGuide";
    const Ef = new Map;
    const tK = function(tt, rt, Bt, St) {
      let {
        localPlayerId: Nt
      } = St;
      const gt = new Gg,
        Lt = new Vn,
        Dt = new en,
        dt = new qn(Dt),
        xt = (tt, rt) => {
          rt ? dt.observe(tt) : dt.unobserve(tt)
        },
        nt = new An,
        Ut = new vn(xt),
        Mt = tt => Ut.covers(tt),
        it = new MU;
      let Wt;
      const ft = new Kg(((tt, rt) => {
          Wt.sendMessageToServer(tt, rt)
        })),
        Kt = () => {
          ft.send("baf2QuestBookRequest", null)
        },
        Xt = tt => {
          ft.send(yt, tt)
        },
        Qt = tt => function(tt, rt, Bt) {
          const kt = {};
          for (const St of Bt) {
            let Bt = Ef.get(St);
            void 0 === Bt && (Bt = tt.getItemStat(rt, St, "displayName"), Ef.set(St, Bt)), kt[St] = Bt
          }
          return kt
        }(Wt, Nt, tt),
        ht = new cS(Kt),
        Ot = new mU((() => gS.e.get("loadingOverlayVisible") || null !== document.querySelector(".ControlsTutorialDiv:not(.Covered)"))),
        jt = new kd(ft, ht, Ot),
        Pt = new sU,
        bt = new Hf(Ot),
        mt = new vf((tt => {
          Ot.show(tt, tt.baf2ToastMs)
        })),
        pt = new lU(xt),
        st = new iW(pt),
        Ct = new dg,
        Vt = new TW,
        Tt = new sg,
        ut = new RU({
          read: () => !1 !== If.i.getItem(Rf),
          write: tt => {
            If.i.setItem(Rf, tt)
          }
        }),
        Jt = new wM(ut),
        At = new jM(ut),
        qt = new eM(ut, (tt => function(tt, rt) {
          const Bt = pL(rt.w, rt.h, rt.d),
            kt = new Uint8Array(Bt);
          for (let St = 0; St < Bt; St++) {
            const Bt = fM(tt, qB(rt, eB(rt, St)));
            kt[St] = null === Bt ? 0 : bL(Bt)
          }
          return kt
        }(Wt, tt)), Xt),
        ot = new HM(ut, Xt),
        et = new lM,
        Ht = (tt, rt) => {
          let [Bt, kt, St] = tt;
          et.answered(rt) || Ot.show({
            baf2ToastText: [(0, zt.$c)({
              translationKey: "buildAFactory2Game:rxSizeNotTaken",
              params: {
                w: Bt,
                h: kt,
                d: St
              }
            }, zt.w.whiteUiText)],
            baf2ToastMs: 4e3,
            baf2ToastStyle: "baf2ToastWarn"
          })
        };
      qt.onSizeNotTaken(Ht), ot.onSizeNotTaken(Ht);
      const vt = new RM,
        It = new Fi(ut),
        Et = new si,
        tr = new ei(Et),
        rr = new SW,
        kr = new WW,
        Sr = new PW(kr),
        Nr = new VW(kr),
        Yr = kr.lookSource(),
        Dr = new EW({
          handles: tt => Yr.handles(tt) || tt === lt,
          line: (tt, rt) => tt === lt ? function(tt, rt, Bt) {
            var kt;
            const St = Rt(null === (kt = rt.at(Bt)) || void 0 === kt ? void 0 : kt.item);
            return null === St ? {
              key: `${IW}lookFarmEmpty`
            } : {
              key: tt.blockIdToBlockName(tt.getBlockId(Bt[0], Bt[1], Bt[2])).endsWith("|Running") ? `${IW}lookFarmRunning` : `${IW}lookFarmWaiting`,
              keys: {
                mob: Gt(St)
              }
            }
          }(Wt, pt, rt) : Yr.line(tt, rt),
          version: () => Yr.version() + pt.version()
        }, (tt => cM(ut.all(), tt, (tt => fM(Wt, tt)))), (() => ht.get().tier)),
        dr = new ii,
        xr = new nf,
        Ur = new Zf,
        Mr = Zf.blade(),
        ir = new bf,
        Wr = new TU,
        fr = new af,
        Zr = new hf,
        Xr = new wf;
      let Qr = -1 / 0,
        wr = -1 / 0,
        hr = -1 / 0;
      const jr = () => {
          ft.send(Br, {
            baf2IslandsAction: "close"
          }), hr = Date.now()
        },
        Pr = [];

      function cr(tt) {
        var rt, Bt, kt, St, Nt, gt, Yt;
        "core" === (null === (rt = Lt.get()) || void 0 === rt ? void 0 : rt.kind) && "core" !== (null === tt || void 0 === tt ? void 0 : tt.kind) && ft.send(Zt, {
          baf2CoreAction: "close"
        }), "power" === (null === (Bt = Lt.get()) || void 0 === Bt ? void 0 : Bt.kind) && "power" !== (null === tt || void 0 === tt ? void 0 : tt.kind) && ft.send("baf2PowerClose", null), "water" === (null === (kt = Lt.get()) || void 0 === kt ? void 0 : kt.kind) && "water" !== (null === tt || void 0 === tt ? void 0 : tt.kind) && ft.send(gr.E, {
          baf2WaterAction: "close"
        }), "terminal" === (null === (St = Lt.get()) || void 0 === St ? void 0 : St.kind) && "terminal" !== (null === tt || void 0 === tt ? void 0 : tt.kind) && ft.send(Lr, {
          baf2TerminalAction: "close"
        }), "islands" === (null === (Nt = Lt.get()) || void 0 === Nt ? void 0 : Nt.kind) && "islands" !== (null === tt || void 0 === tt ? void 0 : tt.kind) && jr();
        const Dt = kr.getStatus();
        "collider" === (null === (gt = Lt.get()) || void 0 === gt ? void 0 : gt.kind) && "collider" !== (null === tt || void 0 === tt ? void 0 : tt.kind) && Dt && ft.send(nr, {
          baf2ColAt: Dt.baf2ColAt,
          baf2ColAction: "close"
        });
        const dt = tt => "reactor" === tt || "battery" === tt;
        if (dt(null === (Yt = Lt.get()) || void 0 === Yt ? void 0 : Yt.kind) && !dt(null === tt || void 0 === tt ? void 0 : tt.kind)) {
          var xt, nt, Ut;
          const tt = "reactor" === (null === (xt = Lt.get()) || void 0 === xt ? void 0 : xt.kind) ? null === (nt = qt.get()) || void 0 === nt ? void 0 : nt.status.baf2RxAt : null === (Ut = ot.get()) || void 0 === Ut ? void 0 : Ut.status.baf2BatAt;
          tt && Xt(Ft(tt, "close"))
        }
        "quests" === (null === tt || void 0 === tt ? void 0 : tt.kind) && Kt(), Lt.set(tt), null === tt && Pt.release()
      }

      function br() {
        (0, NS.p)(), cr(null)
      }
      let mr = new Set,
        yr = !1;
      const Fr = {
        onCreate: tt => {
          Wt = tt, Wt.setGroundArrowStyle({
            width: .6,
            alpha: .5,
            endAtSolidFace: !0
          });
          for (const rt of Kr) {
            const tt = Or[rt].inputSlots ? nL(gt) : DL(rt, gt, Ct, ft);
            Pr.push((0, kS.e)(rt, tt))
          }
          Pr.push((0, NS.R)((0, kt.createElement)(kt.Fragment, null, (0, kt.createElement)(Rn, {
            controller: Ut
          }), (0, kt.createElement)(HU, {
            store: pt
          }), (0, kt.createElement)(Bf, {
            store: Dr
          }), (0, kt.createElement)(cU, {
            store: ht
          }), (0, kt.createElement)(pU, {
            store: Ot
          }), (0, kt.createElement)(CU, {
            store: Pt
          }), (0, kt.createElement)(JU, {
            store: Wr
          }), (0, kt.createElement)(GM, {
            store: vt
          }), (0, kt.createElement)(Ci, {
            store: Et
          })), {
            content: (0, kt.createElement)(Tn, {
              requests: ft,
              store: Lt,
              power: Ct,
              water: Tt,
              reactor: qt,
              battery: ot,
              collider: kr,
              terminal: Vt,
              quests: ht,
              tutorial: jt,
              close: NS.r,
              leave: () => {
                Pt.dropHeld(), (0, NS.p)()
              },
              askIslands: () => {
                hr = -1 / 0, Qr = Date.now(), ft.send(Br, {
                  baf2IslandsAction: "open"
                })
              },
              openSocial: () => {
                (0, NS.p)(), YS.g.openPage(BB.j.SOCIAL)
              },
              showCore: tt => {
                cr({
                  kind: "core",
                  core: tt
                }), ft.send(Zt, {
                  baf2CoreAction: "reopen"
                })
              }
            }),
            onClose: () => {
              cr(null)
            }
          })), Pr.push((0, SS.v)({
            id: "baf2Quests",
            labelKey: "buildAFactory2Game:questBookTitle",
            icon: {
              kind: "item",
              name: "Book"
            },
            className: "Baf2QuestsButton",
            onClick: () => {
              cr({
                kind: "quests"
              }), (0, NS.F)()
            }
          })), Pr.push(function(tt, rt) {
            let Bt = null,
              kt = () => {};
            const St = rt => {
              var St;
              let {
                tutorial: Nt,
                tutorialKnown: gt
              } = rt;
              (null === (St = Bt) || void 0 === St ? void 0 : St.tutorial) === Nt && Bt.tutorialKnown === gt || (Bt = {
                tutorial: Nt,
                tutorialKnown: gt
              }, kt = (0, SS.v)({
                id: "baf2Tutorial",
                order: -1,
                labelKey: rd[Nt],
                icon: {
                  kind: "icon",
                  name: td[Nt]
                },
                iconOnly: !0,
                disabled: !gt,
                className: "Baf2TutorialButton",
                onClick: () => {
                  tt.next()
                }
              }))
            };
            St(rt.get());
            const Nt = QS.g.subscribe(OS, St);
            return () => {
              QS.g.unsubscribe(Nt), kt()
            }
          }(jt, ht)), yr = !1, Pr.push((0, dN.f)((() => {
            null !== Jf && qf(Jf)
          }))), Pr.push(zf()), Pr.push(qS()), Pr.push(function(tt) {
            const rt = Tf(tt),
              Bt = QS.g.subscribe(OS, (tt => {
                Vf.follow(tt, rt)
              }));
            return () => {
              QS.g.unsubscribe(Bt), Vf.clear()
            }
          }(Wt)), Pr.push(function() {
            const tt = document.documentElement,
              rt = (0, WU.b)(".InvenBodyRight", [], (() => {
                const rt = document.querySelector(".InvenBodyRight");
                rt && tt.style.setProperty("--baf2-backpack-width", `${rt.offsetWidth}px`)
              }));
            return () => {
              rt(), tt.style.removeProperty("--baf2-backpack-width")
            }
          }()), Pr.push(function() {
            const tt = document.documentElement;
            return tt.classList.add(sf), () => {
              tt.classList.remove(sf)
            }
          }()), Pr.push((() => {
            dt.dispose(), Dt.dispose()
          })), it.start(Wt), Pr.push((() => {
            it.dispose(), ir.dispose(), st.dispose()
          }))
        },
        onClose: () => {
          (0, wS.m)([]), JS = null, uS = new Set, Jf = null, (0, wS.l)(new Map), Ef.clear();
          for (const tt of Pr) tt();
          ht.dispose(), Dr.dispose(), Ot.dispose(), Pt.dispose(), dr.dispose(), xr.dispose(Wt), Jt.dispose(Wt), At.dispose(Wt), It.dispose(Wt), tr.dispose(Wt), Et.dispose(), rr.dispose(), ut.dispose(), qt.dispose(), ot.dispose(), vt.dispose(), Ur.dispose(), Mr.dispose(), Wr.dispose(), Sr.dispose(Wt), Nr.dispose(Wt), kr.dispose(), fr.dispose()
        },
        onAfterRender: (tt, rt) => {
          var Bt, kt, St;
          try {
            it.onAfterRender(rt)
          } catch (Dt) {
            console.error("Error drawing BAF2 belt items", Dt)
          }
          try {
            ir.onAfterRender(Wt, Nt)
          } catch (Dt) {
            console.error("Error drawing BAF2 jet flames", Dt)
          }
          yr || (yr = !0, ft.send("baf2ClientReady", null));
          const gt = Wt.getPositionView(Nt);
          Ut.onAfterRender(rt, gt, nt), pt.onAfterRender(rt, gt, nt, Mt), dt.run(nt), dr.onAfterRender(Wt, gt), xr.onAfterRender(Wt, gt), st.onAfterRender(Wt, gt), Jt.onAfterRender(Wt, gt), At.onAfterRender(Wt, Nt, gt), It.onAfterRender(Wt, Nt, gt), tr.onAfterRender(Wt, Nt), rr.onAfterRender(Wt, gt), ht.onPlayerY(gt[1]), Sr.onAfterRender(Wt), Nr.onAfterRender(Wt, Nt, gt);
          const Yt = Wt.getTargetedBlock();
          Dr.onAfterRender(Wt, Nt, null !== (Bt = null === Yt || void 0 === Yt ? void 0 : Yt.bJ) && void 0 !== Bt ? Bt : 0, null !== (kt = null === Yt || void 0 === Yt ? void 0 : Yt.position) && void 0 !== kt ? kt : null), fr.onAfterRender(Wt, rt), mt.onMining(function(tt, rt) {
            var Bt, kt;
            const St = tt.getMiningBlock();
            if (!St) return null;
            const Nt = (0, ct.h)(tt.getBlockId(St[0], St[1], St[2])),
              gt = null !== (Bt = null === (kt = tt.gJ(rt)) || void 0 === kt ? void 0 : kt.name) && void 0 !== Bt ? Bt : null,
              Lt = tt.getItemStat(rt, Nt.split("|")[0], "harvestLevel");
            return {
              block: Nt,
              x: St[0],
              y: St[1],
              z: St[2],
              held: gt,
              level: Lt
            }
          }(Wt, Nt), Wt.isMining(), performance.now()), "dropMap" === (null === (St = Lt.get()) || void 0 === St ? void 0 : St.kind) && jk(gt[1]) && br()
        },
        onPlayerChangeBlock: (tt, rt, Bt, kt, St, gt) => {
          tt === Nt && function(tt, rt, Bt, kt, St, Nt, gt) {
            const Lt = Qf(Nt, gt, tt.isPlayerCrouching(rt));
            if (null === Lt) return;
            if (tt.wn(Bt, kt, St, Lt), !tt.getClientOption(rt, "canPickUpItems")) return;
            const Yt = Gr[Lt.split("|")[0]];
            var Dt, dt, xt;
            void 0 !== Yt && (Dt = tt.getInventoryItems(), dt = Yt, xt = EU.h.maxItemStackSize, tt.getInventoryFreeSlotCount(rt) > 0 || Dt.some((tt => null !== tt && tt.name === dt && null !== tt.amount && tt.amount < xt))) && tt.playSound(rt, (0, of.g)("pickUp"), .5, 1)
          }(Wt, tt, rt, Bt, kt, St, gt)
        },
        onPlayerAltAction: (tt, rt, Bt, kt, St) => {
          var gt, Lt;
          if (!Wt.getClientOption(Nt, "canPickUpItems")) return;
          const Yt = null !== (gt = null === (Lt = Wt.gJ(Nt)) || void 0 === Lt ? void 0 : Lt.name) && void 0 !== gt ? gt : null,
            Dt = function(tt, rt) {
              const Bt = tt.split("|")[0];
              return wt(Bt) && rt !== Hk && "Sky Pack" !== rt ? Bt : null
            }(St, Yt);
          if (null !== Dt) return void(Zr.tap(Dt, performance.now()) && uf(Wt, Nt, Dt, ht));
          if (!mk(Yt)) return;
          const dt = Xr.isNewPress(performance.now()),
            xt = function(tt, rt, Bt) {
              return !mk(rt) || Bt ? null : uk(tt)
            }(St, Yt, Wt.isPlayerCrouching(Nt));
          null !== xt && dt && Wt.wn(rt, Bt, kt, xt)
        },
        onPlayerAttemptAltAction: (tt, rt, Bt, kt, St) => {
          if (function(tt, rt, Bt, kt, St) {
              "Workbench" === kt.split("|")[0] && tt.getClientOption(Bt, "canCraft") && (Vf.open("Workbench", St.get(), Tf(tt)), rt.send("baf2WorkbenchOpened", null))
            }(Wt, ft, Nt, St, ht), lf(Wt, Nt, St)) return "preventAction";
          bt.onAltAction(Wt, Nt, St)
        },
        onReceivedMessageFromServer: (tt, rt) => {
          if ("baf2MachineStatus" === tt) {
            var Bt, kt, St, Dt, dt, xt, nt, Mt, Kt, Zt, Xt, wt, jt, ct, bt, mt;
            const tt = rt,
              Nt = tt.baf2MachineTaught;
            gt.set(tt.baf2MachinePos, {
              status: tt.baf2MachineStatus,
              power: null !== (Bt = tt.baf2MachinePower) && void 0 !== Bt ? Bt : null,
              opLeftMs: null !== (kt = tt.baf2MachineOpLeftMs) && void 0 !== kt ? kt : null,
              dug: tt.baf2MachineYield ? {
                item: tt.baf2MachineYield,
                name: Qt([tt.baf2MachineYield])[tt.baf2MachineYield]
              } : null,
              powerCap: null !== (St = tt.baf2MachinePowerCap) && void 0 !== St ? St : null,
              powerRates: null !== (Dt = tt.baf2MachinePowerRates) && void 0 !== Dt ? Dt : null,
              coupled: !0 === tt.baf2MachineCoupled,
              couplerLevel: null !== (dt = tt.baf2MachineCoupler) && void 0 !== dt ? dt : 1,
              taught: Nt,
              taughtName: Nt ? Qt([Nt])[Nt] : null,
              tier: null !== (xt = tt.baf2MachineTier) && void 0 !== xt ? xt : null,
              input: null !== (nt = tt.baf2MachineInput) && void 0 !== nt ? nt : null,
              inertCoupler: null !== (Mt = tt.baf2MachineInertCoupler) && void 0 !== Mt ? Mt : null,
              inputShort: null !== (Kt = tt.baf2MachineInputShort) && void 0 !== Kt ? Kt : null,
              field: null !== (Zt = tt.baf2MachineField) && void 0 !== Zt ? Zt : null,
              noSeeds: !0 === tt.baf2MachineNoSeeds,
              doubleRelay: !0 === tt.baf2MachineDoubleRelay,
              fuelFed: !0 === tt.baf2MachineFuelFed,
              fuelFeeds: !0 === tt.baf2MachineFuelFeeds,
              coreFull: !0 === tt.baf2MachineCoreFull,
              waterUnpowered: !0 === tt.baf2MachineWaterUnpowered,
              powerShort: !0 === tt.baf2MachinePowerShort,
              powerWait: !0 === tt.baf2MachinePowerWait,
              reactorPowered: !0 === tt.baf2MachineReactorPowered,
              fuelLeftMs: null !== (Xt = tt.baf2MachineFuelLeftMs) && void 0 !== Xt ? Xt : null,
              burning: null !== (wt = tt.baf2MachineBurning) && void 0 !== wt ? wt : null,
              fuelKeep: null !== (jt = tt.baf2MachineFuelKeep) && void 0 !== jt ? jt : null,
              water: null !== (ct = tt.baf2MachineWater) && void 0 !== ct ? ct : null,
              farm: null !== (bt = tt.baf2MachineFarm) && void 0 !== bt ? bt : null,
              cryo: null !== (mt = tt.baf2MachineCryo) && void 0 !== mt ? mt : null
            })
          } else if ("baf2StationOpen" === tt) {
            const tt = rt.baf2Station;
            Zr.consumeServerOpen(tt, performance.now()) || uf(Wt, Nt, tt, ht)
          } else if ("baf2Power" === tt) {
            const tt = rt;
            Ct.set(tt), tt.baf2PowerOpen && (cr({
              kind: "power"
            }), (0, NS.F)())
          } else if (tt === gr.B) {
            const tt = rt;
            Tt.set(tt), tt.baf2WaterOpen && (cr({
              kind: "water"
            }), (0, NS.F)())
          } else if ("baf2RxPlans" === tt) {
            var yt, Ft, st;
            const tt = rt;
            ut.Wn(tt);
            const Bt = new Set(tt.baf2RxPlanList.map((tt => {
              let [rt, Bt, kt] = tt;
              return `${rt},${Bt},${kt}`
            })));
            vt.retain(Bt);
            const kt = null === (yt = Lt.get()) || void 0 === yt ? void 0 : yt.kind,
              St = "reactor" === kt ? null === (Ft = qt.get()) || void 0 === Ft ? void 0 : Ft.status.baf2RxAt : "battery" === kt ? null === (st = ot.get()) || void 0 === st ? void 0 : st.status.baf2BatAt : void 0;
            St && mr.has(St.join(",")) && !Bt.has(St.join(",")) && br(), mr = Bt
          } else if ("baf2RxStatus" === tt) {
            const tt = rt;
            qt.set(tt), tt.baf2RxOpen && (cr({
              kind: "reactor"
            }), (0, NS.F)())
          } else if ("baf2BatStatus" === tt) {
            const tt = rt;
            ot.set(tt), tt.baf2BatOpen && (cr({
              kind: "battery"
            }), (0, NS.F)())
          } else if ("baf2RxAlarm" === tt) vt.Wn(rt);
          else if ("baf2Bomb" === tt) Et.Wn(rt, Wt.getPositionView(Nt));
          else if ("baf2Fallout" === tt) rr.Wn(rt);
          else if ("baf2ColBeams" === tt) kr.onBeams(rt);
          else if ("baf2ColStatus" === tt) {
            const tt = rt;
            var Jt, At;
            if (kr.onStatus(tt), tt.baf2ColOpen) kr.onOpen(null !== (Jt = null === (At = Wt.gJ(Nt)) || void 0 === At ? void 0 : At.name) && void 0 !== Jt ? Jt : null), cr({
              kind: "collider"
            }), (0, NS.F)()
          } else if ("baf2Terminal" === tt) {
            const tt = rt;
            var zt;
            if (Vt.apply(tt)) tt.baf2TermReset && (cr({
              kind: "terminal"
            }), (0, NS.F)());
            else "terminal" === (null === (zt = Lt.get()) || void 0 === zt ? void 0 : zt.kind) && (Lt.set(null), (0, NS.p)())
          } else if ("baf2Core" === tt) {
            var lt;
            const tt = rt;
            if (Yt(!0 === tt.baf2CoreNuclear), function(tt, rt) {
                return "core" === (null === tt || void 0 === tt ? void 0 : tt.kind) && rt.baf2CoreTier > tt.core.message.baf2CoreTier
              }(Lt.get(), tt)) return void(0, NS.p)();
            if (tt.baf2CoreRefresh && "core" !== (null === (lt = Lt.get()) || void 0 === lt ? void 0 : lt.kind)) return;
            cr({
              kind: "core",
              core: Gf(tt, Qt)
            }), tt.baf2CoreRefresh || (0, NS.F)()
          } else if ("baf2WrenchUndo" === tt) {
            const {
              baf2WrenchPos: tt,
              baf2WrenchBlock: Bt
            } = rt;
            Wt.wn(tt[0], tt[1], tt[2], Bt)
          } else if ("baf2Toast" === tt) {
            const tt = rt;
            et.heard(performance.now(), tt.baf2ToastMs), Ot.show(tt)
          } else if ("baf2Area" === tt) Pt.arrive(rt, null !== Lt.get());
          else if ("baf2Quest" === tt) {
            const tt = rt;
            Yt(!0 === tt.baf2QuestNuclear), ht.set(tt, function(tt, rt) {
              var Bt, kt, St, Nt, gt;
              const Lt = [];
              for (const [, , dt, , , , , , xt, nt] of tt.baf2QuestSteps) null !== dt && Lt.push(dt), Lt.push(...null !== xt && void 0 !== xt ? xt : [], ...null !== nt && void 0 !== nt ? nt : []);
              tt.baf2QuestReward && Lt.push(tt.baf2QuestReward);
              const Yt = null === (Bt = tt.baf2QuestSide) || void 0 === Bt ? void 0 : Bt[2][2];
              Yt && Lt.push(Yt), Lt.push(...null !== (kt = null === (St = tt.baf2QuestSide) || void 0 === St ? void 0 : St[2][8]) && void 0 !== kt ? kt : [], ...null !== (Nt = null === (gt = tt.baf2QuestSide) || void 0 === gt ? void 0 : gt[2][9]) && void 0 !== Nt ? Nt : []);
              for (const [dt] of null !== (Dt = tt.baf2QuestAlso) && void 0 !== Dt ? Dt : []) {
                var Dt;
                Lt.push(dt)
              }
              return rt(Lt)
            }(tt, Qt)), qf(tt.baf2QuestTier)
          } else if ("baf2Route" === tt) ! function(tt, rt) {
            let {
              baf2RouteCells: Bt,
              baf2RouteInto: kt
            } = rt;
            0 !== Bt.length && kt ? tt.setRouteChevrons({
              cells: Bt.map(((tt, rt) => {
                const [St, , Nt] = function(tt, rt, Bt) {
                  const kt = Bt + 1 < tt.length ? tt[Bt + 1] : rt;
                  return [kt[0] - tt[Bt][0], 0, kt[2] - tt[Bt][2]]
                }(Bt, kt, rt);
                return {
                  pos: tt,
                  way: [St, Nt]
                }
              })),
              colour: "#ffd640",
              alpha: .8
            }) : tt.setRouteChevrons(null)
          }(Wt, rt);
          else if ("baf2QuestBook" === tt) ht.setBook(rt);
          else if ("baf2Stalls" === tt) Ut.set(rt.baf2StallCells);
          else if (tt === gB.l) it.onMoves(rt);
          else if (tt === gB.g) it.onLines(rt);
          else if ("baf2Labels" === tt) pt.Wn(rt);
          else if ("baf2DropMap" === tt) cr({
            kind: "dropMap",
            dropMap: rt
          }), (0, NS.F)();
          else if ("baf2Islands" === tt) {
            var Ht, It;
            const tt = rt;
            if (ft.syncIslandEdits(tt.baf2IslandsAnswered), !tt.baf2IslandsOpen && "islands" !== (null === (Ht = Lt.get()) || void 0 === Ht ? void 0 : Ht.kind)) return;
            if (tt.baf2IslandsOpen) {
              var Gt, Rt;
              const rt = YS.g.stack(),
                Bt = "other" !== (xr = {
                  askedAtMs: Qr,
                  reaskedAtMs: wr,
                  nowMs: Date.now(),
                  panel: null !== (Gt = null === (Rt = Lt.get()) || void 0 === Rt ? void 0 : Rt.kind) && void 0 !== Gt ? Gt : null,
                  inGameMenu: (0, DS.A)(rt),
                  everythingMenu: (0, DS.j)(rt, BB.j.SHOP) ? "shop" : (0, DS.f)(rt) ? "other" : null,
                  focusInvite: void 0 !== tt.baf2IslandsFocusInvite
                }).everythingMenu && (!!xr.focusInvite || "islands" === xr.panel && "clientGame" === xr.inGameMenu || !(xr.nowMs - xr.reaskedAtMs < hS.e) && (xr.nowMs - xr.askedAtMs < hS.e ? "core" === xr.panel && "clientGame" === xr.inGameMenu && null === xr.everythingMenu : "shop" === xr.everythingMenu || null === xr.inGameMenu));
              if (Qr = -1 / 0, wr = -1 / 0, !Bt) return void jr()
            }
            const Bt = (Lr = tt.baf2IslandsOpen, Yr = "islands" === (null === (It = Lt.get()) || void 0 === It ? void 0 : It.kind), Dr = hr, dr = Date.now(), Lr && !Yr && dr - Dr < hS.e);
            var tr;
            if (cr({
                kind: "islands",
                islands: tt,
                arrivedAtMs: Date.now(),
                backToCore: dD(Lt.get())
              }), Bt && (hr = -1 / 0, wr = Date.now(), ft.send(Br, {
                baf2IslandsAction: "open"
              })), tt.baf2IslandsOpen) "clientGame" !== (null === (tr = YS.g.topDialog()) || void 0 === tr ? void 0 : tr.menu) && (0, LS.f)(), (0, NS.F)()
          } else if ("baf2CoopTransfer" === tt) {
            var Sr;
            const tt = rt;
            tt.baf2TransferOn ? (cr({
              kind: "transfer",
              transfer: tt,
              arrivedAtMs: Date.now()
            }), (0, NS.F)()) : "transfer" === (null === (Sr = Lt.get()) || void 0 === Sr ? void 0 : Sr.kind) && (0, NS.p)()
          } else if ("baf2IslandLeft" === tt) {
            var Nr;
            Pt.dropHeld(), null !== Lt.get() && br(), "inventory" === (null === (Nr = YS.g.topDialog()) || void 0 === Nr ? void 0 : Nr.menu) && (0, LS.f)()
          } else "baf2Arc" === tt ? Ur.Wn(Wt, rt) : "baf2Blade" === tt ? Mr.onBlade(Wt, rt) : "baf2JetFlame" === tt ? ir.Wn(Wt, rt) : "baf2GearPower" === tt && Wr.Wn(rt);
          var Lr, Yr, Dr, dr, xr
        }
      };
      return Fr
    }
  },
  65343: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => gt,
      g: () => Lt
    });
    var kt = Bt(155),
      St = Bt(39372),
      Nt = Bt(6439);

    function gt(tt) {
      const rt = (0, Nt.b)(tt);
      return (0, kt.Cb)(tt, void 0 === rt ? void 0 : (0, St.displayNameOf)(rt))
    }

    function Lt(tt, rt) {
      return tt(gt(rt))
    }
  },
  65373: (tt, rt, Bt) => {
    function kt(tt, rt, Bt) {
      const kt = new Set,
        St = new ResizeObserver(Bt),
        Nt = () => {
          const rt = new Set(document.querySelectorAll(tt));
          let Nt = !1;
          for (const tt of kt) rt.has(tt) || (St.unobserve(tt), kt.delete(tt), Nt = !0);
          for (const tt of rt) kt.has(tt) || (St.observe(tt), gt.observe(tt, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), kt.add(tt));
          Nt && Bt()
        },
        gt = new MutationObserver((rt => {
          rt.some((tt => "attributes" === tt.type)) && Bt(), rt.some((rt => function(tt, rt, Bt) {
            if ("childList" !== tt.type) return !1;
            for (const kt of tt.addedNodes)
              if (kt instanceof Element && (kt.matches(rt) || kt.querySelector(rt))) return !0;
            for (const kt of tt.removedNodes)
              if (kt instanceof Element)
                for (const tt of Bt)
                  if (kt.contains(tt)) return !0;
            return !1
          }(rt, tt, kt))) && Nt()
        }));
      gt.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const Lt of rt) St.observe(Lt);
      return window.addEventListener("resize", Bt), Nt(), Bt(), () => {
        St.disconnect(), gt.disconnect(), window.removeEventListener("resize", Bt)
      }
    }
    Bt.d(rt, {
      b: () => kt
    })
  },
  65346: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Nt,
      c: () => Lt,
      f: () => gt
    });
    var kt = Bt(1128);
    const St = "(max-height: 420px), (max-width: 650px)";

    function Nt() {
      return (0, kt.b)(St)
    }

    function gt(tt) {
      return (0, kt.g)(St, tt)
    }

    function Lt() {
      return (0, kt.c)(St)
    }
  },
  65378: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Mt
    });
    var kt = Bt(931),
      St = Bt(54158);
    const Nt = 1.2,
      gt = {
        poseRig: "golem",
        physicsBodyDimensions: {
          width: .5,
          height: 2.5
        },
        hitBoxDimensions: {
          width: 2.2,
          height: 2.8
        },
        eyeHeight: 2.3,
        rideHeight: 2.3,
        gd: .5,
        Ert: !1
      },
      Lt = {
        physicsBodyDimensions: {
          width: .5,
          height: 2.5
        },
        hitBoxDimensions: {
          width: 1.8,
          height: 2.6
        },
        eyeHeight: 2.3,
        rideHeight: 2.3,
        gd: .5,
        Ert: !1
      },
      Yt = {
        physicsBodyDimensions: {
          width: kt.h.NM,
          height: kt.h.gM
        },
        hitBoxDimensions: {
          width: kt.h.NM + .4,
          height: kt.h.gM + .6
        },
        eyeHeight: kt.h.gM * kt.h.playerEyeToHeightRatio,
        rideHeight: kt.h.gM - .3,
        gd: .5,
        Ert: !1
      },
      Dt = {
        physicsBodyDimensions: {
          width: .5,
          height: .95
        },
        hitBoxDimensions: {
          width: 1.6,
          height: 1.1
        },
        eyeHeight: .9,
        rideHeight: .5,
        gd: .5,
        Ert: !1
      },
      dt = {
        physicsBodyDimensions: {
          width: .5,
          height: 1.8
        },
        hitBoxDimensions: {
          width: 1.7,
          height: 1.9
        },
        eyeHeight: 1.3,
        rideHeight: 1.3,
        gd: .5,
        Ert: !1
      },
      xt = {
        physicsBodyDimensions: {
          width: .5,
          height: 1.9
        },
        hitBoxDimensions: {
          width: 1.5,
          height: 2.1
        },
        eyeHeight: 1.9,
        rideHeight: 1,
        gd: .5,
        Ert: !1
      },
      nt = {
        physicsBodyDimensions: {
          width: .5,
          height: 1.9
        },
        hitBoxDimensions: {
          width: 1.5,
          height: 2.4
        },
        eyeHeight: 2,
        rideHeight: 1.8,
        gd: .5,
        Ert: !1
      },
      Ut = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: kt.h.NM,
            height: kt.h.gM
          },
          hitBoxDimensions: {
            width: kt.h.NM + .4,
            height: kt.h.gM + .6
          },
          eyeHeight: kt.h.gM * kt.h.playerEyeToHeightRatio,
          rideHeight: kt.h.gM - .1,
          gd: St.d.gd,
          Ert: !0
        },
        Pig: {
          poseNameRise: {
            sitting: 1.4
          },
          physicsBodyDimensions: {
            width: .5,
            height: .8
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 1.2
          },
          eyeHeight: .8,
          rideHeight: .5,
          gd: .5,
          Ert: !1
        },
        Cow: {
          physicsBodyDimensions: {
            width: .5,
            height: 1.1
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 1.4
          },
          eyeHeight: 1.2,
          rideHeight: 1,
          gd: .5,
          Ert: !1
        },
        Sheep: {
          physicsBodyDimensions: {
            width: .5,
            height: 1.1
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 1.3
          },
          eyeHeight: 1.2,
          rideHeight: .8,
          gd: .5,
          Ert: !1
        },
        Horse: {
          physicsBodyDimensions: {
            width: .5,
            height: 1.9
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 2.1
          },
          eyeHeight: 1.9,
          rideHeight: .9,
          gd: .5,
          Ert: !1
        },
        Camel: {
          modelScale: Nt,
          physicsBodyDimensions: {
            width: .6,
            height: 2.52
          },
          hitBoxDimensions: {
            width: 1.92,
            height: 2.76
          },
          eyeHeight: 2.52,
          rideHeight: 1.7999999999999998,
          gd: .5,
          Ert: !1
        },
        Slime: {
          physicsBodyDimensions: {
            width: .6,
            height: .8
          },
          hitBoxDimensions: {
            width: 1,
            height: .9
          },
          eyeHeight: .5,
          rideHeight: .5,
          gd: .5,
          Ert: !1
        },
        "Cave Golem": gt,
        "Draugr Zombie": {
          ...Yt,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": Yt,
        "Frost Golem": gt,
        "Frost Zombie": {
          ...Yt,
          defaultPose: "zombie"
        },
        "Frost Skeleton": Yt,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: kt.h.NM,
            height: kt.h.gM
          },
          hitBoxDimensions: {
            width: kt.h.NM + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          gd: .5,
          Ert: !1
        },
        Wolf: Dt,
        Bear: dt,
        Deer: {
          physicsBodyDimensions: {
            width: .5,
            height: 1.9
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 2.1
          },
          eyeHeight: 1.8,
          rideHeight: .8,
          gd: .5,
          Ert: !1
        },
        Stag: xt,
        "Gold Watermelon Stag": {
          physicsBodyDimensions: {
            width: .5,
            height: 1.9
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 2.1
          },
          eyeHeight: 1.9,
          rideHeight: 1,
          gd: .5,
          Ert: !1
        },
        Gorilla: nt,
        Wildcat: {
          physicsBodyDimensions: {
            width: .5,
            height: .7
          },
          hitBoxDimensions: {
            width: 1.5,
            height: .7
          },
          eyeHeight: .55,
          rideHeight: .4,
          gd: .5,
          Ert: !1
        },
        "Draugr Huntress": Yt,
        "Magma Golem": gt,
        "Spirit Golem": gt,
        "Spirit Wolf": Dt,
        "Spirit Bear": dt,
        "Spirit Stag": xt,
        "Spirit Gorilla": nt,
        "Draugr Warper": {
          physicsBodyDimensions: {
            width: .5,
            height: 2.5
          },
          hitBoxDimensions: {
            width: .6,
            height: 3
          },
          eyeHeight: 2.4,
          rideHeight: 2.8,
          gd: .5,
          Ert: !1
        },
        "Frost Wraith": {
          poseRig: "wraith",
          physicsBodyDimensions: {
            width: .5,
            height: 2.7
          },
          hitBoxDimensions: {
            width: .6,
            height: 2.8
          },
          eyeHeight: 2.3,
          rideHeight: 2.6,
          gd: .5,
          Ert: !1
        },
        "Draugr Reaver": {
          physicsBodyDimensions: {
            width: .5,
            height: 2.6
          },
          hitBoxDimensions: {
            width: .6,
            height: 2.7
          },
          eyeHeight: 2.2,
          rideHeight: 2.5,
          gd: .5,
          Ert: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: kt.h.NM,
            height: kt.h.gM
          },
          hitBoxDimensions: {
            width: kt.h.NM + .4,
            height: kt.h.gM + .6
          },
          eyeHeight: kt.h.gM * kt.h.playerEyeToHeightRatio,
          rideHeight: kt.h.gM - .1,
          gd: .5,
          Ert: !1
        },
        67: {
          physicsBodyDimensions: {
            width: .5,
            height: 2.5
          },
          hitBoxDimensions: {
            width: 3,
            height: 2.5
          },
          eyeHeight: 1.9,
          rideHeight: 2.5,
          gd: .5,
          Ert: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: kt.h.NM,
            height: kt.h.gM
          },
          hitBoxDimensions: {
            width: kt.h.NM + .4,
            height: kt.h.gM + .6
          },
          eyeHeight: kt.h.gM * kt.h.playerEyeToHeightRatio,
          rideHeight: kt.h.gM - .1,
          gd: .5,
          Ert: !1
        },
        "Capitano Explovissimo": {
          physicsBodyDimensions: {
            width: .5,
            height: 1.8
          },
          hitBoxDimensions: {
            width: .5,
            height: 2.5
          },
          eyeHeight: 1.5,
          rideHeight: 2,
          gd: .5,
          Ert: !1
        },
        "Desert Fennec": {
          physicsBodyDimensions: {
            width: .4,
            height: .8
          },
          hitBoxDimensions: {
            width: .8,
            height: .8
          },
          eyeHeight: .65,
          rideHeight: .6,
          gd: .5,
          Ert: !1
        },
        "Armour Collector": {
          physicsBodyDimensions: {
            width: 1,
            height: 3.5
          },
          hitBoxDimensions: {
            width: 2,
            height: 3.7
          },
          eyeHeight: 3.1,
          rideHeight: 3.6,
          gd: .5,
          Ert: !1
        },
        "Furnace Knight": {
          physicsBodyDimensions: {
            width: .8,
            height: 2.4
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 2.5
          },
          eyeHeight: 2,
          rideHeight: 2.45,
          gd: .5,
          Ert: !1
        },
        "Lil Knight": {
          physicsBodyDimensions: {
            width: .8,
            height: 2.4
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 2.55
          },
          eyeHeight: 2,
          rideHeight: 2.5,
          gd: .5,
          Ert: !1
        },
        "Glass Gremlin": {
          physicsBodyDimensions: {
            width: .6,
            height: 2.5
          },
          hitBoxDimensions: {
            width: 1,
            height: 2.6
          },
          eyeHeight: 2.2,
          rideHeight: 2.55,
          gd: .5,
          Ert: !1
        },
        "Glass Bro": {
          physicsBodyDimensions: {
            width: .8,
            height: 2.1
          },
          hitBoxDimensions: {
            width: 1.3,
            height: 2.2
          },
          eyeHeight: 1.8,
          rideHeight: 2.1,
          gd: .5,
          Ert: !1
        },
        "Lord Vulcan": {
          physicsBodyDimensions: {
            width: 1.2,
            height: 5.4
          },
          hitBoxDimensions: {
            width: 2.4,
            height: 5.4
          },
          eyeHeight: 4.1,
          rideHeight: 5.4,
          gd: .5,
          Ert: !1
        },
        Zombie: {
          ...Yt,
          defaultPose: "zombie"
        },
        Skeleton: Yt,
        Mummy: {
          ...Yt,
          defaultPose: "zombie"
        },
        Scorpion: {
          physicsBodyDimensions: {
            width: 1,
            height: .9
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 1.4
          },
          eyeHeight: .6,
          rideHeight: .9,
          gd: .5,
          Ert: !1
        },
        Vulcanite: {
          physicsBodyDimensions: {
            width: .8,
            height: 2
          },
          hitBoxDimensions: {
            width: 1.3,
            height: 2.1
          },
          eyeHeight: 1.6,
          rideHeight: 2.1,
          gd: .5,
          Ert: !1
        },
        "Evil Tome": {
          physicsBodyDimensions: {
            width: .6,
            height: .9
          },
          hitBoxDimensions: {
            width: .9,
            height: .95
          },
          eyeHeight: .6,
          rideHeight: .95,
          gd: .5,
          Ert: !1
        },
        "Magma Toad": {
          physicsBodyDimensions: {
            width: 1,
            height: 1
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 1.15
          },
          eyeHeight: 1,
          rideHeight: 1.1,
          gd: .5,
          Ert: !1
        },
        Stalker: {
          physicsBodyDimensions: {
            width: .5,
            height: 2.6
          },
          hitBoxDimensions: {
            width: .6,
            height: 2.9
          },
          eyeHeight: 2.4,
          rideHeight: 2.5,
          gd: .5,
          Ert: !1
        },
        Crone: {
          turnRate: 1.2,
          physicsBodyDimensions: {
            width: .6,
            height: 2.9
          },
          hitBoxDimensions: {
            width: .7,
            height: 3.2
          },
          eyeHeight: 2.7,
          rideHeight: 2.8,
          gd: .5,
          Ert: !1
        },
        "Iron Guardian": Lt,
        "Gold Guardian": Lt,
        "Diamond Guardian": Lt,
        "Moonstone Guardian": Lt,
        "Iron Goofy Golem": Lt,
        "Gold Goofy Golem": Lt,
        "Diamond Goofy Golem": Lt,
        "Moonstone Goofy Golem": Lt,
        "Tiki Terror": {
          poseRig: "tiki",
          physicsBodyDimensions: {
            width: 1,
            height: 4.3
          },
          hitBoxDimensions: {
            width: 2.4,
            height: 4.5
          },
          eyeHeight: 3.9,
          rideHeight: 4.3,
          gd: .5,
          Ert: !1
        }
      };

    function Mt(tt) {
      return Ut[tt]
    }
  },
  10144: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => kt
    });
    const kt = {
      "skyblock:forged:astral-astral-astral": {
        name: "Heart of the Cosmos",
        lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
        damageMultiplier: 1.8,
        cooldownMultiplier: .8,
        ability: "starfall"
      },
      "skyblock:forged:astral-moonstone-sanguine": {
        name: "Eclipse Edge",
        lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
        damageMultiplier: 1.7,
        cooldownMultiplier: .81,
        ability: "eclipseField"
      },
      "skyblock:forged:astral-diamond-moonstone": {
        name: "Starcutter",
        lore: "A blade so sharp the Forge Mother swears it once cut a falling star in two.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:astral-sanguine-magmasteel": {
        name: "Triune Flame",
        lore: "Each of Lord Vulcan's three faces, bound into one burning edge.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-magmasteel-magmasteel": {
        name: "Vulcan's Bane",
        lore: "Forged in the heat of his own rift. It remembers the way down.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-astral-sanguine": {
        name: "Comet's Wake",
        lore: "It leaves a trail of fire through the air, like something falling from very far up.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:magmasteel-sanguine-astral": {
        name: "Vulcan's Ruin",
        lore: "The Forge Mother made only one, then sat down for a long while.",
        damageMultiplier: 1.6,
        cooldownMultiplier: .83,
        ability: "warcry"
      },
      "skyblock:forged:magmasteel-iron-stone": {
        name: "Forgehand",
        lore: "A smith's sword: plain to look at, and it hits like a hammer.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .9,
        ability: "quake"
      },
      "skyblock:forged:sanguine-sanguine-sanguine": {
        name: "Crimson Covenant",
        lore: "It drinks, and so do you.",
        damageMultiplier: 1.53,
        cooldownMultiplier: .83,
        ability: "bloodPact"
      },
      "skyblock:forged:sanguine-astral-moonstone": {
        name: "Nightbloom",
        lore: "A red flower that only opens after dark.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "eclipseField"
      },
      "skyblock:forged:sanguine-iron-wood": {
        name: "Butcher's Oath",
        lore: "Heavy, honest and always hungry.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .95,
        ability: "bloodPact"
      },
      "skyblock:forged:moonstone-moonstone-moonstone": {
        name: "Lunar Requiem",
        lore: "Swung, it leaves a pale arc that lingers like a second moon.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .85,
        ability: "moonDash"
      },
      "skyblock:forged:moonstone-astral-moonstone": {
        name: "Silver Tide",
        lore: "Pulled by the same moon that pulls the sea.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .84,
        ability: "moonDash"
      },
      "skyblock:forged:diamond-diamond-diamond": {
        name: "Prism Fang",
        lore: "Every facet catches a different light, and every strike finds a different weakness.",
        damageMultiplier: 1.29,
        cooldownMultiplier: .88,
        ability: "gildedEdge",
        traits: {
          crit: 1.8
        }
      },
      "skyblock:forged:diamond-moonstone-gold": {
        name: "Jeweller's Pride",
        lore: "Too pretty to fight with. Fight with it anyway.",
        damageMultiplier: 1.24,
        cooldownMultiplier: .91,
        ability: "gildedEdge"
      },
      "skyblock:forged:gold-gold-gold": {
        name: "King's Ransom",
        lore: "Worth more than the treasure it guards.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .91,
        ability: "gildedEdge",
        traits: {
          coins: 2.5
        }
      },
      "skyblock:forged:gold-moonstone-gold": {
        name: "Midas Moon",
        lore: "Mobs it fells seem to rattle with coins.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .92,
        ability: "gildedEdge",
        traits: {
          coins: 2,
          bossBane: .6
        }
      },
      "skyblock:forged:iron-iron-iron": {
        name: "Old Faithful",
        lore: "It has never let anyone down. It never will.",
        damageMultiplier: 1.15,
        cooldownMultiplier: .94,
        ability: "warcry"
      },
      "skyblock:forged:iron-wood-wood": {
        name: "Militia Blade",
        lore: "Handed out at the outpost gate when the rift first opened.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "warcry"
      },
      "skyblock:forged:stone-stone-stone": {
        name: "Quarryman's Cleaver",
        lore: "Chipped from one block of stone, handle and all.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "quake"
      },
      "skyblock:forged:wood-wood-wood": {
        name: "Lorenzo's Lesson",
        lore: "Courage matters more than the blade. This one is mostly courage.",
        damageMultiplier: 1.06,
        cooldownMultiplier: .97,
        ability: "warcry"
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);