export const id = 12;
export const ids = [12];
export const modules = {
  39751: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Xm,
      d: () => Om
    });
    const am = new Map;

    function Xm(mm) {
      var xm;
      return null === mm ? null : null !== (xm = am.get(mm)) && void 0 !== xm ? xm : null
    }

    function Om(mm, xm) {
      return am.set(mm, xm), () => {
        am.get(mm) === xm && am.delete(mm)
      }
    }
  },
  65974: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => nm
    });
    var am = Qm(45687);
    const Xm = [0, 0, 0];
    class Om {
      constructor(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xm;
        this.pool = mm, this.origin = xm, this.count = 0, this.free = []
      }
      take() {
        var mm;
        const xm = null !== (mm = this.free.pop()) && void 0 !== mm ? mm : this.count++;
        return xm >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, xm + 1)), this.hide(xm), xm
      }
      release(mm) {
        this.hide(mm), this.free.push(mm)
      }
      write(mm, xm, Qm, Xm) {
        const {
          records: Om
        } = this.pool, {
          origin: nm
        } = this, gm = mm * am.e;
        Om[gm] = xm - nm[0], Om[gm + 1] = Qm - nm[1], Om[gm + 2] = Xm - nm[2], Om[gm + am.i] = 0, this.pool.markDirty(mm)
      }
      hide(mm) {
        this.pool.records[mm * am.e + am.i] = 1, this.pool.markDirty(mm)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class nm {
      constructor(mm, xm, Qm) {
        this.api = mm, this.model = xm, this.initialCapacity = Qm, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(mm) {
        let xm = this.kinds.get(mm);
        if (void 0 === xm) {
          const Qm = this.api.createInstancePool({
            ...this.model,
            item: mm
          }, this.initialCapacity);
          null === Qm || void 0 === Qm || Qm.setOrigin(this.origin[0], this.origin[1], this.origin[2]), xm = Qm && new Om(Qm, this.origin), this.kinds.set(mm, xm)
        }
        return xm
      }
      follow(mm) {
        const {
          origin: xm
        } = this;
        if (Math.abs(mm[0] - xm[0]) <= 512 && Math.abs(mm[1] - xm[1]) <= 512 && Math.abs(mm[2] - xm[2]) <= 512) return !1;
        xm[0] = Math.floor(mm[0]), xm[1] = Math.floor(mm[1]), xm[2] = Math.floor(mm[2]);
        for (const Qm of this.kinds.values()) null === Qm || void 0 === Qm || Qm.pool.setOrigin(xm[0], xm[1], xm[2]);
        return !0
      }
      commit() {
        for (const mm of this.kinds.values()) null === mm || void 0 === mm || mm.commit()
      }
      dispose() {
        for (const mm of this.kinds.values()) null === mm || void 0 === mm || mm.dispose();
        this.kinds.clear()
      }
    }
  },
  65937: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      default: () => qD
    });
    var am = Qm(54);
    const Xm = [{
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
      Om = 10;
    let nm = !0;

    function gm() {
      return nm
    }

    function Ym(mm) {
      nm = mm
    }
    const cm = {
      11: "uraniumLine",
      12: "centrifuge",
      13: "reactorOnline",
      14: "cryoCoolant",
      15: "moreLasers"
    };

    function Km() {
      return nm ? Xm.length : Om
    }

    function ym(mm) {
      var xm, Qm;
      return null !== (xm = null === (Qm = Xm[mm - 1]) || void 0 === Qm ? void 0 : Qm.reactorTier) && void 0 !== xm ? xm : 0
    }

    function em(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ym(mm) > 0;
      return Qm && !nm ? "hidden" : mm <= xm ? "open" : Qm ? xm < 5 ? "hidden" : xm < Om ? "teaser" : "locked" : "locked"
    }

    function Fm(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        kind: am,
        n: Xm
      } = Dm(mm);
      return {
        key: xm[am],
        params: {
          [am]: Qm ? String(Xm) : Xm
        }
      }
    }
    const bm = {
      tier: "coreTierName",
      stage: "coreStageName",
      atomic: "coreAtomicName"
    };

    function Vm(mm, xm) {
      return ym(mm) > 0 && xm < Om
    }

    function Dm(mm) {
      const xm = ym(mm);
      if (xm > 0) return {
        kind: "atomic",
        n: xm,
        short: `A${xm}`
      };
      const Qm = function(mm) {
        return mm >= 6 && mm <= 10 ? mm - 6 + 1 : 0
      }(mm);
      return Qm > 0 ? {
        kind: "stage",
        n: Qm,
        short: `S${Qm}`
      } : {
        kind: "tier",
        n: mm,
        short: String(mm)
      }
    }

    function um(mm) {
      return Xm[Math.max(1, Math.min(mm, Xm.length)) - 1]
    }

    function Pm(mm, xm) {
      return mm < xm ? function(mm) {
        var xm;
        return null !== (xm = Xm[mm]) && void 0 !== xm ? xm : null
      }(mm) : null
    }
    const tm = "baf2CoreRequest";

    function Jm(mm) {
      var xm;
      return null !== (xm = mm.baf2CoreOpen) && void 0 !== xm ? xm : Om
    }
    const Am = ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"];

    function Zm(mm) {
      return Am.includes(mm)
    }
    const km = (mm, xm) => xm.map((xm => [xm, [mm]])),
      om = Object.fromEntries([...km("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...km("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...km("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator", "Wire Mill", "Press", "Splitter", "Alloy Kiln", "Electric Drill", "Assembler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Charge Vault", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Crystal Vat", "Forge Hopper", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Belt Tunnel"]), ...km("Parts Bench", ["Motor", "Logic Board", "Machine Hull", "Power Coupler", "Voltite Cell", "Star Alloy", "Starframe", "Comet Core"]), ...km("Tool Bench", ["Recall Beacon", "Wrench", "Iron Hammer", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Sky Pack", "Starbore Drill", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"]), ...km("Machine Bench", ["Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Synthesizer", "Coolant Mixer"]), ...km("Parts Bench", ["Heat Exchanger", "Containment Plate"]), ...km("Parts Bench", ["Focus Lens"]), ...km("Machine Bench", ["Laser", "Collider"]), ...km("Atomic Bench", ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Battery Cell", "Reactor Blueprint", "Atomic Bomb", "Nova Bomb"]), ...km("Tool Bench", ["Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool"]), ...km("Machine Bench", ["Express Belt", "Fast Loader", "Dense Silo", "Mob Farm", "Wireless Terminal", "Uranium Glass", "Glow Lamp"]), ...km("Parts Bench", ["Advanced Coupler", "Nova Coupler"]), ...km("Tool Bench", ["Mob Cage"]), ...km("Tool Bench", ["Pocket Terminal"]), ...km("Tool Bench", ["Comet Beacon"]), ...km("Tool Bench", ["Nova Wrench"])]);
    new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);

    function Sm(mm) {
      var xm;
      return null !== (xm = om[mm]) && void 0 !== xm ? xm : ["Workbench"]
    }

    function Tm(mm) {
      return Sm(mm)[0]
    }
    Xm.slice(1).map(((mm, xm) => `Core Tier ${xm+2}`));
    var rm = Qm(10442);
    const dm = ["on", "hud", "off"];

    function sm(mm) {
      return "on" === mm
    }
    const Gm = "baf2RxRequest";

    function fm(mm, xm) {
      for (var Qm = arguments.length, am = new Array(Qm > 2 ? Qm - 2 : 0), Xm = 2; Xm < Qm; Xm++) am[Xm - 2] = arguments[Xm];
      return {
        baf2RxAt: [mm[0], mm[1], mm[2]],
        baf2RxVerb: xm,
        baf2RxArgs: am
      }
    }
    const hm = 2,
      Um = 4,
      Nm = 8,
      wm = 16,
      Im = 32,
      Em = 64,
      Bm = 128,
      pm = 256,
      lm = 512;
    var Mm = Qm(135);
    const im = "Mob Farm",
      Wm = {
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
      jm = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
      qm = {
        1: 20,
        2: 60,
        3: 120
      },
      zm = "Caged ",
      Lm = " Spawner Block";

    function Cm(mm) {
      return `lifeform:${(0,Mm.jd)(mm)}`
    }

    function Rm(mm) {
      if (!mm) return null;
      if (mm.startsWith(zm)) {
        const xm = mm.slice(6);
        return jm.includes(xm) ? xm : null
      }
      if (mm.endsWith(Lm)) {
        const xm = mm.slice(0, -14);
        return void 0 !== Wm[xm] ? xm : null
      }
      return null
    }

    function Hm(mm) {
      return !0 === mm.mobFarm
    }

    function mx(mm, xm) {
      return qm[Wm[xm]] * mm.opMs / 1e3
    }
    const xx = new Map;
    const Qx = "baf2IslandsRequest",
      ax = "baf2CoopRequest";

    function Xx(mm) {
      const xm = Xm.findIndex((xm => xm.unlocks.includes(mm)));
      return xm < 0 ? 1 : xm + 1
    }

    function Ox(mm) {
      return Math.floor(mm).toLocaleString("en-US")
    }
    var nx = Qm(65951);
    const gx = "baf2TerminalRequest";

    function Yx(mm, xm) {
      const Qm = "number" === typeof mm ? mm : "one" === mm ? 1 : "stack" === mm ? 99 : xm;
      return Math.min(xm, Qm)
    }
    const vx = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];

    function cx(mm) {
      return [0, 1, 2, 3].map((xm => 0 !== (mm & 1 << xm)))
    }

    function Kx(mm) {
      const xm = [];
      for (let Qm = 8; Qm + 2 < mm.length; Qm += 3) xm.push([mm[Qm], mm[Qm + 1], mm[Qm + 2]]);
      return {
        focus: [mm[0], mm[1], mm[2]],
        lasers: cx(mm[3]),
        open: cx(mm[4]),
        live: cx(mm[5]),
        on: 1 === mm[6],
        state: vx[mm[7]],
        blockers: xm
      }
    }
    const yx = "baf2ColRequest",
      ex = [{
        item: "Raw Voltite",
        chance: .55
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }],
      Fx = [{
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
    const bx = "Biomass",
      Vx = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", "Autumn Fern", "Dead Bush", "Cactus", "Red Mushroom", "Brown Mushroom", "Vines", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Palm Sapling", "Pear Sapling", "Cherry Sapling", "Spectral Sapling", "Mango Sapling"];

    function Dx(mm) {
      return {
        input: bx,
        inputAmount: 1,
        output: mm,
        outputAmount: 1
      }
    }
    const ux = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthesizer", "Mob Farm", "Coolant Mixer"],
      Px = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
      tx = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
      Jx = function(mm, xm) {
        return {
          input: mm,
          inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          output: xm,
          outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bonus: arguments.length > 4 ? arguments[4] : void 0
        }
      },
      Ax = function(mm, xm) {
        return {
          ...Jx(mm, xm, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
          nuclear: !0
        }
      },
      Zx = Px.map((mm => Ax(mm, "Biomass", 2))),
      kx = {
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
          recipes: [Jx("Raw Iron", "Iron Grit", 2, 1, {
            item: "Gold Grit",
            chance: .05
          }), Jx("Raw Copper", "Copper Grit", 2, 1, {
            item: "Iron Grit",
            chance: .1
          }), Jx("Raw Gold", "Gold Grit", 2), Jx("Messy Stone", "Sand"), Jx("Gravel", "Sand"), Jx("Raw Voltite", "Voltite Dust", 2), Jx("Moonstone", "Moonstone Dust", 4), Jx("Wheat Seeds", "Fertiliser"), Jx("Raw Uranium", "Uranium Grit", 2), Ax("Mossy Messy Stone", "Sand"), ...Zx],
          couplable: !0
        },
        Smelter: {
          kind: "Smelter",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [Jx("Iron Grit", "Iron Bar"), Jx("Copper Grit", "Copper Bar"), Jx("Gold Grit", "Gold Bar"), Jx("Raw Iron", "Iron Bar"), Jx("Raw Copper", "Copper Bar"), Jx("Raw Gold", "Gold Bar"), Jx("Sand", "Glass"), Jx("Messy Stone", "Stone"), ...Mm.sc.map((mm => Jx(mm, "Charcoal", 1, 4))), Jx("Wheat", "Bread", 1, 2), ...Px.map(((mm, xm) => Ax(mm, tx[xm])))],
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
          recipes: [Jx("Iron Bar", "Iron Plate"), Jx("Gold Bar", "Gold Plate")],
          powerPerOp: 24
        },
        "Wire Mill": {
          kind: "Wire Mill",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [Jx("Copper Bar", "Copper Wire", 3)],
          powerPerOp: 24
        },
        "Alloy Kiln": {
          kind: "Alloy Kiln",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [Jx("Iron Grit", "Steel Bar", 1, 2)],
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
          recipes: [Jx("Raw Iron", "Iron Grit", 3, 1, {
            item: "Gold Grit",
            chance: .05
          }), Jx("Raw Copper", "Copper Grit", 3, 1, {
            item: "Iron Grit",
            chance: .1
          }), Jx("Raw Gold", "Gold Grit", 3), Jx("Raw Voltite", "Voltite Dust", 3), Jx("Messy Stone", "Sand", 2), Jx("Gravel", "Sand", 2), Jx("Moonstone", "Moonstone Dust", 6), Jx("Raw Uranium", "Uranium Grit", 3), Ax("Mossy Messy Stone", "Sand", 2), ...Zx],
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
          table: ex
        },
        "Crystal Vat": {
          kind: "Crystal Vat",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [Jx("Coal", "Diamond", 1, 24), Jx("Voltite Dust", "Moonstone", 1, 12)],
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
        ...nx.h
      },
      ox = {
        Crusher: [Jx("Spent Pellet", "Glow Dust"), Jx("Wheat Seeds", "Biomass"), Jx("Wheat", "Biomass"), Jx("Dead Bush", "Biomass"), Jx("Dusk Moss", "Biomass"), Jx("Rotten Flesh", "Biomass"), Jx("Bone", "Biomass", 2)],
        "Shatter Mill": [Jx("Spent Pellet", "Glow Dust"), Jx("Wheat Seeds", "Biomass"), Jx("Wheat", "Biomass"), Jx("Dead Bush", "Biomass"), Jx("Dusk Moss", "Biomass"), Jx("Rotten Flesh", "Biomass"), Jx("Bone", "Biomass", 2), ...Mm.sc.map((mm => Jx(mm, "Biomass")))],
        Smelter: [Jx("Biomass", "Fertiliser", 2)],
        Press: [Jx("Coal", "Graphite", 1, 4)]
      },
      Sx = "Power Coupler",
      Tx = "Advanced Coupler",
      rx = "Nova Coupler",
      dx = [{
        item: Sx,
        level: 1,
        divisor: 2,
        powerPerS: 8
      }, {
        item: Tx,
        level: 2,
        divisor: 4,
        powerPerS: 32
      }, {
        item: rx,
        level: 3,
        divisor: 8,
        powerPerS: 128
      }];
    const sx = new Map;

    function Gx(mm) {
      var xm, Qm;
      return null !== (xm = null !== (Qm = mm.fuelSlot) && void 0 !== Qm ? Qm : mm.couplerSlot) && void 0 !== xm ? xm : null
    }

    function fx(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!mm.couplable) throw new Error(`${mm.kind} takes no Power Coupler`);
      let Qm = sx.get(mm);
      Qm || (Qm = [], sx.set(mm, Qm));
      let am = Qm[xm];
      if (!am) {
        var Xm;
        const {
          divisor: Om,
          powerPerS: nm
        } = dx[xm - 1], gm = mm.opMs / Om, Ym = void 0 !== mm.fluidMade || void 0 !== mm.cryoMade ? mm.powerPerOp : nm * gm / 1e3;
        am = {
          ...mm,
          fuelSlot: null,
          couplerSlot: null !== (Xm = Gx(mm)) && void 0 !== Xm ? Xm : void 0,
          opMs: gm,
          powerPerOp: Ym,
          coupled: !0
        }, xm > 1 && (am = {
          ...am,
          couplerLevel: xm
        }), Qm[xm] = am
      }
      return am
    }
    const hx = new Map;
    const Ux = new Map;

    function Nx(mm, xm) {
      if (null === xm || (Qm = xm, !Vx.includes(Qm))) return mm;
      var Qm;
      let am = Ux.get(xm);
      return am || (am = {
        ...mm,
        recipes: [Dx(xm)]
      }, Ux.set(xm, am)), am
    }

    function wx(mm) {
      return !0 === mm.synth
    }
    const Ix = (mm, xm, Qm, am) => ({
        output: mm,
        outputAmount: xm,
        tier: Qm,
        inputs: am.map((mm => {
          let [xm, Qm] = mm;
          return {
            item: xm,
            amount: Qm
          }
        }))
      }),
      Ex = Object.fromEntries([Ix("Conveyor Belt", 4, 1, [
        ["Iron Bar", 2]
      ]), Ix("Motor", 1, 2, [
        ["Iron Plate", 2],
        ["Copper Wire", 6],
        ["Iron Bar", 1]
      ]), Ix("Splitter", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), Ix("Logic Board", 1, 3, [
        ["Gold Plate", 1],
        ["Copper Wire", 6],
        ["Glass", 1]
      ]), Ix("Machine Hull", 1, 3, [
        ["Steel Bar", 4],
        ["Iron Plate", 2]
      ]), Ix("Power Coupler", 1, 3, [
        ["Logic Board", 1],
        ["Copper Wire", 4],
        ["Iron Plate", 2]
      ]), Ix("Sorting Gate", 2, 3, [
        ["Iron Plate", 2],
        ["Copper Wire", 4]
      ]), Ix("Belt Loader", 1, 3, [
        ["Iron Plate", 2],
        ["Motor", 1]
      ]), Ix("Voltite Cell", 1, 4, [
        ["Voltite Dust", 2],
        ["Steel Bar", 1],
        ["Copper Wire", 4]
      ]), Ix("Fast Belt", 4, 4, [
        ["Conveyor Belt", 4],
        ["Motor", 1],
        ["Steel Bar", 1]
      ]), Ix("Star Alloy", 1, 5, [
        ["Moonstone Dust", 1],
        ["Steel Bar", 2],
        ["Voltite Cell", 1]
      ]), Ix("Starframe", 1, 10, [
        ["Star Alloy", 4],
        ["Machine Hull", 2]
      ]), Ix("Comet Core", 1, 5, [
        ["Comet Shard", 8]
      ]), Ix("Belt Lift", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 2]
      ]), Ix("Belt Drop", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), Ix("Belt Tunnel", 2, 6, [
        ["Conveyor Belt", 2],
        ["Steel Bar", 4],
        ["Machine Hull", 1]
      ]), Ix("Fluid Pipe", 8, 11, [
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), Ix("Fluid Tank", 1, 11, [
        ["Glass", 4],
        ["Iron Plate", 2],
        ["Steel Bar", 1]
      ]), Ix("Heat Exchanger", 1, 11, [
        ["Copper Wire", 4],
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), Ix("Containment Plate", 2, 11, [
        ["Steel Bar", 2],
        ["Star Alloy", 1]
      ]), Ix("Focus Lens", 1, 14, [
        ["Diamond", 3],
        ["Moonstone", 2],
        ["Glass", 2],
        ["Glow Dust", 1]
      ]), Ix("Graphite Block", 1, 12, [
        ["Graphite", 4]
      ]), Ix("Fuel Rod", 1, 12, [
        ["Uranium Pellet", 1],
        ["Graphite", 1],
        ["Steel Bar", 2]
      ]), Ix("Coolant Channel", 1, 12, [
        ["Heat Exchanger", 1],
        ["Steel Bar", 1]
      ]), Ix("Reactor Frame", 4, 12, [
        ["Containment Plate", 1],
        ["Steel Bar", 1]
      ]), Ix("Reactor Glass", 4, 12, [
        ["Glass", 2],
        ["Steel Bar", 1]
      ]), Ix("Reactor Port", 1, 12, [
        ["Containment Plate", 2],
        ["Motor", 1],
        ["Logic Board", 1]
      ]), Ix("Battery Cell", 1, 11, [
        ["Voltite Cell", 1],
        ["Containment Plate", 1],
        ["Logic Board", 1]
      ]), Ix("Advanced Coupler", 1, 13, [
        ["Power Coupler", 1],
        ["Star Alloy", 1],
        ["Logic Board", 2]
      ]), Ix("Nova Coupler", 1, 15, [
        ["Nova Matter", 1],
        ["Star Alloy", 2],
        ["Logic Board", 1]
      ])].map((mm => [mm.output, mm]))),
      Bx = new Map;

    function px(mm, xm) {
      let Qm = kx[mm];
      if (xm.atomic && (Qm = function(mm) {
          const xm = ox[mm.kind];
          if (!xm) return mm;
          let Qm = hx.get(mm.kind);
          if (!Qm) {
            const am = new Set(xm.map((mm => mm.input))),
              Xm = mm.recipes.filter((mm => !am.has(mm.input)));
            Qm = {
              ...mm,
              recipes: [...Xm, ...xm]
            }, hx.set(mm.kind, Qm)
          }
          return Qm
        }(Qm)), Qm.synth) return Nx(Qm, xm.taught);
      if (xm.coupled && Qm.couplable) return fx(Qm, xm.level);
      const am = Qm.inputSlots && null !== xm.taught ? Ex[xm.taught] : void 0;
      if (!am) return Qm;
      const Xm = `${mm}|${am.output}`;
      let Om = Bx.get(Xm);
      return Om || (Om = {
        ...Qm,
        bench: am
      }, Bx.set(Xm, Om)), Om
    }
    const lx = ["Diamond", "Moonstone"];

    function Mx(mm) {
      return new Set(mm.flatMap((mm => mm.bonus ? [mm.output, mm.bonus.item] : [mm.output])).filter((mm => !lx.includes(mm))))
    }
    const ix = Object.values(kx).flatMap((mm => mm.recipes));
    Mx(ix.filter((mm => !0 !== mm.nuclear))), Mx([...ix.filter((mm => !0 === mm.nuclear)), ...Object.values(ox).flat()]);

    function Wx(mm) {
      return null === mm.inputSlot && void 0 === mm.inputSlots && void 0 === mm.powerMade && void 0 === mm.fluidMade && !mm.treeCutter && void 0 === mm.table
    }

    function jx(mm) {
      return !0 === mm.treeCutter
    }
    const qx = ["Voltite Cell"];

    function zx(mm) {
      var xm, Qm;
      return null !== (xm = null === (Qm = mm.fuels) || void 0 === Qm ? void 0 : Qm.some((mm => qx.includes(mm)))) && void 0 !== xm && xm
    }
    const Lx = {
        Coal: 32e3,
        Charcoal: 32e3,
        ...Object.fromEntries(Mm.sc.map((mm => [mm, 8e3]))),
        ...Object.fromEntries(Mm.Nc.map((mm => [mm, 2e3]))),
        "Voltite Cell": 12e4
      },
      Cx = {
        "Coal Deposit": "Coal",
        "Iron Deposit": "Raw Iron",
        "Stone Deposit": "Messy Stone",
        "Copper Deposit": "Raw Copper",
        "Gold Deposit": "Raw Gold",
        "Voltite Deposit": "Raw Voltite",
        "Uranium Deposit": "Raw Uranium"
      },
      Rx = {
        "Uranium Deposit": 4e3
      };

    function Hx(mm) {
      var xm;
      return null !== (xm = Object.keys(Cx).find((xm => Cx[xm] === mm))) && void 0 !== xm ? xm : null
    }

    function mQ(mm) {
      return ux.includes(mm)
    }

    function xQ(mm) {
      return !0 !== mm.nuclear || gm()
    }
    var QQ = Qm(454);
    var aQ = Qm(10515),
      XQ = Qm(10453),
      OQ = Qm(10532),
      nQ = Qm(10508);
    const gQ = "Reactor Controller",
      YQ = "Reactor Port",
      vQ = "Battery Cell",
      cQ = ["fuel", "water", "waste"],
      KQ = {
        fuel: YQ,
        water: "Reactor Port|meta|rot1|Water",
        waste: "Reactor Port|meta|rot1|Waste"
      },
      yQ = {
        1: [0, 0, 1],
        2: [1, 0, 0],
        3: [0, 0, -1],
        4: [-1, 0, 0]
      },
      eQ = {
        reactor: {
          min: 4,
          max: 12
        },
        battery: {
          min: 2,
          max: 12
        }
      },
      FQ = "Reactor Frame",
      bQ = "Reactor Glass",
      VQ = {
        edge: [FQ],
        cap: [bQ, YQ],
        wall: [bQ, YQ],
        inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
        ctrl: [gQ]
      },
      DQ = {
        edge: [vQ],
        cap: [vQ],
        wall: [vQ],
        inside: [vQ],
        ctrl: [vQ]
      },
      uQ = ["edge", "cap", "wall", "inside"],
      PQ = ["Reactor Slag"];

    function tQ(mm) {
      return PQ.includes(JQ(mm))
    }

    function JQ(mm) {
      const xm = mm.indexOf("|");
      return xm < 0 ? mm : mm.slice(0, xm)
    }

    function AQ(mm) {
      return JQ(mm) === gQ ? "reactor" : null
    }

    function ZQ(mm) {
      return JQ(mm) !== YQ ? null : mm.endsWith("|Water") ? "water" : mm.endsWith("|Waste") ? "waste" : "fuel"
    }

    function kQ(mm) {
      const xm = ZQ(mm);
      return null === xm ? null : TQ(KQ[cQ[(cQ.indexOf(xm) + 1) % cQ.length]], function(mm) {
        return mm.includes(oQ)
      }(mm))
    }
    const oQ = "|meta|rot1|Formed",
      SQ = new Set([FQ, bQ, YQ]);

    function TQ(mm, xm) {
      var Qm;
      const am = JQ(mm);
      if (!SQ.has(am)) return mm;
      if (am !== YQ) return xm ? am + oQ : am;
      const Xm = null !== (Qm = ZQ(mm)) && void 0 !== Qm ? Qm : "fuel";
      return xm ? "fuel" === Xm ? am + oQ : `${am}${oQ}|${"water"===Xm?"Water":"Waste"}` : KQ[Xm]
    }

    function rQ(mm, xm) {
      const Qm = qQ(mm, xm);
      if ("Air" === Qm) return !1;
      const am = "reactor" === mm ? VQ : DQ;
      return uQ.some((mm => am[mm].includes(Qm))) || "reactor" === mm && PQ.includes(Qm)
    }

    function dQ(mm) {
      return eQ[mm]
    }

    function sQ(mm) {
      var xm;
      return null !== (xm = yQ[mm]) && void 0 !== xm ? xm : yQ[1]
    }

    function GQ(mm) {
      const [xm, , Qm] = sQ(mm);
      return [Qm, 0, -xm]
    }

    function fQ(mm, xm, Qm, am, Xm, Om) {
      return {
        ctrl: [mm[0], mm[1], mm[2]],
        rot: yQ[xm] ? xm : 1,
        w: Qm,
        h: am,
        d: Xm,
        cu: Om[0],
        cv: Om[1]
      }
    }

    function hQ(mm, xm) {
      return "reactor" === mm ? [Math.floor((xm - 1) / 2), 0] : [0, 0]
    }

    function UQ(mm, xm, Qm, am, Xm) {
      let Om = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : mm.rot;
      if (Qm === mm.w && am === mm.h && Xm === mm.d && Om === mm.rot) return mm;
      const [nm] = hQ(xm, mm.w);
      if (mm.cu === nm && mm.cv <= 1) return fQ(mm.ctrl, Om, Qm, am, Xm, hQ(xm, Qm));
      const gm = (mm, xm) => Math.max(1, Math.min(xm, mm));
      return fQ(mm.ctrl, Om, Qm, am, Xm, [gm(mm.cu, Qm - 2), 0 === mm.cv ? 0 : gm(mm.cv, am - 2)])
    }
    const NQ = 11,
      wQ = 2 * NQ + 1;
    new Uint8Array(wQ * wQ * wQ);

    function IQ(mm) {
      return mm.w * mm.h * mm.d
    }

    function EQ(mm) {
      const xm = GQ(mm.rot);
      return [mm.ctrl[0] - xm[0] * mm.cu, mm.ctrl[1] - mm.cv, mm.ctrl[2] - xm[2] * mm.cu]
    }

    function BQ(mm) {
      return mm.cv * mm.d * mm.w + mm.cu
    }

    function pQ(mm, xm) {
      const Qm = xm % mm.w,
        am = Math.floor(xm / mm.w) % mm.d;
      return [Qm, Math.floor(xm / (mm.w * mm.d)), am]
    }

    function lQ(mm, xm) {
      const [Qm, am, Xm] = pQ(mm, xm), Om = EQ(mm), nm = sQ(mm.rot), gm = GQ(mm.rot);
      return [Om[0] + gm[0] * Qm - nm[0] * Xm, Om[1] + am, Om[2] + gm[2] * Qm - nm[2] * Xm]
    }

    function MQ(mm, xm) {
      const Qm = EQ(mm),
        am = sQ(mm.rot),
        Xm = GQ(mm.rot),
        Om = xm[0] - Qm[0],
        nm = xm[2] - Qm[2],
        gm = Om * Xm[0] + nm * Xm[2],
        Ym = -(Om * am[0] + nm * am[2]),
        cm = xm[1] - Qm[1];
      return gm < 0 || gm >= mm.w || cm < 0 || cm >= mm.h || Ym < 0 || Ym >= mm.d ? -1 : (cm * mm.d + Ym) * mm.w + gm
    }

    function iQ(mm, xm) {
      if (xm === BQ(mm)) return "ctrl";
      const [Qm, am, Xm] = pQ(mm, xm), Om = 0 === am || am === mm.h - 1, nm = Number(0 === Qm || Qm === mm.w - 1) + Number(Om) + Number(0 === Xm || Xm === mm.d - 1);
      return nm >= 2 ? "edge" : 1 === nm ? Om ? "cap" : "wall" : "inside"
    }

    function WQ(mm, xm) {
      const [Qm, am, Xm] = pQ(mm, xm);
      return 0 === Qm || Qm === mm.w - 1 || 0 === am || am === mm.h - 1 || 0 === Xm || Xm === mm.d - 1 ? -1 : ((am - 1) * (mm.d - 2) + (Xm - 1)) * (mm.w - 2) + (Qm - 1)
    }

    function jQ(mm, xm) {
      const Qm = mm.w - 2,
        am = mm.d - 2,
        Xm = xm % Qm + 1,
        Om = Math.floor(xm / Qm) % am + 1;
      return ((Math.floor(xm / (Qm * am)) + 1) * mm.d + Om) * mm.w + Xm
    }

    function qQ(mm, xm) {
      const Qm = JQ(xm);
      return "reactor" === mm && Qm === gQ ? FQ : Qm
    }

    function zQ(mm, xm, Qm) {
      const am = "ctrl" === xm ? JQ(Qm) : qQ(mm, Qm);
      return ("reactor" === mm ? VQ : DQ)[xm].includes(am) ? "ok" : "Air" === am ? "missing" : rQ(mm, Qm) ? "wrong" : "blocked"
    }

    function LQ(mm, xm) {
      return "battery" === mm ? vQ : "inside" === xm ? null : function(mm, xm) {
        if ("inside" === xm || "ctrl" === xm || "battery" === mm) return null;
        return "edge" === xm ? FQ : bQ
      }(mm, xm)
    }
    const CQ = {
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
      RQ = "Collider",
      HQ = "Laser",
      ma = "Star Alloy",
      xa = "Glow Dust",
      Qa = [RQ, "_Collider Focus"];

    function aa(mm) {
      return Qa.indexOf(JQ(mm))
    }

    function Xa(mm) {
      return JQ(mm) === HQ
    }

    function Oa(mm) {
      return [
        [mm[0], mm[1], mm[2]],
        [mm[0], mm[1] + 1, mm[2]]
      ]
    }
    const na = [
      [0, 0, -1],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0]
    ];

    function ga(mm, xm, Qm) {
      const am = na[xm];
      return [mm[0] + am[0] * Qm, mm[1], mm[2] + am[2] * Qm]
    }

    function Ya(mm, xm) {
      if (xm[1] !== mm[1]) return null;
      const Qm = xm[0] - mm[0],
        am = xm[2] - mm[2];
      if (0 !== Qm === (0 !== am)) return null;
      const Xm = Math.abs(Qm + am);
      if (Xm > CQ.LASER_D) return null;
      return {
        dir: am < 0 ? 0 : Qm > 0 ? 1 : am > 0 ? 2 : 3,
        Ig: Xm
      }
    }

    function va(mm, xm, Qm) {
      const am = xm => Math.abs(mm[0] - xm[0]) <= 1 && Math.abs(mm[1] - xm[1]) <= 1;
      return am(xm) || am(Qm)
    }

    function ca(mm, xm) {
      return function(mm, xm, Qm, am) {
        return [0, 1, 2, 3].map((Xm => {
          for (let Om = 1; Om <= CQ.LASER_D; Om++) {
            const nm = ga(mm, Xm, Om);
            if (va([nm[0], nm[2]], xm, Qm) || !am(nm)) return !1
          }
          return !0
        }))
      }(Oa(mm)[1], xm.spawnXZ, xm.coreXZ, (mm => mm[1] >= aQ.s && mm[1] < aQ.s + aQ.w && mm[0] >= xm.minXZ[0] && mm[0] <= xm.maxXZ[0] && mm[2] >= xm.minXZ[1] && mm[2] <= xm.maxXZ[1]))
    }
    const Ka = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];

    function ya(mm) {
      return Math.max(48 + 16 * mm, um(mm).machineAllowance)
    }
    const ea = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];

    function Fa(mm) {
      const xm = mm.split("|")[0];
      return ea.includes(xm) ? "Solar Panel" : xm === OQ.e ? "Fluid Pipe" : aa(xm) >= 0 ? "Collider" : (Qm = xm, Ka.includes(Qm) ? xm : null);
      var Qm
    }
    const ba = "buildAFactory2Game:solarPanelDescription";
    const Va = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];

    function Da(mm, xm) {
      var Qm;
      return null !== (Qm = Va.find((Qm => {
        var am;
        return (null !== (am = mm.level(Qm)) && void 0 !== am ? am : 0) >= xm
      }))) && void 0 !== Qm ? Qm : null
    }
    const ua = "buildAFactory2Game:";
    let Pa = null;
    const ta = {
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
      Ja = {
        "Mob Farm": "lookFarmEmpty",
        "Dense Silo": "lookDenseSilo",
        "Glow Lamp": "lookGlowLamp"
      },
      Aa = {
        "Forge Hopper": "lookForgeHopperNuclear"
      },
      Za = {
        "Loot Chest": `${ua}lookRuinChestName`
      };

    function ka(mm, xm) {
      var Qm, am, Xm;
      let Om = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xm;
      if ("Solar Panel" === Fa(xm)) return {
        name: (0, Mm.qd)(mm.displayName("Solar Panel")),
        detail: ba,
        detailItem: null
      };
      const nm = xm.endsWith(" Ore"),
        Ym = (Pa ??= new Set([...Object.keys((0, XQ.h)()), ...Object.keys((0, OQ.x)())].map((mm => mm.split("|")[0]))), Pa).has(xm),
        cm = nm || Ym ? null : function(mm) {
          var xm;
          return mm.endsWith(" Log") && !mm.startsWith("Barkless ") ? "lookLog" : mm.endsWith(" Sapling") ? "lookSapling" : mm.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (xm = ta[mm]) && void 0 !== xm ? xm : null
        }(xm);
      if (!mm.isBlock(xm) || !nm && !Ym && null === cm) return null;
      const Km = null !== (Qm = Za[xm]) && void 0 !== Qm ? Qm : (0, Mm.ub)(xm, null !== (am = mm.displayName(Om)) && void 0 !== am ? am : mm.displayName(xm));
      if (null !== cm) return {
        name: Km,
        detail: `${ua}${cm}`,
        detailItem: null
      };
      const ym = null !== (Xm = Ja[xm]) && void 0 !== Xm ? Xm : gm() ? Aa[xm] : void 0;
      if (Ym && void 0 !== ym) return {
        name: Km,
        detail: `${ua}${ym}`,
        detailItem: null
      };
      const em = Cx[xm];
      if (void 0 !== em) return {
        name: Km,
        detail: `${ua}lookDeposit`,
        detailItem: (0, Mm.ub)(em, mm.displayName(em))
      };
      const Fm = mm.harvestLevel(xm);
      if (nm && "rock" === mm.harvestType(xm) && 0 !== Fm) {
        const xm = Da(mm, null !== Fm && void 0 !== Fm ? Fm : 0);
        if (xm === Va[0]) return {
          name: Km,
          detail: `${ua}lookAnyPickaxe`,
          detailItem: null
        };
        if (null !== xm) return {
          name: Km,
          detail: `${ua}lookPickaxe`,
          detailItem: (0, Mm.ub)(xm, mm.displayName(xm))
        }
      }
      return {
        name: Km,
        detail: (0, Mm.qd)(mm.description(xm)),
        detailItem: null
      }
    }

    function oa(mm) {
      return mm < aQ.s - 24
    }
    const Sa = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);
    const Ta = "Wrench",
      ra = "Nova Wrench";

    function da(mm) {
      return mm === Ta || mm === ra
    }
    const sa = [...aQ.K, "Belt Lift", "Belt Drop"];
    const Ga = ["Belt Lift", "Belt Drop"],
      fa = {
        leftRight: "leftFront",
        leftFront: "frontRight",
        frontRight: null
      };

    function ha(mm) {
      return mm.split("|")[0]
    }

    function Ua(mm) {
      const xm = /\|rot(\d)/.exec(mm);
      return xm ? Number(xm[1]) : 1
    }

    function Na(mm) {
      return mm % 4 + 1
    }

    function wa(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      return 1 === xm && "" === Qm ? mm : `${mm}|meta|rot${xm}${Qm}`
    }

    function Ia(mm) {
      return ha(mm) === aQ.B ? (0, aQ.Q)(mm) ? "gateRight" : "gateLeft" : (0, aQ.U)(mm)
    }

    function Ea(mm) {
      const xm = ha(mm),
        Qm = Ua(mm);
      if (aQ.K.includes(xm)) return (0, aQ.L)(xm, Na(Qm), null);
      if (xm === aQ.j) return (0, aQ.Z)(Na(Qm), (0, aQ.S)(mm));
      if (xm === aQ.D) {
        const am = fa[(0, aQ.U)(mm)];
        return null === am ? wa(xm, Na(Qm)) : wa(xm, Qm, aQ.G[am])
      }
      return xm === aQ.B ? (0, aQ.Q)(mm) ? wa(xm, Na(Qm)) : wa(xm, Qm, aQ.o) : nQ.d.includes(xm) && !Ga.includes(xm) || mQ(xm) ? wa(xm, Na(Qm)) : null
    }

    function Ba(mm) {
      return nQ.d.includes(mm) || mQ(mm) || null !== Fa(mm)
    }

    function pa(mm) {
      return "Solar Panel" === Fa(mm)
    }
    const la = "buildAFactory2Game:",
      Ma = {
        leftFront: `${la}lookSplitDetail_leftFront`,
        frontRight: `${la}lookSplitDetail_frontRight`,
        gateRight: `${la}lookGateDetail_gateRight`
      };

    function ia(mm, xm) {
      var Qm;
      let am = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Xm = Ia(mm),
        Om = null === Xm ? null : `${la}${Xm.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${Xm}`,
        nm = null === Xm ? null : null !== (Qm = Ma[Xm]) && void 0 !== Qm ? Qm : null;
      if (da(xm) && am) {
        const Qm = ha(mm);
        return xm === ra && gm() && function(mm) {
          return sa.includes(ha(mm))
        }(mm) ? {
          mode: Om,
          detail: nm,
          next: `${la}lookNovaWrenchRun`,
          nextState: null
        } : {
          mode: Om,
          detail: nm,
          next: Ba(Qm) && !pa(Qm) ? `${la}lookWrenchPickUp` : null,
          nextState: null
        }
      }
      const Ym = da(xm) ? Ea(mm) : null;
      if (null === Ym) return {
        mode: Om,
        detail: nm,
        next: null,
        nextState: null
      };
      const cm = Ia(Ym);
      return null === cm || Ua(Ym) !== Ua(mm) ? {
        mode: Om,
        detail: nm,
        next: `${la}lookWrenchTurn`,
        nextState: null
      } : {
        mode: Om,
        detail: nm,
        next: `${la}lookWrenchNext`,
        nextState: `${la}lookWrenchState_${cm}`
      }
    }
    const Wa = ["running", "noFuel", "noInput", "outputFull", "noDeposit", "badInput", "noPower", "powerFull", "notTaught", "noTree", "treeGrowing", "noSky", "noCrops", "cropsGrowing", "fluidFull", "noWater", "noSpring", "allVoided", "noOutlet"];
    const ja = "Arc Caster",
      qa = {
        Helmet: "Voltplate Helmet",
        Chestplate: "Voltplate Chestplate",
        Gauntlets: "Voltplate Gauntlets",
        Leggings: "Voltplate Leggings",
        Boots: "Voltplate Boots"
      },
      za = (Object.values(qa), "Jet Chestplate"),
      La = "Nova Jet Chestplate",
      Ca = {
        Helmet: "Nova Helmet",
        Chestplate: "Nova Chestplate",
        Gauntlets: "Nova Gauntlets",
        Leggings: "Nova Leggings",
        Boots: "Nova Boots"
      },
      Ra = Object.values(Ca);

    function Ha(mm, xm, Qm) {
      return Math.min(function(mm) {
        return gm() && ym(mm) >= 5 ? 20 : 10
      }(Qm), Math.floor(function(mm, xm) {
        return Math.max(0, mm) + (gm() ? Math.max(0, xm) : 0)
      }(mm, xm) / 5))
    }

    function mX(mm, xm, Qm) {
      const am = Ha(xm, Qm, mm),
        Xm = ym(mm),
        Om = (Xm >= 3 ? 55 : Xm >= 1 ? 50 : mm >= 8 ? 45 : 30) + am,
        nm = Math.max(100 + am, 2 * Om);
      return {
        arcDamage: Om,
        arcPierce: mm >= 7 ? 2 : 1,
        arcChain: mm >= 10,
        barrierMax: (Xm >= 4 ? 100 : Xm >= 2 ? 90 : mm >= 9 ? 80 : mm >= 6 ? 60 : 40) + 5 * am,
        barrierRegenPerS: Xm >= 5 ? 20 : mm >= 9 ? 16 : 8,
        novaShieldMax: 150 + 5 * am,
        novaShieldRegenPerS: 32,
        bladeDamage: nm,
        bladePunch: Math.round(.5 * nm),
        forgeRank: am
      }
    }
    const xX = {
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
    var QX = Qm(39751),
      aX = Qm(5102),
      XX = Qm(5094),
      OX = Qm(16),
      nX = Qm(2162),
      gX = Qm(1351),
      YX = Qm(1361),
      vX = Qm(1349),
      cX = Qm.n(vX);

    function KX(mm) {
      return !0 === mm.field
    }
    const yX = new Set(["Iron Bar", "Copper Bar", "Gold Bar", "Steel Bar", "Iron Plate", "Motor", "Logic Board", "Relay Coil", "Machine Hull", "Voltite Cell", "Diamond", "Comet Core", "Fluid Tank", "Uranium Pellet", "Spent Pellet", "Plutonium Pellet", "Heat Exchanger", "Battery Cell", "Containment Plate", "Focus Lens", "Fuel Rod"]);

    function eX(mm) {
      return yX.has(mm) ? `buildAFactory2Game:itemPlural_${(0,Mm.jd)(mm)}` : null
    }
    var FX = Qm(1469),
      bX = Qm(1835),
      VX = Qm(2873),
      DX = Qm(2653),
      uX = Qm(1858),
      PX = Qm(42883),
      tX = Qm(23),
      JX = Qm(42878),
      AX = Qm(45703);
    const ZX = "baf2QuestView",
      kX = "baf2PlayerY",
      oX = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
    class SX {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => {};
        this.requestBook = mm, this.view = {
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
      set(mm, xm) {
        var Qm, am, Xm, Om, nm, gm, Ym, cm;
        const Km = JSON.stringify(mm.baf2QuestName) === JSON.stringify(this.view.name),
          ym = new Set(this.view.rows.filter((mm => mm.done)).map((mm => mm.id))),
          em = new Set(this.view.rows.filter((mm => mm.justFinished)).map((mm => mm.id))),
          Fm = mm.baf2QuestSide,
          bm = null !== Fm && !0 === mm.baf2QuestSideFocus;
        let Vm = !1,
          Dm = 0;
        const um = mm.baf2QuestSteps.map((mm => {
            const xm = UX(mm, oX.has(mm[0]) ? mm[0] : "" + Dm++),
              Qm = Km && xm.done && !ym.has(xm.id);
            return xm.justFinished = Qm || Km && xm.done && em.has(xm.id), Vm ||= Qm, xm
          })),
          Pm = hX(um);
        Pm >= 0 && !bm && (um[Pm].current = !0);
        const tm = !Km && null !== mm.baf2QuestName,
          Jm = JSON.stringify(Fm && [Fm[0], Fm[1]]),
          Am = Jm === JSON.stringify(null !== (Qm = null === (am = this.view.side) || void 0 === am ? void 0 : am.name) && void 0 !== Qm ? Qm : null),
          Zm = null !== Fm && !this.sidesSeen.has(Jm);
        Zm && this.sidesSeen.add(Jm), this.serverTutorial = null !== (Xm = mm.baf2QuestTutorial) && void 0 !== Xm ? Xm : "on", (null !== (Om = mm.baf2QuestTutorialSeq) && void 0 !== Om ? Om : 0) >= this.pickSeq && this.endPick();
        const km = !Km || !Am || mm.baf2QuestTier !== this.view.tier;
        this.view = {
          name: mm.baf2QuestName,
          rows: um,
          reward: mm.baf2QuestReward,
          goal: mm.baf2QuestGoal,
          pulse: this.view.pulse + (Vm || tm ? 1 : 0),
          itemNames: xm,
          side: Fm && {
            name: [Fm[0], Fm[1]],
            row: {
              ...UX(Fm[2], "side"),
              current: bm
            },
            goal: null !== (nm = Fm[3]) && void 0 !== nm ? nm : null
          },
          sideCameUpAt: Zm ? Date.now() : this.view.sideCameUpAt,
          tier: mm.baf2QuestTier,
          core: mm.baf2QuestCore,
          chapters: this.view.chapters,
          also: null !== (gm = mm.baf2QuestAlso) && void 0 !== gm ? gm : [],
          depth: null !== (Ym = mm.baf2QuestDepth) && void 0 !== Ym ? Ym : null,
          tutorial: null !== (cm = this.pickedTutorial) && void 0 !== cm ? cm : this.serverTutorial,
          tutorialKnown: !0
        }, this.LK(), Vm && this.scheduleClear(), km && this.requestBook()
      }
      setTutorial(mm) {
        return this.endPick(), this.pickedTutorial = mm, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
          this.pickTimer = null, this.pickedTutorial = null, this.view = {
            ...this.view,
            tutorial: this.serverTutorial
          }, this.LK()
        }), AX.e), this.view = {
          ...this.view,
          tutorial: mm
        }, this.LK(), this.pickSeq
      }
      onPlayerY(mm) {
        const xm = Math.floor(mm);
        xm !== this.playerY && (this.playerY = xm, this.view.depth && tX.k.LK(kX, xm))
      }
      lastPlayerY() {
        return this.playerY
      }
      setBook(mm) {
        this.view = {
          ...this.view,
          chapters: mm.baf2BookChapters
        }, this.LK()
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
            rows: this.view.rows.map((mm => mm.justFinished ? {
              ...mm,
              justFinished: !1
            } : mm))
          }, this.LK()
        }), 2400)
      }
      LK() {
        tX.k.LK(ZX, this.view, !0)
      }
    }

    function TX(mm, xm) {
      return mm.sideCameUpAt > 0 && xm - mm.sideCameUpAt < 2400
    }

    function rX(mm) {
      return (null === mm.name || dX(mm)) && null === mm.side && null !== mm.chapters
    }

    function dX(mm) {
      var xm;
      return "quest_forgeOngoing" === (null === (xm = mm.name) || void 0 === xm ? void 0 : xm[0])
    }

    function sX(mm) {
      return mm.filter((mm => !oX.has(mm.key)))
    }

    function GX(mm) {
      return mm.key.startsWith("stepCraft")
    }

    function fX(mm, xm) {
      const Qm = new Set,
        am = mm.side ? [...mm.rows, mm.side.row] : mm.rows;
      for (const Om of am)
        if (!Om.done) {
          !Om.item || xm && !GX(Om) || Qm.add(Om.item);
          for (const [mm, xm, am] of null !== (Xm = Om.chips) && void 0 !== Xm ? Xm : []) {
            var Xm;
            xm < am && Qm.add(mm)
          }
        } return Qm
    }

    function hX(mm) {
      const xm = mm.findIndex((mm => !mm.done && !mm.away));
      return xm >= 0 ? xm : mm.findIndex((mm => !mm.done))
    }

    function UX(mm, xm) {
      let [Qm, am, Xm, Om, nm, gm, Ym, cm, Km, ym] = mm;
      return {
        id: xm,
        key: Qm,
        params: am,
        item: Xm,
        amount: Om,
        total: nm,
        done: gm,
        chips: null !== Ym && void 0 !== Ym ? Ym : null,
        current: !1,
        away: !0 === cm,
        madeFor: null !== Km && void 0 !== Km ? Km : [],
        also: null !== ym && void 0 !== ym ? ym : [],
        justFinished: !1
      }
    }
    const NX = "baf2QuestItems",
      wX = new Set;
    let IX = new Set,
      EX = null;

    function BX(mm) {
      var xm;
      const Qm = sm(mm.tutorial),
        am = Qm ? fX(mm, !0) : wX;
      "inventory" === (null === (xm = gX.d.topDialog()) || void 0 === xm ? void 0 : xm.menu) ? (EX = null, (0, JX.D)(am)) : EX = am;
      const Xm = Qm ? fX(mm, !1) : wX;
      (0, PX.e)(Xm, IX) || (IX = Xm, tX.k.LK(NX, IX))
    }

    function pX() {
      const mm = tX.k.subscribe(ZX, BX),
        xm = tX.k.subscribe("appManagerUpdated|menuStack", (mm => {
          "inventory" === (0, YX.B)(mm) && (() => {
            if (EX) {
              const mm = EX;
              EX = null, (0, JX.D)(mm)
            }
          })()
        }));
      return () => {
        tX.k.unsubscribe(mm), tX.k.unsubscribe(xm)
      }
    }

    function lX() {
      return (0, uX.d)(NX, (() => IX))
    }
    var MX = Qm(65942);
    const iX = [{
      item: "Relay Coil",
      amount: 2,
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

    function WX(mm, xm) {
      return [`Deposit Seed (${mm})`, {
        item: Cx[`${mm} Deposit`],
        amount: xm
      }]
    }
    const jX = Object.fromEntries([WX("Coal", 8), WX("Iron", 8), WX("Copper", 8), WX("Gold", 6), WX("Voltite", 4), WX("Uranium", 4)]),
      qX = "Relay Coil",
      zX = new Map;

    function LX(mm) {
      let xm = zX.get(mm);
      if (!xm) {
        const Qm = Math.max(1, mm);
        xm = iX.filter((mm => {
          var xm;
          return Qm >= mm.fromTier && Qm <= (null !== (xm = mm.untilTier) && void 0 !== xm ? xm : 1 / 0)
        })).map((mm => mm.later && Qm >= mm.later.tier ? {
          ...mm,
          weight: mm.later.weight
        } : mm)), zX.set(mm, xm)
      }
      return xm
    }

    function CX(mm) {
      return LX(mm).some((mm => {
        let {
          item: xm
        } = mm;
        return xm === qX
      }))
    }

    function RX(mm) {
      return mm.startsWith("Deposit Seed (")
    }

    function HX(mm, xm) {
      const Qm = LX(mm);
      return xm ? Qm.filter((mm => xm(mm.item))) : Qm
    }

    function mO(mm) {
      return mm.reduce(((mm, xm) => mm + xm.weight), 0)
    }

    function xO(mm, xm) {
      const Qm = HX(mm, xm),
        am = mO(Qm);
      return Qm.map((mm => ({
        find: mm,
        chance: mm.weight / am
      })))
    }
    const QO = 6e4,
      aO = new Intl.NumberFormat("en-US");

    function XO(mm, xm) {
      const Qm = mm >= 10 ? Math.round(mm) : Math.round(10 * mm) / 10;
      return 0 === Qm ? "0" : `${xm}${aO.format(Qm)}`
    }

    function OO(mm) {
      return mm < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? aO.format(mm) : mm < 1e6 ? `${mm<1e5?Math.floor(mm/100)/10:Math.floor(mm/1e3)}k` : Math.floor(mm / 1e5) / 10 + "M"
    }

    function nO(mm) {
      return mm < 0 ? "\u2212" + -mm : String(mm)
    }

    function gO(mm, xm) {
      const Qm = Math.max(1, Math.round(xm));
      if (Qm < 60) return mm("buildAFactory2Game:durationSeconds", {
        seconds: String(Qm)
      });
      const am = Math.round(Qm / 60);
      if (am < 60) return mm("buildAFactory2Game:durationMinutes", {
        minutes: String(am)
      });
      const Xm = String(Math.floor(am / 60));
      return am % 60 === 0 ? mm("buildAFactory2Game:durationWholeHours", {
        hours: Xm
      }) : mm("buildAFactory2Game:durationHours", {
        hours: Xm,
        minutes: String(am % 60)
      })
    }
    var YO = Qm(65945),
      vO = Qm(1375);

    function cO(mm, xm) {
      return null !== mm && mm > xm + 1
    }

    function KO(mm) {
      const xm = 100 * mm;
      return String(xm <= 0 || xm >= 1 ? Math.round(xm) : Math.max(.1, Math.round(10 * xm) / 10))
    }

    function yO(mm) {
      let {
        item: xm,
        amount: Qm
      } = mm;
      return (0, vO.jsxs)("span", {
        className: "Baf2RecipeItem",
        children: [(0, vO.jsx)("span", {
          className: "Baf2RecipeIcon",
          children: (0, vO.jsx)(VX.d, {
            itemName: xm,
            amount: 0
          })
        }), Qm > 1 && (0, vO.jsxs)("span", {
          className: "Baf2RecipeAmount",
          children: ["\xd7", Qm]
        })]
      })
    }

    function eO(mm) {
      let {
        label: xm,
        names: Qm
      } = mm;
      const [Xm, Om] = (0, am.useState)(!1), nm = Qm.join(" / ");
      return (0, vO.jsxs)(vO.Fragment, {
        children: [(0, vO.jsx)("button", {
          type: "button",
          className: "Baf2RecipeMore",
          title: nm,
          "aria-expanded": Xm,
          onClick: () => {
            Om(!Xm)
          },
          children: xm
        }), Xm && (0, vO.jsx)("span", {
          className: "Baf2RecipeAlts",
          children: nm
        })]
      })
    }

    function FO(mm) {
      let {
        tier: xm
      } = mm;
      const {
        t: Qm
      } = (0, FX.A)(), {
        key: am,
        params: Xm
      } = Fm(xm, {
        tier: "recipeLockedTier",
        stage: "recipeLockedStage",
        atomic: "recipeLockedAtomic"
      }), Om = Qm(`buildAFactory2Game:${am}`, Xm);
      return (0, vO.jsxs)("span", {
        className: "Baf2TierTag Baf2RecipeLock",
        children: [(0, vO.jsx)(bX.d, {
          name: "lock"
        }), Om]
      })
    }
    const bO = (0, am.createContext)(null);

    function VO() {
      const {
        t: mm
      } = (0, FX.A)(), xm = (0, am.useContext)(bO);
      return (0, am.useEffect)((() => null === xm || void 0 === xm ? void 0 : xm()), [xm]), (0, vO.jsx)("span", {
        className: "Baf2RecipeQuest",
        role: "img",
        title: mm("buildAFactory2Game:recipeForQuest"),
        "aria-label": mm("buildAFactory2Game:recipeForQuest"),
        children: "!"
      })
    }

    function DO(mm) {
      let {
        title: xm,
        count: Qm,
        children: Xm,
        startOpen: Om = !0
      } = mm;
      const {
        t: nm
      } = (0, FX.A)(), [gm, Ym] = (0, am.useState)((() => Om && !(0, YO.d)())), [cm, Km] = (0, am.useState)(0), ym = (0, am.useCallback)((() => (Km((mm => mm + 1)), () => {
        Km((mm => mm - 1))
      })), []);
      return (0, vO.jsxs)("div", {
        className: cX()("Baf2Recipes", {
          Open: gm
        }),
        children: [(0, vO.jsxs)("button", {
          type: "button",
          className: "Baf2RecipesToggle SmallTextBold",
          onClick: () => {
            Ym(!gm)
          },
          "aria-expanded": gm,
          children: [nm("buildAFactory2Game:recipesToggle", {
            title: xm,
            count: String(Qm)
          }), (0, vO.jsx)("span", {
            className: "Baf2RecipesChevron",
            children: gm ? "\u25be" : "\u25b8"
          })]
        }), gm && (0, vO.jsxs)(bO.Provider, {
          value: ym,
          children: [(0, vO.jsx)("ul", {
            className: "Baf2RecipeList",
            children: Xm
          }), cm > 0 && (0, vO.jsxs)("div", {
            className: "Baf2RecipeQuestNote",
            children: [(0, vO.jsx)("span", {
              className: "Baf2RecipeQuest",
              "aria-hidden": "true",
              children: "!"
            }), nm("buildAFactory2Game:recipeForQuest")]
          })]
        })]
      })
    }
    const uO = "buildAFactory2Game:",
      PO = new Set(["Coal Deposit", "Iron Deposit", "Stone Deposit"]);
    const tO = {
        "Moonstone Dust": "Star Alloy",
        Fertiliser: "Crop Harvester"
      },
      JO = {
        "Uranium Grit": Om,
        "Raw Uranium": Om
      };

    function AO(mm) {
      var xm;
      return null !== (xm = JO[mm]) && void 0 !== xm ? xm : Math.max(Xx(mm), tO[mm] ? Xx(tO[mm]) : 1, function(mm) {
        const xm = Xm.findIndex((xm => xm.cost.some((xm => xm.item === mm))));
        return xm > Om ? xm : 1
      }(mm))
    }

    function ZO(mm, xm) {
      return kO(xm) ? AO(xm) : function(mm) {
        if (PO.has(mm)) return 1;
        const xm = Xm.findIndex((xm => xm.newDeposits.some((xm => {
          let {
            block: Qm
          } = xm;
          return Qm === mm
        }))));
        return xm < 0 ? 1 : xm + 1
      }(mm)
    }

    function kO(mm) {
      return mm in JO || ym(AO(mm)) > 0
    }

    function oO(mm, xm) {
      return px(mm, {
        coupled: !1,
        taught: null,
        atomic: gm() && xm >= 11
      }).recipes
    }

    function SO(mm, xm) {
      const Qm = em(mm, xm, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ym(mm) > 0);
      return "open" === Qm || "locked" === Qm
    }

    function TO(mm, xm) {
      return mm.map(((mm, Qm) => ({
        value: mm,
        idx: Qm,
        tier: xm(mm)
      }))).sort(((mm, xm) => mm.tier - xm.tier || mm.idx - xm.idx)).map((mm => {
        let {
          value: xm
        } = mm;
        return xm
      }))
    }

    function rO(mm, xm, Qm) {
      const am = em(mm, xm);
      if ("hidden" === am || "open" === am) return null;
      if ("teaser" === am) return {
        tag: {
          translationKey: `${uO}${Qm?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
        },
        reason: {
          translationKey: `${uO}recipeLockedAtomicTeaser`
        },
        hideIngredients: !0
      };
      const Xm = Fm(mm, {
          tier: Qm ? "craftLockTierShort" : "craftLockTier",
          stage: "craftLockStage",
          atomic: "craftLockAtomic"
        }),
        Om = Fm(mm, {
          tier: "recipeLockedTier",
          stage: "recipeLockedStage",
          atomic: "recipeLockedAtomic"
        });
      return {
        tag: {
          translationKey: `${uO}${Xm.key}`,
          params: Xm.params
        },
        reason: {
          translationKey: `${uO}${Om.key}`,
          params: Om.params
        }
      }
    }

    function dO(mm) {
      return !RX(mm)
    }

    function sO(mm) {
      let {
        seconds: xm
      } = mm;
      const {
        t: Qm
      } = (0, FX.A)();
      return (0, vO.jsx)(DO, {
        title: Qm("buildAFactory2Game:recipesCuts", {
          seconds: xm
        }),
        count: 1,
        children: (0, vO.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, vO.jsx)(yO, {
            item: "Maple Sapling",
            amount: 1
          }), (0, vO.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, vO.jsx)(yO, {
            item: "Maple Log",
            amount: 1
          }), (0, vO.jsx)("span", {
            className: "Baf2RecipeName",
            children: Qm("buildAFactory2Game:recipeAnyTree")
          })]
        })
      })
    }

    function GO(mm) {
      let {
        fertilised: xm
      } = mm;
      const {
        t: Qm
      } = (0, FX.A)();
      return (0, vO.jsxs)(DO, {
        title: Qm("buildAFactory2Game:recipesHarvests"),
        count: 2,
        children: [(0, vO.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, vO.jsx)(yO, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, vO.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, vO.jsx)(yO, {
            item: "Wheat",
            amount: 1
          }), (0, vO.jsx)(yO, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, vO.jsx)("span", {
            className: "Baf2RecipeName",
            children: Qm("buildAFactory2Game:recipeField")
          })]
        }), (0, vO.jsxs)("li", {
          className: cX()("Baf2Recipe", {
            InUse: xm
          }),
          children: [(0, vO.jsx)(yO, {
            item: "Fertiliser",
            amount: 1
          }), (0, vO.jsx)("span", {
            className: "Baf2RecipeName",
            children: Qm("buildAFactory2Game:recipeFieldFertiliser")
          })]
        })]
      })
    }

    function fO(mm) {
      let {
        tier: xm,
        seconds: Qm
      } = mm;
      const {
        t: am
      } = (0, FX.A)(), Xm = function(mm) {
        return mm >= 5 ? Fx : ex
      }(xm);
      return (0, vO.jsx)(DO, {
        title: am("buildAFactory2Game:recipesBringsUp", {
          seconds: Qm
        }),
        count: Xm.length,
        children: Xm.map((mm => {
          let {
            item: xm,
            chance: Qm
          } = mm;
          return (0, vO.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, vO.jsx)(yO, {
              item: xm,
              amount: 1
            }), (0, vO.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, MX.g)(am, xm)
            }), (0, vO.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: am("buildAFactory2Game:recipeChance", {
                percent: KO(Qm)
              })
            })]
          }, xm)
        }))
      })
    }

    function hO(mm) {
      let {
        tier: xm,
        seconds: Qm,
        noSeeds: am
      } = mm;
      const {
        t: Xm
      } = (0, FX.A)(), Om = lX(), nm = xO(xm, am ? dO : void 0), gm = am && xO(xm).length > nm.length, Ym = CX(xm);
      return (0, vO.jsxs)(DO, {
        title: Xm("buildAFactory2Game:recipesRecycles", {
          seconds: Qm
        }),
        count: nm.length,
        children: [nm.map((mm => {
          let {
            find: xm,
            chance: Qm
          } = mm;
          return (0, vO.jsxs)("li", {
            className: "Baf2Recipe",
            children: [Om.has(xm.item) && (0, vO.jsx)(VO, {}), (0, vO.jsx)(yO, {
              item: xm.item,
              amount: xm.amount
            }), (0, vO.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, MX.g)(Xm, xm.item)
            }), (0, vO.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: Xm("buildAFactory2Game:recipeChance", {
                percent: KO(Qm)
              })
            })]
          }, xm.item)
        })), gm && (0, vO.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, vO.jsx)("span", {
            className: "Baf2RecipeName",
            children: Xm("buildAFactory2Game:recipesRecyclerNoSeeds")
          })
        }), Ym && (0, vO.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, vO.jsx)("span", {
            className: "Baf2RecipeName",
            children: Xm("buildAFactory2Game:recipesRecyclerPity", {
              amount: String(2)
            })
          })
        })]
      })
    }

    function UO(mm) {
      let {
        tier: xm,
        seconds: Qm
      } = mm;
      const {
        t: am
      } = (0, FX.A)(), Xm = Object.entries(jX).filter((mm => {
        let [, {
          item: Qm
        }] = mm;
        return SO(AO(Qm), xm, kO(Qm))
      }));
      return (0, vO.jsx)(DO, {
        title: am("buildAFactory2Game:recipesRecyclesSeeds", {
          seconds: Qm
        }),
        count: Xm.length,
        children: Xm.map((mm => {
          let [xm, {
            item: Qm,
            amount: Xm
          }] = mm;
          return (0, vO.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, vO.jsx)(yO, {
              item: xm,
              amount: 1
            }), (0, vO.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, vO.jsx)(yO, {
              item: Qm,
              amount: Xm
            }), (0, vO.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, MX.g)(am, Qm)
            })]
          }, xm)
        }))
      })
    }

    function NO(mm) {
      let {
        tier: xm,
        seconds: Qm
      } = mm;
      const {
        t: am
      } = (0, FX.A)(), Xm = lX(), Om = TO(Object.entries(Cx).filter((mm => {
        let [Qm, am] = mm;
        return SO(ZO(Qm, am), xm, kO(am))
      })), (mm => {
        let [xm, Qm] = mm;
        return ZO(xm, Qm)
      }));
      return (0, vO.jsx)(DO, {
        title: am("buildAFactory2Game:recipesDigs", {
          seconds: Qm
        }),
        count: Om.length,
        children: Om.map((mm => {
          let [Qm, Om] = mm;
          const nm = ZO(Qm, Om),
            gm = nm > xm ? nm : null,
            Ym = Rx[Qm],
            cm = null === gm && Xm.has(Om);
          return (0, vO.jsxs)("li", {
            className: cX()("Baf2Recipe", {
              Locked: null !== gm,
              Far: cO(gm, xm)
            }),
            children: [cm && (0, vO.jsx)(VO, {}), (0, vO.jsx)(yO, {
              item: Qm,
              amount: 1
            }), (0, vO.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, vO.jsx)(yO, {
              item: Om,
              amount: 1
            }), (0, vO.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, MX.g)(am, Om)
            }), void 0 !== Ym && (0, vO.jsx)("span", {
              className: "Baf2RecipeMore",
              children: am("buildAFactory2Game:recipesDigsFixed", {
                perMin: String(6e4 / Ym)
              })
            }), null !== gm && (0, vO.jsx)(FO, {
              tier: gm
            })]
          }, Qm)
        }))
      })
    }

    function wO(mm) {
      var xm;
      let {
        def: Qm,
        seconds: am
      } = mm;
      const {
        t: Xm
      } = (0, FX.A)();
      return (0, vO.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, vO.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(null !== (xm = Qm.fuels) && void 0 !== xm ? xm : []).map((mm => (0, vO.jsx)(yO, {
            item: mm,
            amount: 1
          }, mm))), (0, vO.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, vO.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, vO.jsx)(bX.d, {
              name: "bolt"
            }), Xm("buildAFactory2Game:recipePower", {
              power: Ox(Qm.powerMade),
              seconds: am
            })]
          })]
        })
      })
    }

    function IO(mm) {
      let {
        def: xm
      } = mm;
      const {
        t: Qm
      } = (0, FX.A)();
      return (0, vO.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, vO.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, vO.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, vO.jsx)(bX.d, {
              name: "bolt"
            }), Qm("buildAFactory2Game:recipeMixer", {
              cryo: XO((0, nx.G)(xm, xm.cryoMade), "")
            })]
          })
        })
      })
    }

    function EO(mm) {
      let {
        def: xm
      } = mm;
      const {
        t: Qm
      } = (0, FX.A)();
      return (0, vO.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, vO.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, vO.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, vO.jsx)(bX.d, {
              name: "bolt"
            }), Qm("buildAFactory2Game:recipeCondenser", {
              power: XO((0, nx.G)(xm, xm.powerPerOp), ""),
              water: XO((0, nx.G)(xm, xm.fluidMade), "")
            })]
          })
        })
      })
    }

    function BO(mm) {
      let {
        kind: xm,
        def: Qm,
        input: am,
        tier: Xm,
        noSeeds: Om = !1
      } = mm;
      const nm = String(Qm.opMs / 1e3);
      return jx(Qm) ? (0, vO.jsx)(sO, {
        seconds: nm
      }) : Qm.field ? (0, vO.jsx)(GO, {
        fertilised: null !== am
      }) : Qm.table ? (0, vO.jsx)(fO, {
        tier: Xm,
        seconds: nm
      }) : Qm.recycles ? (0, vO.jsxs)(vO.Fragment, {
        children: [(0, vO.jsx)(hO, {
          tier: Xm,
          seconds: nm,
          noSeeds: Om
        }), (0, vO.jsx)(UO, {
          tier: Xm,
          seconds: nm
        })]
      }) : Wx(Qm) ? (0, vO.jsx)(NO, {
        tier: Xm,
        seconds: nm
      }) : void 0 !== Qm.fluidMade ? (0, vO.jsx)(EO, {
        def: Qm
      }) : void 0 !== Qm.cryoMade ? (0, vO.jsx)(IO, {
        def: Qm
      }) : void 0 !== Qm.powerMade ? (0, vO.jsx)(wO, {
        def: Qm,
        seconds: nm
      }) : (0, vO.jsx)(pO, {
        kind: xm,
        input: am,
        tier: Xm,
        seconds: nm
      })
    }

    function pO(mm) {
      let {
        kind: xm,
        input: Qm,
        tier: am,
        seconds: Xm
      } = mm;
      const {
        t: Om
      } = (0, FX.A)(), nm = lX(), gm = TO(function(mm) {
        const xm = new Map;
        for (const Xm of mm) {
          var Qm, am;
          const mm = [Xm.output, Xm.outputAmount, Xm.inputAmount, null === (Qm = Xm.bonus) || void 0 === Qm ? void 0 : Qm.item, null === (am = Xm.bonus) || void 0 === am ? void 0 : am.chance].join("|"),
            Om = xm.get(mm);
          Om ? Om.inputs.push(Xm.input) : xm.set(mm, {
            inputs: [Xm.input],
            inputAmount: Xm.inputAmount,
            output: Xm.output,
            outputAmount: Xm.outputAmount,
            bonus: Xm.bonus
          })
        }
        return [...xm.values()]
      }(oO(xm, am).filter(xQ)), (mm => AO(mm.output))).filter((mm => SO(AO(mm.output), am, kO(mm.output))));
      return (0, vO.jsx)(DO, {
        title: Om("buildAFactory2Game:recipesEach", {
          seconds: Xm
        }),
        count: gm.length,
        children: gm.map((mm => {
          const xm = null !== Qm && mm.inputs.includes(Qm),
            Xm = mm.inputs.length > 3 ? [xm ? Qm : mm.inputs[0]] : mm.inputs,
            gm = AO(mm.output) > am ? AO(mm.output) : null,
            Ym = null === gm && nm.has(mm.output);
          return (0, vO.jsxs)("li", {
            className: cX()("Baf2Recipe", {
              InUse: xm,
              Locked: null !== gm,
              Far: cO(gm, am)
            }),
            children: [Ym && (0, vO.jsx)(VO, {}), Xm.map(((xm, Qm) => (0, vO.jsxs)("span", {
              className: "Baf2RecipeInput",
              children: [Qm > 0 && (0, vO.jsx)("span", {
                className: "Baf2RecipeOr",
                children: "/"
              }), (0, vO.jsx)(yO, {
                item: xm,
                amount: mm.inputAmount
              })]
            }, xm))), Xm.length < mm.inputs.length && (0, vO.jsx)(eO, {
              label: Om("buildAFactory2Game:recipeMore", {
                count: String(mm.inputs.length - Xm.length)
              }),
              names: mm.inputs.filter((mm => !Xm.includes(mm))).map((mm => (0, MX.g)(Om, mm)))
            }), (0, vO.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, vO.jsx)(yO, {
              item: mm.output,
              amount: mm.outputAmount
            }), (0, vO.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, MX.g)(Om, mm.output)
            }), mm.bonus && (0, vO.jsxs)("span", {
              className: "Baf2RecipeBonus",
              children: [Om("buildAFactory2Game:recipeBonus", {
                percent: KO(mm.bonus.chance)
              }), (0, vO.jsx)(yO, {
                item: mm.bonus.item,
                amount: 1
              })]
            }), null !== gm && (0, vO.jsx)(FO, {
              tier: gm
            })]
          }, `${mm.output}|${mm.inputs[0]}`)
        }))
      })
    }

    function lO(mm) {
      let {
        taught: xm,
        tier: Qm
      } = mm;
      const {
        t: am
      } = (0, FX.A)(), Xm = lX(), Om = TO(Object.values(Ex), (mm => mm.tier)).filter((mm => SO(mm.tier, Qm)));
      return (0, vO.jsx)(DO, {
        title: am("buildAFactory2Game:benchCanMake"),
        count: Om.length,
        startOpen: !1,
        children: Om.map((mm => {
          const Om = mm.tier > Qm,
            nm = !Om && Xm.has(mm.output);
          return (0, vO.jsxs)("li", {
            className: cX()("Baf2Recipe", {
              InUse: mm.output === xm,
              Locked: Om,
              Far: cO(Om ? mm.tier : null, Qm)
            }),
            children: [nm && (0, vO.jsx)(VO, {}), (0, vO.jsx)(yO, {
              item: mm.output,
              amount: mm.outputAmount
            }), (0, vO.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, MX.g)(am, mm.output)
            }), (0, vO.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2190"
            }), mm.inputs.map((mm => (0, vO.jsx)(yO, {
              item: mm.item,
              amount: mm.amount
            }, mm.item))), Om && (0, vO.jsx)(FO, {
              tier: mm.tier
            })]
          }, mm.output)
        }))
      })
    }
    var MO, iO, WO, jO, qO;
    const zO = kx.Generator,
      LO = ["buildAFactory2Game:powerCoupledName", "buildAFactory2Game:powerCoupledNameAdvanced", "buildAFactory2Game:powerCoupledNameNova"],
      CO = 1e3 * (null !== (MO = zO.powerMade) && void 0 !== MO ? MO : 0) / zO.opMs,
      RO = Math.min(...(null !== (iO = zO.fuels) && void 0 !== iO ? iO : []).map((mm => Lx[mm]))) / 1e3,
      HO = kx["Volt Engine"],
      mn = 1e3 * (null !== (WO = HO.powerMade) && void 0 !== WO ? WO : 0) / HO.opMs,
      xn = Lx[null !== (jO = null === (qO = HO.fuels) || void 0 === qO ? void 0 : qO[0]) && void 0 !== jO ? jO : ""] / 1e3;

    function Qn(mm) {
      let {
        item: xm,
        label: Qm,
        value: am,
        note: Xm,
        dim: Om
      } = mm;
      return (0, vO.jsxs)("li", {
        className: cX()("Baf2PowerRow", {
          Dim: Om
        }),
        children: [(0, vO.jsx)("span", {
          className: "Baf2PowerRowIcon",
          children: (0, vO.jsx)(VX.d, {
            itemName: xm,
            amount: 0
          })
        }), (0, vO.jsxs)("span", {
          className: "Baf2PowerRowText",
          children: [(0, vO.jsx)("span", {
            className: "Baf2PowerRowLabel",
            children: Qm
          }), Xm && (0, vO.jsx)("span", {
            className: "Baf2PowerRowNote",
            children: Xm
          })]
        }), (0, vO.jsx)("span", {
          className: "Baf2PowerRowValue",
          children: am
        })]
      })
    }

    function an(mm, xm, Qm, am) {
      var Xm;
      const Om = void 0 === am ? kx[mm] : function(mm, xm) {
          if (null === xm) return mm;
          let Qm = xx.get(xm);
          return Qm || (Qm = {
            ...mm,
            powerPerOp: mx(mm, xm),
            farmMob: xm
          }, xx.set(xm, Qm)), Qm
        }(kx[mm], am),
        nm = xm && Om.couplable ? fx(Om, Qm) : Om;
      return 1e3 * (null !== (Xm = nm.powerPerOp) && void 0 !== Xm ? Xm : 0) / nm.opMs
    }

    function Xn(mm) {
      var xm, Qm, am, Xm, Om, nm, gm, Ym;
      let {
        message: cm
      } = mm;
      const {
        t: Km
      } = (0, FX.A)(), ym = (mm, xm) => Km("buildAFactory2Game:powerPerSecond", {
        rate: XO(mm, xm)
      }), [em, Fm] = cm.baf2PowerGenerators, bm = cm.baf2PowerGeneratorFuel, Vm = cm.baf2PowerSunPanels, Dm = null !== (xm = cm.baf2PowerSunShare) && void 0 !== xm ? xm : 1, um = cm.baf2PowerVaults, Pm = cm.baf2PowerUsers, [tm, Jm] = null !== (Qm = cm.baf2PowerEngines) && void 0 !== Qm ? Qm : [0, 0], Am = null !== (am = cm.baf2PowerEngineCells) && void 0 !== am ? am : 0, Zm = null !== (Xm = cm.baf2PowerPads) && void 0 !== Xm ? Xm : 0, km = null !== (Om = cm.baf2PowerCharge) && void 0 !== Om ? Om : 0, [om, Sm] = null !== (nm = cm.baf2PowerReactors) && void 0 !== nm ? nm : [0, 0], [Tm, rm] = null !== (gm = cm.baf2PowerBatteries) && void 0 !== gm ? gm : [0, 0];
      let dm = Km("buildAFactory2Game:powerEngineCells", {
        amount: String(Am)
      });
      Am > 0 && Jm > 0 && (dm = Km("buildAFactory2Game:powerEngineCellsTime", {
        amount: String(Am),
        time: gO(Km, Am * xn / Jm)
      }));
      let sm = Km("buildAFactory2Game:powerGeneratorFuel", {
        amount: String(bm)
      });
      bm > 0 && Fm > 0 && (sm = Km("buildAFactory2Game:powerGeneratorFuelTime", {
        amount: String(bm),
        time: gO(Km, bm * RO / Fm)
      }));
      const Gm = em + tm + Vm + om;
      return (0, vO.jsxs)("div", {
        className: "Baf2PowerDetails",
        children: [(0, vO.jsxs)("section", {
          children: [(0, vO.jsxs)("h3", {
            children: [Km("buildAFactory2Game:powerMaking"), (0, vO.jsx)("span", {
              children: ym(cm.baf2PowerMadePerS, "+")
            })]
          }), (0, vO.jsxs)("ul", {
            children: [0 === Gm && (0, vO.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: Km("buildAFactory2Game:powerNoMakers")
            }), em > 0 && (0, vO.jsx)(Qn, {
              item: "Generator",
              label: `${(0,MX.g)(Km,"Generator")} \xd7${em}`,
              note: `${Km("buildAFactory2Game:powerRunning",{amount:String(Fm)})} \xb7 ${sm}`,
              value: ym(Fm * CO, "+"),
              dim: 0 === Fm
            }), tm > 0 && (0, vO.jsx)(Qn, {
              item: "Volt Engine",
              label: `${(0,MX.g)(Km,"Volt Engine")} \xd7${tm}`,
              note: `${Km("buildAFactory2Game:powerRunning",{amount:String(Jm)})} \xb7 ${dm}`,
              value: ym(Jm * mn, "+"),
              dim: 0 === Jm
            }), Vm > 0 && (0, vO.jsx)(Qn, {
              item: "Solar Panel",
              label: `${(0,MX.g)(Km,"Solar Panel")} \xd7${Vm}`,
              note: Km(Dm < 1 ? "buildAFactory2Game:powerSunNoteNight" : "buildAFactory2Game:powerSunNote", {
                rate: String(4),
                night: String(2)
              }),
              value: ym(4 * Vm * Dm, "+")
            }), om > 0 && (0, vO.jsx)(Qn, {
              item: "Reactor Frame",
              label: `${Km("buildAFactory2Game:powerReactors")} \xd7${om}`,
              note: Km("buildAFactory2Game:powerRunning", {
                amount: String(Sm)
              }),
              value: ym(null !== (Ym = cm.baf2PowerReactorPerS) && void 0 !== Ym ? Ym : 0, "+"),
              dim: 0 === Sm
            })]
          })]
        }), (0, vO.jsxs)("section", {
          children: [(0, vO.jsxs)("h3", {
            children: [Km("buildAFactory2Game:powerStorage"), (0, vO.jsx)("span", {
              children: Ox(cm.baf2PowerCap)
            })]
          }), (um > 0 || Tm > 0) && (0, vO.jsxs)("ul", {
            children: [um > 0 && (0, vO.jsx)(Qn, {
              item: "Charge Vault",
              label: `${(0,MX.g)(Km,"Charge Vault")} \xd7${um}`,
              value: `+${Ox(8e3*um)}`
            }), Tm > 0 && (0, vO.jsx)(Qn, {
              item: "Battery Cell",
              label: `${Km("buildAFactory2Game:powerBatteries")} \xd7${Tm}`,
              value: `+${Ox(rm)}`
            })]
          })]
        }), (0, vO.jsxs)("section", {
          children: [(0, vO.jsxs)("h3", {
            children: [Km("buildAFactory2Game:powerUsing"), (0, vO.jsx)("span", {
              children: ym(cm.baf2PowerUsedPerS, "\u2212")
            })]
          }), (0, vO.jsxs)("ul", {
            children: [0 === Pm.length && 0 === Zm && 0 === km && (0, vO.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: Km("buildAFactory2Game:powerNoUsers")
            }), Pm.map((mm => {
              let [xm, Qm, am, Xm, Om = 1, nm] = mm, gm = Qm ? Km(LO[Om - 1], {
                name: (0, MX.g)(Km, xm)
              }) : (0, MX.g)(Km, xm);
              return void 0 !== nm && (gm = Km("buildAFactory2Game:powerFarmName", {
                name: gm,
                mob: Km(Cm(nm))
              })), (0, vO.jsx)(Qn, {
                item: xm,
                label: `${gm} \xd7${am}`,
                note: Km("buildAFactory2Game:powerRunning", {
                  amount: String(Xm)
                }),
                value: Xm > 0 ? ym(Xm * an(xm, Qm, Om, nm), "\u2212") : Km("buildAFactory2Game:powerIdle"),
                dim: 0 === Xm
              }, `${xm}|${Qm}|${Om}|${nm}`)
            })), Zm > 0 && (0, vO.jsx)(Qn, {
              item: "Charging Pad",
              label: `${(0,MX.g)(Km,"Charging Pad")} \xd7${Zm}`,
              value: Km("buildAFactory2Game:powerPadRate", {
                amount: String(60)
              })
            }), km > 0 && (0, vO.jsx)(Qn, {
              item: "Homestead Core",
              label: Km("buildAFactory2Game:powerCharge"),
              value: ym(km, "\u2212")
            }), cm.baf2PowerStarved > 0 && (0, vO.jsxs)("li", {
              className: "Baf2PowerStarved",
              children: [(0, vO.jsx)(bX.d, {
                name: "triangle-exclamation"
              }), Km("buildAFactory2Game:powerStarved", {
                amount: String(cm.baf2PowerStarved)
              })]
            })]
          })]
        })]
      })
    }
    var On = Qm(7663),
      nn = Qm(1934),
      gn = Qm(7331);
    class Yn extends gn.b {}

    function vn(mm, xm) {
      const Qm = () => {
          const Qm = mm.get();
          if (!Qm || !xm) return Qm;
          const [am, Xm, Om] = Qm.baf2PowerAt;
          return am === xm[0] && Xm === xm[1] && Om === xm[2] ? Qm : null
        },
        [Xm, Om] = (0, am.useState)(Qm);
      return (0, am.useEffect)((() => (Om(Qm()), mm.subscribe((() => {
        Om(Qm())
      })))), [mm, ...null !== xm && void 0 !== xm ? xm : []]), Xm
    }

    function cn(mm) {
      return {
        stored: mm.baf2PowerStored,
        cap: mm.baf2PowerCap,
        madePerS: mm.baf2PowerMadePerS,
        usedPerS: mm.baf2PowerUsedPerS
      }
    }

    function Kn(mm) {
      let {
        stored: xm,
        cap: Qm
      } = mm;
      return (0, vO.jsx)("div", {
        className: "Baf2PowerBar",
        children: (0, vO.jsx)("div", {
          style: {
            width: `${Math.min(100,100*xm/Math.max(1,Qm))}%`
          }
        })
      })
    }

    function yn(mm) {
      let {
        figures: xm,
        labelled: Qm = !1
      } = mm;
      const {
        t: am
      } = (0, FX.A)(), Xm = xm.madePerS - xm.usedPerS, {
        text: Om,
        draining: nm
      } = function(mm, xm) {
        let {
          stored: Qm,
          cap: am,
          madePerS: Xm,
          usedPerS: Om
        } = xm;
        const nm = Xm - Om;
        return Qm >= am ? {
          text: mm("buildAFactory2Game:powerFull"),
          draining: !1
        } : nm > .05 ? {
          text: mm("buildAFactory2Game:powerFullIn", {
            time: gO(mm, (am - Qm) / nm)
          }),
          draining: !1
        } : nm < -.05 ? {
          text: mm("buildAFactory2Game:powerEmptyIn", {
            time: gO(mm, Qm / -nm)
          }),
          draining: !0
        } : {
          text: mm("buildAFactory2Game:powerSteady"),
          draining: !1
        }
      }(am, xm);
      return (0, vO.jsxs)("div", {
        className: "Baf2PowerHeadline",
        children: [(0, vO.jsx)(Kn, {
          stored: xm.stored,
          cap: xm.cap
        }), (0, vO.jsxs)("div", {
          className: "Baf2PowerNumbers",
          children: [(0, vO.jsx)("span", {
            children: am(Qm ? "buildAFactory2Game:powerStoredLabelled" : "buildAFactory2Game:powerStored", {
              stored: Ox(xm.stored),
              cap: Ox(xm.cap)
            })
          }), (0, vO.jsxs)("span", {
            className: cX()("Baf2PowerNet", {
              Draining: nm
            }),
            children: [am("buildAFactory2Game:powerPerSecond", {
              rate: XO(Math.abs(Xm), Xm < 0 ? "\u2212" : "+")
            }), " \xb7 ", Om]
          })]
        })]
      })
    }

    function en(mm) {
      let {
        stored: xm,
        cap: Qm,
        rates: am
      } = mm;
      const {
        t: Xm
      } = (0, FX.A)();
      return am ? (0, vO.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, vO.jsx)(yn, {
          figures: {
            stored: xm,
            cap: Qm,
            madePerS: am[0],
            usedPerS: am[1]
          },
          labelled: !0
        })
      }) : (0, vO.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, vO.jsxs)("div", {
          className: "Baf2PowerHeadline",
          children: [(0, vO.jsx)(Kn, {
            stored: xm,
            cap: Qm
          }), (0, vO.jsx)("div", {
            className: "Baf2PowerNumbers",
            children: (0, vO.jsx)("span", {
              children: Xm("buildAFactory2Game:powerStoredLabelled", {
                stored: Ox(xm),
                cap: Ox(Qm)
              })
            })
          })]
        })
      })
    }

    function Fn(mm) {
      let {
        store: xm,
        close: Qm
      } = mm;
      const {
        t: am
      } = (0, FX.A)(), Xm = vn(xm);
      return (0, vO.jsx)(On.e, {
        close: Qm,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, vO.jsxs)("section", {
          className: "Baf2Panel Baf2PowerPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2PowerTitle",
          children: [(0, vO.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, vO.jsxs)("div", {
              children: [(0, vO.jsx)("h2", {
                id: "baf2PowerTitle",
                children: am("buildAFactory2Game:powerTitle")
              }), (0, vO.jsx)("p", {
                children: am("buildAFactory2Game:powerSubtitle")
              })]
            }), (0, vO.jsx)(nn.h, {
              onClick: Qm
            })]
          }), Xm && (0, vO.jsxs)("div", {
            className: "Baf2PowerBody",
            children: [(0, vO.jsx)(yn, {
              figures: cn(Xm)
            }), (0, vO.jsx)(Xn, {
              message: Xm
            })]
          })]
        })
      })
    }

    function bn(mm) {
      var xm;
      let {
        kind: Qm,
        def: Xm,
        sQ: Om,
        power: nm,
        stored: gm,
        cap: Ym
      } = mm;
      const {
        t: cm
      } = (0, FX.A)(), Km = vn(nm, Om), [ym, em] = (0, am.useState)(!1);
      return (0, vO.jsxs)("div", {
        className: "Baf2GeneratorPower",
        children: [(0, vO.jsx)(BO, {
          kind: Qm,
          def: Xm,
          input: null,
          tier: null !== (xm = null === Km || void 0 === Km ? void 0 : Km.baf2PowerTier) && void 0 !== xm ? xm : 1
        }), (0, vO.jsx)("div", {
          className: "Baf2PowerCardTitle SmallTextBold",
          children: cm("buildAFactory2Game:powerTitle")
        }), Km && (0, vO.jsx)(yn, {
          figures: cn(Km)
        }), !Km && (0, vO.jsx)(en, {
          stored: gm,
          cap: Ym,
          rates: null
        }), Km && (0, vO.jsx)("button", {
          type: "button",
          className: "Baf2PowerDetailsToggle SmallTextBold",
          onClick: () => {
            em(!ym)
          },
          "aria-expanded": ym,
          children: cm(ym ? "buildAFactory2Game:powerHideDetails" : "buildAFactory2Game:powerDetails")
        }), Km && ym && (0, vO.jsx)(Xn, {
          message: Km
        })]
      })
    }
    class Vn {
      constructor(mm) {
        this.sendMessageToServer = mm, this.islandEdits = {
          count: 0,
          lastAtMs: -1 / 0
        }
      }
      send(mm, xm) {
        this.sendMessageToServer(mm, xm)
      }
      sendIslandEdit(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        return this.islandEdits.count += 1, this.islandEdits.lastAtMs = Qm, this.send(mm, xm), this.islandEdits.count
      }
      syncIslandEdits(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const {
          islandEdits: Qm
        } = this, am = xm - Qm.lastAtMs < AX.e;
        Qm.count = am ? Math.max(Qm.count, mm) : mm
      }
    }
    const Dn = (0, am.createContext)(null);

    function un() {
      const mm = (0, am.useContext)(Dn);
      if (!mm) throw new Error("A Build a Factory 2 panel or pane outside Baf2RequestsRoot");
      return mm
    }

    function Pn(mm, xm) {
      return null !== xm && void 0 !== xm ? xm : 1 === mm
    }

    function tn(mm, xm) {
      return mm.every((mm => {
        var Qm;
        let [am, , Xm] = mm;
        return !Pn(Xm, null === (Qm = xm.get(am)) || void 0 === Qm ? void 0 : Qm.RK)
      }))
    }

    function Jn(mm, xm, Qm) {
      if (0 === mm.size) return mm;
      const am = new Map(mm);
      for (const [Xm, Om] of mm) {
        const mm = xm.find((mm => {
          let [xm] = mm;
          return xm === Xm
        }));
        (!mm || Om.RK === (1 === mm[2]) || Om.atMs < Qm) && am.delete(Xm)
      }
      return am
    }

    function An(mm) {
      var xm;
      let {
        sQ: Qm,
        input: Xm,
        drops: Om,
        seconds: nm
      } = mm;
      const {
        t: gm
      } = (0, FX.A)(), Ym = un(), [cm, Km] = (0, am.useState)(new Map);
      (0, am.useEffect)((() => {
        Om && Km((mm => Jn(mm, Om, Date.now() - AX.e)))
      }), [Om]), (0, am.useEffect)((() => {
        const mm = function(mm, xm) {
          let Qm = null;
          for (const {
              atMs: am
            }
            of mm.values()) Qm = null === Qm ? am : Math.min(Qm, am);
          return null === Qm ? null : Qm + xm
        }(cm, AX.e);
        if (null === mm || !Om) return;
        const xm = setTimeout((() => {
          Km((mm => Jn(mm, Om, Date.now() - AX.e)))
        }), Math.max(0, mm - Date.now()) + 1);
        return () => {
          clearTimeout(xm)
        }
      }), [cm, Om]);
      const ym = Rm(Xm),
        em = null !== ym && null !== Om && tn(Om, cm),
        Fm = function(mm, xm, Qm) {
          return null === mm || null === xm || tn(xm, Qm) ? 0 : qm[Wm[mm]]
        }(ym, Om, cm);
      return (0, vO.jsxs)(DO, {
        title: gm("buildAFactory2Game:farmDropsTitle", {
          seconds: nm
        }),
        count: null !== (xm = null === Om || void 0 === Om ? void 0 : Om.length) && void 0 !== xm ? xm : 0,
        children: [Fm > 0 && (0, vO.jsx)("li", {
          className: "Baf2Recipe Baf2FarmPower SmallTextLight",
          children: gm("buildAFactory2Game:farmDropsPower", {
            power: String(Fm)
          })
        }), (null === ym || !Om) && (0, vO.jsx)("li", {
          className: "Baf2Recipe SmallTextLight",
          children: gm("buildAFactory2Game:farmDropsEmpty")
        }), em && (0, vO.jsx)("li", {
          className: "Baf2Recipe Baf2FarmWarning SmallTextBold",
          children: gm("buildAFactory2Game:farmDropsAllVoided")
        }), null !== ym && (null === Om || void 0 === Om ? void 0 : Om.map((mm => {
          var xm;
          let [am, Xm, Om] = mm;
          const nm = Xm < .1 ? "buildAFactory2Game:farmDropRateLow" : "buildAFactory2Game:farmDropRate",
            ym = Pn(Om, null === (xm = cm.get(am)) || void 0 === xm ? void 0 : xm.RK);
          return (0, vO.jsxs)("li", {
            className: cX()("Baf2Recipe Baf2FarmDrop", {
              Voided: !ym
            }),
            children: [(0, vO.jsx)(yO, {
              item: am,
              amount: 1
            }), (0, vO.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, MX.g)(gm, am)
            }), (0, vO.jsx)("span", {
              className: "Baf2FarmRate",
              children: gm(nm, {
                amount: String(Xm)
              })
            }), (0, vO.jsx)("button", {
              type: "button",
              className: cX()("Baf2FarmToggle SmallTextBold", {
                Kept: ym
              }),
              "aria-pressed": ym,
              onClick: () => {
                Km(new Map(cm).set(am, {
                  RK: !ym,
                  atMs: Date.now()
                })), Ym.send("baf2FarmVoid", {
                  baf2FarmVoidAt: [Qm[0], Qm[1], Qm[2]],
                  baf2FarmVoidItem: am
                })
              },
              children: gm(ym ? "buildAFactory2Game:farmDropKeep" : "buildAFactory2Game:farmDropVoid")
            })]
          }, am)
        })))]
      })
    }
    var Zn;
    const kn = String(null !== (Zn = kx.Synthesizer.waterPerOp) && void 0 !== Zn ? Zn : 0);

    function Sn(mm) {
      let {
        sQ: xm,
        taught: Qm
      } = mm;
      const {
        t: Xm
      } = (0, FX.A)(), Om = un(), [nm, gm] = (0, am.useState)(null);
      (0, am.useEffect)((() => {
        null !== nm && Qm === nm && gm(null)
      }), [nm, Qm]);
      const Ym = null !== nm && void 0 !== nm ? nm : Qm;
      let cm = Xm("buildAFactory2Game:synthPick");
      return null !== Ym && (cm = Xm("buildAFactory2Game:synthGrows", {
        name: (0, MX.g)(Xm, Ym),
        input: (0, MX.g)(Xm, bx),
        water: kn
      })), (0, vO.jsxs)("div", {
        className: "Baf2SynthPicker",
        children: [(0, vO.jsx)("div", {
          className: cX()("Baf2SynthHeader SmallTextBold", {
            Untaught: null === Ym
          }),
          children: cm
        }), (0, vO.jsx)("ul", {
          className: "Baf2SynthGrid",
          children: Vx.map(((mm, Qm) => {
            const am = (0, MX.g)(Xm, mm),
              nm = mm === Ym;
            return (0, vO.jsx)("li", {
              children: (0, vO.jsx)("button", {
                type: "button",
                className: cX()("Baf2SynthTile", {
                  Selected: nm
                }),
                title: am,
                "aria-label": am,
                "aria-pressed": nm,
                onClick: () => {
                  nm || (gm(mm), Om.send("baf2Synth", {
                    baf2SynthAt: [xm[0], xm[1], xm[2]],
                    baf2SynthChoice: Qm
                  }))
                },
                children: (0, vO.jsx)(VX.d, {
                  itemName: mm,
                  amount: 0
                })
              })
            }, mm)
          }))
        })]
      })
    }
    const Tn = ["buildAFactory2Game:machineCoupled", "buildAFactory2Game:machineCoupledAdvanced", "buildAFactory2Game:machineCoupledNova"];

    function rn(mm) {
      let {
        kind: xm,
        tier: Qm,
        coupled: am,
        level: Xm,
        slot: Om
      } = mm;
      const {
        t: nm
      } = (0, FX.A)(), Ym = Xx(Sx);
      if (!am && null !== Qm && Qm < Ym) return (0, vO.jsxs)("div", {
        className: "Baf2UpgradeSocket Locked",
        children: [(0, vO.jsx)("span", {
          className: "Baf2UpgradeLock",
          children: (0, vO.jsx)(bX.d, {
            name: "lock"
          })
        }), (0, vO.jsx)("div", {
          className: "Baf2UpgradeCaption SmallTextLight",
          children: nm("buildAFactory2Game:upgradeLocked")
        }), (0, vO.jsx)("span", {
          className: "Baf2TierTag",
          children: nm("buildAFactory2Game:tierTag", {
            tier: String(Ym)
          })
        })]
      });
      const cm = function(mm, xm) {
          if (gm() && "Crusher" !== mm && null !== xm) {
            if (dn(rx, xm)) return {
              item: rx,
              emptyKey: "buildAFactory2Game:upgradeEmptyNova"
            };
            if (dn(Tx, xm)) return {
              item: Tx,
              emptyKey: "buildAFactory2Game:upgradeEmptyAdvanced"
            }
          }
          return {
            item: Sx,
            emptyKey: "buildAFactory2Game:upgradeEmpty"
          }
        }(xm, Qm),
        Km = nm(am ? Tn[Xm - 1] : cm.emptyKey),
        ym = null !== Qm ? function(mm, xm, Qm, am) {
          if (!gm() || !Qm || "Crusher" === mm || xm < 10) return null;
          const Xm = Xx(rx);
          if (am < 3 && Xm > 1 && (2 === am || xm >= Xm)) return {
            tier: Xm,
            lockedKey: "buildAFactory2Game:upgradeNovaLocked",
            nextKey: "buildAFactory2Game:upgradeNovaNext"
          };
          const Om = Xx(Tx);
          if (1 === am && Om > 1) return {
            tier: Om,
            lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
            nextKey: "buildAFactory2Game:upgradeAdvancedNext"
          };
          return null
        }(xm, Qm, am, Xm) : null;
      return (0, vO.jsxs)("div", {
        className: cX()("Baf2UpgradeSocket", {
          Fitted: am
        }),
        children: [(0, vO.jsxs)("div", {
          className: "Baf2UpgradeSlot",
          children: [am && Om, !am && (0, vO.jsx)("div", {
            className: "Baf2UpgradeGhost",
            children: (0, vO.jsx)(VX.d, {
              itemName: cm.item,
              amount: 0
            })
          })]
        }), (0, vO.jsxs)("div", {
          className: "Baf2UpgradeText",
          children: [(0, vO.jsx)("div", {
            className: "Baf2UpgradeTitle SmallTextBold",
            children: nm("buildAFactory2Game:upgradeTitle")
          }), (0, vO.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: Km
          }), am && Xm >= 2 && "Crusher" === xm && (0, vO.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: nm("buildAFactory2Game:couplerCrusherHint")
          }), ym && null !== Qm && Qm < ym.tier && (0, vO.jsxs)("div", {
            className: "Baf2UpgradeNext Locked SmallTextLight",
            children: [(0, vO.jsx)("span", {
              className: "Baf2UpgradeLock",
              children: (0, vO.jsx)(bX.d, {
                name: "lock"
              })
            }), nm(ym.lockedKey), (0, vO.jsx)("span", {
              className: "Baf2TierTag",
              children: nm("buildAFactory2Game:tierTag", {
                tier: String(ym.tier)
              })
            })]
          }), ym && null !== Qm && Qm >= ym.tier && (0, vO.jsx)("div", {
            className: "Baf2UpgradeNext SmallTextLight",
            children: nm(ym.nextKey)
          })]
        })]
      })
    }

    function dn(mm, xm) {
      const Qm = Xx(mm);
      return Qm > 1 && xm >= Qm
    }
    var sn = Qm(10439);
    const Gn = (0, nx.G)(kx.Condenser, kx.Condenser.fluidMade),
      fn = .05;
    class hn extends gn.b {}

    function Un(mm) {
      return XO(mm, "")
    }

    function Nn(mm, xm, Qm) {
      return mm(xm ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
        rate: Qm
      })
    }

    function wn(mm, xm, Qm, am) {
      return Qm <= fn && am <= fn ? null : am <= fn || Qm <= fn ? Nn(mm, xm, am <= fn ? XO(Qm, "+") : XO(am, "\u2212")) : mm(xm ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
        made: Un(Qm),
        used: Un(am)
      })
    }

    function In(mm, xm) {
      return Math.min(100, 100 * mm / Math.max(1, xm))
    }

    function En(mm) {
      let {
        stored: xm,
        cap: Qm,
        netPerS: am,
        rates: Xm,
        cryo: Om
      } = mm;
      const {
        t: nm
      } = (0, FX.A)(), gm = function(mm, xm, Qm, am) {
        return Qm <= 0 ? mm("buildAFactory2Game:waterNoStorage") : xm >= Qm ? mm("buildAFactory2Game:powerFull") : am > fn ? mm("buildAFactory2Game:powerFullIn", {
          time: gO(mm, (Qm - xm) / am)
        }) : am < -.05 ? xm <= 0 ? mm("buildAFactory2Game:waterEmpty") : mm("buildAFactory2Game:powerEmptyIn", {
          time: gO(mm, xm / -am)
        }) : mm("buildAFactory2Game:powerSteady")
      }(nm, xm, Qm, am), Ym = Qm > 0 && xm < Qm && Math.abs(am) <= fn, cm = nm(Om ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), Km = null !== Xm ? `${Xm} \xb7 ${gm}` : Ym ? cm : `${cm} \xb7 ${gm}`;
      return (0, vO.jsxs)(vO.Fragment, {
        children: [(0, vO.jsx)("div", {
          className: "Baf2WaterBar",
          children: (0, vO.jsx)("div", {
            style: {
              width: `${In(xm,Qm)}%`
            }
          })
        }), (0, vO.jsxs)("div", {
          className: "Baf2WaterNumbers",
          children: [(0, vO.jsx)("span", {
            children: Qm > 0 && nm("buildAFactory2Game:powerStored", {
              stored: (0, nx.Q)(xm),
              cap: (0, nx.Q)(Qm)
            })
          }), (0, vO.jsx)("span", {
            className: cX()("Baf2WaterNet", {
              Draining: am < -.05
            }),
            children: Km
          })]
        })]
      })
    }

    function Bn(mm) {
      let {
        water: xm,
        at: Qm,
        side: am = null
      } = mm;
      const {
        t: Xm
      } = (0, FX.A)(), Om = un(), [nm, gm, Ym] = xm;
      return (0, vO.jsxs)("div", {
        className: "Baf2WaterStrip",
        children: [(0, vO.jsxs)("div", {
          className: "Baf2WaterStripHead",
          children: [(0, vO.jsx)("span", {
            className: "Baf2WaterStripTitle SmallTextBold",
            children: Xm(null === am ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${am}`)
          }), (0, vO.jsx)("button", {
            type: "button",
            className: "Baf2WaterStripOpen SmallTextBold",
            onClick: () => {
              Om.send(nx.B, {
                baf2WaterAction: "open",
                baf2WaterOpenAt: [Qm[0], Qm[1], Qm[2]],
                baf2WaterOpenCryo: "cryoOut" === am
              })
            },
            children: Xm("buildAFactory2Game:waterDetails")
          })]
        }), (0, vO.jsx)(En, {
          stored: nm,
          cap: gm,
          netPerS: Ym,
          rates: Nn(Xm, "cryoOut" === am, XO(Math.abs(Ym), Ym < 0 ? "\u2212" : "+")),
          cryo: "cryoOut" === am
        })]
      })
    }

    function pn(mm, xm) {
      var Qm, am, Xm;
      const Om = !0 === xm.baf2WaterCryo,
        nm = null !== (Qm = null === (am = xm.baf2WaterMakers.find((mm => mm[0] === (Om ? nx.b : "Condenser")))) || void 0 === am ? void 0 : am[1]) && void 0 !== Qm ? Qm : 0,
        gm = [],
        Ym = (xm, Qm, am) => {
          xm > 0 && gm.push(mm(1 === xm ? Qm : am, {
            count: String(xm)
          }))
        };
      return Om ? Ym(nm, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : Ym(nm, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), Ym(null !== (Xm = xm.baf2WaterPipes) && void 0 !== Xm ? Xm : 0, "buildAFactory2Game:waterPipe", "buildAFactory2Game:waterPipes"), Ym(xm.baf2WaterTanks, "buildAFactory2Game:waterTank", "buildAFactory2Game:waterTanks"), gm.join(" \xb7 ")
    }

    function Mn(mm, xm) {
      if (!0 === xm.baf2WaterCryo) return function(mm, xm) {
        const Qm = kx[nx.b];
        switch (xm.baf2WaterThis) {
          case "pipe":
            return {
              text: mm("buildAFactory2Game:cryoThisPipe"), bad: !1
            };
          case "condenserFull":
            return {
              text: mm("buildAFactory2Game:cryoThisMixerFull"), bad: !1
            };
          case "condenserNoPower":
            return {
              text: mm("buildAFactory2Game:cryoThisMixerNoPower"), bad: !0
            };
          case "condenserNoOutlet":
            return {
              text: mm("buildAFactory2Game:cryoThisMixerNoOutlet"), bad: !0
            };
          case "mixerNoInput":
            return {
              text: mm("buildAFactory2Game:cryoThisMixerNoInput"), bad: !0
            };
          case "mixerBadInput":
            return {
              text: mm("buildAFactory2Game:cryoThisMixerBadInput"), bad: !0
            };
          case "mixerNoWater":
            return {
              text: mm("buildAFactory2Game:cryoThisMixerNoWater"), bad: !0
            };
          case "condenser": {
            var am;
            const [Xm, Om] = null !== (am = xm.baf2WaterThisRates) && void 0 !== am ? am : [(0, nx.G)(Qm, Qm.cryoMade), (0, nx.G)(Qm, Qm.powerPerOp)];
            return !0 === xm.baf2WaterDriven ? {
              text: mm("buildAFactory2Game:cryoThisMixerDriven", {
                rate: Un(Xm)
              }),
              bad: !1
            } : {
              text: mm("buildAFactory2Game:cryoThisMixer", {
                rate: Un(Xm),
                power: Un(Om)
              }),
              bad: !1
            }
          }
          default:
            return {
              text: mm("buildAFactory2Game:cryoThisUser"), bad: !1
            }
        }
      }(mm, xm);
      const Qm = !0 === xm.baf2WaterDriven,
        am = kx.Condenser;
      switch (xm.baf2WaterThis) {
        case "pipe":
          return {
            text: mm("buildAFactory2Game:waterThisPipe"), bad: !1
          };
        case "condenserFull":
          return {
            text: mm("buildAFactory2Game:waterThisCondenserFull"), bad: !1
          };
        case "condenserNoPower":
          return {
            text: mm("buildAFactory2Game:waterThisCondenserNoPower"), bad: !0
          };
        case "condenserNoOutlet":
          return {
            text: mm("buildAFactory2Game:waterThisCondenserNoOutlet"), bad: !0
          };
        case "tank":
          return {
            text: mm("buildAFactory2Game:waterThisTank", {
              tank: (0, nx.Q)(nx.s),
              cap: (0, nx.Q)(xm.baf2WaterCap)
            }), bad: !1
          };
        case "condenser": {
          var Xm;
          const [Om, nm] = null !== (Xm = xm.baf2WaterThisRates) && void 0 !== Xm ? Xm : [Gn, (0, nx.G)(am, am.powerPerOp)];
          return Qm ? {
            text: mm("buildAFactory2Game:waterThisCondenserDriven", {
              rate: Un(Om)
            }),
            bad: !1
          } : {
            text: mm("buildAFactory2Game:waterThisCondenser", {
              rate: Un(Om),
              power: Un(nm)
            }),
            bad: !1
          }
        }
        default:
          return {
            text: mm("buildAFactory2Game:waterThisUser"), bad: !1
          }
      }
    }

    function Wn(mm, xm) {
      const Qm = xm.baf2WaterMakers.some((mm => !0 === mm[5]));
      if (!0 === xm.baf2WaterCryo) {
        const am = xm.baf2WaterUsedPerS - xm.baf2WaterMadePerS,
          Xm = Qm || am <= fn ? 0 : (0, nx.D)(am);
        return 0 === Xm ? null : Xm > 1 ? mm("buildAFactory2Game:cryoNextMixers", {
          mixers: String(Xm)
        }) : mm("buildAFactory2Game:cryoNextOne")
      }
      const am = Qm ? null : function(mm, xm) {
        const Qm = xm - mm;
        return Qm <= fn ? null : Math.ceil(Qm / Gn)
      }(xm.baf2WaterMadePerS, xm.baf2WaterUsedPerS);
      return null === am ? null : am > 1 ? mm("buildAFactory2Game:waterNextCondensers", {
        condensers: String(am)
      }) : mm("buildAFactory2Game:waterNextOne")
    }

    function jn(mm) {
      let {
        item: xm,
        label: Qm,
        note: am,
        value: Xm,
        dim: Om,
        bad: nm
      } = mm;
      return (0, vO.jsxs)("li", {
        className: cX()("Baf2WaterRow", {
          Dim: Om,
          Bad: nm
        }),
        children: [(0, vO.jsx)("span", {
          className: "Baf2WaterRowIcon",
          children: (0, vO.jsx)(VX.d, {
            itemName: xm,
            amount: 0
          })
        }), (0, vO.jsxs)("span", {
          className: "Baf2WaterRowText",
          children: [(0, vO.jsx)("span", {
            className: "Baf2WaterRowLabel",
            children: Qm
          }), am && (0, vO.jsx)("span", {
            className: "Baf2WaterRowNote",
            children: am
          })]
        }), (0, vO.jsx)("span", {
          className: "Baf2WaterRowValue",
          children: Xm
        })]
      })
    }

    function qn(mm) {
      return sn.f[mm] ? mm : "Reactor Port"
    }

    function zn(mm) {
      let {
        message: xm
      } = mm;
      const {
        t: Qm
      } = (0, FX.A)(), am = !0 === xm.baf2WaterCryo, Xm = (mm, xm) => Nn(Qm, am, XO(mm, xm));
      return (0, vO.jsxs)("div", {
        className: "Baf2WaterLists",
        children: [(0, vO.jsxs)("section", {
          children: [(0, vO.jsxs)("h3", {
            children: [Qm("buildAFactory2Game:waterMakes"), (0, vO.jsx)("span", {
              children: Xm(xm.baf2WaterMadePerS, "+")
            })]
          }), (0, vO.jsxs)("ul", {
            children: [0 === xm.baf2WaterMakers.length && (0, vO.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: Qm(am ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
            }), xm.baf2WaterMakers.map((mm => {
              let [xm, am, Om, nm, gm, Ym] = mm;
              const cm = Qm("buildAFactory2Game:powerRunning", {
                amount: String(Om)
              });
              let Km = gm > 0 ? Qm("buildAFactory2Game:waterMakerPower", {
                running: cm,
                power: Un(gm)
              }) : cm;
              return Ym && (Km = Qm(0 === Om && nm <= 0 ? "buildAFactory2Game:waterMakerNoPower" : "buildAFactory2Game:waterMakerShort")), (0, vO.jsx)(jn, {
                item: xm,
                label: `${(0,MX.g)(Qm,xm)} \xd7${am}`,
                note: Km,
                value: Om > 0 || Ym && nm > 0 ? Xm(nm, "+") : Qm("buildAFactory2Game:powerIdle"),
                dim: 0 === Om && !Ym,
                bad: Ym
              }, xm)
            }))]
          })]
        }), (0, vO.jsxs)("section", {
          children: [(0, vO.jsxs)("h3", {
            children: [Qm("buildAFactory2Game:waterUses"), (0, vO.jsx)("span", {
              children: Xm(xm.baf2WaterUsedPerS, "\u2212")
            })]
          }), (0, vO.jsxs)("ul", {
            children: [0 === xm.baf2WaterUsers.length && (0, vO.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: Qm(am ? "buildAFactory2Game:cryoNoUsers" : "buildAFactory2Game:waterNoUsers")
            }), xm.baf2WaterUsers.map((mm => {
              let [xm, am, Om, nm] = mm;
              const gm = sn.f[xm] ? (0, MX.g)(Qm, xm) : xm;
              return (0, vO.jsx)(jn, {
                item: qn(xm),
                label: am > 1 ? `${gm} \xd7${am}` : gm,
                note: nm ? Qm("buildAFactory2Game:waterPortFirst") : void 0,
                value: Om > 0 ? Xm(Om, "\u2212") : Qm("buildAFactory2Game:powerIdle"),
                dim: 0 === Om
              }, xm)
            }))]
          })]
        })]
      })
    }

    function Ln(mm) {
      var xm, Qm, am, Xm, Om;
      let {
        store: nm,
        close: gm
      } = mm;
      const {
        t: Ym
      } = (0, FX.A)(), cm = (0, gn.d)(nm), Km = null !== (xm = null === cm || void 0 === cm ? void 0 : cm.baf2WaterStored) && void 0 !== xm ? xm : 0, ym = null !== (Qm = null === cm || void 0 === cm ? void 0 : cm.baf2WaterCap) && void 0 !== Qm ? Qm : 0, em = null !== (am = null === cm || void 0 === cm ? void 0 : cm.baf2WaterMadePerS) && void 0 !== am ? am : 0, Fm = null !== (Xm = null === cm || void 0 === cm ? void 0 : cm.baf2WaterUsedPerS) && void 0 !== Xm ? Xm : 0, bm = null !== (Om = null === cm || void 0 === cm ? void 0 : cm.baf2WaterNetPerS) && void 0 !== Om ? Om : em - Fm, Vm = cm && Mn(Ym, cm), Dm = cm && Wn(Ym, cm), um = !0 === (null === cm || void 0 === cm ? void 0 : cm.baf2WaterCryo);
      return (0, vO.jsx)(On.e, {
        close: gm,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, vO.jsxs)("section", {
          className: "Baf2Panel Baf2WaterPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2WaterTitle",
          children: [(0, vO.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, vO.jsxs)("div", {
              className: "Baf2WaterTitle",
              children: [null !== cm && ym <= 0 ? (0, vO.jsx)("span", {
                className: "Baf2TankIcon NoTank"
              }) : (0, vO.jsx)("span", {
                className: "Baf2TankIcon",
                children: (0, vO.jsx)(VX.d, {
                  itemName: um ? OQ.i : nx.j,
                  amount: 0
                })
              }), (0, vO.jsxs)("div", {
                children: [(0, vO.jsx)("h2", {
                  id: "baf2WaterTitle",
                  children: Ym(um ? "buildAFactory2Game:cryoTitle" : "buildAFactory2Game:waterTitle")
                }), cm && (0, vO.jsx)("p", {
                  children: pn(Ym, cm)
                })]
              })]
            }), (0, vO.jsx)(nn.h, {
              onClick: gm
            })]
          }), cm && Vm && (0, vO.jsxs)("div", {
            className: "Baf2WaterBody",
            children: [(0, vO.jsx)("div", {
              className: "Baf2WaterHead",
              children: (0, vO.jsx)(En, {
                stored: Km,
                cap: ym,
                netPerS: bm,
                cryo: um,
                rates: wn(Ym, um, em, Fm)
              })
            }), (0, vO.jsx)("div", {
              className: cX()("Baf2WaterThis", {
                Bad: Vm.bad
              }),
              children: Vm.text
            }), cm.baf2WaterDriven && (0, vO.jsxs)("div", {
              className: "Baf2WaterDriven",
              children: [(0, vO.jsx)(bX.d, {
                name: "bolt"
              }), Ym(um ? "buildAFactory2Game:cryoDriven" : "buildAFactory2Game:waterDriven")]
            }), Dm && (0, vO.jsx)("p", {
              className: "Baf2WaterNext",
              children: Dm
            }), (0, vO.jsx)(zn, {
              message: cm
            })]
          })]
        })
      })
    }

    function Cn(mm) {
      let {
        requests: xm,
        children: Qm
      } = mm;
      return (0, vO.jsx)(Dn.Provider, {
        value: xm,
        children: (0, vO.jsx)("div", {
          style: {
            display: "contents"
          },
          onKeyDownCapture: mm => {
            mm.repeat && "Enter" === mm.key && (mm.preventDefault(), mm.stopPropagation())
          },
          children: Qm
        })
      })
    }
    class Rn {
      constructor() {
        this.pos = null, this.view = null, this.updates = 0, this.listeners = new Set
      }
      set(mm, xm) {
        const Qm = this.get(mm);
        Qm && null === xm.opLeftMs && null === xm.fuelLeftMs && xm.status === Qm.status ? xm = {
          ...xm,
          opLeftMs: Qm.opLeftMs,
          fuelLeftMs: Qm.fuelLeftMs,
          burning: Qm.burning
        } : this.updates++, this.pos = mm, this.view = xm;
        for (const am of this.listeners) am()
      }
      get(mm) {
        return null !== this.pos && this.pos[0] === mm[0] && this.pos[1] === mm[1] && this.pos[2] === mm[2] ? this.view : null
      }
      forget(mm) {
        null !== this.get(mm) && (this.pos = null, this.view = null)
      }
      get updateCount() {
        return this.updates
      }
      subscribe(mm) {
        return this.listeners.add(mm), () => {
          this.listeners.delete(mm)
        }
      }
    }

    function Hn(mm, xm, Qm, am) {
      return "noFuel" === xm && am && !zx(kx[mm]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === xm && !0 === (null === Qm || void 0 === Qm ? void 0 : Qm.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === xm && !0 === (null === Qm || void 0 === Qm ? void 0 : Qm.waterUnpowered) ? "buildAFactory2Game:machineStatus_noWaterPower" : "noPower" === xm && !0 === (null === Qm || void 0 === Qm ? void 0 : Qm.powerShort) ? "buildAFactory2Game:machineStatus_noPowerShort" : "noPower" === xm && !0 === (null === Qm || void 0 === Qm ? void 0 : Qm.powerWait) ? "buildAFactory2Game:machineStatus_noPowerWait" : mg(xm, Qm) ? "buildAFactory2Game:machineStatus_noInputShort" : function(mm, xm) {
        const Qm = kx[mm];
        if ("noFuel" === xm && void 0 !== Qm.fuels) return zx(Qm) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal";
        if (Qm.mobFarm && ("noInput" === xm || "badInput" === xm)) return `buildAFactory2Game:machineStatus_${xm}MobFarm`;
        if ("outputFull" === xm && (void 0 !== Qm.table || Qm.recycles)) return "buildAFactory2Game:machineStatus_outputFullSkyTap";
        if ("notTaught" === xm && wx(Qm)) return "buildAFactory2Game:machineStatus_notTaughtSynth";
        if (void 0 !== Qm.cryoMade && ("noInput" === xm || "noOutlet" === xm || "fluidFull" === xm)) return `buildAFactory2Game:machineStatus_${xm}Mixer`;
        return `buildAFactory2Game:machineStatus_${xm}`
      }(mm, xm)
    }

    function mg(mm, xm) {
      return "noInput" === mm && null !== xm && void 0 !== xm && xm.input && xm.inputShort ? {
        input: xm.input,
        short: xm.inputShort
      } : null
    }

    function xg(mm) {
      return KX(mm) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== mm.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
    }

    function Qg(mm) {
      const xm = (0, Mm.jd)(mm);
      return `Baf2Pane Baf2Pane${xm.charAt(0).toUpperCase()}${xm.slice(1)}`
    }

    function ag(mm, xm) {
      const [Qm, Xm] = (0, am.useState)((() => mm.get(xm)));
      return (0, am.useEffect)((() => {
        Xm(mm.get(xm));
        const Qm = mm.subscribe((() => {
          Xm(mm.get(xm))
        }));
        return () => {
          Qm(), mm.forget(xm)
        }
      }), [mm, ...xm]), Qm
    }

    function Xg(mm, xm, Qm, am) {
      const Xm = kx[mm],
        Om = xm && Xm.couplable ? fx(Xm, Qm) : Xm,
        nm = null !== am && Wx(Om) ? function(mm, xm) {
          var Qm;
          return null !== (Qm = null !== xm && Wx(mm) ? Rx[xm] : void 0) && void 0 !== Qm ? Qm : mm.opMs
        }(Om, Hx(am)) : Om.opMs;
      return nm === Om.opMs ? Om : {
        ...Om,
        opMs: nm
      }
    }

    function Og(mm) {
      let {
        running: xm,
        opMs: Qm,
        opLeftMs: am,
        updateCount: Xm
      } = mm;
      return (0, vO.jsx)("div", {
        className: cX()("Baf2MachineProgress", {
          Running: xm
        }),
        children: (0, vO.jsx)("div", {
          className: "Baf2MachineProgressFill",
          style: {
            animationDuration: Qm / 1e3 + "s",
            animationDelay: null === am ? void 0 : (am - Qm) / 1e3 + "s"
          }
        }, Xm)
      })
    }

    function ng(mm) {
      let {
        running: xm,
        leftMs: Qm,
        periodMs: am,
        updateCount: Xm
      } = mm;
      const {
        t: Om
      } = (0, FX.A)(), nm = Math.min(Math.max(null !== Qm && void 0 !== Qm ? Qm : 0, 0), am), gm = xm && nm > 0, Ym = Om("buildAFactory2Game:machineBarFuel");
      return (0, vO.jsx)("div", {
        className: cX()("Baf2FuelBurn", {
          Draining: gm
        }),
        role: "img",
        title: Ym,
        "aria-label": Ym,
        children: (0, vO.jsx)("div", {
          className: "Baf2FuelBurnFill",
          style: gm ? {
            animationDuration: am / 1e3 + "s",
            animationDelay: (nm - am) / 1e3 + "s"
          } : {
            transform: `scaleY(${nm/am})`
          }
        }, Xm)
      })
    }

    function gg(mm, xm, Qm) {
      let [am, Xm] = Qm;
      const Om = 1 !== am ? eX(xm) : null;
      return {
        amount: am,
        have: Xm,
        item: mm(Om || (0, MX.e)(xm))
      }
    }

    function Yg(mm) {
      return Wx(mm) ? "buildAFactory2Game:machineBarMining" : jx(mm) ? "buildAFactory2Game:machineBarCutting" : void 0 !== mm.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
    }

    function vg(mm) {
      var xm, Qm, am, Xm, Om, nm, gm, Ym, cm, Km, ym, em, Fm, bm, Vm, Dm, um, Pm, tm;
      let {
        kind: Jm,
        sQ: Am,
        store: Zm,
        power: km,
        renderSlot: om
      } = mm;
      const {
        t: Sm
      } = (0, FX.A)(), Tm = ag(Zm, Am), rm = kx[Jm], dm = null !== (xm = null === Tm || void 0 === Tm ? void 0 : Tm.coupled) && void 0 !== xm && xm, sm = null !== (Qm = null === Tm || void 0 === Tm ? void 0 : Tm.couplerLevel) && void 0 !== Qm ? Qm : 1, Gm = Xg(Jm, dm, sm, null !== (am = null === Tm || void 0 === Tm || null === (Xm = Tm.dug) || void 0 === Xm ? void 0 : Xm.item) && void 0 !== am ? am : null), fm = null !== (Om = null === Tm || void 0 === Tm ? void 0 : Tm.status) && void 0 !== Om ? Om : null, hm = null !== (nm = null === Tm || void 0 === Tm ? void 0 : Tm.power) && void 0 !== nm ? nm : null, Um = null !== (gm = null === Tm || void 0 === Tm ? void 0 : Tm.opLeftMs) && void 0 !== gm ? gm : null, Nm = null !== (Ym = null === Tm || void 0 === Tm ? void 0 : Tm.dug) && void 0 !== Ym ? Ym : null, wm = null !== Nm && Wx(rm) ? Rx[null !== (cm = Hx(Nm.item)) && void 0 !== cm ? cm : ""] : void 0, Im = void 0 === wm ? null : 6e4 / wm, Em = null !== (Km = null === Tm || void 0 === Tm ? void 0 : Tm.powerCap) && void 0 !== Km ? Km : 4e3, Bm = null !== (ym = null === Tm || void 0 === Tm ? void 0 : Tm.tier) && void 0 !== ym ? ym : null, pm = void 0 !== Gm.powerMade, lm = null !== rm.fuelSlot ? om(rm.fuelSlot) : null, Mm = Gx(rm), im = !dm && !0 === (null === Tm || void 0 === Tm ? void 0 : Tm.fuelFed), Wm = !dm && !0 === (null === Tm || void 0 === Tm ? void 0 : Tm.fuelFeeds), jm = null !== rm.fuelSlot && !dm, qm = null !== (em = null === Tm || void 0 === Tm ? void 0 : Tm.fuelLeftMs) && void 0 !== em ? em : null, zm = function(mm, xm, Qm) {
        var am;
        const Xm = null === xm ? void 0 : Lx[xm];
        return Math.max(null !== (am = null !== Xm && void 0 !== Xm ? Xm : Qm) && void 0 !== am ? am : 0, mm.opMs)
      }(Gm, null !== (Fm = null === Tm || void 0 === Tm ? void 0 : Tm.burning) && void 0 !== Fm ? Fm : null, qm), Lm = null !== (bm = null === Tm || void 0 === Tm ? void 0 : Tm.fuelKeep) && void 0 !== bm ? bm : null, Cm = null === fm ? null : Hn(Jm, fm, Tm, im), Rm = null === fm ? null : mg(fm, Tm);
      return (0, vO.jsxs)("div", {
        className: "Baf2MachinePane",
        children: [(0, vO.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, vO.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: Sm((0, MX.e)(Jm))
          }), Nm && (0, vO.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [Sm("Tree Cutter" === Jm ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, vO.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, vO.jsx)(VX.d, {
                itemName: Nm.item,
                amount: 0
              })
            }), (0, vO.jsx)(DX.b, {
              text: Nm.name
            })]
          }), null !== Im && (0, vO.jsx)("div", {
            className: "Baf2MachineDugNote SmallTextLight",
            children: Sm("buildAFactory2Game:machineDigsFixed", {
              perMin: String(Im)
            })
          }), (null === Tm || void 0 === Tm ? void 0 : Tm.field) && (0, vO.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [(0, vO.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, vO.jsx)(VX.d, {
                itemName: "Wheat",
                amount: 0
              })
            }), Sm("buildAFactory2Game:machineField", {
              planted: String(Tm.field[0]),
              ripe: String(Tm.field[1])
            })]
          }), (0, vO.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, vO.jsxs)("div", {
              className: cX()("Baf2MachineColumn", {
                Baf2Burns: jm
              }),
              children: [null !== Gm.inputSlot && (0, vO.jsxs)("div", {
                className: "Baf2MachineSlot",
                children: [(0, vO.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: Sm(xg(Gm))
                }), om(Gm.inputSlot)]
              }), null !== rm.fuelSlot && !dm && (0, vO.jsxs)("div", {
                className: cX()("Baf2MachineSlot", {
                  Baf2FuelFed: im
                }),
                children: [(0, vO.jsxs)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: [im && (0, vO.jsx)(bX.d, {
                    name: "fire"
                  }), Sm("buildAFactory2Game:machineFuel")]
                }), (0, vO.jsxs)("div", {
                  className: "Baf2FuelSlot",
                  children: [(0, vO.jsx)(ng, {
                    running: "running" === fm,
                    leftMs: qm,
                    periodMs: zm,
                    updateCount: Zm.updateCount
                  }), lm]
                })]
              }), null !== rm.fuelSlot && dm && (0, vO.jsxs)("div", {
                className: "Baf2MachineSlot Baf2FuelNotNeeded",
                children: [(0, vO.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: Sm("buildAFactory2Game:machineFuel")
                }), (0, vO.jsx)("div", {
                  className: "Baf2FuelNotNeededBox",
                  role: "img",
                  title: Sm("buildAFactory2Game:upgradeFuelNotNeeded"),
                  "aria-label": Sm("buildAFactory2Game:upgradeFuelNotNeeded"),
                  children: (0, vO.jsx)(bX.d, {
                    name: "bolt"
                  })
                })]
              })]
            }), (0, vO.jsxs)("div", {
              className: "Baf2MachineMeter",
              children: [(0, vO.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: Sm(Yg(Gm))
              }), (0, vO.jsx)(Og, {
                running: "running" === fm,
                opMs: Gm.opMs,
                opLeftMs: Um,
                updateCount: Zm.updateCount
              })]
            }), Gm.outputSlots.length > 0 && (0, vO.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, vO.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: Sm("buildAFactory2Game:machineOutput")
              }), (0, vO.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: Gm.outputSlots.map((mm => (0, vO.jsx)("div", {
                  children: om(mm)
                }, mm)))
              })]
            }), null !== hm && pm && (0, vO.jsx)("div", {
              className: "Baf2MachinePowerStore",
              children: (0, vO.jsx)("div", {
                style: {
                  height: 100 * hm / Em + "%"
                }
              })
            })]
          }), jm && null !== Lm && (0, vO.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, vO.jsx)(bX.d, {
              name: "arrows-rotate"
            }), Sm(jx(Gm) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
              amount: String(Lm)
            })]
          }), (im || Wm) && (0, vO.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, vO.jsx)(bX.d, {
              name: "fire"
            }), Sm(im ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
          }), rm.couplable && (0, vO.jsx)(rn, {
            kind: Jm,
            tier: Bm,
            coupled: dm,
            level: sm,
            slot: Mm === rm.fuelSlot ? lm : null !== Mm ? om(Mm) : null
          }), null !== hm && !pm && !0 === (null === Tm || void 0 === Tm ? void 0 : Tm.reactorPowered) && (0, vO.jsx)("div", {
            className: "Baf2PowerStrip SmallTextBold",
            children: Sm("buildAFactory2Game:machineReactorPowered")
          }), null !== hm && !pm && !0 !== (null === Tm || void 0 === Tm ? void 0 : Tm.reactorPowered) && (0, vO.jsx)(en, {
            stored: hm,
            cap: Em,
            rates: null !== (Vm = null === Tm || void 0 === Tm ? void 0 : Tm.powerRates) && void 0 !== Vm ? Vm : null
          }), (null === Tm || void 0 === Tm ? void 0 : Tm.water) && (0, vO.jsx)(Bn, {
            water: Tm.water,
            at: Am,
            side: Tm.cryo ? "waterIn" : null
          }), (null === Tm || void 0 === Tm ? void 0 : Tm.cryo) && (0, vO.jsx)(Bn, {
            water: Tm.cryo,
            at: Am,
            side: "cryoOut"
          }), null !== Tm && void 0 !== Tm && Tm.inertCoupler ? (0, vO.jsx)("div", {
            className: "Baf2MachineStatus Stalled SmallTextBold",
            children: Sm("buildAFactory2Game:machineStatus_couplerOff", {
              item: (0, MX.g)(Sm, Tm.inertCoupler)
            })
          }) : null !== Cm && (0, vO.jsx)("div", {
            className: cX()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== fm
            }),
            children: Sm(Cm, Rm ? gg(Sm, Rm.input, Rm.short) : void 0)
          })]
        }), (0, vO.jsxs)("div", {
          className: cX()("Baf2MachineSide", {
            Baf2SynthSide: wx(rm)
          }),
          children: [wx(rm) && (0, vO.jsx)(Sn, {
            sQ: Am,
            taught: null !== (Dm = null === Tm || void 0 === Tm ? void 0 : Tm.taught) && void 0 !== Dm ? Dm : null
          }, Am.join(",")), pm && (0, vO.jsx)(bn, {
            kind: Jm,
            def: Gm,
            sQ: Am,
            power: km,
            stored: null !== hm && void 0 !== hm ? hm : 0,
            cap: Em
          }), Hm(rm) && (0, vO.jsx)(An, {
            sQ: Am,
            input: null !== (um = null === Tm || void 0 === Tm ? void 0 : Tm.input) && void 0 !== um ? um : null,
            drops: null !== (Pm = null === Tm || void 0 === Tm ? void 0 : Tm.farm) && void 0 !== Pm ? Pm : null,
            seconds: String(Gm.opMs / 1e3)
          }), !pm && !Hm(rm) && !wx(rm) && (0, vO.jsx)(BO, {
            kind: Jm,
            def: Gm,
            input: null !== (tm = null === Tm || void 0 === Tm ? void 0 : Tm.input) && void 0 !== tm ? tm : null,
            tier: null !== Bm && void 0 !== Bm ? Bm : 1,
            noSeeds: !0 === (null === Tm || void 0 === Tm ? void 0 : Tm.noSeeds)
          })]
        })]
      })
    }

    function cg(mm, xm, Qm, am) {
      var Xm;
      const Om = kx[mm],
        nm = [Om.inputSlot, Om.fuelSlot, ...null !== (Xm = Om.inputSlots) && void 0 !== Xm ? Xm : []].filter((mm => null !== mm));
      return {
        render: Xm => {
          let {
            sQ: Om,
            renderSlot: nm
          } = Xm;
          return (0, vO.jsx)(Cn, {
            requests: am,
            children: (0, vO.jsx)(vg, {
              kind: mm,
              sQ: Om,
              store: xm,
              power: Qm,
              renderSlot: nm
            })
          })
        },
        quickMoveRange: nm.length > 0 ? [Math.min(...nm), Math.max(...nm) + 1] : [0, 0],
        className: Qg(mm)
      }
    }
    const Kg = "Assembler";

    function yg(mm) {
      var xm, Qm, am, Xm, Om, nm, gm, Ym, cm;
      let {
        sQ: Km,
        store: ym,
        renderSlot: em
      } = mm;
      const {
        t: Fm
      } = (0, FX.A)(), bm = ag(ym, Km), Vm = null !== (xm = null === bm || void 0 === bm ? void 0 : bm.tier) && void 0 !== xm ? xm : 1, Dm = null !== (Qm = null === bm || void 0 === bm ? void 0 : bm.taught) && void 0 !== Qm ? Qm : null, um = px(Kg, {
        coupled: !1,
        taught: Dm
      }), Pm = null !== (am = um.bench) && void 0 !== am ? am : null, tm = null !== (Xm = null === bm || void 0 === bm ? void 0 : bm.status) && void 0 !== Xm ? Xm : null, Jm = null !== (Om = null === bm || void 0 === bm ? void 0 : bm.power) && void 0 !== Om ? Om : null, Am = null !== (nm = null === bm || void 0 === bm ? void 0 : bm.powerCap) && void 0 !== nm ? nm : 4e3;
      return (0, vO.jsxs)("div", {
        className: "Baf2MachinePane Baf2BenchPane",
        children: [(0, vO.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, vO.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: Fm((0, MX.e)(Kg))
          }), Pm && (0, vO.jsxs)("div", {
            className: "Baf2BenchMakes SmallTextBold",
            children: [Fm("buildAFactory2Game:benchMakes"), (0, vO.jsx)("span", {
              className: "Baf2BenchMakesIcon",
              children: (0, vO.jsx)(VX.d, {
                itemName: Pm.output,
                amount: 0
              })
            }), (null === bm || void 0 === bm ? void 0 : bm.taughtName) && (0, vO.jsx)(DX.b, {
              text: bm.taughtName
            }), Pm.outputAmount > 1 && (0, vO.jsxs)("span", {
              children: ["\xd7", Pm.outputAmount]
            })]
          }), !Pm && (0, vO.jsx)("div", {
            className: "Baf2BenchMakes Untaught SmallTextBold",
            children: Fm("buildAFactory2Game:benchTeachHint")
          }), (0, vO.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, vO.jsx)("div", {
              className: "Baf2BenchInputs",
              children: (null !== (gm = um.inputSlots) && void 0 !== gm ? gm : []).map(((mm, xm) => {
                const Qm = null === Pm || void 0 === Pm ? void 0 : Pm.inputs[xm];
                return (0, vO.jsxs)("div", {
                  className: cX()("Baf2BenchInput", {
                    Spare: !Qm
                  }),
                  children: [(0, vO.jsxs)("div", {
                    className: "Baf2BenchSlot",
                    children: [em(mm), Qm && (0, vO.jsx)("div", {
                      className: "Baf2BenchGhost",
                      children: (0, vO.jsx)(VX.d, {
                        itemName: Qm.item,
                        amount: 0
                      })
                    })]
                  }), (0, vO.jsx)("div", {
                    className: "Baf2BenchNeed SmallTextLight",
                    children: Qm ? `\xd7${Qm.amount}` : "\xa0"
                  })]
                }, mm)
              }))
            }), (0, vO.jsx)(Og, {
              running: "running" === tm,
              opMs: um.opMs,
              opLeftMs: null !== (Ym = null === bm || void 0 === bm ? void 0 : bm.opLeftMs) && void 0 !== Ym ? Ym : null,
              updateCount: ym.updateCount
            }), (0, vO.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, vO.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: Fm("buildAFactory2Game:machineOutput")
              }), (0, vO.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: um.outputSlots.map((mm => (0, vO.jsx)("div", {
                  children: em(mm)
                }, mm)))
              })]
            })]
          }), null !== Jm && (0, vO.jsx)(en, {
            stored: Jm,
            cap: Am,
            rates: null !== (cm = null === bm || void 0 === bm ? void 0 : bm.powerRates) && void 0 !== cm ? cm : null
          }), null !== tm && (0, vO.jsx)("div", {
            className: cX()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== tm
            }),
            children: Fm(Hn(Kg, tm, bm, !1))
          }), Pm && Pm.inputs.length > 1 && (0, vO.jsx)("div", {
            className: "Baf2BenchTip SmallTextLight",
            children: Fm("buildAFactory2Game:benchOneBeltEach")
          })]
        }), (0, vO.jsxs)("div", {
          className: "Baf2MachineSide",
          children: [(0, vO.jsx)(lO, {
            taught: Dm,
            tier: Vm
          }), Pm && (0, vO.jsx)("div", {
            className: "Baf2BenchTeachTip SmallTextLight",
            children: Fm("buildAFactory2Game:benchTeachHint")
          })]
        })]
      })
    }

    function eg(mm) {
      var xm;
      const Qm = null !== (xm = kx[Kg].inputSlots) && void 0 !== xm ? xm : [];
      return {
        render: xm => {
          let {
            sQ: Qm,
            renderSlot: am
          } = xm;
          return (0, vO.jsx)(yg, {
            sQ: Qm,
            store: mm,
            renderSlot: am
          })
        },
        quickMoveRange: [Math.min(...Qm), Math.max(...Qm) + 1],
        className: Qg(Kg)
      }
    }
    var Fg = Qm(89),
      bg = Qm(1394),
      Vg = Qm(4797);
    const Dg = 600,
      ug = .5,
      Pg = 4,
      tg = 1200,
      Jg = 140,
      Ag = 100,
      Zg = 32,
      kg = 16,
      og = 100.5,
      Sg = 90,
      Tg = 1.5,
      rg = 50;

    function dg(mm) {
      switch (JQ(mm)) {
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
    const sg = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Gg(mm) {
      const xm = Math.ceil(60 * mm / Ag);
      return {
        fuel: Math.max(Zg, xm),
        waste: Math.max(kg, xm)
      }
    }

    function fg(mm, xm, Qm) {
      const [am, Xm, Om] = [mm - 2, xm - 2, Qm - 2];
      return 2 * (am * Xm + Xm * Om + Om * am) * Jg
    }

    function hg(mm, xm, Qm) {
      return Math.max(0, mm - 2) * Math.max(0, xm - 2) * Math.max(0, Qm - 2)
    }

    function Ug(mm, xm) {
      const [Qm, am, Xm] = mm, Om = Qm * am * Xm, nm = new Float32Array(Om);
      let gm = 0,
        Ym = 0,
        cm = 0,
        Km = 0,
        ym = 0;
      const em = (mm, Om, nm) => mm < 0 || mm >= Qm || Om < 0 || Om >= am || nm < 0 || nm >= Xm ? 0 : xm[(Om * Xm + nm) * Qm + mm];
      for (let Dm = 0; Dm < am; Dm++)
        for (let mm = 0; mm < Xm; mm++)
          for (let am = 0; am < Qm; am++) {
            const Om = (Dm * Xm + mm) * Qm + am,
              Fm = xm[Om];
            if (1 === Fm) {
              gm++;
              let xm = 0;
              for (const [Qm, Xm, Om] of sg) {
                const nm = em(am + Qm, Dm + Xm, mm + Om);
                1 !== nm && 2 !== nm || xm++
              }
              nm[Om] = Dg * (1 + ug * Math.min(xm, Pg)), Km += nm[Om]
            } else if (2 === Fm) Ym++;
            else if (3 === Fm) {
              cm++;
              sg.some((xm => {
                let [Qm, Xm, Om] = xm;
                return 1 === em(am + Qm, Dm + Xm, mm + Om)
              })) && (ym += tg)
            }
          }
      const Fm = fg(Qm + 2, am + 2, Xm + 2),
        bm = Math.min(Km, ym, Fm),
        Vm = gm > 0 ? Km * Ag / gm : 0;
      return {
        rods: gm,
        graphite: Ym,
        channels: cm,
        fuelHeat: Km,
        cooling: ym,
        size: Fm,
        max: bm,
        vol: Om,
        powerPerUnit: Vm,
        pelletsPerMin: Vm > 0 ? bm / Vm * 60 : 0,
        waterPerS: bm * nx.p,
        rodHeat: nm
      }
    }
    const Ng = 0,
      wg = 1,
      Ig = 6,
      Eg = 7,
      Bg = 8;

    function pg(mm, xm) {
      const [Qm, am, Xm] = mm, Om = new Uint8Array(Qm * am * Xm), nm = (mm, Om, nm) => mm < 0 || mm >= Qm || Om < 0 || Om >= am || nm < 0 || nm >= Xm ? 0 : xm[(Om * Xm + nm) * Qm + mm];
      for (let gm = 0; gm < am; gm++)
        for (let mm = 0; mm < Xm; mm++)
          for (let am = 0; am < Qm; am++) {
            const Ym = (gm * Xm + mm) * Qm + am,
              cm = xm[Ym];
            if (1 === cm) {
              let xm = 0;
              for (const [Qm, Xm, Om] of sg) {
                const Ym = nm(am + Qm, gm + Xm, mm + Om);
                xm += 1 === Ym || 2 === Ym ? 1 : 0
              }
              Om[Ym] = wg + Math.min(xm, Pg)
            } else if (3 === cm) {
              const xm = sg.some((xm => {
                let [Qm, Xm, Om] = xm;
                return 1 === nm(am + Qm, gm + Xm, mm + Om)
              }));
              Om[Ym] = xm ? Ig : Eg
            } else 2 === cm && (Om[Ym] = Bg)
          }
      return Om
    }

    function lg(mm) {
      return mm.fuelHeat <= mm.cooling && mm.fuelHeat <= mm.size ? "fuel" : mm.cooling <= mm.size ? "cooling" : "size"
    }
    const Mg = Sg;

    function ig(mm, xm, Qm) {
      return Math.round(mm * xm * Qm * 25e3 * (1 + .25 * (Math.min(mm, xm, Qm) - 2)))
    }

    function Wg(mm) {
      return Math.max(0, Math.min(nx.f, mm))
    }

    function jg(mm, xm, Qm) {
      const am = xm * Wg(Qm);
      return mm <= 0 ? 0 : am > 0 ? Math.min(200, 100 * mm / am) : 200
    }

    function qg(mm, xm) {
      const Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? Tg : 1;
      return Math.min(mm.fuelHeat * Qm, mm.cooling * Wg(xm), mm.size * Qm)
    }

    function zg(mm) {
      return 2 + mm / 10
    }
    const Lg = "buildAFactory2Game:";

    function Cg(mm) {
      var xm;
      return null !== (xm = mm.baf2RxMood) && void 0 !== xm ? xm : function(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "off";
        const Qm = [
          ["calm", 50],
          ["warm", Mg],
          ["hot", og]
        ];
        for (const [am, Xm] of Qm)
          if (mm < Xm + (am === xm ? 3 : 0)) return am;
        return "alarm"
      }(mm.baf2RxHeat)
    }
    const Rg = 120;

    function Hg(mm) {
      const xm = mm.baf2RxState;
      if ("running" === xm && mm.baf2RxHeat > og) return {
        label: `${Lg}rxState_tooHot`,
        tone: "bad",
        fix: `${Lg}rxFix_tooHot`
      };
      switch (xm) {
        case "running":
          return {
            label: `${Lg}rxState_running`, tone: "good", fix: null
          };
        case "idle":
          return {
            label: `${Lg}rxState_idle`, tone: "off", fix: `${Lg}rxFix_idle`
          };
        case "scram":
          return {
            label: `${Lg}rxState_scram`, tone: "off", fix: mm.baf2RxHeat < rg ? `${Lg}rxFix_scramCool` : `${Lg}rxFix_scram`
          };
        case "paused":
        case "unformed":
          return {
            label: `${Lg}rxState_${xm}`, tone: "off", fix: `${Lg}rxFix_${xm}`
          };
        case "melted":
          return {
            label: `${Lg}rxState_melted`, tone: "bad", fix: `${Lg}rxFix_melted`
          };
        default:
          return {
            label: `${Lg}rxState_${xm}`, tone: "warn", fix: `${Lg}rxFix_${xm}`
          }
      }
    }

    function mY(mm) {
      const [xm, Qm, am] = mm.baf2RxStats;
      return {
        fuelHeat: xm,
        cooling: Qm * (mm.baf2RxCryo ? Math.max(1, Wg(mm.baf2RxWater / 100)) : 1),
        size: am
      }
    }

    function xY(mm) {
      var xm;
      const Qm = "idle" === mm.baf2RxState || "running" === mm.baf2RxState && mm.baf2RxHeat <= og || "scram" === mm.baf2RxState && mm.baf2RxHeat < rg;
      if (0 === (mm.baf2RxFlags & lm) || !mm.baf2RxFormed || !Qm) return null;
      const {
        fuelHeat: am,
        cooling: Xm,
        size: Om
      } = mY(mm), nm = Math.min(am, Xm, Om), gm = lg({
        fuelHeat: am,
        cooling: Xm,
        size: Om
      }), Ym = "cooling" === gm && !0 === mm.baf2RxCryoOpen && !mm.baf2RxCryo, cm = null !== (xm = mm.baf2RxCells) && void 0 !== xm ? xm : "", Km = ("fuel" === gm || "cooling" === gm && !0 === mm.baf2RxCryo) && cm.length > 0 && !cm.includes(String(0)), ym = Ym ? "Cryo" : "scram" === mm.baf2RxState ? "Off" : "";
      return nm < 12e3 ? {
        key: `${Lg}rxGrow_${Km?"full":gm}${ym}`,
        amount: nm
      } : null
    }

    function QY(mm, xm) {
      return mm[0] === xm[0] && mm[1] === xm[1] && mm[2] === xm[2]
    }

    function aY(mm) {
      return [...mm].sort(((mm, xm) => Number(xm[2] < xm[1]) - Number(mm[2] < mm[1])))
    }

    function XY(mm, xm) {
      return xm.some((xm => {
        let [Qm, am] = xm;
        return !(am <= 0) && ["edge", "cap", "wall", "inside"].some((xm => Qm === LQ(mm, xm)))
      }))
    }

    function OY(mm, xm, Qm) {
      const am = mm.baf2RxFuel - mm.baf2RxPu > 0 ? Qm : 0;
      return {
        full: mm.baf2RxWaste > xm - 3,
        fullInS: am > 0 ? Math.max(0, xm - mm.baf2RxWaste) / am : null
      }
    }
    const nY = {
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

    function gY(mm) {
      return YY[mm]
    }
    const YY = {
      "Reactor Frame": "frame",
      "Reactor Glass": "casing",
      "Battery Cell": "cell",
      "Fuel Rod": "rod",
      "Coolant Channel": "channel",
      "Graphite Block": "graphite"
    };

    function vY(mm) {
      let [xm, Qm, am] = mm;
      return Math.ceil(fg(xm, Qm, am) * nx.p)
    }

    function cY(mm, xm) {
      return "battery" === mm ? xm[0] * xm[1] * xm[2] : function(mm) {
        let [xm, Qm, am] = mm;
        return xm * Qm * am - Math.max(0, xm - 2) * Math.max(0, Qm - 2) * Math.max(0, am - 2)
      }(xm) - 1
    }

    function KY(mm) {
      const xm = Math.max(0, mm);
      if (xm < 10) return String(Math.round(10 * xm) / 10);
      if (xm < 1e4) return Math.round(xm).toLocaleString("en-US");
      if (xm < 1e6) return `${xm<1e5?(Math.floor(xm/100)/10).toFixed(1):Math.floor(xm/1e3)}k`;
      const Qm = xm / 1e6;
      return `${Qm<10?(Math.floor(100*Qm)/100).toFixed(2):Qm<100?(Math.floor(10*Qm)/10).toFixed(1):Math.floor(Qm)}M`
    }

    function yY(mm) {
      return mm <= 0 ? "0" : mm >= 10 ? String(Math.round(mm)) : mm.toFixed(mm >= 1 ? 1 : 2)
    }

    function eY(mm) {
      const xm = lQ(mm, 0),
        Qm = lQ(mm, IQ(mm) - 1);
      return {
        lo: [Math.min(xm[0], Qm[0]), Math.min(xm[1], Qm[1]), Math.min(xm[2], Qm[2])],
        hi: [Math.max(xm[0], Qm[0]) + 1, Math.max(xm[1], Qm[1]) + 1, Math.max(xm[2], Qm[2]) + 1]
      }
    }
    const FY = "buildAFactory2Game:",
      bY = [`${FY}colNorth`, `${FY}colEast`, `${FY}colSouth`, `${FY}colWest`];

    function VY(mm) {
      return function(mm) {
        if (!Number.isFinite(mm)) return "";
        const xm = Math.max(1, Math.round(mm));
        if (xm < 60) return `${xm}s`;
        const Qm = xm % 60;
        return 0 === Qm ? xm / 60 + "m" : `${Math.floor(xm/60)}m ${Qm}s`
      }(function(mm) {
        const xm = CQ.FOCUS_BY_LASERS[Math.max(0, Math.min(4, mm))];
        return xm > 0 ? CQ.NOVA_FOCUS / xm : 1 / 0
      }(mm))
    }

    function DY(mm) {
      const xm = Math.abs(Math.round(mm));
      return xm < 1e3 ? Math.round(mm).toLocaleString("en-US") : xm < 1e6 ? `${xm<1e5?(mm/1e3).toFixed(1).replace(/\.0$/,""):Math.round(mm/1e3)}k` : `${(mm/1e6).toFixed(xm<1e7?2:1).replace(/\.?0+$/,"")}M`
    }

    function uY(mm, xm, Qm) {
      if (aa(xm) >= 0) {
        const xm = function(mm, xm) {
          return mm.find((mm => {
            let {
              focus: Qm
            } = mm;
            return Qm[0] === xm[0] && Qm[2] === xm[2] && (xm[1] === Qm[1] || xm[1] === Qm[1] - 1)
          }))
        }(mm, Qm);
        if (!xm) return null;
        const Xm = function(mm) {
          let xm = 0,
            Qm = 0;
          for (let am = 0; am < 4; am++) xm += mm.laser[am] ? 1 : 0, Qm += mm.live[am] ? 1 : 0;
          return {
            lasers: xm,
            live: Qm,
            focusPerS: CQ.FOCUS_BY_LASERS[Qm],
            drawPerS: CQ.LASER_DRAW * Qm
          }
        }({
          laser: xm.lasers,
          live: xm.live
        });
        if (0 === Xm.lasers || "noLasers" === xm.state) return {
          key: `${FY}lookColNoLasers`
        };
        if (0 === Xm.live) return {
          key: `${FY}lookColOff_blocked`
        };
        if (!(xm.on && Xm.live > 0) && ("running" !== (am = xm.state) && "slowed" !== am)) return {
          key: `${FY}lookColOff_${xm.state}`
        };
        if (Xm.live < Xm.lasers) return {
          key: `${FY}lookColLasersSome`,
          params: {
            lasers: String(Xm.lasers),
            live: String(Xm.live)
          }
        };
        const Om = xm.open.filter(Boolean).length;
        return Om < 4 ? {
          key: `${FY}lookColLasersSpots`,
          params: {
            live: String(Xm.live),
            spots: String(Om),
            time: VY(Xm.live)
          }
        } : {
          key: `${FY}lookColLasers`,
          params: {
            live: String(Xm.live),
            time: VY(Xm.live)
          }
        }
      }
      var am;
      if (!Xa(xm)) return null;
      const Xm = function(mm, xm) {
        for (const Qm of mm) {
          const mm = Ya(Qm.focus, [xm[0], xm[1], xm[2]]);
          if (mm && mm.Ig === CQ.LASER_D && Qm.lasers[mm.dir]) return {
            entry: Qm,
            dir: mm.dir
          }
        }
        return null
      }(mm, Qm);
      if (!Xm) return {
        key: `${FY}lookLaserNoCollider`
      };
      const {
        entry: Om,
        dir: nm
      } = Xm;
      return Om.open[nm] ? Om.live[nm] ? {
        key: Om.on ? `${FY}lookLaserFiring` : `${FY}lookLaserReady`
      } : {
        key: `${FY}lookLaserBlocked`
      } : {
        key: `${FY}lookLaserClosed`
      }
    }

    function PY(mm, xm) {
      const Qm = [];
      for (let am = 1; am < CQ.LASER_D; am++) mm & 1 << xm * (CQ.LASER_D - 1) + am - 1 && Qm.push(am);
      return Qm
    }
    const tY = {
      firing: `${FY}colSlotFiring`,
      ready: `${FY}colSlotReady`,
      blocked: `${FY}colSlotBlocked`,
      empty: `${FY}colSlotEmpty`,
      closed: `${FY}colSlotClosed`
    };

    function JY(mm, xm, Qm, am) {
      let Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const Om = cx(mm),
        nm = cx(xm),
        gm = cx(Qm),
        Ym = gm.filter(Boolean).length,
        cm = Om.filter(Boolean).length,
        Km = [0, 1, 2, 3].map((mm => nm[mm] ? Om[mm] ? gm[mm] ? am ? "firing" : "ready" : "blocked" : (mm => PY(Xm, mm).length > 0)(mm) ? "blocked" : "empty" : "closed")),
        ym = Km.indexOf("blocked"),
        em = ym < 0 && cm > 0 ? Km.indexOf("empty") : -1;
      return Km.map(((mm, xm) => {
        const Qm = xm === ym ? {
          key: `${FY}colSlotClear`
        } : xm === em ? {
          key: `${FY}colSlotAdd`,
          params: {
            time: VY(Math.min(4, Ym + 1))
          }
        } : null;
        return {
          dir: xm,
          tone: mm,
          title: {
            key: "blocked" !== mm || Om[xm] ? tY[mm] : `${FY}colSlotGap`,
            keys: {
              dir: bY[xm]
            }
          },
          hint: Qm
        }
      }))
    }

    function AY(mm) {
      var xm;
      return "noPower" === mm.baf2ColState && mm.baf2ColRxState ? Hg({
        baf2RxState: mm.baf2ColRxState,
        baf2RxFlags: 0,
        baf2RxHeat: null !== (xm = mm.baf2ColRxHeat) && void 0 !== xm ? xm : 0
      }) : null
    }

    function ZY(mm) {
      const xm = cx(mm.baf2ColSpots).filter(Boolean).length,
        Qm = cx(mm.baf2ColLive);
      let am = 0,
        Xm = 0;
      return cx(mm.baf2ColLasers).forEach(((mm, xm) => {
        mm && (am++, Xm += Qm[xm] ? 0 : 1)
      })), Xm > 0 ? {
        key: `${FY}colSubSome`,
        params: {
          blocked: String(Xm),
          lasers: String(am)
        }
      } : xm < 4 ? {
        key: `${FY}colSubSpots`,
        params: {
          lasers: String(am),
          spots: String(xm)
        }
      } : {
        key: `${FY}colSub`,
        params: {
          lasers: String(am)
        }
      }
    }

    function kY(mm) {
      const xm = AY(mm);
      if ("idle" === mm.baf2ColRxState && xm) return {
        key: `${FY}colState_noPowerIdle`
      };
      if (xm) return {
        key: `${FY}colState_noPowerReactor`,
        keys: {
          state: xm.label
        }
      };
      if ("noInput" !== mm.baf2ColState) return {
        key: `${FY}colState_${mm.baf2ColState}`
      };
      const Qm = String(Math.max(0, CQ.NOVA_SA - mm.baf2ColSa)),
        am = String(Math.max(0, CQ.NOVA_GD - mm.baf2ColGd));
      return "0" !== Qm && "0" !== am ? {
        key: `${FY}colState_noInput`,
        params: {
          sa: Qm,
          gd: am
        }
      } : "0" !== Qm ? {
        key: `${FY}colState_noStarAlloy`,
        params: {
          sa: Qm
        }
      } : "0" !== am ? {
        key: `${FY}colState_noGlowDust`,
        params: {
          gd: am
        }
      } : {
        key: `${FY}colState_running`
      }
    }

    function oY(mm) {
      return mm.baf2ColP < 0 ? `${FY}colNext` : function(mm) {
        const xm = mm.baf2ColState;
        return mm.baf2ColP >= 0 && ("blocked" === xm || "noLasers" === xm || "noPower" === xm)
      }(mm) ? `${FY}colStalled` : null === SY(mm) ? `${FY}colMaking` : `${FY}colNovaIn`
    }

    function SY(mm) {
      if (mm.baf2ColP < 0 || mm.baf2ColWant <= 0) return null;
      const xm = mm.baf2ColFocusPerS * Math.min(1, mm.baf2ColDraw / mm.baf2ColWant);
      return xm > 0 ? Math.max(0, CQ.NOVA_FOCUS - mm.baf2ColP) / xm : null
    }

    function TY(mm, xm) {
      const Qm = [];
      for (let am = 1; am <= 3; am++) {
        const Xm = [mm[0], mm[1] - am, mm[2]];
        if (!xm(Xm)) return Qm;
        Qm.push(Xm)
      }
      return []
    }

    function rY(mm, xm) {
      const Qm = {
        free: [],
        blocked: [],
        gaps: [],
        supports: []
      };
      for (let am = 0; am < 4; am++) {
        const Xm = am,
          Om = ga(mm.focus, Xm, CQ.LASER_D);
        if (mm.lasers[am] || !mm.open[am] || !xm(Om)) continue;
        const nm = [];
        for (let Qm = 1; Qm < CQ.LASER_D; Qm++) {
          const am = ga(mm.focus, Xm, Qm);
          xm(am) || nm.push(am)
        }
        Qm.supports.push(...TY(Om, xm)), 0 === nm.length ? Qm.free.push(Om) : (Qm.blocked.push(Om), Qm.gaps.push(...nm))
      }
      return Qm
    }
    const dY = CQ.LASER_D - .25,
      sY = 4,
      GY = 2,
      fY = 16;
    const hY = {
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
        blendMode: Vg.d.Standard,
        soft: !0
      },
      UY = {
        green: hY,
        pink: {
          ...hY,
          colours: [
            [255, 60, 170],
            [225, 30, 120]
          ],
          alpha: .95
        }
      };

    function NY(mm, xm) {
      const Qm = {
        ...xm.params
      };
      for (const [Xm, Om] of Object.entries(null !== (am = xm.keys) && void 0 !== am ? am : {})) {
        var am;
        Qm[Xm] = mm(Om)
      }
      return Qm
    }
    const wY = "buildAFactory2Game:",
      IY = 2 * CQ.LASER_D + 1,
      EY = CQ.LASER_D;

    function BY(mm) {
      return mm(`${wY}colFocusTip`, {
        need: DY(CQ.NOVA_FOCUS)
      })
    }

    function pY(mm, xm) {
      return mm(xm.key, NY(mm, xm))
    }

    function lY(mm) {
      const xm = mm.getStatus();
      return {
        status: xm,
        entry: xm ? mm.entryAtRoot(xm.baf2ColAt) : void 0
      }
    }

    function MY(mm, xm) {
      return {
        left: 100 * (EY + mm) / IY + "%",
        top: 100 * (EY + xm) / IY + "%"
      }
    }

    function iY(mm) {
      let {
        status: xm,
        entry: Qm
      } = mm;
      const am = cx(xm.baf2ColLasers),
        Xm = cx(xm.baf2ColSpots),
        Om = cx(xm.baf2ColLive),
        nm = !0 === (null === Qm || void 0 === Qm ? void 0 : Qm.on),
        gm = CQ.LASER_D,
        Ym = [];
      for (let Fm = 0; Fm < 4; Fm++) {
        const [mm, , xm] = na[Fm];
        if (Om[Fm]) {
          const Qm = 100 * (gm - 1) / IY,
            am = mm + xm > 0 ? 100 * (EY + 1) / IY : 100 * (EY - (gm - 1)) / IY,
            Xm = 100 * (EY + .35) / IY,
            Om = 30 / IY,
            cm = 0 !== mm ? {
              left: `${am}%`,
              width: `${Qm}%`,
              top: `${Xm}%`,
              height: `${Om}%`
            } : {
              top: `${am}%`,
              height: `${Qm}%`,
              left: `${Xm}%`,
              width: `${Om}%`
            };
          Ym.push((0, vO.jsx)("i", {
            className: cX()("Baf2ColDiagramBeam", {
              Off: !nm
            }),
            style: cm
          }, `beam${Fm}`))
        }
        const Qm = am[Fm] ? "Baf2ColDiagramLaser" : Xm[Fm] ? "Baf2ColDiagramGhost" : "Baf2ColDiagramClosed";
        Ym.push((0, vO.jsx)("i", {
          className: Qm,
          style: MY(mm * gm, xm * gm)
        }, `spot${Fm}`))
      }
      for (let Fm = 0; Fm < 4; Fm++) {
        if (am[Fm] || !Xm[Fm]) continue;
        const [mm, , Qm] = na[Fm];
        for (const am of PY(null !== (cm = xm.baf2ColGaps) && void 0 !== cm ? cm : 0, Fm)) {
          var cm;
          Ym.push((0, vO.jsx)("i", {
            className: "Baf2ColDiagramBlocker",
            style: MY(mm * am, Qm * am)
          }, `gap${Fm},${am}`))
        }
      }
      for (const [Fm, , bm] of null !== (Km = null === Qm || void 0 === Qm ? void 0 : Qm.blockers) && void 0 !== Km ? Km : []) {
        var Km, ym, em;
        const mm = Fm - (null !== (ym = null === Qm || void 0 === Qm ? void 0 : Qm.focus[0]) && void 0 !== ym ? ym : 0),
          xm = bm - (null !== (em = null === Qm || void 0 === Qm ? void 0 : Qm.focus[2]) && void 0 !== em ? em : 0);
        Ym.push((0, vO.jsx)("i", {
          className: "Baf2ColDiagramBlocker",
          style: MY(mm, xm)
        }, `block${mm},${xm}`))
      }
      return (0, vO.jsxs)("div", {
        className: "Baf2ColDiagram",
        "aria-hidden": "true",
        children: [Ym, (0, vO.jsx)("i", {
          className: "Baf2ColDiagramFocus"
        })]
      })
    }

    function WY(mm) {
      let {
        status: xm
      } = mm;
      const {
        t: Qm
      } = (0, FX.A)(), am = cx(xm.baf2ColLive).filter(Boolean).length;
      return (0, vO.jsxs)("div", {
        className: "Baf2ColLadder",
        children: [(0, vO.jsx)("span", {
          className: "Baf2ColLadderHead",
          title: BY(Qm),
          children: Qm(`${wY}colLadder`)
        }), (0, vO.jsx)("ul", {
          children: [1, 2, 3, 4].map((mm => (0, vO.jsx)("li", {
            className: cX()({
              On: mm === am
            }),
            children: Qm(`${wY}colLadderChip`, {
              lasers: String(mm),
              time: VY(mm)
            })
          }, mm)))
        })]
      })
    }

    function jY(mm) {
      let {
        item: xm,
        held: Qm,
        need: am,
        cap: Xm
      } = mm;
      const {
        t: Om
      } = (0, FX.A)(), nm = Math.min(Qm, am);
      return (0, vO.jsxs)("li", {
        className: cX()("Baf2ColTile", {
          Short: Qm < am
        }),
        children: [(0, vO.jsx)(qY, {
          item: xm
        }), (0, vO.jsx)("b", {
          className: "Baf2ColTileValue",
          children: Om(`${wY}colOutOf`, {
            amount: String(nm),
            cap: String(am)
          })
        }), (0, vO.jsx)("span", {
          className: "Baf2ColBar",
          children: (0, vO.jsx)("i", {
            style: {
              width: 100 * nm / am + "%"
            }
          })
        }), Qm > am && (0, vO.jsx)("span", {
          className: "Baf2ColTileSoft",
          children: Om(`${wY}colIntakeHeld`, {
            amount: String(Qm),
            cap: String(Xm)
          })
        })]
      })
    }

    function qY(mm) {
      let {
        item: xm
      } = mm;
      const {
        t: Qm
      } = (0, FX.A)();
      return (0, vO.jsxs)("span", {
        className: "Baf2ColTileHead",
        children: [(0, vO.jsx)("span", {
          className: "Baf2ColItemIcon",
          children: (0, vO.jsx)(VX.d, {
            itemName: xm,
            amount: 0
          })
        }), (0, vO.jsx)("span", {
          className: "Baf2ColTileName",
          children: (0, MX.g)(Qm, xm)
        })]
      })
    }

    function zY(mm) {
      switch (mm.baf2ColState) {
        case "running":
          return "Good";
        case "hold":
          return "Off";
        default:
          return "Warn"
      }
    }

    function LY(mm) {
      var xm, Qm, Xm;
      let {
        store: Om,
        close: nm
      } = mm;
      const {
        t: gm
      } = (0, FX.A)(), Ym = un(), {
        status: cm,
        entry: Km
      } = function(mm) {
        const [xm, Qm] = (0, am.useState)((() => lY(mm)));
        return (0, am.useEffect)((() => (Qm(lY(mm)), mm.subscribe((() => {
          Qm(lY(mm))
        })))), [mm]), xm
      }(Om), [ym, em] = (0, am.useState)(null), Fm = null === cm || void 0 === cm ? void 0 : cm.baf2ColHold;
      (0, am.useEffect)((() => {
        em(null)
      }), [Fm]);
      const bm = (0, am.useRef)({
          p: -1,
          n: 0
        }),
        Vm = null !== (xm = null === cm || void 0 === cm ? void 0 : cm.baf2ColP) && void 0 !== xm ? xm : -1;
      Vm < bm.current.p && bm.current.n++, bm.current.p = Vm;
      const Dm = (0, am.useRef)(null),
        [um] = (0, am.useState)((() => {
          return (mm = Om.heldAtOpen()) === ma || mm === xa ? {
            key: `${FY}colBeltItIn`,
            item: mm
          } : null;
          var mm
        }));
      if (!cm) return null;
      const Pm = cm.baf2ColMember,
        tm = cm.baf2ColP >= 0,
        Jm = function(mm, xm) {
          if (mm.baf2ColP >= 0 && mm.baf2ColDraw > 0) {
            const xm = mm.baf2ColWant > 0 ? Math.min(1, mm.baf2ColDraw / mm.baf2ColWant) : 0;
            return {
              focus: mm.baf2ColFocusPerS * xm,
              draw: mm.baf2ColDraw,
              beamsOn: !0
            }
          }
          return "running" === mm.baf2ColState && xm && xm.draw > 0 ? {
            ...xm,
            beamsOn: !0
          } : {
            focus: 0,
            draw: 0,
            beamsOn: !1
          }
        }(cm, Dm.current);
      Dm.current = Jm.draw > 0 ? Jm : null;
      const Am = "slowed" === cm.baf2ColState || "noPower" === cm.baf2ColState,
        Zm = SY(cm),
        km = null !== ym && void 0 !== ym ? ym : cm.baf2ColHold,
        om = function(mm) {
          var xm, Qm;
          return "idle" === mm.baf2ColRxState ? null : null !== (xm = null === (Qm = AY(mm)) || void 0 === Qm ? void 0 : Qm.fix) && void 0 !== xm ? xm : null
        }(cm),
        Sm = null === om && null === um ? function(mm) {
          var xm;
          const Qm = mm.baf2ColSentTo;
          if (!Qm) return null;
          const am = null !== (xm = mm.baf2ColSentHeld) && void 0 !== xm ? xm : null;
          return {
            key: null === am ? `${FY}colNovaSentToMachine` : `${FY}colNovaSentTo`,
            target: Qm,
            held: am
          }
        }(cm) : null,
        Tm = tm ? gm(`${wY}colFocusOf`, {
          focus: DY(cm.baf2ColP),
          need: DY(CQ.NOVA_FOCUS)
        }) : null;
      return (0, vO.jsx)(On.e, {
        close: nm,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2ColOverlay",
        children: (0, vO.jsxs)("section", {
          className: "Baf2Panel Baf2ColliderPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2ColTitle",
          children: [(0, vO.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, vO.jsxs)("div", {
              className: "Baf2ColTitle",
              children: [(0, vO.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, vO.jsx)(VX.d, {
                  itemName: RQ,
                  amount: 0
                })
              }), (0, vO.jsxs)("div", {
                children: [(0, vO.jsx)("h2", {
                  id: "baf2ColTitle",
                  children: (0, MX.g)(gm, RQ)
                }), (0, vO.jsx)("p", {
                  children: pY(gm, ZY(cm))
                })]
              })]
            }), (0, vO.jsx)(nn.h, {
              onClick: nm
            })]
          }), (0, vO.jsxs)("div", {
            className: "Baf2ColBody",
            children: [(0, vO.jsxs)("div", {
              className: "Baf2ColMain",
              children: [(0, vO.jsxs)("div", {
                className: "Baf2ColHero",
                children: [(0, vO.jsx)("b", {
                  className: "Baf2ColHeroLine",
                  children: gm(oY(cm), {
                    time: null === Zm ? "" : gO(gm, Zm)
                  })
                }), (0, vO.jsx)("span", {
                  className: "Baf2ColBar Big",
                  children: (0, vO.jsx)("i", {
                    style: {
                      width: (tm ? 100 * cm.baf2ColP / CQ.NOVA_FOCUS : 0) + "%"
                    }
                  }, bm.current.n)
                }), (0, vO.jsxs)("div", {
                  className: "Baf2ColRate",
                  children: [(0, vO.jsxs)("span", {
                    title: BY(gm),
                    children: [(0, vO.jsx)("b", {
                      children: DY(Jm.focus)
                    }), " ", gm(`${wY}colFocusPerS`)]
                  }), (0, vO.jsxs)("span", {
                    className: cX()("Baf2ColDraw", {
                      Short: Am
                    }),
                    children: [(0, vO.jsx)(bX.d, {
                      name: "bolt"
                    }), Am ? gm(`${wY}colDrawOf`, {
                      draw: DY(cm.baf2ColDraw),
                      want: DY(cm.baf2ColWant)
                    }) : gm(`${wY}colPowerPerS`, {
                      rate: DY(Jm.draw)
                    })]
                  }), null !== Tm && (0, vO.jsx)("span", {
                    className: "Soft",
                    children: Tm
                  })]
                })]
              }), (0, vO.jsx)("p", {
                className: cX()("Baf2ColState", zY(cm)),
                children: pY(gm, kY(cm))
              }), null !== om && (0, vO.jsx)("p", {
                className: "Baf2ColStateFix",
                children: gm(om)
              }), null === om && null !== um && (0, vO.jsx)("p", {
                className: "Baf2ColStateFix",
                children: gm(um.key, {
                  item: (0, MX.g)(gm, um.item)
                })
              }), Sm && (0, vO.jsx)("p", {
                className: "Baf2ColStateFix",
                children: gm(Sm.key, {
                  target: (0, MX.g)(gm, Sm.target),
                  amount: String(null !== (Qm = Sm.held) && void 0 !== Qm ? Qm : 0)
                })
              }), (0, vO.jsxs)("ul", {
                className: "Baf2ColTiles",
                children: [(0, vO.jsx)(jY, {
                  item: ma,
                  held: cm.baf2ColSa,
                  need: CQ.NOVA_SA,
                  cap: CQ.SA_CAP
                }), (0, vO.jsx)(jY, {
                  item: xa,
                  held: cm.baf2ColGd,
                  need: CQ.NOVA_GD,
                  cap: CQ.GD_CAP
                }), (0, vO.jsxs)("li", {
                  className: "Baf2ColTile",
                  children: [(0, vO.jsx)(qY, {
                    item: "Nova Matter"
                  }), (0, vO.jsx)("b", {
                    className: "Baf2ColTileValue",
                    children: gm(`${wY}colNovaHeld`, {
                      amount: String(cm.baf2ColOut),
                      cap: String(CQ.OUT_CAP)
                    })
                  }), Pm && (0, vO.jsx)(nn.l, {
                    className: "Baf2ColTake",
                    disabled: 0 === cm.baf2ColOut,
                    onClick: () => {
                      Ym.send(yx, {
                        baf2ColAt: cm.baf2ColAt,
                        baf2ColAction: "takeOut"
                      })
                    },
                    children: gm(`${wY}colTake`)
                  })]
                })]
              }), Pm && (0, vO.jsxs)("button", {
                type: "button",
                role: "switch",
                "aria-checked": km,
                className: cX()("Baf2ColHold", {
                  On: km
                }),
                onClick: mm => {
                  mm.detail > 0 && mm.currentTarget.blur(), em(!km), Ym.send(yx, {
                    baf2ColAt: cm.baf2ColAt,
                    baf2ColAction: "hold",
                    baf2ColHold: !km
                  })
                },
                children: [(0, vO.jsx)("span", {
                  className: "Baf2ColHoldKnob"
                }), (0, vO.jsxs)("span", {
                  className: "Baf2ColHoldText",
                  children: [(0, vO.jsx)("b", {
                    children: gm(`${wY}colHold`)
                  }), (0, vO.jsx)("span", {
                    children: gm(`${wY}colHoldNote`)
                  })]
                })]
              })]
            }), (0, vO.jsxs)("div", {
              className: "Baf2ColSide",
              children: [(0, vO.jsx)(iY, {
                status: cm,
                entry: Km
              }), (0, vO.jsx)("ul", {
                className: "Baf2ColSlots",
                children: JY(cm.baf2ColLasers, cm.baf2ColSpots, cm.baf2ColLive, Jm.beamsOn, null !== (Xm = cm.baf2ColGaps) && void 0 !== Xm ? Xm : 0).map((mm => (0, vO.jsxs)("li", {
                  className: mm.tone,
                  children: [(0, vO.jsx)("b", {
                    children: pY(gm, mm.title)
                  }), null !== mm.hint && (0, vO.jsx)("span", {
                    children: pY(gm, mm.hint)
                  })]
                }, mm.dir)))
              }), (0, vO.jsx)(WY, {
                status: cm
              })]
            })]
          })]
        })
      })
    }
    const CY = "buildAFactory2Game:",
      RY = 36e5,
      HY = 864e5;

    function mv(mm, xm, Qm) {
      return Math.max(0, Math.ceil((mm + xm - Math.max(Qm, mm)) / 1e3))
    }

    function xv(mm) {
      return mm.trim().replace(/\s+/g, " ").slice(0, 24).trim()
    }

    function Qv(mm) {
      return "Homestead" === mm
    }

    function av(mm) {
      return function(mm) {
        let xm = 0;
        for (const Qm of mm) {
          const mm = /^Island ([1-9]\d{0,5})$/.exec(Qm);
          mm && (xm = Math.max(xm, Number(mm[1])))
        }
        return `Island ${xm+1}`
      }(mm.map((mm => mm.baf2IslandName)))
    }

    function Xv(mm, xm) {
      return function(mm) {
        return `${CY}islandsBlocked${mm[0].toUpperCase()}${mm.slice(1)}`
      }("degraded" === mm && 0 === xm ? "stuck" : mm)
    }

    function Ov(mm) {
      return mm.filter((mm => {
        var xm;
        return !mm.baf2IslandActive && void 0 === mm.baf2IslandUnreadable && void 0 === (null === (xm = mm.baf2IslandCoop) || void 0 === xm ? void 0 : xm.baf2CoopState)
      })).length
    }

    function nv(mm) {
      return "coopMoving" === mm || "coopUnreachable" === mm
    }

    function gv(mm, xm) {
      const Qm = xm > 0;
      return {
        change: null === mm && !Qm,
        switch: (null === mm || "degraded" === mm || nv(mm)) && !Qm,
        rename: "loading" !== mm && "degraded" !== mm && "stuck" !== mm
      }
    }

    function Yv(mm, xm) {
      return void 0 === mm || "corrupt" === mm && xm
    }
    const vv = AX.e + 15e3;

    function cv(mm, xm, Qm) {
      if (null !== mm && void 0 !== mm && mm.untilGone) {
        var am;
        return !("dismiss" === mm.untilGone && void 0 === (null === (am = xm.baf2IslandCoop) || void 0 === am ? void 0 : am.baf2CoopState)) && Qm - mm.atMs < vv
      }
      return void 0 !== mm && Qm - mm.atMs < AX.e && xm.baf2IslandName === mm.from
    }

    function Kv(mm) {
      return "core" === (null === mm || void 0 === mm ? void 0 : mm.kind) ? mm.core : "islands" === (null === mm || void 0 === mm ? void 0 : mm.kind) ? mm.backToCore : void 0
    }

    function yv(mm) {
      return `\0${mm}\0`
    }

    function ev(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const am = {
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
      };
      for (const Om of Object.keys(Qm)) am[Om] = yv(Om);
      let Xm = Object.keys(am).length > 0 ? mm(xm, am) : mm(xm);
      for (const [Om, nm] of Object.entries(Qm)) Xm = Xm.split(yv(Om)).join(nm);
      return Xm
    }

    function Fv(mm, xm) {
      return mm ? xm ? "enabled" : "disabled" : "hidden"
    }
    const bv = {
      removed: `${CY}islandsCoopRemoved`,
      deleted: `${CY}islandsCoopDeleted`,
      notReady: `${CY}islandsCoopNotReady`,
      gone: `${CY}islandsCoopGone`
    };

    function Vv(mm) {
      var xm;
      return "member" !== (null === (xm = mm.baf2IslandCoop) || void 0 === xm ? void 0 : xm.baf2CoopRole) && "newer" !== mm.baf2IslandUnreadable
    }

    function Dv(mm, xm, Qm, am, Xm, Om) {
      const nm = mm.baf2IslandActive,
        gm = mm.baf2IslandUnreadable,
        Ym = mm.baf2IslandCoop,
        cm = function(mm, xm, Qm) {
          return {
            switch: mm.switch && void 0 === xm,
            delete: mm.change && Yv(xm, Qm)
          }
        }(xm, gm, am),
        Km = nm && void 0 !== Ym && void 0 === Ym.baf2CoopState && "coopUnreachable" === Om,
        ym = {
          switch: Fv((!nm || Km) && void 0 === gm, Km || cm.switch),
          switchLabel: Km ? "tryAgain" : "switch",
          rename: Fv(!0, xm.rename),
          delete: Fv(!nm, cm.delete),
          deleteWaits: !nm && Yv(gm, am),
          people: Fv(void 0 !== mm.baf2IslandInvitable || Xm && nm && void 0 === gm && void 0 === Ym, !0),
          peopleLabel: "invite",
          leave: "hidden",
          dismiss: "hidden",
          unshare: "hidden",
          remove: !1,
          note: null
        },
        em = !nm && cm.delete;
      if (void 0 === Ym) return Qm ? {
        ...ym,
        delete: Fv(!nm, !1),
        deleteWaits: !1,
        note: em ? {
          key: `${CY}islandsCoopKeepOwn`
        } : null
      } : ym;
      const Fm = Ym.baf2CoopState,
        bm = Ym.baf2CoopMembers.length > 1,
        Vm = {
          ...ym,
          switch: "hidden",
          rename: "hidden",
          delete: "hidden",
          deleteWaits: !1,
          people: "hidden"
        };
      if (void 0 !== Fm && "member" === Ym.baf2CoopRole) return {
        ...Vm,
        dismiss: Fv(!0, xm.rename),
        note: {
          key: bv[Fm],
          names: {
            owner: Ym.baf2CoopOwner
          }
        }
      };
      if (void 0 !== Fm) {
        let mm = {
          key: `${CY}islandsCoopOwnLost`
        };
        return em && bm ? mm = {
          key: `${CY}islandsCoopDeleteMembers`
        } : em && Qm && (mm = {
          key: `${CY}islandsCoopKeepOwn`
        }), {
          ...Vm,
          delete: Fv(!nm, cm.delete && !bm && !Qm),
          deleteWaits: ym.deleteWaits && !bm && !Qm,
          note: mm
        }
      }
      if ("member" === Ym.baf2CoopRole) return {
        ...ym,
        rename: "hidden",
        delete: "hidden",
        deleteWaits: !1,
        people: "hidden",
        leave: Fv(!0, nm ? xm.switch : xm.rename)
      };
      const Dm = Ym.baf2CoopManageHere;
      let um = null;
      var Pm;
      Dm || nm ? em && bm ? um = {
        key: `${CY}islandsCoopDeleteMembers`
      } : em && Qm && (um = {
        key: `${CY}islandsCoopKeepOwn`
      }) : um = {
        key: null !== (Pm = Ym.baf2CoopLeft) && void 0 !== Pm && Pm.length ? `${CY}islandsCoopManageThereClaim` : `${CY}islandsCoopManageThere`
      };
      return {
        ...ym,
        rename: Fv(!0, xm.rename && Dm),
        delete: Fv(!nm, cm.delete && !bm && !Qm),
        deleteWaits: ym.deleteWaits && !bm && !Qm,
        people: "enabled",
        peopleLabel: "players",
        unshare: Fv(Dm && nm && !bm, xm.change),
        remove: Dm,
        note: um
      }
    }

    function uv(mm) {
      var xm;
      const Qm = mm.baf2IslandCoop;
      if ("owner" !== (null === Qm || void 0 === Qm ? void 0 : Qm.baf2CoopRole) || void 0 !== Qm.baf2CoopState || null === (xm = Qm.baf2CoopLeft) || void 0 === xm || !xm.length) return null;
      const am = mm.baf2IslandActive && Qm.baf2CoopManageHere;
      return {
        left: Qm.baf2CoopLeft,
        claim: am,
        goThere: !am && Qm.baf2CoopManageHere
      }
    }

    function Pv(mm) {
      return mm.baf2CoopMembers.length >= mm.baf2CoopMax
    }

    function tv(mm, xm, Qm) {
      return void 0 !== mm && xm < mm.answer && Qm - mm.atMs < AX.e
    }
    var Jv = Qm(1557);
    const Av = "buildAFactory2Game:";

    function Zv(mm, xm) {
      return {
        onKeyDown: Qm => {
          Qm.stopPropagation(), (0, Jv.c)(Qm.nativeEvent) || ("Enter" === Qm.key ? (Qm.preventDefault(), mm()) : "Escape" === Qm.key && (Qm.preventDefault(), xm()))
        }
      }
    }

    function kv(mm) {
      return {
        onKeyDown: xm => {
          "Escape" !== xm.key || xm.nativeEvent.isComposing || (xm.preventDefault(), xm.stopPropagation(), mm())
        }
      }
    }

    function ov(mm) {
      mm.currentTarget.select()
    }

    function Sv(mm, xm) {
      (0, am.useEffect)((() => {
        var Qm;
        mm && (null === (Qm = xm.current) || void 0 === Qm || Qm.scrollIntoView({
          block: "nearest"
        }))
      }), [mm, xm])
    }

    function Tv(mm) {
      const [xm, Qm] = (0, am.useState)(null);
      return (0, am.useEffect)((() => {
        const xm = document.querySelector(".UiRequests"),
          am = mm.current;
        if (!xm || !am || "undefined" === typeof ResizeObserver) return;
        const Xm = () => {
          const mm = xm.getBoundingClientRect(),
            Xm = am.getBoundingClientRect(),
            Om = am.parentElement,
            nm = Om && parseFloat(getComputedStyle(Om).paddingTop) || 0,
            gm = function(mm, xm, Qm, am) {
              if (!mm || mm.height <= 0 || mm.right <= xm.left || mm.left >= xm.right) return null;
              const Xm = Math.max(am, mm.bottom + 8);
              return {
                marginTop: Math.round(Xm - am),
                maxHeight: Math.max(0, Math.floor(Qm - Xm - am))
              }
            }(mm, Xm, window.innerHeight, nm);
          Qm((mm => (null === mm || void 0 === mm ? void 0 : mm.marginTop) === (null === gm || void 0 === gm ? void 0 : gm.marginTop) && (null === mm || void 0 === mm ? void 0 : mm.maxHeight) === (null === gm || void 0 === gm ? void 0 : gm.maxHeight) ? mm : gm))
        };
        Xm();
        const Om = new ResizeObserver(Xm);
        return Om.observe(xm), window.addEventListener("resize", Xm), () => {
          Om.disconnect(), window.removeEventListener("resize", Xm)
        }
      }), [mm]), xm
    }

    function rv() {
      (0, am.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
        document.documentElement.classList.remove("Baf2IslandsOverlayShown")
      })), [])
    }

    function dv(mm) {
      (0, am.useEffect)((() => {
        var xm;
        null === (xm = mm.current) || void 0 === xm || xm.focus()
      }), [mm])
    }

    function sv(mm) {
      const [xm, Qm] = (0, am.useState)(Date.now);
      return (0, am.useEffect)((() => {
        const xm = window.setInterval((() => {
          Qm(Date.now())
        }), mm);
        return () => {
          window.clearInterval(xm)
        }
      }), [mm]), xm
    }

    function Gv(mm) {
      let {
        tier: xm,
        t: Qm
      } = mm;
      const {
        kind: am,
        short: Xm
      } = Dm(xm), Om = Fm(xm, bm), nm = Qm(`${Av}${Om.key}`, {
        ...Om.params,
        name: Qm(`${Av}${um(xm).nameKey}`)
      });
      return (0, vO.jsxs)("span", {
        className: "Baf2IslandTier",
        children: [(0, vO.jsx)("span", {
          className: cX()("Baf2IslandTierPip", {
            Stage: "tier" !== am
          }),
          "aria-hidden": "true",
          children: Xm
        }), nm]
      })
    }

    function fv(mm) {
      let {
        note: xm,
        className: Qm,
        t: am
      } = mm;
      return (0, vO.jsx)("p", {
        className: cX()("Baf2IslandNote", Qm),
        children: ev(am, xm.key, xm.names, xm.params)
      })
    }
    const hv = "buildAFactory2Game:";

    function Uv(mm) {
      let {
        message: xm,
        arrivedAtMs: Qm,
        close: Xm,
        leave: Om
      } = mm;
      const nm = un(),
        {
          t: gm
        } = (0, FX.A)(),
        Ym = sv(1e3),
        cm = (0, am.useRef)(null);
      rv(), (0, am.useEffect)((() => {
        var mm;
        null === (mm = cm.current) || void 0 === mm || mm.focus()
      }), []);
      const Km = mv(Qm, xm.baf2TransferInMs, Ym),
        ym = Qm + xm.baf2TransferInMs - 1e3,
        [em, Fm] = (0, am.useState)(null);
      (0, am.useEffect)((() => {
        const mm = window.setTimeout((() => {
          Fm(ym)
        }), Math.max(0, ym - Date.now()));
        return () => {
          window.clearTimeout(mm)
        }
      }), [ym]);
      const bm = em === ym || Ym >= ym,
        Vm = xm.baf2TransferIsland,
        Dm = xm.baf2TransferOwner;
      return (0, vO.jsx)(On.e, {
        close: Xm,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, vO.jsxs)("section", {
          ref: cm,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel Baf2TransferPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TransferTitle",
          children: [(0, vO.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, vO.jsxs)("div", {
              children: [(0, vO.jsx)("h2", {
                id: "baf2TransferTitle",
                children: void 0 === Dm ? ev(gm, `${hv}islandsTransferOwn`, {
                  island: Vm
                }) : ev(gm, `${hv}islandsTransfer`, {
                  island: Vm,
                  owner: Dm
                })
              }), (0, vO.jsx)("p", {
                children: bm ? gm(`${hv}islandsTransferNow`) : gm(`${hv}islandsTransferIn`, {
                  time: gO(gm, Km)
                })
              })]
            }), (0, vO.jsx)(nn.h, {
              ariaLabel: gm(`${hv}islandsClose`),
              onClick: Xm
            })]
          }), !bm && (0, vO.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [(0, vO.jsx)("p", {
              className: "Baf2TransferNote",
              children: gm(`${hv}islandsTransferNote`)
            }), (0, vO.jsx)("div", {
              className: "Baf2IslandButtons",
              children: (0, vO.jsx)(nn.f, {
                onClick: () => {
                  nm.send(ax, {
                    baf2CoopAction: "stay"
                  }), Om()
                },
                children: gm(`${hv}islandsTransferStay`)
              })
            })]
          })]
        })
      })
    }
    var Nv = Qm(1920),
      wv = Qm(1399),
      Iv = Qm.n(wv);
    const Ev = new Set(["stepItemForCore", "stepItemInCore", "stepBeltItem", "stepBeltItemCarried", "stepBeltCount", "stepBeltCountCarried", "stepHandOverItem", "stepTakeBars", "stepCharge", "stepChargePower", "stepCraftHxForCondenser", "stepCollectFromAssembler"]);
    const Bv = "buildAFactory2Game:",
      pv = {
        "--baf2-quest-step-flash": "1600ms",
        "--baf2-quest-step-pop": "600ms"
      };

    function lv(mm, xm, Qm) {
      return void 0 === xm ? Qm : "string" === typeof xm ? xm : Array.isArray(xm) ? xm.map((xm => "string" === typeof xm ? xm : "translationKey" in xm ? mm(xm.translationKey) : "")).join("") : mm(xm.translationKey)
    }

    function Mv(mm) {
      const xm = {};
      for (const [Qm, am] of Object.entries(null !== mm && void 0 !== mm ? mm : {})) xm[Qm] = am < 0 ? nO(am) : am.toLocaleString("en-US");
      return xm
    }

    function iv(mm, xm) {
      const Qm = xm ? "touch" : "mouse";
      return {
        use: mm(`${Bv}lookUse_${Qm}`),
        Use: mm(`${Bv}lookUseStart_${Qm}`)
      }
    }
    const Wv = (0, am.memo)((function(mm) {
      let {
        item: xm
      } = mm;
      return (0, vO.jsx)("span", {
        className: "Baf2QuestStepIcon",
        "aria-hidden": "true",
        children: (0, vO.jsx)(VX.d, {
          itemName: xm,
          amount: 0
        })
      })
    }));

    function jv(mm) {
      let {
        label: xm,
        percent: Qm,
        progress: am
      } = mm;
      return (0, vO.jsxs)("span", {
        className: "Baf2QuestStepBar",
        children: [(0, vO.jsx)("span", {
          className: "Baf2QuestProgressBar",
          role: "progressbar",
          "aria-label": `${xm}: ${am}`,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": Qm,
          children: (0, vO.jsx)("span", {
            className: "Baf2QuestProgressBarFill",
            style: {
              width: `${Qm}%`
            }
          })
        }), (0, vO.jsx)("span", {
          className: "Baf2QuestStepBarLabel",
          children: am
        })]
      })
    }

    function qv(mm) {
      let {
        chips: xm
      } = mm;
      return (0, vO.jsx)("span", {
        className: "Baf2QuestChips",
        children: xm.map((mm => {
          let [xm, Qm, am] = mm;
          const Xm = Qm >= am;
          return (0, vO.jsxs)("span", {
            className: cX()("Baf2QuestChip", {
              Met: Xm
            }),
            children: [(0, vO.jsx)(Wv, {
              item: xm
            }), (0, vO.jsx)("span", {
              className: "Baf2QuestChipCount",
              children: Xm ? `\u2713${am}` : `${Qm}/${am}`
            })]
          }, xm)
        }))
      })
    }

    function zv(mm, xm) {
      const {
        key: Qm,
        params: am
      } = Fm(xm, {
        tier: "questChapter",
        stage: "questChapterStage",
        atomic: "questChapterAtomic"
      });
      return mm(`${Bv}${Qm}`, {
        ...am,
        name: mm(`${Bv}${um(xm).nameKey}`)
      })
    }

    function Lv(mm) {
      let {
        core: xm,
        t: Qm
      } = mm;
      const [am, Xm] = xm, Om = Xm > 0 ? Math.floor(100 * am / Xm) : 100;
      return (0, vO.jsxs)("span", {
        className: "Baf2QuestCore",
        role: "progressbar",
        "aria-label": Qm(`${Bv}questCoreLabel`, {
          have: String(am),
          need: String(Xm)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Om,
        children: [(0, vO.jsx)("span", {
          className: "Baf2QuestCoreText",
          children: Qm(`${Bv}questCore`, {
            percent: String(Om)
          })
        }), (0, vO.jsx)("span", {
          className: "Baf2QuestCoreBar",
          children: (0, vO.jsx)("span", {
            className: "Baf2QuestCoreBarFill",
            style: {
              width: `${Om}%`
            }
          })
        })]
      })
    }

    function Cv(mm) {
      let {
        rows: xm,
        t: Qm
      } = mm;
      const am = xm.filter((mm => mm.done)).length;
      return (0, vO.jsx)("span", {
        className: "Baf2QuestSegments",
        role: "progressbar",
        "aria-label": Qm(`${Bv}questStepsProgress`, {
          done: String(am),
          total: String(xm.length)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": xm.length,
        "aria-valuenow": am,
        children: xm.map((mm => (0, vO.jsx)("span", {
          className: cX()("Baf2QuestSegment", {
            Done: mm.done,
            Current: mm.current
          })
        }, mm.id)))
      })
    }
    const Rv = (0, am.memo)(mc, Hv);

    function Hv(mm, xm) {
      const Qm = Qm => mm.view.itemNames[Qm] === xm.view.itemNames[Qm];
      return mm.t === xm.t && mm.extra === xm.extra && (null === mm.row.item || Qm(mm.row.item)) && mm.row.madeFor.every(Qm) && mm.row.also.every(Qm) && Iv()(mm.row, xm.row)
    }

    function mc(mm) {
      let {
        row: xm,
        view: Qm,
        t: am,
        extra: Xm
      } = mm;
      const {
        isTouchScreen: Om
      } = (0, OX.s)(["isTouchScreen"]), nm = xm.item ? function(mm, xm, Qm) {
        return 1 !== Qm && Ev.has(mm) ? eX(xm) : null
      }(xm.key, xm.item, xm.total) : null, gm = nm ? am(nm) : xm.item ? lv(am, Qm.itemNames[xm.item], xm.item) : "", Ym = xm.also.map((mm => lv(am, Qm.itemNames[mm], mm))), cm = Ym.join(", "), Km = function(mm, xm) {
        var Qm;
        return xm.length < 2 ? null !== (Qm = xm[0]) && void 0 !== Qm ? Qm : "" : mm(`${Bv}listAnd`, {
          rest: xm.slice(0, -1).join(mm(`${Bv}listComma`)),
          last: xm[xm.length - 1]
        })
      }(am, [gm, ...Ym]), ym = am(`${Bv}${xm.key}`, {
        ...iv(am, Om),
        ...Mv(xm.params),
        item: gm,
        also: cm,
        itemList: Km,
        total: String(xm.total)
      }), [em, ...Fm] = ym.split("\n"), bm = xm.total > 1 && !xm.done && !xm.away;
      return (0, vO.jsxs)("li", {
        className: cX()("Baf2QuestStep", {
          Done: xm.done,
          Current: xm.current,
          JustFinished: xm.justFinished,
          Away: xm.away
        }),
        children: [!xm.done && null !== xm.item && (0, vO.jsx)(Wv, {
          item: xm.item
        }), (xm.done || null === xm.item) && (0, vO.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: xm.done ? "\u2713" : "\u25cb"
        }), (0, vO.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, vO.jsx)("strong", {
            children: em
          }), Fm.length > 0 && (0, vO.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: Fm.join(" ")
          }), !xm.done && xm.madeFor.length > 0 && (0, vO.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: am("buildAFactory2Game:questRowFor", {
              items: xm.madeFor.map((mm => lv(am, Qm.itemNames[mm], mm))).join(" \u2192 ")
            })
          }), bm && (0, vO.jsx)(jv, {
            label: em,
            percent: Math.round(100 * xm.amount / xm.total),
            progress: `${xm.amount.toLocaleString("en-US")}/${xm.total.toLocaleString("en-US")}`
          }), !xm.done && !xm.away && xm.chips && xm.chips.length > 0 && (0, vO.jsx)(qv, {
            chips: xm.chips
          }), Xm]
        })]
      })
    }
    const xc = "buildAFactory2Game:",
      Qc = {
        on: "lightbulb",
        hud: "list",
        off: "eye-slash"
      },
      ac = {
        on: `${xc}tutorialButtonOn`,
        hud: `${xc}tutorialButtonHud`,
        off: `${xc}tutorialButtonOff`
      },
      Xc = {
        on: `${xc}tutorialPickedOn`,
        hud: `${xc}tutorialPickedHud`,
        off: `${xc}tutorialPickedOff`
      };
    class Oc {
      constructor(mm, xm, Qm) {
        this.requests = mm, this.quests = xm, this.toasts = Qm
      }
      next() {
        const mm = function(mm) {
            return dm[(dm.indexOf(mm) + 1) % dm.length]
          }(this.quests.get().tutorial),
          xm = this.quests.setTutorial(mm);
        this.requests.send("baf2Tutorial", {
          baf2TutorialMode: mm,
          baf2TutorialSeq: xm
        }), this.toasts.show({
          baf2ToastText: [(0, Mm.Vc)({
            translationKey: Xc[mm]
          }, Mm.s.whiteUiText)],
          baf2ToastMs: 3e3,
          baf2ToastStyle: "baf2ToastInfo"
        })
      }
    }

    function nc(mm, xm) {
      let [Qm, am] = xm;
      return mm(`${Bv}${Qm}`, Mv(am))
    }

    function gc(mm) {
      let [xm, Qm] = mm;
      return xm + JSON.stringify(Qm)
    }

    function Yc(mm) {
      let {
        goal: xm,
        t: Qm
      } = mm;
      return xm ? (0, vO.jsx)("span", {
        className: "Baf2BookGoal",
        children: Qm(`${Bv}${xm}`)
      }) : null
    }

    function vc(mm) {
      let {
        view: xm,
        t: Qm
      } = mm;
      if (!xm.name) return null;
      const am = sX(xm.rows);
      return (0, vO.jsxs)("li", {
        className: "Baf2BookQuest Current",
        children: [(0, vO.jsx)("span", {
          className: "Baf2BookEyebrow",
          children: Qm(`${Bv}currentQuest`)
        }), (0, vO.jsx)("strong", {
          className: "Baf2BookTitle",
          children: nc(Qm, xm.name)
        }), (0, vO.jsx)(Yc, {
          goal: xm.goal,
          t: Qm
        }), am.length > 1 && (0, vO.jsx)(Cv, {
          rows: am,
          t: Qm
        }), (0, vO.jsx)("ul", {
          className: "Baf2QuestChecklist",
          children: xm.rows.map((mm => (0, vO.jsx)(Rv, {
            row: mm,
            view: xm,
            t: Qm
          }, mm.id)))
        }), xm.reward && (0, vO.jsxs)("span", {
          className: "Baf2BookReward",
          children: [Qm(`${Bv}questReward`), (0, vO.jsx)(Wv, {
            item: xm.reward
          }), lv(Qm, xm.itemNames[xm.reward], xm.reward)]
        })]
      })
    }

    function cc(mm) {
      let {
        quest: xm,
        upcoming: Qm,
        t: am
      } = mm;
      return (0, vO.jsxs)("li", {
        className: cX()("Baf2BookQuest", {
          Done: xm[3],
          Upcoming: Qm
        }),
        children: [(0, vO.jsx)("span", {
          className: "Baf2BookMark",
          "aria-hidden": "true",
          children: xm[3] ? "\u2713" : "\u25cb"
        }), (0, vO.jsxs)("span", {
          className: "Baf2BookQuestText",
          children: [(0, vO.jsx)("strong", {
            className: "Baf2BookTitle",
            children: nc(am, xm)
          }), (0, vO.jsx)(Yc, {
            goal: xm[2],
            t: am
          })]
        })]
      })
    }

    function Kc(mm) {
      let {
        done: xm,
        total: Qm,
        t: am
      } = mm;
      const Xm = Qm > 0 ? Math.round(100 * xm / Qm) : 0,
        Om = am(`${Bv}questBookChapterProgress`, {
          done: String(xm),
          total: String(Qm)
        });
      return (0, vO.jsxs)("span", {
        className: "Baf2BookProgress",
        children: [(0, vO.jsx)("span", {
          className: "Baf2BookProgressBar",
          role: "progressbar",
          "aria-label": Om,
          "aria-valuemin": 0,
          "aria-valuemax": Qm,
          "aria-valuenow": xm,
          children: (0, vO.jsx)("span", {
            className: "Baf2BookProgressFill",
            style: {
              width: `${Xm}%`
            }
          })
        }), (0, vO.jsx)("span", {
          className: "Baf2BookProgressText",
          children: Om
        })]
      })
    }

    function yc(mm) {
      let {
        view: xm,
        tier: Qm,
        quests: am,
        t: Xm
      } = mm;
      const Om = Qm === xm.tier,
        nm = (null !== am && void 0 !== am ? am : []).filter((mm => !mm[4])),
        gm = (null !== am && void 0 !== am ? am : []).filter((mm => mm[4])),
        Ym = nm.filter((mm => mm[3])).length,
        cm = Om && xm.name ? gc(xm.name) : null,
        Km = nm.findIndex((mm => !mm[3] && gc(mm) === cm));
      return (0, vO.jsxs)("div", {
        className: "Baf2BookChapter",
        children: [(0, vO.jsxs)("div", {
          className: "Baf2BookChapterHead",
          children: [(0, vO.jsx)("h3", {
            children: zv(Xm, Qm)
          }), nm.length > 0 && (0, vO.jsx)(Kc, {
            done: Ym,
            total: nm.length,
            t: Xm
          }), Om && xm.core && (0, vO.jsx)(Lv, {
            core: xm.core,
            t: Xm
          })]
        }), (0, vO.jsxs)("ol", {
          className: "Baf2BookQuests",
          children: [null === am && Om && (0, vO.jsx)(vc, {
            view: xm,
            t: Xm
          }), nm.map(((mm, Qm) => Qm === Km ? (0, vO.jsx)(vc, {
            view: xm,
            t: Xm
          }, gc(mm)) : (0, vO.jsx)(cc, {
            quest: mm,
            upcoming: !mm[3],
            t: Xm
          }, gc(mm))))]
        }), Om && xm.side && (0, vO.jsxs)("div", {
          className: "Baf2BookSide",
          children: [(0, vO.jsx)("span", {
            className: "Baf2BookEyebrow",
            children: Xm(`${Bv}questSide`)
          }), (0, vO.jsx)("strong", {
            className: "Baf2BookTitle",
            children: nc(Xm, xm.side.name)
          }), (0, vO.jsx)(Yc, {
            goal: xm.side.goal,
            t: Xm
          }), (0, vO.jsx)("ul", {
            className: "Baf2QuestChecklist",
            children: (0, vO.jsx)(Rv, {
              row: xm.side.row,
              view: xm,
              t: Xm
            })
          })]
        }), gm.length > 0 && (0, vO.jsxs)(vO.Fragment, {
          children: [(0, vO.jsx)("h4", {
            className: "Baf2BookSubhead",
            children: Xm(`${Bv}questBookSidesDone`)
          }), (0, vO.jsx)("ol", {
            className: "Baf2BookQuests",
            children: gm.map((mm => (0, vO.jsx)(cc, {
              quest: mm,
              upcoming: !1,
              t: Xm
            }, gc(mm))))
          })]
        })]
      })
    }

    function ec(mm) {
      var xm, Qm, Om;
      let {
        store: nm,
        tutorial: gm,
        close: Ym
      } = mm;
      const {
        t: cm
      } = (0, FX.A)(), ym = (0, Nv.h)(ZX, nm.get()), em = null !== (xm = ym.tier) && void 0 !== xm ? xm : 1, [Fm, bm] = (0, am.useState)(null), um = (null === Fm || void 0 === Fm ? void 0 : Fm.at) === em ? Fm.tier : em, Pm = (0, am.useRef)(null), tm = null !== ym.chapters;
      (0, am.useEffect)((() => {
        var mm;
        Pm.current && (Pm.current.scrollTop = 0);
        const xm = null === (mm = Pm.current) || void 0 === mm ? void 0 : mm.querySelector(".Baf2BookQuest.Current");
        if (Pm.current && xm) {
          const mm = xm.getBoundingClientRect().bottom - Pm.current.getBoundingClientRect().bottom;
          mm > 0 && (Pm.current.scrollTop += Math.min(mm, xm.getBoundingClientRect().top - Pm.current.getBoundingClientRect().top))
        }
      }), [um, tm]);
      const Jm = null === (Qm = ym.chapters) || void 0 === Qm ? void 0 : Qm.find((mm => {
        let [xm] = mm;
        return xm === um
      }));
      return (0, vO.jsx)(On.e, {
        close: Ym,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, vO.jsxs)("section", {
          className: "Baf2Panel Baf2QuestBook",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2QuestBookTitle",
          style: pv,
          children: [(0, vO.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, vO.jsx)("h2", {
              id: "baf2QuestBookTitle",
              children: cm(`${Bv}questBookTitle`)
            }), (0, vO.jsx)(nn.l, {
              className: "Baf2BookTutorialButton",
              disabled: !ym.tutorialKnown,
              ariaLabel: cm(ac[ym.tutorial]),
              title: cm(ac[ym.tutorial]),
              onClick: () => {
                gm.next()
              },
              children: (0, vO.jsx)(bX.d, {
                name: Qc[ym.tutorial]
              })
            }), (0, vO.jsx)(nn.h, {
              onClick: Ym
            })]
          }), (0, vO.jsx)("ol", {
            className: "Baf2BookChapters",
            "aria-label": cm(`${Bv}questBookChapters`),
            "data-pad-initial-area": !0,
            children: Xm.slice(0, Km()).map(((mm, xm) => {
              const Qm = xm + 1,
                {
                  kind: am,
                  short: Xm
                } = Dm(Qm),
                Om = Vm(Qm, em),
                nm = Om ? cm(`${Bv}coreAtomicHidden`) : zv(cm, Qm);
              return (0, vO.jsx)("li", {
                children: (0, vO.jsx)("button", {
                  type: "button",
                  className: cX()({
                    Stage: "tier" !== am,
                    Atomic: "atomic" === am,
                    Current: Qm === em,
                    Selected: Qm === um
                  }),
                  disabled: Qm > em,
                  "aria-pressed": Qm === um,
                  "aria-label": nm,
                  title: Om ? void 0 : nm,
                  onClick: () => {
                    bm({
                      tier: Qm,
                      at: em
                    })
                  },
                  children: Om ? "?" : Xm
                })
              }, mm.nameKey)
            }))
          }), (0, vO.jsxs)("div", {
            ref: Pm,
            className: "Baf2BookBody",
            children: [rX(ym) && um === em && (0, vO.jsx)("p", {
              className: "Baf2BookEmpty",
              children: cm(`${Bv}questBookAllDone`)
            }), (0, vO.jsx)(yc, {
              view: ym,
              tier: um,
              quests: null !== (Om = null === Jm || void 0 === Jm ? void 0 : Jm[1]) && void 0 !== Om ? Om : null,
              t: cm
            })]
          })]
        })
      })
    }
    const Fc = "buildAFactory2Game:";

    function bc(mm) {
      let {
        tiers: xm,
        from: Qm,
        tier: am,
        shown: Xm,
        wF: Om
      } = mm;
      const {
        t: nm
      } = (0, FX.A)(), gm = xm.map(((mm, xm) => {
        const gm = Qm + xm,
          {
            kind: Ym,
            short: cm
          } = Dm(gm),
          Km = Vm(gm, am);
        return (0, vO.jsx)("li", {
          children: (0, vO.jsx)("button", {
            type: "button",
            className: cX()({
              Stage: "tier" !== Ym,
              Silhouette: Km,
              Reached: gm <= am,
              Current: gm === am,
              Next: gm === am + 1,
              Selected: gm === Xm
            }),
            disabled: Km,
            "aria-pressed": gm === Xm,
            "aria-label": Km ? nm(`${Fc}coreAtomicHidden`) : void 0,
            title: Km ? void 0 : nm(`${Fc}${mm.nameKey}`),
            onClick: () => {
              Om(gm)
            },
            children: Km ? "?" : cm
          })
        }, mm.nameKey)
      }));
      return (0, vO.jsx)(vO.Fragment, {
        children: gm
      })
    }

    function Vc(mm) {
      let {
        id: xm,
        label: Qm,
        tiers: am,
        from: Xm,
        ...Om
      } = mm;
      return (0, vO.jsxs)("div", {
        className: "Baf2CoreLadderGroup",
        children: [(0, vO.jsx)("span", {
          id: xm,
          className: "Baf2CoreLadderLabel",
          children: Qm
        }), (0, vO.jsx)("ol", {
          "aria-labelledby": xm,
          children: (0, vO.jsx)(bc, {
            ...Om,
            tiers: am,
            from: Xm
          })
        })]
      })
    }

    function Dc(mm) {
      const {
        t: xm
      } = (0, FX.A)(), Qm = Xm.findIndex((mm => void 0 !== mm.stage)), am = Xm.findIndex((mm => void 0 !== mm.reactorTier)), Om = Qm < 0 ? Xm : Xm.slice(0, Qm), nm = Qm < 0 ? [] : Xm.slice(Qm, am < 0 ? void 0 : am), Ym = am < 0 || !gm() ? [] : Xm.slice(am);
      return (0, vO.jsxs)("div", {
        className: "Baf2CoreLadder",
        children: [(0, vO.jsx)(Vc, {
          ...mm,
          id: "baf2CoreTiersLabel",
          label: xm(`${Fc}coreTiersLabel`),
          tiers: Om,
          from: 1
        }), nm.length > 0 && (0, vO.jsx)(Vc, {
          ...mm,
          id: "baf2CoreStagesLabel",
          label: xm(`${Fc}coreStagesLabel`),
          tiers: nm,
          from: Qm + 1
        }), Ym.length > 0 && (0, vO.jsx)(Vc, {
          ...mm,
          id: "baf2CoreAtomicLabel",
          label: xm(`${Fc}coreAtomicLabel`),
          tiers: Ym,
          from: am + 1
        })]
      })
    }
    const uc = "buildAFactory2Game:";

    function Pc(mm) {
      let {
        item: xm,
        itemNames: Qm,
        children: am
      } = mm;
      return (0, vO.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, vO.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, vO.jsx)(VX.d, {
            itemName: xm,
            amount: 0
          })
        }), (0, vO.jsx)(DX.b, {
          text: Qm[xm]
        }), am]
      })
    }

    function tc(mm) {
      const xm = new Map;
      for (const {
          block: am
        }
        of mm.newDeposits) {
        var Qm;
        xm.set(am, (null !== (Qm = xm.get(am)) && void 0 !== Qm ? Qm : 0) + 1)
      }
      return [...xm]
    }

    function Jc(mm) {
      let {
        value: xm,
        label: Qm,
        more: am
      } = mm;
      return (0, vO.jsxs)("li", {
        children: [(0, vO.jsx)("strong", {
          children: xm
        }), (0, vO.jsx)("span", {
          children: Qm
        }), am > 0 && (0, vO.jsxs)("em", {
          children: ["+", am]
        })]
      })
    }

    function Ac(mm) {
      let {
        items: xm,
        itemNames: Qm
      } = mm;
      const {
        t: Xm
      } = (0, FX.A)(), [Om, nm] = (0, am.useState)(null), gm = null !== Om && xm.includes(Om) ? Om : null;
      return (0, vO.jsxs)("div", {
        className: "Baf2CoreRecipes",
        children: [(0, vO.jsx)("div", {
          className: "Baf2CoreGainLabel",
          children: Xm(`${uc}coreRewardUnlocks`)
        }), (0, vO.jsx)("ul", {
          children: xm.map((mm => (0, vO.jsx)("li", {
            children: (0, vO.jsx)("button", {
              type: "button",
              className: cX()("Baf2PanelIcon", {
                Picked: mm === gm
              }),
              title: (0, MX.g)(Xm, mm),
              "aria-label": (0, MX.g)(Xm, mm),
              "aria-pressed": mm === gm,
              onClick: () => {
                nm(mm === gm ? null : mm)
              },
              children: (0, vO.jsx)(VX.d, {
                itemName: mm,
                amount: 0
              })
            })
          }, mm)))
        }), (0, vO.jsxs)("p", {
          className: "Baf2CoreRecipeName",
          children: [null !== gm && (0, vO.jsxs)(vO.Fragment, {
            children: [(0, vO.jsx)(DX.b, {
              text: Qm[gm]
            }), " \xb7 ", (0, vO.jsx)(DX.b, {
              text: Qm[Tm(gm)]
            })]
          }), null === gm && Xm(`${uc}coreRecipeTap`)]
        })]
      })
    }

    function Zc(mm) {
      var xm, Qm;
      let {
        def: am,
        tier: Xm,
        itemNames: Om
      } = mm;
      const {
        t: nm
      } = (0, FX.A)(), gm = Xm > 1 ? um(Xm - 1) : void 0, Ym = Math.round(2 * am.islandRadius), cm = gm ? Math.round(2 * gm.islandRadius) : Ym, Km = Xm >= 3 ? ya(Xm) : null;
      return (0, vO.jsxs)("div", {
        className: "Baf2CoreGains",
        children: [(0, vO.jsxs)("ul", {
          className: cX()("Baf2CoreStats", {
            Four: null !== Km
          }),
          children: [(0, vO.jsx)(Jc, {
            value: `${Ym}\xd7${Ym}`,
            label: nm(`${uc}coreStatIsland`),
            more: Ym - cm
          }), (0, vO.jsx)(Jc, {
            value: String(am.machineAllowance),
            label: nm(`${uc}coreStatMachines`),
            more: am.machineAllowance - (null !== (xm = null === gm || void 0 === gm ? void 0 : gm.machineAllowance) && void 0 !== xm ? xm : am.machineAllowance)
          }), (0, vO.jsx)(Jc, {
            value: String(am.beltAllowance),
            label: nm(`${uc}coreStatBelts`),
            more: am.beltAllowance - (null !== (Qm = null === gm || void 0 === gm ? void 0 : gm.beltAllowance) && void 0 !== Qm ? Qm : am.beltAllowance)
          }), null !== Km && (0, vO.jsx)(Jc, {
            value: String(Km),
            label: nm(`${uc}coreStatStorage`),
            more: Km - (gm ? ya(Xm - 1) : Km)
          })]
        }), am.reward && (0, vO.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, vO.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: nm(`${uc}coreRewardItem`)
          }), (0, vO.jsx)(Pc, {
            item: am.reward,
            itemNames: Om
          })]
        }), am.newDeposits.length > 0 && (0, vO.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, vO.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: nm(am.newDeposits.length > 1 ? `${uc}coreRewardDeposits` : `${uc}coreRewardDeposit`)
          }), tc(am).map((mm => {
            let [xm, Qm] = mm;
            return (0, vO.jsx)(Pc, {
              item: xm,
              itemNames: Om,
              children: Qm > 1 && ` \xd7${Qm}`
            }, xm)
          }))]
        }), am.unlocks.length > 0 && (0, vO.jsx)(Ac, {
          items: am.unlocks,
          itemNames: Om
        }), (0, vO.jsx)(kc, {
          tier: Xm
        })]
      })
    }

    function kc(mm) {
      let {
        tier: xm
      } = mm;
      const {
        t: Qm
      } = (0, FX.A)(), am = xX[xm];
      if (!am) return null;
      const Xm = mX(xm, 0, 0).barrierMax !== mX(xm - 1, 0, 0).barrierMax;
      return (0, vO.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, vO.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, vO.jsx)(VX.d, {
            itemName: Xm ? qa.Chestplate : ja,
            amount: 0
          })
        }), Qm(`${uc}gearPerkLine`, {
          perk: Qm(`${uc}${am}`)
        })]
      })
    }

    function oc(mm, xm) {
      return null === mm ? xm : mm.value
    }

    function Sc(mm, xm, Qm, am) {
      return null === mm || Qm - mm.atMs >= am ? null : Object.is(mm.value, xm) ? mm.armed ? null : mm : mm.armed ? mm : {
        ...mm,
        armed: !0
      }
    }

    function Tc(mm, xm) {
      const Qm = xm.filter((xm => {
        var Qm;
        return !1 !== (null === (Qm = mm.get(xm)) || void 0 === Qm ? void 0 : Qm.value)
      }));
      for (const [am, Xm] of mm) Xm.value && !xm.includes(am) && Qm.push(am);
      return Qm
    }

    function rc(mm, xm) {
      const [Qm, Xm] = (0, am.useState)((() => new Map)), Om = () => {
        Xm((xm => function(mm, xm, Qm, am) {
          var Xm;
          let Om = null;
          for (const [nm, gm] of mm) {
            const Xm = Sc(gm, xm(nm), Qm, am);
            Xm !== gm && (Om ??= new Map(mm), null === Xm ? Om.delete(nm) : Om.set(nm, Xm))
          }
          return null !== (Xm = Om) && void 0 !== Xm ? Xm : mm
        }(xm, mm, Date.now(), AX.e)))
      };
      (0, am.useEffect)((() => {
        Om()
      }), [xm]), (0, am.useEffect)((() => {
        if (0 === Qm.size) return;
        const mm = Math.min(...[...Qm.values()].map((mm => mm.atMs))),
          xm = setTimeout(Om, Math.max(0, mm + AX.e - Date.now()) + 1);
        return () => {
          clearTimeout(xm)
        }
      }), [Qm, xm]);
      return [Qm, (xm, Qm) => {
        Xm((am => {
          const Xm = new Map(am);
          return Xm.set(xm, function(mm, xm, Qm) {
            return {
              value: mm,
              atMs: Qm,
              armed: !Object.is(mm, xm)
            }
          }(Qm, mm(xm), Date.now())), Xm
        }))
      }]
    }
    const dc = "buildAFactory2Game:";

    function sc(mm) {
      let {
        message: xm,
        itemNames: Qm
      } = mm;
      const Xm = un(),
        {
          t: Om
        } = (0, FX.A)(),
        [nm, gm] = (0, am.useState)(!1),
        [Ym, cm] = function(mm) {
          const [xm, Qm] = rc((xm => mm.includes(xm)), mm);
          return [Tc(xm, mm), Qm]
        }(xm.baf2CoreBankPaused),
        Km = new Set(Ym),
        ym = [...xm.baf2CoreBanked];
      for (const am of Km) ym.some((mm => {
        let [xm] = mm;
        return xm === am
      })) || ym.push([am, 0]);
      return 0 === ym.length ? null : (0, vO.jsxs)("div", {
        className: "Baf2CoreBank",
        children: [(0, vO.jsxs)("button", {
          type: "button",
          className: "Baf2CoreBankSummary",
          "aria-expanded": nm,
          onClick: () => {
            gm(!nm)
          },
          children: [(0, vO.jsx)("span", {
            className: "Baf2CoreBankTitle",
            children: Om(`${dc}coreBankedLater`)
          }), (0, vO.jsx)("span", {
            className: "Baf2CoreBankIcons",
            children: ym.map((mm => {
              let [xm, Qm] = mm;
              const am = Km.has(xm);
              return (0, vO.jsxs)("span", {
                className: cX()({
                  Paused: am
                }),
                title: am ? Om(`${dc}coreBankPausedTag`) : void 0,
                children: [(0, vO.jsx)("span", {
                  className: "Baf2PanelIcon",
                  children: (0, vO.jsx)(VX.d, {
                    itemName: xm,
                    amount: 0
                  })
                }), Qm, am && (0, vO.jsx)(bX.d, {
                  name: "pause"
                })]
              }, xm)
            }))
          }), (0, vO.jsx)(bX.d, {
            name: nm ? "angle-up" : "angle-down"
          })]
        }), nm && (0, vO.jsxs)(vO.Fragment, {
          children: [(0, vO.jsx)("ul", {
            children: ym.map((mm => {
              let [xm, am] = mm;
              const nm = Km.has(xm);
              return (0, vO.jsxs)("li", {
                children: [(0, vO.jsxs)(Pc, {
                  item: xm,
                  itemNames: Qm,
                  children: [(0, vO.jsx)("span", {
                    className: "Baf2CoreBankAmount",
                    children: am
                  }), nm && (0, vO.jsx)("em", {
                    className: "Baf2CoreBankPausedTag",
                    children: Om(`${dc}coreBankPausedTag`)
                  })]
                }), (0, vO.jsxs)("span", {
                  className: "Baf2CoreBankActions",
                  children: [(0, vO.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton",
                    disabled: 0 === am,
                    onClick: () => {
                      Xm.send(tm, {
                        baf2CoreAction: "withdraw",
                        baf2CoreItem: xm,
                        baf2CoreAmount: am
                      })
                    },
                    children: Om(`${dc}coreTake`)
                  }), (0, vO.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton Secondary",
                    onClick: () => {
                      Xm.send(tm, {
                        baf2CoreAction: "bankPause",
                        baf2CoreItem: xm
                      }), cm(xm, !nm)
                    },
                    children: Om(nm ? `${dc}coreBankResume` : `${dc}coreBankStop`)
                  })]
                })]
              }, xm)
            }))
          }), (0, vO.jsx)("p", {
            className: "Baf2CoreHint",
            children: Om(`${dc}coreBankNote`)
          })]
        })]
      })
    }
    const Gc = "buildAFactory2Game:";

    function fc(mm) {
      const xm = Math.max(0, Math.floor(mm));
      return `${Math.floor(xm/60)}:${String(xm%60).padStart(2,"0")}`
    }

    function hc(mm) {
      let {
        item: xm
      } = mm;
      return (0, vO.jsx)("div", {
        className: "Baf2PanelIcon",
        children: (0, vO.jsx)(VX.d, {
          itemName: xm,
          amount: 0
        })
      })
    }

    function Uc() {
      return (0, vO.jsx)("div", {
        className: "Baf2PanelIcon Baf2CoreChargeBolt",
        children: (0, vO.jsx)(bX.d, {
          name: "bolt"
        })
      })
    }

    function Nc(mm) {
      let {
        charge: xm,
        hint: Qm,
        itemNames: am
      } = mm;
      const Xm = un(),
        {
          t: Om
        } = (0, FX.A)(),
        [nm, gm, Ym, cm, Km, ym, em] = xm,
        [Fm, bm] = function(mm) {
          var xm;
          const [Qm, am] = rc((() => mm), mm);
          return [oc(null !== (xm = Qm.get("")) && void 0 !== xm ? xm : null, mm), mm => {
            am("", mm)
          }]
        }(em),
        Vm = Fm === em ? ym : !Fm,
        Dm = cm >= Km,
        um = nm.find((mm => {
          let [, xm, Qm] = mm;
          return Qm < .9 * xm
        }));
      let Pm = `${Gc}coreChargeWaiting`,
        Jm = {};
      return Dm ? Pm = `${Gc}coreChargeDone` : Fm ? Pm = `${Gc}coreChargeStopped` : Vm && Qm ? (Pm = `${Gc}${Qm[0]}`, Jm = {
        item: (0, MX.g)(Om, Qm[1])
      }) : Vm && um ? (Pm = `${Gc}coreChargeShort`, Jm = {
        item: (0, MX.g)(Om, um[0])
      }) : Vm && gm > 0 && !Ym ? Pm = `${Gc}coreChargePower` : Vm && (Pm = `${Gc}coreChargeRunning`), (0, vO.jsxs)("div", {
        className: cX()("Baf2CoreCharge", {
          Waiting: !Vm && !Dm,
          Done: Dm
        }),
        children: [(0, vO.jsxs)("h4", {
          children: [Om(`${Gc}coreChargeTitle`), (0, vO.jsx)("span", {
            children: Om(`${Gc}coreChargeProgress`, {
              done: fc(cm),
              need: fc(Km)
            })
          })]
        }), (0, vO.jsx)("div", {
          className: "Baf2CoreChargeProgress",
          children: (0, vO.jsx)("div", {
            style: {
              width: 100 * Math.min(cm, Km) / Km + "%"
            }
          })
        }), (0, vO.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [nm.map((mm => {
            var xm;
            let [Qm, Xm, nm] = mm;
            const gm = nm >= .9 * Xm;
            return (0, vO.jsxs)("li", {
              className: cX()({
                Done: gm,
                Short: Vm && !gm
              }),
              children: [(0, vO.jsx)(hc, {
                item: Qm
              }), (0, vO.jsxs)("div", {
                className: "Baf2CoreNeedText",
                children: [(0, vO.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, vO.jsx)(DX.b, {
                    text: null !== (xm = am[Qm]) && void 0 !== xm ? xm : Qm
                  }), (0, vO.jsx)("span", {
                    children: Om(`${Gc}coreChargeItem`, {
                      now: String(nm),
                      need: String(Xm)
                    })
                  })]
                }), (0, vO.jsx)("div", {
                  className: "Baf2CoreBar",
                  children: (0, vO.jsx)("div", {
                    style: {
                      width: `${Math.min(100,100*nm/Xm)}%`
                    }
                  })
                })]
              })]
            }, Qm)
          })), gm > 0 && (0, vO.jsxs)("li", {
            className: cX()("Baf2CoreChargePower", {
              Short: Vm && !Ym
            }),
            children: [(0, vO.jsx)(Uc, {}), (0, vO.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, vO.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, vO.jsx)("span", {
                  children: Om(`${Gc}coreChargePowerRow`, {
                    power: Ox(gm)
                  })
                })
              })
            })]
          })]
        }), (0, vO.jsx)("p", {
          className: "Baf2CoreHint",
          children: Om(Pm, Jm)
        }), !Dm && (Vm || Fm) && (0, vO.jsx)("button", {
          type: "button",
          className: cX()("Baf2CoreChargeToggle", {
            Stopped: Fm
          }),
          onClick: () => {
            Xm.send(tm, {
              baf2CoreAction: "chargePause"
            }), bm(!Fm)
          },
          children: Om(Fm ? `${Gc}coreChargeRestart` : `${Gc}coreChargeStop`)
        })]
      })
    }

    function wc(mm) {
      let {
        charge: xm,
        reached: Qm,
        itemNames: am
      } = mm;
      const {
        t: Xm
      } = (0, FX.A)();
      return (0, vO.jsxs)("div", {
        className: cX()("Baf2CoreCharge", {
          Done: Qm
        }),
        children: [(0, vO.jsxs)("h4", {
          children: [Xm(`${Gc}coreChargeTitle`), (0, vO.jsx)("span", {
            children: Xm(`${Gc}coreChargeSpecTime`, {
              time: fc(xm.seconds)
            })
          })]
        }), (0, vO.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [xm.items.map((mm => {
            var xm;
            let {
              item: Om,
              amount: nm
            } = mm;
            return (0, vO.jsxs)("li", {
              className: cX()({
                Done: Qm
              }),
              children: [(0, vO.jsx)(hc, {
                item: Om
              }), (0, vO.jsx)("div", {
                className: "Baf2CoreNeedText",
                children: (0, vO.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, vO.jsx)(DX.b, {
                    text: null !== (xm = am[Om]) && void 0 !== xm ? xm : Om
                  }), (0, vO.jsx)("span", {
                    children: Xm(`${Gc}coreChargeSpecItem`, {
                      need: String(nm)
                    })
                  })]
                })
              })]
            }, Om)
          })), xm.powerPerS > 0 && (0, vO.jsxs)("li", {
            className: "Baf2CoreChargePower",
            children: [(0, vO.jsx)(Uc, {}), (0, vO.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, vO.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, vO.jsx)("span", {
                  children: Xm(`${Gc}coreChargePowerRow`, {
                    power: Ox(xm.powerPerS)
                  })
                })
              })
            })]
          })]
        })]
      })
    }
    const Ic = "buildAFactory2Game:";

    function Ec(mm) {
      let {
        def: xm,
        reached: Qm,
        banked: am,
        itemNames: Xm
      } = mm;
      const {
        t: Om
      } = (0, FX.A)();
      return (0, vO.jsx)("ul", {
        className: "Baf2CoreCost",
        children: xm.cost.map((mm => {
          let {
            item: xm,
            amount: nm
          } = mm;
          const gm = Qm ? 0 : am(xm);
          return (0, vO.jsx)("li", {
            children: (0, vO.jsx)(Pc, {
              item: xm,
              itemNames: Xm,
              children: (0, vO.jsx)("span", {
                className: "Baf2CoreCostAmount",
                children: gm > 0 ? Om(`${Ic}coreBankedFor`, {
                  amount: String(gm),
                  total: String(nm)
                }) : `\xd7${nm}`
              })
            })
          }, xm)
        }))
      })
    }

    function Bc(mm, xm) {
      if (xm >= Km()) return mm(`${Ic}coreMaxTier`);
      const Qm = cm[xm + 1];
      return Qm && !Qm.startsWith("upgradeCore") ? mm(`${Ic}coreGateQuest`, {
        quest: mm(`${Ic}quest_${Qm}`)
      }) : mm(`${Ic}coreGateClosed`)
    }

    function pc() {
      const {
        t: mm
      } = (0, FX.A)(), xm = un(), Qm = (0, am.useRef)(null), Xm = (0, am.useRef)(Date.now());
      return Sv(!0, Qm), (0, vO.jsx)("div", {
        ref: Qm,
        className: "Baf2CoreGrow",
        children: (0, vO.jsx)(nn.l, {
          className: "Baf2CoreGrowButton",
          onClick: () => {
            Date.now() - Xm.current >= 600 && xm.send(tm, {
              baf2CoreAction: "submit"
            })
          },
          children: mm(`${Ic}coreGrow`)
        })
      })
    }

    function lc(mm) {
      let {
        message: xm,
        itemNames: Qm,
        next: am
      } = mm;
      const Xm = un(),
        {
          t: Om
        } = (0, FX.A)(),
        nm = xm.baf2CoreTier,
        gm = xm.baf2CoreReady,
        Ym = xm.baf2CoreNeeds.filter((mm => {
          let [, xm, Qm, am] = mm;
          return am > 0 && xm < Qm
        })),
        cm = xm.baf2CoreNeeds.every((mm => {
          let [, xm, Qm] = mm;
          return xm >= Qm
        })),
        Km = xm.baf2CoreKeep;
      return (0, vO.jsxs)("div", {
        className: "Baf2CoreBody",
        children: [(0, vO.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [gm && (0, vO.jsx)(pc, {}), (0, vO.jsx)("h3", {
            children: Om(`${Ic}coreBring`)
          }), (0, vO.jsx)("ul", {
            className: "Baf2CoreNeeds",
            children: xm.baf2CoreNeeds.map((mm => {
              let [xm, am, nm, gm] = mm;
              return (0, vO.jsxs)("li", {
                className: cX()({
                  Done: am >= nm
                }),
                children: [(0, vO.jsx)("div", {
                  className: "Baf2PanelIcon",
                  children: (0, vO.jsx)(VX.d, {
                    itemName: xm,
                    amount: 0
                  })
                }), (0, vO.jsxs)("div", {
                  className: "Baf2CoreNeedText",
                  children: [(0, vO.jsxs)("div", {
                    className: "Baf2CoreNeedName",
                    children: [(0, vO.jsx)(DX.b, {
                      text: Qm[xm]
                    }), (0, vO.jsxs)("span", {
                      children: [am, "/", nm]
                    })]
                  }), (0, vO.jsxs)("div", {
                    className: "Baf2CoreBar",
                    children: [(0, vO.jsx)("div", {
                      style: {
                        width: 100 * am / nm + "%"
                      }
                    }), gm > 0 && (0, vO.jsx)("div", {
                      className: "Baf2CoreBarHeld",
                      style: {
                        width: 100 * gm / nm + "%"
                      }
                    })]
                  })]
                }), gm > 0 && am < nm && (0, vO.jsx)("button", {
                  type: "button",
                  className: "Baf2CoreDepositButton",
                  onClick: () => {
                    Xm.send(tm, {
                      baf2CoreAction: "deposit",
                      baf2CoreItem: xm
                    })
                  },
                  children: Om(`${Ic}coreDeposit`, {
                    amount: String(gm)
                  })
                })]
              }, xm)
            }))
          }), xm.baf2CoreCharge && (0, vO.jsx)(Nc, {
            charge: xm.baf2CoreCharge,
            hint: xm.baf2CoreChargeHint,
            itemNames: Qm
          }), !gm && Ym.length > 1 && (0, vO.jsx)(nn.l, {
            className: "Baf2CoreHandOver",
            onClick: () => {
              Xm.send(tm, {
                baf2CoreAction: "submit"
              })
            },
            children: Om(`${Ic}coreHandOver`)
          }), !gm && void 0 !== Km && (0, vO.jsx)("p", {
            className: "Baf2CoreHint",
            children: Om(`${Ic}coreKeepRest`, {
              item: (0, MX.g)(Om, Km)
            })
          }), !gm && !cm && 0 === Ym.length && void 0 === Km && (0, vO.jsx)("p", {
            className: "Baf2CoreHint",
            children: Om(`${Ic}coreNothingHeld`)
          }), (0, vO.jsx)(sc, {
            message: xm,
            itemNames: Qm
          })]
        }), (0, vO.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, vO.jsx)("h3", {
            children: Om(`${Ic}coreRewards`)
          }), (0, vO.jsx)(Zc, {
            def: am,
            tier: nm + 1,
            itemNames: Qm
          })]
        })]
      })
    }

    function Mc(mm) {
      let {
        message: xm,
        itemNames: Qm,
        shown: am
      } = mm;
      const {
        t: Xm
      } = (0, FX.A)(), Om = xm.baf2CoreTier, nm = um(am), gm = am <= Om, Ym = new Map(xm.baf2CoreBanked), cm = !Pm(Om, Jm(xm)) && am === Om;
      return (0, vO.jsxs)("div", {
        className: cX()("Baf2CoreBody", {
          Locked: !gm
        }),
        children: [(0, vO.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, vO.jsx)("h3", {
            children: Xm(gm ? `${Ic}coreItTook` : `${Ic}coreItNeeds`)
          }), 0 === nm.cost.length && (0, vO.jsx)("p", {
            className: "Baf2CoreHint",
            children: Xm(`${Ic}coreTierStart`)
          }), nm.cost.length > 0 && (0, vO.jsx)(Ec, {
            def: nm,
            reached: gm,
            banked: mm => {
              var xm;
              return function(mm, xm, Qm, am) {
                let Xm = mm;
                for (let nm = xm + 2; nm <= Qm; nm++) {
                  var Om;
                  const mm = um(nm).cost.find((mm => mm.item === am)),
                    xm = Math.min(Xm, null !== (Om = null === mm || void 0 === mm ? void 0 : mm.amount) && void 0 !== Om ? Om : 0);
                  if (nm === Qm) return xm;
                  Xm -= xm
                }
                return 0
              }(null !== (xm = Ym.get(mm)) && void 0 !== xm ? xm : 0, Om, am, mm)
            },
            itemNames: Qm
          }), nm.charge && (0, vO.jsx)(wc, {
            charge: nm.charge,
            reached: gm,
            itemNames: Qm
          }), cm && (0, vO.jsxs)(vO.Fragment, {
            children: [(0, vO.jsx)("p", {
              className: "Baf2CoreHint",
              children: Bc(Xm, Om)
            }), (0, vO.jsx)(sc, {
              message: xm,
              itemNames: Qm
            })]
          })]
        }), (0, vO.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, vO.jsx)("h3", {
            children: Xm(gm ? `${Ic}coreGave` : `${Ic}coreLockedRewards`)
          }), (0, vO.jsx)(Zc, {
            def: nm,
            tier: am,
            itemNames: Qm
          })]
        })]
      })
    }

    function ic(mm, xm) {
      const {
        key: Qm,
        params: am
      } = Fm(xm - 1, {
        tier: "coreLockedHint",
        stage: "coreLockedStageHint",
        atomic: "coreLockedAtomicHint"
      });
      return mm(`${Ic}${Qm}`, am)
    }
    const Wc = "buildAFactory2Game:",
      jc = {
        coreTierReached: "coreStageReached",
        coreTierNext: "coreStageNext",
        coreTierLocked: "coreStageLocked"
      },
      qc = {
        coreTierReached: "coreAtomicReached",
        coreTierNext: "coreAtomicNext",
        coreTierLocked: "coreAtomicLocked"
      };

    function zc(mm) {
      let {
        view: xm,
        close: Qm,
        askIslands: Xm
      } = mm;
      const {
        t: Om
      } = (0, FX.A)(), [nm, gm] = (0, am.useState)(!1);
      (0, am.useEffect)((() => {
        if (!nm) return;
        const mm = window.setTimeout((() => {
          gm(!1)
        }), AX.e);
        return () => {
          window.clearTimeout(mm)
        }
      }), [nm]);
      const {
        message: Ym,
        itemNames: cm
      } = xm, Km = Ym.baf2CoreTier, ym = um(Km), em = Pm(Km, Jm(Ym)), [Vm, Dm] = Ym.baf2CoreMachines, [tm, Am] = Ym.baf2CoreBelts, Zm = Ym.baf2CoreStorage, km = Ym.baf2CoreReady, [om, Sm] = (0, am.useState)(null), Tm = (null === om || void 0 === om ? void 0 : om.at) === Km && om.ready === km ? om.tier : em ? Km + 1 : Km;
      let rm = "coreTierLocked";
      Tm <= Km ? rm = "coreTierReached" : Tm === Km + 1 && (rm = "coreTierNext");
      const dm = Om(`${Wc}${um(Tm).nameKey}`),
        sm = Tm === Km + 1 ? em : null,
        Gm = Fm(Tm, {
          tier: rm,
          stage: jc[rm],
          atomic: qc[rm]
        }),
        fm = Om(`${Wc}${Gm.key}`, {
          ...Gm.params,
          name: dm
        }),
        hm = Fm(Km, bm),
        Um = Om(`${Wc}${hm.key}`, {
          ...hm.params,
          name: Om(`${Wc}${ym.nameKey}`)
        });
      return (0, vO.jsx)(On.e, {
        close: Qm,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2CoreOverlay",
        children: (0, vO.jsxs)("section", {
          className: "Baf2Panel Baf2CorePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2CoreTitle",
          children: [(0, vO.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, vO.jsxs)("div", {
              children: [(0, vO.jsx)("h2", {
                id: "baf2CoreTitle",
                children: Om(`${Wc}coreTitle`)
              }), void 0 !== Ym.baf2CoreIslandName && (0, vO.jsx)("p", {
                className: "Baf2CoreIsland",
                children: Ym.baf2CoreIslandName
              }), (0, vO.jsxs)("p", {
                className: "Baf2CoreStatus",
                children: [(0, vO.jsx)("span", {
                  children: Um
                }), (0, vO.jsx)("span", {
                  className: cX()({
                    Full: Vm >= Dm
                  }),
                  children: Om(`${Wc}coreMachineCount`, {
                    amount: String(Vm),
                    total: String(Dm)
                  })
                }), (0, vO.jsx)("span", {
                  className: cX()({
                    Full: tm >= Am
                  }),
                  children: Om(`${Wc}coreBeltCount`, {
                    amount: String(tm),
                    total: String(Am)
                  })
                }), void 0 !== Zm && (0, vO.jsx)("span", {
                  className: cX()({
                    Full: Zm[0] >= Zm[1]
                  }),
                  children: Om(`${Wc}coreStorageCount`, {
                    amount: String(Zm[0]),
                    total: String(Zm[1])
                  })
                })]
              })]
            }), (0, vO.jsxs)("div", {
              className: "Baf2CoreHeaderActions",
              children: [Ym.baf2CoreIslands && (0, vO.jsx)(nn.f, {
                className: "Baf2CoreIslandsButton",
                disabled: nm,
                onClick: () => {
                  gm(!0), Xm()
                },
                children: Om(`${Wc}islandsOpenButton`)
              }), (0, vO.jsx)(nn.h, {
                onClick: Qm
              })]
            })]
          }), (0, vO.jsx)(Dc, {
            tier: Km,
            shown: Tm,
            wF: mm => {
              Sm({
                tier: mm,
                at: Km,
                ready: km
              })
            }
          }), (0, vO.jsxs)("p", {
            className: "Baf2CoreLadderCaption",
            children: [fm, Tm > Km + 1 && (0, vO.jsx)("span", {
              className: "Baf2CoreLockedHint",
              children: ic(Om, Tm)
            })]
          }), 6 === Tm && Tm > Km && (0, vO.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: Om(`${Wc}coreStagesNote`)
          }), 11 === Tm && Tm > Km && (0, vO.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: Om(`${Wc}coreAtomicNote`)
          }), sm && (0, vO.jsx)(lc, {
            message: Ym,
            itemNames: cm,
            next: sm
          }), !sm && (0, vO.jsx)(Mc, {
            message: Ym,
            itemNames: cm,
            shown: Tm
          })]
        })
      })
    }
    const Lc = {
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
    const Cc = [{
      item: "Machine Parts",
      nameKey: "item:machineParts",
      useKey: "buildAFactory2Game:dropSalvageParts"
    }, {
      item: qX,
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

    function Rc(mm) {
      return mm.baf2DropCometOreOnly ? "dropCometOre" : mm.baf2DropCometIsotope ? "seed" === mm.baf2DropCometIsotope ? "dropCometIsotopeSeed" : "dropCometIsotope" : "dropCometDistance"
    }

    function Hc(mm) {
      let {
        message: xm,
        quests: Qm,
        close: Xm,
        leave: Om
      } = mm;
      const nm = un(),
        {
          t: gm
        } = (0, FX.A)(),
        Ym = (0, Nv.h)(ZX, Qm.get()),
        cm = function(mm) {
          var xm;
          if (!sm(mm.tutorial)) return null;
          const Qm = mm.rows.find((mm => mm.current)),
            am = Qm ? Lc[Qm.key] : void 0;
          return null !== (xm = null !== am && void 0 !== am ? am : mm.side ? Lc[mm.side.row.key] : void 0) && void 0 !== xm ? xm : null
        }(Ym),
        Km = null === Ym.tier || CX(Ym.tier),
        ym = Km ? Cc : Cc.filter((mm => {
          let {
            item: xm
          } = mm;
          return xm !== qX
        })),
        [em, Fm] = (0, am.useState)(null),
        bm = null !== em && void 0 !== em ? em : !xm.baf2DropFoundSalvage && Km,
        Vm = xm.baf2DropRuinDistance,
        Dm = xm.baf2DropComet,
        um = xm.baf2DropOldWorks,
        Pm = xm.baf2DropGrove,
        tm = function(mm) {
          return 2 + Number(void 0 !== mm.baf2DropComet) + Number(!!mm.baf2DropOwedComet || void 0 !== mm.baf2DropOwedWaitMinutes) + Number(void 0 !== mm.baf2DropDigDistance) + Number(void 0 !== mm.baf2DropOldWorks) + Number(void 0 !== mm.baf2DropGrove)
        }(xm),
        Jm = mm => {
          nm.send("baf2Drop", {
            baf2DropTo: mm
          }), Om()
        };
      let Am = gm("buildAFactory2Game:dropRuinNone");
      if (null !== Vm) {
        let mm = xm.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
        xm.baf2DropRuinOldWorks && (mm = "dropRuinOldWorks");
        const Qm = void 0 === xm.baf2DropRuinCluster ? gm("buildAFactory2Game:dropRuinOpen") : gm("buildAFactory2Game:dropRuinCluster", {
          count: String(xm.baf2DropRuinCluster)
        });
        Am = `${gm(`buildAFactory2Game:${mm}`,{distance:String(Vm)})} ${Qm}`
      }
      let Zm = gm("buildAFactory2Game:dropBelowDescription");
      void 0 !== xm.baf2DropBelowLook && (Zm = gm("buildAFactory2Game:dropBelowLook", {
        look: gm(xm.baf2DropBelowLook)
      }));
      const km = "buildAFactory2Game:wildsRegion_survivorGrove" === xm.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
        om = gO(gm, 60 * function(mm) {
          const [xm, Qm] = (0, am.useState)((() => Date.now())), [Xm, Om] = (0, am.useState)(xm);
          return (0, am.useEffect)((() => {
            const mm = Date.now();
            Qm(mm), Om(mm)
          }), [mm]), (0, am.useEffect)((() => {
            const mm = window.setInterval((() => {
              Om(Date.now())
            }), 1e4);
            return () => {
              window.clearInterval(mm)
            }
          }), []), Math.max(1, mm.baf2DropRenewMinutes - Math.floor((Xm - xm) / 6e4))
        }(xm)),
        Sm = function(mm, xm, Qm) {
          return "ruin" === mm && !Qm || "owed" === mm && !xm.baf2DropOwedComet ? null : mm
        }(cm, xm, null !== Vm),
        Tm = function(mm) {
          for (var xm = arguments.length, Qm = new Array(xm > 1 ? xm - 1 : 0), am = 1; am < xm; am++) Qm[am - 1] = arguments[am];
          return cX()("Baf2DropTile", ...Qm, {
            Wanted: Sm === mm
          })
        };
      return (0, vO.jsx)(On.e, {
        close: Xm,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, vO.jsxs)("section", {
          className: cX()("Baf2Panel Baf2DropMap", {
            Many: tm >= 5
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2DropMapTitle",
          children: [(0, vO.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, vO.jsxs)("div", {
              children: [(0, vO.jsx)("h2", {
                id: "baf2DropMapTitle",
                children: gm("buildAFactory2Game:dropMapTitle")
              }), (0, vO.jsx)("p", {
                children: gm("buildAFactory2Game:dropMapSubtitle")
              })]
            }), (0, vO.jsx)(nn.h, {
              onClick: Xm
            })]
          }), (0, vO.jsxs)("div", {
            className: "Baf2DropTiles",
            children: [void 0 !== Dm && (0, vO.jsxs)(nn.G, {
              className: Tm("comet", "Baf2DropComet"),
              onClick: () => {
                Jm("comet")
              },
              children: [(0, vO.jsx)("strong", {
                children: gm("buildAFactory2Game:dropComet")
              }), (0, vO.jsx)("span", {
                children: gm(`buildAFactory2Game:${Rc(xm)}`, {
                  distance: String(Dm)
                })
              })]
            }), xm.baf2DropOwedComet && (0, vO.jsxs)(nn.G, {
              className: Tm("owed", "Baf2DropComet"),
              onClick: () => {
                Jm("owed")
              },
              children: [(0, vO.jsx)("strong", {
                children: gm("buildAFactory2Game:dropOwedComet")
              }), (0, vO.jsx)("span", {
                children: xm.baf2DropOwedIsotope ? gm("buildAFactory2Game:dropOwedIsotopeDescription") : gm("buildAFactory2Game:dropOwedCometDescription")
              })]
            }), void 0 !== xm.baf2DropOwedWaitMinutes && (0, vO.jsxs)(nn.G, {
              className: Tm("owed", "Baf2DropComet"),
              disabled: !0,
              onClick: () => {},
              children: [(0, vO.jsx)("strong", {
                children: gm("buildAFactory2Game:dropOwedComet")
              }), (0, vO.jsx)("span", {
                children: gm("buildAFactory2Game:dropOwedCometWait", {
                  minutes: String(xm.baf2DropOwedWaitMinutes)
                })
              })]
            }), (0, vO.jsxs)(nn.f, {
              className: Tm("below"),
              onClick: () => {
                Jm("below")
              },
              children: [(0, vO.jsx)("strong", {
                children: gm("buildAFactory2Game:dropBelow")
              }), (0, vO.jsx)("span", {
                children: Zm
              })]
            }), void 0 !== xm.baf2DropDigDistance && (0, vO.jsxs)(nn.t, {
              className: Tm("dig"),
              onClick: () => {
                Jm("dig")
              },
              children: [(0, vO.jsx)("strong", {
                children: gm("buildAFactory2Game:dropDig")
              }), (0, vO.jsx)("span", {
                children: gm("buildAFactory2Game:dropDigDescription", {
                  distance: String(xm.baf2DropDigDistance),
                  y: nO(xm.baf2DropDigY)
                })
              })]
            }), void 0 !== Pm && (0, vO.jsxs)(nn.t, {
              className: Tm("grove", "Baf2DropGrove"),
              onClick: () => {
                Jm("grove")
              },
              children: [(0, vO.jsx)("strong", {
                children: gm("buildAFactory2Game:dropGrove")
              }), (0, vO.jsx)("span", {
                children: gm(`buildAFactory2Game:${km}`, {
                  distance: String(Pm)
                })
              })]
            }), (0, vO.jsxs)(nn.l, {
              className: Tm("ruin"),
              disabled: null === Vm,
              onClick: () => {
                Jm("ruin")
              },
              children: [(0, vO.jsx)("strong", {
                children: gm("buildAFactory2Game:dropRuin")
              }), (0, vO.jsx)("span", {
                children: Am
              })]
            }), void 0 !== um && (0, vO.jsxs)(nn.T, {
              className: Tm("works"),
              onClick: () => {
                Jm("works")
              },
              children: [(0, vO.jsx)("strong", {
                children: gm("buildAFactory2Game:dropOldWorks")
              }), (0, vO.jsx)("span", {
                children: gm("buildAFactory2Game:dropOldWorksDescription", {
                  distance: String(um)
                })
              })]
            })]
          }), (0, vO.jsx)("p", {
            className: "Baf2DropRenew",
            children: gm("buildAFactory2Game:dropRenew", {
              time: om
            })
          }), (0, vO.jsxs)("details", {
            className: "Baf2DropSalvage",
            open: bm,
            onToggle: mm => {
              mm.currentTarget.open !== bm && Fm(mm.currentTarget.open)
            },
            children: [(0, vO.jsx)("summary", {
              children: gm("buildAFactory2Game:dropSalvageWhat")
            }), (0, vO.jsx)("p", {
              children: gm("buildAFactory2Game:dropSalvageIntro")
            }), (0, vO.jsx)("ul", {
              children: ym.map((mm => {
                let {
                  item: xm,
                  nameKey: Qm,
                  useKey: am,
                  params: Xm
                } = mm;
                return (0, vO.jsxs)("li", {
                  children: [(0, vO.jsx)("span", {
                    className: "Baf2PanelIcon",
                    children: (0, vO.jsx)(VX.d, {
                      itemName: xm,
                      amount: 0
                    })
                  }), (0, vO.jsxs)("span", {
                    children: [(0, vO.jsx)("strong", {
                      children: gm(Qm)
                    }), ": ", gm(am, Xm)]
                  })]
                }, xm)
              }))
            })]
          })]
        })
      })
    }
    const mK = "buildAFactory2Game:";

    function xK(mm, xm) {
      return mm.sendIslandEdit(ax, {
        baf2CoopAction: "leave",
        baf2IslandId: xm.baf2IslandId
      })
    }

    function QK(mm) {
      let {
        card: xm,
        canRename: Qm,
        done: Xm,
        t: Om
      } = mm;
      const nm = un(),
        [gm, Ym] = (0, am.useState)(xm.baf2IslandName),
        cm = xv(gm),
        Km = "" === cm || Qv(cm),
        ym = () => {
          !Km && Qm && (cm !== xm.baf2IslandName ? Xm(nm.sendIslandEdit(Qx, {
            baf2IslandsAction: "rename",
            baf2IslandId: xm.baf2IslandId,
            baf2IslandName: cm
          })) : Xm(null))
        },
        em = () => {
          Xm(null)
        };
      return (0, vO.jsxs)("div", {
        className: "Baf2IslandForm",
        ...kv(em),
        children: [(0, vO.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [Om(`${mK}islandsRenameLabel`), (0, vO.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: gm,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: ov,
            onChange: mm => {
              Ym(mm.target.value)
            },
            ...Zv(ym, em)
          })]
        }), "" === cm && (0, vO.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: Om(`${mK}islandsRenameEmpty`)
        }), Qv(cm) && (0, vO.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: Om(`${mK}islandsNameReserved`)
        }), (0, vO.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, vO.jsx)(nn.t, {
            disabled: Km || !Qm,
            onClick: ym,
            children: Om(`${mK}islandsRenameSave`)
          }), (0, vO.jsx)(nn.f, {
            onClick: em,
            children: Om(`${mK}islandsCancel`)
          })]
        })]
      })
    }

    function aK(mm) {
      let {
        card: xm,
        canDelete: Qm,
        done: Xm,
        t: Om
      } = mm;
      const nm = un(),
        [gm, Ym] = (0, am.useState)(""),
        cm = function(mm, xm) {
          return xv(mm).toLowerCase() === xv(xm).toLowerCase()
        }(gm, xm.baf2IslandName),
        Km = () => {
          cm && Qm && Xm(nm.sendIslandEdit(Qx, {
            baf2IslandsAction: "deleteIsland",
            baf2IslandId: xm.baf2IslandId
          }))
        },
        ym = () => {
          Xm(null)
        },
        em = yv("name"),
        [Fm, bm = ""] = Om(`${mK}islandsDeleteConfirm`, {
          name: em
        }).split(em);
      return (0, vO.jsxs)("div", {
        className: "Baf2IslandForm Delete",
        ...kv(ym),
        children: [(0, vO.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [(0, vO.jsxs)("span", {
            children: [Fm, (0, vO.jsx)("strong", {
              children: xm.baf2IslandName
            }), bm]
          }), (0, vO.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: gm,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: ov,
            onChange: mm => {
              Ym(mm.target.value)
            },
            ...Zv(Km, ym)
          })]
        }), uv(xm) && (0, vO.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Om(`${mK}islandsDeleteLeftBack`)
        }), (0, vO.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, vO.jsx)(nn.T, {
            disabled: !cm || !Qm,
            onClick: Km,
            children: Om(`${mK}islandsDeleteForGood`)
          }), (0, vO.jsx)(nn.f, {
            onClick: ym,
            children: Om(`${mK}islandsCancel`)
          })]
        })]
      })
    }

    function XK(mm) {
      let {
        members: xm,
        t: Qm
      } = mm;
      const am = xm.length;
      return (0, vO.jsxs)("p", {
        className: "Baf2IslandMembers",
        children: [(0, vO.jsxs)("span", {
          children: [1 === am ? Qm(`${mK}islandsPlayersOne`) : Qm(`${mK}islandsPlayers`, {
            count: String(am)
          }), " "]
        }), xm.map(((mm, xm) => (0, vO.jsxs)("span", {
          className: cX()("Baf2IslandMember", {
            Here: mm.baf2MemberHere
          }),
          title: mm.baf2MemberHere ? Qm(`${mK}islandsPlayerHere`) : void 0,
          children: [mm.baf2MemberName, xm < am - 1 ? ", " : ""]
        }, mm.baf2MemberKey)))]
      })
    }

    function OK(mm) {
      let {
        card: xm,
        answered: Qm,
        nowMs: Xm,
        t: Om
      } = mm;
      const nm = un(),
        [gm, Ym] = (0, am.useState)(new Map),
        cm = uv(xm);
      if (!cm) return null;
      return (0, vO.jsxs)("div", {
        className: "Baf2IslandLeft",
        children: [(0, vO.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: Om(`${mK}islandsLeftTitle`)
        }), (0, vO.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: cm.left.map((mm => {
            const am = mm.baf2LeftKey,
              Km = tv(gm.get(am), Qm, Xm),
              ym = function(mm) {
                return 1 === mm ? [`${CY}islandsLeftItemsOne`] : [`${CY}islandsLeftItems`, {
                  count: String(mm)
                }]
              }(mm.baf2LeftItems);
            return (0, vO.jsx)("li", {
              className: cX()("Baf2IslandPerson", {
                Pending: Km
              }),
              children: (0, vO.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, vO.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: mm.baf2LeftName
                }), (0, vO.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: Om(ym[0], ym[1])
                }), cm.claim && (0, vO.jsx)(nn.t, {
                  className: "Baf2IslandPersonButton",
                  disabled: Km,
                  onClick: () => {
                    (mm => {
                      const Qm = nm.sendIslandEdit(ax, {
                        baf2CoopAction: "claim",
                        baf2IslandId: xm.baf2IslandId,
                        baf2LeftKey: mm
                      });
                      Ym((xm => new Map(xm).set(mm, {
                        atMs: Date.now(),
                        answer: Qm
                      })))
                    })(am)
                  },
                  children: Om(`${mK}islandsClaim`)
                })]
              })
            }, am)
          }))
        }), cm.goThere && (0, vO.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Om(`${mK}islandsClaimGoThere`)
        })]
      })
    }

    function nK(mm) {
      let {
        card: xm,
        view: Qm,
        blocked: Xm,
        maxIslands: Om,
        answered: nm,
        nowMs: gm,
        done: Ym,
        openSocial: cm,
        t: Km
      } = mm;
      const ym = un(),
        [em, Fm] = (0, am.useState)(new Map),
        [bm, Vm] = (0, am.useState)(new Map),
        [Dm, um] = (0, am.useState)(null),
        Pm = (0, am.useRef)(null);
      dv(Pm);
      const tm = xm.baf2IslandId,
        Jm = xm.baf2IslandCoop,
        Am = null !== Jm && void 0 !== Jm && Jm.baf2CoopMembers.some((mm => mm.baf2MemberKey === Dm)) ? Dm : null,
        Zm = function(mm, xm) {
          const Qm = mm.baf2IslandCoop;
          return Qm && Pv(Qm) || null !== xm ? void 0 : mm.baf2IslandInvitable
        }(xm, Xm),
        km = function(mm, xm) {
          const Qm = mm.baf2IslandCoop;
          return Qm && Pv(Qm) ? {
            key: `${CY}islandsCoopFull`,
            params: {
              max: String(Qm.baf2CoopMax)
            }
          } : void 0 !== mm.baf2IslandInvitable && null === xm || Qm && !Qm.baf2CoopManageHere ? null : "degraded" === xm || "stuck" === xm ? {
            key: `${CY}islandsInviteNotLoaded`
          } : null === xm || function(mm) {
            return "notHome" === mm || "wilds" === mm || "visiting" === mm
          }(xm) || nv(xm) ? {
            key: `${CY}islandsInviteGoThere`
          } : {
            key: `${CY}islandsInviteBusy`
          }
        }(xm, Xm),
        om = () => {
          var mm;
          um(null), null === (mm = Pm.current) || void 0 === mm || mm.focus()
        };
      return (0, vO.jsxs)("div", {
        ref: Pm,
        tabIndex: -1,
        className: "Baf2IslandForm Baf2IslandPeople",
        ...kv(null === Am ? Ym : om),
        children: [Jm && (0, vO.jsxs)(vO.Fragment, {
          children: [(0, vO.jsx)("p", {
            className: "Baf2IslandFormTitle",
            children: Km(`${mK}islandsPlayersTitle`, {
              count: String(Jm.baf2CoopMembers.length),
              max: String(Jm.baf2CoopMax)
            })
          }), (0, vO.jsx)("ul", {
            className: "Baf2IslandPeopleList",
            children: Jm.baf2CoopMembers.map(((mm, xm) => {
              const am = mm.baf2MemberKey,
                Xm = tv(em.get(am), nm, gm);
              return (0, vO.jsxs)("li", {
                className: cX()("Baf2IslandPerson", {
                  Pending: Xm
                }),
                children: [(0, vO.jsxs)("div", {
                  className: "Baf2IslandPersonRow",
                  children: [(0, vO.jsx)("span", {
                    className: cX()("Baf2IslandPersonName", {
                      Here: mm.baf2MemberHere
                    }),
                    children: mm.baf2MemberName
                  }), mm.baf2MemberHere && (0, vO.jsx)("span", {
                    className: "Baf2IslandPersonTag",
                    children: Km(`${mK}islandsPlayerHere`)
                  }), 0 === xm && (0, vO.jsx)("span", {
                    className: "Baf2IslandPersonTag Owner",
                    children: Km(`${mK}islandsPlayerOwner`)
                  }), Qm.remove && xm > 0 && !Xm && Am !== am && (0, vO.jsx)(nn.V, {
                    className: "Baf2IslandPersonButton",
                    onClick: () => {
                      var mm;
                      um(am), null === (mm = Pm.current) || void 0 === mm || mm.focus()
                    },
                    children: Km(`${mK}islandsRemove`)
                  })]
                }), Am === am && (0, vO.jsxs)("div", {
                  className: "Baf2IslandConfirm",
                  children: [(0, vO.jsx)("p", {
                    children: ev(Km, `${mK}islandsRemoveConfirm`, {
                      player: mm.baf2MemberName
                    })
                  }), (0, vO.jsxs)("div", {
                    className: "Baf2IslandButtons",
                    children: [(0, vO.jsx)(nn.T, {
                      onClick: () => {
                        (mm => {
                          const xm = ym.sendIslandEdit(ax, {
                            baf2CoopAction: "removeMember",
                            baf2IslandId: tm,
                            baf2MemberKey: mm.baf2MemberKey
                          });
                          Fm((Qm => new Map(Qm).set(mm.baf2MemberKey, {
                            atMs: Date.now(),
                            answer: xm
                          }))), om()
                        })(mm)
                      },
                      children: Km(`${mK}islandsRemoveYes`)
                    }), (0, vO.jsx)(nn.f, {
                      onClick: om,
                      children: Km(`${mK}islandsCancel`)
                    })]
                  })]
                })]
              }, am)
            }))
          })]
        }), (void 0 !== Zm || null !== km) && (0, vO.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: Km(`${mK}islandsInviteTitle`)
        }), !Jm && (void 0 !== Zm || null !== km) && (0, vO.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Km(`${mK}islandsInviteShareNote`)
        }), 0 === (null === Zm || void 0 === Zm ? void 0 : Zm.length) && (0, vO.jsx)(gK, {
          openSocial: cm,
          t: Km
        }), void 0 !== Zm && Zm.length > 0 && (0, vO.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: Zm.map((mm => {
            const xm = !0 === mm.baf2InvitableSent || tv(bm.get(mm.baf2InvitableId), nm, gm);
            return (0, vO.jsx)("li", {
              className: "Baf2IslandPerson",
              children: (0, vO.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, vO.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: mm.baf2InvitableName
                }), mm.baf2InvitableFull && !xm && (0, vO.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: Km(`${mK}islandsInviteTheirFull`, {
                    max: String(Om)
                  })
                }), (xm || !mm.baf2InvitableFull) && (0, vO.jsx)(nn.t, {
                  className: "Baf2IslandPersonButton",
                  disabled: xm,
                  onClick: () => {
                    (mm => {
                      const xm = ym.sendIslandEdit(ax, {
                        baf2CoopAction: "invite",
                        baf2IslandId: tm,
                        baf2InvitableId: mm
                      });
                      Vm((Qm => new Map(Qm).set(mm, {
                        atMs: Date.now(),
                        answer: xm
                      })))
                    })(mm.baf2InvitableId)
                  },
                  children: Km(xm ? `${mK}islandsInvited` : `${mK}islandsInvite`)
                })]
              })
            }, mm.baf2InvitableId)
          }))
        }), km && (0, vO.jsx)(fv, {
          note: km,
          t: Km
        }), (0, vO.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, vO.jsx)(nn.f, {
            onClick: Ym,
            children: Km(`${mK}islandsDone`)
          })
        })]
      })
    }

    function gK(mm) {
      let {
        openSocial: xm,
        t: Qm
      } = mm;
      return (0, vO.jsxs)(vO.Fragment, {
        children: [(0, vO.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Qm(xm ? `${mK}islandsInviteNobody` : `${mK}islandsInviteNobodyGuest`)
        }), xm && (0, vO.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, vO.jsx)(nn.f, {
            onClick: xm,
            children: Qm("socialBar:social")
          })
        })]
      })
    }

    function YK(mm) {
      let {
        className: xm,
        text: Qm,
        ConfirmButton: Xm,
        confirmLabel: Om,
        canConfirm: nm,
        send: gm,
        done: Ym,
        t: cm
      } = mm;
      const Km = (0, am.useRef)(null);
      dv(Km);
      const ym = () => {
        Ym(null)
      };
      return (0, vO.jsxs)("div", {
        ref: Km,
        tabIndex: -1,
        className: cX()("Baf2IslandForm", xm),
        ...kv(ym),
        children: [(0, vO.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: Qm
        }), (0, vO.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, vO.jsx)(Xm, {
            disabled: !nm,
            onClick: () => {
              nm && Ym(gm())
            },
            children: Om
          }), (0, vO.jsx)(nn.f, {
            onClick: ym,
            children: cm(`${mK}islandsCancel`)
          })]
        })]
      })
    }

    function vK(mm) {
      return "hidden" !== mm
    }

    function cK(mm) {
      var xm, Qm;
      let {
        card: Xm,
        keepOwn: Om,
        blocked: nm,
        maxIslands: gm,
        serverNowMs: Ym,
        nowMs: cm,
        actions: Km,
        full: ym,
        waits: em,
        answered: Fm,
        mode: bm,
        setMode: Vm,
        pending: Dm,
        onSent: um,
        switchTo: Pm,
        leave: tm,
        coopOn: Jm,
        openSocial: Am,
        t: Zm
      } = mm;
      const km = un(),
        om = Xm.baf2IslandActive,
        Sm = om ? null : function(mm, xm) {
          if (mm <= 0) return null;
          const Qm = xm - mm;
          if (Qm < QO) return [`${CY}islandsPlayedJustNow`];
          if (Qm < RY) return [`${CY}islandsPlayedMinutes`, {
            minutes: String(Math.floor(Qm / QO))
          }];
          if (Qm < HY) return [`${CY}islandsPlayedHours`, {
            hours: String(Math.floor(Qm / RY))
          }];
          const am = Math.floor(Qm / HY);
          return 1 === am ? [`${CY}islandsPlayedDay`] : [`${CY}islandsPlayedDays`, {
            days: String(am)
          }]
        }(Xm.baf2IslandLastPlayedMs, Ym),
        Tm = void 0 === (rm = Xm.baf2IslandItems) ? null : 0 === rm ? [`${CY}islandsItemsNone`] : 1 === rm ? [`${CY}islandsItemsOne`] : [`${CY}islandsItems`, {
          count: String(rm)
        }];
      var rm;
      const dm = function(mm) {
          return mm ? 1 === mm ? [`${CY}islandsWaitingOne`] : [`${CY}islandsWaiting`, {
            count: String(mm)
          }] : null
        }(Xm.baf2IslandWaiting),
        sm = Xm.baf2IslandUnreadable,
        Gm = Xm.baf2IslandCoop,
        fm = Dv(Xm, Km, Om, ym, Jm, nm),
        hm = (0, am.useRef)(null);
      Sv(null !== bm, hm);
      const Um = () => {
          var mm;
          Vm(null), null === (mm = hm.current) || void 0 === mm || mm.focus()
        },
        Nm = (mm, xm) => {
          Um(), null !== mm && um(mm, xm)
        },
        wm = (mm, xm) => Zm(`${mK}${mm}`, {
          time: gO(Zm, xm)
        });
      return (0, vO.jsxs)("li", {
        ref: hm,
        tabIndex: -1,
        className: cX()("Baf2IslandCard", {
          Active: om,
          Pending: Dm,
          Shared: void 0 !== Gm
        }),
        children: [(0, vO.jsxs)("div", {
          className: "Baf2IslandHead",
          children: [(0, vO.jsx)("strong", {
            className: "Baf2IslandName",
            children: Xm.baf2IslandName
          }), om && (0, vO.jsx)("span", {
            className: "Baf2IslandBadge",
            children: Zm(`${mK}islandsOnThis`)
          }), Gm && (0, vO.jsx)("span", {
            className: "Baf2IslandBadge Shared",
            children: Zm(`${mK}islandsShared`)
          })]
        }), "member" === (null === Gm || void 0 === Gm ? void 0 : Gm.baf2CoopRole) && (0, vO.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: ev(Zm, `${mK}islandsSharedBy`, {
            owner: Gm.baf2CoopOwner
          })
        }), void 0 !== sm && (0, vO.jsx)("p", {
          className: "Baf2IslandUnreadable",
          children: Zm("newer" === sm ? `${mK}islandsUnreadable` : `${mK}islandsDamaged`)
        }), "corrupt" === sm && ym && (0, vO.jsx)("p", {
          className: "Baf2IslandStats",
          children: Zm(`${mK}islandsDamagedFull`)
        }), void 0 === sm && (0, vO.jsxs)(vO.Fragment, {
          children: [(0, vO.jsx)(Gv, {
            tier: Xm.baf2IslandTier,
            t: Zm
          }), (0, vO.jsxs)("p", {
            className: "Baf2IslandStats",
            children: [(0, vO.jsx)("span", {
              children: 1 === Xm.baf2IslandQuestsDone ? Zm(`${mK}islandsQuestsDoneOne`) : Zm(`${mK}islandsQuestsDone`, {
                count: String(Xm.baf2IslandQuestsDone)
              })
            }), (0, vO.jsx)("span", {
              children: 1 === Xm.baf2IslandMachines ? Zm(`${mK}islandsMachinesOne`) : Zm(`${mK}islandsMachines`, {
                count: String(Xm.baf2IslandMachines)
              })
            }), Tm && (0, vO.jsx)("span", {
              children: Zm(Tm[0], Tm[1])
            }), dm && (0, vO.jsx)("span", {
              className: "Baf2IslandWaiting",
              children: Zm(dm[0], dm[1])
            }), Sm && (0, vO.jsx)("span", {
              children: Zm(Sm[0], Sm[1])
            })]
          })]
        }), Gm && void 0 === Gm.baf2CoopState && "people" !== bm && (0, vO.jsx)(XK, {
          members: Gm.baf2CoopMembers,
          t: Zm
        }), null === bm && (0, vO.jsx)(OK, {
          card: Xm,
          answered: Fm,
          nowMs: cm,
          t: Zm
        }), fm.note && (0, vO.jsx)(fv, {
          note: fm.note,
          className: cX()({
            Unreachable: void 0 !== (null === Gm || void 0 === Gm ? void 0 : Gm.baf2CoopState)
          }),
          t: Zm
        }), "rename" === bm && (0, vO.jsx)(QK, {
          card: Xm,
          canRename: "enabled" === fm.rename,
          done: Nm,
          t: Zm
        }), "delete" === bm && (0, vO.jsx)(aK, {
          card: Xm,
          canDelete: "enabled" === fm.delete,
          done: mm => {
            Nm(mm, Gm ? "delete" : void 0)
          },
          t: Zm
        }), "people" === bm && (0, vO.jsx)(nK, {
          card: Xm,
          view: fm,
          blocked: nm,
          maxIslands: gm,
          answered: Fm,
          nowMs: cm,
          done: Um,
          openSocial: Am,
          t: Zm
        }), "leave" === bm && (0, vO.jsx)(YK, {
          className: "Leave",
          text: ev(Zm, `${mK}islandsLeaveConfirm`, {
            island: Xm.baf2IslandName,
            owner: null !== (xm = null === (Qm = Xm.baf2IslandCoop) || void 0 === Qm ? void 0 : Qm.baf2CoopOwner) && void 0 !== xm ? xm : ""
          }),
          ConfirmButton: nn.T,
          confirmLabel: Zm(`${mK}islandsLeaveYes`),
          canConfirm: "enabled" === fm.leave,
          send: () => xK(km, Xm),
          done: mm => {
            Nm(mm, "leave"), null !== mm && om && tm()
          },
          t: Zm
        }), "unshare" === bm && (0, vO.jsx)(YK, {
          className: "Unshare",
          text: ev(Zm, `${mK}islandsStopSharingConfirm`, {
            island: Xm.baf2IslandName
          }),
          ConfirmButton: nn.t,
          confirmLabel: Zm(`${mK}islandsStopSharing`),
          canConfirm: "enabled" === fm.unshare,
          send: () => km.sendIslandEdit(ax, {
            baf2CoopAction: "unshare",
            baf2IslandId: Xm.baf2IslandId
          }),
          done: mm => {
            Nm(mm), null !== mm && tm()
          },
          t: Zm
        }), null === bm && !Dm && (0, vO.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": Xm.baf2IslandName,
          children: [vK(fm.switch) && (0, vO.jsx)(nn.t, {
            disabled: "enabled" !== fm.switch,
            onClick: Pm,
            children: "tryAgain" === fm.switchLabel ? Zm(`${mK}islandsTryAgain`) : em.switch > 0 ? wm("islandsSwitchIn", em.switch) : Zm(`${mK}islandsSwitch`)
          }), vK(fm.rename) && (0, vO.jsx)(nn.f, {
            disabled: "enabled" !== fm.rename,
            onClick: () => {
              Vm("rename")
            },
            children: Zm(`${mK}islandsRename`)
          }), vK(fm.people) && (0, vO.jsx)(nn.f, {
            disabled: "enabled" !== fm.people,
            onClick: () => {
              Vm("people")
            },
            children: Zm("players" === fm.peopleLabel ? `${mK}islandsPlayersButton` : `${mK}islandsInviteButton`)
          }), vK(fm.unshare) && (0, vO.jsx)(nn.f, {
            disabled: "enabled" !== fm.unshare,
            onClick: () => {
              Vm("unshare")
            },
            children: Zm(`${mK}islandsStopSharing`)
          }), vK(fm.dismiss) && (0, vO.jsx)(nn.f, {
            disabled: "enabled" !== fm.dismiss,
            onClick: () => {
              um(xK(km, Xm), "dismiss"), om && tm()
            },
            children: Zm(`${mK}islandsDismiss`)
          }), vK(fm.leave) && (0, vO.jsx)(nn.V, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== fm.leave,
            onClick: () => {
              Vm("leave")
            },
            children: om && em.switch > 0 ? wm("islandsLeaveIn", em.switch) : Zm(`${mK}islandsLeave`)
          }), vK(fm.delete) && (0, vO.jsx)(nn.V, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== fm.delete,
            onClick: () => {
              Vm("delete")
            },
            children: em.change > 0 && fm.deleteWaits ? wm("islandsDeleteIn", em.change) : Zm(`${mK}islandsDelete`)
          })]
        })]
      })
    }
    const KK = "buildAFactory2Game:";

    function yK(mm) {
      let {
        invite: xm,
        actions: Qm,
        full: Xm,
        maxIslands: Om,
        waitSeconds: nm,
        focus: gm,
        focused: Ym,
        join: cm,
        decline: Km,
        t: ym
      } = mm;
      const [em, Fm] = (0, am.useState)(!1), bm = (0, am.useRef)(null);
      Sv(em, bm), (0, am.useEffect)((() => {
        var mm;
        gm && (Fm(!0), null === (mm = bm.current) || void 0 === mm || mm.focus(), Ym())
      }), [gm, Ym]);
      const Vm = function(mm, xm, Qm, am, Xm) {
          return Qm ? {
            join: !1,
            note: {
              key: `${CY}islandsJoinTooMany`,
              params: {
                max: String(am)
              }
            }
          } : mm.baf2InvitePlayers >= Xm ? {
            join: !1,
            note: {
              key: `${CY}islandsJoinFull`
            }
          } : {
            join: xm.switch,
            note: null
          }
        }(xm, Qm, Xm, Om, 10),
        Dm = xm.baf2InviteIsland,
        um = xm.baf2InvitePlayers,
        Pm = () => {
          var mm;
          Fm(!1), null === (mm = bm.current) || void 0 === mm || mm.focus()
        },
        tm = nm > 0 && null === Vm.note ? ym(`${KK}islandsJoinIn`, {
          time: gO(ym, nm)
        }) : ym(`${KK}islandsJoin`);
      return (0, vO.jsxs)("li", {
        ref: bm,
        tabIndex: -1,
        className: "Baf2IslandCard Invite",
        ...em ? kv(Pm) : {},
        children: [(0, vO.jsx)("div", {
          className: "Baf2IslandHead",
          children: (0, vO.jsx)("strong", {
            className: "Baf2IslandName",
            children: Dm
          })
        }), (0, vO.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: ev(ym, `${KK}islandsInvitedBy`, {
            owner: xm.baf2InviteOwner
          })
        }), (0, vO.jsx)(Gv, {
          tier: xm.baf2InviteTier,
          t: ym
        }), (0, vO.jsx)("p", {
          className: "Baf2IslandStats",
          children: (0, vO.jsx)("span", {
            children: 1 === um ? ym(`${KK}islandsPlayersCountOne`) : ym(`${KK}islandsPlayersCount`, {
              count: String(um)
            })
          })
        }), Vm.note && (0, vO.jsx)(fv, {
          note: Vm.note,
          t: ym
        }), em && (0, vO.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: ev(ym, `${KK}islandsJoinConfirm`, {
            island: Dm
          })
        }), !em && (0, vO.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": Dm,
          children: [(0, vO.jsx)(nn.t, {
            disabled: !Vm.join,
            onClick: () => {
              var mm;
              Fm(!0), null === (mm = bm.current) || void 0 === mm || mm.focus()
            },
            children: tm
          }), (0, vO.jsx)(nn.f, {
            onClick: Km,
            children: ym(`${KK}islandsDecline`)
          })]
        }), em && (0, vO.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, vO.jsx)(nn.t, {
            disabled: !Vm.join,
            onClick: cm,
            children: ym(`${KK}islandsJoinYes`)
          }), (0, vO.jsx)(nn.f, {
            onClick: Pm,
            children: ym(`${KK}islandsCancel`)
          })]
        })]
      })
    }

    function eK(mm) {
      let {
        invites: xm,
        actions: Qm,
        full: am,
        maxIslands: Xm,
        waitSeconds: Om,
        focus: nm,
        focused: gm,
        leave: Ym,
        declined: cm,
        t: Km
      } = mm;
      const ym = un();
      return (0, vO.jsxs)("section", {
        className: "Baf2IslandInvites",
        "aria-labelledby": "baf2IslandInvitesTitle",
        children: [(0, vO.jsx)("h3", {
          id: "baf2IslandInvitesTitle",
          children: Km(`${KK}islandsInvitesTitle`)
        }), (0, vO.jsx)("ul", {
          className: "Baf2IslandCards",
          children: xm.map((mm => {
            const xm = mm.baf2InviteId;
            return (0, vO.jsx)(yK, {
              invite: mm,
              actions: Qm,
              full: am,
              maxIslands: Xm,
              waitSeconds: Om,
              focus: nm === xm,
              focused: gm,
              join: () => {
                ym.send(ax, {
                  baf2CoopAction: "accept",
                  baf2InviteId: xm
                }), Ym()
              },
              decline: () => {
                ym.send(ax, {
                  baf2CoopAction: "decline",
                  baf2InviteId: xm
                }), cm(xm)
              },
              t: Km
            }, xm)
          }))
        })]
      })
    }
    const FK = "buildAFactory2Game:";

    function bK(mm) {
      let {
        cards: xm,
        activeName: Qm,
        canStart: Xm,
        waitSeconds: Om,
        leave: nm,
        t: gm
      } = mm;
      const Ym = un(),
        [cm, Km] = (0, am.useState)(!1),
        [ym, em] = (0, am.useState)(""),
        Fm = (0, am.useRef)(null);
      Sv(cm, Fm), (0, am.useEffect)((() => {
        var mm;
        cm && (null === (mm = Fm.current) || void 0 === mm || mm.focus())
      }), [cm]);
      const bm = av(xm),
        Vm = xv(ym),
        Dm = Qv(Vm),
        um = () => {
          Xm && !Dm && (Ym.send(Qx, {
            baf2IslandsAction: "new",
            baf2IslandName: Vm === bm ? "" : Vm
          }), nm())
        },
        Pm = () => {
          var mm;
          Km(!1), null === (mm = Fm.current) || void 0 === mm || mm.focus()
        };
      return (0, vO.jsxs)("li", {
        ref: Fm,
        tabIndex: -1,
        className: "Baf2IslandCard New",
        ...cm ? kv(Pm) : {},
        children: [(0, vO.jsx)("strong", {
          className: "Baf2IslandName",
          children: gm(`${FK}islandsNewTitle`)
        }), !cm && (0, vO.jsx)("p", {
          className: "Baf2IslandStats",
          children: gm(`${FK}islandsNewNote`)
        }), cm && (0, vO.jsxs)(vO.Fragment, {
          children: [(0, vO.jsx)("p", {
            className: "Baf2IslandNewConfirm",
            children: ev(gm, `${FK}islandsNewConfirm`, {
              name: Qm
            })
          }), (0, vO.jsxs)("label", {
            className: "Baf2IslandFormLabel",
            children: [gm(`${FK}islandsNewNameLabel`), (0, vO.jsx)("input", {
              type: "text",
              className: "Baf2IslandInput",
              value: ym,
              placeholder: bm,
              maxLength: 24,
              autoComplete: "off",
              spellCheck: !1,
              enterKeyHint: "go",
              onFocus: ov,
              onChange: mm => {
                em(mm.target.value)
              },
              ...Zv(um, Pm)
            })]
          }), Dm && (0, vO.jsx)("p", {
            className: "Baf2IslandFormNote",
            children: gm(`${FK}islandsNameReserved`)
          })]
        }), (0, vO.jsxs)("div", {
          className: cX()("Baf2IslandButtons", {
            Stacked: cm
          }),
          children: [(0, vO.jsx)(nn.t, {
            disabled: !Xm || cm && Dm,
            onClick: () => {
              if (!cm) return em(bm), void Km(!0);
              um()
            },
            children: Om > 0 ? gm(`${FK}islandsNewIn`, {
              time: gO(gm, Om)
            }) : gm(cm ? `${FK}islandsNewConfirmButton` : `${FK}islandsNew`)
          }), cm && (0, vO.jsx)(nn.f, {
            onClick: Pm,
            children: gm(`${FK}islandsCancel`)
          })]
        })]
      })
    }

    function VK(mm) {
      var xm, Qm;
      let {
        message: Xm,
        arrivedAtMs: Om,
        close: nm,
        leave: gm,
        openSocial: Ym
      } = mm;
      const cm = un(),
        {
          t: Km
        } = (0, FX.A)(),
        ym = sv(1e3),
        [em, Fm] = (0, am.useState)(null),
        [bm, Vm] = (0, am.useState)(new Map),
        [Dm, um] = (0, am.useState)(new Set),
        Pm = Xm.baf2IslandCards,
        tm = function(mm, xm, Qm, am) {
          return (null !== mm && void 0 !== mm ? mm : []).filter((mm => xm + mm.baf2InviteLeftMs > Qm && !am.has(mm.baf2InviteId)))
        }(Xm.baf2IslandsInvites, Om, ym, Dm),
        Jm = tm.map((mm => mm.baf2InviteId)).join(" "),
        Am = (0, am.useRef)(null),
        Zm = Tv(Am);
      rv(), (0, am.useEffect)((() => {
        var mm, xm;
        null !== (mm = Am.current) && void 0 !== mm && mm.contains(document.activeElement) || (null === (xm = Am.current) || void 0 === xm || xm.focus())
      }), [Xm, Jm]), (0, am.useEffect)((() => {
        Vm((mm => function(mm, xm, Qm, am) {
          const Xm = new Map;
          for (const Om of xm) {
            const xm = mm.get(Om.baf2IslandId);
            xm && (void 0 !== xm.untilGone || am < xm.answer) && cv(xm, Om, Qm) && Xm.set(Om.baf2IslandId, xm)
          }
          return Xm.size === mm.size ? mm : Xm
        }(mm, Xm.baf2IslandCards, Date.now(), Xm.baf2IslandsAnswered)))
      }), [Xm]);
      const km = mv(Om, Xm.baf2IslandsWaitMs, ym),
        om = Xm.baf2IslandsBlocked,
        Sm = gv(om, km),
        Tm = function(mm, xm) {
          const Qm = gv(mm, 0);
          return {
            switch: Qm.switch ? xm : 0,
            change: Qm.change ? xm : 0
          }
        }(om, km),
        rm = Pm.length >= Xm.baf2IslandsMax,
        dm = Pm.length > 0,
        sm = function(mm, xm, Qm) {
          return mm + Math.max(0, Qm - xm)
        }(Xm.baf2IslandsNowMs, Om, ym),
        Gm = null !== (xm = null === (Qm = Pm.find((mm => mm.baf2IslandActive))) || void 0 === Qm ? void 0 : Qm.baf2IslandName) && void 0 !== xm ? xm : "",
        fm = function(mm) {
          const xm = mm.filter(Vv).length;
          return xm <= 1 && xm < mm.length
        }(Pm),
        hm = !0 === Xm.baf2IslandsCoop,
        Um = function(mm, xm) {
          const Qm = mm.find((mm => mm.baf2IslandActive)),
            am = null === Qm || void 0 === Qm ? void 0 : Qm.baf2IslandCoop;
          return Qm && "member" === (null === am || void 0 === am ? void 0 : am.baf2CoopRole) ? {
            key: `${CY}islandsKeepOwnMember`,
            names: {
              owner: am.baf2CoopOwner,
              island: Qm.baf2IslandName
            }
          } : {
            key: xm ? `${CY}islandsKeepOwn` : `${CY}islandsKeepOwnSolo`
          }
        }(Pm, hm),
        [Nm, wm] = (0, am.useState)(null);
      (0, am.useEffect)((() => {
        void 0 !== Xm.baf2IslandsFocusInvite && wm(Xm.baf2IslandsFocusInvite)
      }), [Xm]);
      const Im = (0, am.useCallback)((() => {
          wm(null)
        }), []),
        Em = em ? Pm.find((mm => mm.baf2IslandId === em.id)) : void 0,
        Bm = em && Em && "hidden" !== Dv(Em, Sm, fm, rm, hm, om)[em.mode] ? em : null;
      return (0, vO.jsx)(On.e, {
        close: nm,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, vO.jsxs)("section", {
          ref: Am,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel",
          style: Zm ? {
            marginTop: `${Zm.marginTop}px`,
            maxHeight: `${Zm.maxHeight}px`
          } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2IslandsTitle",
          children: [(0, vO.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, vO.jsxs)("div", {
              children: [(0, vO.jsx)("h2", {
                id: "baf2IslandsTitle",
                children: Km(`${FK}islandsTitle`)
              }), dm && (0, vO.jsx)("p", {
                children: Km(`${FK}islandsSubtitle`, {
                  count: String(Pm.length),
                  max: String(Xm.baf2IslandsMax)
                })
              })]
            }), (0, vO.jsx)(nn.h, {
              ariaLabel: Km(`${FK}islandsClose`),
              onClick: nm
            })]
          }), (0, vO.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [null !== om && (0, vO.jsx)("p", {
              className: "Baf2IslandsBlocked",
              children: ev(Km, Xv(om, Ov(Pm)), {
                island: Gm
              })
            }), dm && tm.length > 0 && (0, vO.jsx)(eK, {
              invites: tm,
              actions: Sm,
              full: rm,
              maxIslands: Xm.baf2IslandsMax,
              waitSeconds: Tm.switch,
              focus: Nm,
              focused: Im,
              leave: gm,
              declined: mm => {
                um((xm => new Set(xm).add(mm)))
              },
              t: Km
            }), dm && (0, vO.jsxs)(vO.Fragment, {
              children: [rm && (0, vO.jsx)("p", {
                className: "Baf2IslandsNote Full",
                children: Km(`${FK}islandsFull`, {
                  max: String(Xm.baf2IslandsMax)
                })
              }), (0, vO.jsx)("p", {
                className: "Baf2IslandsNote",
                children: ev(Km, Um.key, Um.names)
              }), (0, vO.jsxs)("ul", {
                className: "Baf2IslandCards",
                children: [Pm.map((mm => {
                  const xm = mm.baf2IslandId;
                  return (0, vO.jsx)(cK, {
                    card: mm,
                    keepOwn: fm,
                    coopOn: hm,
                    openSocial: Ym,
                    blocked: om,
                    maxIslands: Xm.baf2IslandsMax,
                    serverNowMs: sm,
                    nowMs: ym,
                    actions: Sm,
                    full: rm,
                    waits: Tm,
                    answered: Xm.baf2IslandsAnswered,
                    mode: (null === Bm || void 0 === Bm ? void 0 : Bm.id) === xm ? Bm.mode : null,
                    setMode: mm => {
                      Fm(null === mm ? null : {
                        id: xm,
                        mode: mm
                      })
                    },
                    pending: cv(bm.get(xm), mm, ym),
                    onSent: (Qm, am) => {
                      Vm((Xm => {
                        const Om = {
                          atMs: Date.now(),
                          from: mm.baf2IslandName,
                          answer: Qm
                        };
                        return new Map(Xm).set(xm, am ? {
                          ...Om,
                          untilGone: am
                        } : Om)
                      }))
                    },
                    leave: gm,
                    switchTo: () => {
                      cm.send(Qx, {
                        baf2IslandsAction: "switch",
                        baf2IslandId: xm
                      }), gm()
                    },
                    t: Km
                  }, xm)
                })), !rm && (0, vO.jsx)(bK, {
                  cards: Pm,
                  activeName: Gm,
                  canStart: Sm.change,
                  waitSeconds: Tm.change,
                  leave: gm,
                  t: Km
                })]
              })]
            })]
          })]
        })
      })
    }
    var DK = Qm(5911);
    const uK = {
        all: "buildAFactory2Game:terminalChip_all",
        recent: "buildAFactory2Game:terminalChip_recent",
        xQ: "buildAFactory2Game:terminalChip_ores",
        bars: "buildAFactory2Game:terminalChip_bars",
        parts: "buildAFactory2Game:terminalChip_parts",
        nuclear: "buildAFactory2Game:terminalChip_nuclear",
        farm: "buildAFactory2Game:terminalChip_farm",
        other: "buildAFactory2Game:terminalChip_other"
      },
      PK = Object.keys(uK),
      tK = new Set([...Object.keys(Ex), ...[...kx.Press.recipes, ...kx["Wire Mill"].recipes].map((mm => mm.output))]),
      JK = /Uranium|Plutonium|Pellet|Glow Dust|Nova|Isotope|Graphite|Coolant|Nuclear/,
      AK = / Ore$|^Raw |^Coal$|Voltite|Diamond|Moonstone|Crystal/,
      ZK = / Bar$|Alloy$/,
      kK = /Porkchop|Beef|Mutton|Venison|Steak/,
      oK = /Wheat|Seed|Biomass|Fertiliser|Log$|Sapling|Planks|Wool|Leather|Bone|Moss|Bush|Melon|Carrot|Potato|Pumpkin|Apple|Flower/;
    const SK = (0, am.memo)((function(mm) {
      let {
        item: xm,
        name: Qm,
        amount: am,
        selected: Xm,
        small: Om,
        onPick: nm
      } = mm;
      return (0, vO.jsxs)("button", {
        type: "button",
        className: cX()("Baf2TermTile", {
          On: Xm,
          Small: Om
        }),
        "aria-label": `${Qm}: ${am}`,
        "aria-pressed": Xm,
        onClick: () => {
          nm(xm)
        },
        children: [(0, vO.jsx)("span", {
          className: "Baf2TermIcon",
          children: (0, vO.jsx)(VX.d, {
            itemName: xm,
            amount: 0
          })
        }), (0, vO.jsx)("span", {
          className: "Baf2TermCount",
          children: OO(am, 1e4)
        }), !Om && (0, vO.jsx)("span", {
          className: "Baf2TermName",
          children: Qm
        })]
      })
    }));

    function TK(mm) {
      let {
        store: xm,
        close: Qm,
        send: Xm
      } = mm;
      const {
        t: Om
      } = (0, FX.A)(), {
        isTouchScreen: nm
      } = (0, OX.s)(["isTouchScreen"]);
      ! function(mm) {
        const [xm, Qm] = (0, am.useState)(mm.version);
        (0, am.useEffect)((() => (Qm(mm.version), mm.subscribe((() => {
          Qm(mm.version)
        })))), [mm])
      }(xm);
      const [gm, Ym] = (0, am.useState)("all"), [cm, Km] = (0, am.useState)(!1), [ym, em] = (0, am.useState)(""), [Fm, bm] = (0, am.useState)(""), [Vm, Dm] = (0, am.useState)(null), [um, Pm] = (0, am.useState)(!1), [tm, Jm, Am] = function() {
        const mm = (0, am.useRef)(null),
          [xm, Qm] = (0, am.useState)(!1),
          Xm = () => {
            const xm = mm.current;
            Qm(null !== xm && xm.scrollLeft + xm.clientWidth < xm.scrollWidth - 1)
          };
        return (0, am.useEffect)(Xm), (0, am.useEffect)((() => {
          const xm = mm.current;
          if (!xm) return;
          const Qm = new ResizeObserver(Xm);
          return Qm.observe(xm), () => {
            Qm.disconnect()
          }
        }), []), [mm, xm, Xm]
      }(), Zm = (0, am.useMemo)((() => new Map), [Om]), km = mm => {
        let xm = Zm.get(mm);
        return void 0 === xm && (xm = function(mm, xm) {
          const Qm = /^(.+) \((.+)\)$/.exec(mm);
          return Qm ? xm(Qm[2], Qm[1]) : mm
        }((0, MX.g)(Om, mm), ((mm, xm) => Om("buildAFactory2Game:terminalTileKind", {
          kind: mm,
          base: xm
        }))), Zm.set(mm, xm)), xm
      }, om = xm.isReadOnly(), Sm = um && !om, Tm = xm.recent(), rm = xm.items(), dm = Fm.trim().toLowerCase(), sm = Sm ? xm.heldItems(Vm) : ("recent" === gm ? Tm : rm).filter((mm => {
        const xm = km(mm);
        return ("all" === gm || "recent" === gm || function(mm) {
          return RX(mm) ? "farm" : JK.test(mm) ? "nuclear" : ZK.test(mm) ? "bars" : kK.test(mm) ? "farm" : AK.test(mm) ? "xQ" : tK.has(mm) ? "parts" : oK.test(mm) ? "farm" : "other"
        }(mm) === gm) && ("" === dm || xm.toLowerCase().includes(dm)) && ("" === ym || xm.toUpperCase().startsWith(ym))
      })), Gm = new Set(rm.map((mm => km(mm).charAt(0).toUpperCase()))), fm = mm => Sm ? xm.heldAmount(mm) : xm.amount(mm), hm = !Sm && "recent" !== gm && Tm.length > 0, Um = function(mm, xm) {
        return null !== mm && xm.includes(mm) ? mm : null
      }(Vm, hm ? [...sm, ...Tm] : sm), Nm = null === Um ? 0 : xm.amount(Um), wm = null === Um ? 0 : fm(Um), Im = (0, am.useCallback)((mm => {
        Dm((xm => xm === mm ? null : mm))
      }), []), Em = mm => wm > 0 || Sm && null === Um && "fill" === mm && sm.length > 0, Bm = Sm ? [
        ["one", Om("buildAFactory2Game:terminalStoreOne")],
        ["stack", Om("buildAFactory2Game:terminalStoreStack", {
          amount: String(99)
        })],
        ["fill", Om(null === Um ? "buildAFactory2Game:terminalStoreEverything" : "buildAFactory2Game:terminalStoreAll")]
      ] : [
        ["one", Om("buildAFactory2Game:terminalTakeOne")],
        ["stack", Om("buildAFactory2Game:terminalTakeStack", {
          amount: String(99)
        })],
        ["fill", Om("buildAFactory2Game:terminalFill")]
      ], pm = Sm ? Om("buildAFactory2Game:terminalStoreEmpty") : "" !== ym ? Om("buildAFactory2Game:terminalEmptyLetter", {
        letter: ym
      }) : "" !== dm ? Om("buildAFactory2Game:terminalEmptySearch", {
        query: Fm
      }) : Om("buildAFactory2Game:terminalEmpty");
      return (0, vO.jsx)(On.e, {
        close: Qm,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2TermOverlay",
        children: (0, vO.jsxs)("section", {
          className: "Baf2Panel Baf2TerminalPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TerminalTitle",
          children: [(0, vO.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, vO.jsxs)("div", {
              children: [(0, vO.jsx)("h2", {
                id: "baf2TerminalTitle",
                children: Om(xm.isPocket() ? "item:pocketTerminal" : "item:wirelessTerminal")
              }), (0, vO.jsxs)("p", {
                className: "Baf2TermSubtitle",
                children: [(0, vO.jsx)("span", {
                  className: cX()({
                    Off: Sm
                  }),
                  children: Om("buildAFactory2Game:terminalSubtitle", {
                    count: String(xm.siloCount())
                  })
                }), !om && (0, vO.jsx)("span", {
                  className: cX()({
                    Off: !Sm
                  }),
                  children: Om("buildAFactory2Game:terminalStoreSubtitle")
                })]
              })]
            }), !om && (0, vO.jsx)(DK.d, {
              className: "Baf2TermModes",
              options: [{
                value: "take",
                label: Om("buildAFactory2Game:terminalModeTake")
              }, {
                value: "store",
                label: Om("buildAFactory2Game:terminalModeStore")
              }],
              value: Sm ? "store" : "take",
              onChange: mm => {
                Pm("store" === mm), Dm(null)
              },
              ariaLabel: Om("buildAFactory2Game:terminalModes")
            }), (0, vO.jsx)(nn.h, {
              onClick: Qm
            })]
          }), (0, vO.jsxs)("div", {
            className: "Baf2TermBody",
            children: [(0, vO.jsxs)("div", {
              className: cX()("Baf2TermTools", {
                Hidden: Sm
              }),
              children: [(0, vO.jsx)("div", {
                ref: tm,
                className: cX()("Baf2TermChips", {
                  MoreRight: Jm
                }),
                onScroll: Am,
                children: cm ? (0, vO.jsxs)(vO.Fragment, {
                  children: [(0, vO.jsx)("button", {
                    type: "button",
                    "aria-label": Om("buildAFactory2Game:terminalCategories"),
                    onClick: () => {
                      Km(!1), em("")
                    },
                    children: "\u2190"
                  }), [...Gm].sort().map((mm => (0, vO.jsx)("button", {
                    type: "button",
                    className: cX()({
                      On: ym === mm
                    }),
                    onClick: () => {
                      em(ym === mm ? "" : mm)
                    },
                    children: mm
                  }, mm)))]
                }) : (0, vO.jsxs)(vO.Fragment, {
                  children: [(0, vO.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      Km(!0)
                    },
                    children: Om("buildAFactory2Game:terminalLetters")
                  }), PK.map((mm => (0, vO.jsx)("button", {
                    type: "button",
                    className: cX()({
                      On: gm === mm
                    }),
                    onClick: () => {
                      Ym(mm)
                    },
                    children: Om(uK[mm])
                  }, mm)))]
                })
              }), !nm && (0, vO.jsx)("input", {
                className: "Baf2TermSearch",
                type: "search",
                value: Fm,
                placeholder: Om("buildAFactory2Game:terminalSearch"),
                "aria-label": Om("buildAFactory2Game:terminalSearch"),
                onChange: mm => {
                  bm(mm.target.value)
                },
                onKeyDown: mm => {
                  mm.stopPropagation()
                }
              }), (0, vO.jsx)("button", {
                type: "button",
                className: "Baf2TermResort",
                "aria-label": Om("buildAFactory2Game:terminalResort"),
                title: Om("buildAFactory2Game:terminalResort"),
                onClick: () => {
                  xm.resort()
                },
                children: "\u21c5"
              })]
            }), hm && (0, vO.jsxs)("div", {
              className: "Baf2TermRecents",
              children: [(0, vO.jsx)("span", {
                children: Om(uK.recent)
              }), Tm.map((mm => (0, vO.jsx)(SK, {
                item: mm,
                name: km(mm),
                amount: xm.amount(mm),
                selected: Um === mm,
                small: !0,
                onPick: Im
              }, mm)))]
            }), (0, vO.jsx)("div", {
              className: "Baf2TermTiles",
              children: sm.length > 0 ? sm.map((mm => (0, vO.jsx)(SK, {
                item: mm,
                name: km(mm),
                amount: fm(mm),
                selected: Um === mm,
                onPick: Im
              }, mm))) : (0, vO.jsx)("p", {
                className: "Baf2TermEmpty",
                children: pm
              })
            }), (0, vO.jsxs)("div", {
              className: cX()("Baf2TermActions", {
                Hidden: Sm && 0 === sm.length
              }),
              children: [(0, vO.jsx)("span", {
                className: "Baf2TermPicked",
                children: om ? (0, vO.jsxs)(vO.Fragment, {
                  children: [null !== Um && Nm > 0 ? km(Um) : Om("buildAFactory2Game:terminalVisiting"), (0, vO.jsx)("small", {
                    children: Om("buildAFactory2Game:terminalVisitorNote")
                  })]
                }) : null !== Um ? (0, vO.jsxs)(vO.Fragment, {
                  children: [km(Um), (0, vO.jsx)("small", {
                    children: Om("buildAFactory2Game:terminalStored", {
                      amount: Nm.toLocaleString()
                    })
                  })]
                }) : Om(Sm ? "buildAFactory2Game:terminalStorePick" : "buildAFactory2Game:terminalPick")
              }), !om && Bm.map((mm => {
                let [Qm, am] = mm;
                const Om = "fill" === Qm ? nn.l : nn.f;
                return (0, vO.jsx)(Om, {
                  className: "Baf2TermTake",
                  disabled: !Em(Qm),
                  onClick: () => {
                    (mm => {
                      Em(mm) && Xm(null === Um ? xm.putAll() : Sm ? xm.put(mm, Um) : xm.take(mm, Um))
                    })(Qm)
                  },
                  children: am
                }, Qm)
              }))]
            })]
          })]
        })
      })
    }

    function rK(mm) {
      let {
        kind: xm,
        icon: Qm,
        label: am,
        number: Xm,
        preview: Om,
        note: nm,
        tone: gm = null,
        share: Ym,
        onExplain: cm
      } = mm;
      return (0, vO.jsxs)("button", {
        type: "button",
        className: cX()("NxLane", xm, {
          Warn: "warn" === gm,
          Danger: "danger" === gm
        }),
        onClick: cm,
        children: [(0, vO.jsxs)("span", {
          className: "NxLaneHead",
          children: [Qm, (0, vO.jsx)("span", {
            className: "NxLaneLabel",
            children: am
          })]
        }), (0, vO.jsxs)("span", {
          className: "NxLaneNum",
          children: [Xm, Om && (0, vO.jsxs)("small", {
            className: "NxLanePreview",
            children: [" \u2192 ", Om]
          })]
        }), (0, vO.jsx)("span", {
          className: "NxLaneNote",
          children: nm
        }), void 0 !== Ym && (0, vO.jsx)("i", {
          className: "NxLaneFill",
          style: {
            width: 100 * Math.max(0, Math.min(1, Ym)) + "%"
          }
        })]
      })
    }

    function dK(mm) {
      let {
        kind: xm,
        step: Qm,
        short: am,
        planned: Xm
      } = mm;
      return (0, vO.jsx)("i", {
        className: cX()("NxPipe", xm, `Step${Qm}`, {
          Short: am,
          Planned: Xm
        }),
        "aria-hidden": "true"
      })
    }

    function sK(mm) {
      let {
        max: xm,
        bands: Qm,
        ticks: am,
        now: Xm,
        settle: Om,
        settleTone: nm,
        onExplain: gm
      } = mm;
      const Ym = mm => Math.max(0, Math.min(xm, mm)) / xm * 100 + "%";
      let cm = 0;
      return (0, vO.jsxs)("button", {
        type: "button",
        className: "NxGauge",
        onClick: gm,
        children: [(0, vO.jsxs)("span", {
          className: "NxGaugeTrack",
          children: [Qm.map((mm => {
            const xm = {
              bottom: Ym(cm),
              height: `calc(${Ym(mm.upTo)} - ${Ym(cm)})`
            };
            return cm = mm.upTo, (0, vO.jsx)("i", {
              className: cX()("NxGaugeBand", mm.kind),
              style: xm
            }, mm.kind)
          })), null !== Xm && (0, vO.jsx)("i", {
            className: "NxGaugeNow",
            style: {
              bottom: Ym(Xm)
            }
          }), void 0 !== Om && null !== Om && (0, vO.jsx)("i", {
            className: cX()("NxGaugeSettle", {
              Bad: "bad" === nm
            }),
            style: {
              bottom: Ym(Om)
            }
          })]
        }), (0, vO.jsx)("span", {
          className: "NxGaugeTicks",
          children: am.map((mm => (0, vO.jsx)("small", {
            style: {
              bottom: Ym(mm)
            },
            children: mm
          }, mm)))
        })]
      })
    }

    function GK(mm) {
      const [xm, Qm] = (0, am.useState)(null), [Xm, Om] = (0, am.useState)((() => {
        try {
          return null === window.localStorage.getItem(mm)
        } catch {
          return !1
        }
      })), nm = (0, am.useRef)(null);
      (0, am.useEffect)((() => () => {
        null !== nm.current && clearTimeout(nm.current)
      }), []);
      const gm = (0, am.useCallback)((xm => {
          Qm(xm), Om(!1);
          try {
            window.localStorage.setItem(mm, "1")
          } catch {}
          null !== nm.current && clearTimeout(nm.current), nm.current = setTimeout((() => {
            nm.current = null, Qm(null)
          }), 5e3)
        }), [mm]),
        Ym = (0, am.useCallback)(((xm, Qm) => {
          const am = `${mm}:${xm}`;
          try {
            if (null !== window.localStorage.getItem(am)) return;
            window.localStorage.setItem(am, "1")
          } catch {
            return
          }
          gm(Qm)
        }), [gm, mm]);
      return {
        explained: xm,
        hinting: Xm,
        explain: gm,
        explainOnce: Ym
      }
    }

    function fK(mm) {
      let {
        text: xm,
        tone: Qm,
        explained: am
      } = mm;
      return (0, vO.jsxs)("p", {
        className: cX()("NxStatus", null === am ? Qm : "Explain"),
        "aria-live": "polite",
        children: [null !== am && (0, vO.jsx)("b", {
          className: "NxStatusWhy",
          children: "?"
        }), null !== am && void 0 !== am ? am : xm]
      })
    }
    const hK = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];

    function UK(mm, xm) {
      const Qm = Number(mm[xm]);
      return 1 === Qm || 2 === Qm || 3 === Qm ? Qm : 0
    }

    function NK(mm) {
      return !!XY("reactor", mm.baf2RxNeed) || void 0 !== mm.baf2RxLayout && mm.baf2RxNeed.some((mm => {
        let [xm, Qm] = mm;
        return Qm > 0 && hK.includes(xm)
      }))
    }
    const wK = "buildAFactory2Game:";

    function IK(mm) {
      let {
        status: xm,
        store: Qm,
        busy: am
      } = mm;
      const {
        t: Xm
      } = (0, FX.A)();
      return function(mm) {
        return 0 !== (mm.baf2RxFlags & wm) && (!mm.baf2RxFormed || void 0 !== mm.baf2RxLayout)
      }(xm) ? (0, vO.jsx)(nn.l, {
        disabled: !NK(xm) || am,
        onClick: () => {
          Qm.tap("fill", (() => {
            Qm.send("fill")
          }))
        },
        children: Xm(void 0 !== xm.baf2RxLayout ? `${wK}rxFillLayout` : `${wK}rxFill`)
      }) : null
    }

    function EK(mm) {
      let {
        status: xm,
        store: Qm,
        readOnly: Xm,
        bare: Om = !1
      } = mm;
      const {
        t: nm
      } = (0, FX.A)(), gm = xm.baf2RxLayout, [Ym, cm, Km] = xm.baf2RxDims, ym = (0, am.useMemo)((() => {
        if (void 0 === gm) return 0;
        const mm = Uint8Array.from(gm, ((mm, xm) => UK(gm, xm)));
        return Ug([Ym - 2, cm - 2, Km - 2], mm).max
      }), [gm, Ym, cm, Km]);
      return void 0 === gm ? null : (0, vO.jsxs)("div", {
        className: "Baf2RxRow",
        children: [!Om && (0, vO.jsx)("span", {
          className: "Baf2RxHint",
          children: nm(`${wK}rxLayoutLine`, {
            amount: KY(ym)
          })
        }), !Xm && (0, vO.jsx)(nn.f, {
          onClick: () => {
            Qm.send("layout", 0)
          },
          children: nm(`${wK}rxLayoutHide`)
        })]
      })
    }
    const BK = "buildAFactory2Game:",
      pK = {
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

    function lK(mm) {
      let {
        id: xm,
        title: Qm,
        body: am,
        bodyParams: Xm,
        yes: Om,
        cancel: nm,
        confirm: gm
      } = mm;
      const {
        t: Ym
      } = (0, FX.A)();
      return (0, vO.jsxs)("div", {
        className: "Baf2RxConfirm",
        role: "alertdialog",
        "aria-labelledby": xm,
        children: [(0, vO.jsx)("h3", {
          id: xm,
          children: Ym(Qm)
        }), (0, vO.jsx)("p", {
          children: Ym(am, Xm)
        }), (0, vO.jsxs)("div", {
          className: "Baf2RxActions",
          children: [(0, vO.jsx)(nn.g, {
            onClick: nm,
            children: Ym(`${BK}rxCancel`)
          }), (0, vO.jsx)(nn.T, {
            onClick: gm,
            children: Ym(Om)
          })]
        })]
      })
    }

    function MK(mm) {
      const [xm, Qm] = (0, am.useState)((() => mm.get()));
      return (0, am.useEffect)((() => (Qm(mm.get()), mm.subscribe((() => {
        Qm(mm.get())
      })))), [mm]), xm
    }

    function iK(mm) {
      let {
        kind: xm,
        cap: Qm,
        busy: Xm = !1,
        whyNot: Om = null,
        apart: nm
      } = mm;
      const {
        t: gm
      } = (0, FX.A)(), [Ym, cm] = (0, am.useState)(!1), Km = null !== Om, ym = (0, am.useRef)(null);
      if ((0, am.useEffect)((() => {
          Km && cm(!1)
        }), [Km]), (0, am.useLayoutEffect)((() => {
          var mm;
          const xm = null === (mm = ym.current) || void 0 === mm ? void 0 : mm.firstElementChild;
          Km ? null === xm || void 0 === xm || xm.setAttribute("aria-disabled", "true") : Xm || null === xm || void 0 === xm || xm.removeAttribute("aria-disabled")
        })), !Ym || Km) return (0, vO.jsx)("span", {
        ref: ym,
        className: "Baf2RxApartWrap",
        children: (0, vO.jsx)(nn.g, {
          disabled: Xm,
          className: cX()({
            Baf2RxNotYet: Km
          }),
          onClick: () => {
            Om ? Om() : cm(!0)
          },
          children: gm(`${BK}rxApart`)
        })
      });
      const em = "battery" === xm,
        Fm = void 0 === Qm ? `${BK}batApartConfirmBodyPlan` : `${BK}batApartConfirmBody`;
      return (0, vO.jsx)(lK, {
        id: `baf2ApartTitle_${xm}`,
        title: em ? `${BK}batApartConfirmTitle` : `${BK}rxApartConfirmTitle`,
        body: em ? Fm : `${BK}rxApartConfirmBody`,
        bodyParams: void 0 === Qm ? void 0 : {
          cap: Qm
        },
        yes: `${BK}rxApart`,
        cancel: () => {
          cm(!1)
        },
        confirm: () => {
          cm(!1), nm()
        }
      })
    }

    function WK(mm) {
      let {
        mood: xm,
        big: Qm
      } = mm;
      const am = pK[xm],
        Xm = [];
      return am.rows.forEach(((mm, xm) => {
        for (let Qm = 0; Qm < mm.length; Qm++) "." !== mm[Qm] && Xm.push((0, vO.jsx)("rect", {
          x: Qm + 1,
          y: xm + 1,
          width: 1,
          height: 1,
          fill: "w" === mm[Qm] ? "#8fd3ff" : am.colour
        }, `${Qm},${xm}`))
      })), (0, vO.jsxs)("svg", {
        className: cX()("Baf2RxFace", {
          Big: Qm,
          Alarm: "alarm" === xm
        }),
        viewBox: "0 0 10 10",
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: [(0, vO.jsx)("rect", {
          width: 10,
          height: 10,
          fill: "#2f333a"
        }), (0, vO.jsx)("rect", {
          x: 1,
          y: 1,
          width: 8,
          height: 8,
          fill: "#14161b"
        }), Xm]
      })
    }

    function jK(mm) {
      return XO(mm, "+").replace("+", "")
    }

    function qK(mm) {
      let {
        kind: xm,
        dims: Qm,
        cap: am,
        disabled: Xm,
        compact: Om,
        resize: nm
      } = mm;
      const {
        t: gm
      } = (0, FX.A)(), {
        min: Ym,
        max: cm
      } = dQ(xm), Km = Math.min(am, cm), ym = [`${BK}rxWide`, `${BK}rxTall`, `${BK}rxDeep`], em = {
        w: String(Qm[0]),
        h: String(Qm[1]),
        d: String(Qm[2]),
        blocks: String(cY(xm, Qm))
      };
      return (0, vO.jsxs)("div", {
        className: "Baf2RxSteppersWrap",
        children: [(0, vO.jsx)("div", {
          className: "Baf2RxSteppers",
          children: Qm.map(((mm, xm) => {
            const Om = am => {
                const Xm = [Qm[0], Qm[1], Qm[2]];
                Xm[xm] = mm + am, nm(Xm)
              },
              em = mm >= Km;
            return (0, vO.jsxs)("div", {
              className: "Baf2RxStepper",
              children: [(0, vO.jsx)("button", {
                type: "button",
                "aria-label": gm(`${BK}rxSmaller`),
                disabled: Xm || mm <= Ym,
                onClick: () => {
                  Om(-1)
                },
                children: "\u2212"
              }), (0, vO.jsxs)("div", {
                className: "Baf2RxStepperValue",
                children: [mm, (0, vO.jsx)("small", {
                  children: gm(ym[xm])
                })]
              }), (0, vO.jsx)("button", {
                type: "button",
                "aria-label": gm(`${BK}rxBigger`),
                disabled: Xm || em,
                onClick: () => {
                  Om(1)
                },
                children: em && am < cm ? "\ud83d\udd12" : "+"
              })]
            }, ym[xm])
          }))
        }), !Om && (0, vO.jsx)("span", {
          className: "Baf2RxHint",
          children: "reactor" === xm ? gm(`${BK}rxSizeLine`, {
            ...em,
            water: String(vY(Qm))
          }) : gm(`${BK}batSizeLine`, em)
        })]
      })
    }

    function zK(mm) {
      let {
        on: xm,
        label: Qm,
        disabled: am,
        locked: Xm,
        pending: Om,
        toggle: nm
      } = mm;
      return (0, vO.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": xm,
        disabled: am,
        "aria-disabled": Xm || void 0,
        className: cX()("Baf2RxSwitch", {
          On: xm,
          Locked: Xm,
          Pending: Om
        }),
        onClick: nm,
        children: [(0, vO.jsx)("span", {
          className: "Baf2RxKnob"
        }), Qm]
      })
    }
    const LK = "buildAFactory2Game:",
      CK = .95;

    function RK(mm, xm) {
      return 0 !== (mm.baf2RxFlags & xm)
    }

    function HK(mm) {
      return "cryo" === mm ? nx.m : nx.p
    }

    function my(mm) {
      var xm, Qm, am, Xm, Om, nm, gm, Ym, cm;
      return mm.baf2RxCryo ? {
        ly: "cryo",
        usePerS: null !== (Xm = mm.baf2RxCryoUse) && void 0 !== Xm ? Xm : 0,
        needPerS: null !== (Om = mm.baf2RxCryoNeed) && void 0 !== Om ? Om : 0,
        inPerS: null !== (nm = mm.baf2RxCryoIn) && void 0 !== nm ? nm : 0,
        stored: null !== (gm = mm.baf2RxCryoStored) && void 0 !== gm ? gm : 0,
        makersShort: null !== (Ym = mm.baf2RxMixersShort) && void 0 !== Ym ? Ym : 0,
        waterBeside: null !== (cm = mm.baf2RxWaterUse) && void 0 !== cm ? cm : 0,
        pct: mm.baf2RxWater
      } : {
        ly: "water",
        usePerS: null !== (xm = mm.baf2RxWaterUse) && void 0 !== xm ? xm : 0,
        needPerS: null !== (Qm = mm.baf2RxWaterNeed) && void 0 !== Qm ? Qm : 0,
        inPerS: mm.baf2RxWaterIn,
        stored: mm.baf2RxWaterStored,
        makersShort: null !== (am = mm.baf2RxCondensersShort) && void 0 !== am ? am : 0,
        waterBeside: 0,
        pct: mm.baf2RxWater
      }
    }

    function xy(mm) {
      const xm = "running" === mm.baf2RxState || "idle" === mm.baf2RxState;
      return mm.baf2RxFormed && mm.baf2RxTarget !== mm.baf2RxThrottle && xm ? Qy(mm, mm.baf2RxTarget) : null
    }

    function Qy(mm, xm) {
      const [Qm, am, Xm, , , , Om, , nm] = mm.baf2RxStats, gm = RK(mm, Um), Ym = my(mm), cm = Ym.pct / 100, {
        gen: Km,
        out: ym,
        load: em
      } = function(mm, xm, Qm, am) {
        const Xm = Qm ? Tg : 1,
          Om = Math.min(mm.fuelHeat * Xm * Math.max(0, Math.min(1, xm)), mm.size * Xm);
        return {
          gen: Om,
          out: Om,
          load: jg(Om, mm.cooling, am)
        }
      }({
        fuelHeat: Qm,
        cooling: am,
        size: Xm
      }, xm / 100, gm, cm), Fm = zg(Om || hg(...mm.baf2RxDims)), bm = mm.baf2RxHeat, Vm = Math.abs(em - bm), Dm = function(mm, xm, Qm, am) {
        let Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : nx.p;
        const Om = Qm ? Tg : 1,
          nm = Math.min(mm.fuelHeat * Om * xm / 100, mm.size * Om),
          gm = nm,
          Ym = mm.fuelHeat * Om,
          cm = mm.cooling * Wg(am.pct / 100),
          Km = Ym > 0 && cm < mm.size * Om ? Math.floor(100 * cm / Ym) : 100,
          ym = nm * Xm - am.inPerS;
        return {
          out: gm,
          hotAbove: Km >= 100 ? null : Math.max(0, Km),
          waterSecs: am.pct >= 100 && ym > 1e-6 ? Math.max(0, am.stored) / ym : null
        }
      }({
        fuelHeat: Qm,
        cooling: am,
        size: Xm
      }, xm, gm, {
        pct: Ym.pct,
        inPerS: Ym.inPerS,
        stored: Ym.stored
      }, HK(Ym.ly));
      return {
        pct: xm,
        out: ym,
        coolPerS: Km * HK(Ym.ly),
        pelletsPerMin: nm > 0 ? ym / nm * 60 : 0,
        settle: em,
        settleS: Vm > 2 ? Fm * Math.log(Vm / 2) : 0,
        overheatS: em > 100 && bm < 100 ? Fm * Math.log((em - bm) / (em - 100)) : null,
        hotAbove: Dm.hotAbove,
        coolantSecs: Dm.waterSecs
      }
    }

    function ay(mm) {
      return mm.baf2RxThrottle <= 0 && "running" !== mm.baf2RxState ? 0 : Qy(mm, mm.baf2RxTarget).pelletsPerMin / 60
    }

    function Xy(mm, xm) {
      if (mm <= 0 || xm <= 0) return 0;
      const Qm = mm / xm;
      return Qm < .25 ? 1 : Qm < .5 ? 2 : Qm < .8 ? 3 : 4
    }

    function Oy(mm, xm) {
      const Qm = {};
      for (const [am, Xm] of Object.entries(xm.params)) Qm[am] = "time" === am ? gO(mm, Xm) : "amount" === am ? KY(Xm) : String(Math.round(Xm));
      return mm(xm.key, Qm)
    }

    function ny(mm, xm) {
      return {
        key: `${LK}${mm}`,
        params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tone: xm
      }
    }

    function gy(mm) {
      var xm;
      const Qm = RK(mm, Um),
        am = "running" === mm.baf2RxState,
        Xm = Hg(mm),
        Om = mm.baf2RxHeat;
      var nm;
      if (am && Om > og) return {
        key: null !== (nm = Xm.fix) && void 0 !== nm ? nm : `${LK}rxFix_tooHot`,
        params: {},
        tone: "bad"
      };
      const gm = am ? Qy(mm, mm.baf2RxTarget).coolantSecs : null,
        Ym = "cryo" === my(mm).ly;
      if (null !== gm && gm >= 1 && gm <= 30) return ny(Ym ? "rxWarnCryo" : "rxWarnWater", "bad");
      const cm = Gg(hg(...mm.baf2RxDims)).waste,
        Km = am ? OY(mm, cm, ay(mm)).fullInS : null;
      if (null !== Km && Km <= 120 && mm.baf2RxWaste >= .5 * cm) return ny("rxWarnWaste", "warn");
      if (null !== gm && gm >= 1) return ny(Ym ? "rxThrottleCryoOut" : "rxThrottleWaterOut", "warn", {
        time: gm
      });
      const ym = "noWater" === mm.baf2RxState && Om > og;
      if (mm.baf2RxDamage >= 1 && !ym) return ny("rxDamagedHeals", "warn", {
        pct: mm.baf2RxDamage
      });
      if (mm.baf2RxCryoCut) return ny("rxFix_cryoCut", "warn");
      const em = my(mm);
      if ("noWater" === mm.baf2RxState && "cryo" === em.ly) return ny("noWater" === mm.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
      const Fm = Xm.fix === `${LK}rxFix_scramCool` || "idle" === mm.baf2RxState && mm.baf2RxTarget <= 0;
      if (Fm && mm.baf2RxFuel <= 0) return ny("rxFix_noFuel", "warn");
      if (Fm && mm.baf2RxWaterIn <= 0 && (null !== (xm = mm.baf2RxCryoIn) && void 0 !== xm ? xm : 0) <= 0) return ny("rxFix_noWater", "warn");
      const bm = Xm.fix === `${LK}rxFix_scramCool` ? xY(mm) : null;
      if (null !== bm) return {
        key: bm.key,
        params: {
          amount: bm.amount
        },
        tone: "info"
      };
      if ("running" !== mm.baf2RxState && "idle" !== mm.baf2RxState && null !== Xm.fix) return {
        key: Xm.fix,
        params: {},
        tone: "scram" === mm.baf2RxState ? "info" : ym ? "bad" : "warn"
      };
      var Vm;
      if ("idle" === mm.baf2RxState && mm.baf2RxTarget <= 0) return {
        key: null !== (Vm = Xm.fix) && void 0 !== Vm ? Vm : `${LK}rxFix_idle`,
        params: {},
        tone: "info"
      };
      const Dm = mm.baf2RxCryoStarved;
      if ("cryo" === em.ly && Dm && em.needPerS > 0 && em.usePerS < CK * em.needPerS) return ny("noWater" === Dm ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
      const um = "cryo" === em.ly,
        Pm = em.needPerS > 0 && em.usePerS < CK * em.needPerS;
      if (um ? Pm || em.makersShort > 0 && em.pct < 100 : em.pct < 100) {
        const xm = um && Pm ? Math.floor(100 * em.usePerS / em.needPerS) : Math.min(100, em.pct);
        if (em.makersShort > 0) {
          return ny(`${um?"rxCryoShortLine":"rxWaterShortLine"}${1===em.makersShort?"One":""}${!um&&mm.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
            pct: xm,
            count: em.makersShort
          })
        }
        return ny(um ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
          pct: xm
        })
      }
      const tm = function(mm) {
        const [xm, Qm, am] = mm.baf2RxStats, Xm = my(mm), Om = qg({
          fuelHeat: xm,
          cooling: Qm,
          size: am
        }, "cryo" === Xm.ly ? nx.f : 1, !0);
        return Math.max(0, Om * HK(Xm.ly) - Xm.inPerS)
      }(mm);
      if (Qm && tm > 0) return ny("cryo" === em.ly ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
        rate: Math.ceil(tm)
      });
      if (Om >= Mg) return ny("rxHotLine", "warn");
      const Jm = Qy(mm, mm.baf2RxTarget);
      var Am;
      if (null !== Jm.overheatS) return ny("rxWillOverheat", "bad", {
        pct: mm.baf2RxTarget,
        time: Jm.overheatS,
        safe: null !== (Am = Jm.hotAbove) && void 0 !== Am ? Am : 100
      });
      if (Math.abs(Jm.settle - Om) >= 3) return ny("rxSettling", "info", {
        pct: mm.baf2RxTarget,
        heat: Math.round(Jm.settle),
        time: Jm.settleS
      });
      const Zm = xY(mm);
      if (null !== Zm) return {
        key: Zm.key,
        params: {
          amount: Zm.amount
        },
        tone: "info"
      };
      const km = function(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return null !== xm && ("running" !== xm || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === mm.rods ? `${Lg}rxLimitNoRods` : `${Lg}rxLimit_${lg(mm)}`
      }({
        rods: mm.baf2RxStats[3],
        ...mY(mm)
      }, mm.baf2RxState, mm.baf2RxOut >= CK * mm.baf2RxMaxNow, !1);
      if (km === `${LK}rxLimit_size`) {
        const [xm, , Qm, am] = mm.baf2RxStats, Xm = am > 0 && xm > 0 ? Math.ceil(Qm / (xm / am) - 1e-9) : am, Om = mm.baf2RxDims.every((mm => mm >= dQ("reactor").max));
        if (Xm < am) return ny(Om ? "rxLimitSizeRodsMax" : "rxLimitSizeRods", "info", {
          rods: Xm,
          have: am
        });
        if (Om) return ny("rxLimit_sizeMax", "info")
      }
      return null !== km ? {
        key: km,
        params: {},
        tone: "info"
      } : ny("rxSteady", "ok", {
        pct: mm.baf2RxTarget
      })
    }

    function Yy(mm) {
      var xm;
      if (mm.melted) return ny("rxMeltedBody", "bad");
      if (-1 === mm.bad) return ny("rxFix_noRoom", "warn");
      if (mm.bad > 0) return ny(1 === mm.bad ? "rxBadOne" : "rxBad", "warn", {
        count: mm.bad
      });
      if (mm.left > 0) {
        const xm = 1 === mm.left ? "One" : "";
        return ny(mm.canFill ? `rxPlanLeft${xm}` : `rxPlanLeftNoFill${xm}`, "info", {
          count: mm.left
        })
      }
      if (0 === mm.rods) return ny("rxLimitNoRods", "warn");
      const Qm = null !== (xm = mm.idle) && void 0 !== xm ? xm : 0;
      return Qm > 0 ? ny(1 === Qm ? "rxIdleChannelOne" : "rxIdleChannels", "warn", {
        count: Qm
      }) : ny("rxPlanReady", "ok")
    }

    function vy(mm) {
      return Math.floor(Math.max(0, mm[1] - 1) / 2)
    }

    function cy(mm) {
      if (mm >= wg && mm < Ig) {
        const xm = mm - wg;
        return {
          key: 0 === xm ? `${LK}rxWhy_rodAlone` : 1 === xm ? `${LK}rxWhy_rodOne` : `${LK}rxWhy_rod`,
          params: {
            count: String(xm),
            heat: String(Dg * (1 + ug * xm))
          }
        }
      }
      return mm === Ig ? {
        key: `${LK}rxWhy_channel`,
        params: {
          amount: String(tg)
        }
      } : mm === Eg ? {
        key: `${LK}rxWhy_deadChannel`,
        params: {}
      } : mm === Bg ? {
        key: `${LK}rxWhy_graphite`,
        params: {}
      } : {
        key: `${LK}rxWhy_core`,
        params: {}
      }
    }
    const Ky = "buildAFactory2Game:";

    function yy(mm, xm) {
      return 0 !== (mm.baf2RxFlags & xm)
    }

    function ey(mm) {
      let {
        status: xm,
        pending: Qm,
        store: am,
        explain: Xm
      } = mm;
      const {
        t: Om
      } = (0, FX.A)(), nm = yy(xm, hm), gm = xm.baf2RxTarget, Ym = xm.baf2RxThrottle, cm = function(mm) {
        return {
          press: () => {
            mm.throttlePress()
          },
          drag: xm => {
            mm.throttleDrag(xm)
          },
          release: () => {
            mm.throttleRelease()
          }
        }
      }(am), Km = null === (ym = Qy(xm, 100).hotAbove) ? {
        amber: 100,
        red: 100
      } : {
        amber: Math.max(0, ym - 10),
        red: ym
      };
      var ym;
      return (0, vO.jsxs)("div", {
        className: cX()("Baf2RxThrottle", {
          Off: nm
        }),
        "data-click-sound": nm ? "on" : void 0,
        onClick: () => {
          nm && Xm(`${Ky}rxWhy_startFirst`)
        },
        children: [(0, vO.jsx)("span", {
          className: "HideNarrow",
          children: Om(`${Ky}rxThrottle`)
        }), (0, vO.jsxs)("div", {
          className: "Baf2RxSlider",
          children: [(0, vO.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: gm,
            disabled: nm,
            style: nm ? {
              pointerEvents: "none"
            } : void 0,
            "aria-label": Om(`${Ky}rxThrottle`),
            onPointerDown: () => {
              cm.press();
              const mm = () => {
                window.removeEventListener("pointerup", mm), window.removeEventListener("pointercancel", mm), cm.release()
              };
              window.addEventListener("pointerup", mm), window.addEventListener("pointercancel", mm)
            },
            onKeyUp: cm.release,
            onChange: mm => {
              cm.drag(Number(mm.target.value))
            }
          }), (0, vO.jsx)("i", {
            className: "Baf2RxZones",
            style: {
              background: `linear-gradient(90deg, #4cc46a 0 ${Km.amber}%, #ffb020 ${Km.amber}% ${Km.red}%, #ff3b30 ${Km.red}%)`
            },
            "aria-hidden": "true"
          }), (0, vO.jsx)("i", {
            className: "Baf2RxRodTick",
            style: {
              left: `calc(${Ym}% + ${8*(1-Ym/50)}px)`
            },
            "aria-hidden": "true"
          })]
        }), (0, vO.jsxs)("b", {
          children: [`${gm}%`, (0, vO.jsx)("i", {
            className: cX()("Baf2RxPendingDot", {
              On: Qm
            }),
            "aria-hidden": "true"
          })]
        })]
      })
    }

    function Fy(mm) {
      let {
        status: xm
      } = mm;
      const {
        t: Qm
      } = (0, FX.A)(), am = Qy(xm, xm.baf2RxTarget), Xm = my(xm).ly, Om = Qm("cryo" === Xm ? `${Ky}rxRateCryo` : `${Ky}rxRateWater`, {
        rate: jK(am.coolPerS)
      }), nm = Qm(`${Ky}rxChain`, {
        pct: String(xm.baf2RxTarget),
        out: KY(am.out),
        heat: String(Math.round(am.settle)),
        coolant: Om
      }), gm = null !== am.coolantSecs ? am.coolantSecs >= 1 ? Qm("cryo" === Xm ? `${Ky}rxThrottleCryoOut` : `${Ky}rxThrottleWaterOut`, {
        time: gO(Qm, am.coolantSecs)
      }) : Qm("cryo" === Xm ? `${Ky}rxThrottleCryoDry` : `${Ky}rxThrottleWaterDry`) : null;
      return (0, vO.jsxs)("p", {
        className: "Baf2RxChain",
        children: [nm, null !== gm ? (0, vO.jsxs)("span", {
          className: "Baf2RxChainWarn",
          children: [" \xb7 ", gm]
        }) : (0, vO.jsxs)("span", {
          children: [" \xb7 ", Qm(`${Ky}rxChainPellets`, {
            amount: yY(am.pelletsPerMin)
          })]
        })]
      })
    }

    function by(mm) {
      let {
        view: xm,
        store: Qm,
        explain: Xm,
        explainOnce: Om
      } = mm;
      const {
        t: nm
      } = (0, FX.A)(), {
        status: gm
      } = xm, [Ym, cm] = (0, am.useState)(!1), Km = yy(gm, hm), em = yy(gm, Um), Fm = !yy(gm, Im), bm = gm.baf2RxHeat > 100;
      return (0, vO.jsxs)(vO.Fragment, {
        children: [(0, vO.jsxs)("div", {
          className: "Baf2RxCtl",
          children: [(0, vO.jsx)(ey, {
            status: gm,
            pending: xm.throttlePending,
            store: Qm,
            explain: Xm
          }), (0, vO.jsx)(zK, {
            on: em,
            label: em ? nm(`${Ky}rxOdLeft`, {
              time: gO(nm, gm.baf2RxOdLeft)
            }) : nm(`${Ky}rxOverdrive`),
            locked: Fm,
            pending: 0 !== (xm.pendingFlags & Um),
            toggle: () => {
              Fm ? Xm(`${Ky}rxOverdriveTier`, {
                amount: String(ym(13))
              }) : em ? Qm.setFlag(Um, !1) : xm.odConfirmed ? Qm.setFlag(Um, !0) : cm(!0)
            }
          }), Km || xm.startGuard ? (0, vO.jsx)(nn.t, {
            disabled: xm.busy.has("start") || xm.startGuard,
            onClick: () => {
              Qm.tap("start", (() => {
                Qm.setFlag(hm, !1)
              }))
            },
            children: nm(xm.startGuard ? `${Ky}rxStarting` : `${Ky}rxStart`)
          }) : (0, vO.jsx)("span", {
            className: cX()("Baf2RxScram", {
              Pulse: bm
            }),
            children: (0, vO.jsx)(nn.T, {
              onClick: () => {
                Qm.shutDown()
              },
              children: nm(`${Ky}rxScram`)
            })
          })]
        }), (0, vO.jsx)(Fy, {
          status: gm
        }), Ym && (0, vO.jsx)(lK, {
          id: "baf2RxOdTitle",
          title: `${Ky}rxOdConfirmTitle`,
          body: `${Ky}rxOdConfirmBody`,
          yes: `${Ky}rxOdConfirm`,
          cancel: () => {
            cm(!1)
          },
          confirm: () => {
            cm(!1), Qm.tap("odConfirm", (() => {
              Qm.confirmOverdrive(), Qm.setFlag(Um, !0)
            })), Om(`${Ky}rxWhy_overdrive`)
          }
        })]
      })
    }

    function Vy(mm) {
      let {
        view: xm,
        store: Qm,
        keepSize: am
      } = mm;
      const {
        t: Xm
      } = (0, FX.A)(), {
        status: Om
      } = xm;
      return (0, vO.jsxs)("div", {
        className: "Baf2RxCtl Baf2RxBuild",
        children: [(0, vO.jsx)(qK, {
          kind: "reactor",
          dims: xm.dims,
          cap: Om.baf2RxSizeCap,
          disabled: !1,
          compact: !0,
          resize: mm => {
            Qm.resize(mm)
          }
        }), am ? (0, vO.jsx)(nn.g, {
          onClick: am,
          children: Xm(`${Ky}rxKeepSize`)
        }) : (0, vO.jsxs)(vO.Fragment, {
          children: [(0, vO.jsx)(zK, {
            on: xm.guide,
            label: Xm(`${Ky}rxGuide`),
            toggle: () => {
              Qm.toggleGuide()
            }
          }), yy(Om, Bm) && (0, vO.jsx)(zK, {
            on: xm.starter,
            label: Xm(`${Ky}rxStarter`),
            toggle: () => {
              Qm.toggleStarter()
            }
          }), (0, vO.jsx)(IK, {
            status: Om,
            store: Qm,
            busy: xm.busy.has("fill")
          })]
        })]
      })
    }

    function Dy(mm) {
      let {
        need: xm,
        kind: Qm = "reactor",
        explain: am
      } = mm;
      const {
        t: Xm
      } = (0, FX.A)(), Om = xm.length <= 3, nm = xm.reduce(((mm, xm) => {
        let [, Qm] = xm;
        return mm + Qm
      }), 0);
      return (0, vO.jsxs)("div", {
        className: cX()("Baf2RxParts", {
          Compact: !Om
        }),
        "data-click-sound": "on",
        onClick: () => {
          am("battery" === Qm ? `${Ky}batWhy_store` : `${Ky}rxShellHint`)
        },
        children: [nm > 0 && (0, vO.jsx)("span", {
          className: "Baf2RxPartsSize",
          children: 1 === nm ? Xm(`${Ky}rxBlocksOne`) : Xm(`${Ky}rxBlocks`, {
            blocks: String(nm)
          })
        }), 0 === xm.length ? (0, vO.jsx)("span", {
          className: "Baf2RxShopHave Ok",
          children: Xm("battery" === Qm ? `${Ky}batPartsDone` : `${Ky}rxShellDone`)
        }) : aY(xm).map((mm => {
          let [xm, Qm, am] = mm;
          const nm = function(mm) {
            const xm = YY[mm];
            if (void 0 === xm) return null;
            const [Qm, am, Xm] = nY[xm].colour.map((mm => Math.round(255 * mm)));
            return `rgb(${Qm}, ${am}, ${Xm})`
          }(xm);
          return (0, vO.jsxs)("span", {
            className: "Baf2RxChip",
            title: (0, MX.g)(Xm, xm),
            children: [(0, vO.jsx)("i", {
              className: "Baf2RxShopSwatch",
              style: null === nm ? {
                visibility: "hidden"
              } : {
                background: nm
              },
              title: Xm(`${Ky}rxShopGhost`)
            }), (0, vO.jsx)("span", {
              className: "Baf2PanelIcon Baf2RxShopIcon",
              children: (0, vO.jsx)(VX.d, {
                itemName: xm,
                amount: 0
              })
            }), (0, vO.jsx)("span", {
              className: "Baf2RxChipName",
              children: Om ? `${Qm} ${gm=(0,MX.g)(Xm,xm),gm.replace(/^(Reactor|Battery) (?=\S)/,"")}` : Qm
            }), am >= Qm ? (0, vO.jsx)("span", {
              className: "Baf2RxShopHave Ok",
              children: "\u2713"
            }) : (0, vO.jsx)("span", {
              className: "Baf2RxShopHave Short",
              children: Om ? Xm(`${Ky}rxShopShort`, {
                count: String(Qm - am)
              }) : "\u2212" + (Qm - am)
            })]
          }, xm);
          var gm
        }))]
      })
    }
    const uy = "buildAFactory2Game:";

    function Py(mm) {
      var xm, Qm, Xm, Om, nm, gm, Ym;
      let {
        store: cm,
        close: Km
      } = mm;
      const {
        t: ym
      } = (0, FX.A)(), em = un(), Fm = MK(cm), {
        explained: bm,
        explain: Vm
      } = GK("baf2RxExplained"), Dm = (0, am.useCallback)(((mm, xm) => {
        Vm(ym(mm, xm))
      }), [Vm, ym]), um = null === Fm || void 0 === Fm ? void 0 : Fm.status, Pm = !0 === (null === um || void 0 === um ? void 0 : um.baf2BatReadOnly), tm = mm => {
        um && em.send(Gm, fm(um.baf2BatAt, mm))
      }, [Jm, Am, Zm] = null !== (xm = null === Fm || void 0 === Fm ? void 0 : Fm.dims) && void 0 !== xm ? xm : [0, 0, 0], km = KY(null !== (Qm = null === Fm || void 0 === Fm ? void 0 : Fm.capacity) && void 0 !== Qm ? Qm : 0), om = !0 === (null === um || void 0 === um ? void 0 : um.baf2BatFormed), Sm = null !== (Xm = null === um || void 0 === um ? void 0 : um.baf2BatStored) && void 0 !== Xm ? Xm : 0, Tm = Math.max(1, null !== (Om = null === um || void 0 === um ? void 0 : um.baf2BatIslandCap) && void 0 !== Om ? Om : 1), rm = Math.min(100, 100 * Sm / Tm), dm = null === um || void 0 === um ? void 0 : um.baf2BatNetPerS, sm = function(mm, xm, Qm) {
        return Qm > 0 && xm >= Qm ? "full" : void 0 !== mm && mm >= .05 ? "charging" : void 0 !== mm && mm <= -.05 && xm > 0 ? "draining" : "steady"
      }(dm, Sm, null !== (nm = null === um || void 0 === um ? void 0 : um.baf2BatIslandCap) && void 0 !== nm ? nm : 0), hm = null !== (gm = null === um || void 0 === um ? void 0 : um.baf2BatMadePerS) && void 0 !== gm ? gm : 0, Um = null !== (Ym = null === um || void 0 === um ? void 0 : um.baf2BatUsedPerS) && void 0 !== Ym ? Ym : 0;
      let Nm, wm = {},
        Im = "info";
      if (um)
        if (om) "charging" === sm ? (Nm = `${uy}batLine_charging`, wm = {
          time: gO(ym, (Tm - Sm) / Math.max(.05, null !== dm && void 0 !== dm ? dm : 0))
        }, Im = "ok") : "draining" === sm ? (Nm = `${uy}batLine_draining`, wm = {
          time: gO(ym, Sm / Math.max(.05, -(null !== dm && void 0 !== dm ? dm : 0)))
        }, Im = "warn") : Nm = "full" === sm ? `${uy}batLine_full` : Sm <= 0 && Um > 0 ? `${uy}batLine_empty` : `${uy}batLine_steady`;
        else {
          var Em;
          const mm = Yy({
            left: um.baf2BatNeed.reduce(((mm, xm) => {
              let [, Qm] = xm;
              return mm + Qm
            }), 0),
            bad: um.baf2BatBad,
            rods: 1,
            canFill: !0 === um.baf2BatCanFill,
            melted: !1
          });
          Nm = mm.key, wm = {
            count: String(null !== (Em = mm.params.count) && void 0 !== Em ? Em : 0)
          }, Im = mm.tone
        }
      else Nm = `${uy}batLine_steady`;
      const Bm = Math.max(hm, Um, 1);
      return (0, vO.jsx)(On.e, {
        close: Km,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, vO.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel Baf2BatPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2BatTitle",
          children: [(0, vO.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, vO.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, vO.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, vO.jsx)(VX.d, {
                  itemName: "Battery Cell",
                  amount: 0
                })
              }), (0, vO.jsxs)("div", {
                children: [(0, vO.jsx)("h2", {
                  id: "baf2BatTitle",
                  children: ym(`${uy}batTitle`)
                }), um && (0, vO.jsxs)("p", {
                  className: cX()("Baf2RxSubtitle", {
                    good: om && "charging" === sm,
                    warn: om && "draining" === sm
                  }),
                  children: [Jm, "\xd7", Am, "\xd7", Zm, " \xb7 ", ym(om ? `${uy}batState_${sm}` : `${uy}rxSubPlanShort`)]
                })]
              })]
            }), (0, vO.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [um && !Pm && (0, vO.jsx)(iK, {
                kind: "battery",
                cap: om ? km : void 0,
                busy: null === Fm || void 0 === Fm ? void 0 : Fm.busy.has("apart"),
                apart: () => {
                  cm.tap("apart", (() => {
                    tm("apart")
                  }))
                }
              }), (0, vO.jsx)(nn.h, {
                onClick: Km
              })]
            })]
          }), Fm && um && (0, vO.jsxs)("div", {
            className: "Baf2RxBody",
            children: [(0, vO.jsxs)("div", {
              className: cX()("Baf2RxFlow Baf2BatFlow", {
                Plan: !om
              }),
              children: [(0, vO.jsx)(rK, {
                kind: "Power",
                label: ym(`${uy}batMade`),
                number: om ? `\u26a1 ${KY(hm)}/s` : "\u2014",
                note: ym(`${uy}batMadeNote`),
                share: om ? hm / Bm : void 0,
                onExplain: () => {
                  Dm(`${uy}batWhy_made`)
                }
              }), (0, vO.jsx)(dK, {
                kind: "Power",
                step: om ? Xy(hm, Bm) : 0,
                planned: !om
              }), (0, vO.jsxs)("div", {
                className: "Baf2RxCore Baf2BatCore",
                "data-click-sound": "on",
                onClick: () => {
                  Dm(`${uy}batWhy_store`)
                },
                children: [(0, vO.jsx)(sK, {
                  max: 100,
                  bands: [{
                    upTo: om ? rm : 0,
                    kind: "Store"
                  }, {
                    upTo: 100,
                    kind: "Empty"
                  }],
                  ticks: [],
                  now: null
                }), (0, vO.jsxs)("span", {
                  className: "Baf2BatText",
                  children: [(0, vO.jsx)("b", {
                    className: "Baf2BatStored",
                    children: om ? ym(`${uy}batStoredOf`, {
                      amount: KY(Sm),
                      cap: KY(um.baf2BatIslandCap)
                    }) : ym(`${uy}batWillHold`, {
                      cap: km
                    })
                  }), (0, vO.jsx)("span", {
                    children: ym(`${uy}batAdds`, {
                      cap: km
                    })
                  }), om && (0, vO.jsx)("small", {
                    children: ym(`${uy}batBreakNote`, {
                      cap: km
                    })
                  })]
                })]
              }), (0, vO.jsx)(dK, {
                kind: "Power",
                step: om ? Xy(Um, Bm) : 0,
                planned: !om
              }), (0, vO.jsx)(rK, {
                kind: "Power",
                label: ym(`${uy}batUsed`),
                number: om ? `\u26a1 ${KY(Um)}/s` : "\u2014",
                note: ym(`${uy}batUsedNote`),
                share: om ? Um / Bm : void 0,
                onExplain: () => {
                  Dm(`${uy}batWhy_used`)
                }
              })]
            }), (0, vO.jsx)(fK, {
              text: ym(Nm, wm),
              tone: Im,
              explained: bm
            }), Pm ? (0, vO.jsx)("p", {
              className: "Baf2RxHint Baf2RxNotYours",
              children: ym(`${uy}rxNotYours`)
            }) : !om && (0, vO.jsxs)(vO.Fragment, {
              children: [(0, vO.jsxs)("div", {
                className: "Baf2RxCtl Baf2RxBuild",
                children: [(0, vO.jsx)(qK, {
                  kind: "battery",
                  dims: Fm.dims,
                  cap: um.baf2BatSizeCap,
                  disabled: !1,
                  compact: !0,
                  resize: mm => {
                    cm.resize(mm)
                  }
                }), (0, vO.jsx)(zK, {
                  on: Fm.guide,
                  label: ym(`${uy}rxGuide`),
                  toggle: () => {
                    cm.toggleGuide()
                  }
                }), um.baf2BatCanFill && (0, vO.jsx)(nn.l, {
                  disabled: !XY("battery", um.baf2BatNeed) || Fm.busy.has("fill"),
                  onClick: () => {
                    cm.tap("fill", (() => {
                      tm("fill")
                    }))
                  },
                  children: ym(`${uy}rxFill`)
                })]
              }), (0, vO.jsx)(Dy, {
                need: um.baf2BatNeed,
                kind: "battery",
                explain: Dm
              })]
            })]
          })]
        })
      })
    }
    const ty = "buildAFactory2Game:",
      Jy = ["#4d7a12", "#6a9e1a", "#8cc42a", "#acdf3c", "#d2ff63"];

    function Ay(mm, xm) {
      return mm === Ng ? null : xm ? "#4a4440" : mm < Ig ? Jy[mm - wg] : mm === Ig ? "#3fd0f0" : mm === Eg ? "#2c3e4c" : "#55585e"
    }

    function Zy(mm) {
      let {
        inner: xm,
        looks: Qm,
        layer: am,
        setLayer: Xm,
        glow: Om,
        melted: nm,
        explain: gm
      } = mm;
      const {
        t: Ym
      } = (0, FX.A)(), [cm, Km, ym] = xm, em = Math.max(0, Math.min(Km - 1, am)), Fm = [];
      for (let Vm = 0; Vm < ym; Vm++)
        for (let mm = 0; mm < cm; mm++) {
          var bm;
          const xm = null !== (bm = Qm[(em * ym + Vm) * cm + mm]) && void 0 !== bm ? bm : Ng,
            am = Ay(xm, nm),
            Xm = xm >= wg && xm < Ig;
          Fm.push(null === am ? (0, vO.jsx)("circle", {
            cx: mm + .5,
            cy: Vm + .5,
            r: .08,
            className: "Baf2RxMapAir"
          }, `${mm},${Vm}`) : (0, vO.jsx)("rect", {
            x: mm + .06,
            y: Vm + .06,
            width: .88,
            height: .88,
            fill: am,
            opacity: Xm && !nm ? .5 + .5 * Om : 1,
            "data-click-sound": "on",
            onClick: mm => {
              mm.stopPropagation();
              const Qm = cy(xm);
              gm(Qm.key, Qm.params)
            }
          }, `${mm},${Vm}`))
        }
      return (0, vO.jsxs)("div", {
        className: "Baf2RxMap",
        children: [(0, vO.jsx)("svg", {
          className: cX()("Baf2RxMapGrid", {
            Melted: nm
          }),
          "data-click-sound": "on",
          viewBox: `0 0 ${Math.max(1,cm)} ${Math.max(1,ym)}`,
          shapeRendering: "crispEdges",
          role: "img",
          "aria-label": Ym(`${ty}rxWhy_core`),
          onClick: () => {
            gm(`${ty}rxWhy_core`, {})
          },
          children: Fm
        }), Km > 1 && (0, vO.jsxs)("div", {
          className: "Baf2RxLayers",
          children: [(0, vO.jsx)("button", {
            type: "button",
            "aria-label": Ym(`${ty}rxLayerDown`),
            disabled: em <= 0,
            onClick: () => {
              Xm(em - 1)
            },
            children: "\u25bc"
          }), (0, vO.jsxs)("span", {
            children: [(0, vO.jsx)("span", {
              className: "HideNarrow",
              children: Ym(`${ty}rxLayer`, {
                n: String(em + 1),
                of: String(Km)
              })
            }), (0, vO.jsx)("span", {
              className: "ShowNarrow",
              children: Ym(`${ty}rxLayerShort`, {
                n: String(em + 1),
                of: String(Km)
              })
            })]
          }), (0, vO.jsx)("button", {
            type: "button",
            "aria-label": Ym(`${ty}rxLayerUp`),
            disabled: em >= Km - 1,
            onClick: () => {
              Xm(em + 1)
            },
            children: "\u25b2"
          })]
        })]
      })
    }
    const ky = "buildAFactory2Game:",
      oy = [{
        upTo: 50,
        kind: "cold"
      }, {
        upTo: Sg,
        kind: "warm"
      }, {
        upTo: 100,
        kind: "hot"
      }, {
        upTo: Rg,
        kind: "red"
      }],
      Sy = [50, Sg, 100];

    function Ty(mm) {
      let {
        stats: xm,
        t: Qm,
        explain: am
      } = mm;
      const Xm = lg(xm),
        Om = Math.max(1, xm.fuelHeat, xm.cooling, xm.size),
        nm = [
          ["fuel", `${ky}rxBarRods`, xm.fuelHeat],
          ["cooling", `${ky}rxBarCooling`, xm.cooling],
          ["size", `${ky}rxBarSize`, xm.size]
        ];
      return (0, vO.jsxs)("button", {
        type: "button",
        className: "Baf2RxMost",
        onClick: () => {
          am(`${ky}rxWhy_bars`)
        },
        children: [(0, vO.jsx)("span", {
          className: "Baf2RxMostLine",
          children: Qm(`${ky}rxMost`, {
            amount: KY(Math.min(xm.fuelHeat, xm.cooling, xm.size))
          })
        }), (0, vO.jsx)("span", {
          className: "Baf2RxMostBars",
          children: nm.map((mm => {
            let [xm, am, nm] = mm;
            return (0, vO.jsxs)("span", {
              className: cX()("Baf2RxMostBar", xm, {
                Low: xm === Xm
              }),
              children: [(0, vO.jsx)("small", {
                children: Qm(am)
              }), (0, vO.jsx)("i", {
                children: (0, vO.jsx)("b", {
                  style: {
                    width: 100 * nm / Om + "%"
                  }
                })
              })]
            }, xm)
          }))
        })]
      })
    }

    function ry(mm) {
      var xm;
      let {
        view: Qm,
        heat: Xm,
        settle: Om,
        settleLine: nm,
        settleBad: gm,
        explain: Ym
      } = mm;
      const {
        t: cm
      } = (0, FX.A)(), {
        status: Km
      } = Qm, ym = Km.baf2RxAt.join(","), [em, Fm] = (0, am.useState)((() => vy(Qm.inner)));
      (0, am.useEffect)((() => {
        Fm(vy(Qm.inner))
      }), [ym, Qm.inner[1]]);
      const bm = null !== (xm = Qm.plan) && void 0 !== xm ? xm : mY(Km),
        Vm = Qm.plan ? Qm.plan.powerPerUnit : Km.baf2RxStats[8],
        Dm = null === Xm ? null : "alarm" === (um = Cg(Km)) ? "red" : "hot" === um ? "hot" : "warm" === um ? "warm" : "cold";
      var um;
      const Pm = !Km.baf2RxFormed && function(mm, xm) {
          return 0 !== (mm.baf2RxFlags & xm)
        }(Km, Nm),
        tm = Km.baf2RxDamage,
        Jm = Km.baf2RxDamageTrend;
      return (0, vO.jsxs)("div", {
        className: cX()("Baf2RxCore", null !== Dm && void 0 !== Dm ? Dm : "plan"),
        children: [(0, vO.jsxs)("div", {
          className: "Baf2RxCoreTop",
          children: [(0, vO.jsx)(Zy, {
            inner: Qm.inner,
            looks: Qm.looks,
            layer: em,
            setLayer: Fm,
            glow: Km.baf2RxFormed ? Km.baf2RxThrottle / 100 : 1,
            melted: Pm,
            explain: Ym
          }), (0, vO.jsxs)("button", {
            type: "button",
            className: "Baf2RxHeatText",
            onClick: () => {
              Ym(`${ky}rxWhy_heat`)
            },
            children: [null !== Xm ? (0, vO.jsxs)(vO.Fragment, {
              children: [(0, vO.jsx)("b", {
                children: cm(`${ky}rxHeatPct`, {
                  pct: String(Xm)
                })
              }), (0, vO.jsx)("span", {
                className: cX()("Baf2RxBand", Dm),
                children: cm(`${ky}rxBand_${Dm}`)
              })]
            }) : (0, vO.jsx)("b", {
              children: cm(`${ky}rxHeat`)
            }), null !== nm && (0, vO.jsx)("span", {
              className: cX()("Baf2RxSettle", {
                Bad: gm
              }),
              children: nm
            }), tm >= 1 && (0, vO.jsxs)("span", {
              className: cX()("Baf2RxDamage", Jm),
              children: [cm(`${ky}rxDamageLine`, {
                pct: String(tm)
              }), " \xb7 ", cm(`${ky}rxDamage_${Jm}`), (0, vO.jsx)("i", {
                children: (0, vO.jsx)("b", {
                  style: {
                    width: `${Math.min(100,tm)}%`
                  }
                })
              })]
            })]
          }), (0, vO.jsx)(sK, {
            max: Rg,
            bands: oy,
            ticks: Sy,
            now: Xm,
            settle: Om,
            settleTone: gm ? "bad" : null,
            onExplain: () => {
              Ym(`${ky}rxWhy_heat`)
            }
          })]
        }), (0, vO.jsx)(Ty, {
          stats: bm,
          t: cm,
          explain: Ym
        }), Vm > 0 && (0, vO.jsx)("button", {
          type: "button",
          className: "Baf2RxPerPellet",
          onClick: () => {
            Ym(`${ky}rxWhy_perPellet`)
          },
          children: cm(`${ky}rxPerPellet`, {
            amount: KY(Vm)
          })
        })]
      })
    }

    function dy(mm, xm) {
      var Qm;
      if (!mm.baf2RxStore) return {
        note: xm(`${ky}rxUpTo`, {
          amount: KY(mm.baf2RxMaxNow)
        }),
        share: void 0
      };
      const [am, Xm] = mm.baf2RxStore, Om = Xm > 0 ? am / Xm : 0, nm = String(Math.floor(100 * Om)), gm = null !== (Qm = mm.baf2RxStoreNetPerS) && void 0 !== Qm ? Qm : 0, Ym = function(mm) {
        var xm, Qm;
        const [am, Xm] = null !== (xm = mm.baf2RxStore) && void 0 !== xm ? xm : [0, 0], Om = null !== (Qm = mm.baf2RxStoreNetPerS) && void 0 !== Qm ? Qm : 0;
        return Xm > 0 && am >= Xm - 1 ? "running" === mm.baf2RxState ? `${LK}rxStoreFull` : `${LK}rxStoreFullOnly` : Om > .05 ? `${LK}rxStoreLine` : Om < -.05 ? "running" === mm.baf2RxState ? `${LK}rxStoreUsesMore` : `${LK}rxStoreDraining` : `${LK}rxStorePct`
      }(mm);
      return {
        note: xm(Ym, Ym === `${ky}rxStoreLine` ? {
          pct: nm,
          time: gO(xm, (Xm - am) / gm)
        } : {
          pct: nm
        }),
        share: Om
      }
    }

    function sy(mm) {
      let {
        view: xm,
        explain: Qm,
        preview: am
      } = mm;
      const {
        t: Xm
      } = (0, FX.A)(), {
        status: Om
      } = xm, nm = Gg(hg(...xm.dims)), gm = ay(Om), Ym = Math.min(Math.round(Om.baf2RxFuel), nm.fuel), cm = "running" === Om.baf2RxState, Km = cm ? Xy(Om.baf2RxOut, Om.baf2RxMaxNow) : 0, ym = function(mm, xm, Qm) {
        const am = my(mm),
          Xm = "cryo" === am.ly,
          Om = Qm ? Qm.coolantSecs : am.pct >= 100 && mm.baf2RxOut >= 1 ? Qy(mm, mm.baf2RxThrottle).coolantSecs : null;
        let nm, gm = !1;
        if (am.pct < 100) {
          const Qm = 1 === am.makersShort,
            Om = !Xm && mm.baf2RxCryoOpen ? "OrCryo" : "";
          nm = am.makersShort > 0 ? xm(Xm ? `${ky}rxCryoAddMixer${Qm?"":"s"}` : `${ky}rxWaterAddCondenser${Qm?"":"s"}${Om}`, {
            count: String(am.makersShort)
          }) : xm(`${ky}rxWaterNeeds`, {
            rate: jK(am.needPerS)
          })
        } else if (null !== Om) nm = xm(`${ky}rxWaterRunsOut`, {
          time: gO(xm, Om)
        });
        else if (am.waterBeside > 0) nm = xm(`${ky}rxCryoPlusWater`, {
          rate: jK(am.waterBeside)
        });
        else {
          const mm = function(mm) {
            return mm.inPerS <= 0 ? "rxWaterNoSupply" : mm.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
          }(am);
          gm = "rxWaterNoSupply" === mm, nm = xm(`${ky}${mm}`, {
            amount: KY(am.stored)
          })
        }
        return {
          kind: Xm ? "Cryo" : "Water",
          label: xm(Xm ? `${ky}rxCryo` : `${ky}rxWater`),
          number: `${jK(am.usePerS)}/s`,
          preview: Qm ? `${jK(Qm.coolPerS)}/s` : null,
          note: nm,
          tone: "noWater" === mm.baf2RxState ? "danger" : gm ? "warn" : (Ym = am.pct, cm = Om, Ym < 100 ? "danger" : null === cm ? null : cm < 300 ? "danger" : "warn"),
          share: am.pct / 100,
          why: Xm ? `${ky}rxWhy_cryo` : `${ky}rxWhy_water`,
          short: am.pct < 100
        };
        var Ym, cm
      }(Om, Xm, am), em = OY(Om, nm.waste, gm), Fm = dy(Om, Xm), bm = Qy(Om, Om.baf2RxTarget), Vm = cm && Math.abs(bm.settle - Om.baf2RxHeat) >= 3, Dm = am ? am.pelletsPerMin / 60 : null;
      return (0, vO.jsxs)("div", {
        className: "Baf2RxFlow",
        children: [(0, vO.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, vO.jsx)(rK, {
            kind: "Fuel",
            label: Xm(`${ky}rxFuel`),
            number: String(Ym),
            preview: null !== Dm && Dm > 0 && Om.baf2RxFuel > 0 ? gO(Xm, Om.baf2RxFuel / Dm) : null,
            note: Om.baf2RxFuel <= 0 ? Xm(`${ky}rxFuelEmpty`) : gm > 0 ? Xm(`${ky}rxFuelLeft`, {
              time: gO(Xm, Om.baf2RxFuel / gm)
            }) : Xm(1 === Ym ? `${ky}rxFuelPellet` : `${ky}rxFuelPellets`),
            tone: "noFuel" === Om.baf2RxState ? "danger" : Om.baf2RxFuel < 2 ? "warn" : null,
            share: Om.baf2RxFuel / nm.fuel,
            onExplain: () => {
              Qm(`${ky}rxWhy_fuel`)
            }
          }), (0, vO.jsx)(rK, {
            kind: ym.kind,
            label: ym.label,
            number: ym.number,
            preview: ym.preview,
            note: ym.note,
            tone: ym.tone,
            share: ym.share,
            onExplain: () => {
              Qm(ym.why)
            }
          })]
        }), (0, vO.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, vO.jsx)(dK, {
            kind: "Fuel",
            step: Km,
            short: "noFuel" === Om.baf2RxState
          }), (0, vO.jsx)(dK, {
            kind: ym.kind,
            step: Km,
            short: ym.short || "noWater" === Om.baf2RxState
          })]
        }), (0, vO.jsx)(ry, {
          view: xm,
          heat: Om.baf2RxHeat,
          settle: Math.min(Rg, bm.settle),
          settleLine: Vm ? Xm(`${ky}rxHeatSettles`, {
            pct: String(Math.round(bm.settle)),
            time: gO(Xm, bm.settleS)
          }) : null,
          settleBad: bm.settle > 100,
          explain: Qm
        }), (0, vO.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, vO.jsx)(dK, {
            kind: "Power",
            step: Km
          }), (0, vO.jsx)(dK, {
            kind: "Waste",
            step: cm && Om.baf2RxFuel - Om.baf2RxPu > 0 ? Km : 0,
            short: em.full
          })]
        }), (0, vO.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, vO.jsx)(rK, {
            kind: "Power",
            label: Xm(`${ky}rxPowerOut`),
            number: `\u26a1 ${KY(Om.baf2RxOut)}/s`,
            preview: am ? KY(am.out) : null,
            note: Fm.note,
            share: Fm.share,
            onExplain: () => {
              Qm(`${ky}rxWhy_power`)
            }
          }), (0, vO.jsx)(rK, {
            kind: "Waste",
            label: Xm(`${ky}rxWaste`),
            number: `${Math.floor(Om.baf2RxWaste)}/${nm.waste}`,
            note: em.full ? Xm(`${ky}rxWasteFull`) : null !== em.fullInS ? Xm(`${ky}rxWasteFullIn`, {
              time: gO(Xm, em.fullInS)
            }) : Xm(`${ky}rxWasteSpent`),
            tone: "wasteFull" === Om.baf2RxState ? "danger" : em.full ? "warn" : null,
            share: Om.baf2RxWaste / nm.waste,
            onExplain: () => {
              Qm(`${ky}rxWhy_waste`)
            }
          })]
        })]
      })
    }

    function Gy(mm) {
      let {
        view: xm,
        explain: Qm
      } = mm;
      const {
        t: am
      } = (0, FX.A)(), Xm = xm.plan;
      if (!Xm) return null;
      const Om = Xm.fuelHeat <= 0 ? null : Xm.cooling > 0 ? Math.min(Rg, 100 * Xm.fuelHeat / Xm.cooling) : Rg,
        nm = am(`${ky}rxPlanAtFull`);
      return (0, vO.jsxs)("div", {
        className: "Baf2RxFlow Plan",
        children: [(0, vO.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, vO.jsx)(rK, {
            kind: "Fuel",
            label: am(`${ky}rxFuel`),
            number: am(`${ky}rxPlanPerMin`, {
              amount: yY(Xm.pelletsPerMin)
            }),
            note: am(`${ky}rxPlanPellets`),
            onExplain: () => {
              Qm(`${ky}rxWhy_fuel`)
            }
          }), (0, vO.jsx)(rK, {
            kind: "Water",
            label: am(`${ky}rxWater`),
            number: `${jK(Xm.waterPerS)}/s`,
            note: xm.status.baf2RxCryoOpen && Xm.waterPerS > 0 ? am(`${ky}rxPlanOrCryo`, {
              rate: jK(qg(Xm, nx.f) * nx.m)
            }) : nm,
            onExplain: () => {
              Qm(`${ky}rxWhy_water`)
            }
          })]
        }), (0, vO.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, vO.jsx)(dK, {
            kind: "Fuel",
            step: 0,
            planned: !0
          }), (0, vO.jsx)(dK, {
            kind: "Water",
            step: 0,
            planned: !0
          })]
        }), (0, vO.jsx)(ry, {
          view: xm,
          heat: null,
          settle: Om,
          settleLine: null === Om ? null : am(`${ky}rxPlanHeat`, {
            pct: String(Math.round(Om))
          }),
          settleBad: null !== Om && Om > 100,
          explain: Qm
        }), (0, vO.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, vO.jsx)(dK, {
            kind: "Power",
            step: 0,
            planned: !0
          }), (0, vO.jsx)(dK, {
            kind: "Waste",
            step: 0,
            planned: !0
          })]
        }), (0, vO.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, vO.jsx)(rK, {
            kind: "Power",
            label: am(`${ky}rxPowerOut`),
            number: `\u26a1 ${KY(Xm.max)}/s`,
            note: nm,
            onExplain: () => {
              Qm(`${ky}rxWhy_power`)
            }
          }), (0, vO.jsx)(rK, {
            kind: "Waste",
            label: am(`${ky}rxWaste`),
            number: am(`${ky}rxPlanPerMin`, {
              amount: yY(Xm.pelletsPerMin)
            }),
            note: am(`${ky}rxWasteSpent`),
            onExplain: () => {
              Qm(`${ky}rxWhy_waste`)
            }
          })]
        })]
      })
    }
    const fy = "buildAFactory2Game:";

    function hy(mm, xm) {
      return 0 !== (mm.baf2RxFlags & xm)
    }

    function Uy(mm) {
      var xm, Qm;
      let {
        store: Xm,
        close: Om
      } = mm;
      const {
        t: nm
      } = (0, FX.A)(), gm = MK(Xm), {
        explained: Ym,
        hinting: cm,
        explain: Km,
        explainOnce: ym
      } = GK("baf2RxExplained"), em = (0, am.useCallback)(((mm, xm) => {
        Km(nm(mm, xm))
      }), [Km, nm]), Fm = (0, am.useCallback)(((mm, xm) => {
        ym(mm, nm(mm, xm))
      }), [ym, nm]), [bm, Vm] = (0, am.useState)(!1), [Dm, um] = (0, am.useState)(!1), Pm = null === gm || void 0 === gm ? void 0 : gm.status, tm = null === Pm || void 0 === Pm ? void 0 : Pm.baf2RxAt.join(","), Jm = !0 === (null === Pm || void 0 === Pm ? void 0 : Pm.baf2RxFormed);
      (0, am.useEffect)((() => {
        um(!1), Vm(!1)
      }), [tm, Jm]), (0, am.useEffect)((() => () => {
        Xm.closed()
      }), [Xm]);
      const Am = void 0 !== Pm && hy(Pm, Em),
        Zm = Pm ? Jm ? Cg(Pm) : null !== gm && void 0 !== gm && gm.plan ? function(mm, xm) {
          if (mm <= 0) return "off";
          if (xm <= 0) return "alarm";
          const Qm = 100 * mm / xm;
          return Qm < 50 ? "calm" : Qm < Mg ? "warm" : Qm <= 100 ? "hot" : "alarm"
        }(gm.plan.fuelHeat, gm.plan.cooling) : "off" : "off",
        km = Pm ? Hg(Pm) : null,
        om = gm ? Jm ? gy(gm.status) : function(mm) {
          var xm, Qm;
          const {
            status: am
          } = mm;
          return Yy({
            left: am.baf2RxNeed.reduce(((mm, xm) => {
              let [, Qm] = xm;
              return mm + Qm
            }), 0),
            bad: am.baf2RxBad,
            rods: null !== (xm = null === (Qm = mm.plan) || void 0 === Qm ? void 0 : Qm.rods) && void 0 !== xm ? xm : 0,
            canFill: hy(am, wm),
            melted: hy(am, Nm),
            idle: mm.looks.reduce(((mm, xm) => mm + (xm === Eg ? 1 : 0)), 0)
          })
        }(gm) : null,
        Sm = cm && null !== om && ("ok" === om.tone || "info" === om.tone),
        Tm = Pm ? function(mm) {
          const xm = 0 !== (mm.baf2RxFlags & hm),
            Qm = mm.baf2RxHeat < rg;
          return 0 !== (mm.baf2RxFlags & Nm) || Qm && (xm || !mm.baf2RxFormed) ? null : mm.baf2RxFormed && !xm ? {
            key: `${Lg}rxApartScram`,
            params: {}
          } : {
            key: `${Lg}rxApartCooling`,
            params: {
              pct: String(rg)
            }
          }
        }(Pm) : null,
        [rm, dm, sm] = null !== (xm = null === gm || void 0 === gm ? void 0 : gm.dims) && void 0 !== xm ? xm : [0, 0, 0],
        Gm = `${rm}\xd7${dm}\xd7${sm}`;
      return (0, vO.jsx)(On.e, {
        close: Om,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, vO.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2RxTitle",
          children: [(0, vO.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, vO.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, vO.jsx)(WK, {
                mood: Zm
              }), (0, vO.jsxs)("div", {
                children: [(0, vO.jsx)("h2", {
                  id: "baf2RxTitle",
                  children: nm(`${fy}rxTitle`)
                }), gm && (0, vO.jsxs)("p", {
                  className: cX()("Baf2RxSubtitle", Jm && (null === km || void 0 === km ? void 0 : km.tone)),
                  children: [Jm && !Am ? (0, vO.jsxs)("button", {
                    type: "button",
                    className: "Baf2RxSizeButton",
                    "aria-label": nm(`${fy}rxChangeSize`),
                    onClick: () => {
                      if (!Pm) return;
                      const mm = hy(Pm, hm);
                      var xm;
                      (xm = {
                        scram: mm,
                        heat: Pm.baf2RxHeat
                      }).scram && xm.heat < rg ? Vm(!0) : em(mm ? `${fy}rxResizeCooling` : `${fy}rxResizeHot`, {
                        pct: String(rg)
                      })
                    },
                    children: [Gm, " \u270e"]
                  }) : Gm, " \xb7 ", nm(Jm ? null !== (Qm = null === km || void 0 === km ? void 0 : km.label) && void 0 !== Qm ? Qm : `${fy}rxState_running` : `${fy}rxSubPlanShort`)]
                })]
              })]
            }), (0, vO.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [gm && !Am && (0, vO.jsx)(iK, {
                kind: "reactor",
                busy: gm.busy.has("apart"),
                whyNot: Tm ? () => {
                  em(Tm.key, Tm.params)
                } : null,
                apart: () => {
                  Xm.tap("apart", (() => {
                    Xm.send("apart")
                  }))
                }
              }), (0, vO.jsx)(nn.h, {
                onClick: Om
              })]
            })]
          }), gm && om && (0, vO.jsxs)("div", {
            className: "Baf2RxBody",
            children: [Jm ? (0, vO.jsx)(sy, {
              view: gm,
              explain: em,
              preview: xy(gm.status)
            }) : (0, vO.jsx)(Gy, {
              view: gm,
              explain: em
            }), (0, vO.jsx)(fK, {
              text: Sm ? `${Oy(nm,om)} ${nm(`${fy}rxTapHint`)}` : Oy(nm, om),
              tone: om.tone,
              explained: Ym
            }), Am ? (0, vO.jsxs)(vO.Fragment, {
              children: [(0, vO.jsx)("p", {
                className: "Baf2RxHint Baf2RxNotYours",
                children: nm(`${fy}rxNotYours`)
              }), (0, vO.jsx)(EK, {
                status: gm.status,
                store: Xm,
                readOnly: !0
              })]
            }) : Jm && !Dm ? (0, vO.jsxs)(vO.Fragment, {
              children: [(0, vO.jsx)(by, {
                view: gm,
                store: Xm,
                explain: em,
                explainOnce: Fm
              }), void 0 !== gm.status.baf2RxLayout && NK(gm.status) && (0, vO.jsxs)("div", {
                className: "Baf2RxLayoutRow",
                children: [(0, vO.jsx)(EK, {
                  status: gm.status,
                  store: Xm,
                  readOnly: !1,
                  bare: !0
                }), (0, vO.jsx)(IK, {
                  status: gm.status,
                  store: Xm,
                  busy: gm.busy.has("fill")
                })]
              })]
            }) : (0, vO.jsxs)(vO.Fragment, {
              children: [(0, vO.jsx)(Vy, {
                view: gm,
                store: Xm,
                keepSize: Jm ? () => {
                  um(!1)
                } : void 0
              }), QY(gm.dims, gm.status.baf2RxDims) && (0, vO.jsx)(Dy, {
                need: gm.status.baf2RxNeed,
                explain: em
              }), (0, vO.jsx)(EK, {
                status: gm.status,
                store: Xm,
                readOnly: !1
              })]
            }), bm && (0, vO.jsx)(lK, {
              id: "baf2ResizeTitle",
              title: `${fy}rxResizeConfirmTitle`,
              body: `${fy}rxResizeConfirmBody`,
              yes: `${fy}rxChangeSize`,
              cancel: () => {
                Vm(!1)
              },
              confirm: () => {
                Vm(!1), um(!0)
              }
            })]
          })]
        })
      })
    }
    class Ny {
      constructor() {
        this.view = null, this.listeners = new Set
      }
      set(mm) {
        this.view = mm;
        for (const xm of this.listeners) xm()
      }
      get() {
        return this.view
      }
      subscribe(mm) {
        return this.listeners.add(mm), () => {
          this.listeners.delete(mm)
        }
      }
    }

    function wy(mm) {
      let {
        requests: xm,
        store: Qm,
        power: Xm,
        water: Om,
        reactor: nm,
        battery: gm,
        collider: Ym,
        terminal: cm,
        quests: Km,
        tutorial: ym,
        close: em,
        leave: Fm,
        askIslands: bm,
        showCore: Vm,
        openSocial: Dm
      } = mm;
      const {
        userContext: um
      } = (0, bg.d)(), Pm = Fg.featureFlags.useSocialFeatures && um.isLoggedIn(), [tm, Jm] = (0, am.useState)((() => Qm.get()));
      (0, am.useEffect)((() => Qm.subscribe((() => {
        Jm(Qm.get())
      }))), [Qm]);
      const Am = "islands" === (null === tm || void 0 === tm ? void 0 : tm.kind) ? tm.backToCore : void 0;
      return (0, vO.jsxs)(Cn, {
        requests: xm,
        children: ["core" === (null === tm || void 0 === tm ? void 0 : tm.kind) && (0, vO.jsx)(zc, {
          view: tm.core,
          close: em,
          askIslands: bm
        }), "dropMap" === (null === tm || void 0 === tm ? void 0 : tm.kind) && (0, vO.jsx)(Hc, {
          message: tm.dropMap,
          quests: Km,
          close: em,
          leave: Fm
        }), "islands" === (null === tm || void 0 === tm ? void 0 : tm.kind) && (0, vO.jsx)(VK, {
          message: tm.islands,
          arrivedAtMs: tm.arrivedAtMs,
          close: Am ? () => {
            Vm(Am)
          } : em,
          leave: Fm,
          openSocial: Pm ? Dm : null
        }), "quests" === (null === tm || void 0 === tm ? void 0 : tm.kind) && (0, vO.jsx)(ec, {
          store: Km,
          tutorial: ym,
          close: em
        }), "transfer" === (null === tm || void 0 === tm ? void 0 : tm.kind) && (0, vO.jsx)(Uv, {
          message: tm.transfer,
          arrivedAtMs: tm.arrivedAtMs,
          close: em,
          leave: Fm
        }), "power" === (null === tm || void 0 === tm ? void 0 : tm.kind) && (0, vO.jsx)(Fn, {
          store: Xm,
          close: em
        }), "water" === (null === tm || void 0 === tm ? void 0 : tm.kind) && (0, vO.jsx)(Ln, {
          store: Om,
          close: em
        }), "reactor" === (null === tm || void 0 === tm ? void 0 : tm.kind) && (0, vO.jsx)(Uy, {
          store: nm,
          close: em
        }), "battery" === (null === tm || void 0 === tm ? void 0 : tm.kind) && (0, vO.jsx)(Py, {
          store: gm,
          close: em
        }), "collider" === (null === tm || void 0 === tm ? void 0 : tm.kind) && (0, vO.jsx)(LY, {
          store: Ym,
          close: em
        }), "terminal" === (null === tm || void 0 === tm ? void 0 : tm.kind) && (0, vO.jsx)(TK, {
          store: cm,
          close: em,
          send: mm => {
            xm.send(gx, mm)
          }
        })]
      })
    }
    var Iy = Qm(65959);

    function Ey(mm, xm) {
      return mm.distSq - xm.distSq
    }
    class By {
      constructor() {
        this.list = [], this.pool = []
      }
      add(mm, xm, Qm, am) {
        let Xm = this.pool[this.list.length];
        Xm || (Xm = {
          x: 0,
          y: 0,
          distSq: 0,
          element: xm,
          liftRem: Qm,
          dot: am
        }, this.pool.push(Xm)), Xm.x = mm.x, Xm.y = mm.y, Xm.distSq = mm.distSq, Xm.element = xm, Xm.liftRem = Qm, Xm.dot = am, this.list.push(Xm)
      }
    }
    class py {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.hud = mm, this.sizes = new WeakMap, this.observer = new ResizeObserver((mm => {
          this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          for (const xm of mm) {
            const mm = xm.borderBoxSize[0];
            "dot" !== xm.target.dataset.crowded && 0 !== mm.inlineSize && 0 !== mm.blockSize && this.sizes.set(xm.target, {
              width: mm.inlineSize,
              height: mm.blockSize
            })
          }
        })), this.remPx = 16, this.RK = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.lD = () => {
          this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
        }, window.addEventListener("resize", this.lD)
      }
      observe(mm) {
        this.observer.observe(mm)
      }
      unobserve(mm) {
        this.observer.unobserve(mm)
      }
      run(mm) {
        const xm = mm.list;
        xm.sort(Ey);
        const Qm = this.pxPerVw,
          am = this.pxPerVh;
        this.RK.length = 0, this.hud && this.RK.push(...this.hud.boxes(performance.now()));
        for (const Om of xm) {
          var Xm;
          const mm = this.sizes.get(Om.element);
          let xm = "no";
          if (mm && mm.width > 0) {
            const Xm = Om.x * Qm,
              nm = Om.y * am - Om.liftRem * this.remPx;
            this.fit(Xm, nm, mm.width, mm.height) || (xm = Om.dot && this.fit(Xm, nm, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
          }(null !== (Xm = Om.element.dataset.crowded) && void 0 !== Xm ? Xm : "no") !== xm && ("no" === xm ? delete Om.element.dataset.crowded : Om.element.dataset.crowded = xm), "hidden" !== xm && (0, Iy.d)(Om.element, Om.x, Om.y)
        }
        xm.length = 0
      }
      fit(mm, xm, Qm, am) {
        const Xm = mm - Qm / 2,
          Om = mm + Qm / 2,
          nm = xm - am,
          gm = this.RK;
        for (let Ym = 0; Ym < gm.length; Ym += 4)
          if (Xm < gm[Ym + 1] - 2 && Om > gm[Ym] + 2 && nm < gm[Ym + 3] - 2 && xm > gm[Ym + 2] + 2) return !1;
        return gm.push(Xm, Om, nm, xm), !0
      }
      dispose() {
        this.observer.disconnect(), window.removeEventListener("resize", this.lD)
      }
    }
    const ly = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer", "LeftMenuButtons"];
    class My {
      constructor() {
        this.cards = ly.map((mm => document.getElementsByClassName(mm))), this.watched = ly.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
          this.stale = !0
        }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
      }
      boxes(mm) {
        mm - this.refreshedAt > 1e3 && (this.refreshedAt = mm, this.stale = !0);
        for (let Qm = 0; Qm < this.cards.length; Qm++) {
          var xm;
          const mm = null !== (xm = this.cards[Qm][0]) && void 0 !== xm ? xm : null;
          mm !== this.watched[Qm] && this.watch(Qm, mm)
        }
        return this.stale && (this.stale = !1, this.measure()), this.list
      }
      dispose() {
        for (let mm = 0; mm < this.watched.length; mm++) this.watch(mm, null);
        this.sizes.disconnect(), window.removeEventListener("resize", this.onChange)
      }
      measure() {
        const mm = this.list;
        mm.length = 0;
        for (const xm of this.watched) {
          if (!xm || xm.closest(".NoRoom")) continue;
          const Qm = xm.getBoundingClientRect();
          let am = Qm.top,
            Xm = Qm.bottom;
          if (xm === this.watched[0] && this.hud) {
            const mm = this.hud.getBoundingClientRect();
            am = Math.max(am, mm.top), Xm = Math.min(Xm, mm.bottom)
          }
          Qm.width > 0 && Xm > am && mm.push(Qm.left, Qm.right, am, Xm)
        }
      }
      watch(mm, xm) {
        const Qm = this.watched[mm];
        var am, Xm;
        (Qm && this.sizes.unobserve(Qm), this.watched[mm] = xm, this.stale = !0, xm && this.sizes.observe(xm), 0 === mm) && (null === (am = this.hud) || void 0 === am || am.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (Xm = null === xm || void 0 === xm ? void 0 : xm.closest(".Baf2QuestHud")) && void 0 !== Xm ? Xm : null, this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        })))
      }
    }
    var iy = Qm(65968);
    class Wy {
      constructor(mm) {
        this.onElement = mm, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
      }
      set(mm) {
        const xm = [];
        for (let Qm = 0; Qm + 4 < mm.length; Qm += 5) {
          const am = [mm[Qm], mm[Qm + 1], mm[Qm + 2]];
          xm.push({
            key: am.join(","),
            pos: am,
            status: Wa[mm[Qm + 3]],
            kind: ux[mm[Qm + 4]]
          })
        }
        this.markers = xm, this.keys = new Set(xm.map((mm => {
          let {
            key: xm
          } = mm;
          return xm
        }))), this.notify()
      }
      covers(mm) {
        return this.keys.has(mm)
      }
      get() {
        return this.markers
      }
      subscribe(mm) {
        return this.listeners.add(mm), () => {
          this.listeners.delete(mm)
        }
      }
      bind(mm) {
        let xm = this.refs.get(mm);
        return xm || (xm = xm => {
          const Qm = this.elements.get(mm);
          var am, Xm;
          Qm && (null === (am = this.onElement) || void 0 === am || am.call(this, Qm, !1));
          xm ? (this.elements.set(mm, xm), null === (Xm = this.onElement) || void 0 === Xm || Xm.call(this, xm, !0)) : (this.elements.delete(mm), this.refs.delete(mm))
        }, this.refs.set(mm, xm)), xm
      }
      onAfterRender(mm, xm, Qm) {
        for (const am of this.markers) {
          const Xm = this.elements.get(am.key);
          if (!Xm) continue;
          const Om = (0, iy.e)(Xm, mm, xm, am.pos, 1.05, 24);
          Om && Qm.add(Om, Xm, .45, !0)
        }
      }
      notify() {
        for (const mm of this.listeners) mm()
      }
    }
    const jy = {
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
    const qy = (0, am.memo)((function(mm) {
        let {
          status: xm,
          kind: Qm,
          bindRef: am
        } = mm;
        const {
          t: Xm
        } = (0, FX.A)(), Om = function(mm, xm) {
          var Qm;
          if ("noFuel" === mm) {
            var am, Xm;
            const mm = null === (am = kx[xm]) || void 0 === am || null === (Xm = am.fuels) || void 0 === Xm ? void 0 : Xm.find((mm => qx.includes(mm)));
            return null !== mm && void 0 !== mm ? mm : jy.noFuel
          }
          return void 0 !== (null === (Qm = kx[xm]) || void 0 === Qm ? void 0 : Qm.cryoMade) ? "noOutlet" === mm ? "Fluid Pipe" : "noInput" === mm ? "Biomass" : jy[mm] : jy[mm]
        }(xm, Qm);
        return (0, vO.jsxs)("div", {
          className: cX()("Baf2StallMarker", xm),
          ref: am,
          hidden: !0,
          children: [Om && (0, vO.jsx)("div", {
            className: "Baf2StallMarkerIcon",
            children: (0, vO.jsx)(VX.d, {
              itemName: Om,
              amount: 0
            })
          }), (0, vO.jsx)("span", {
            className: "Baf2StallMarkerBang",
            children: "notTaught" === xm ? "?" : "!"
          }), (0, vO.jsx)("span", {
            className: "Baf2StallMarkerTag SmallTextBold",
            children: Xm(`buildAFactory2Game:stallTag_${xm}`)
          })]
        })
      })),
      zy = (0, am.memo)((function(mm) {
        let {
          controller: xm
        } = mm;
        const [Qm, Xm] = (0, am.useState)((() => xm.get()));
        return (0, am.useEffect)((() => (Xm(xm.get()), xm.subscribe((() => {
          Xm(xm.get())
        })))), [xm]), (0, vO.jsx)("div", {
          className: "Baf2StallMarkers",
          children: Qm.map((mm => (0, vO.jsx)(qy, {
            status: mm.status,
            kind: mm.kind,
            bindRef: xm.bind(mm.key)
          }, mm.key)))
        })
      })),
      Ly = nQ.o + 150;
    class Cy {
      constructor() {
        this.offset = null, this.sampledAt = 0
      }
      sample(mm, xm) {
        const Qm = xm - mm;
        null === this.offset || Qm < this.offset ? this.offset = Qm : this.offset = Math.min(Qm, this.offset + .02 * (xm - this.sampledAt)), this.sampledAt = xm
      }
      toLocal(mm) {
        var xm;
        return mm + (null !== (xm = this.offset) && void 0 !== xm ? xm : 0) + Ly
      }
    }
    var Ry = Qm(65974);
    const Hy = 15 * Math.PI / 180,
      me = Math.SQRT2,
      xe = [4, 2];

    function Qe(mm, xm) {
      const Qm = [1 / 0, 1 / 0, 1 / 0],
        am = [-1 / 0, -1 / 0, -1 / 0];
      for (const Ym of mm)
        for (let mm = 0; mm < 3; mm++) Qm[mm] = Math.min(Qm[mm], Ym[mm]), am[mm] = Math.max(am[mm], Ym[mm]);
      const Xm = (Qm[0] + am[0]) / 2,
        Om = (Qm[1] + am[1]) / 2,
        nm = (Qm[2] + am[2]) / 2;
      let gm = 0;
      for (const Ym of mm) gm = Math.max(gm, Math.hypot(Ym[0] - Xm, Ym[1] - Om, Ym[2] - nm));
      return {
        x: Xm,
        y: Om,
        z: nm,
        r: gm + xm
      }
    }

    function ae(mm, xm, Qm) {
      const am = xm.x - mm.x,
        Xm = xm.y - mm.y,
        Om = xm.z - mm.z,
        nm = Math.sqrt(am * am + Xm * Xm + Om * Om);
      if (nm <= xm.r + 8) return 1;
      const gm = xm.r / nm,
        Ym = Math.sqrt(1 - gm * gm),
        cm = Ym < -mm.cosHalf,
        Km = (am * mm.dx + Xm * mm.dy + Om * mm.dz) / nm;
      if (!cm && Km < mm.cosHalf * Ym - mm.sinHalf * gm) return 0;
      const ym = Qm * me * mm.frameMs * mm.pxPerBlock / (nm - xm.r);
      for (let em = 0; em < xe.length; em++)
        if (ym * xe[em] <= 1) return xe[em];
      return 1
    }

    function Xe(mm, xm) {
      return {
        name: mm,
        at: xm,
        kind: null,
        slot: -1,
        hidden: !0,
        drawn: NaN
      }
    }
    const Oe = [0, 0, 0];

    function ne(mm, xm, Qm) {
      let [, am, Xm, Om, nm, gm] = xm;
      const Ym = nQ.h * (null !== nm && void 0 !== nm ? nm : 1),
        cm = [];
      for (let Fm = 0; Fm < am.length; Fm += 3) cm.push([am[Fm] + .5, am[Fm + 1] + .65, am[Fm + 2] + .5]);
      const Km = [];
      for (let Fm = 0; Fm < cm.length - 1; Fm++) {
        const [mm, xm] = [cm[Fm], cm[Fm + 1]];
        Km.push([(mm[0] + xm[0]) / 2, (mm[1] + xm[1]) / 2, (mm[2] + xm[2]) / 2])
      }
      const ym = cm.slice(1, -1),
        em = new Uint8Array(ym.length);
      for (const Fm of null !== gm && void 0 !== gm ? gm : []) em[Fm >> 1] |= 1 & Fm ? 2 : 1;
      return {
        island: mm,
        length: ym.length,
        loop: Om,
        cellsPerMs: Ym,
        edges: Km,
        wG: ym,
        bounds: Qe([...Km, ...ym], .3),
        changed: !0,
        culled: !1,
        hide: em,
        items: Xm.map((mm => {
          let [xm, am] = mm;
          return Xe(xm, (0, nQ.A)(xm, am, Qm, Ym).at)
        }))
      }
    }

    function ge(mm, xm) {
      const {
        items: Qm
      } = mm;
      if (0 === Qm.length) return;
      const am = mm.length / mm.cellsPerMs,
        Xm = Math.floor((xm - Qm[0].at) / am) - 1;
      if (Xm > 0)
        for (const Om of Qm) Om.at += Xm * am
    }

    function Ye(mm, xm) {
      const Qm = Math.min(Math.floor(xm), mm.length - 1),
        am = mm.hide[Qm];
      return 0 !== am && 0 !== (am & (xm - Qm < .5 ? 1 : 2))
    }

    function ve(mm, xm) {
      const Qm = Math.min(Math.floor(xm), mm.length - 1),
        am = xm - Qm,
        Xm = am < .5,
        Om = Xm ? mm.edges[Qm] : mm.wG[Qm],
        nm = Xm ? mm.wG[Qm] : mm.edges[Qm + 1],
        gm = Xm ? 2 * am : 2 * am - 1;
      Oe[0] = Om[0] + (nm[0] - Om[0]) * gm, Oe[1] = Om[1] + (nm[1] - Om[1]) * gm, Oe[2] = Om[2] + (nm[2] - Om[2]) * gm
    }
    const ce = Math.PI / 4;
    class Ke {
      constructor() {
        this.lines = new Map, this.shown = [], this.clock = new Cy, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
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
        }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.lD = () => {
          this.width = window.innerWidth, this.height = window.innerHeight
        }
      }
      onLines(mm) {
        const xm = performance.now();
        this.clock.sample(mm.baf2BeltLinesAt, xm), this.queue(mm.baf2BeltLinesAt, mm, 0, null, null, 0), this.applyDue(xm)
      }
      onMoves(mm) {
        const xm = performance.now(),
          Qm = mm.baf2BeltMovesAt;
        this.clock.sample(Qm, xm);
        for (const [am, Xm, Om, nm] of mm.baf2BeltMoveList) null === Xm ? this.queue(Qm - Om, null, am, null, null, null !== nm && void 0 !== nm ? nm : 0) : this.queue(Qm - Om, null, am, Xm, null !== nm && void 0 !== nm ? nm : null, 0);
        this.applyDue(xm)
      }
      start(mm) {
        this.pool = new Ry.d(mm, {
          scale: .3,
          yaw: ce
        }, 64), this.lD(), window.addEventListener("resize", this.lD)
      }
      onAfterRender(mm) {
        const {
          pool: xm
        } = this;
        if (!xm) return;
        const Qm = performance.now(),
          am = Qm - this.lastRenderAt;
        this.lastRenderAt = Qm, am < 100 && (this.frameMs += .1 * (am - this.frameMs));
        const Xm = Qm + this.frameMs;
        this.applyDue(Xm);
        const Om = mm.cameraPosition,
          nm = xm.follow(Om);
        this.setView(mm, Om);
        const gm = this.frame++;
        for (let Ym = 0; Ym < this.shown.length; Ym++) {
          const mm = this.shown[Ym],
            Qm = ae(this.view, mm.bounds, mm.cellsPerMs),
            am = mm.culled && 0 !== Qm;
          if (mm.culled = 0 === Qm, !nm && !mm.changed && !am && (0 === Qm || (gm + Ym) % Qm !== 0)) continue;
          mm.changed = !1, mm.loop && (ge(mm, Xm), (0, nQ.x)(mm.items, mm.length, Xm, mm.cellsPerMs));
          let Om = mm.length;
          for (let gm = 0; gm < mm.items.length; gm++) {
            const Qm = mm.items[gm],
              am = (0, nQ.C)(Qm.at, Om, Xm, mm.cellsPerMs);
            if (Om = am - nQ.r, Ye(mm, am)) {
              null === Qm.kind || Qm.hidden || (Qm.kind.hide(Qm.slot), Qm.hidden = !0);
              continue
            }
            let Ym = Qm.kind;
            if (null === Ym) {
              if (Ym = xm.kindOf(Qm.name), null === Ym) continue;
              Qm.kind = Ym, Qm.slot = Ym.take(), Qm.hidden = !0, Qm.drawn = NaN
            } else if (am === Qm.drawn && !Qm.hidden && !nm) continue;
            ve(mm, am), Ym.write(Qm.slot, Oe[0], Oe[1], Oe[2]), Qm.hidden = !1, Qm.drawn = am
          }
        }
        xm.commit()
      }
      dispose() {
        var mm;
        window.removeEventListener("resize", this.lD), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (mm = this.pool) || void 0 === mm || mm.dispose(), this.pool = null
      }
      setView(mm, xm) {
        const {
          cameraDir: Qm,
          lastDir: am
        } = this, Xm = mm.cameraDirection;
        for (let Km = 0; Km < 3; Km++) am[Km] = Qm[Km], Qm[Km] = Xm[Km];
        const Om = Qm[0] * am[0] + Qm[1] * am[1] + Qm[2] * am[2],
          nm = Number.isNaN(Om) ? 0 : Math.acos(Math.min(1, Math.max(-1, Om))),
          {
            width: gm,
            height: Ym
          } = this,
          cm = mm.tanHalfFovX;
        ! function(mm, xm, Qm, am, Xm, Om, nm) {
          let gm = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          mm.x = xm[0], mm.y = xm[1], mm.z = xm[2], mm.dx = Qm[0], mm.dy = Qm[1], mm.dz = Qm[2];
          const Ym = Math.min(Math.PI, Math.atan(Math.sqrt(am * am + Xm * Xm)) + Hy + gm);
          mm.cosHalf = Math.cos(Ym), mm.sinHalf = Math.sin(Ym), mm.pxPerBlock = Om / (2 * Xm), mm.frameMs = nm
        }(this.view, xm, Qm, cm, cm * Ym / gm, Ym * window.devicePixelRatio, this.frameMs, nm)
      }
      queue(mm, xm, Qm, am, Xm, Om) {
        const nm = Math.max(this.clock.toLocal(mm), this.lastPendingAt);
        this.lastPendingAt = nm, this.pending.push({
          at: nm,
          lines: xm,
          line: Qm,
          name: am,
          pos: Xm,
          idx: Om
        })
      }
      applyDue(mm) {
        const {
          pending: xm
        } = this;
        for (; this.pendingHead < xm.length && xm[this.pendingHead].at <= mm;) {
          const mm = xm[this.pendingHead++];
          if (mm.lines) this.applyLines(mm.lines, mm.at), mm.lines = null;
          else {
            const xm = this.lines.get(mm.line);
            xm && this.applyMove(xm, mm, mm.at)
          }
        }
        this.pendingHead === xm.length ? (xm.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > xm.length && (xm.splice(0, this.pendingHead), this.pendingHead = 0)
      }
      applyLines(mm, xm) {
        this.clearIsland(mm.baf2BeltIsland);
        for (const Qm of mm.baf2BeltLineList) this.lines.set(Qm[0], ne(mm.baf2BeltIsland, Qm, xm));
        this.shown = [...this.lines.values()]
      }
      applyMove(mm, xm, Qm) {
        let {
          name: am,
          pos: Xm,
          idx: Om
        } = xm;
        mm.changed = !0, mm.loop && (ge(mm, Qm), (0, nQ.x)(mm.items, mm.length, Qm, mm.cellsPerMs)), null !== am && null !== Xm ? (0, nQ.z)(mm.items, mm.length, Xe(am, Qm), Xm, Qm, mm.cellsPerMs) : null !== am ? mm.items.push(Xe(am, Qm)) : mm.items.length > Om && this.release((0, nQ.G)(mm.items, mm.length, Qm, mm.cellsPerMs, Om))
      }
      clearIsland(mm) {
        for (const [xm, Qm] of this.lines)
          if (Qm.island === mm) {
            for (const mm of Qm.items) this.release(mm);
            this.lines.delete(xm)
          }
      }
      release(mm) {
        null !== mm.kind && (mm.kind.release(mm.slot), mm.kind = null, mm.slot = -1, mm.hidden = !0, mm.drawn = NaN)
      }
    }
    var ye = Qm(42764),
      ee = Qm(65977);

    function Fe(mm) {
      let {
        depth: xm,
        store: Qm,
        t: Xm
      } = mm;
      const Om = function(mm) {
        const [xm, Qm] = (0, am.useState)(mm.lastPlayerY());
        return (0, Nv.d)(kX, Qm), (0, am.useEffect)((() => {
          Qm(mm.lastPlayerY())
        }), [mm]), xm
      }(Qm);
      if (null === Om) return null;
      const [nm, gm] = xm, Ym = Om > nm ? nm : null !== gm && Om < gm ? gm : null, cm = {
        y: nO(Om),
        target: null === Ym ? "" : nO(Ym)
      };
      return (0, vO.jsx)("span", {
        className: cX()("Baf2QuestDepth", {
          Reached: null === Ym
        }),
        children: Xm(`${Bv}${null===Ym?"questDepthReached":"questDepth"}`, cm)
      })
    }

    function be(mm) {
      let {
        also: xm,
        view: Qm,
        t: am
      } = mm;
      return (0, vO.jsxs)("li", {
        className: "Baf2QuestStep Baf2QuestAlso",
        children: [(0, vO.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "+"
        }), (0, vO.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, vO.jsx)("strong", {
            children: am(`${Bv}questAlsoDownHere`)
          }), (0, vO.jsx)("span", {
            className: "Baf2QuestChips",
            children: xm.map((mm => {
              let [xm, Xm, Om, nm] = mm;
              return (0, vO.jsxs)("span", {
                className: "Baf2QuestChip",
                "aria-label": am(`${Bv}questAlsoItem`, {
                  item: lv(am, Qm.itemNames[xm], xm),
                  have: String(Xm),
                  need: String(Om)
                }),
                children: [(0, vO.jsx)(Wv, {
                  item: xm
                }), (0, vO.jsx)("span", {
                  className: "Baf2QuestChipCount",
                  children: `${Xm}/${Om}`
                }), null !== nm && (0, vO.jsx)("span", {
                  className: "Baf2QuestChipDepth",
                  children: am(`${Bv}questAlsoDepth`, {
                    y: nO(nm)
                  })
                })]
              }, xm)
            }))
          })]
        })]
      })
    }

    function Ve(mm) {
      const xm = mm.firstElementChild,
        Qm = xm ? xm.scrollHeight - xm.clientHeight : 0;
      return mm.getBoundingClientRect().height + Math.max(0, Qm)
    }

    function De(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (xm.every((xm => xm.bottom <= mm))) return mm;
      let am = 0;
      for (const {
          bottom: Xm
        }
        of xm) {
        if (Xm > mm + Qm || Xm <= am) continue;
        xm.some((mm => mm.top < Xm - .5 && mm.bottom > Xm + .5)) || (am = Xm)
      }
      return am > 0 ? am : mm
    }

    function ue(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mm;
      const Qm = mm.getBoundingClientRect().top,
        am = [],
        Xm = document.createTreeWalker(xm, NodeFilter.SHOW_TEXT),
        Om = document.createRange(),
        nm = mm => {
          mm.height > 0 && am.push({
            top: mm.top - Qm,
            bottom: mm.bottom - Qm
          })
        };
      for (let cm = Xm.nextNode(); cm; cm = Xm.nextNode()) {
        var gm, Ym;
        if (null !== (gm = cm.textContent) && void 0 !== gm && gm.trim() && (null === (Ym = cm.parentElement) || void 0 === Ym || !Ym.closest(".Baf2QuestStepMark"))) {
          Om.selectNodeContents(cm);
          for (const mm of Om.getClientRects()) nm(mm)
        }
      }
      for (const cm of xm.querySelectorAll(".Baf2QuestChip, .Baf2QuestStepBar, .Baf2QuestToggle")) nm(cm.getBoundingClientRect());
      return am
    }
    var Pe = Qm(7065),
      te = Qm(7562);

    function Je(mm) {
      let {
        expanded: xm,
        inventoryOpen: Qm,
        children: Xm
      } = mm;
      const Om = (0, am.useRef)(null);
      return (0, am.useEffect)((() => {
        const mm = Om.current,
          am = null === mm || void 0 === mm ? void 0 : mm.closest(".RightElements"),
          Xm = null === mm || void 0 === mm ? void 0 : mm.firstElementChild;
        if (!mm || !am || !Xm) return;
        const nm = ".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner, .HudInfo.TopRight",
          gm = `${nm}, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory`;
        return (0, ee.b)(gm, [am, Xm], (() => {
          const Om = [...document.querySelectorAll(nm)];
          if (0 === Om.length && !(0, te.c)()) return;
          const gm = am.getBoundingClientRect(),
            Ym = 0 === Om.length ? gm.top : Math.max(...Om.map((mm => mm.getBoundingClientRect().bottom))),
            cm = Qm ? document.querySelector(".InventoryWrapper .Inventory") : null;
          if (cm) {
            const xm = parseFloat(getComputedStyle(Xm).marginLeft) + parseFloat(getComputedStyle(Xm).marginRight),
              Qm = gm.right - cm.getBoundingClientRect().right - 8 - xm;
            mm.style.setProperty("--baf2-quest-room", `${Qm}px`), mm.classList.toggle("NoRoom", Qm < 150)
          } else mm.style.removeProperty("--baf2-quest-room"), mm.classList.remove("NoRoom");
          const Km = Ym - gm.top + 8,
            ym = function(mm, xm, Qm) {
              const am = xm.getBoundingClientRect(),
                Xm = mm.getBoundingClientRect(),
                Om = (0, Pe.p)(Xm.left, Xm.right, am.top + Qm);
              if (null !== Om && Om < am.bottom) return Om - am.top;
              return am.height - (parseFloat(getComputedStyle(xm).paddingBottom) || 0)
            }(mm, am, Km) - 8,
            em = window.innerHeight / 2 - gm.top;
          mm.classList.remove("Tight");
          const Fm = Ve(Xm),
            {
              top: bm,
              maxHeight: Vm
            } = function(mm, xm, Qm, am, Xm) {
              const Om = Math.min(Qm, Math.max(0, xm - mm)),
                nm = Xm ? mm : Math.max(mm, Math.min(am - Om / 2, xm - Om));
              return {
                top: nm,
                maxHeight: Math.max(0, xm - nm)
              }
            }(Km, ym, Fm, em, (0, YO.d)());
          let Dm = Vm;
          if (!xm && Fm > Vm) {
            Dm = Fm <= Vm + 8 ? Fm : De(Vm, ue(Xm), 8);
            const xm = Xm.querySelector(".Baf2QuestTrackerBody:not(.Baf2QuestSideCard) .Baf2QuestStep.Current");
            if (xm && ue(Xm, xm).some((mm => mm.bottom > Dm))) {
              mm.classList.add("Tight");
              const xm = Ve(Xm);
              Dm = xm <= Vm + 8 ? xm : De(Vm, ue(Xm), 8)
            }
          }
          mm.style.top = `${bm}px`, mm.style.maxHeight = `${Dm}px`
        }))
      }), [Qm, xm]), (0, vO.jsx)("div", {
        ref: Om,
        className: cX()("Baf2QuestHud", {
          Expanded: xm
        }),
        children: Xm
      })
    }

    function Ae(mm) {
      let {
        amount: xm,
        t: Qm
      } = mm;
      return (0, vO.jsxs)("li", {
        className: "Baf2QuestStep Done Folded",
        children: [(0, vO.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "\u2713"
        }), (0, vO.jsx)("span", {
          className: "Baf2QuestStepBody",
          children: Qm(`${Bv}questStepsDone`, {
            amount: String(xm)
          })
        })]
      })
    }

    function Ze(mm) {
      let {
        pulse: xm
      } = mm;
      return 0 === xm ? null : (0, vO.jsx)("span", {
        className: "Baf2QuestTrackerPulse",
        "aria-hidden": "true"
      }, xm)
    }

    function ke(mm) {
      var xm;
      let {
        store: Qm
      } = mm;
      const Xm = (0, Nv.h)(ZX, Qm.get()),
        [Om, nm] = (0, am.useState)(!1),
        {
          t: gm
        } = (0, FX.A)(),
        Ym = (0, YO.f)(),
        cm = (0, gX.m)(),
        Km = "inventory" === (0, YX.B)(cm),
        ym = cm.length > 0 && !Km;
      if (! function(mm) {
          return null !== mm.name || null !== mm.side
        }(Xm) || ym || "off" === Xm.tutorial) return null;
      const em = sX(Xm.rows),
        Fm = em.filter((mm => mm.done)).length,
        bm = function(mm, xm) {
          const Qm = hX(mm);
          let am = 0;
          return mm.filter(((mm, Xm) => !!mm.justFinished || !(mm.done || Xm < Qm || am > xm) && (am++, !0)))
        }(Xm.rows, Ym ? 0 : 2),
        Vm = Ym ? bm : function(mm, xm) {
          const Qm = xm.filter((mm => !mm.justFinished));
          if (Qm.length < 2) return [...xm];
          const am = mm.indexOf(Qm[0]),
            Xm = mm.indexOf(Qm[Qm.length - 1]),
            Om = new Set(sX(mm));
          return mm.filter(((mm, Qm) => xm.includes(mm) || mm.done && Om.has(mm) && Qm > am && Qm < Xm))
        }(Xm.rows, bm),
        Dm = Om ? Xm.rows : Vm,
        um = Om || Ym ? [] : function(mm, xm) {
          const Qm = new Array(xm.length + 1).fill(0),
            am = new Set(sX(mm));
          let Xm = 0;
          for (const Om of mm) Xm < xm.length && Om === xm[Xm] ? Xm++ : Om.done && am.has(Om) && Qm[Xm]++;
          return Qm
        }(Xm.rows, Vm),
        Pm = Om || Vm.length < Xm.rows.length || null !== Xm.reward,
        tm = dX(Xm),
        Jm = tm ? gm(`${Bv}questLineComplete`) : Xm.tier ? zv(gm, Xm.tier) : gm(`${Bv}currentQuest`),
        Am = function(mm) {
          var xm, Qm;
          if (dX(mm)) return null;
          const am = null === (xm = mm.chapters) || void 0 === xm ? void 0 : xm.find((xm => {
            let [Qm] = xm;
            return Qm === mm.tier
          }));
          if (!am) return null;
          const Xm = am[1].filter((mm => !mm[4]));
          if (0 === Xm.length) return null;
          const Om = null === (Qm = mm.name) || void 0 === Qm ? void 0 : Qm[0],
            nm = mm => Xm.findIndex((xm => xm[0] === Om && (!mm || !xm[3]))),
            gm = nm(!0),
            Ym = gm >= 0 ? gm : nm(!1);
          if (Ym >= 0) return [Ym + 1, Xm.length];
          const cm = Xm.filter((mm => mm[3])).length;
          return [Math.min(cm + 1, Xm.length), Xm.length]
        }(Xm);
      return (0, vO.jsx)(ye.c, {
        placement: "topRight",
        children: (0, vO.jsx)(Je, {
          expanded: Om,
          inventoryOpen: Km,
          children: (0, vO.jsxs)("div", {
            className: "Baf2QuestTracker",
            style: pv,
            children: [null !== Xm.name && (0, vO.jsxs)("div", {
              className: "Baf2QuestTrackerBody",
              children: [(0, vO.jsx)(Ze, {
                pulse: Xm.pulse
              }), (0, vO.jsx)("div", {
                className: "Baf2QuestTrackerHead",
                children: (0, vO.jsxs)("span", {
                  className: "Baf2QuestEyebrow",
                  children: [Jm, Am && (0, vO.jsx)("span", {
                    className: "Baf2QuestPlace",
                    role: "img",
                    "aria-label": gm(`${Bv}questPlaceLabel`, {
                      n: String(Am[0]),
                      total: String(Am[1])
                    }),
                    children: gm(`${Bv}questPlace`, {
                      n: String(Am[0]),
                      total: String(Am[1])
                    })
                  }), Xm.tier && Xm.core && !tm && (0, vO.jsx)(Lv, {
                    core: Xm.core,
                    t: gm
                  })]
                })
              }), (0, vO.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: gm(`${Bv}${Xm.name[0]}`, Mv(Xm.name[1]))
              }), (em.length > 1 || Pm) && (0, vO.jsxs)("div", {
                className: "Baf2QuestStepsLine",
                children: [em.length > 1 && (0, vO.jsx)(Cv, {
                  rows: em,
                  t: gm
                }), Pm && (0, vO.jsxs)("button", {
                  type: "button",
                  className: "Baf2QuestToggle",
                  "aria-expanded": Om,
                  onClick: () => {
                    nm(!Om)
                  },
                  children: [(0, vO.jsx)("span", {
                    className: "Baf2QuestToggleCount",
                    children: gm(`${Bv}questStepsToggle`, {
                      done: String(Fm),
                      total: String(em.length)
                    })
                  }), (0, vO.jsx)("span", {
                    className: "Baf2QuestToggleChevron",
                    "aria-hidden": "true",
                    children: Om ? "\u25b4" : "\u25be"
                  })]
                })]
              }), (0, vO.jsxs)("ul", {
                className: "Baf2QuestChecklist",
                children: [Dm.map(((mm, xm) => {
                  var Om;
                  const nm = mm.current && Xm.depth;
                  return (0, vO.jsxs)(am.Fragment, {
                    children: [(null !== (Om = um[xm]) && void 0 !== Om ? Om : 0) > 0 && (0, vO.jsx)(Ae, {
                      amount: um[xm],
                      t: gm
                    }), (0, vO.jsx)(Rv, {
                      row: mm,
                      view: Xm,
                      t: gm,
                      extra: nm && (0, vO.jsx)(Fe, {
                        depth: nm,
                        store: Qm,
                        t: gm
                      })
                    })]
                  }, mm.id)
                })), (null !== (xm = um[Dm.length]) && void 0 !== xm ? xm : 0) > 0 && (0, vO.jsx)(Ae, {
                  amount: um[Dm.length],
                  t: gm
                }), Xm.also.length > 0 && (0, vO.jsx)(be, {
                  also: Xm.also,
                  view: Xm,
                  t: gm
                })]
              }), Om && Xm.reward && (0, vO.jsxs)("span", {
                className: "Baf2QuestReward",
                children: [gm(`${Bv}questReward`), (0, vO.jsx)(Wv, {
                  item: Xm.reward
                }), lv(gm, Xm.itemNames[Xm.reward], Xm.reward)]
              })]
            }), Xm.side && (0, vO.jsxs)("div", {
              className: "Baf2QuestTrackerBody Baf2QuestSideCard",
              children: [TX(Xm, Date.now()) && (0, vO.jsx)(Ze, {
                pulse: Xm.sideCameUpAt
              }), (0, vO.jsx)("span", {
                className: "Baf2QuestEyebrow",
                children: gm(`${Bv}questSide`)
              }), (0, vO.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: gm(`${Bv}${Xm.side.name[0]}`, Mv(Xm.side.name[1]))
              }), (0, vO.jsx)("ul", {
                className: "Baf2QuestChecklist",
                children: (0, vO.jsx)(Rv, {
                  row: Xm.side.row,
                  view: Xm,
                  t: gm
                })
              })]
            })]
          })
        })
      })
    }
    const oe = "baf2ToastView";
    class Se {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
        this.covered = mm, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
      }
      get() {
        return this.view
      }
      show(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.covered()) return this.covering = {
          message: mm,
          holdMs: xm
        }, void(this.coveredTimer ??= setInterval((() => {
          if (this.covered()) return;
          const mm = this.dropCovered();
          mm && this.show(mm.message, mm.holdMs)
        }), 250));
        const Qm = this.dropCovered();
        null !== Qm && (Qm.holdMs > 0 || "baf2ToastCelebrate" === Qm.message.baf2ToastStyle) && "baf2ToastCelebrate" !== mm.baf2ToastStyle && this.show(Qm.message, Qm.holdMs);
        const am = this.holdUntil - Date.now();
        if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== mm.baf2ToastStyle && am > 0) return this.pending = {
          message: mm,
          holdMs: xm
        }, void(this.pendingTimer ??= setTimeout((() => {
          this.pendingTimer = null;
          const mm = this.pending;
          this.pending = null, mm && this.present(mm.message, mm.holdMs)
        }), am));
        this.present(mm, xm)
      }
      dispose() {
        this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
      }
      present(mm, xm) {
        this.clearTimers(), this.pending = null;
        const Qm = null !== this.view && !this.view.leaving;
        this.view = {
          id: this.nextId++,
          text: mm.baf2ToastText,
          style: mm.baf2ToastStyle,
          swapped: Qm,
          leaving: !1
        }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === mm.baf2ToastStyle ? 1500 : xm), this.LK();
        const am = Math.min(8e3, Math.max(1e3, mm.baf2ToastMs));
        this.timer = setTimeout((() => {
          this.leave()
        }), am)
      }
      leave() {
        this.view && (this.view = {
          ...this.view,
          leaving: !0
        }, this.LK(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.LK()
        }), 200))
      }
      clearTimers() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      dropCovered() {
        null !== this.coveredTimer && (clearInterval(this.coveredTimer), this.coveredTimer = null);
        const mm = this.covering;
        return this.covering = null, mm
      }
      LK() {
        tX.k.LK(oe, this.view, !0)
      }
    }
    var Te = Qm(63),
      re = Qm(1929);
    const de = {
      baf2ToastInfo: "Info",
      baf2ToastWarn: "Warn",
      baf2ToastGold: "Gold",
      baf2ToastCelebrate: "Celebrate"
    };

    function se(mm) {
      let {
        store: xm
      } = mm;
      const Qm = (0, Nv.h)(oe, xm.get()),
        am = null !== (0, gX.r)(),
        Xm = Qm && (0, vO.jsxs)("div", {
          className: cX()("Baf2Toast", de[Qm.style], {
            Swapped: Qm.swapped,
            Leaving: Qm.leaving
          }),
          role: "status",
          "data-passing-over-row": "",
          children: ["baf2ToastCelebrate" === Qm.style && (0, vO.jsx)("span", {
            className: "Baf2ToastStar",
            "aria-hidden": "true",
            children: "\u2605"
          }), (0, vO.jsx)("span", {
            className: "Baf2ToastText SmallTextBold",
            children: (0, vO.jsx)(DX.b, {
              text: Qm.text
            })
          })]
        }, Qm.id);
      return am ? (0, Te.createPortal)((0, vO.jsx)("div", {
        className: "Baf2ToastAboveMenu",
        children: Xm
      }), (0, re.g)()) : (0, vO.jsx)(ye.c, {
        children: Xm
      })
    }
    const Ge = "baf2AreaView";
    class fe {
      constructor() {
        this.view = null, this.nextId = 1, this.timer = null, this.held = null
      }
      get() {
        return this.view
      }
      dropHeld() {
        this.held = null
      }
      arrive(mm, xm) {
        xm && function(mm) {
          return "home" === mm.baf2AreaPlace && void 0 !== mm.baf2AreaNameText
        }(mm) ? this.held = mm : this.show(mm)
      }
      release() {
        const mm = this.held;
        null !== mm && this.show(mm)
      }
      show(mm) {
        this.clearTimer(), this.held = null;
        const xm = void 0 === mm.baf2AreaResetMinutes ? 3800 : 5e3;
        this.view = {
          id: this.nextId++,
          area: mm,
          ms: xm
        }, this.LK(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.LK()
        }), xm)
      }
      dispose() {
        this.clearTimer(), this.held = null, this.view = null
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      LK() {
        tX.k.LK(Ge, this.view, !0)
      }
    }

    function he(mm) {
      var xm;
      let {
        store: Qm
      } = mm;
      const {
        t: am
      } = (0, FX.A)(), Xm = (0, Nv.h)(Ge, Qm.get());
      if (!Xm) return null;
      const {
        area: Om
      } = Xm, nm = Om.baf2AreaResetMinutes;
      return (0, vO.jsxs)("div", {
        className: "Baf2AreaBanner",
        "data-baf2-place": Om.baf2AreaPlace,
        style: {
          "--baf2-area-ms": `${Xm.ms}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, vO.jsx)("div", {
          className: "Baf2AreaBannerBand",
          "aria-hidden": "true"
        }), Om.baf2AreaHeading && (0, vO.jsx)("span", {
          className: "Baf2AreaBannerHeading",
          children: am(Om.baf2AreaHeading)
        }), (0, vO.jsx)("strong", {
          className: "Baf2AreaBannerName",
          children: null !== (xm = Om.baf2AreaNameText) && void 0 !== xm ? xm : am(Om.baf2AreaName)
        }), Om.baf2AreaNote && (0, vO.jsx)("span", {
          className: "Baf2AreaBannerNote",
          children: am(Om.baf2AreaNote)
        }), void 0 !== nm && (0, vO.jsx)("span", {
          className: "Baf2AreaBannerReset",
          children: am("buildAFactory2Game:areaWildsReset", {
            time: gO(am, 60 * nm)
          })
        })]
      }, Xm.id)
    }
    const Ue = "baf2GearGauge";
    class Ne {
      constructor() {
        this.view = null, this.lingerTimer = null
      }
      get() {
        return this.view
      }
      My(mm) {
        var xm;
        if (this.clearLinger(), null === mm.gearPowerKind) return void this.set(null);
        const Qm = "jetpack" === mm.gearPowerKind && (am = mm.gearChargeState, Xm = mm.gearCharge, "flying" === am || "charging" === am || "outOfCharge" === am || "ceiling" === am || "offPlot" === am || "noPower" === am && Xm <= 0);
        var am, Xm;
        const Om = !0 === (null === (xm = this.view) || void 0 === xm ? void 0 : xm.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
          nm = Qm || "jetpack" === mm.gearPowerKind && Om;
        this.set({
          gauge: mm,
          jetShown: nm
        }), nm && !Qm && (this.lingerTimer = setTimeout((() => {
          this.lingerTimer = null, this.view && this.set({
            ...this.view,
            jetShown: !1
          })
        }), 1500))
      }
      dispose() {
        this.clearLinger(), this.view = null
      }
      set(mm) {
        this.view = mm, tX.k.LK(Ue, mm, !0)
      }
      clearLinger() {
        null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
      }
    }
    const we = {
      charging: "buildAFactory2Game:gearJetCharging",
      noPower: "buildAFactory2Game:gearJetNoPower",
      offPlot: "buildAFactory2Game:gearJetOffPlotLine",
      ceiling: "buildAFactory2Game:gearJetCeilingLine"
    };

    function Ie(mm) {
      let {
        store: xm
      } = mm;
      const Qm = (0, Nv.h)(Ue, xm.get());
      return Qm ? "jetpack" === Qm.gauge.gearPowerKind ? (0, vO.jsx)(Ee, {
        view: Qm
      }) : (0, vO.jsx)(Be, {
        gauge: Qm.gauge
      }) : null
    }

    function Ee(mm) {
      let {
        view: xm
      } = mm;
      const {
        t: Qm
      } = (0, FX.A)(), {
        gauge: am
      } = xm, Xm = am.gearChargeMax > 0 ? Math.max(0, Math.min(1, am.gearCharge / am.gearChargeMax)) : 0, Om = we[am.gearChargeState], nm = Om ? Qm(Om) : null;
      return (0, vO.jsxs)("div", {
        className: cX()("Baf2JetArc", {
          Shown: xm.jetShown,
          Low: Xm < .2,
          Warm: Xm >= .2 && Xm < .5
        }),
        style: {
          "--baf2-jet-fill": "" + 100 * (1 - Xm)
        },
        "aria-hidden": !xm.jetShown,
        children: [(0, vO.jsxs)("svg", {
          viewBox: "-50 -50 100 100",
          children: [(0, vO.jsx)("path", {
            className: "Baf2JetArcTrack",
            d: pe,
            pathLength: 100
          }), (0, vO.jsx)("path", {
            className: "Baf2JetArcFill",
            d: pe,
            pathLength: 100
          })]
        }), (0, vO.jsxs)("span", {
          className: "Baf2JetArcPct",
          children: [Math.round(100 * Xm), "%"]
        }), nm && (0, vO.jsx)("span", {
          className: "Baf2JetArcLine SmallTextBold",
          children: nm
        })]
      })
    }

    function Be(mm) {
      let {
        gauge: xm
      } = mm;
      const {
        t: Qm
      } = (0, FX.A)(), am = function(mm, xm) {
        switch (xm.gearPowerKind) {
          case "skyPack":
            return mm("buildAFactory2Game:gearSkyPack", {
              charge: xm.gearCharge,
              max: xm.gearChargeMax
            });
          case "arcCaster":
          case "novaBlade":
            return mm("buildAFactory2Game:gearIslandDraw", {
              power: Ox(xm.gearIslandPower),
              cost: Ox(xm.gearCostPerUse)
            });
          case "barrier":
            return mm("buildAFactory2Game:gearBarrier", {
              shield: Math.round(xm.gearCharge),
              max: xm.gearChargeMax,
              power: Ox(xm.gearIslandPower)
            });
          default:
            return null
        }
      }(Qm, xm);
      return null === am ? null : (0, vO.jsx)(ye.c, {
        children: (0, vO.jsx)("div", {
          className: cX()("Baf2GearPill SmallTextBold", {
            NoPower: "noPower" === xm.gearChargeState || "outOfCharge" === xm.gearChargeState
          }),
          role: "status",
          children: am
        })
      })
    }
    const pe = (() => {
      const mm = mm => {
        const xm = mm * Math.PI / 180;
        return `${(40*Math.cos(xm)).toFixed(2)} ${(40*Math.sin(xm)).toFixed(2)}`
      };
      return `M ${mm(160)} A 40 40 0 1 1 ${mm(380)}`
    })();
    class le {
      constructor(mm) {
        this.onElement = mm, this.island = null, this.labels = new Map, this.snapshot = [], this.changes = 0, this.elements = new Map, this.refs = new Map, this.countElements = new Map, this.countRefs = new Map, this.countWords = String, this.listeners = new Set
      }
      My(mm) {
        let xm = mm.baf2LabelsReset || mm.baf2LabelsIsland !== this.island;
        xm && (this.labels.clear(), this.island = mm.baf2LabelsIsland);
        for (const [Qm, am, Xm, Om, nm] of mm.baf2LabelsList) {
          const mm = `${Qm},${am},${Xm}`,
            gm = this.labels.get(mm);
          null === Om ? xm = this.labels.delete(mm) || xm : gm && gm.item === Om && (gm.count === nm || gm.count >= 0 && nm >= 0) ? gm.count !== nm && (gm.count = nm, this.writeCount(mm, nm)) : (this.labels.set(mm, {
            key: mm,
            pos: [Qm, am, Xm],
            item: Om,
            count: nm
          }), this.writeCount(mm, nm), xm = !0)
        }
        if (this.changes++, xm) {
          this.snapshot = [...this.labels.values()];
          for (const mm of this.listeners) mm()
        }
      }
      bindCount(mm) {
        const xm = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${mm}`;
        let Qm = this.countRefs.get(xm);
        return Qm || (Qm = Qm => {
          var am, Xm;
          Qm ? (this.countElements.set(xm, Qm), this.writeCount(mm, null !== (am = null === (Xm = this.labels.get(mm)) || void 0 === Xm ? void 0 : Xm.count) && void 0 !== am ? am : -1)) : (this.countElements.delete(xm), this.countRefs.delete(xm))
        }, this.countRefs.set(xm, Qm)), Qm
      }
      setCountWords(mm) {
        this.countWords = mm;
        for (const [xm, Qm] of this.labels) this.writePart(`words|${xm}`, mm(Qm.count), Qm.count)
      }
      writeCount(mm, xm) {
        this.writePart(`bare|${mm}`, OO(xm), xm), this.countElements.has(`words|${mm}`) && this.writePart(`words|${mm}`, this.countWords(xm), xm)
      }
      writePart(mm, xm, Qm) {
        const am = this.countElements.get(mm);
        if (!am || Qm < 0) return;
        const Xm = am.firstChild;
        Xm && 3 === Xm.nodeType && !Xm.nextSibling ? Xm.nodeValue !== xm && (Xm.nodeValue = xm) : am.textContent !== xm && (am.textContent = xm)
      }
      list() {
        return this.snapshot
      }
      at(mm) {
        return this.labels.get(`${mm[0]},${mm[1]},${mm[2]}`)
      }
      version() {
        return this.changes
      }
      subscribe(mm) {
        return this.listeners.add(mm), () => {
          this.listeners.delete(mm)
        }
      }
      bind(mm) {
        let xm = this.refs.get(mm);
        return xm || (xm = xm => {
          const Qm = this.elements.get(mm);
          var am, Xm;
          Qm && (null === (am = this.onElement) || void 0 === am || am.call(this, Qm, !1));
          xm ? (this.elements.set(mm, xm), null === (Xm = this.onElement) || void 0 === Xm || Xm.call(this, xm, !0)) : (this.elements.delete(mm), this.refs.delete(mm))
        }, this.refs.set(mm, xm)), xm
      }
      onAfterRender(mm, xm, Qm, am) {
        for (const Xm of this.snapshot) {
          const Om = this.elements.get(Xm.key);
          if (!Om) continue;
          if (am(Xm.key)) {
            (0, Iy.g)(Om, !0);
            continue
          }
          const nm = (0, iy.e)(Om, mm, xm, Xm.pos, 1.1, 24);
          nm && Qm.add(nm, Om, 0, !1)
        }
      }
    }
    const Me = (0, am.memo)((function(mm) {
        let {
          item: xm
        } = mm;
        return (0, vO.jsx)("div", {
          className: "Baf2IslandLabelIcon",
          children: (0, vO.jsx)(VX.d, {
            itemName: xm,
            amount: 0
          })
        })
      })),
      ie = (0, am.memo)((function(mm) {
        let {
          label: xm,
          bindRef: Qm,
          countRef: am,
          wordsRef: Xm
        } = mm;
        return (0, vO.jsxs)("div", {
          className: "Baf2IslandLabel",
          ref: Qm,
          hidden: !0,
          children: [(0, vO.jsx)(Me, {
            item: xm.item
          }), xm.count >= 0 && (0, vO.jsxs)("span", {
            className: "Baf2IslandLabelCount SmallTextBold",
            children: [(0, vO.jsx)("span", {
              className: "Baf2IslandLabelWords",
              ref: Xm
            }), (0, vO.jsx)("span", {
              className: "Baf2IslandLabelBare",
              ref: am
            })]
          })]
        })
      })),
      We = (0, am.memo)((function(mm) {
        let {
          store: xm
        } = mm;
        const {
          t: Qm
        } = (0, FX.A)(), [Xm, Om] = (0, am.useState)((() => xm.list()));
        return (0, am.useEffect)((() => (Om(xm.list()), xm.subscribe((() => {
          Om(xm.list())
        })))), [xm]), (0, am.useEffect)((() => {
          xm.setCountWords((mm => Qm("buildAFactory2Game:labelSiloCount", {
            count: OO(mm)
          })))
        }), [xm, Qm]), (0, vO.jsx)("div", {
          className: "Baf2IslandLabels",
          children: Xm.map((mm => -2 === mm.count ? null : (0, vO.jsx)(ie, {
            label: mm,
            bindRef: xm.bind(mm.key),
            countRef: xm.bindCount(mm.key),
            wordsRef: xm.bindCount(mm.key, "words")
          }, mm.key)))
        })
      })),
      je = {
        read: () => !0,
        write: () => {}
      };

    function qe(mm) {
      return `${mm[0]},${mm[1]},${mm[2]}`
    }

    function ze(mm) {
      let [xm, Qm, am, Xm, Om, nm, gm, Ym, cm, Km, ym, em] = mm;
      const Fm = void 0 === ym || void 0 === em ? function(mm) {
        return [Math.floor((mm - 1) / 2), 0]
      }(Om) : [ym, em];
      return {
        kind: 0 === Ym ? "reactor" : "battery",
        box: fQ([xm, Qm, am], Xm, Om, nm, gm, Fm),
        formed: 1 === cm,
        level: Km
      }
    }
    class Le {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : je;
        this.guideSetting = mm, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = mm.read()
      }
      My(mm) {
        var xm;
        const Qm = new Map;
        for (const am of mm.baf2RxPlanList) {
          const mm = ze(am);
          Qm.set(qe(mm.box.ctrl), mm)
        }
        this.plans = Qm, this.layouts = new Map((null !== (xm = mm.baf2RxLayouts) && void 0 !== xm ? xm : []).map((mm => {
          let [xm, Qm, am, Xm] = mm;
          return [qe([xm, Qm, am]), Xm]
        }))), this.predicted.clear(), mm.baf2RxFormedAt && (this.formed = {
          ctrl: mm.baf2RxFormedAt,
          receivedAt: performance.now()
        });
        for (const am of [...this.startersOff]) {
          const mm = Qm.get(am);
          mm && !mm.formed || this.startersOff.delete(am)
        }
        this.changed()
      }
      all() {
        return [...this.plans.keys()].map((mm => this.planByKey(mm)))
      }
      planAt(mm) {
        return this.planByKey(qe(mm))
      }
      predictSize(mm, xm) {
        this.predicted.set(qe(mm), xm), this.changed()
      }
      unpredict(mm) {
        this.predicted.delete(qe(mm)) && this.changed()
      }
      lastFormed() {
        return this.formed
      }
      layoutOf(mm) {
        var xm;
        const Qm = qe(mm);
        return this.predicted.has(Qm) ? null : null !== (xm = this.layouts.get(Qm)) && void 0 !== xm ? xm : null
      }
      showsStarter(mm) {
        return !this.startersOff.has(qe(mm))
      }
      setStarter(mm, xm) {
        const Qm = qe(mm);
        xm ? this.startersOff.delete(Qm) : this.startersOff.add(Qm), this.changed()
      }
      guideOn() {
        return this.guide
      }
      setGuide(mm) {
        this.guide = mm, this.guideSetting.write(mm), this.changed()
      }
      getVersion() {
        return this.version
      }
      subscribe(mm) {
        return this.listeners.add(mm), () => {
          this.listeners.delete(mm)
        }
      }
      dispose() {
        this.plans.clear(), this.predicted.clear(), this.startersOff.clear(), this.layouts.clear(), this.listeners.clear(), this.formed = null
      }
      planByKey(mm) {
        const xm = this.plans.get(mm);
        if (!xm) return null;
        const Qm = this.predicted.get(mm);
        return Qm ? {
          ...xm,
          box: UQ(xm.box, xm.kind, Qm[0], Qm[1], Qm[2])
        } : xm
      }
      changed() {
        this.version++;
        for (const mm of this.listeners) mm()
      }
    }
    var Ce = Qm(898),
      Re = Qm(65784);

    function He(mm, xm) {
      const Qm = mm.w - 2,
        am = mm.d - 2;
      return 1 === function(mm, xm, Qm, am) {
        const [Xm, Om, nm] = mm;
        if (Number(Xm <= 2) + Number(Om <= 2) + Number(nm <= 2) >= 2) return function(mm, xm, Qm) {
          return (mm + xm + Qm) % 2 === 0 ? 1 : 3
        }(xm, Qm, am);
        const [gm, Ym] = Xm >= Om && Xm >= nm ? [Qm, am] : Om >= nm ? [xm, am] : [xm, Qm];
        return gm % 2 === 0 && Ym % 2 === 0 ? 1 : 3
      }([Qm, mm.h - 2, am], xm % Qm, Math.floor(xm / (Qm * am)), Math.floor(xm / Qm) % am) ? "rod" : "channel"
    }

    function mF(mm, xm, Qm) {
      if ("reactor" !== mm.kind || mm.formed || !xm) return !1;
      const am = IQ(mm.box);
      for (let Xm = 0; Xm < am; Xm++) {
        const mm = Qm(Xm);
        if (null !== mm && tQ(mm)) return !1
      }
      return !0
    }

    function xF(mm, xm, Qm, am, Xm) {
      var Om;
      let nm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const gm = iQ(mm.box, xm),
        Ym = zQ(mm.kind, gm, Qm);
      if ("wrong" === Ym || "blocked" === Ym) return "wrong";
      if (!Xm) return null;
      if ("inside" === gm && "reactor" === mm.kind && "Air" === JQ(Qm)) {
        if (null !== nm) {
          var cm;
          const Qm = hK[UK(nm, WQ(mm.box, xm))];
          return Qm && null !== (cm = gY(Qm)) && void 0 !== cm ? cm : null
        }
        if (am) return He(mm.box, WQ(mm.box, xm))
      }
      if ("missing" !== Ym) return null;
      const Km = LQ(mm.kind, gm);
      return null === Km ? null : null !== (Om = gY(Km)) && void 0 !== Om ? Om : null
    }
    const QF = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function aF(mm, xm, Qm) {
      const am = Qm => {
        const am = xm(lQ(mm.box, Qm));
        return null !== am && function(mm, xm) {
          return "reactor" !== mm.kind || xm !== BQ(mm.box) && "inside" !== iQ(mm.box, xm)
        }(mm, Qm) && "ok" !== zQ(mm.kind, iQ(mm.box, Qm), am)
      };
      if (Qm) {
        const Om = MQ(mm.box, [Math.floor(Qm[0]), Math.floor(Qm[1]), Math.floor(Qm[2])]);
        if (Om >= 0 && (am(Om) || (Xm = Om, "reactor" === mm.kind && "inside" === iQ(mm.box, Xm) && "Air" === xm(lQ(mm.box, Xm))))) return Om
      }
      var Xm;
      const Om = IQ(mm.box);
      for (let nm = 0; nm < Om; nm++)
        if (am(nm)) return nm;
      return -1
    }

    function XF(mm, xm) {
      return Math.floor(xm / (mm.w * mm.d))
    }

    function OF(mm, xm, Qm) {
      return Qm >= 0 && XF(mm, xm) > XF(mm, Qm)
    }

    function nF(mm, xm) {
      return xm >= 0 && mm.h >= 3 && XF(mm, xm) === mm.h - 1
    }

    function gF(mm) {
      const xm = JQ(mm);
      return xm === vQ || "Collider" === xm || "Laser" === xm || xm.startsWith("_Collider ")
    }

    function YF(mm, xm, Qm, am) {
      if (am(mm)) return null;
      if (!QF.every((xm => {
          let [am, Xm, Om] = xm;
          const nm = Qm([mm[0] + am, mm[1] + Xm, mm[2] + Om]);
          return null !== nm && !rQ("reactor", nm) && "reactor" !== AQ(nm)
        }))) return null;
      const Xm = dQ("reactor").min,
        Om = fQ([mm[0], mm[1], mm[2]], function(mm, xm) {
          const Qm = xm[0] - (mm[0] + .5),
            am = xm[2] - (mm[2] + .5);
          return Math.abs(Qm) >= Math.abs(am) ? Qm >= 0 ? 2 : 4 : am >= 0 ? 1 : 3
        }(mm, xm), Xm, Xm, Xm, hQ("reactor", Xm)),
        nm = BQ(Om);
      let gm = !0;
      for (let Ym = 0; Ym < IQ(Om) && gm; Ym++) {
        if (Ym === nm) continue;
        const mm = lQ(Om, Ym),
          xm = Qm(mm);
        gm = !am(mm) && (null === xm || !gF(xm))
      }
      return {
        box: Om,
        fits: gm
      }
    }
    const vF = nY,
      cF = "baf2Goal",
      KF = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 0],
        [1, 1, 0],
        [0, 1, 1],
        [1, 1, 1]
      ],
      yF = {
        rgb: [1, .93, .45],
        alpha: 1
      },
      eF = .4;

    function FF(mm, xm) {
      let [Qm, am, Xm] = mm;
      const Om = (0, Re.u)([Qm - .02, am - .02, Xm - .02], [Qm + 1.02, am + 1.02, Xm + 1.02], .07);
      return xm && (Om.push([
        [Qm + .5, am + 1 + .7, Xm + .5],
        [.08, 1.4, .08]
      ]), Om.push([
        [Qm + .5, am + 1 + 1.4 + .2, Xm + .5],
        [eF, eF, eF]
      ])), Om
    }

    function bF(mm, xm) {
      let [Qm, am, Xm] = xm;
      return mm.isBlockInLoadedChunk(Qm, am, Xm) ? mm.blockIdToBlockName(mm.getBlockId(Qm, am, Xm)) : null
    }
    let VF = null;
    const DF = new Set;
    let uF = null;

    function PF(mm) {
      VF = mm;
      for (const xm of DF) xm(mm)
    }
    class tF {
      constructor(mm) {
        var xm;
        this.plans = mm, this.lastCheckMs = -1 / 0, this.lastRescanMs = -1 / 0, this.storeVersion = -1, this.chunkVersions = new Map, this.shownKey = "", this.meshes = [], this.cues = [], this.goal = null, this.startsBattery = !1, this.unwatch = void 0, this.unwatch = (xm = mm => {
          var xm, Qm;
          this.setGoal(null !== (xm = null === mm || void 0 === mm ? void 0 : mm.goal) && void 0 !== xm ? xm : null, null !== (Qm = null === mm || void 0 === mm ? void 0 : mm.startsBattery) && void 0 !== Qm && Qm)
        }, uF ??= [tX.k.subscribe("setDirectionArrow", (mm => {
          let {
            id: xm,
            position: Qm,
            text: am
          } = mm;
          xm === cF && PF({
            goal: [Math.floor(Qm[0]), Math.floor(Qm[1]), Math.floor(Qm[2])],
            startsBattery: JSON.stringify(null !== am && void 0 !== am ? am : null).includes("arrowStartBattery")
          })
        })), tX.k.subscribe("clearDirectionArrow", (mm => {
          let {
            id: xm
          } = mm;
          null !== xm && xm !== cF || PF(null)
        }))], DF.add(xm), xm(VF), () => {
          DF.delete(xm)
        })
      }
      onAfterRender(mm, xm) {
        const Qm = performance.now();
        if (this.cues.length > 0) {
          const xm = .55 + .45 * Math.sin(Qm / 1100 * Math.PI * 2);
          for (const Qm of this.cues) mm.setGameMesh(Qm, {
            visibility: xm
          })
        }
        if (Qm - this.lastCheckMs < 150) return;
        this.lastCheckMs = Qm;
        const am = this.plans.all().filter((mm => {
            const [Qm, am, Xm] = mm.box.ctrl;
            return (!mm.formed || null !== this.plans.layoutOf(mm.box.ctrl)) && (Qm - xm[0]) ** 2 + (am - xm[1]) ** 2 + (Xm - xm[2]) ** 2 <= 2304
          })),
          Xm = function(mm, xm) {
            const Qm = Ce.g.vy,
              am = new Map;
            for (const Om of xm) {
              const xm = lQ(Om.box, 0),
                nm = lQ(Om.box, IQ(Om.box) - 1),
                gm = [Math.min(xm[0], nm[0]), Math.min(xm[1], nm[1]), Math.min(xm[2], nm[2])].map((mm => Math.floor(mm / Qm))),
                Ym = [Math.max(xm[0], nm[0]), Math.max(xm[1], nm[1]), Math.max(xm[2], nm[2])].map((mm => Math.floor(mm / Qm)));
              for (let Qm = gm[0]; Qm <= Ym[0]; Qm++)
                for (let xm = gm[1]; xm <= Ym[1]; xm++)
                  for (let Om = gm[2]; Om <= Ym[2]; Om++) {
                    var Xm;
                    am.set(`${Qm},${xm},${Om}`, null !== (Xm = mm.getChunkVersion(Qm, xm, Om)) && void 0 !== Xm ? Xm : -1)
                  }
            }
            return am
          }(mm, am);
        this.plans.getVersion() === this.storeVersion && (function(mm, xm) {
          if (mm.size !== xm.size) return !1;
          for (const [Qm, am] of mm)
            if (xm.get(Qm) !== am) return !1;
          return !0
        }(Xm, this.chunkVersions) || Qm - this.lastRescanMs < 600) || (this.lastRescanMs = Qm, this.storeVersion = this.plans.getVersion(), this.chunkVersions = Xm, this.redraw(mm, am))
      }
      dispose(mm) {
        this.unwatch(), VF = null, this.clearMeshes(mm), this.chunkVersions.clear(), this.shownKey = ""
      }
      setGoal(mm, xm) {
        var Qm;
        (null === mm || void 0 === mm ? void 0 : mm.join()) === (null === (Qm = this.goal) || void 0 === Qm ? void 0 : Qm.join()) && xm === this.startsBattery || (this.goal = mm, this.startsBattery = xm, this.storeVersion = -1)
      }
      redraw(mm, xm) {
        const Qm = xm => bF(mm, xm),
          am = new Map,
          Xm = [],
          Om = this.plans.guideOn();
        for (const cm of xm) {
          const mm = Om && mF(cm, this.plans.showsStarter(cm.box.ctrl), (mm => Qm(lQ(cm.box, mm)))),
            xm = "reactor" === cm.kind ? this.plans.layoutOf(cm.box.ctrl) : null,
            nm = Om && !cm.formed ? aF(cm, Qm, this.goal) : -1;
          nm >= 0 && Xm.push([lQ(cm.box, nm), nF(cm.box, nm)]);
          const gm = IQ(cm.box);
          for (let Xm = 0; Xm < gm; Xm++) {
            const gm = lQ(cm.box, Xm),
              Ym = Qm(gm),
              Km = null === Ym ? null : xF(cm, Xm, Ym, mm, Om, xm);
            if (null !== Km) {
              const mm = "wrong" !== Km && OF(cm.box, Xm, nm),
                xm = mm ? `${Km}Dim` : Km;
              let Qm = am.get(xm);
              Qm || (Qm = {
                draw: {
                  ghost: Km,
                  dim: mm
                },
                list: []
              }, am.set(xm, Qm)), Qm.list.push(gm)
            }
          }
        }
        if (Om && this.startsBattery && this.goal) {
          const [mm, xm, Xm] = this.goal, Om = [];
          for (const [am, nm, gm] of KF) {
            const Ym = [mm + am, xm + nm, Xm + gm];
            "Air" === Qm(Ym) && Om.push(Ym)
          }
          if (Om.length > 0) {
            var nm;
            const mm = null !== (nm = am.get("cell")) && void 0 !== nm ? nm : {
              draw: {
                ghost: "cell",
                dim: !1
              },
              list: []
            };
            mm.list.push(...Om), am.set("cell", mm)
          }
        }
        const gm = [...am.keys()].sort(),
          Ym = [...gm.map((mm => `${mm}:${am.get(mm).list.join(";")}`)), `cue:${Xm.join(";")}`].join("|");
        if (Ym !== this.shownKey) {
          this.shownKey = Ym, this.clearMeshes(mm);
          for (const xm of gm) {
            const {
              draw: Qm,
              list: Xm
            } = am.get(xm);
            this.meshes.push(this.build(mm, Qm, Xm))
          }
          for (const [xm, Qm] of Xm) this.cues.push((0, Re.r)(mm, FF(xm, Qm), yF))
        }
      }
      build(mm, xm, Qm) {
        let {
          ghost: am,
          dim: Xm
        } = xm;
        const {
          size: Om,
          colour: nm,
          alpha: gm
        } = vF[am], Ym = Qm[0], cm = [], Km = [];
        for (const [ym, em, Fm] of Qm)(0, Re.k)(cm, Km, [ym - Ym[0] + .5, em - Ym[1] + .5, Fm - Ym[2] + .5], [Om, Om, Om]);
        return mm.createGameMesh({
          positions: cm,
          indices: Km
        }, {
          rgb: nm,
          alpha: gm * (Xm ? .3 : 1)
        }, Ym)
      }
      clearMeshes(mm) {
        for (const xm of [...this.meshes, ...this.cues]) mm.disposeGameMesh(xm);
        this.meshes = [], this.cues = []
      }
    }
    const JF = [.56, .83, 1],
      AF = [1, .3, .25];
    class ZF {
      constructor(mm) {
        this.plans = mm, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(mm, xm, Qm) {
        var am;
        const Xm = performance.now();
        if (Xm - this.lastCheckMs < 150) return;
        this.lastCheckMs = Xm;
        const Om = xm => bF(mm, xm),
          nm = null === (am = mm.yI(xm)) || void 0 === am ? void 0 : am.name,
          gm = nm && "Reactor Frame" === JQ(nm) ? mm.getTargetedBlock() : null,
          Ym = gm ? [gm.sG[0], gm.sG[1], gm.sG[2]] : null,
          cm = null !== Ym && "Air" === Om(Ym) && Ym.every(((mm, xm) => Math.abs(mm + .5 - Qm[xm]) <= 8)) ? YF(Ym, Qm, Om, (mm => this.inPlan(mm))) : null,
          Km = cm ? `${cm.box.ctrl.join()}|${cm.box.rot}|${cm.fits}` : "";
        Km !== this.shownKey && this.show(mm, Km, cm)
      }
      dispose(mm) {
        this.clear(mm), this.shownKey = ""
      }
      inPlan(mm) {
        return this.plans.all().some((xm => MQ(xm.box, mm) >= 0))
      }
      show(mm, xm, Qm) {
        if (this.clear(mm), this.shownKey = xm, !Qm) return;
        const {
          box: am,
          fits: Xm
        } = Qm, Om = Xm ? JF : AF, {
          lo: nm,
          hi: gm
        } = eY(am);
        this.meshes.push((0, Re.r)(mm, (0, Re.u)(nm, gm, .05), {
          rgb: Om,
          alpha: 1
        }));
        const Ym = [],
          cm = lQ(am, 0)[1];
        for (let Km = 0; Km < am.w * am.d; Km++) {
          const [mm, , xm] = lQ(am, Km);
          Ym.push([
            [mm + .5, cm + .02 + .01, xm + .5],
            [.94, .04, .94]
          ])
        }
        this.meshes.push((0, Re.r)(mm, Ym, {
          rgb: Om,
          alpha: .25
        }))
      }
      clear(mm) {
        for (const xm of this.meshes) mm.disposeGameMesh(xm);
        this.meshes = []
      }
    }
    const kF = "buildAFactory2Game:";

    function oF(mm, xm, Qm) {
      const am = mm => {
          const [Qm, am, Xm] = mm.box.ctrl;
          return Qm === xm[0] && am === xm[1] && Xm === xm[2]
        },
        Xm = mm.find((mm => am(mm) || MQ(mm.box, xm) >= 0));
      if (!Xm) return null;
      const Om = function(mm, xm, Qm) {
        const {
          w: am,
          h: Xm,
          d: Om
        } = mm.box, nm = "reactor" === mm.kind ? `${kF}rxTitle` : `${kF}batTitle`;
        if (mm.formed) return {
          key: `${kF}lookPlanFormed`,
          kindKey: nm,
          w: am,
          h: Xm,
          d: Om,
          count: 0
        };
        let gm = 0,
          Ym = 0;
        for (let Km = 0; Km < IQ(mm.box); Km++) {
          const xm = Qm(lQ(mm.box, Km)),
            am = null === xm ? "ok" : zQ(mm.kind, iQ(mm.box, Km), xm);
          gm += "missing" === am ? 1 : 0, Ym += "wrong" === am || "blocked" === am ? 1 : 0
        }
        const cm = function(mm, xm, Qm) {
          if (xm < 0 || null === Qm) return;
          const am = iQ(mm.box, xm),
            Xm = zQ(mm.kind, am, Qm);
          return "blocked" === Xm ? `${kF}lookWhy_blocked` : "wrong" === Xm ? "ctrl" === am ? `${kF}lookWhy_ctrl` : `${kF}lookWhy_reactor_${am}` : void 0
        }(mm, MQ(mm.box, xm), Qm([xm[0], xm[1], xm[2]]));
        if (gm > 0) return {
          key: `${kF}lookPlanToBuild`,
          kindKey: nm,
          w: am,
          h: Xm,
          d: Om,
          count: gm,
          why: cm
        };
        if (Ym > 0) return {
          key: `${kF}lookPlanTakeOut`,
          kindKey: nm,
          w: am,
          h: Xm,
          d: Om,
          count: Ym,
          why: cm
        };
        return {
          key: "reactor" === mm.kind ? `${kF}lookPlanNoRods` : `${kF}lookPlanDone`,
          kindKey: nm,
          w: am,
          h: Xm,
          d: Om,
          count: 0
        }
      }(Xm, xm, Qm);
      return "reactor" === Xm.kind && am(Xm) ? {
        ...Om,
        ctrl: !0
      } : Om
    }

    function SF(mm, xm) {
      return mm === xm || null !== mm && null !== xm && mm.key === xm.key && mm.kindKey === xm.kindKey && mm.w === xm.w && mm.h === xm.h && mm.d === xm.d && mm.count === xm.count && mm.why === xm.why && mm.ctrl === xm.ctrl
    }

    function TF() {
      return performance.now()
    }
    class rF {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : TF;
        this.now = mm, this.sentAt = void 0, this.sentAt = mm()
      }
      answered() {
        return this.age() > AX.e
      }
      age() {
        return this.now() - this.sentAt
      }
    }
    class dF {
      constructor() {
        this.echoes = []
      }
      add(mm) {
        this.echoes = this.echoes.filter((mm => !mm.answered())), this.echoes.push(mm)
      }
      answered() {
        var mm, xm;
        return null === (mm = null === (xm = this.echoes.at(-1)) || void 0 === xm ? void 0 : xm.answered()) || void 0 === mm || mm
      }
      agreeCounts() {
        return this.echoes.slice(0, -1).every((mm => mm.answered()))
      }
      age() {
        var mm, xm;
        return null !== (mm = null === (xm = this.echoes.at(-1)) || void 0 === xm ? void 0 : xm.age()) && void 0 !== mm ? mm : null
      }
      clear() {
        this.echoes = []
      }
    }
    class sF {
      constructor(mm) {
        this.send = mm, this.value = null, this.sent = null, this.echoes = new dF, this.down = !1, this.timer = null
      }
      shown(mm) {
        return null === this.value ? mm : this.down || this.value !== this.sent ? this.value : mm === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), mm) : this.value
      }
      pendingFor(mm) {
        return null !== this.value && this.value === this.sent && mm !== this.value ? this.echoes.age() : null
      }
      assume(mm, xm) {
        this.disarm(), this.down = !1, this.value = mm, this.sent = mm, this.echoes.clear(), this.echoes.add(xm)
      }
      press() {
        this.down = !0
      }
      drag(mm) {
        this.value = mm, this.arm(this.down ? 1e3 : 400)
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
      arm(mm) {
        this.disarm(), this.timer = setTimeout((() => {
          this.timer = null, this.flush()
        }), mm)
      }
      disarm() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class GF {
      constructor() {
        this.pending = new Map
      }
      set(mm, xm, Qm) {
        var am;
        const Xm = null !== (am = this.pending.get(mm)) && void 0 !== am ? am : {
          on: xm,
          echoes: new dF
        };
        Xm.on = xm, Xm.echoes.add(Qm), this.pending.set(mm, Xm)
      }
      shown(mm) {
        let xm = mm;
        for (const [Qm, {
            on: am,
            echoes: Xm
          }] of this.pending) 0 !== (mm & Qm) === am && Xm.agreeCounts() || Xm.answered() ? this.pending.delete(Qm) : xm = am ? xm | Qm : xm & ~Qm;
        return xm
      }
      pendingMask() {
        let mm = 0;
        for (const xm of this.pending.keys()) mm |= xm;
        return mm
      }
      pendingFor(mm) {
        let xm = null;
        for (const [am, {
            on: Xm,
            echoes: Om
          }] of this.pending) {
          if (void 0 !== mm && 0 !== (mm & am) === Xm) continue;
          const nm = Om.age();
          var Qm;
          if (null !== nm) xm = Math.max(null !== (Qm = xm) && void 0 !== Qm ? Qm : 0, nm)
        }
        return xm
      }
      clear() {
        this.pending.clear()
      }
    }
    class fF {
      constructor() {
        this.dims = null, this.echoes = new dF, this.unmet = null
      }
      shown(mm) {
        var xm;
        return this.dims && (hF(this.dims, mm) && this.echoes.agreeCounts() || this.echoes.answered()) && (hF(this.dims, mm) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (xm = this.dims) && void 0 !== xm ? xm : mm
      }
      takeUnmet() {
        const mm = this.unmet;
        return this.unmet = null, mm
      }
      set(mm, xm) {
        this.dims = mm, this.echoes.add(xm)
      }
      pendingFor(mm) {
        return null === this.dims || mm && hF(this.dims, mm) ? null : this.echoes.age()
      }
      clear() {
        this.dims = null, this.unmet = null, this.echoes.clear()
      }
    }

    function hF(mm, xm) {
      return mm[0] === xm[0] && mm[1] === xm[1] && mm[2] === xm[2]
    }
    class UF {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : TF;
        this.now = mm, this.taps = new Map
      }
      tap(mm, xm, Qm) {
        return !this.busy(mm) && (this.taps.set(mm, {
          at: this.now(),
          done: xm
        }), Qm(), !0)
      }
      settle(mm) {
        for (const [xm, Qm] of [...this.taps]) Qm.done(mm) && this.taps.delete(xm)
      }
      busy(mm) {
        const xm = this.taps.get(mm);
        return !!xm && (!(this.now() - xm.at >= AX.e) || (this.taps.delete(mm), !1))
      }
      busyIds() {
        const mm = new Set;
        for (const xm of [...this.taps.keys()]) this.busy(xm) && mm.add(xm);
        return mm
      }
      clear() {
        this.taps.clear()
      }
    }

    function NF() {
      return performance.now()
    }

    function wF(mm) {
      const xm = mm.baf2RxNeed.map((mm => {
        let [xm, Qm] = mm;
        return [xm, Qm]
      }));
      return JSON.stringify([mm.baf2RxFormed, xm, mm.baf2RxBad, mm.baf2RxCells])
    }

    function IF(mm, xm) {
      const Qm = 0 !== (xm & hm),
        am = 0 !== (mm.baf2RxFlags & hm);
      return !Qm || am || "running" !== mm.baf2RxState && "idle" !== mm.baf2RxState ? !Qm && am && "scram" === mm.baf2RxState && mm.baf2RxFuel > 0 ? "idle" : mm.baf2RxState : "scram"
    }

    function EF(mm) {
      return JSON.stringify([mm.baf2BatFormed, mm.baf2BatNeed, mm.baf2BatBad])
    }

    function BF(mm) {
      return mm.join(",")
    }
    class pF {
      constructor() {
        this.listeners = new Set
      }
      subscribe(mm) {
        return this.listeners.add(mm), () => {
          this.listeners.delete(mm)
        }
      }
      notify() {
        for (const mm of this.listeners) mm()
      }
      clear() {
        this.listeners.clear()
      }
    }
    class lF {
      constructor() {
        this.lastAt = -1 / 0, this.lastUntil = -1 / 0
      }
      heard(mm, xm) {
        this.lastAt = mm, this.lastUntil = mm + xm
      }
      answered(mm) {
        return this.lastAt >= mm || mm < this.lastUntil
      }
    }
    class MF {
      constructor(mm, xm) {
        this.send = mm, this.now = xm, this.hold = new fF, this.picked = null, this.notTaken = null
      }
      shown(mm) {
        const xm = this.hold.shown(mm);
        if (this.hold.takeUnmet() && this.picked) {
          var Qm;
          const {
            plans: xm,
            ctrl: am,
            at: Xm
          } = this.picked;
          this.picked = null, xm.unpredict(am), null === (Qm = this.notTaken) || void 0 === Qm || Qm.call(this, mm, Xm)
        }
        return xm
      }
      pendingFor(mm) {
        return this.hold.pendingFor(mm)
      }
      wF(mm, xm, Qm) {
        mm.predictSize(xm, Qm), this.picked = {
          plans: mm,
          ctrl: xm,
          at: this.now()
        }, this.send(fm(xm, "plan", ...Qm)), this.hold.set(Qm, new rF(this.now))
      }
      clear() {
        this.hold.clear(), this.picked = null
      }
    }
    class iF {
      constructor(mm, xm, Qm) {
        let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : NF;
        this.plans = mm, this.readInterior = xm, this.sendRequest = Qm, this.now = am, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new GF, this.throttle = void 0, this.oneShots = void 0, this.listeners = new pF, this.redraw = null, this.size = new MF(Qm, am), this.oneShots = new UF(am), this.throttle = new sF((mm => this.sendEchoed("throttle", mm)))
      }
      set(mm) {
        !mm.baf2RxOpen && this.raw && BF(this.raw.baf2RxAt) === BF(mm.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(mm), this.LK(mm)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(mm) {
        this.size.notTaken = mm
      }
      resize(mm) {
        this.raw && (this.size.wF(this.plans, this.raw.baf2RxAt, mm), this.LK(this.raw))
      }
      toggleStarter() {
        if (!this.raw) return;
        const mm = this.raw.baf2RxAt;
        this.plans.setStarter(mm, !this.plans.showsStarter(mm)), this.LK(this.raw)
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.raw && this.LK(this.raw)
      }
      confirmOverdrive() {
        this.odConfirmed = !0, this.raw && this.LK(this.raw)
      }
      send(mm) {
        if (this.raw) {
          for (var xm = arguments.length, Qm = new Array(xm > 1 ? xm - 1 : 0), am = 1; am < xm; am++) Qm[am - 1] = arguments[am];
          this.sendRequest(fm(this.raw.baf2RxAt, mm, ...Qm))
        }
      }
      tap(mm, xm) {
        this.raw && this.oneShots.tap(mm, function(mm, xm) {
          if ("start" === mm) return mm => 0 === (mm.baf2RxFlags & hm);
          if ("odConfirm" === mm) return mm => 0 !== (mm.baf2RxFlags & Um);
          const Qm = wF(xm);
          return mm => wF(mm) !== Qm
        }(mm, this.raw), xm) && ("start" === mm && (this.startedAt = this.now()), this.LK(this.raw))
      }
      shutDown() {
        this.startGuard() || this.setFlag(hm, !0)
      }
      startGuard() {
        return null !== this.startedAt && this.now() - this.startedAt < 400
      }
      setFlag(mm, xm) {
        if (!this.raw) return;
        const Qm = mm === hm ? this.sendEchoed(xm ? "scram" : "start") : this.sendEchoed("od", xm ? 1 : 0);
        this.flags.set(mm, xm, Qm), xm && mm === hm && this.throttle.assume(0, Qm), this.LK(this.raw)
      }
      throttlePress() {
        this.throttle.press()
      }
      throttleDrag(mm) {
        this.throttle.drag(mm), this.raw && this.LK(this.raw)
      }
      throttleRelease() {
        this.throttle.release(), this.raw && this.LK(this.raw)
      }
      subscribe(mm) {
        return this.listeners.subscribe(mm)
      }
      closed() {
        this.throttle.release()
      }
      dispose() {
        this.closed(), this.throttle.clear(), this.flags.clear(), this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.raw = null, this.looksOf = null, this.listeners.clear()
      }
      sendEchoed(mm) {
        for (var xm = arguments.length, Qm = new Array(xm > 1 ? xm - 1 : 0), am = 1; am < xm; am++) Qm[am - 1] = arguments[am];
        return this.sendRequest(fm(this.raw.baf2RxAt, mm, ...Qm)), new rF(this.now)
      }
      LK(mm) {
        var xm;
        this.raw = mm;
        const Qm = this.flags.shown(mm.baf2RxFlags),
          am = {
            ...mm,
            baf2RxFlags: Qm,
            baf2RxTarget: this.throttle.shown(mm.baf2RxTarget),
            baf2RxState: IF(mm, Qm)
          },
          Xm = this.size.shown(am.baf2RxDims),
          Om = this.throttle.pendingFor(),
          nm = [this.throttle.pendingFor(mm.baf2RxTarget), this.flags.pendingFor(mm.baf2RxFlags), this.size.pendingFor(mm.baf2RxDims)].some((mm => null !== mm)),
          gm = this.oneShots.busyIds(),
          Ym = am.baf2RxAt;
        let cm, Km, ym = null,
          em = [Math.max(0, Xm[0] - 2), Math.max(0, Xm[1] - 2), Math.max(0, Xm[2] - 2)];
        if (am.baf2RxFormed) {
          const [mm, xm, Qm] = am.baf2RxDims;
          em = [Math.max(0, mm - 2), Math.max(0, xm - 2), Math.max(0, Qm - 2)], cm = Array.from(am.baf2RxCells, Number), Km = `${em.join(",")}:${am.baf2RxCells}`
        } else {
          var Fm;
          const mm = null === (Fm = this.plans.planAt(Ym)) || void 0 === Fm ? void 0 : Fm.box,
            xm = mm ? UQ(mm, "reactor", ...Xm) : fQ(Ym, 1, ...Xm, hQ("reactor", Xm[0])),
            Qm = this.readInterior(xm);
          ym = Ug(em, Qm), cm = Qm, Km = `${em.join(",")}:${Qm.join("")}`
        }(null === (xm = this.looksOf) || void 0 === xm ? void 0 : xm.key) !== Km && (this.looksOf = {
          key: Km,
          looks: pg(em, cm)
        }), this.view = {
          status: am,
          dims: Xm,
          plan: ym,
          inner: em,
          looks: this.looksOf.looks,
          starter: this.plans.showsStarter(Ym),
          odConfirmed: this.odConfirmed || 0 !== (am.baf2RxFlags & pm),
          guide: this.plans.guideOn(),
          throttlePending: null !== Om,
          pendingFlags: this.flags.pendingMask(),
          busy: gm,
          startGuard: this.startGuard()
        }, this.listeners.notify(), (nm || gm.size > 0 || this.startGuard()) && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.raw && this.LK(this.raw)
        }), 250))
      }
    }
    class WF {
      constructor(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : NF;
        this.plans = mm, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new pF, this.redraw = null, this.size = new MF(xm, Qm), this.oneShots = new UF(Qm)
      }
      set(mm) {
        !mm.baf2BatOpen && this.view && BF(this.view.status.baf2BatAt) === BF(mm.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(mm), this.LK(mm)
      }
      tap(mm, xm) {
        if (!this.view) return;
        const Qm = EF(this.view.status);
        this.oneShots.tap(mm, (mm => EF(mm) !== Qm), xm) && this.LK(this.view.status)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(mm) {
        this.size.notTaken = mm
      }
      resize(mm) {
        this.view && (this.size.wF(this.plans, this.view.status.baf2BatAt, mm), this.LK(this.view.status))
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.view && this.LK(this.view.status)
      }
      subscribe(mm) {
        return this.listeners.subscribe(mm)
      }
      dispose() {
        this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
      }
      LK(mm) {
        const xm = this.size.shown(mm.baf2BatDims),
          Qm = this.oneShots.busyIds();
        this.view = {
          status: mm,
          dims: xm,
          capacity: QY(xm, mm.baf2BatDims) ? mm.baf2BatCapacity : ig(...xm),
          guide: this.plans.guideOn(),
          busy: Qm
        }, this.listeners.notify(), Qm.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.view && this.LK(this.view.status)
        }), 250))
      }
    }
    const jF = "buildAFactory2Game:";

    function qF() {
      var mm;
      const xm = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
      if (!xm) return null;
      const Qm = xm.querySelector(".ExitButton");
      return function(mm, xm) {
        const Qm = xm ? xm.left - 8 : mm.right;
        return {
          left: mm.left,
          top: mm.top,
          width: Math.max(0, Qm - mm.left),
          height: mm.height
        }
      }(xm.getBoundingClientRect(), null !== (mm = null === Qm || void 0 === Qm ? void 0 : Qm.getBoundingClientRect()) && void 0 !== mm ? mm : null)
    }
    const zF = (0, am.memo)((function(mm) {
      let {
        store: xm
      } = mm;
      const {
        t: Qm
      } = (0, FX.A)(), [Xm, Om] = (0, am.useState)((() => xm.get())), [nm, gm] = (0, am.useState)((() => performance.now()));
      (0, am.useEffect)((() => (Om(xm.get()), xm.subscribe((() => {
        Om(xm.get()), gm(performance.now())
      })))), [xm]);
      const {
        alarm: Ym,
        boomAt: cm
      } = Xm, Km = null !== Ym && null !== Ym.secs, [ym, em] = (0, am.useState)(null);
      (0, am.useEffect)((() => {
        if (!Km) return;
        em(qF());
        const mm = setInterval((() => {
          gm(performance.now()), em(qF())
        }), 250);
        return () => {
          clearInterval(mm)
        }
      }), [Km]);
      const [Fm, bm] = (0, am.useState)(!1);
      return (0, am.useEffect)((() => {
        if (cm === -1 / 0) return;
        bm(!0);
        const mm = setTimeout((() => {
          bm(!1)
        }), 1300);
        return () => {
          clearTimeout(mm)
        }
      }), [cm]), (0, vO.jsxs)(vO.Fragment, {
        children: [null !== Ym && (0, vO.jsx)("div", {
          className: "Baf2RxSiren",
          role: "alert",
          children: Qm(Ym.hot ? `${jF}rxAlarmSiren` : `${jF}rxAlarmDamaged`, {
            amount: String(Ym.damage)
          })
        }), null !== Ym && null !== Ym.secs && (0, vO.jsx)("div", {
          className: ym ? "Baf2RxCountdown Docked" : "Baf2RxCountdown",
          style: null !== ym && void 0 !== ym ? ym : void 0,
          "aria-live": "assertive",
          children: Qm(`${jF}rxAlarmCountdown`, {
            amount: String((Vm = Ym.secs, Dm = nm - Ym.receivedAt, Math.max(1, Math.ceil(Vm - Dm / 1e3))))
          })
        }), Fm && (0, vO.jsx)("div", {
          className: "Baf2RxBoom"
        })]
      });
      var Vm, Dm
    }));
    class LF {
      constructor() {
        this.byReactor = new Map, this.snapshot = {
          alarm: null,
          boomAt: -1 / 0
        }, this.listeners = new Set
      }
      My(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const Qm = mm.baf2RxAlarmAt.join(",");
        let am = this.snapshot.boomAt;
        if (mm.baf2RxAlarmBoom) this.byReactor.delete(Qm), am = xm;
        else if (mm.baf2RxAlarmDamage <= 0) this.byReactor.delete(Qm);
        else {
          var Xm;
          this.byReactor.set(Qm, {
            damage: mm.baf2RxAlarmDamage,
            secs: null !== (Xm = mm.baf2RxAlarmSecs) && void 0 !== Xm ? Xm : null,
            hot: !0 === mm.baf2RxAlarmHot,
            receivedAt: xm
          })
        }
        this.LK(am)
      }
      retain(mm) {
        let xm = !1;
        for (const Qm of [...this.byReactor.keys()]) mm.has(Qm) || (this.byReactor.delete(Qm), xm = !0);
        xm && this.LK(this.snapshot.boomAt)
      }
      has(mm) {
        return this.byReactor.has(mm)
      }
      get() {
        return this.snapshot
      }
      subscribe(mm) {
        return this.listeners.add(mm), () => {
          this.listeners.delete(mm)
        }
      }
      dispose() {
        this.listeners.clear(), this.byReactor.clear()
      }
      LK(mm) {
        let xm = null;
        for (const Qm of this.byReactor.values())(!xm || Qm.damage > xm.damage) && (xm = Qm);
        this.snapshot = {
          alarm: xm,
          boomAt: mm
        };
        for (const Qm of this.listeners) Qm()
      }
    }
    const CF = {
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

    function RF(mm) {
      return [mm[0], mm[1], mm[2]]
    }

    function HF(mm) {
      return `${mm[0]},${mm[1]},${mm[2]}`
    }
    class mb {
      constructor(mm) {
        if (this.plans = mm, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
            var mm;
            return {
              active: this.glows.flatMap((mm => {
                let {
                  record: xm
                } = mm;
                return xm ? [xm] : []
              })),
              log: [...null !== (mm = this.devLog) && void 0 !== mm ? mm : []]
            }
          }, this.devLog && "undefined" !== typeof window) {
          window.baf2Glows = this.devAccessor
        }
      }
      glowLog() {
        var mm;
        return null !== (mm = this.devLog) && void 0 !== mm ? mm : []
      }
      check(mm, xm, Qm) {
        const am = new Set(xm.map((mm => HF(mm.box.ctrl))));
        for (const nm of function(mm, xm) {
            const Qm = [],
              am = new Map(mm);
            mm.clear();
            for (const Xm of xm) {
              const xm = qe(Xm.box.ctrl),
                Om = Xm.formed ? Xm.level : 0;
              mm.set(xm, Om), Om > 0 && 0 === am.get(xm) && Qm.push(Xm)
            }
            return Qm
          }(this.levels, this.plans.all())) am.has(HF(nm.box.ctrl)) && this.show(mm, nm, "on", Qm);
        const Xm = this.plans.lastFormed();
        if (null === Xm || Xm.receivedAt <= this.flashedAt) return null;
        this.flashedAt = Xm.receivedAt;
        const Om = function(mm, xm) {
          var Qm;
          const am = qe(mm);
          return null !== (Qm = xm.find((mm => qe(mm.box.ctrl) === am))) && void 0 !== Qm ? Qm : null
        }(Xm.ctrl, xm);
        return Om && this.show(mm, Om, "formed", Qm), Om
      }
      fade(mm, xm) {
        0 !== this.glows.length && (this.glows = this.glows.filter((Qm => {
          let {
            mesh: am,
            glow: Xm,
            startMs: Om,
            record: nm
          } = Qm;
          const gm = (xm - Om) / CF[Xm].ms;
          return gm >= 1 ? (mm.disposeGameMesh(am), nm && (nm.endMs = xm), !1) : (mm.setGameMesh(am, {
            visibility: "formed" === Xm ? 1 - gm : Math.sin(Math.PI * gm)
          }), !0)
        })))
      }
      dispose(mm) {
        for (const {
            mesh: Qm
          }
          of this.glows) mm.disposeGameMesh(Qm);
        this.glows = [], this.levels.clear();
        const xm = "undefined" !== typeof window ? window : null;
        (null === xm || void 0 === xm ? void 0 : xm.baf2Glows) === this.devAccessor && delete xm.baf2Glows
      }
      show(mm, xm, Qm, am) {
        const {
          lo: Xm,
          hi: Om
        } = eY(xm.box);
        let nm = null;
        this.devLog && (nm = {
          glow: Qm,
          ctrl: RF(xm.box.ctrl),
          lo: RF(Xm),
          hi: RF(Om),
          startMs: am,
          endMs: null
        }, this.devLog.push(nm), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
          mesh: this.build(mm, Qm, (0, Re.u)(Xm, Om, CF[Qm].thick)),
          glow: Qm,
          startMs: am,
          record: nm
        })
      }
      build(mm, xm, Qm) {
        const am = (0, Re.r)(mm, Qm, {
          rgb: CF[xm].colour,
          alpha: 1
        });
        return mm.setGameMesh(am, {
          visibility: 0
        }), am
      }
    }
    const xb = 1 / .6,
      Qb = {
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
        blendMode: Vg.d.Standard,
        soft: !0
      },
      ab = {
        ...Qb,
        size: [.25, .4],
        count: 2
      };

    function Xb(mm) {
      return {
        colours: [mm, mm],
        alpha: 1,
        size: [.05, .08],
        life: [.4, .7],
        power: [.8, 1.4],
        lift: -3,
        spread: .6,
        count: 2,
        blendMode: Vg.d.Add,
        soft: !1
      }
    }
    const Ob = Xb([150, 225, 255]),
      nb = Xb([185, 145, 255]),
      gb = ["Deep Drill", "Shatter Mill", "Sky Tap"];

    function Yb(mm) {
      const xm = kx[mm];
      return null === xm.fuelSlot || zx(xm) ? gb.includes(mm) ? nb : Ob : Qb
    }
    const vb = {
        kind: "smokePuff"
      },
      cb = [.2, .025, .2];

    function Kb(mm, xm) {
      const [
        [Qm, am, Xm],
        [Om, nm, gm]
      ] = mm.colours;
      return {
        texture: mm.soft ? vb : "square_particle",
        capacity: xm,
        minLifeTime: mm.life[0] / xb,
        maxLifeTime: mm.life[1] / xb,
        minEmitPower: mm.power[0] * xb,
        maxEmitPower: mm.power[1] * xb,
        minSize: mm.size[0],
        maxSize: mm.size[1],
        emitRate: 0,
        gravity: [0, mm.lift * xb * xb, 0],
        dir1: [-mm.spread, 1, -mm.spread],
        dir2: [mm.spread, 1, mm.spread],
        colorGradients: [{
          timeFraction: 0,
          minColor: [Qm, am, Xm, mm.alpha],
          maxColor: [Om, nm, gm, mm.alpha]
        }, {
          timeFraction: 1,
          minColor: [Qm, am, Xm, 0],
          maxColor: [Om, nm, gm, 0]
        }],
        blendMode: mm.blendMode
      }
    }
    class yb {
      constructor(mm) {
        this.fixed = mm, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
      }
      puff(mm, xm, Qm) {
        var am;
        if (Qm === this.lastFrame) return !1;
        this.lastFrame = Qm;
        const Xm = this.at;
        Xm[0] = xm[0] + .5, Xm[1] = xm[1] + 1.025, Xm[2] = xm[2] + .5;
        const Om = null !== (am = this.fixed) && void 0 !== am ? am : gm() ? ab : Qb;
        let nm = this.particles.get(Om);
        return nm || (nm = mm.createParticles(function(mm) {
          return Kb(mm, Math.ceil(12 * mm.count * mm.life[1]) + mm.count)
        }(Om), {
          pos: Xm,
          half: cb
        }), this.particles.set(Om, nm)), nm.moveTo(Xm), nm.emit(Om.count), !0
      }
      dispose() {
        for (const mm of this.particles.values()) mm.stop();
        this.particles.clear()
      }
    }
    class eb {
      constructor() {
        this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this.frame = 0
      }
      index(mm) {
        this.indexed = !0;
        for (const xm of ux) {
          const Qm = Yb(xm);
          for (let am = 1; am <= 4; am++) {
            const Xm = mm.blockNameToBlockId(`${xm}|meta|rot${am}|Running`, !0);
            if (null === Xm) continue;
            let Om = this.pufferIndexByStyle.get(Qm);
            void 0 === Om && (Om = this.pufferList.push(new yb(Qm === Qb ? null : Qm)) - 1, this.pufferIndexByStyle.set(Qm, Om)), this.pufferIndexById[Xm] = Om + 1
          }
        }
      }
      onAfterRender(mm, xm) {
        this.indexed || this.index(mm);
        const Qm = performance.now(),
          am = 0 === this.lastMs ? 0 : Math.min(Qm - this.lastMs, 250) / 1e3;
        this.lastMs = Qm, this.frame++, mm.particlesEnabled() ? (this.scan(mm, xm), this.puff(mm, am)) : this.sources = []
      }
      dispose() {
        for (const mm of this.pufferList) mm.dispose();
        this.sources = [], this.found = []
      }
      scan(mm, xm) {
        0 === this.scanRow && (this.origin = [Math.floor(xm[0]) - 12, Math.floor(xm[1]) - 6, Math.floor(xm[2]) - 12]);
        const Qm = Math.min(this.scanRow + 16, 325),
          [am, Xm, Om] = this.origin,
          nm = this.hits;
        nm.length = 0;
        for (let gm = this.scanRow; gm < Qm; gm++) {
          const xm = am + gm % 25,
            Qm = Xm + Math.floor(gm / 25);
          mm.scanBlocks(xm, Qm, Om, xm + 1, Qm + 1, Om + 25, this.pufferIndexById, nm)
        }
        for (let gm = 0; gm < nm.length; gm += 4) {
          const mm = nm[gm + 3];
          this.found.push({
            pos: [nm[gm], nm[gm + 1], nm[gm + 2]],
            qY: mm,
            puffer: this.pufferList[this.pufferIndexById[mm] - 1]
          })
        }
        this.scanRow = Qm, 325 === Qm && (this.sources = this.found, this.found = [], this.scanRow = 0)
      }
      puff(mm, xm) {
        const Qm = this.sources.length;
        if (0 !== Qm) {
          this.budget = Math.min(this.budget + Math.min(Qm / 1.2, 12) * xm, 2);
          for (let xm = 0; xm < Qm && this.budget >= 1; xm++) {
            const xm = this.sources[this.cursor % Qm];
            this.cursor = (this.cursor + 1) % Qm, mm.getBlockId(xm.pos[0], xm.pos[1], xm.pos[2]) === xm.qY && (xm.puffer.puff(mm, xm.pos, this.frame) && this.budget--)
          }
        } else this.budget = 0
      }
    }
    const Fb = {
        ...Xb([190, 255, 150]),
        size: [.16, .26],
        life: [.6, 1],
        power: [1, 1.8],
        count: 5
      },
      bb = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];

    function Vb(mm) {
      return 0 === mm.spots.length ? 0 : Math.min(1 * mm.level, 4)
    }

    function Db(mm) {
      return 0 === mm.glass.length ? 0 : Math.min(.75 * mm.level, 3)
    }

    function ub(mm) {
      return `${mm.ctrl.join(",")}:${mm.rot}:${mm.cu},${mm.cv}:${mm.w},${mm.h},${mm.d}`
    }

    function Pb(mm, xm) {
      const Qm = xm.w - 2,
        am = xm.h - 2,
        Xm = xm.d - 2,
        Om = [];
      for (let nm = 0; nm < Qm * am * Xm; nm++) {
        const gm = nm % Qm,
          Ym = Math.floor(nm / Qm) % Xm,
          cm = Math.floor(nm / (Qm * Xm));
        if (gm > 0 && gm < Qm - 1 && Ym > 0 && Ym < Xm - 1 && cm > 0 && cm < am - 1) continue;
        const Km = lQ(xm, jQ(xm, nm)),
          ym = bF(mm, Km);
        if (null !== ym && "Fuel Rod" === JQ(ym))
          for (const xm of bb) {
            const Qm = [Km[0] + xm[0], Km[1] + xm[1], Km[2] + xm[2]];
            Jb(mm, Qm) && Om.push(Ab(Qm, xm))
          }
      }
      return Om
    }

    function tb(mm, xm) {
      const {
        lo: Qm,
        hi: am
      } = eY(xm), Xm = [];
      for (let Om = Qm[0]; Om < am[0]; Om++)
        for (let xm = Qm[1]; xm < am[1]; xm++) {
          const nm = Om === Qm[0] || Om === am[0] - 1 || xm === Qm[1] || xm === am[1] - 1 ? 1 : Math.max(1, am[2] - 1 - Qm[2]);
          for (let gm = Qm[2]; gm < am[2]; gm += nm) {
            const nm = [Om, xm, gm];
            if (!Jb(mm, nm)) continue;
            const Ym = Om === Qm[0] ? bb[1] : Om === am[0] - 1 ? bb[0] : gm === Qm[2] ? bb[5] : gm === am[2] - 1 ? bb[4] : xm === Qm[1] ? bb[3] : bb[2];
            Xm.push(Ab(nm, Ym))
          }
        }
      return Xm
    }

    function Jb(mm, xm) {
      const Qm = bF(mm, xm);
      return null !== Qm && "Reactor Glass" === JQ(Qm)
    }

    function Ab(mm, xm) {
      return [
        [mm[0] + .5 + .55 * xm[0], mm[1] + .5 + .55 * xm[1], mm[2] + .5 + .55 * xm[2]],
        [0 === xm[0] ? .4 : .02, 0 === xm[1] ? .4 : .02, 0 === xm[2] ? .4 : .02]
      ]
    }
    class Zb {
      constructor() {
        this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
      }
      update(mm, xm, Qm, am) {
        const Xm = [],
          Om = new Set;
        for (const cm of xm) {
          var nm, gm, Ym;
          const {
            box: xm
          } = cm;
          if ("reactor" !== cm.kind || cm.level <= 0 || (xm.ctrl[0] - Qm[0]) ** 2 + (xm.ctrl[1] - Qm[1]) ** 2 + (xm.ctrl[2] - Qm[2]) ** 2 > 576) continue;
          const Km = ub(xm);
          Om.add(Km);
          let ym = this.spots.get(Km);
          if ((!ym || am - ym.at > 3e3) && (ym = {
              at: am,
              spots: Pb(mm, xm),
              glass: tb(mm, xm)
            }, this.spots.set(Km, ym)), 0 === ym.spots.length && 0 === ym.glass.length) continue;
          const em = this.sparking.find((mm => mm.key === Km));
          Xm.push({
            key: Km,
            level: cm.level,
            spots: ym.spots,
            glass: ym.glass,
            budget: null !== (nm = null === em || void 0 === em ? void 0 : em.budget) && void 0 !== nm ? nm : 0,
            cursor: null !== (gm = null === em || void 0 === em ? void 0 : em.cursor) && void 0 !== gm ? gm : 0,
            glassBudget: null !== (Ym = null === em || void 0 === em ? void 0 : em.glassBudget) && void 0 !== Ym ? Ym : 0
          })
        }
        for (const cm of this.spots.keys()) Om.has(cm) || this.spots.delete(cm);
        this.sparking = Xm
      }
      emit(mm, xm, Qm) {
        var am;
        if (0 === this.sparking.length || !mm.particlesEnabled() || Qm === this.lastFrame) return;
        this.lastFrame = Qm;
        let Xm = 0,
          Om = 0;
        for (const bm of this.sparking) Xm += Vb(bm), Om += Db(bm);
        const nm = Xm > 8 ? 8 / Xm : 1,
          gm = Om > 6 ? 6 / Om : 1;
        let Ym, cm = null,
          Km = null;
        for (const bm of this.sparking) bm.budget = Math.min(bm.budget + Vb(bm) * nm * xm, 2), bm.budget >= 1 && (!cm || bm.budget > cm.budget) && (cm = bm), bm.glassBudget = Math.min(bm.glassBudget + Db(bm) * gm * xm, 2), bm.glassBudget >= 1 && (!Km || bm.glassBudget > Km.glassBudget) && (Km = bm);
        if (cm) cm.budget--, Ym = cm.spots[cm.cursor++ % cm.spots.length];
        else {
          if (!Km) return;
          Km.glassBudget--, Ym = Km.glass[Math.floor(Math.random() * Km.glass.length)]
        }
        const [ym, em] = Ym, Fm = null !== (am = this.emitter) && void 0 !== am ? am : this.create(mm, ym, em);
        Fm.moveTo(ym, em), Fm.emit(Fb.count)
      }
      dispose() {
        var mm;
        null === (mm = this.emitter) || void 0 === mm || mm.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
      }
      create(mm, xm, Qm) {
        const am = Math.ceil(14 * Fb.count * Fb.life[1]) + Fb.count;
        return this.emitter = mm.createParticles(Kb(Fb, am), {
          pos: xm,
          half: Qm
        }), this.emitter
      }
    }
    const kb = [2, 3.2],
      ob = 1 / 3,
      Sb = 1 / .6,
      Tb = {
        texture: vb,
        capacity: Math.ceil(18 * kb[1]) + 4,
        minLifeTime: kb[0] / Sb,
        maxLifeTime: kb[1] / Sb,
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
        blendMode: Vg.d.Standard
      };
    class rb {
      constructor(mm) {
        this.plans = mm, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new Zb, this.frame = 0, this.outline = new mb(mm)
      }
      onAfterRender(mm, xm, Qm) {
        const am = performance.now(),
          Xm = 0 === this.lastMs ? 0 : Math.min(am - this.lastMs, 250) / 1e3;
        if (this.lastMs = am, this.outline.fade(mm, am), this.puff(mm, Xm, Qm), this.sparks.emit(mm, Xm, this.frame++), am - this.lastCheckMs < 150) return;
        this.lastCheckMs = am;
        const Om = this.plans.all().filter((mm => mm.formed && db(mm.box.ctrl, Qm) <= 4096));
        this.plumes = Om.filter((mm => "reactor" === mm.kind && mm.level > 0)).map((mm => ({
          box: mm.box,
          level: mm.level
        }))), this.updateHums(mm, xm, Om, Qm), this.sparks.update(mm, Om, Qm, am), this.chimeFormed(mm, xm, Om, am)
      }
      dispose(mm) {
        var xm;
        this.outline.dispose(mm), null === (xm = this.steam) || void 0 === xm || xm.dispose(), this.steam = null, this.sparks.dispose();
        for (const Qm of this.hums.values()) Qm.stop();
        this.hums.clear()
      }
      chimeFormed(mm, xm, Qm, am) {
        const Xm = this.outline.check(mm, Qm, am);
        Xm && mm.playSound(xm, "exp_levelup", .6, 1, {
          OX: [Xm.box.ctrl[0] + .5, Xm.box.ctrl[1], Xm.box.ctrl[2] + .5],
          maxHearDist: 64
        })
      }
      puff(mm, xm, Qm) {
        const am = this.plumes;
        if (0 === am.length || !mm.particlesEnabled()) return void(this.plumeBudget = 0);
        const Xm = am.reduce(((mm, xm) => mm + 3 * xm.level), 0);
        if (this.plumeBudget = Math.min(this.plumeBudget + Xm * xm, 3), this.plumeBudget < 1) return;
        this.plumeBudget--;
        let Om = this.plumeCursor % (Xm / 3);
        this.plumeCursor++;
        let nm = am[0];
        for (const ym of am) {
          if (Om < ym.level) {
            nm = ym;
            break
          }
          Om -= ym.level
        }
        const {
          lo: gm,
          hi: Ym
        } = eY(nm.box);
        if (function(mm, xm, Qm) {
            const am = Math.max(mm[0] - Qm[0], 0, Qm[0] - xm[0]),
              Xm = Math.max(mm[2] - Qm[2], 0, Qm[2] - xm[2]);
            return Math.hypot(am, Qm[1] - xm[1], Xm)
          }(gm, Ym, Qm) < 6 && Math.random() > ob) return;
        const cm = [(gm[0] + Ym[0]) / 2, Ym[1] + .05, (gm[2] + Ym[2]) / 2],
          Km = [(Ym[0] - gm[0]) / 2 - .5, .05, (Ym[2] - gm[2]) / 2 - .5];
        this.steam ??= mm.createParticles(Tb, {
          pos: cm,
          half: Km
        }), this.steam.moveTo(cm, Km), this.steam.emit(1)
      }
      updateHums(mm, xm, Qm, am) {
        const Xm = new Map;
        for (const nm of Qm) "reactor" === nm.kind && nm.level > 0 && db(nm.box.ctrl, am) <= 576 && Xm.set(`${Om=nm.box.ctrl,`${Om[0]},${Om[1]},${Om[2]}`}:${nm.level}`, nm);
        var Om;
        for (const [nm, gm] of this.hums) Xm.has(nm) || (gm.stop(), this.hums.delete(nm));
        for (const [nm, gm] of Xm) {
          if (this.hums.has(nm)) continue;
          const {
            lo: Qm,
            hi: am
          } = eY(gm.box), Xm = [(Qm[0] + am[0]) / 2, Qm[1], (Qm[2] + am[2]) / 2], Om = mm.playSound(xm, "rocketEngineLoop", .08 + .06 * gm.level, .55, {
            OX: Xm,
            maxHearDist: 26,
            refDistance: 4
          }, !0);
          Om && this.hums.set(nm, Om)
        }
      }
    }

    function db(mm, xm) {
      return (mm[0] - xm[0]) ** 2 + (mm[1] - xm[1]) ** 2 + (mm[2] - xm[2]) ** 2
    }
    class sb {
      constructor() {
        this.snapshot = {
          fuse: null,
          blast: null
        }, this.listeners = new Set
      }
      My(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
        const am = [mm.baf2BombAt[0], mm.baf2BombAt[1], mm.baf2BombAt[2]],
          Xm = mm.baf2BombR;
        if (mm.baf2BombBoom) {
          const mm = Math.hypot(xm[0] - am[0], xm[1] - am[1], xm[2] - am[2]);
          this.LK({
            fuse: null,
            blast: {
              at: am,
              r: Xm,
              receivedAt: Qm,
              distance: mm,
              flash: mm <= 3 * Xm
            }
          })
        } else this.LK({
          ...this.snapshot,
          fuse: mm.baf2BombMs > 0 ? {
            at: am,
            r: Xm,
            endsAt: Qm + mm.baf2BombMs
          } : null
        })
      }
      get() {
        return this.snapshot
      }
      subscribe(mm) {
        return this.listeners.add(mm), () => {
          this.listeners.delete(mm)
        }
      }
      dispose() {
        this.listeners.clear(), this.snapshot = {
          fuse: null,
          blast: null
        }
      }
      LK(mm) {
        this.snapshot = mm;
        for (const xm of this.listeners) xm()
      }
    }
    const Gb = (0, am.memo)((function(mm) {
      var xm;
      let {
        store: Qm
      } = mm;
      const {
        t: Xm
      } = (0, FX.A)(), [Om, nm] = (0, am.useState)((() => Qm.get())), [gm, Ym] = (0, am.useState)((() => performance.now()));
      (0, am.useEffect)((() => (nm(Qm.get()), Qm.subscribe((() => {
        nm(Qm.get()), Ym(performance.now())
      })))), [Qm]);
      const {
        fuse: cm,
        blast: Km
      } = Om;
      (0, am.useEffect)((() => {
        if (!cm) return;
        const mm = setInterval((() => {
          Ym(performance.now())
        }), 250);
        return () => {
          clearInterval(mm)
        }
      }), [cm]);
      const [ym, em] = (0, am.useState)(!1);
      (0, am.useEffect)((() => {
        if (null === Km || void 0 === Km || !Km.flash) return;
        em(!0);
        const mm = setTimeout((() => {
          em(!1)
        }), 2500);
        return () => {
          clearTimeout(mm)
        }
      }), [Km]);
      const Fm = cm ? function(mm, xm) {
        return mm.endsAt <= xm ? 0 : Math.ceil((mm.endsAt - xm) / 1e3)
      }(cm, gm) : 0;
      return (0, vO.jsxs)(vO.Fragment, {
        children: [Fm > 0 && (0, vO.jsx)("div", {
          className: "Baf2RxSiren Baf2BombSiren",
          role: "alert",
          children: Xm("buildAFactory2Game:bombCountdown", {
            amount: String(Fm),
            radius: String(null !== (xm = null === cm || void 0 === cm ? void 0 : cm.r) && void 0 !== xm ? xm : 0)
          })
        }), ym && (0, vO.jsx)("div", {
          className: "Baf2RxBoom Baf2BombFlash"
        })]
      })
    }));

    function fb(mm) {
      const xm = Math.min(4, Math.max(1, mm / 32));
      return {
        capHeight: Math.min(160, Math.max(40, 5 * mm / 4)),
        capSpread: Math.min(5 * mm / 8, 24 * xm),
        capThick: 6 * xm,
        stemHalfWidth: 3 * xm,
        puffScale: xm
      }
    }
    class hb {
      constructor() {
        this.held = !1
      }
      hold(mm) {
        mm.getCameraFar() < 1e3 && (mm.setCameraFar(1e3), this.held = !0)
      }
      release(mm) {
        this.held && (this.held = !1, mm.setCameraFar(null))
      }
    }
    const Ub = 1 / .6,
      Nb = [.2, .1, .2],
      wb = [
        ["cannonFire1", 1, .3],
        ["cannonFire2", .8, .25]
      ],
      Ib = {
        count: 200,
        fromMs: 0,
        toMs: 2e4,
        life: [8, 10],
        size: [3, 5],
        blend: Vg.d.Standard,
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
      Eb = {
        count: 280,
        fromMs: 2e3,
        toMs: 2e4,
        life: [10, 12],
        size: [7, 11],
        blend: Vg.d.Standard,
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
      Bb = {
        count: 100,
        fromMs: 0,
        toMs: 900,
        life: [4, 5.5],
        size: [2, 3.5],
        blend: Vg.d.Standard,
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
      pb = {
        texture: vb,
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
        blendMode: Vg.d.Add
      };
    class lb {
      constructor(mm) {
        this.store = mm, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new hb, this.timers = []
      }
      onAfterRender(mm, xm) {
        const Qm = performance.now(),
          am = 0 === this.lastMs ? 0 : Math.min(Qm - this.lastMs, 250) / 1e3;
        this.lastMs = Qm;
        const {
          fuse: Xm,
          blast: Om
        } = this.store.get();
        null !== Om && Om !== this.shownBlast && (this.shownBlast = Om, this.startBlast(mm, xm, Om, Qm));
        const nm = mm.particlesEnabled();
        null !== Xm && Xm.endsAt > Qm && nm ? this.emitBeacon(mm, Xm, am, Qm) : this.beaconBudget = 0, null !== this.cloud && (Qm - this.cloud.startMs > 33e3 ? this.disposeCloud(mm) : (this.far.hold(mm), nm && this.emitCloud(mm, am, Qm)))
      }
      dispose(mm) {
        var xm;
        null === (xm = this.beacon) || void 0 === xm || xm.dispose(), this.beacon = null, this.disposeCloud(mm);
        for (const Qm of this.timers) clearTimeout(Qm);
        this.timers.length = 0
      }
      emitBeacon(mm, xm, Qm, am) {
        const Xm = xm.endsAt - am < 5e3 ? 350 : 1e3,
          Om = .5 + .5 * Math.sin(2 * Math.PI * am / Xm);
        if (this.beaconBudget = Math.min(this.beaconBudget + 40 * Om * Qm, 4), this.beaconBudget < 1) return;
        const nm = Math.floor(this.beaconBudget);
        this.beaconBudget -= nm;
        const [gm, Ym, cm] = xm.at, Km = [gm + .5, Ym + 1.1, cm + .5];
        this.beacon ??= mm.createParticles(pb, {
          pos: Km,
          half: Nb
        }), this.beacon.moveTo(Km), this.beacon.emit(nm)
      }
      startBlast(mm, xm, Qm, am) {
        var Xm;
        null === (Xm = this.beacon) || void 0 === Xm || Xm.dispose(), this.beacon = null, this.disposeCloud(mm);
        const Om = (0, Fg.isMobile)() ? .5 : 1;
        this.streams = [Ib, Eb, Bb].map((mm => {
          const xm = Math.round(mm.count * Om);
          return {
            spec: mm,
            particles: null,
            rate: xm / ((mm.toMs - mm.fromMs) / 1e3),
            budget: 0,
            left: xm
          }
        })), this.cloud = {
          blast: Qm,
          startMs: am
        };
        const nm = Math.max(.25, 1 - Qm.distance / (6 * Qm.r)),
          gm = Qm.distance / 150 * 1e3;
        this.timers.push(setTimeout((() => {
          for (const [Qm, am, Xm] of wb) ib(mm, xm, Qm, nm * am, Xm)
        }), gm))
      }
      emitCloud(mm, xm, Qm) {
        const {
          blast: am,
          startMs: Xm
        } = this.cloud, Om = Qm - Xm, [nm, gm, Ym] = am.at, cm = fb(am.r);
        for (const Km of this.streams) {
          const {
            spec: Qm
          } = Km;
          if (Km.left <= 0 || Om < Qm.fromMs) continue;
          Km.budget += Km.rate * xm;
          const Xm = Math.min(Math.floor(Km.budget), Km.left);
          if (Xm < 1) continue;
          Km.budget -= Xm, Km.left -= Xm;
          const ym = Km.particles ??= this.createStream(mm, Qm, am);
          if (Qm === Ib) {
            const mm = cm.stemHalfWidth;
            ym.moveTo([nm, gm + 1, Ym], [mm, 1, mm])
          } else if (Qm === Eb) {
            const mm = cm.capSpread * Math.min(1, (Om - Qm.fromMs) / 3e3),
              xm = Math.sqrt(Math.random()),
              am = 2 * Math.random() * Math.PI,
              Xm = Math.cos(am) * xm,
              Km = Math.sin(am) * xm,
              em = nm + Xm * mm,
              Fm = Ym + Km * mm,
              bm = cm.capThick,
              Vm = gm + cm.capHeight + bm * (1 - xm * xm) * 2;
            ym.setDirections([.7 * Xm, .05, .7 * Km], [Xm, .2, Km]), ym.moveTo([em, Vm, Fm], [bm, bm, bm])
          } else {
            this.ringAngle += 2.39996;
            const mm = Math.cos(this.ringAngle),
              xm = Math.sin(this.ringAngle);
            ym.setDirections([mm, .05, xm], [mm, .1, xm]), ym.moveTo([nm + 2 * mm, gm + .5, Ym + 2 * xm], [0, .5, 0])
          }
          ym.emit(Xm)
        }
      }
      createStream(mm, xm, Qm) {
        const {
          r: am
        } = Qm, Xm = Math.max(xm.life[0], am / 25), Om = xm === Bb ? [.9 * Xm, Xm] : xm.life, nm = fb(am), gm = xm === Bb ? 1 : nm.puffScale, Ym = {
          texture: vb,
          capacity: xm.count + 4,
          minLifeTime: Om[0] / Ub,
          maxLifeTime: Om[1] / Ub,
          minSize: xm.size[0] * gm,
          maxSize: xm.size[1] * gm,
          minEmitPower: 0,
          maxEmitPower: 0,
          emitRate: 0,
          gravity: [0, xm.gravity * Ub * Ub, 0],
          colorGradients: [{
            timeFraction: 0,
            minColor: xm.from[0],
            maxColor: xm.from[1]
          }, {
            timeFraction: .6,
            minColor: Mb(xm.from[0], xm.to[0]),
            maxColor: Mb(xm.from[1], xm.to[1])
          }, {
            timeFraction: 1,
            minColor: xm.to[0],
            maxColor: xm.to[1]
          }],
          blendMode: xm.blend
        };
        if (xm === Ib) {
          const mm = nm.capHeight / ((Om[0] + Om[1]) / 2);
          Ym.minEmitPower = .9 * mm * Ub, Ym.maxEmitPower = 1.05 * mm * Ub, Ym.dir1 = [-.1, 1, -.1], Ym.dir2 = [.1, 1, .1]
        } else xm === Eb ? (Ym.minEmitPower = 1.2, Ym.maxEmitPower = 2, Ym.dir1 = [-1, .05, -1], Ym.dir2 = [1, .2, 1]) : (Ym.minEmitPower = 39.583333333333336, Ym.maxEmitPower = 41.66666666666667, Ym.dir1 = [1, 0, 0], Ym.dir2 = [1, 0, 0]);
        return mm.createParticles(Ym, {
          pos: Qm.at
        })
      }
      disposeCloud(mm) {
        for (const Qm of this.streams) {
          var xm;
          null === (xm = Qm.particles) || void 0 === xm || xm.dispose()
        }
        this.streams = [], this.cloud = null, this.far.release(mm)
      }
    }

    function Mb(mm, xm) {
      return [(mm[0] + xm[0]) / 2, (mm[1] + xm[1]) / 2, (mm[2] + xm[2]) / 2, .75 * mm[3]]
    }

    function ib(mm, xm, Qm, am, Xm) {
      try {
        mm.playSound(xm, Qm, am, Xm)
      } catch (Om) {
        console.error(Om)
      }
    }
    const Wb = {
        capacity: 720,
        perS: 100
      },
      jb = {
        capacity: 320,
        perS: 44
      };
    class qb {
      constructor() {
        this.zone = null, this.endsAt = 0
      }
      start(mm, xm) {
        this.zone = {
          centre: [...mm.centre],
          r: mm.r,
          band: mm.band ? [mm.band[0], mm.band[1]] : void 0
        }, this.endsAt = xm
      }
      stop() {
        this.zone = null
      }
      My(mm, xm) {
        const {
          baf2FalloutMs: Qm,
          baf2FalloutAt: am,
          baf2FalloutR: Xm,
          baf2FalloutY: Om
        } = mm;
        Qm > 0 && am && void 0 !== Xm ? this.start({
          centre: am,
          r: Xm,
          band: Om
        }, xm + Qm) : this.stop()
      }
      perS(mm, xm, Qm) {
        const am = this.zone;
        if (!am) return 0;
        const Xm = this.endsAt - mm;
        return Xm <= 0 ? (this.zone = null, 0) : am.band && (xm[1] < am.band[0] || xm[1] > am.band[1]) || Math.hypot(xm[0] - am.centre[0], xm[2] - am.centre[2]) > am.r ? 0 : Qm.perS * Math.min(1, Xm / 5e3)
      }
    }
    const zb = [5, 7],
      Lb = [24, 8, 24],
      Cb = .5,
      Rb = 1 / .6,
      Hb = [{
        rgba: [150, 150, 140, .85],
        share: .7
      }, {
        rgba: [120, 225, 90, .9],
        share: .3
      }];
    class mV {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Fg.isMobile)();
        this.state = new qb, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(mm) {
          return mm ? jb : Wb
        }(mm)
      }
      startFallout(mm, xm) {
        this.state.start(mm, xm)
      }
      stopFallout() {
        this.state.stop()
      }
      My(mm) {
        this.state.My(mm, performance.now())
      }
      onAfterRender(mm, xm) {
        var Qm;
        const am = performance.now(),
          Xm = 0 === this.lastMs ? 0 : Math.min(am - this.lastMs, 250) / 1e3;
        this.lastMs = am;
        const Om = this.state.perS(am, xm, this.tier);
        if (Om <= 0 || !mm.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + Om * Xm, Om / 4);
        const nm = Math.floor(this.budget);
        if (nm < 1) return;
        this.budget -= nm;
        const gm = this.at;
        gm[0] = xm[0], gm[1] = xm[1] + 12, gm[2] = xm[2];
        const Ym = null !== (Qm = this.systems) && void 0 !== Qm ? Qm : this.create(mm, gm),
          cm = this.amounts;
        cm[0] = 0, cm[1] = 0;
        for (let Km = 0; Km < nm; Km++) cm[Math.random() < .3 ? 1 : 0]++;
        for (let Km = 0; Km < Ym.length; Km++) cm[Km] > 0 && (Ym[Km].moveTo(gm, Lb), Ym[Km].emit(cm[Km]))
      }
      dispose() {
        for (const xm of null !== (mm = this.systems) && void 0 !== mm ? mm : []) {
          var mm;
          xm.dispose()
        }
        this.systems = null, this.state.stop()
      }
      create(mm, xm) {
        return this.systems = Hb.map((Qm => {
          let {
            rgba: [am, Xm, Om, nm],
            share: gm
          } = Qm;
          const Ym = {
            texture: "square_particle",
            capacity: Math.ceil(this.tier.capacity * gm),
            minLifeTime: zb[0] / Rb,
            maxLifeTime: zb[1] / Rb,
            minEmitPower: 1.3333333333333335,
            maxEmitPower: 1.3333333333333335,
            minSize: .16,
            maxSize: .36,
            emitRate: 0,
            gravity: [0, 0, 0],
            dir1: [-.5, -1, -.5],
            dir2: [Cb, -1, Cb],
            colorGradients: [{
              timeFraction: 0,
              minColor: [am, Xm, Om, 0]
            }, {
              timeFraction: .15,
              minColor: [am, Xm, Om, nm]
            }, {
              timeFraction: .8,
              minColor: [am, Xm, Om, nm]
            }, {
              timeFraction: 1,
              minColor: [am, Xm, Om, 0]
            }],
            blendMode: Vg.d.Standard
          };
          return mm.createParticles(Ym, {
            pos: xm,
            half: Lb
          })
        })), this.systems
      }
    }
    const xV = {
      1: [0, 0, 1],
      2: [1, 0, 0],
      3: [0, 0, -1],
      4: [-1, 0, 0]
    };

    function QV(mm) {
      const xm = /\|rot(\d)/.exec(mm);
      return xV[xm ? Number(xm[1]) : 1]
    }
    var aV = Qm(438),
      XV = Qm(65981);
    const OV = new Set(aV.h);

    function nV(mm) {
      if (-2 !== mm.count) return null;
      const xm = Rm(mm.item);
      return null !== xm && OV.has(xm) ? xm : null
    }

    function gV(mm) {
      const {
        width: xm,
        height: Qm
      } = (0, XV.d)(mm).hitBoxDimensions;
      return .55 / Math.max(xm, Qm)
    }

    function YV(mm, xm, Qm) {
      if (!Qm) return !1;
      const am = mm[0] + .5 - xm[0],
        Xm = mm[1] + .5 - xm[1],
        Om = mm[2] + .5 - xm[2];
      return am * am + Xm * Xm + Om * Om <= 576
    }

    function vV(mm, xm) {
      return Math.atan2(mm[0], mm[2]) + Math.PI + xm
    }

    function cV(mm, xm) {
      const Qm = 2 * Math.PI;
      return (mm + Qm * xm / 1e4) % Qm
    }
    class KV {
      constructor(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.labels = mm, this.now = xm, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = mm.subscribe((() => {
          this.sync()
        }))
      }
      onAfterRender(mm, xm) {
        if (0 === this.farms.size) return;
        const Qm = this.now(),
          am = Number.isNaN(this.frameMs) ? 0 : Math.min(Qm - this.frameMs, 100);
        this.frameMs = Qm, Qm - this.checkedMs >= 1e3 && (this.checkedMs = Qm, this.check(mm, xm));
        for (const Xm of this.farms.values()) Xm.shown && Xm.running && null !== Xm.model && am > 0 && (Xm.spin = cV(Xm.spin, am), Xm.model.setPose(Xm.feet, vV(Xm.front, Xm.spin)))
      }
      dispose() {
        this.unsubscribe();
        for (const mm of this.farms.values()) this.drop(mm);
        this.farms.clear()
      }
      sync() {
        const mm = new Set;
        for (const xm of this.labels.list()) {
          const Qm = nV(xm);
          if (null === Qm) continue;
          mm.add(xm.key);
          const am = this.farms.get(xm.key);
          if ((null === am || void 0 === am ? void 0 : am.mob) === Qm) continue;
          am && this.drop(am);
          const [Xm, Om, nm] = xm.pos;
          this.farms.set(xm.key, {
            pos: xm.pos,
            feet: [Xm + .5, Om + 1, nm + .5],
            mob: Qm,
            model: null,
            shown: !1,
            running: !1,
            front: [0, 0, 1],
            spin: 0
          })
        }
        for (const [xm, Qm] of this.farms) mm.has(xm) || (this.drop(Qm), this.farms.delete(xm));
        this.checkedMs = -1 / 0
      }
      check(mm, xm) {
        for (const Qm of this.farms.values()) {
          const [am, Xm, Om] = Qm.pos, nm = bF(mm, Qm.pos);
          null !== nm && JQ(nm) === im && YV(Qm.pos, xm, "Air" === bF(mm, [am, Xm + 1, Om])) ? (Qm.running = nm.endsWith("|Running"), Qm.front = QV(nm), null === Qm.model && (Qm.model = mm.createMobModel(Qm.mob, gV(Qm.mob)), null === Qm.model) || (Qm.model.setPose(Qm.feet, vV(Qm.front, Qm.spin)), Qm.shown || (Qm.model.setVisible(!0), Qm.shown = !0))) : (Qm.shown && null !== Qm.model && Qm.model.setVisible(!1), Qm.shown = !1)
        }
      }
      drop(mm) {
        var xm;
        null === (xm = mm.model) || void 0 === xm || xm.dispose(), mm.model = null, mm.shown = !1
      }
    }
    class yV {
      constructor() {
        this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
      }
      onBeams(mm) {
        var xm;
        this.island = mm.baf2ColIsland, this.islandSite = (xm = mm.baf2ColSite) && 8 === xm.length ? {
          spawnXZ: [xm[0], xm[1]],
          coreXZ: [xm[2], xm[3]],
          minXZ: [xm[4], xm[5]],
          maxXZ: [xm[6], xm[7]]
        } : null, this.views = mm.baf2ColList.map((mm => ({
          entry: Kx(mm)
        }))), this.beamsVersion++, this.emit()
      }
      onStatus(mm) {
        this.status = mm, this.emit()
      }
      onOpen(mm) {
        this.openHeld = mm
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
        return this.views.map((mm => mm.entry))
      }
      entryAtRoot(mm) {
        var xm;
        return null === (xm = this.views.find((xm => {
          let {
            entry: Qm
          } = xm;
          return Qm.focus[0] === mm[0] && Qm.focus[1] === mm[1] + 1 && Qm.focus[2] === mm[2]
        }))) || void 0 === xm ? void 0 : xm.entry
      }
      getStatus() {
        return this.status
      }
      version() {
        return this.beamsVersion
      }
      lookLine(mm, xm) {
        return uY(this.entries(), mm, xm)
      }
      lookSource() {
        return {
          handles: mm => aa(mm) >= 0 || Xa(mm),
          line: (mm, xm) => this.lookLine(mm, xm),
          version: () => this.beamsVersion
        }
      }
      subscribe(mm) {
        return this.listeners.add(mm), () => {
          this.listeners.delete(mm)
        }
      }
      dispose() {
        this.listeners.clear(), this.island = null, this.views = [], this.status = null, this.openHeld = null
      }
      emit() {
        for (const mm of this.listeners) mm()
      }
    }
    const eV = {
      positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((mm => mm / 2)),
      indices: [0, 4, 8, 12, 16, 20].flatMap((mm => [mm, mm + 1, mm + 2, mm, mm + 2, mm + 3]))
    };

    function FV(mm, xm, Qm, am, Xm, Om, nm) {
      let gm = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      const Ym = Math.cos(gm),
        cm = Math.sin(gm),
        Km = mm.positions.length / 3,
        {
          positions: ym,
          indices: em
        } = eV;
      for (let Fm = 0; Fm < ym.length; Fm += 3) {
        const gm = ym[Fm] * Xm,
          Km = ym[Fm + 2] * nm;
        mm.positions.push(xm + gm * Ym + Km * cm, Qm + ym[Fm + 1] * Om, am - gm * cm + Km * Ym)
      }
      for (const Fm of em) mm.indices.push(Km + Fm)
    }

    function bV(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return xm < 1 ? {
        rgb: mm,
        alpha: xm
      } : {
        rgb: mm,
        alpha: 1,
        opaque: !0
      }
    }
    class VV {
      constructor(mm, xm) {
        this.style = mm, this.perSource = xm, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
      }
      setSources(mm) {
        this.sources = mm, 0 === mm.length && (this.budget = 0)
      }
      Py(mm, xm, Qm) {
        const am = this.sources.length;
        if (0 !== am) {
          var Xm, Om;
          this.budget = Math.min(this.budget + (Xm = am, Om = this.perSource, Math.min(Xm * Om, fY) * xm), 2);
          for (let xm = 0; xm < am && this.budget >= 1; xm++) {
            const xm = this.sources[this.cursor % am];
            this.cursor = (this.cursor + 1) % am;
            if (!(Math.max(Math.abs(xm.x - Qm[0]), Math.abs(xm.y - Qm[1]), Math.abs(xm.z - Qm[2])) > 32)) return this.puff(mm, xm), void this.budget--
          }
        }
      }
      dispose() {
        var mm;
        null === (mm = this.particles) || void 0 === mm || mm.dispose(), this.particles = null, this.sources = []
      }
      puff(mm, xm) {
        let {
          x: Qm,
          y: am,
          z: Xm,
          h: Om,
          faces: nm
        } = xm;
        const gm = function(mm, xm, Qm, am, Xm) {
            const [Om, nm, gm] = Xm[Math.floor(Math.random() * Xm.length)], Ym = .04, cm = (mm, xm, Qm) => mm > 0 ? xm + Qm + Ym : mm < 0 ? xm - Ym : xm + .1, Km = (mm, xm, Qm) => mm > 0 ? xm + Qm + Ym : mm < 0 ? xm - Ym : xm + Qm - .1, ym = [cm(Om, mm, 1), cm(nm, xm, am), cm(gm, Qm, 1)], em = [Km(Om, mm, 1), Km(nm, xm, am), Km(gm, Qm, 1)];
            return {
              pos: [(ym[0] + em[0]) / 2, (ym[1] + em[1]) / 2, (ym[2] + em[2]) / 2],
              half: [(em[0] - ym[0]) / 2, (em[1] - ym[1]) / 2, (em[2] - ym[2]) / 2],
              out: [Om, nm, gm]
            }
          }(Qm, am, Xm, Om, nm),
          {
            style: Ym
          } = this,
          cm = this.particles ??= mm.createParticles(Kb(Ym, Math.ceil(Ym.count * fY * Ym.life[1]) + 4), gm);
        cm.moveTo(gm.pos, gm.half);
        const [Km, ym, em] = gm.out, Fm = Ym.spread;
        cm.setDirections([Km - Fm, .6 + ym, em - Fm], [Km + Fm, 1 + ym, em + Fm]), cm.emit(Ym.count)
      }
    }
    const DV = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0]
    ];
    class uV {
      constructor() {
        this.green = new VV(UY.green, sY), this.pink = new VV(UY.pink, GY), this.colliders = [], this.lastMs = 0
      }
      setSources(mm) {
        this.colliders = mm;
        const xm = [],
          Qm = [];
        for (const am of mm) {
          const [mm, Xm, Om] = am.focus;
          xm.push({
            x: mm,
            y: Xm - 1,
            z: Om,
            h: 2,
            faces: DV
          });
          for (let xm = 0; xm < 4; xm++) {
            if (!am.live[xm]) continue;
            const [mm, Xm, Om] = ga(am.focus, xm, CQ.LASER_D), [nm, , gm] = na[xm], Ym = DV.filter((mm => mm[0] !== nm || mm[2] !== gm || 0 !== mm[1]));
            Qm.push({
              x: mm,
              y: Xm,
              z: Om,
              h: 1,
              faces: Ym
            })
          }
        }
        this.green.setSources(xm), this.pink.setSources(Qm)
      }
      onAfterRender(mm) {
        const xm = performance.now(),
          Qm = 0 === this.lastMs ? 0 : Math.min(xm - this.lastMs, 250) / 1e3;
        if (this.lastMs = xm, 0 === this.colliders.length || !mm.particlesEnabled()) return;
        const am = mm.getCameraPosition();
        this.green.Py(mm, Qm, am), this.pink.Py(mm, Qm, am)
      }
      dispose() {
        this.green.dispose(), this.pink.dispose(), this.colliders = []
      }
    }
    const PV = 1.04,
      tV = bV([1, 120 / 255, 220 / 255]),
      JV = bV([1, .25, .25], .35);
    class AV {
      constructor(mm) {
        this.store = mm, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new uV
      }
      onAfterRender(mm) {
        this.store.version() !== this.builtVersion && this.rebuild(mm);
        const xm = performance.now();
        for (const Qm of this.beams) {
          const am = 1 + .35 * Math.sin(xm / 700 * Math.PI * 2 + Qm.phase);
          mm.setGameMesh(Qm.mesh, {
            scale: [Qm.alongX ? 1 : am, am, Qm.alongX ? am : 1]
          })
        }
        this.glow.onAfterRender(mm)
      }
      dispose(mm) {
        this.clear(mm), this.glow.dispose(), this.builtVersion = -1
      }
      rebuild(mm) {
        this.clear(mm), this.builtVersion = this.store.version();
        const xm = [];
        for (const {
            entry: Qm
          }
          of this.store.colliders()) Qm.on && Qm.live.some(Boolean) && (this.addBeams(mm, Qm), xm.push(Qm)), Qm.blockers.length > 0 && this.addMarkers(mm, Qm);
        this.glow.setSources(xm)
      }
      addBeams(mm, xm) {
        const [Qm, am, Xm] = xm.focus, Om = dY - .25, nm = (.25 + dY) / 2;
        for (let gm = 0; gm < 4; gm++) {
          if (!xm.live[gm]) continue;
          const [Ym, , cm] = na[gm], Km = 0 !== Ym, ym = {
            positions: [],
            indices: []
          };
          FV(ym, 0, 0, 0, Km ? Om : .2, .2, Km ? .2 : Om);
          const em = [Qm + .5 + Ym * nm, am + .5, Xm + .5 + cm * nm],
            Fm = mm.createGameMesh(ym, tV, em);
          this.meshes.push(Fm), this.beams.push({
            mesh: Fm,
            alongX: Km,
            phase: gm * Math.PI / 2
          })
        }
      }
      addMarkers(mm, xm) {
        const Qm = xm.blockers[0],
          am = {
            positions: [],
            indices: []
          };
        for (const [Xm, Om, nm] of xm.blockers) FV(am, Xm - Qm[0] + .5, Om - Qm[1] + .5, nm - Qm[2] + .5, PV, PV, PV);
        this.meshes.push(mm.createGameMesh(am, JV, Qm))
      }
      clear(mm) {
        for (const xm of this.meshes) mm.disposeGameMesh(xm);
        this.meshes = [], this.beams = []
      }
    }
    const ZV = [.56, .83, 1],
      kV = [1, .73, .08],
      oV = [1, .25, .25],
      SV = [.85, .85, .85],
      TV = [.3, .45, .6];

    function rV(mm, xm, Qm, am) {
      let Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
        Om = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
      const nm = Xm / 2,
        gm = Xm + Om;
      for (const Ym of [-nm, nm])
        for (const Xm of [-nm, nm]) FV(mm, xm, Qm + Ym, am + Xm, gm, Om, Om), FV(mm, xm + Ym, Qm, am + Xm, Om, gm, Om), FV(mm, xm + Ym, Qm + Xm, am, Om, Om, gm)
    }

    function dV(mm) {
      return xm => mm.isBlockInLoadedChunk(xm[0], xm[1], xm[2]) && 0 === mm.getBlockId(xm[0], xm[1], xm[2])
    }

    function sV(mm) {
      return mm.map((mm => {
        let {
          free: xm,
          blocked: Qm,
          gaps: am,
          supports: Xm
        } = mm;
        return `${xm.join(";")}|${Qm.join(";")}|${am.join(";")}|${Xm.join(";")}`
      })).join("/")
    }

    function GV(mm, xm, Qm) {
      let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
        Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
      const Om = xm[0],
        nm = {
          positions: [],
          indices: []
        };
      for (const [gm, Ym, cm] of xm) rV(nm, gm - Om[0] + .5, Ym - Om[1] + .5, cm - Om[2] + .5, am, Xm);
      return mm.createGameMesh(nm, Qm, Om)
    }
    class fV {
      constructor(mm) {
        this.store = mm, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(mm, xm, Qm) {
        var am;
        const Xm = null === (am = mm.yI(xm)) || void 0 === am ? void 0 : am.name;
        if (Xm !== HQ && Xm !== RQ) return void("" !== this.shownKey && this.show(mm, "", []));
        const Om = performance.now();
        if (Om - this.lastCheckMs >= 200 && (this.lastCheckMs = Om, Xm === HQ ? this.check(mm, Qm) : this.preview(mm, Qm)), this.pulses.length > 0) {
          const xm = 1 + .12 * Math.sin(Om / 1e3 * 1.25 * Math.PI * 2),
            Qm = [xm, xm, xm];
          for (const am of this.pulses) mm.setGameMesh(am, {
            scale: Qm
          })
        }
      }
      dispose(mm) {
        this.clear(mm), this.shownKey = ""
      }
      check(mm, xm) {
        const Qm = dV(mm),
          am = [];
        for (const {
            entry: Om
          }
          of this.store.colliders()) {
          Om.focus.every(((mm, Qm) => Math.abs(mm + .5 - xm[Qm]) <= CQ.GHOST_REACH)) && am.push(rY(Om, Qm))
        }
        const Xm = sV(am);
        Xm !== this.shownKey && this.show(mm, Xm, am)
      }
      preview(mm, xm) {
        const Qm = mm.getTargetedBlock(),
          am = Qm ? [Qm.sG[0], Qm.sG[1], Qm.sG[2]] : null,
          Xm = null !== am && am.every(((mm, Qm) => Math.abs(mm + .5 - xm[Qm]) <= 8)),
          Om = this.store.site(),
          nm = Xm && Om ? function(mm, xm, Qm) {
            const am = Oa(mm);
            if (!am.every(xm)) return null;
            const Xm = ca(mm, Qm);
            return {
              column: am,
              spots: rY({
                focus: am[1],
                lasers: [!1, !1, !1, !1],
                open: Xm,
                live: [!1, !1, !1, !1],
                on: !1,
                state: "noLasers",
                blockers: []
              }, xm),
              fits: Xm.filter(Boolean).length >= CQ.MIN_SPOTS
            }
          }(am, dV(mm), Om) : null,
          gm = nm ? [nm.spots] : [],
          Ym = nm ? `preview ${am.join(",")}|${nm.fits}|${sV(gm)}` : "";
        var cm, Km;
        Ym !== this.shownKey && this.show(mm, Ym, gm, null !== (cm = null === nm || void 0 === nm ? void 0 : nm.column) && void 0 !== cm ? cm : [], null === (Km = null === nm || void 0 === nm ? void 0 : nm.fits) || void 0 === Km || Km)
      }
      show(mm, xm, Qm) {
        let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          Xm = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        this.clear(mm), this.shownKey = xm, am.length > 0 && this.meshes.push(GV(mm, am, bV(Xm ? SV : oV)));
        for (const {
            free: Om,
            blocked: nm,
            gaps: gm,
            supports: Ym
          }
          of Qm) {
          for (const [xm, Qm, am] of Om) {
            const Xm = {
              positions: [],
              indices: []
            };
            rV(Xm, 0, 0, 0);
            const Om = mm.createGameMesh(Xm, bV(ZV), [xm + .5, Qm + .5, am + .5]);
            this.meshes.push(Om), this.pulses.push(Om)
          }
          nm.length > 0 && this.meshes.push(GV(mm, nm, bV(kV))), gm.length > 0 && this.meshes.push(GV(mm, gm, bV(oV), 1.06, .07)), Ym.length > 0 && this.meshes.push(GV(mm, Ym, bV(TV)))
        }
      }
      clear(mm) {
        for (const xm of this.meshes) mm.disposeGameMesh(xm);
        this.meshes = [], this.pulses = []
      }
    }
    class hV {
      constructor() {
        this.stored = new Map, this.held = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
      }
      apply(mm) {
        if (!mm.baf2TermOpen) return !1;
        mm.baf2TermReset && (this.stored.clear(), this.pending = []);
        for (const [xm, Qm] of mm.baf2TermItems) Qm > 0 ? this.stored.set(xm, Qm) : this.stored.delete(xm);
        if (mm.baf2TermHeld && (this.held = new Map(mm.baf2TermHeld)), this.pending = this.pending.filter((xm => xm.seq > mm.baf2TermAcked)), this.silos = mm.baf2TermSilos, this.readOnly = mm.baf2TermReadOnly, this.pocket = !0 === mm.baf2TermPocket, mm.baf2TermReset) this.resort();
        else {
          const mm = new Set(this.order);
          for (const xm of this.stored.keys()) mm.has(xm) || this.order.push(xm)
        }
        return this.changed(), !0
      }
      resort() {
        this.order = [...this.stored.keys()].sort(((mm, xm) => this.amount(xm) - this.amount(mm) || mm.localeCompare(xm))), this.changed()
      }
      take(mm, xm) {
        const Qm = Yx(mm, this.amount(xm));
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: xm,
          amount: Qm,
          put: !1
        }), this.recents = [xm, ...this.recents.filter((mm => mm !== xm))].slice(0, 6), this.changed(), {
          baf2TerminalAction: "takeOut",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: mm,
          baf2TerminalItem: xm
        }
      }
      put(mm, xm) {
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: xm,
          amount: Yx(mm, this.heldAmount(xm)),
          put: !0
        }), this.changed(), {
          baf2TerminalAction: "put",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: mm,
          baf2TerminalItem: xm
        }
      }
      putAll() {
        this.seq++;
        for (const mm of this.heldItems()) this.pending.push({
          seq: this.seq,
          item: mm,
          amount: this.heldAmount(mm),
          put: !0
        });
        return this.changed(), {
          baf2TerminalAction: "putAll",
          baf2TerminalSeq: this.seq
        }
      }
      amount(mm) {
        var xm;
        let Qm = null !== (xm = this.stored.get(mm)) && void 0 !== xm ? xm : 0;
        for (const am of this.pending) am.item === mm && (Qm += am.put ? am.amount : -am.amount);
        return Math.max(0, Qm)
      }
      heldAmount(mm) {
        var xm;
        let Qm = null !== (xm = this.held.get(mm)) && void 0 !== xm ? xm : 0;
        for (const am of this.pending) am.put && am.item === mm && (Qm -= am.amount);
        return Math.max(0, Qm)
      }
      heldItems() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this.order.filter((xm => xm === mm || this.heldAmount(xm) > 0))
      }
      items() {
        return this.order.filter((mm => this.amount(mm) > 0))
      }
      recent() {
        return this.recents.filter((mm => this.amount(mm) > 0))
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
      subscribe(mm) {
        return this.listeners.add(mm), () => {
          this.listeners.delete(mm)
        }
      }
      changed() {
        this.version++;
        for (const mm of this.listeners) mm()
      }
    }
    var UV = Qm(65984);
    const NV = {
      isBlock: mm => void 0 !== rm.k[mm],
      harvestType: mm => {
        var xm;
        return null === (xm = rm.k[mm]) || void 0 === xm ? void 0 : xm.harvestType
      },
      harvestLevel: mm => {
        var xm;
        return null === (xm = rm.k[mm]) || void 0 === xm ? void 0 : xm.harvestLevel
      },
      dropsNothing: mm => {
        var xm;
        return null === (null === (xm = rm.k[mm]) || void 0 === xm ? void 0 : xm.drops)
      },
      displayName: mm => {
        var xm;
        return null === (xm = sn.f[mm]) || void 0 === xm ? void 0 : xm.displayName
      },
      description: mm => {
        var xm;
        return null === (xm = sn.f[mm]) || void 0 === xm ? void 0 : xm.description
      },
      harvests: mm => {
        var xm;
        return null === (xm = sn.f[mm]) || void 0 === xm ? void 0 : xm.harvests
      },
      level: mm => {
        var xm;
        return null === (xm = sn.f[mm]) || void 0 === xm ? void 0 : xm.level
      }
    };

    function wV(mm, xm, Qm) {
      return function(mm, xm, Qm, am) {
        var Xm, Om;
        const nm = xm.split("|")[0],
          gm = mm.isBlock(xm) ? xm : mm.isBlock(nm) ? nm : null;
        if (null === gm || "rock" !== mm.harvestType(gm) || mm.dropsNothing(gm) && !Sa.has(nm)) return null;
        const Ym = Qm && "rock" === mm.harvests(Qm) ? null !== (Xm = mm.level(Qm)) && void 0 !== Xm ? Xm : 0 : null,
          cm = null !== (Om = null !== am && void 0 !== am ? am : mm.harvestLevel(gm)) && void 0 !== Om ? Om : 0;
        return (null !== Ym ? cm <= Ym : 0 === mm.harvestLevel(gm)) ? null : Da(mm, cm)
      }(NV, mm, xm, Qm)
    }

    function IV(mm, xm) {
      return function(mm, xm, Qm) {
        if (xm === Va[0]) return [(0, Mm.Vc)({
          translationKey: "buildAFactory2Game:toolNeededAny"
        }, Mm.s.whiteUiText)];
        const am = Qm.split("|")[0],
          Xm = mm.isBlock(am) ? mm.displayName(am) : void 0,
          Om = "string" === typeof Xm ? Xm : Xm && "translationKey" in Xm ? `$t(${Xm.translationKey})` : am;
        return [(0, Mm.Vc)({
          translationKey: "buildAFactory2Game:toolNeeded",
          params: {
            block: Om
          }
        }, Mm.s.whiteUiText), (0, Mm.Vc)({
          translationKey: `item:${(0,Mm.jd)(xm)}`
        }, Mm.s.yellowUiText)]
      }(NV, mm, xm)
    }
    const EV = "buildAFactory2Game:";
    const BV = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function pV(mm) {
      return mm.endsWith(" Ore")
    }
    const lV = {
        mode: null,
        detail: null,
        next: null,
        nextState: null
      },
      MV = [],
      iV = {
        info: null,
        visible: !1,
        tool: null,
        live: null,
        wrench: lV,
        plan: null,
        atomic: MV
      },
      WV = "buildAFactory2Game:",
      jV = new Set(["Splitter", "Sorting Gate"]),
      qV = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
    class zV {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
          Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
        this.live = mm, this.planAt = xm, this.tierOf = Qm, this.qY = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.held = null, this.express = !1, this.crouching = !1, this.tier = null, this.snapshot = iV, this.rowsByKey = new Map, this.byRootId = new Map, this.listeners = new Set, this.livePos = [NaN, NaN, NaN], this.liveVersion = -1, this.targetsLive = !1, this.planPos = "", this.planMs = -1 / 0, this.plan = null
      }
      onAfterRender(mm, xm, Qm) {
        var am, Xm, Om;
        let nm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const gm = null !== (am = null === (Xm = mm.yI(xm)) || void 0 === Xm ? void 0 : Xm.name) && void 0 !== am ? am : null,
          Ym = mm.isPlayerCrouching(xm),
          cm = 0 === Qm ? null : this.resolve(mm, Qm),
          Km = null !== cm && null !== nm && jV.has(cm.rootName) && function(mm, xm) {
            return qV.some((Qm => {
              let [am, Xm] = Qm;
              const Om = mm.getBlockId(xm[0] + am, xm[1], xm[2] + Xm);
              return 0 !== Om && "Express Belt" === mm.getMetaInfo(Om).rootName
            }))
          }(mm, nm),
          ym = this.updatePlan(0 === Qm ? null : nm),
          em = this.tierOf(),
          Fm = null === nm ? null : (0, UV.f)(Qm),
          bm = null !== Fm && null !== nm && (0, UV.h)(function(mm) {
            return (xm, Qm, am) => mm.getBlockId(xm, Qm, am)
          }(mm), nm[0], nm[1], nm[2], Fm),
          Vm = this.readAfloat(mm, Qm, nm);
        if (Qm === this.qY && bm === this.missesMaker && Vm === this.afloat && gm === this.held && Ym === this.crouching && Km === this.express && em === this.tier && !ym && (!this.targetsLive || !this.liveMoved(nm))) return;
        this.qY = Qm, this.missesMaker = bm, this.afloat = Vm, this.held = gm, this.crouching = Ym, this.express = Km;
        const Dm = Km && cm ? function(mm) {
          if (null === mm.info) return null;
          return mm.express ??= {
            ...mm.info,
            detail: `${WV}lookKeepsUpExpress`,
            detailItem: null
          }, mm.express
        }(cm) : null !== cm && bm && null !== Fm ? this.besideMaker(cm, Qm, Fm) : null !== cm && Vm ? this.hanging(cm) : null !== (Om = null === cm || void 0 === cm ? void 0 : cm.info) && void 0 !== Om ? Om : null;
        this.tier = em;
        const um = cm && Dm ? function(mm, xm) {
          var Qm, am;
          const Xm = rm.k[mm];
          if (!mm.endsWith(" Ore") || "rock" !== (null === Xm || void 0 === Xm ? void 0 : Xm.harvestType) || 0 === Xm.harvestLevel) return null;
          const Om = null !== (Qm = Xm.harvestLevel) && void 0 !== Qm ? Qm : 0,
            nm = xm ? sn.f[xm] : void 0;
          if ("rock" === (null === nm || void 0 === nm ? void 0 : nm.harvests) && (null !== (am = nm.level) && void 0 !== am ? am : 0) >= Om) return null;
          const gm = (Ym = Om, Da(NV, Ym));
          var Ym;
          if (null === gm) return null;
          const cm = (0, MX.e)(gm),
            Km = /^[AEIOU]/.test(gm) ? "An" : "";
          if ("rock" === (null === nm || void 0 === nm ? void 0 : nm.harvests) && xm) return {
            key: `${WV}lookToolTooWeak${Km}`,
            held: (0, MX.e)(xm),
            needed: cm
          };
          return {
            key: gm === Va[0] ? `${WV}lookNeedAnyPickaxe` : `${WV}lookNeedPickaxe${Km}`,
            held: null,
            needed: cm
          }
        }(cm.rootName, gm) : null;
        this.targetsLive = !0 === (null === cm || void 0 === cm ? void 0 : cm.live) && null !== nm;
        let Pm = null;
        this.targetsLive && cm && nm && this.live && (this.livePos[0] = nm[0], this.livePos[1] = nm[1], this.livePos[2] = nm[2], this.liveVersion = this.live.version(), Pm = this.live.line(cm.rootName, nm));
        const tm = null === Dm ? lV : function(mm, xm, Qm) {
            const am = function(mm, xm, Qm) {
              const am = ZQ(mm);
              if (null === am) return null;
              const Xm = `${EV}lookPortMode_${am}`,
                Om = da(xm);
              if (Om && Qm) return {
                mode: null,
                detail: Xm,
                next: `${EV}lookWrenchPickUp`,
                nextState: null
              };
              const nm = kQ(mm),
                gm = null === nm ? null : ZQ(nm);
              return null === gm ? {
                mode: null,
                detail: Xm,
                next: null,
                nextState: null
              } : {
                mode: null,
                detail: Xm,
                next: Om ? `${EV}lookWrenchNext` : `${EV}lookPortWrench`,
                nextState: `${EV}lookPortState_${gm}`
              }
            }(mm, xm, Qm);
            if (null !== am) return am;
            const Xm = ia(mm, xm, Qm);
            return null === Xm.mode && null === Xm.next ? lV : Xm
          }(mm.blockIdToBlockName(Qm), gm, Ym),
          Jm = this.plan,
          Am = cm && Dm ? this.rowsOf(cm.rootName, em) : MV,
          Zm = this.snapshot;
        if (!(null === Dm ? !Zm.visible : Zm.visible && Dm === Zm.info && (km = um, om = Zm.tool, km === om || null !== km && null !== om && km.key === om.key && km.held === om.held && km.needed === om.needed) && function(mm, xm) {
            return mm === xm || null !== mm && null !== xm && mm.key === xm.key && JSON.stringify([mm.params, mm.keys]) === JSON.stringify([xm.params, xm.keys])
          }(Pm, Zm.live) && function(mm, xm) {
            return mm.mode === xm.mode && mm.detail === xm.detail && mm.next === xm.next && mm.nextState === xm.nextState
          }(tm, Zm.wrench) && SF(Jm, Zm.plan) && Am === Zm.atomic)) {
          var km, om;
          this.snapshot = null === Dm ? {
            ...Zm,
            visible: !1
          } : {
            info: Dm,
            visible: !0,
            tool: um,
            live: Pm,
            wrench: tm,
            plan: Jm,
            atomic: Am
          };
          for (const mm of this.listeners) mm()
        }
      }
      get() {
        return this.snapshot
      }
      subscribe(mm) {
        return this.listeners.add(mm), () => {
          this.listeners.delete(mm)
        }
      }
      dispose() {
        this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = iV, this.qY = 0, this.held = null, this.express = !1, this.crouching = !1, this.targetsLive = !1, this.plan = null, this.planPos = ""
      }
      readAfloat(mm, xm, Qm) {
        if (null === Qm || 0 === xm || !gm() || !pV(this.resolve(mm, xm).rootName)) return !1;
        const am = `${Qm[0]},${Qm[1]},${Qm[2]},${xm}`,
          Xm = performance.now();
        return am === this.afloatKey && Xm - this.afloatAt < LV ? this.afloat : (this.afloatKey = am, this.afloatAt = Xm, function(mm, xm) {
          for (const [Qm, am, Xm] of BV) {
            const Om = xm(mm[0] + Qm, mm[1] + am, mm[2] + Xm);
            if (void 0 === Om || null !== Om && !pV(Om)) return !1
          }
          return !0
        }(Qm, ((xm, Qm, am) => function(mm, xm, Qm, am) {
          if (!mm.isBlockInLoadedChunk(xm, Qm, am)) return;
          const Xm = mm.getBlockId(xm, Qm, am);
          return 0 === Xm ? null : mm.getMetaInfo(Xm).rootName
        }(mm, xm, Qm, am))))
      }
      liveMoved(mm) {
        var xm;
        const {
          livePos: Qm
        } = this;
        return null === mm || mm[0] !== Qm[0] || mm[1] !== Qm[1] || mm[2] !== Qm[2] || (null === (xm = this.live) || void 0 === xm ? void 0 : xm.version()) !== this.liveVersion
      }
      updatePlan(mm) {
        const xm = null === mm ? "" : mm.join(","),
          Qm = performance.now();
        if (xm === this.planPos && Qm - this.planMs < 250) return !1;
        this.planPos = xm, this.planMs = Qm;
        const am = null === mm ? null : this.planAt([mm[0], mm[1], mm[2]]),
          Xm = !SF(am, this.plan);
        return this.plan = am, Xm
      }
      besideMaker(mm, xm, Qm) {
        let {
          info: am
        } = mm;
        if (null === am) return null;
        let Xm = this.besideMakerById.get(xm);
        if (void 0 === Xm) {
          const mm = "cryo" === Qm ? "lookPipeMixerSide" : "lookPipeCondenserSide";
          Xm = {
            ...am,
            detail: `${WV}${mm}`,
            detailItem: null
          }, this.besideMakerById.set(xm, Xm)
        }
        return Xm
      }
      hanging(mm) {
        let {
          info: xm,
          rootName: Qm
        } = mm;
        if (null === xm) return null;
        let am = this.afloatByRoot.get(Qm);
        return void 0 === am && (am = {
          ...xm,
          detail: `${WV}lookOreAfloat`,
          detailItem: null
        }, this.afloatByRoot.set(Qm, am)), am
      }
      rowsOf(mm, xm) {
        if (null === xm) return MV;
        const Qm = `${mm}|${xm}`;
        let am = this.rowsByKey.get(Qm);
        if (void 0 === am) {
          const Xm = function(mm, xm) {
            var Qm;
            if (!(mm in kx)) return [];
            const am = null !== (Qm = ox[mm]) && void 0 !== Qm ? Qm : [],
              Xm = new Map;
            for (const nm of oO(mm, xm))
              if ((am.includes(nm) || kO(nm.output) && AO(nm.output) > Xx(mm)) && AO(nm.output) <= xm) {
                var Om;
                const mm = null !== (Om = Xm.get(nm.output)) && void 0 !== Om ? Om : [];
                mm.push(nm.input), Xm.set(nm.output, mm)
              } return TO([...Xm], (mm => {
              let [xm] = mm;
              return -AO(xm)
            })).map((mm => {
              let [xm, Qm] = mm;
              return {
                output: xm,
                inputs: Qm
              }
            }))
          }(mm, xm);
          am = Xm.length > 0 ? Xm : MV, this.rowsByKey.set(Qm, am)
        }
        return am
      }
      resolve(mm, xm) {
        const {
          rootId: Qm,
          rootName: am
        } = mm.getMetaInfo(xm), Xm = (0, OQ.q)(am) ? xm : Qm;
        let Om = this.byRootId.get(Xm);
        const nm = gm();
        if (void 0 === Om || Om.nuclear !== nm) {
          var Ym;
          const Qm = function(mm) {
            return ka(NV, mm, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mm)
          }(am, mm.blockIdToBlockName(xm));
          Om = {
            info: Qm,
            rootName: am,
            live: null !== Qm && !0 === (null === (Ym = this.live) || void 0 === Ym ? void 0 : Ym.handles(am)),
            nuclear: nm
          }, this.byRootId.set(Xm, Om)
        }
        return Om
      }
    }
    const LV = 500;
    var CV = Qm(7309);
    const RV = (0, am.memo)((function(mm) {
        var xm, Qm;
        let {
          store: Xm
        } = mm;
        const {
          t: Om
        } = (0, FX.A)(), [nm, gm] = (0, am.useState)(null), {
          top: Ym
        } = (0, CV.N)(nm), [cm, Km] = (0, am.useState)((() => Xm.get()));
        (0, am.useEffect)((() => (Km(Xm.get()), Xm.subscribe((() => {
          Km(Xm.get())
        })))), [Xm]);
        const ym = null !== cm.info;
        (0, am.useEffect)((() => {
          if (null === Ym || !ym) return;
          const mm = document.documentElement;
          return mm.style.setProperty("--baf2-look-target-top", `${Ym}px`), () => {
            mm.style.removeProperty("--baf2-look-target-top")
          }
        }), [Ym, ym]);
        const {
          isTouchScreen: em
        } = (0, OX.s)(["isTouchScreen"]), Fm = (0, gX.m)().length > 0, {
          info: bm,
          tool: Vm,
          live: Dm,
          wrench: um,
          atomic: Pm
        } = cm, tm = cm.visible && !Fm;
        if (null === bm) return null;
        const Jm = null !== um.detail ? Om(um.detail) : null !== (xm = cm.plan) && void 0 !== xm && xm.ctrl ? Om("buildAFactory2Game:lookPlanCtrl") : null !== bm.detail ? Om(bm.detail, null === bm.detailItem ? void 0 : {
          item: Om(bm.detailItem)
        }) : null;
        return (0, vO.jsxs)("div", {
          ref: gm,
          className: cX()("Baf2LookTarget", {
            Visible: tm
          }),
          style: null === Ym ? void 0 : {
            top: Ym
          },
          "aria-hidden": !tm,
          children: [(0, vO.jsx)("div", {
            className: "Baf2LookTargetName SmallTextBold",
            children: Om(bm.name)
          }), null !== cm.plan && (0, vO.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Om(cm.plan.key, {
              kind: Om(cm.plan.kindKey),
              w: String(cm.plan.w),
              h: String(cm.plan.h),
              d: String(cm.plan.d),
              count: String(cm.plan.count)
            })
          }), void 0 !== (null === (Qm = cm.plan) || void 0 === Qm ? void 0 : Qm.why) && (0, vO.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: Om(cm.plan.why)
          }), null !== um.mode && (0, vO.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Om(um.mode)
          }), null !== Vm ? (0, vO.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: Om(Vm.key, {
              item: Om(Vm.needed),
              held: null === Vm.held ? "" : Om(Vm.held)
            })
          }) : null !== Dm ? (0, vO.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Om(Dm.key, NY(Om, Dm))
          }) : null !== Jm && (0, vO.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Jm
          }), Pm.length > 0 && (0, vO.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Om("buildAFactory2Game:lookAtomicRecipes", {
              list: Pm.map((mm => {
                let {
                  output: xm,
                  inputs: Qm
                } = mm;
                const am = Qm.length > 1 ? ` ${Om("buildAFactory2Game:recipeMore",{count:String(Qm.length-1)})}` : "";
                return `${Om((0,MX.e)(Qm[0]))}${am} \u2192 ${Om((0,MX.e)(xm))}`
              })).join(", ")
            })
          }), null !== um.next && (0, vO.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Om(um.next, {
              state: null === um.nextState ? "" : Om(um.nextState),
              use: Om(em ? "buildAFactory2Game:lookUse_touch" : "buildAFactory2Game:lookUse_mouse")
            })
          })]
        })
      })),
      HV = [],
      mD = [
        [0, -1, 0]
      ];

    function xD(mm) {
      const xm = [mm];
      for (let Qm = 1; Qm <= 4; Qm++) Qm > 1 && xm.push(`${mm}|meta|rot${Qm}`), xm.push(`${mm}|meta|rot${Qm}|Running`);
      return xm
    }

    function QD(mm, xm) {
      return [Math.floor(mm[0] / xm), Math.floor(mm[1] / xm), Math.floor(mm[2] / xm)]
    }

    function aD(mm, xm, Qm) {
      return `${mm},${xm},${Qm}`
    }

    function XD(mm) {
      const xm = mm.split("|")[0];
      if (!mQ(xm)) return HV;
      const Qm = kx[xm];
      if (Wx(Qm)) return mD;
      const am = QV(mm);
      return jx(Qm) ? [
        [-am[0], -am[1], -am[2]]
      ] : KX(Qm) ? function(mm, xm) {
        const Qm = mm[0] - 2 * xm[0],
          am = mm[2] - 2 * xm[2],
          Xm = [];
        for (let Om = -1; Om <= 1; Om++)
          for (let xm = -1; xm <= 1; xm++) Xm.push([Qm + Om, mm[1], am + xm]);
        return Xm
      }([0, 0, 0], am) : HV
    }
    const OD = [.5, .5, .5],
      nD = [.2, .8, .3],
      gD = [.45, 1, .5];
    class YD {
      constructor() {
        this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
      }
      index(mm) {
        this.indexed = !0;
        for (const xm of ux)
          for (const Qm of xD(xm)) {
            const xm = mm.blockNameToBlockId(Qm, !0),
              am = XD(Qm);
            null !== xm && am.length > 0 && (this.offsetsList.push(am), this.offsetsIndexById[xm] = this.offsetsList.length)
          }
      }
      onAfterRender(mm, xm) {
        this.indexed || this.index(mm);
        const Qm = performance.now();
        if (Qm - this.lastCheckMs < 100) return;
        this.lastCheckMs = Qm, this.checks++;
        const am = Ce.g.vy,
          [Xm, Om, nm] = QD(xm, am);
        let gm = !1;
        const Ym = [];
        let cm = 0;
        for (let Km = Xm - 2; Km <= Xm + 2; Km++)
          for (let xm = Om - 1; xm <= Om + 1; xm++)
            for (let Xm = nm - 2; Xm <= nm + 2; Xm++) {
              const Om = cm++,
                nm = aD(Km, xm, Xm),
                ym = mm.getChunkVersion(Km, xm, Xm);
              let em = this.chunks.get(nm);
              null !== ym ? (em || (em = {
                checkedVersion: -1,
                scannedVersion: -1,
                scannedAt: -1 / 0,
                machines: [],
                cellChunks: [],
                seenAt: 0
              }, this.chunks.set(nm, em)), em.seenAt = this.checks, em.checkedVersion !== ym && (em.checkedVersion = ym, gm = !0), em.scannedVersion !== ym && Qm - em.scannedAt >= 500 && Ym.push({
                slot: Om,
                entry: em,
                origin: [Km * am, xm * am, Xm * am]
              })) : (gm ||= void 0 !== em, this.chunks.delete(nm))
            }
        this.scanDue(mm, Ym) && (gm = !0);
        for (const [Km, ym] of this.chunks) ym.seenAt !== this.checks && (gm ||= ym.machines.length > 0, this.chunks.delete(Km));
        for (const Km of this.chunks.values())
          for (const [xm, Qm, am] of Km.cellChunks)(Math.abs(xm - Xm) > 2 || Math.abs(Qm - Om) > 1 || Math.abs(am - nm) > 2) && this.watchCellChunk(mm, xm, Qm, am) && (gm = !0);
        for (const [Km, ym] of this.cellChunks) ym.seenAt !== this.checks && this.cellChunks.delete(Km);
        gm && this.refresh(mm)
      }
      dispose(mm) {
        this.clearMeshes(mm), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
      }
      scanDue(mm, xm) {
        const Qm = Math.max(xm.findIndex((mm => {
          let {
            slot: xm
          } = mm;
          return xm >= this.scanFrom
        })), 0);
        let am = 96;
        for (let Xm = 0; Xm < xm.length; Xm++) {
          const {
            slot: Om,
            entry: nm,
            origin: gm
          } = xm[(Qm + Xm) % xm.length];
          if (am -= this.scan(mm, nm, gm), am <= 0) {
            this.scanFrom = Om + 1;
            break
          }
        }
        return xm.length > 0
      }
      scan(mm, xm, Qm) {
        let [am, Xm, Om] = Qm;
        const nm = Ce.g.vy,
          gm = this.hits;
        gm.length = 0;
        const Ym = mm.scanBlocks(am, Xm, Om, am + nm, Xm + nm, Om + nm, this.offsetsIndexById, gm),
          cm = [];
        for (let Km = 0; Km < gm.length; Km += 4) cm.push({
          pos: [gm[Km], gm[Km + 1], gm[Km + 2]],
          offsets: this.offsetsList[this.offsetsIndexById[gm[Km + 3]] - 1]
        });
        return xm.machines = cm, xm.cellChunks = function(mm, xm) {
          const Qm = new Set,
            am = [];
          for (const {
              pos: Xm,
              offsets: Om
            }
            of mm)
            for (const [mm, nm, gm] of Om) {
              const Om = QD([Xm[0] + mm, Xm[1] + nm, Xm[2] + gm], xm),
                Ym = aD(...Om);
              Qm.has(Ym) || (Qm.add(Ym), am.push(Om))
            }
          return am
        }(cm, nm), xm.scannedVersion = xm.checkedVersion, xm.scannedAt = performance.now(), Math.max(Ym, 1)
      }
      watchCellChunk(mm, xm, Qm, am) {
        const Xm = aD(xm, Qm, am),
          Om = mm.getChunkVersion(xm, Qm, am),
          nm = this.cellChunks.get(Xm);
        return null === Om ? this.cellChunks.delete(Xm) : (null === nm || void 0 === nm ? void 0 : nm.version) === Om ? (nm.seenAt = this.checks, !1) : (this.cellChunks.set(Xm, {
          version: Om,
          seenAt: this.checks
        }), !0)
      }
      refresh(mm) {
        const xm = function(mm, xm) {
            const Qm = new Set,
              am = [];
            for (const {
                pos: Xm,
                offsets: Om
              }
              of mm)
              for (const [mm, nm, gm] of Om) {
                const Om = Xm[0] + mm,
                  Ym = Xm[1] + nm,
                  cm = Xm[2] + gm,
                  Km = `${Om},${Ym},${cm}`;
                Qm.has(Km) || (Qm.add(Km), xm(Om, Ym, cm) && am.push([Om, Ym, cm]))
              }
            return am
          }([...this.chunks.values()].flatMap((mm => mm.machines)), ((xm, Qm, am) => mm.isBlockInLoadedChunk(xm, Qm, am) && 0 === mm.getBlockId(xm, Qm, am))),
          Qm = xm.join(";");
        Qm !== this.shownKey && (this.shownKey = Qm, this.clearMeshes(mm), xm.length > 0 && (this.meshes = [this.build(mm, xm, !1), this.build(mm, xm, !0)]))
      }
      build(mm, xm, Qm) {
        const am = xm[0],
          Xm = [],
          Om = [];
        for (const [nm, gm, Ym] of xm)(0, Re.i)(Xm, Om, [nm - am[0] + .5, gm - am[1] + .5, Ym - am[2] + .5], OD, Qm);
        return mm.createGameMesh({
          positions: Xm,
          indices: Om
        }, {
          rgb: Qm ? gD : nD,
          alpha: .4
        }, am)
      }
      clearMeshes(mm) {
        for (const xm of this.meshes) mm.disposeGameMesh(xm);
        this.meshes = []
      }
    }
    const vD = 1 / .6,
      cD = 200,
      KD = {
        colours: [
          [127, 233, 255],
          [180, 140, 255]
        ],
        life: [.12, .22],
        size: [.12, .2],
        perBlock: 3
      },
      yD = {
        colours: [
          [120, 255, 150],
          [200, 255, 120]
        ],
        life: [.3, .5],
        size: [.25, .4],
        perBlock: 6
      },
      eD = 2 * Math.PI / 3;
    class FD {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : KD;
        this.style = mm, this.particles = null, this.points = new Float32Array(800), this.budget = cD, this.lastMs = 0
      }
      static blade() {
        return new FD(yD)
      }
      My(mm, xm) {
        const Qm = Math.min(xm.arcStruck, xm.arcPoints.length);
        this.draw(mm, [xm.arcFrom, ...xm.arcPoints], xm.arcPoints.slice(0, Qm))
      }
      onBlade(mm, xm) {
        const [Qm, am, Xm] = xm.bladeCentre, [Om, nm] = xm.bladeFacing, gm = Qm - 1.5 * Om, Ym = Xm - 1.5 * nm, cm = Math.atan2(nm, Om), Km = [];
        for (let ym = 0; ym <= 8; ym++) {
          const mm = cm - eD / 2 + eD * ym / 8;
          Km.push([gm + 2.5 * Math.cos(mm), am, Ym + 2.5 * Math.sin(mm)])
        }
        this.draw(mm, Km, xm.bladeStruck)
      }
      dispose() {
        var mm;
        null === (mm = this.particles) || void 0 === mm || mm.stop(), this.particles = null
      }
      draw(mm, xm, Qm) {
        if (!mm.particlesEnabled() || xm.length < 2) return;
        const am = performance.now();
        this.budget = Math.min(cD, this.budget + (am - this.lastMs) / 1e3 * cD), this.lastMs = am;
        const Xm = [];
        let Om = 0,
          nm = xm[0];
        for (const um of xm.slice(1)) {
          const mm = Math.min(48, Math.round(Math.hypot(um[0] - nm[0], um[1] - nm[1], um[2] - nm[2]) * this.style.perBlock));
          Xm.push([nm, um, mm]), Om += mm, nm = um
        }
        const gm = Qm.length;
        Om += 10 * gm;
        const Ym = Om > this.budget ? this.budget / Om : 1;
        if (0 === Om || Ym * Om < 1) return;
        const cm = xm[0],
          [Km, ym, em] = cm,
          Fm = this.points;
        let bm = 0;
        const Vm = (mm, xm, Qm, am) => {
          const Xm = 4 * bm;
          Fm[Xm] = mm - Km, Fm[Xm + 1] = xm - ym, Fm[Xm + 2] = Qm - em, Fm[Xm + 3] = am, bm++
        };
        Xm.forEach(((mm, xm) => {
          let [Qm, am, Xm] = mm;
          const Om = Math.min(Math.floor(Xm * Ym), cD - bm),
            nm = Math.hypot(am[0] - Qm[0], am[1] - Qm[1], am[2] - Qm[2]),
            gm = 0 === xm && nm > 0 ? Math.min(.5, .1 * nm) / nm : 0;
          for (let Ym = 0; Ym < Om; Ym++) {
            const mm = gm + (Ym + .5) / Om * (1 - gm);
            Vm(Qm[0] + (am[0] - Qm[0]) * mm, Qm[1] + (am[1] - Qm[1]) * mm, Qm[2] + (am[2] - Qm[2]) * mm, .15)
          }
        }));
        const Dm = Math.floor(10 * Ym);
        for (let um = 0; um < gm; um++) {
          const [mm, xm, am] = Qm[um];
          for (let Qm = 0; Qm < Dm && bm < cD; Qm++) Vm(mm, xm, am, 2.5)
        }
        this.budget -= bm, this.particles ??= mm.createParticles(function(mm) {
          const [xm, Qm] = mm.colours;
          return {
            texture: "square_particle",
            capacity: 400,
            minLifeTime: mm.life[0] / vD,
            maxLifeTime: mm.life[1] / vD,
            minSize: mm.size[0],
            maxSize: mm.size[1],
            minEmitPower: 1,
            maxEmitPower: 1,
            emitRate: 0,
            colorGradients: [{
              timeFraction: 0,
              minColor: [xm[0], xm[1], xm[2], 1],
              maxColor: [Qm[0], Qm[1], Qm[2], 1]
            }, {
              timeFraction: 1,
              minColor: [xm[0], xm[1], xm[2], 0],
              maxColor: [Qm[0], Qm[1], Qm[2], 0]
            }],
            blendMode: Vg.d.Add
          }
        }(this.style), {
          pos: cm
        }), this.particles.emitPoints(cm, Fm, bm)
      }
    }
    const bD = new Set(["Sky Spring"]);

    function VD(mm, xm, Qm) {
      const am = mm.split("|")[0];
      return "Air" !== xm || Qm || ! function(mm) {
        const xm = mm.split("|")[0];
        return void 0 !== Cx[xm] || bD.has(xm)
      }(am) ? null : mm
    }
    class DD {
      constructor() {
        this.lastTapAt = -1 / 0
      }
      isNewPress(mm) {
        const xm = mm - this.lastTapAt >= 300;
        return this.lastTapAt = mm, xm
      }
    }
    class uD {
      constructor() {
        this.presses = new DD, this.predicted = null
      }
      tap(mm, xm) {
        const Qm = this.presses.isNewPress(xm);
        return Qm && (this.predicted = {
          station: mm,
          at: xm
        }), Qm
      }
      consumeServerOpen(mm, xm) {
        const Qm = this.predicted;
        return !(null === Qm || Qm.station !== mm || xm - Qm.at > 2e3) && (this.predicted = null, !0)
      }
    }
    class PD {
      constructor() {
        this.thrustAt = -1 / 0
      }
      lit(mm, xm) {
        return mm && (this.thrustAt = xm), xm - this.thrustAt < 200
      }
    }
    const tD = [.1, .05, .1],
      JD = {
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
        blendMode: Vg.d.OneOne
      };
    class AD {
      constructor() {
        this.flames = new Map, this.lit = new Set, this.hold = new PD, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
      }
      My(mm, xm) {
        for (const [Qm, am] of xm.baf2JetFlames) mm.isLocalPlayer(Qm) || (am ? this.lit.add(Qm) : this.lit.delete(Qm))
      }
      onAfterRender(mm, xm) {
        const Qm = performance.now(),
          am = this.hold.lit(this.selfThrusting(mm, xm), Qm);
        for (const [Xm, Om] of this.flames)(Xm === xm ? am : this.lit.has(Xm)) || this.setEmitting(Om, !1), Xm === xm || mm.getPositionView(Xm) ? !Om.emitting && Qm - Om.offAt >= 1300 && (Om.particles.stop(), this.flames.delete(Xm)) : (Om.particles.dispose(), this.flames.delete(Xm), this.lit.delete(Xm));
        am && this.draw(mm, xm, xm);
        for (const Xm of this.lit) this.draw(mm, xm, Xm)
      }
      dispose() {
        for (const mm of this.flames.values()) mm.particles.dispose();
        this.flames.clear(), this.lit.clear()
      }
      selfThrusting(mm, xm) {
        var Qm;
        const am = mm.getLocalPlayerMovement();
        return !!am && (null !== (Xm = {
          option: null !== (Qm = mm.getClientOption(xm, "jumpHoldThrust")) && void 0 !== Qm ? Qm : null,
          jumping: am.jumpHeld,
          onGround: am.onGround,
          alive: mm.isAlive(xm)
        }).option && Xm.option.maxUpSpeed >= 0 && Xm.jumping && !Xm.onGround && Xm.alive);
        var Xm
      }
      draw(mm, xm, Qm) {
        var am, Xm;
        const Om = this.pos;
        if (!mm.readDrawnPosition(Qm, Om)) return;
        const nm = mm.readDrawnPosition(xm, this.camera) ? this.camera : Om;
        if (!((Om[0] - nm[0]) ** 2 + (Om[1] - nm[1]) ** 2 + (Om[2] - nm[2]) ** 2 < 1600) || !mm.particlesEnabled()) {
          const mm = this.flames.get(Qm);
          return void(mm && this.setEmitting(mm, !1))
        }
        const gm = null !== (am = this.flames.get(Qm)) && void 0 !== am ? am : this.create(mm, Qm, Om),
          Ym = null !== (Xm = mm.getDrawnHeading(Qm)) && void 0 !== Xm ? Xm : 0,
          cm = this.at;
        cm[0] = Om[0] - .35 * Math.sin(Ym), cm[1] = Om[1] + 1.05, cm[2] = Om[2] - .35 * Math.cos(Ym), gm.particles.moveTo(cm), this.setEmitting(gm, !0)
      }
      setEmitting(mm, xm) {
        mm.emitting !== xm && (mm.emitting = xm, xm || (mm.offAt = performance.now()), mm.particles.setEmitRate(xm ? 60 : 0))
      }
      create(mm, xm, Qm) {
        const am = {
          particles: mm.createParticles(JD, {
            pos: Qm,
            half: tD
          }),
          emitting: !1,
          offAt: performance.now()
        };
        return this.flames.set(xm, am), am
      }
    }

    function ZD(mm) {
      return "Reactor Frame" === qQ("reactor", mm)
    }

    function kD(mm) {
      return rQ("reactor", mm) && !ZD(mm) && (mm.startsWith("Reactor Glass") || mm.startsWith("Reactor Port"))
    }
    const oD = "baf2Goal";
    class SD {
      constructor() {
        this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [tX.k.subscribe("setDirectionArrow", (mm => {
          let {
            id: xm,
            position: Qm
          } = mm;
          xm === oD && (this.goal = Qm, this.checkedAt = -1 / 0)
        })), tX.k.subscribe("clearDirectionArrow", (mm => {
          let {
            id: xm
          } = mm;
          null !== xm && xm !== oD || (this.goal = null, this.open = null)
        }))]
      }
      dispose() {
        for (const mm of this.subs) tX.k.unsubscribe(mm)
      }
      sideOf(mm, xm, Qm, am) {
        const Xm = this.goal;
        if (!Xm) return 0;
        Qm - this.checkedAt > 1e3 && (this.checkedAt = Qm, this.open = function(mm, xm) {
          const [Qm, am, Xm] = mm.map(Math.floor);
          if (!kD(xm(Qm, am, Xm))) return null;
          for (const [Om, nm] of [
              [1, 0],
              [0, 1]
            ]) {
            const mm = xm(Qm + Om, am, Xm + nm),
              gm = xm(Qm - Om, am, Xm - nm);
            if (ZD(gm) && kD(mm)) return [Om, 0, nm];
            if (ZD(mm) && kD(gm)) return [0 - Om, 0, 0 - nm]
          }
          return null
        }(Xm, ((xm, Qm, am) => mm.blockIdToBlockName(mm.getBlockId(xm, Qm, am)))));
        const Om = this.open;
        if (!Om) return 0;
        const nm = am(Xm);
        if (Math.abs(nm.x - xm.x) > .05 || Math.abs(nm.y - xm.y) > .05) return 0;
        const gm = am([Xm[0] + Om[0], Xm[1], Xm[2] + Om[2]]).x - nm.x;
        return Math.abs(gm) < .3 ? 0 : gm > 0 ? 1 : -1
      }
    }
    class TD {
      constructor() {
        this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), this.moved = new Map, this.sideLabels = new Map, this.labelOffsets = new WeakMap, this.side = new SD, this.project = null, this.api = null, this.anchors = new WeakMap, this.halfWidths = new WeakMap, this.labels = new Set, this.queued = !1, this.UF = !1, this.em = 12, this.refreshedAt = -1 / 0, this.tracker = null, this.hud = null, this.box = null, this.boxStale = !0, this.bars = null, this.barsStale = !0, this.toastEl = null, this.toast = null, this.onChange = () => {
          this.boxStale = !0
        }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.lD = () => {
          this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
        }, this.sizes = new ResizeObserver((mm => {
          for (const xm of mm) xm.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(xm.target, xm.borderBoxSize[0].inlineSize / 2)
        })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
          this.queued = !1, this.UF || this.clear()
        }, window.addEventListener("resize", this.lD)
      }
      onAfterRender(mm, xm) {
        var Qm;
        this.api = mm, this.project = null !== (Qm = null === xm || void 0 === xm ? void 0 : xm.projectWorldPosToScreenPos) && void 0 !== Qm ? Qm : null, this.queued || this.UF || (this.queued = !0, queueMicrotask(this.run))
      }
      dispose() {
        this.UF = !0;
        for (const mm of this.moved.keys()) mm.style.transform = "";
        this.moved.clear();
        for (const mm of this.sideLabels.keys()) mm.style.transform = "";
        this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.lD)
      }
      clear() {
        for (const Om of this.moved.keys()) Om.isConnected || this.moved.delete(Om);
        for (const Om of this.sideLabels.keys()) Om.isConnected || this.sideLabels.delete(Om);
        if (0 === this.arrows.length) return;
        const mm = performance.now(),
          xm = mm - this.refreshedAt > 1e3;
        xm && (this.refreshedAt = mm, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
        const Qm = this.trackerBox(),
          am = this.barsBox(),
          Xm = this.toastBox(xm);
        (Qm || am || Xm) && xm && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
        for (let Om = 0; Om < this.arrows.length; Om++) {
          const xm = this.arrows[Om];
          this.labelOffsets.set(xm, this.runLabelAside(xm, mm));
          const nm = (Qm ? this.shiftLeftOf(xm, Qm) : 0) || this.shiftOnScreen(xm),
            gm = Math.min(am ? this.liftAbove(xm, am, nm) : 0, Xm ? this.liftAbove(xm, Xm, nm) : 0),
            Ym = this.moved.get(xm);
          if (0 !== nm || 0 !== gm) {
            const mm = 0 === gm ? `translateX(${nm}px)` : `translate(${nm}px, ${gm}px)`;
            Ym !== mm && (xm.style.transform = mm, this.moved.set(xm, mm))
          } else void 0 !== Ym && (xm.style.transform = "", this.moved.delete(xm))
        }
      }
      trackerBox() {
        var mm, xm;
        const Qm = null !== (mm = this.tracker) && void 0 !== mm && mm.isConnected ? this.tracker : null !== (xm = this.trackers[0]) && void 0 !== xm ? xm : null;
        if (Qm !== this.tracker && this.watch(Qm), this.boxStale && Qm) {
          var am, Xm, Om;
          this.boxStale = !1;
          const mm = Qm.closest(".NoRoom") ? null : Qm.getBoundingClientRect(),
            xm = mm && mm.width > 0 ? null === (am = this.hud) || void 0 === am ? void 0 : am.getBoundingClientRect() : void 0,
            nm = mm && xm ? Math.max(mm.top, xm.top) : null !== (Xm = null === mm || void 0 === mm ? void 0 : mm.top) && void 0 !== Xm ? Xm : 0,
            gm = mm && xm ? Math.min(mm.bottom, xm.bottom) : null !== (Om = null === mm || void 0 === mm ? void 0 : mm.bottom) && void 0 !== Om ? Om : 0;
          this.box = mm && mm.width > 0 && gm > nm ? {
            left: mm.left,
            top: nm,
            right: mm.right,
            bottom: gm
          } : null
        }
        return Qm ? this.box : null
      }
      barsBox() {
        if (this.barsStale) {
          var mm;
          this.barsStale = !1;
          const xm = null === (mm = this.statBars[0]) || void 0 === mm ? void 0 : mm.getBoundingClientRect();
          this.bars = xm && xm.width > 0 && xm.height > 0 ? {
            left: xm.left,
            top: xm.top,
            right: xm.right,
            bottom: xm.bottom
          } : null
        }
        return this.bars
      }
      toastBox(mm) {
        var xm;
        const Qm = null !== (xm = this.toasts[0]) && void 0 !== xm ? xm : null;
        if (Qm !== this.toastEl || mm && Qm) {
          this.toastEl = Qm;
          const mm = null === Qm || void 0 === Qm ? void 0 : Qm.getBoundingClientRect();
          this.toast = mm && mm.width > 0 && mm.height > 0 ? {
            left: mm.left,
            top: mm.top,
            right: mm.right,
            bottom: mm.bottom
          } : null
        }
        return this.toast
      }
      liftAbove(mm, xm, Qm) {
        var am;
        const Xm = this.anchorOf(mm);
        if (!Xm) return 0;
        const Om = Xm.x + Qm + (null !== (am = this.labelOffsets.get(mm)) && void 0 !== am ? am : 0),
          {
            halfWidth: nm,
            labelled: gm
          } = this.extentOf(mm),
          Ym = Xm.y + this.em * (gm ? 6.2 : 3);
        return Ym < xm.top - 6 || Om + nm < xm.left - 6 || Om - nm > xm.right + 6 ? 0 : xm.top - 6 - Ym
      }
      watch(mm) {
        var xm, Qm;
        this.tracker && this.sizes.unobserve(this.tracker), null === (xm = this.hud) || void 0 === xm || xm.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = mm, this.hud = null !== (Qm = null === mm || void 0 === mm ? void 0 : mm.closest(".Baf2QuestHud")) && void 0 !== Qm ? Qm : null, this.box = null, this.boxStale = !0, mm && this.sizes.observe(mm), this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }))
      }
      shiftLeftOf(mm, xm) {
        var Qm;
        const am = this.anchorOf(mm);
        if (!am) return 0;
        const {
          y: Xm
        } = am, Om = am.x + (null !== (Qm = this.labelOffsets.get(mm)) && void 0 !== Qm ? Qm : 0), nm = this.em, {
          halfWidth: gm,
          labelled: Ym
        } = this.extentOf(mm), cm = Xm - nm, Km = Om + gm;
        return Xm + nm * (Ym ? 6.2 : 3) < xm.top || cm > xm.bottom || Km < xm.left - 6 || Om - gm > xm.right ? 0 : Math.max(xm.left - 6 - Km, 6 - (Om - gm))
      }
      shiftOnScreen(mm) {
        var xm;
        const Qm = this.anchorOf(mm);
        if (!Qm) return 0;
        const {
          halfWidth: am
        } = this.extentOf(mm), Xm = Qm.x + (null !== (xm = this.labelOffsets.get(mm)) && void 0 !== xm ? xm : 0), Om = Xm + am - (this.innerWidth - 6);
        return Om > 0 ? -Om : Math.max(0, 6 - (Xm - am))
      }
      runLabelAside(mm, xm) {
        var Qm;
        let am = null;
        for (let nm = 0; nm < mm.children.length; nm++) mm.children[nm].classList.contains("DirectionArrowLabel") && (am = mm.children[nm]);
        if (!am) return 0;
        const Xm = mm.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(mm) : null,
          Om = (Xm && this.api ? this.side.sideOf(this.api, {
            x: Xm.x / this.innerWidth * 100,
            y: Xm.y / this.innerHeight * 100
          }, xm, this.project) : 0) * this.halfWidthOf(am);
        return Om !== (null !== (Qm = this.sideLabels.get(am)) && void 0 !== Qm ? Qm : 0) && (am.style.transform = 0 === Om ? "" : `translateX(-50%) translateX(${Om}px)`, 0 === Om ? this.sideLabels.delete(am) : this.sideLabels.set(am, Om)), Om
      }
      extentOf(mm) {
        let xm = this.em,
          Qm = !1;
        for (let am = 0; am < mm.children.length; am++) {
          const Xm = mm.children[am],
            Om = Xm.classList.contains("DirectionArrowLabel");
          Qm ||= Om, (Om || Xm.classList.contains("DirectionArrowDistance")) && (xm = Math.max(xm, this.halfWidthOf(Xm)))
        }
        return {
          halfWidth: xm,
          labelled: Qm
        }
      }
      halfWidthOf(mm) {
        let xm = this.halfWidths.get(mm);
        return void 0 === xm && (xm = mm.offsetWidth / 2, this.halfWidths.set(mm, xm), this.sizes.observe(mm), this.labels.add(mm)), xm
      }
      forgetGoneLabels() {
        for (const mm of this.labels) mm.isConnected || (this.sizes.unobserve(mm), this.halfWidths.delete(mm), this.labels.delete(mm))
      }
      anchorOf(mm) {
        const xm = mm.style.translate,
          Qm = this.anchors.get(mm);
        if (Qm && Qm.translate === xm && Qm.innerWidth === this.innerWidth && Qm.innerHeight === this.innerHeight) return Qm;
        const am = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(xm);
        if (!am) return null;
        const Xm = {
          translate: xm,
          x: parseFloat(am[1]) / 100 * this.innerWidth,
          y: parseFloat(am[2]) / 100 * this.innerHeight,
          innerWidth: this.innerWidth,
          innerHeight: this.innerHeight
        };
        return this.anchors.set(mm, Xm), Xm
      }
    }
    const rD = "Baf2ArrowText";

    function dD(mm, xm) {
      const Qm = mm.rows.find((mm => mm.current));
      return sm(mm.tutorial) && null !== Qm && void 0 !== Qm && Qm.item && GX(Qm) && Sm(Qm.item).includes(xm) ? Qm.item : null
    }
    const sD = new class {
      constructor(mm) {
        this.select = mm, this.picks = new Map
      }
      open(mm, xm, Qm) {
        const am = dD(xm, mm);
        null !== am && this.wF(mm, am, Qm)
      }
      follow(mm, xm) {
        if (gm())
          for (const [Qm, {
              item: am,
              had: Xm
            }] of this.picks) {
            const Om = dD(mm, Qm);
            Om !== am && (null !== Om && xm(am) > Xm ? this.wF(Qm, Om, xm) : this.picks.delete(Qm))
          } else this.picks.clear()
      }
      clear() {
        this.picks.clear()
      }
      wF(mm, xm, Qm) {
        this.picks.set(mm, {
          item: xm,
          had: Qm(xm)
        }), this.select(mm, xm)
      }
    }(JX.w);

    function GD(mm) {
      return xm => {
        let Qm = 0;
        for (const am of mm.getInventoryItems())(null === am || void 0 === am ? void 0 : am.name) === xm && (Qm += null === am.amount ? 1 : Math.max(am.amount, 0));
        return Qm
      }
    }

    function fD(mm, xm, Qm, am) {
      var Xm;
      mm.getClientOption(xm, "canCraft") && "inventory" !== (null === (Xm = gX.d.topDialog()) || void 0 === Xm ? void 0 : Xm.menu) && (sD.open(Qm, am.get(), GD(mm)), gX.d.toggleDialog("inventory", Qm))
    }
    let hD = null,
      UD = !1;

    function ND(mm) {
      const xm = (0, YO.d)();
      mm === hD && xm === UD || (hD = mm, UD = xm, (0, JX.A)(function(mm, xm) {
        const Qm = new Map;
        for (let am = mm + 1; am <= Xm.length; am++) {
          const Xm = rO(am, mm, xm);
          if (Xm)
            for (const xm of um(am).unlocks) Qm.set(xm, {
              ...Xm,
              stepsAway: am - mm
            })
        }
        return Qm
      }(mm, xm)))
    }

    function wD() {
      return (0, JX.H)(TO(Object.keys(om), AO)), () => {
        (0, JX.H)([])
      }
    }

    function ID(mm, xm, Qm) {
      var am, Xm;
      const Om = mm.getTargetedBlock();
      if (!Om || ! function(mm, xm, Qm) {
          if ("Chest" !== xm) return !1;
          const am = mm.split("|")[0];
          if (!mQ(am) || 0 === kx[am].outputSlots.length) return !1;
          const Xm = QV(mm);
          return Qm[0] === Xm[0] && Qm[1] === Xm[1] && Qm[2] === Xm[2]
        }(Qm, null === (am = mm.yI(xm)) || void 0 === am ? void 0 : am.name, Om.normal)) return !1;
      const [nm, gm, Ym] = Om.sG, cm = mm.getBlockId(nm, gm, Ym);
      return 0 === cm || !0 === (null === (Xm = rm.k[cm]) || void 0 === Xm ? void 0 : Xm.canBePlacedOver)
    }
    var ED = Qm(14117);
    const BD = new Set(nQ.d);
    class pD {
      constructor(mm) {
        this.toasts = mm, this.lastAt = -1 / 0
      }
      onAltAction(mm, xm, Qm) {
        const am = mm.getTargetedBlock();
        if (!am || function(mm) {
            const xm = mm.split("|")[0];
            return mQ(xm) || null !== Fa(xm) || Zm(xm) || nQ.d.includes(xm)
          }(Qm) && !BD.has(Qm.split("|")[0])) return;
        const Xm = mm.yI(xm);
        if (!Xm || !BD.has(Xm.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
        const Om = Xm.typeObj.id,
          [nm, gm, Ym] = am.sG,
          cm = mm.getBlockId(nm, gm, Ym),
          Km = rm.k[cm];
        (0 === cm || null !== Km && void 0 !== Km && Km.ly || null !== Km && void 0 !== Km && Km.canBePlacedOver) && mm.isSolidToPlayerBlockId(Om) && mm.canModifyBlockAt(nm, gm, Ym) && mm.Zmm(nm, gm, Ym, Om) && !mm.Zmm(nm, gm, Ym, Om, xm) && (this.lastAt = Date.now(), this.toasts.show({
          baf2ToastText: [(0, Mm.Vc)({
            translationKey: "buildAFactory2Game:beltStepBack"
          }, Mm.s.whiteUiText)],
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastInfo"
        }))
      }
    }
    class lD {
      constructor(mm) {
        this.show = mm, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
      }
      onMining(mm, xm, Qm) {
        var am;
        if (!xm) return this.started = null, void this.gatedThisHold.clear();
        if (!mm) return void(this.started = null);
        const Xm = `${mm.x},${mm.y},${mm.z},${mm.held}`;
        if (Xm === this.started) return;
        this.started = Xm;
        const Om = oa(mm.y) ? wV(mm.block, mm.held, mm.level) : null;
        if (null === Om || this.gatedThisHold.has(Xm)) return;
        this.gatedThisHold.add(Xm);
        const nm = mm.block.split("|")[0];
        Qm - (null !== (am = this.hintedAt.get(nm)) && void 0 !== am ? am : -1 / 0) < 5e3 || (this.hintedAt.set(nm, Qm), this.show({
          baf2ToastText: IV(Om, mm.block),
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastWarn"
        }))
      }
    }
    var MD = Qm(32);

    function iD(mm, xm) {
      const Qm = [...mm.baf2CoreBankPaused];
      for (const [Xm] of mm.baf2CoreBanked) Qm.push(Xm);
      for (const nm of Xm) {
        for (const {
            item: mm
          }
          of nm.cost) Qm.push(mm);
        for (const mm of nm.newDeposits) Qm.push(mm.block);
        for (const mm of nm.unlocks) Qm.push(mm, Tm(mm));
        nm.reward && Qm.push(nm.reward);
        for (const {
            item: mm
          }
          of null !== (am = null === (Om = nm.charge) || void 0 === Om ? void 0 : Om.items) && void 0 !== am ? am : []) {
          var am, Om;
          Qm.push(mm)
        }
      }
      return {
        message: mm,
        itemNames: xm([...new Set(Qm)])
      }
    }
    const WD = "baf2MultiblockGuide";
    const jD = new Map;
    const qD = function(mm, xm, Qm, Xm) {
      let {
        localPlayerId: Om
      } = Xm;
      const nm = new Rn,
        gm = new Ny,
        cm = new My,
        Km = new py(cm),
        ym = (mm, xm) => {
          xm ? Km.observe(mm) : Km.unobserve(mm)
        },
        em = new By,
        Fm = new Wy(ym),
        bm = mm => Fm.covers(mm),
        Vm = new Ke;
      let Dm;
      const um = new Vn(((mm, xm) => {
          Dm.sendMessageToServer(mm, xm)
        })),
        Pm = () => {
          um.send("baf2QuestBookRequest", null)
        },
        Jm = mm => {
          um.send(Gm, mm)
        },
        Am = mm => function(mm, xm, Qm) {
          const am = {};
          for (const Xm of Qm) {
            let Qm = jD.get(Xm);
            void 0 === Qm && (Qm = mm.getItemStat(xm, Xm, "displayName"), jD.set(Xm, Qm)), am[Xm] = Qm
          }
          return am
        }(Dm, Om, mm),
        km = new SX(Pm),
        om = new Se((() => OX.e.get("loadingOverlayVisible") || null !== document.querySelector(".ControlsTutorialDiv:not(.Covered)"))),
        Sm = new Oc(um, km, om),
        Tm = new fe,
        dm = new pD(om),
        sm = new lD((mm => {
          om.show(mm, mm.baf2ToastMs)
        })),
        hm = new le(ym),
        Um = new KV(hm),
        Nm = new Yn,
        wm = new hV,
        Im = new hn,
        Em = new Le({
          read: () => !1 !== MD.f.getItem(WD),
          write: mm => {
            MD.f.setItem(WD, mm)
          }
        }),
        Bm = new tF(Em),
        pm = new ZF(Em),
        lm = new iF(Em, (mm => function(mm, xm) {
          const Qm = hg(xm.w, xm.h, xm.d),
            am = new Uint8Array(Qm);
          for (let Xm = 0; Xm < Qm; Xm++) {
            const Qm = bF(mm, lQ(xm, jQ(xm, Xm)));
            am[Xm] = null === Qm ? 0 : dg(Qm)
          }
          return am
        }(Dm, mm)), Jm),
        Wm = new WF(Em, Jm),
        jm = new lF,
        qm = (mm, xm) => {
          let [Qm, am, Xm] = mm;
          jm.answered(xm) || om.show({
            baf2ToastText: [(0, Mm.Vc)({
              translationKey: "buildAFactory2Game:rxSizeNotTaken",
              params: {
                w: Qm,
                h: am,
                d: Xm
              }
            }, Mm.s.whiteUiText)],
            baf2ToastMs: 4e3,
            baf2ToastStyle: "baf2ToastWarn"
          })
        };
      lm.onSizeNotTaken(qm), Wm.onSizeNotTaken(qm);
      const zm = new LF,
        Lm = new rb(Em),
        Hm = new sb,
        mx = new lb(Hm),
        xx = new mV,
        ax = new yV,
        Xx = new AV(ax),
        Ox = new fV(ax),
        Yx = ax.lookSource(),
        vx = new zV({
          handles: mm => Yx.handles(mm) || mm === im,
          line: (mm, xm) => mm === im ? function(mm, xm, Qm) {
            var am;
            const Xm = Rm(null === (am = xm.at(Qm)) || void 0 === am ? void 0 : am.item);
            return null === Xm ? {
              key: `${WV}lookFarmEmpty`
            } : {
              key: mm.blockIdToBlockName(mm.getBlockId(Qm[0], Qm[1], Qm[2])).endsWith("|Running") ? `${WV}lookFarmRunning` : `${WV}lookFarmWaiting`,
              keys: {
                mob: Cm(Xm)
              }
            }
          }(Dm, hm, xm) : Yx.line(mm, xm),
          version: () => Yx.version() + hm.version()
        }, (mm => oF(Em.all(), mm, (mm => bF(Dm, mm)))), (() => km.get().tier)),
        cx = new eb,
        Kx = new YD,
        ex = new FD,
        Fx = FD.blade(),
        bx = new AD,
        Vx = new Ne,
        Dx = new TD,
        Px = new uD,
        tx = new DD;
      let Jx = -1 / 0,
        Ax = -1 / 0,
        Zx = -1 / 0;
      const ox = () => {
          um.send(Qx, {
            baf2IslandsAction: "close"
          }), Zx = Date.now()
        },
        Sx = [];

      function Tx(mm) {
        var xm, Qm, am, Xm, Om, nm, Ym;
        "core" === (null === (xm = gm.get()) || void 0 === xm ? void 0 : xm.kind) && "core" !== (null === mm || void 0 === mm ? void 0 : mm.kind) && um.send(tm, {
          baf2CoreAction: "close"
        }), "power" === (null === (Qm = gm.get()) || void 0 === Qm ? void 0 : Qm.kind) && "power" !== (null === mm || void 0 === mm ? void 0 : mm.kind) && um.send("baf2PowerClose", null), "water" === (null === (am = gm.get()) || void 0 === am ? void 0 : am.kind) && "water" !== (null === mm || void 0 === mm ? void 0 : mm.kind) && um.send(nx.B, {
          baf2WaterAction: "close"
        }), "terminal" === (null === (Xm = gm.get()) || void 0 === Xm ? void 0 : Xm.kind) && "terminal" !== (null === mm || void 0 === mm ? void 0 : mm.kind) && um.send(gx, {
          baf2TerminalAction: "close"
        }), "islands" === (null === (Om = gm.get()) || void 0 === Om ? void 0 : Om.kind) && "islands" !== (null === mm || void 0 === mm ? void 0 : mm.kind) && ox();
        const cm = ax.getStatus();
        "collider" === (null === (nm = gm.get()) || void 0 === nm ? void 0 : nm.kind) && "collider" !== (null === mm || void 0 === mm ? void 0 : mm.kind) && cm && um.send(yx, {
          baf2ColAt: cm.baf2ColAt,
          baf2ColAction: "close"
        });
        const Km = mm => "reactor" === mm || "battery" === mm;
        if (Km(null === (Ym = gm.get()) || void 0 === Ym ? void 0 : Ym.kind) && !Km(null === mm || void 0 === mm ? void 0 : mm.kind)) {
          var ym, em, Fm;
          const mm = "reactor" === (null === (ym = gm.get()) || void 0 === ym ? void 0 : ym.kind) ? null === (em = lm.get()) || void 0 === em ? void 0 : em.status.baf2RxAt : null === (Fm = Wm.get()) || void 0 === Fm ? void 0 : Fm.status.baf2BatAt;
          mm && Jm(fm(mm, "close"))
        }
        "quests" === (null === mm || void 0 === mm ? void 0 : mm.kind) && Pm(), gm.set(mm), null === mm && Tm.release()
      }

      function rx() {
        (0, XX.p)(), Tx(null)
      }
      let dx = new Set,
        sx = !1;
      const Gx = {
        onCreate: mm => {
          Dm = mm, Dm.setGroundArrowStyle({
            width: .6,
            alpha: .5,
            endAtSolidFace: !0
          });
          for (const xm of ux) {
            const mm = kx[xm].inputSlots ? eg(nm) : cg(xm, nm, Nm, um);
            Sx.push((0, QX.d)(xm, mm))
          }
          Sx.push((0, XX.P)((0, am.createElement)(am.Fragment, null, (0, am.createElement)(zy, {
            controller: Fm
          }), (0, am.createElement)(We, {
            store: hm
          }), (0, am.createElement)(RV, {
            store: vx
          }), (0, am.createElement)(ke, {
            store: km
          }), (0, am.createElement)(se, {
            store: om
          }), (0, am.createElement)(he, {
            store: Tm
          }), (0, am.createElement)(Ie, {
            store: Vx
          }), (0, am.createElement)(zF, {
            store: zm
          }), (0, am.createElement)(Gb, {
            store: Hm
          })), {
            content: (0, am.createElement)(wy, {
              requests: um,
              store: gm,
              power: Nm,
              water: Im,
              reactor: lm,
              battery: Wm,
              collider: ax,
              terminal: wm,
              quests: km,
              tutorial: Sm,
              close: XX.s,
              leave: () => {
                Tm.dropHeld(), (0, XX.p)()
              },
              askIslands: () => {
                Zx = -1 / 0, Jx = Date.now(), um.send(Qx, {
                  baf2IslandsAction: "open"
                })
              },
              openSocial: () => {
                (0, XX.p)(), gX.d.openPage(QQ.r.SOCIAL)
              },
              showCore: mm => {
                Tx({
                  kind: "core",
                  core: mm
                }), um.send(tm, {
                  baf2CoreAction: "reopen"
                })
              }
            }),
            onClose: () => {
              Tx(null)
            }
          })), Sx.push((0, aX.x)({
            id: "baf2Quests",
            labelKey: "buildAFactory2Game:questBookTitle",
            icon: {
              kind: "item",
              name: "Book"
            },
            className: "Baf2QuestsButton",
            onClick: () => {
              Tx({
                kind: "quests"
              }), (0, XX.G)()
            }
          })), Sx.push(function(mm, xm) {
            let Qm = null,
              am = () => {};
            const Xm = xm => {
              var Xm;
              let {
                tutorial: Om,
                tutorialKnown: nm
              } = xm;
              (null === (Xm = Qm) || void 0 === Xm ? void 0 : Xm.tutorial) === Om && Qm.tutorialKnown === nm || (Qm = {
                tutorial: Om,
                tutorialKnown: nm
              }, am = (0, aX.x)({
                id: "baf2Tutorial",
                order: -1,
                labelKey: ac[Om],
                icon: {
                  kind: "icon",
                  name: Qc[Om]
                },
                iconOnly: !0,
                disabled: !nm,
                className: "Baf2TutorialButton",
                onClick: () => {
                  mm.next()
                }
              }))
            };
            Xm(xm.get());
            const Om = tX.k.subscribe(ZX, Xm);
            return () => {
              tX.k.unsubscribe(Om), am()
            }
          }(Sm, km)), sx = !1, Sx.push((0, YO.i)((() => {
            null !== hD && ND(hD)
          }))), Sx.push(wD()), Sx.push(pX()), Sx.push(function(mm) {
            const xm = GD(mm),
              Qm = tX.k.subscribe(ZX, (mm => {
                sD.follow(mm, xm)
              }));
            return () => {
              tX.k.unsubscribe(Qm), sD.clear()
            }
          }(Dm)), Sx.push(function() {
            const mm = document.documentElement,
              xm = (0, ee.b)(".InvenBodyRight", [], (() => {
                const xm = document.querySelector(".InvenBodyRight");
                xm && mm.style.setProperty("--baf2-backpack-width", `${xm.offsetWidth}px`)
              }));
            return () => {
              xm(), mm.style.removeProperty("--baf2-backpack-width")
            }
          }()), Sx.push(function() {
            const mm = document.documentElement;
            return mm.classList.add(rD), () => {
              mm.classList.remove(rD)
            }
          }()), Sx.push((() => {
            Km.dispose(), cm.dispose()
          })), Vm.start(Dm), Sx.push((() => {
            Vm.dispose(), bx.dispose(), Um.dispose()
          }))
        },
        onClose: () => {
          (0, JX.D)([]), EX = null, IX = new Set, hD = null, (0, JX.A)(new Map), jD.clear();
          for (const mm of Sx) mm();
          km.dispose(), vx.dispose(), om.dispose(), Tm.dispose(), cx.dispose(), Kx.dispose(Dm), Bm.dispose(Dm), pm.dispose(Dm), Lm.dispose(Dm), mx.dispose(Dm), Hm.dispose(), xx.dispose(), Em.dispose(), lm.dispose(), Wm.dispose(), zm.dispose(), ex.dispose(), Fx.dispose(), Vx.dispose(), Xx.dispose(Dm), Ox.dispose(Dm), ax.dispose(), Dx.dispose()
        },
        onAfterRender: (mm, xm) => {
          var Qm, am, Xm;
          try {
            Vm.onAfterRender(xm)
          } catch (cm) {
            console.error("Error drawing BAF2 belt items", cm)
          }
          try {
            bx.onAfterRender(Dm, Om)
          } catch (cm) {
            console.error("Error drawing BAF2 jet flames", cm)
          }
          sx || (sx = !0, um.send("baf2ClientReady", null));
          const nm = Dm.getPositionView(Om);
          Fm.onAfterRender(xm, nm, em), hm.onAfterRender(xm, nm, em, bm), Km.run(em), cx.onAfterRender(Dm, nm), Kx.onAfterRender(Dm, nm), Um.onAfterRender(Dm, nm), Bm.onAfterRender(Dm, nm), pm.onAfterRender(Dm, Om, nm), Lm.onAfterRender(Dm, Om, nm), mx.onAfterRender(Dm, Om), xx.onAfterRender(Dm, nm), km.onPlayerY(nm[1]), Xx.onAfterRender(Dm), Ox.onAfterRender(Dm, Om, nm);
          const Ym = Dm.getTargetedBlock();
          vx.onAfterRender(Dm, Om, null !== (Qm = null === Ym || void 0 === Ym ? void 0 : Ym.kE) && void 0 !== Qm ? Qm : 0, null !== (am = null === Ym || void 0 === Ym ? void 0 : Ym.position) && void 0 !== am ? am : null), Dx.onAfterRender(Dm, xm), sm.onMining(function(mm, xm) {
            var Qm, am;
            const Xm = mm.getMiningBlock();
            if (!Xm) return null;
            const Om = (0, rm.j)(mm.getBlockId(Xm[0], Xm[1], Xm[2])),
              nm = null !== (Qm = null === (am = mm.yI(xm)) || void 0 === am ? void 0 : am.name) && void 0 !== Qm ? Qm : null,
              gm = mm.getItemStat(xm, Om.split("|")[0], "harvestLevel");
            return {
              block: Om,
              x: Xm[0],
              y: Xm[1],
              z: Xm[2],
              held: nm,
              level: gm
            }
          }(Dm, Om), Dm.isMining(), performance.now()), "dropMap" === (null === (Xm = gm.get()) || void 0 === Xm ? void 0 : Xm.kind) && oa(nm[1]) && rx()
        },
        onPlayerChangeBlock: (mm, xm, Qm, am, Xm, nm) => {
          mm === Om && function(mm, xm, Qm, am, Xm, Om, nm) {
            const gm = VD(Om, nm, mm.isPlayerCrouching(xm));
            if (null === gm) return;
            if (mm.zy(Qm, am, Xm, gm), !mm.getClientOption(xm, "canPickUpItems")) return;
            const Ym = Cx[gm.split("|")[0]];
            var cm, Km, ym;
            void 0 !== Ym && (cm = mm.getInventoryItems(), Km = Ym, ym = Ce.g.maxItemStackSize, mm.getInventoryFreeSlotCount(xm) > 0 || cm.some((mm => null !== mm && mm.name === Km && null !== mm.amount && mm.amount < ym))) && mm.playSound(xm, (0, ED.e)("pickUp"), .5, 1)
          }(Dm, mm, xm, Qm, am, Xm, nm)
        },
        onPlayerAltAction: (mm, xm, Qm, am, Xm) => {
          var nm, gm;
          if (!Dm.getClientOption(Om, "canPickUpItems")) return;
          const Ym = null !== (nm = null === (gm = Dm.yI(Om)) || void 0 === gm ? void 0 : gm.name) && void 0 !== nm ? nm : null,
            cm = function(mm, xm) {
              const Qm = mm.split("|")[0];
              return Zm(Qm) && xm !== ja && "Sky Pack" !== xm ? Qm : null
            }(Xm, Ym);
          if (null !== cm) return void(Px.tap(cm, performance.now()) && fD(Dm, Om, cm, km));
          if (!da(Ym)) return;
          const Km = tx.isNewPress(performance.now()),
            ym = function(mm, xm, Qm) {
              return !da(xm) || Qm ? null : Ea(mm)
            }(Xm, Ym, Dm.isPlayerCrouching(Om));
          null !== ym && Km && Dm.zy(xm, Qm, am, ym)
        },
        onPlayerAttemptAltAction: (mm, xm, Qm, am, Xm) => {
          if (function(mm, xm, Qm, am, Xm) {
              "Workbench" === am.split("|")[0] && mm.getClientOption(Qm, "canCraft") && (sD.open("Workbench", Xm.get(), GD(mm)), xm.send("baf2WorkbenchOpened", null))
            }(Dm, um, Om, Xm, km), ID(Dm, Om, Xm)) return "preventAction";
          dm.onAltAction(Dm, Om, Xm)
        },
        onReceivedMessageFromServer: (mm, xm) => {
          if ("baf2MachineStatus" === mm) {
            var Qm, am, Xm, cm, Km, ym, em, bm, Pm, tm, Jm, Zm, Sm, rm, dm, sm;
            const mm = xm,
              Om = mm.baf2MachineTaught;
            nm.set(mm.baf2MachinePos, {
              status: mm.baf2MachineStatus,
              power: null !== (Qm = mm.baf2MachinePower) && void 0 !== Qm ? Qm : null,
              opLeftMs: null !== (am = mm.baf2MachineOpLeftMs) && void 0 !== am ? am : null,
              dug: mm.baf2MachineYield ? {
                item: mm.baf2MachineYield,
                name: Am([mm.baf2MachineYield])[mm.baf2MachineYield]
              } : null,
              powerCap: null !== (Xm = mm.baf2MachinePowerCap) && void 0 !== Xm ? Xm : null,
              powerRates: null !== (cm = mm.baf2MachinePowerRates) && void 0 !== cm ? cm : null,
              coupled: !0 === mm.baf2MachineCoupled,
              couplerLevel: null !== (Km = mm.baf2MachineCoupler) && void 0 !== Km ? Km : 1,
              taught: Om,
              taughtName: Om ? Am([Om])[Om] : null,
              tier: null !== (ym = mm.baf2MachineTier) && void 0 !== ym ? ym : null,
              input: null !== (em = mm.baf2MachineInput) && void 0 !== em ? em : null,
              inertCoupler: null !== (bm = mm.baf2MachineInertCoupler) && void 0 !== bm ? bm : null,
              inputShort: null !== (Pm = mm.baf2MachineInputShort) && void 0 !== Pm ? Pm : null,
              field: null !== (tm = mm.baf2MachineField) && void 0 !== tm ? tm : null,
              noSeeds: !0 === mm.baf2MachineNoSeeds,
              fuelFed: !0 === mm.baf2MachineFuelFed,
              fuelFeeds: !0 === mm.baf2MachineFuelFeeds,
              coreFull: !0 === mm.baf2MachineCoreFull,
              waterUnpowered: !0 === mm.baf2MachineWaterUnpowered,
              powerShort: !0 === mm.baf2MachinePowerShort,
              powerWait: !0 === mm.baf2MachinePowerWait,
              reactorPowered: !0 === mm.baf2MachineReactorPowered,
              fuelLeftMs: null !== (Jm = mm.baf2MachineFuelLeftMs) && void 0 !== Jm ? Jm : null,
              burning: null !== (Zm = mm.baf2MachineBurning) && void 0 !== Zm ? Zm : null,
              fuelKeep: null !== (Sm = mm.baf2MachineFuelKeep) && void 0 !== Sm ? Sm : null,
              water: null !== (rm = mm.baf2MachineWater) && void 0 !== rm ? rm : null,
              farm: null !== (dm = mm.baf2MachineFarm) && void 0 !== dm ? dm : null,
              cryo: null !== (sm = mm.baf2MachineCryo) && void 0 !== sm ? sm : null
            })
          } else if ("baf2StationOpen" === mm) {
            const mm = xm.baf2Station;
            Px.consumeServerOpen(mm, performance.now()) || fD(Dm, Om, mm, km)
          } else if ("baf2Power" === mm) {
            const mm = xm;
            Nm.set(mm), mm.baf2PowerOpen && (Tx({
              kind: "power"
            }), (0, XX.G)())
          } else if (mm === nx.x) {
            const mm = xm;
            Im.set(mm), mm.baf2WaterOpen && (Tx({
              kind: "water"
            }), (0, XX.G)())
          } else if ("baf2RxPlans" === mm) {
            var Gm, fm, Um;
            const mm = xm;
            Em.My(mm);
            const Qm = new Set(mm.baf2RxPlanList.map((mm => {
              let [xm, Qm, am] = mm;
              return `${xm},${Qm},${am}`
            })));
            zm.retain(Qm);
            const am = null === (Gm = gm.get()) || void 0 === Gm ? void 0 : Gm.kind,
              Xm = "reactor" === am ? null === (fm = lm.get()) || void 0 === fm ? void 0 : fm.status.baf2RxAt : "battery" === am ? null === (Um = Wm.get()) || void 0 === Um ? void 0 : Um.status.baf2BatAt : void 0;
            Xm && dx.has(Xm.join(",")) && !Qm.has(Xm.join(",")) && rx(), dx = Qm
          } else if ("baf2RxStatus" === mm) {
            const mm = xm;
            lm.set(mm), mm.baf2RxOpen && (Tx({
              kind: "reactor"
            }), (0, XX.G)())
          } else if ("baf2BatStatus" === mm) {
            const mm = xm;
            Wm.set(mm), mm.baf2BatOpen && (Tx({
              kind: "battery"
            }), (0, XX.G)())
          } else if ("baf2RxAlarm" === mm) zm.My(xm);
          else if ("baf2Bomb" === mm) Hm.My(xm, Dm.getPositionView(Om));
          else if ("baf2Fallout" === mm) xx.My(xm);
          else if ("baf2ColBeams" === mm) ax.onBeams(xm);
          else if ("baf2ColStatus" === mm) {
            const mm = xm;
            var Bm, pm;
            if (ax.onStatus(mm), mm.baf2ColOpen) ax.onOpen(null !== (Bm = null === (pm = Dm.yI(Om)) || void 0 === pm ? void 0 : pm.name) && void 0 !== Bm ? Bm : null), Tx({
              kind: "collider"
            }), (0, XX.G)()
          } else if ("baf2Terminal" === mm) {
            const mm = xm;
            var Mm;
            if (wm.apply(mm)) mm.baf2TermReset && (Tx({
              kind: "terminal"
            }), (0, XX.G)());
            else "terminal" === (null === (Mm = gm.get()) || void 0 === Mm ? void 0 : Mm.kind) && (gm.set(null), (0, XX.p)())
          } else if ("baf2Core" === mm) {
            var im;
            const mm = xm;
            if (Ym(!0 === mm.baf2CoreNuclear), function(mm, xm) {
                return "core" === (null === mm || void 0 === mm ? void 0 : mm.kind) && xm.baf2CoreTier > mm.core.message.baf2CoreTier
              }(gm.get(), mm)) return void(0, XX.p)();
            if (mm.baf2CoreRefresh && "core" !== (null === (im = gm.get()) || void 0 === im ? void 0 : im.kind)) return;
            Tx({
              kind: "core",
              core: iD(mm, Am)
            }), mm.baf2CoreRefresh || (0, XX.G)()
          } else if ("baf2WrenchUndo" === mm) {
            const {
              baf2WrenchPos: mm,
              baf2WrenchBlock: Qm
            } = xm;
            Dm.zy(mm[0], mm[1], mm[2], Qm)
          } else if ("baf2Toast" === mm) {
            const mm = xm;
            jm.heard(performance.now(), mm.baf2ToastMs), om.show(mm)
          } else if ("baf2Area" === mm) Tm.arrive(xm, null !== gm.get());
          else if ("baf2Quest" === mm) {
            const mm = xm;
            Ym(!0 === mm.baf2QuestNuclear), km.set(mm, function(mm, xm) {
              var Qm, am, Xm, Om, nm;
              const gm = [];
              for (const [, , Km, , , , , , ym, em] of mm.baf2QuestSteps) null !== Km && gm.push(Km), gm.push(...null !== ym && void 0 !== ym ? ym : [], ...null !== em && void 0 !== em ? em : []);
              mm.baf2QuestReward && gm.push(mm.baf2QuestReward);
              const Ym = null === (Qm = mm.baf2QuestSide) || void 0 === Qm ? void 0 : Qm[2][2];
              Ym && gm.push(Ym), gm.push(...null !== (am = null === (Xm = mm.baf2QuestSide) || void 0 === Xm ? void 0 : Xm[2][8]) && void 0 !== am ? am : [], ...null !== (Om = null === (nm = mm.baf2QuestSide) || void 0 === nm ? void 0 : nm[2][9]) && void 0 !== Om ? Om : []);
              for (const [Km] of null !== (cm = mm.baf2QuestAlso) && void 0 !== cm ? cm : []) {
                var cm;
                gm.push(Km)
              }
              return xm(gm)
            }(mm, Am)), ND(mm.baf2QuestTier)
          } else if ("baf2Route" === mm) ! function(mm, xm) {
            let {
              baf2RouteCells: Qm,
              baf2RouteInto: am
            } = xm;
            0 !== Qm.length && am ? mm.setRouteChevrons({
              cells: Qm.map(((mm, xm) => {
                const [Xm, , Om] = function(mm, xm, Qm) {
                  const am = Qm + 1 < mm.length ? mm[Qm + 1] : xm;
                  return [am[0] - mm[Qm][0], 0, am[2] - mm[Qm][2]]
                }(Qm, am, xm);
                return {
                  pos: mm,
                  way: [Xm, Om]
                }
              })),
              colour: "#ffd640",
              alpha: .8
            }) : mm.setRouteChevrons(null)
          }(Dm, xm);
          else if ("baf2QuestBook" === mm) km.setBook(xm);
          else if ("baf2Stalls" === mm) Fm.set(xm.baf2StallCells);
          else if (mm === nQ.q) Vm.onMoves(xm);
          else if (mm === nQ.k) Vm.onLines(xm);
          else if ("baf2Labels" === mm) hm.My(xm);
          else if ("baf2DropMap" === mm) Tx({
            kind: "dropMap",
            dropMap: xm
          }), (0, XX.G)();
          else if ("baf2Islands" === mm) {
            var qm, Lm;
            const mm = xm;
            if (um.syncIslandEdits(mm.baf2IslandsAnswered), !mm.baf2IslandsOpen && "islands" !== (null === (qm = gm.get()) || void 0 === qm ? void 0 : qm.kind)) return;
            if (mm.baf2IslandsOpen) {
              var Cm, Rm;
              const xm = gX.d.stack(),
                Qm = "other" !== (Kx = {
                  askedAtMs: Jx,
                  reaskedAtMs: Ax,
                  nowMs: Date.now(),
                  panel: null !== (Cm = null === (Rm = gm.get()) || void 0 === Rm ? void 0 : Rm.kind) && void 0 !== Cm ? Cm : null,
                  inGameMenu: (0, YX.B)(xm),
                  everythingMenu: (0, YX.o)(xm, QQ.r.SHOP) ? "shop" : (0, YX.j)(xm) ? "other" : null,
                  focusInvite: void 0 !== mm.baf2IslandsFocusInvite
                }).everythingMenu && (!!Kx.focusInvite || "islands" === Kx.panel && "clientGame" === Kx.inGameMenu || !(Kx.nowMs - Kx.reaskedAtMs < AX.e) && (Kx.nowMs - Kx.askedAtMs < AX.e ? "core" === Kx.panel && "clientGame" === Kx.inGameMenu && null === Kx.everythingMenu : "shop" === Kx.everythingMenu || null === Kx.inGameMenu));
              if (Jx = -1 / 0, Ax = -1 / 0, !Qm) return void ox()
            }
            const Qm = (gx = mm.baf2IslandsOpen, Yx = "islands" === (null === (Lm = gm.get()) || void 0 === Lm ? void 0 : Lm.kind), vx = Zx, cx = Date.now(), gx && !Yx && cx - vx < AX.e);
            var mx;
            if (Tx({
                kind: "islands",
                islands: mm,
                arrivedAtMs: Date.now(),
                backToCore: Kv(gm.get())
              }), Qm && (Zx = -1 / 0, Ax = Date.now(), um.send(Qx, {
                baf2IslandsAction: "open"
              })), mm.baf2IslandsOpen) "clientGame" !== (null === (mx = gX.d.topDialog()) || void 0 === mx ? void 0 : mx.menu) && (0, nX.k)(), (0, XX.G)()
          } else if ("baf2CoopTransfer" === mm) {
            var Xx;
            const mm = xm;
            mm.baf2TransferOn ? (Tx({
              kind: "transfer",
              transfer: mm,
              arrivedAtMs: Date.now()
            }), (0, XX.G)()) : "transfer" === (null === (Xx = gm.get()) || void 0 === Xx ? void 0 : Xx.kind) && (0, XX.p)()
          } else if ("baf2IslandLeft" === mm) {
            var Ox;
            Tm.dropHeld(), null !== gm.get() && rx(), "inventory" === (null === (Ox = gX.d.topDialog()) || void 0 === Ox ? void 0 : Ox.menu) && (0, nX.k)()
          } else "baf2Arc" === mm ? ex.My(Dm, xm) : "baf2Blade" === mm ? Fx.onBlade(Dm, xm) : "baf2JetFlame" === mm ? bx.My(Dm, xm) : "baf2GearPower" === mm && Vx.My(xm);
          var gx, Yx, vx, cx, Kx
        }
      };
      return Gx
    }
  },
  65942: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => nm,
      g: () => gm
    });
    var am = Qm(135),
      Xm = Qm(39771),
      Om = Qm(6955);

    function nm(mm) {
      const xm = (0, Om.e)(mm);
      return (0, am.ub)(mm, void 0 === xm ? void 0 : (0, Xm.displayNameOf)(xm))
    }

    function gm(mm, xm) {
      return mm(nm(xm))
    }
  },
  65977: (mm, xm, Qm) => {
    function am(mm, xm, Qm) {
      const am = new Set,
        Xm = new ResizeObserver(Qm),
        Om = () => {
          const xm = new Set(document.querySelectorAll(mm));
          let Om = !1;
          for (const mm of am) xm.has(mm) || (Xm.unobserve(mm), am.delete(mm), Om = !0);
          for (const mm of xm) am.has(mm) || (Xm.observe(mm), nm.observe(mm, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), am.add(mm));
          Om && Qm()
        },
        nm = new MutationObserver((xm => {
          xm.some((mm => "attributes" === mm.type)) && Qm(), xm.some((xm => function(mm, xm, Qm) {
            if ("childList" !== mm.type) return !1;
            for (const am of mm.addedNodes)
              if (am instanceof Element && (am.matches(xm) || am.querySelector(xm))) return !0;
            for (const am of mm.removedNodes)
              if (am instanceof Element)
                for (const mm of Qm)
                  if (am.contains(mm)) return !0;
            return !1
          }(xm, mm, am))) && Om()
        }));
      nm.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const gm of xm) Xm.observe(gm);
      return window.addEventListener("resize", Qm), Om(), Qm(), () => {
        Xm.disconnect(), nm.disconnect(), window.removeEventListener("resize", Qm)
      }
    }
    Qm.d(xm, {
      b: () => am
    })
  },
  65945: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Om,
      f: () => gm,
      i: () => nm
    });
    var am = Qm(1142);
    const Xm = "(max-height: 420px), (max-width: 650px)";

    function Om() {
      return (0, am.b)(Xm)
    }

    function nm(mm) {
      return (0, am.g)(Xm, mm)
    }

    function gm() {
      return (0, am.d)(Xm)
    }
  },
  65981: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => bm
    });
    var am = Qm(898),
      Xm = Qm(54640);
    const Om = 1.2,
      nm = {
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
        WY: .5,
        Jxm: !1
      },
      gm = {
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
        WY: .5,
        Jxm: !1
      },
      Ym = {
        physicsBodyDimensions: {
          width: am.g.SF,
          height: am.g.rF
        },
        hitBoxDimensions: {
          width: am.g.SF + .4,
          height: am.g.rF + .6
        },
        eyeHeight: am.g.rF * am.g.playerEyeToHeightRatio,
        rideHeight: am.g.rF - .3,
        WY: .5,
        Jxm: !1
      },
      cm = {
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
        WY: .5,
        Jxm: !1
      },
      Km = {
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
        WY: .5,
        Jxm: !1
      },
      ym = {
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
        WY: .5,
        Jxm: !1
      },
      em = {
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
        WY: .5,
        Jxm: !1
      },
      Fm = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: am.g.SF,
            height: am.g.rF
          },
          hitBoxDimensions: {
            width: am.g.SF + .4,
            height: am.g.rF + .6
          },
          eyeHeight: am.g.rF * am.g.playerEyeToHeightRatio,
          rideHeight: am.g.rF - .1,
          WY: Xm.c.WY,
          Jxm: !0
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
          WY: .5,
          Jxm: !1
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
          WY: .5,
          Jxm: !1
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
          WY: .5,
          Jxm: !1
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
          WY: .5,
          Jxm: !1
        },
        Camel: {
          modelScale: Om,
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
          WY: .5,
          Jxm: !1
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
          WY: .5,
          Jxm: !1
        },
        "Cave Golem": nm,
        "Draugr Zombie": {
          ...Ym,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": Ym,
        "Frost Golem": nm,
        "Frost Zombie": {
          ...Ym,
          defaultPose: "zombie"
        },
        "Frost Skeleton": Ym,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: am.g.SF,
            height: am.g.rF
          },
          hitBoxDimensions: {
            width: am.g.SF + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          WY: .5,
          Jxm: !1
        },
        Wolf: cm,
        Bear: Km,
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
          WY: .5,
          Jxm: !1
        },
        Stag: ym,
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
          WY: .5,
          Jxm: !1
        },
        Gorilla: em,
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
          WY: .5,
          Jxm: !1
        },
        "Draugr Huntress": Ym,
        "Magma Golem": nm,
        "Spirit Golem": nm,
        "Spirit Wolf": cm,
        "Spirit Bear": Km,
        "Spirit Stag": ym,
        "Spirit Gorilla": em,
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
          WY: .5,
          Jxm: !1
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
          WY: .5,
          Jxm: !1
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
          WY: .5,
          Jxm: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: am.g.SF,
            height: am.g.rF
          },
          hitBoxDimensions: {
            width: am.g.SF + .4,
            height: am.g.rF + .6
          },
          eyeHeight: am.g.rF * am.g.playerEyeToHeightRatio,
          rideHeight: am.g.rF - .1,
          WY: .5,
          Jxm: !1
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
          WY: .5,
          Jxm: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: am.g.SF,
            height: am.g.rF
          },
          hitBoxDimensions: {
            width: am.g.SF + .4,
            height: am.g.rF + .6
          },
          eyeHeight: am.g.rF * am.g.playerEyeToHeightRatio,
          rideHeight: am.g.rF - .1,
          WY: .5,
          Jxm: !1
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
          WY: .5,
          Jxm: !1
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
          WY: .5,
          Jxm: !1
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
          WY: .5,
          Jxm: !1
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
          WY: .5,
          Jxm: !1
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
          WY: .5,
          Jxm: !1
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
          WY: .5,
          Jxm: !1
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
          WY: .5,
          Jxm: !1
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
          WY: .5,
          Jxm: !1
        },
        Zombie: {
          ...Ym,
          defaultPose: "zombie"
        },
        Skeleton: Ym,
        Mummy: {
          ...Ym,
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
          WY: .5,
          Jxm: !1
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
          WY: .5,
          Jxm: !1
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
          WY: .5,
          Jxm: !1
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
          WY: .5,
          Jxm: !1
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
          WY: .5,
          Jxm: !1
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
          WY: .5,
          Jxm: !1
        },
        "Iron Guardian": gm,
        "Gold Guardian": gm,
        "Diamond Guardian": gm,
        "Moonstone Guardian": gm,
        "Iron Goofy Golem": gm,
        "Gold Goofy Golem": gm,
        "Diamond Goofy Golem": gm,
        "Moonstone Goofy Golem": gm,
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
          WY: .5,
          Jxm: !1
        }
      };

    function bm(mm) {
      return Fm[mm]
    }
  },
  10594: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => am
    });
    const am = {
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
for (const mm in modules) Object.freeze(modules[mm]);