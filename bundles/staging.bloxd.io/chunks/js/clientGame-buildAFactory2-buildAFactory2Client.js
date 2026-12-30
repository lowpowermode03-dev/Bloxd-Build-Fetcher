export const id = 12;
export const ids = [12];
export const modules = {
  40038: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => xm,
      f: () => Am
    });
    const dm = new Map;

    function xm(mm) {
      var Hm;
      return null === mm ? null : null !== (Hm = dm.get(mm)) && void 0 !== Hm ? Hm : null
    }

    function Am(mm, Hm) {
      return dm.set(mm, Hm), () => {
        dm.get(mm) === Hm && dm.delete(mm)
      }
    }
  },
  66252: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Dm
    });
    var dm = Um(46124);
    const xm = [0, 0, 0];
    class Am {
      constructor(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xm;
        this.pool = mm, this.origin = Hm, this.count = 0, this.free = []
      }
      take() {
        var mm;
        const Hm = null !== (mm = this.free.pop()) && void 0 !== mm ? mm : this.count++;
        return Hm >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, Hm + 1)), this.hide(Hm), Hm
      }
      release(mm) {
        this.hide(mm), this.free.push(mm)
      }
      write(mm, Hm, Um, xm) {
        const {
          records: Am
        } = this.pool, {
          origin: Dm
        } = this, Bm = mm * dm.c;
        Am[Bm] = Hm - Dm[0], Am[Bm + 1] = Um - Dm[1], Am[Bm + 2] = xm - Dm[2], Am[Bm + dm.g] = 0, this.pool.markDirty(mm)
      }
      hide(mm) {
        this.pool.records[mm * dm.c + dm.g] = 1, this.pool.markDirty(mm)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class Dm {
      constructor(mm, Hm, Um) {
        this.api = mm, this.model = Hm, this.initialCapacity = Um, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(mm) {
        let Hm = this.kinds.get(mm);
        if (void 0 === Hm) {
          const Um = this.api.createInstancePool({
            ...this.model,
            item: mm
          }, this.initialCapacity);
          null === Um || void 0 === Um || Um.setOrigin(this.origin[0], this.origin[1], this.origin[2]), Hm = Um && new Am(Um, this.origin), this.kinds.set(mm, Hm)
        }
        return Hm
      }
      follow(mm) {
        const {
          origin: Hm
        } = this;
        if (Math.abs(mm[0] - Hm[0]) <= 512 && Math.abs(mm[1] - Hm[1]) <= 512 && Math.abs(mm[2] - Hm[2]) <= 512) return !1;
        Hm[0] = Math.floor(mm[0]), Hm[1] = Math.floor(mm[1]), Hm[2] = Math.floor(mm[2]);
        for (const Um of this.kinds.values()) null === Um || void 0 === Um || Um.pool.setOrigin(Hm[0], Hm[1], Hm[2]);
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
  66221: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      default: () => WI
    });
    var dm = Um(50);
    const xm = [{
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
      Am = 10;
    let Dm = !0;

    function Bm() {
      return Dm
    }

    function Pm(mm) {
      Dm = mm
    }
    const Lm = {
      11: "uraniumLine",
      12: "centrifuge",
      13: "reactorOnline",
      14: "cryoCoolant",
      15: "moreLasers"
    };

    function Fm() {
      return Dm ? xm.length : Am
    }

    function hm(mm) {
      var Hm, Um;
      return null !== (Hm = null === (Um = xm[mm - 1]) || void 0 === Um ? void 0 : Um.reactorTier) && void 0 !== Hm ? Hm : 0
    }

    function bm(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : hm(mm) > 0;
      return Um && !Dm ? "hidden" : mm <= Hm ? "open" : Um ? Hm < 5 ? "hidden" : Hm < Am ? "teaser" : "locked" : "locked"
    }

    function am(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        kind: dm,
        n: xm
      } = lm(mm);
      return {
        key: Hm[dm],
        params: {
          [dm]: Um ? String(xm) : xm
        }
      }
    }
    const km = {
      tier: "coreTierName",
      stage: "coreStageName",
      atomic: "coreAtomicName"
    };

    function Rm(mm, Hm) {
      return hm(mm) > 0 && Hm < Am
    }

    function lm(mm) {
      const Hm = hm(mm);
      if (Hm > 0) return {
        kind: "atomic",
        n: Hm,
        short: `A${Hm}`
      };
      const Um = function(mm) {
        return mm >= 6 && mm <= 10 ? mm - 6 + 1 : 0
      }(mm);
      return Um > 0 ? {
        kind: "stage",
        n: Um,
        short: `S${Um}`
      } : {
        kind: "tier",
        n: mm,
        short: String(mm)
      }
    }

    function Im(mm) {
      return xm[Math.max(1, Math.min(mm, xm.length)) - 1]
    }

    function Nm(mm, Hm) {
      return mm < Hm ? function(mm) {
        var Hm;
        return null !== (Hm = xm[mm]) && void 0 !== Hm ? Hm : null
      }(mm) : null
    }
    const sm = "baf2CoreRequest";

    function pm(mm) {
      var Hm;
      return null !== (Hm = mm.baf2CoreOpen) && void 0 !== Hm ? Hm : Am
    }
    const Mm = ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"];

    function Km(mm) {
      return Mm.includes(mm)
    }
    const Qm = (mm, Hm) => Hm.map((Hm => [Hm, [mm]])),
      qm = Object.fromEntries([...Qm("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...Qm("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...Qm("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator", "Wire Mill", "Press", "Splitter", "Alloy Kiln", "Electric Drill", "Assembler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Charge Vault", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Crystal Vat", "Forge Hopper", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Belt Tunnel"]), ...Qm("Parts Bench", ["Motor", "Logic Board", "Machine Hull", "Power Coupler", "Voltite Cell", "Star Alloy", "Starframe", "Comet Core"]), ...Qm("Tool Bench", ["Recall Beacon", "Wrench", "Iron Hammer", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Sky Pack", "Starbore Drill", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"]), ...Qm("Machine Bench", ["Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Synthesizer", "Coolant Mixer"]), ...Qm("Parts Bench", ["Heat Exchanger", "Containment Plate"]), ...Qm("Parts Bench", ["Focus Lens"]), ...Qm("Machine Bench", ["Laser", "Collider"]), ...Qm("Atomic Bench", ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Battery Cell", "Reactor Blueprint", "Atomic Bomb", "Nova Bomb"]), ...Qm("Tool Bench", ["Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool"]), ...Qm("Machine Bench", ["Express Belt", "Fast Loader", "Dense Silo", "Mob Farm", "Wireless Terminal", "Uranium Glass", "Glow Lamp"]), ...Qm("Parts Bench", ["Advanced Coupler", "Nova Coupler"]), ...Qm("Tool Bench", ["Mob Cage"]), ...Qm("Tool Bench", ["Pocket Terminal"]), ...Qm("Tool Bench", ["Comet Beacon"]), ...Qm("Tool Bench", ["Nova Wrench"])]);
    new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);

    function cm(mm) {
      var Hm;
      return null !== (Hm = qm[mm]) && void 0 !== Hm ? Hm : ["Workbench"]
    }

    function Xm(mm) {
      return cm(mm)[0]
    }
    xm.slice(1).map(((mm, Hm) => `Core Tier ${Hm+2}`));
    var tm = Um(10466);
    const jm = ["on", "hud", "off"];

    function Zm(mm) {
      return "on" === mm
    }
    const Cm = "baf2RxRequest";

    function nm(mm, Hm) {
      for (var Um = arguments.length, dm = new Array(Um > 2 ? Um - 2 : 0), xm = 2; xm < Um; xm++) dm[xm - 2] = arguments[xm];
      return {
        baf2RxAt: [mm[0], mm[1], mm[2]],
        baf2RxVerb: Hm,
        baf2RxArgs: dm
      }
    }
    const om = 2,
      zm = 4,
      Jm = 8,
      um = 16,
      Tm = 32,
      em = 64,
      Sm = 128,
      rm = 256,
      gm = 512;
    var ym = Um(151);
    const Em = "Mob Farm",
      Vm = {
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
      Wm = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
      Om = {
        1: 20,
        2: 60,
        3: 120
      },
      fm = "Caged ",
      Gm = " Spawner Block";

    function wm(mm) {
      return `lifeform:${(0,ym.fd)(mm)}`
    }

    function Ym(mm) {
      if (!mm) return null;
      if (mm.startsWith(fm)) {
        const Hm = mm.slice(6);
        return Wm.includes(Hm) ? Hm : null
      }
      if (mm.endsWith(Gm)) {
        const Hm = mm.slice(0, -14);
        return void 0 !== Vm[Hm] ? Hm : null
      }
      return null
    }

    function im(mm) {
      return !0 === mm.mobFarm
    }

    function mH(mm, Hm) {
      return Om[Vm[Hm]] * mm.opMs / 1e3
    }
    const HH = new Map;
    const UH = "baf2IslandsRequest",
      dH = "baf2CoopRequest";

    function xH(mm) {
      const Hm = xm.findIndex((Hm => Hm.unlocks.includes(mm)));
      return Hm < 0 ? 1 : Hm + 1
    }

    function AH(mm) {
      return Math.floor(mm).toLocaleString("en-US")
    }
    var DH = Um(66234);
    const BH = "baf2TerminalRequest";

    function PH(mm, Hm) {
      const Um = "number" === typeof mm ? mm : "one" === mm ? 1 : "stack" === mm ? 99 : Hm;
      return Math.min(Hm, Um)
    }
    const LH = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];

    function FH(mm) {
      return [0, 1, 2, 3].map((Hm => 0 !== (mm & 1 << Hm)))
    }

    function hH(mm) {
      const Hm = [];
      for (let Um = 8; Um + 2 < mm.length; Um += 3) Hm.push([mm[Um], mm[Um + 1], mm[Um + 2]]);
      return {
        focus: [mm[0], mm[1], mm[2]],
        lasers: FH(mm[3]),
        open: FH(mm[4]),
        live: FH(mm[5]),
        on: 1 === mm[6],
        state: LH[mm[7]],
        blockers: Hm
      }
    }
    const bH = "baf2ColRequest",
      aH = [{
        item: "Raw Voltite",
        chance: .55
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }],
      kH = [{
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
    const RH = "Biomass",
      lH = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", "Autumn Fern", "Dead Bush", "Cactus", "Red Mushroom", "Brown Mushroom", "Vines", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Palm Sapling", "Pear Sapling", "Cherry Sapling", "Spectral Sapling", "Mango Sapling"];

    function IH(mm) {
      return {
        input: RH,
        inputAmount: 1,
        output: mm,
        outputAmount: 1
      }
    }
    const NH = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthesizer", "Mob Farm", "Coolant Mixer"],
      sH = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
      pH = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
      MH = function(mm, Hm) {
        return {
          input: mm,
          inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          output: Hm,
          outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bonus: arguments.length > 4 ? arguments[4] : void 0
        }
      },
      KH = function(mm, Hm) {
        return {
          ...MH(mm, Hm, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
          nuclear: !0
        }
      },
      QH = sH.map((mm => KH(mm, "Biomass", 2))),
      qH = {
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
          recipes: [MH("Raw Iron", "Iron Grit", 2, 1, {
            item: "Gold Grit",
            chance: .05
          }), MH("Raw Copper", "Copper Grit", 2, 1, {
            item: "Iron Grit",
            chance: .1
          }), MH("Raw Gold", "Gold Grit", 2), MH("Messy Stone", "Sand"), MH("Gravel", "Sand"), MH("Raw Voltite", "Voltite Dust", 2), MH("Moonstone", "Moonstone Dust", 4), MH("Wheat Seeds", "Fertiliser"), MH("Raw Uranium", "Uranium Grit", 2), KH("Mossy Messy Stone", "Sand"), ...QH],
          couplable: !0
        },
        Smelter: {
          kind: "Smelter",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [MH("Iron Grit", "Iron Bar"), MH("Copper Grit", "Copper Bar"), MH("Gold Grit", "Gold Bar"), MH("Raw Iron", "Iron Bar"), MH("Raw Copper", "Copper Bar"), MH("Raw Gold", "Gold Bar"), MH("Sand", "Glass"), MH("Messy Stone", "Stone"), ...ym.Ac.map((mm => MH(mm, "Charcoal", 1, 4))), MH("Wheat", "Bread", 1, 2), ...sH.map(((mm, Hm) => KH(mm, pH[Hm])))],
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
          recipes: [MH("Iron Bar", "Iron Plate"), MH("Gold Bar", "Gold Plate")],
          powerPerOp: 24
        },
        "Wire Mill": {
          kind: "Wire Mill",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [MH("Copper Bar", "Copper Wire", 3)],
          powerPerOp: 24
        },
        "Alloy Kiln": {
          kind: "Alloy Kiln",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [MH("Iron Grit", "Steel Bar", 1, 2)],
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
          recipes: [MH("Raw Iron", "Iron Grit", 3, 1, {
            item: "Gold Grit",
            chance: .05
          }), MH("Raw Copper", "Copper Grit", 3, 1, {
            item: "Iron Grit",
            chance: .1
          }), MH("Raw Gold", "Gold Grit", 3), MH("Raw Voltite", "Voltite Dust", 3), MH("Messy Stone", "Sand", 2), MH("Gravel", "Sand", 2), MH("Moonstone", "Moonstone Dust", 6), MH("Raw Uranium", "Uranium Grit", 3), KH("Mossy Messy Stone", "Sand", 2), ...QH],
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
          table: aH
        },
        "Crystal Vat": {
          kind: "Crystal Vat",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [MH("Coal", "Diamond", 1, 24), MH("Voltite Dust", "Moonstone", 1, 12)],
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
        ...DH.l
      },
      cH = {
        Crusher: [MH("Spent Pellet", "Glow Dust"), MH("Wheat Seeds", "Biomass"), MH("Wheat", "Biomass"), MH("Dead Bush", "Biomass"), MH("Dusk Moss", "Biomass"), MH("Rotten Flesh", "Biomass"), MH("Bone", "Biomass", 2)],
        "Shatter Mill": [MH("Spent Pellet", "Glow Dust"), MH("Wheat Seeds", "Biomass"), MH("Wheat", "Biomass"), MH("Dead Bush", "Biomass"), MH("Dusk Moss", "Biomass"), MH("Rotten Flesh", "Biomass"), MH("Bone", "Biomass", 2), ...ym.Ac.map((mm => MH(mm, "Biomass")))],
        Smelter: [MH("Biomass", "Fertiliser", 2)],
        Press: [MH("Coal", "Graphite", 1, 4)]
      },
      vH = "Power Coupler",
      XH = "Advanced Coupler",
      tH = "Nova Coupler",
      jH = [{
        item: vH,
        level: 1,
        divisor: 2,
        powerPerS: 8
      }, {
        item: XH,
        level: 2,
        divisor: 4,
        powerPerS: 32
      }, {
        item: tH,
        level: 3,
        divisor: 8,
        powerPerS: 128
      }];
    const ZH = new Map;

    function CH(mm) {
      var Hm, Um;
      return null !== (Hm = null !== (Um = mm.fuelSlot) && void 0 !== Um ? Um : mm.couplerSlot) && void 0 !== Hm ? Hm : null
    }

    function nH(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!mm.couplable) throw new Error(`${mm.kind} takes no Power Coupler`);
      let Um = ZH.get(mm);
      Um || (Um = [], ZH.set(mm, Um));
      let dm = Um[Hm];
      if (!dm) {
        var xm;
        const {
          divisor: Am,
          powerPerS: Dm
        } = jH[Hm - 1], Bm = mm.opMs / Am, Pm = void 0 !== mm.fluidMade || void 0 !== mm.cryoMade ? mm.powerPerOp : Dm * Bm / 1e3;
        dm = {
          ...mm,
          fuelSlot: null,
          couplerSlot: null !== (xm = CH(mm)) && void 0 !== xm ? xm : void 0,
          opMs: Bm,
          powerPerOp: Pm,
          coupled: !0
        }, Hm > 1 && (dm = {
          ...dm,
          couplerLevel: Hm
        }), Um[Hm] = dm
      }
      return dm
    }
    const oH = new Map;
    const zH = new Map;

    function JH(mm, Hm) {
      if (null === Hm || (Um = Hm, !lH.includes(Um))) return mm;
      var Um;
      let dm = zH.get(Hm);
      return dm || (dm = {
        ...mm,
        recipes: [IH(Hm)]
      }, zH.set(Hm, dm)), dm
    }

    function uH(mm) {
      return !0 === mm.synth
    }
    const TH = (mm, Hm, Um, dm) => ({
        output: mm,
        outputAmount: Hm,
        tier: Um,
        inputs: dm.map((mm => {
          let [Hm, Um] = mm;
          return {
            item: Hm,
            amount: Um
          }
        }))
      }),
      eH = Object.fromEntries([TH("Conveyor Belt", 4, 1, [
        ["Iron Bar", 2]
      ]), TH("Motor", 1, 2, [
        ["Iron Plate", 2],
        ["Copper Wire", 6],
        ["Iron Bar", 1]
      ]), TH("Splitter", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), TH("Logic Board", 1, 3, [
        ["Gold Plate", 1],
        ["Copper Wire", 6],
        ["Glass", 1]
      ]), TH("Machine Hull", 1, 3, [
        ["Steel Bar", 4],
        ["Iron Plate", 2]
      ]), TH("Power Coupler", 1, 3, [
        ["Logic Board", 1],
        ["Copper Wire", 4],
        ["Iron Plate", 2]
      ]), TH("Sorting Gate", 2, 3, [
        ["Iron Plate", 2],
        ["Copper Wire", 4]
      ]), TH("Belt Loader", 1, 3, [
        ["Iron Plate", 2],
        ["Motor", 1]
      ]), TH("Voltite Cell", 1, 4, [
        ["Voltite Dust", 2],
        ["Steel Bar", 1],
        ["Copper Wire", 4]
      ]), TH("Fast Belt", 4, 4, [
        ["Conveyor Belt", 4],
        ["Motor", 1],
        ["Steel Bar", 1]
      ]), TH("Star Alloy", 1, 5, [
        ["Moonstone Dust", 1],
        ["Steel Bar", 2],
        ["Voltite Cell", 1]
      ]), TH("Starframe", 1, 10, [
        ["Star Alloy", 4],
        ["Machine Hull", 2]
      ]), TH("Comet Core", 1, 5, [
        ["Comet Shard", 8]
      ]), TH("Belt Lift", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 2]
      ]), TH("Belt Drop", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), TH("Belt Tunnel", 2, 6, [
        ["Conveyor Belt", 2],
        ["Steel Bar", 4],
        ["Machine Hull", 1]
      ]), TH("Fluid Pipe", 8, 11, [
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), TH("Fluid Tank", 1, 11, [
        ["Glass", 4],
        ["Iron Plate", 2],
        ["Steel Bar", 1]
      ]), TH("Heat Exchanger", 1, 11, [
        ["Copper Wire", 4],
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), TH("Containment Plate", 2, 11, [
        ["Steel Bar", 2],
        ["Star Alloy", 1]
      ]), TH("Focus Lens", 1, 14, [
        ["Diamond", 3],
        ["Moonstone", 2],
        ["Glass", 2],
        ["Glow Dust", 1]
      ]), TH("Graphite Block", 1, 12, [
        ["Graphite", 4]
      ]), TH("Fuel Rod", 1, 12, [
        ["Uranium Pellet", 1],
        ["Graphite", 1],
        ["Steel Bar", 2]
      ]), TH("Coolant Channel", 1, 12, [
        ["Heat Exchanger", 1],
        ["Steel Bar", 1]
      ]), TH("Reactor Frame", 4, 12, [
        ["Containment Plate", 1],
        ["Steel Bar", 1]
      ]), TH("Reactor Glass", 4, 12, [
        ["Glass", 2],
        ["Steel Bar", 1]
      ]), TH("Reactor Port", 1, 12, [
        ["Containment Plate", 2],
        ["Motor", 1],
        ["Logic Board", 1]
      ]), TH("Battery Cell", 1, 11, [
        ["Voltite Cell", 1],
        ["Containment Plate", 1],
        ["Logic Board", 1]
      ]), TH("Advanced Coupler", 1, 13, [
        ["Power Coupler", 1],
        ["Star Alloy", 1],
        ["Logic Board", 2]
      ]), TH("Nova Coupler", 1, 15, [
        ["Nova Matter", 1],
        ["Star Alloy", 2],
        ["Logic Board", 1]
      ])].map((mm => [mm.output, mm]))),
      SH = new Map;

    function rH(mm, Hm) {
      let Um = qH[mm];
      if (Hm.atomic && (Um = function(mm) {
          const Hm = cH[mm.kind];
          if (!Hm) return mm;
          let Um = oH.get(mm.kind);
          if (!Um) {
            const dm = new Set(Hm.map((mm => mm.input))),
              xm = mm.recipes.filter((mm => !dm.has(mm.input)));
            Um = {
              ...mm,
              recipes: [...xm, ...Hm]
            }, oH.set(mm.kind, Um)
          }
          return Um
        }(Um)), Um.synth) return JH(Um, Hm.taught);
      if (Hm.coupled && Um.couplable) return nH(Um, Hm.level);
      const dm = Um.inputSlots && null !== Hm.taught ? eH[Hm.taught] : void 0;
      if (!dm) return Um;
      const xm = `${mm}|${dm.output}`;
      let Am = SH.get(xm);
      return Am || (Am = {
        ...Um,
        bench: dm
      }, SH.set(xm, Am)), Am
    }
    const gH = ["Diamond", "Moonstone"];

    function yH(mm) {
      return new Set(mm.flatMap((mm => mm.bonus ? [mm.output, mm.bonus.item] : [mm.output])).filter((mm => !gH.includes(mm))))
    }
    const EH = Object.values(qH).flatMap((mm => mm.recipes));
    yH(EH.filter((mm => !0 !== mm.nuclear))), yH([...EH.filter((mm => !0 === mm.nuclear)), ...Object.values(cH).flat()]);

    function VH(mm) {
      return null === mm.inputSlot && void 0 === mm.inputSlots && void 0 === mm.powerMade && void 0 === mm.fluidMade && !mm.treeCutter && void 0 === mm.table
    }

    function WH(mm) {
      return !0 === mm.treeCutter
    }
    const OH = ["Voltite Cell"];

    function fH(mm) {
      var Hm, Um;
      return null !== (Hm = null === (Um = mm.fuels) || void 0 === Um ? void 0 : Um.some((mm => OH.includes(mm)))) && void 0 !== Hm && Hm
    }
    const GH = {
        Coal: 32e3,
        Charcoal: 32e3,
        ...Object.fromEntries(ym.Ac.map((mm => [mm, 8e3]))),
        ...Object.fromEntries(ym.Mc.map((mm => [mm, 2e3]))),
        "Voltite Cell": 12e4
      },
      wH = {
        "Coal Deposit": "Coal",
        "Iron Deposit": "Raw Iron",
        "Stone Deposit": "Messy Stone",
        "Copper Deposit": "Raw Copper",
        "Gold Deposit": "Raw Gold",
        "Voltite Deposit": "Raw Voltite",
        "Uranium Deposit": "Raw Uranium"
      },
      YH = {
        "Uranium Deposit": 4e3
      };

    function iH(mm) {
      var Hm;
      return null !== (Hm = Object.keys(wH).find((Hm => wH[Hm] === mm))) && void 0 !== Hm ? Hm : null
    }

    function mU(mm) {
      return NH.includes(mm)
    }

    function HU(mm) {
      return !0 !== mm.nuclear || Bm()
    }
    var UU = Um(483);
    var dU = Um(10545),
      xU = Um(10474),
      AU = Um(10557),
      DU = Um(10537);
    const BU = "Reactor Controller",
      PU = "Reactor Port",
      LU = "Battery Cell",
      FU = ["fuel", "water", "waste"],
      hU = {
        fuel: PU,
        water: "Reactor Port|meta|rot1|Water",
        waste: "Reactor Port|meta|rot1|Waste"
      },
      bU = {
        1: [0, 0, 1],
        2: [1, 0, 0],
        3: [0, 0, -1],
        4: [-1, 0, 0]
      },
      aU = {
        reactor: {
          min: 4,
          max: 12
        },
        battery: {
          min: 2,
          max: 12
        }
      },
      kU = "Reactor Frame",
      RU = "Reactor Glass",
      lU = {
        edge: [kU],
        cap: [RU, PU],
        wall: [RU, PU],
        inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
        ctrl: [BU]
      },
      IU = {
        edge: [LU],
        cap: [LU],
        wall: [LU],
        inside: [LU],
        ctrl: [LU]
      },
      NU = ["edge", "cap", "wall", "inside"],
      sU = ["Reactor Slag"];

    function pU(mm) {
      return sU.includes(MU(mm))
    }

    function MU(mm) {
      const Hm = mm.indexOf("|");
      return Hm < 0 ? mm : mm.slice(0, Hm)
    }

    function KU(mm) {
      return MU(mm) === BU ? "reactor" : null
    }

    function QU(mm) {
      return MU(mm) !== PU ? null : mm.endsWith("|Water") ? "water" : mm.endsWith("|Waste") ? "waste" : "fuel"
    }

    function qU(mm) {
      const Hm = QU(mm);
      return null === Hm ? null : XU(hU[FU[(FU.indexOf(Hm) + 1) % FU.length]], function(mm) {
        return mm.includes(cU)
      }(mm))
    }
    const cU = "|meta|rot1|Formed",
      vU = new Set([kU, RU, PU]);

    function XU(mm, Hm) {
      var Um;
      const dm = MU(mm);
      if (!vU.has(dm)) return mm;
      if (dm !== PU) return Hm ? dm + cU : dm;
      const xm = null !== (Um = QU(mm)) && void 0 !== Um ? Um : "fuel";
      return Hm ? "fuel" === xm ? dm + cU : `${dm}${cU}|${"water"===xm?"Water":"Waste"}` : hU[xm]
    }

    function tU(mm, Hm) {
      const Um = OU(mm, Hm);
      if ("Air" === Um) return !1;
      const dm = "reactor" === mm ? lU : IU;
      return NU.some((mm => dm[mm].includes(Um))) || "reactor" === mm && sU.includes(Um)
    }

    function jU(mm) {
      return aU[mm]
    }

    function ZU(mm) {
      var Hm;
      return null !== (Hm = bU[mm]) && void 0 !== Hm ? Hm : bU[1]
    }

    function CU(mm) {
      const [Hm, , Um] = ZU(mm);
      return [Um, 0, -Hm]
    }

    function nU(mm, Hm, Um, dm, xm, Am) {
      return {
        ctrl: [mm[0], mm[1], mm[2]],
        rot: bU[Hm] ? Hm : 1,
        w: Um,
        h: dm,
        d: xm,
        cu: Am[0],
        cv: Am[1]
      }
    }

    function oU(mm, Hm) {
      return "reactor" === mm ? [Math.floor((Hm - 1) / 2), 0] : [0, 0]
    }

    function zU(mm, Hm, Um, dm, xm) {
      let Am = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : mm.rot;
      if (Um === mm.w && dm === mm.h && xm === mm.d && Am === mm.rot) return mm;
      const [Dm] = oU(Hm, mm.w);
      if (mm.cu === Dm && mm.cv <= 1) return nU(mm.ctrl, Am, Um, dm, xm, oU(Hm, Um));
      const Bm = (mm, Hm) => Math.max(1, Math.min(Hm, mm));
      return nU(mm.ctrl, Am, Um, dm, xm, [Bm(mm.cu, Um - 2), 0 === mm.cv ? 0 : Bm(mm.cv, dm - 2)])
    }
    const JU = 11,
      uU = 2 * JU + 1;
    new Uint8Array(uU * uU * uU);

    function TU(mm) {
      return mm.w * mm.h * mm.d
    }

    function eU(mm) {
      const Hm = CU(mm.rot);
      return [mm.ctrl[0] - Hm[0] * mm.cu, mm.ctrl[1] - mm.cv, mm.ctrl[2] - Hm[2] * mm.cu]
    }

    function SU(mm) {
      return mm.cv * mm.d * mm.w + mm.cu
    }

    function rU(mm, Hm) {
      const Um = Hm % mm.w,
        dm = Math.floor(Hm / mm.w) % mm.d;
      return [Um, Math.floor(Hm / (mm.w * mm.d)), dm]
    }

    function gU(mm, Hm) {
      const [Um, dm, xm] = rU(mm, Hm), Am = eU(mm), Dm = ZU(mm.rot), Bm = CU(mm.rot);
      return [Am[0] + Bm[0] * Um - Dm[0] * xm, Am[1] + dm, Am[2] + Bm[2] * Um - Dm[2] * xm]
    }

    function yU(mm, Hm) {
      const Um = eU(mm),
        dm = ZU(mm.rot),
        xm = CU(mm.rot),
        Am = Hm[0] - Um[0],
        Dm = Hm[2] - Um[2],
        Bm = Am * xm[0] + Dm * xm[2],
        Pm = -(Am * dm[0] + Dm * dm[2]),
        Lm = Hm[1] - Um[1];
      return Bm < 0 || Bm >= mm.w || Lm < 0 || Lm >= mm.h || Pm < 0 || Pm >= mm.d ? -1 : (Lm * mm.d + Pm) * mm.w + Bm
    }

    function EU(mm, Hm) {
      if (Hm === SU(mm)) return "ctrl";
      const [Um, dm, xm] = rU(mm, Hm), Am = 0 === dm || dm === mm.h - 1, Dm = Number(0 === Um || Um === mm.w - 1) + Number(Am) + Number(0 === xm || xm === mm.d - 1);
      return Dm >= 2 ? "edge" : 1 === Dm ? Am ? "cap" : "wall" : "inside"
    }

    function VU(mm, Hm) {
      const [Um, dm, xm] = rU(mm, Hm);
      return 0 === Um || Um === mm.w - 1 || 0 === dm || dm === mm.h - 1 || 0 === xm || xm === mm.d - 1 ? -1 : ((dm - 1) * (mm.d - 2) + (xm - 1)) * (mm.w - 2) + (Um - 1)
    }

    function WU(mm, Hm) {
      const Um = mm.w - 2,
        dm = mm.d - 2,
        xm = Hm % Um + 1,
        Am = Math.floor(Hm / Um) % dm + 1;
      return ((Math.floor(Hm / (Um * dm)) + 1) * mm.d + Am) * mm.w + xm
    }

    function OU(mm, Hm) {
      const Um = MU(Hm);
      return "reactor" === mm && Um === BU ? kU : Um
    }

    function fU(mm, Hm, Um) {
      const dm = "ctrl" === Hm ? MU(Um) : OU(mm, Um);
      return ("reactor" === mm ? lU : IU)[Hm].includes(dm) ? "ok" : "Air" === dm ? "missing" : tU(mm, Um) ? "wrong" : "blocked"
    }

    function GU(mm, Hm) {
      return "battery" === mm ? LU : "inside" === Hm ? null : function(mm, Hm) {
        if ("inside" === Hm || "ctrl" === Hm || "battery" === mm) return null;
        return "edge" === Hm ? kU : RU
      }(mm, Hm)
    }
    const wU = {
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
      YU = "Collider",
      iU = "Laser",
      md = "Star Alloy",
      Hd = "Glow Dust",
      Ud = [YU, "_Collider Focus"];

    function dd(mm) {
      return Ud.indexOf(MU(mm))
    }

    function xd(mm) {
      return MU(mm) === iU
    }

    function Ad(mm) {
      return [
        [mm[0], mm[1], mm[2]],
        [mm[0], mm[1] + 1, mm[2]]
      ]
    }
    const Dd = [
      [0, 0, -1],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0]
    ];

    function Bd(mm, Hm, Um) {
      const dm = Dd[Hm];
      return [mm[0] + dm[0] * Um, mm[1], mm[2] + dm[2] * Um]
    }

    function Pd(mm, Hm) {
      if (Hm[1] !== mm[1]) return null;
      const Um = Hm[0] - mm[0],
        dm = Hm[2] - mm[2];
      if (0 !== Um === (0 !== dm)) return null;
      const xm = Math.abs(Um + dm);
      if (xm > wU.LASER_D) return null;
      return {
        dir: dm < 0 ? 0 : Um > 0 ? 1 : dm > 0 ? 2 : 3,
        EB: xm
      }
    }

    function Ld(mm, Hm, Um) {
      const dm = Hm => Math.abs(mm[0] - Hm[0]) <= 1 && Math.abs(mm[1] - Hm[1]) <= 1;
      return dm(Hm) || dm(Um)
    }

    function Fd(mm, Hm) {
      return function(mm, Hm, Um, dm) {
        return [0, 1, 2, 3].map((xm => {
          for (let Am = 1; Am <= wU.LASER_D; Am++) {
            const Dm = Bd(mm, xm, Am);
            if (Ld([Dm[0], Dm[2]], Hm, Um) || !dm(Dm)) return !1
          }
          return !0
        }))
      }(Ad(mm)[1], Hm.spawnXZ, Hm.coreXZ, (mm => mm[1] >= dU.m && mm[1] < dU.m + dU.q && mm[0] >= Hm.minXZ[0] && mm[0] <= Hm.maxXZ[0] && mm[2] >= Hm.minXZ[1] && mm[2] <= Hm.maxXZ[1]))
    }
    const hd = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];

    function bd(mm) {
      return Math.max(48 + 16 * mm, Im(mm).machineAllowance)
    }
    const kd = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];

    function Rd(mm) {
      const Hm = mm.split("|")[0];
      return kd.includes(Hm) ? "Solar Panel" : Hm === AU.b ? "Fluid Pipe" : dd(Hm) >= 0 ? "Collider" : (Um = Hm, hd.includes(Um) ? Hm : null);
      var Um
    }
    const ld = "buildAFactory2Game:solarPanelDescription";
    const Id = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];

    function Nd(mm, Hm) {
      var Um;
      return null !== (Um = Id.find((Um => {
        var dm;
        return (null !== (dm = mm.level(Um)) && void 0 !== dm ? dm : 0) >= Hm
      }))) && void 0 !== Um ? Um : null
    }
    const sd = "buildAFactory2Game:";
    let pd = null;
    const Md = {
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
      Kd = {
        "Mob Farm": "lookFarmEmpty",
        "Dense Silo": "lookDenseSilo",
        "Glow Lamp": "lookGlowLamp"
      },
      Qd = {
        "Forge Hopper": "lookForgeHopperNuclear"
      },
      qd = {
        "Loot Chest": `${sd}lookRuinChestName`
      };

    function cd(mm, Hm) {
      var Um, dm, xm;
      let Am = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Hm;
      if ("Solar Panel" === Rd(Hm)) return {
        name: (0, ym.id)(mm.displayName("Solar Panel")),
        detail: ld,
        detailItem: null
      };
      const Dm = Hm.endsWith(" Ore"),
        Pm = (pd ??= new Set([...Object.keys((0, xU.g)()), ...Object.keys((0, AU.o)())].map((mm => mm.split("|")[0]))), pd).has(Hm),
        Lm = Dm || Pm ? null : function(mm) {
          var Hm;
          return mm.endsWith(" Log") && !mm.startsWith("Barkless ") ? "lookLog" : mm.endsWith(" Sapling") ? "lookSapling" : mm.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (Hm = Md[mm]) && void 0 !== Hm ? Hm : null
        }(Hm);
      if (!mm.isBlock(Hm) || !Dm && !Pm && null === Lm) return null;
      const Fm = null !== (Um = qd[Hm]) && void 0 !== Um ? Um : (0, ym.Gb)(Hm, null !== (dm = mm.displayName(Am)) && void 0 !== dm ? dm : mm.displayName(Hm));
      if (null !== Lm) return {
        name: Fm,
        detail: `${sd}${Lm}`,
        detailItem: null
      };
      const hm = null !== (xm = Kd[Hm]) && void 0 !== xm ? xm : Bm() ? Qd[Hm] : void 0;
      if (Pm && void 0 !== hm) return {
        name: Fm,
        detail: `${sd}${hm}`,
        detailItem: null
      };
      const bm = wH[Hm];
      if (void 0 !== bm) return {
        name: Fm,
        detail: `${sd}lookDeposit`,
        detailItem: (0, ym.Gb)(bm, mm.displayName(bm))
      };
      const am = mm.harvestLevel(Hm);
      if (Dm && "rock" === mm.harvestType(Hm) && 0 !== am) {
        const Hm = Nd(mm, null !== am && void 0 !== am ? am : 0);
        if (Hm === Id[0]) return {
          name: Fm,
          detail: `${sd}lookAnyPickaxe`,
          detailItem: null
        };
        if (null !== Hm) return {
          name: Fm,
          detail: `${sd}lookPickaxe`,
          detailItem: (0, ym.Gb)(Hm, mm.displayName(Hm))
        }
      }
      return {
        name: Fm,
        detail: (0, ym.id)(mm.description(Hm)),
        detailItem: null
      }
    }

    function vd(mm) {
      return mm < dU.m - 24
    }
    const Xd = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);
    const td = "Wrench",
      jd = "Nova Wrench";

    function Zd(mm) {
      return mm === td || mm === jd
    }
    const Cd = [...dU.G, "Belt Lift", "Belt Drop"];
    const nd = ["Belt Lift", "Belt Drop"],
      od = {
        leftRight: "leftFront",
        leftFront: "frontRight",
        frontRight: null
      };

    function zd(mm) {
      return mm.split("|")[0]
    }

    function Jd(mm) {
      const Hm = /\|rot(\d)/.exec(mm);
      return Hm ? Number(Hm[1]) : 1
    }

    function ud(mm) {
      return mm % 4 + 1
    }

    function Td(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      return 1 === Hm && "" === Um ? mm : `${mm}|meta|rot${Hm}${Um}`
    }

    function ed(mm) {
      return zd(mm) === dU.v ? (0, dU.O)(mm) ? "gateRight" : "gateLeft" : (0, dU.R)(mm)
    }

    function Sd(mm) {
      const Hm = zd(mm),
        Um = Jd(mm);
      if (dU.G.includes(Hm)) return (0, dU.K)(Hm, ud(Um), null);
      if (Hm === dU.g) return (0, dU.X)(ud(Um), (0, dU.Q)(mm));
      if (Hm === dU.y) {
        const dm = od[(0, dU.R)(mm)];
        return null === dm ? Td(Hm, ud(Um)) : Td(Hm, Um, dU.B[dm])
      }
      return Hm === dU.v ? (0, dU.O)(mm) ? Td(Hm, ud(Um)) : Td(Hm, Um, dU.l) : DU.e.includes(Hm) && !nd.includes(Hm) || mU(Hm) ? Td(Hm, ud(Um)) : null
    }

    function rd(mm) {
      return DU.e.includes(mm) || mU(mm) || null !== Rd(mm)
    }

    function gd(mm) {
      return "Solar Panel" === Rd(mm)
    }
    const yd = "buildAFactory2Game:",
      Ed = {
        leftFront: `${yd}lookSplitDetail_leftFront`,
        frontRight: `${yd}lookSplitDetail_frontRight`,
        gateRight: `${yd}lookGateDetail_gateRight`
      };

    function Vd(mm, Hm) {
      var Um;
      let dm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const xm = ed(mm),
        Am = null === xm ? null : `${yd}${xm.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${xm}`,
        Dm = null === xm ? null : null !== (Um = Ed[xm]) && void 0 !== Um ? Um : null;
      if (Zd(Hm) && dm) {
        const Um = zd(mm);
        return Hm === jd && Bm() && function(mm) {
          return Cd.includes(zd(mm))
        }(mm) ? {
          mode: Am,
          detail: Dm,
          next: `${yd}lookNovaWrenchRun`,
          nextState: null
        } : {
          mode: Am,
          detail: Dm,
          next: rd(Um) && !gd(Um) ? `${yd}lookWrenchPickUp` : null,
          nextState: null
        }
      }
      const Pm = Zd(Hm) ? Sd(mm) : null;
      if (null === Pm) return {
        mode: Am,
        detail: Dm,
        next: null,
        nextState: null
      };
      const Lm = ed(Pm);
      return null === Lm || Jd(Pm) !== Jd(mm) ? {
        mode: Am,
        detail: Dm,
        next: `${yd}lookWrenchTurn`,
        nextState: null
      } : {
        mode: Am,
        detail: Dm,
        next: `${yd}lookWrenchNext`,
        nextState: `${yd}lookWrenchState_${Lm}`
      }
    }
    const Wd = ["running", "noFuel", "noInput", "outputFull", "noDeposit", "badInput", "noPower", "powerFull", "notTaught", "noTree", "treeGrowing", "noSky", "noCrops", "cropsGrowing", "fluidFull", "noWater", "noSpring", "allVoided", "noOutlet"];
    const Od = "Arc Caster",
      fd = {
        Helmet: "Voltplate Helmet",
        Chestplate: "Voltplate Chestplate",
        Gauntlets: "Voltplate Gauntlets",
        Leggings: "Voltplate Leggings",
        Boots: "Voltplate Boots"
      },
      Gd = (Object.values(fd), "Jet Chestplate"),
      wd = "Nova Jet Chestplate",
      Yd = {
        Helmet: "Nova Helmet",
        Chestplate: "Nova Chestplate",
        Gauntlets: "Nova Gauntlets",
        Leggings: "Nova Leggings",
        Boots: "Nova Boots"
      },
      mx = Object.values(Yd);

    function Hx(mm, Hm, Um) {
      return Math.min(function(mm) {
        return Bm() && hm(mm) >= 5 ? 20 : 10
      }(Um), Math.floor(function(mm, Hm) {
        return Math.max(0, mm) + (Bm() ? Math.max(0, Hm) : 0)
      }(mm, Hm) / 5))
    }

    function Ux(mm, Hm, Um) {
      const dm = Hx(Hm, Um, mm),
        xm = hm(mm),
        Am = (xm >= 3 ? 55 : xm >= 1 ? 50 : mm >= 8 ? 45 : 30) + dm,
        Dm = Math.max(100 + dm, 2 * Am);
      return {
        arcDamage: Am,
        arcPierce: mm >= 7 ? 2 : 1,
        arcChain: mm >= 10,
        barrierMax: (xm >= 4 ? 100 : xm >= 2 ? 90 : mm >= 9 ? 80 : mm >= 6 ? 60 : 40) + 5 * dm,
        barrierRegenPerS: xm >= 5 ? 20 : mm >= 9 ? 16 : 8,
        novaShieldMax: 150 + 5 * dm,
        novaShieldRegenPerS: 32,
        bladeDamage: Dm,
        bladePunch: Math.round(.5 * Dm),
        forgeRank: dm
      }
    }
    const dx = {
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
    var xx = Um(40038),
      Ax = Um(5002),
      Dx = Um(5e3),
      Bx = Um(14),
      Px = Um(2179),
      Lx = Um(1321),
      Fx = Um(1336),
      hx = Um(1319),
      bx = Um.n(hx);

    function ax(mm) {
      return !0 === mm.field
    }
    const kx = new Set(["Iron Bar", "Copper Bar", "Gold Bar", "Steel Bar", "Iron Plate", "Motor", "Logic Board", "Relay Coil", "Machine Hull", "Voltite Cell", "Diamond", "Comet Core", "Fluid Tank", "Uranium Pellet", "Spent Pellet", "Plutonium Pellet", "Heat Exchanger", "Battery Cell", "Containment Plate", "Focus Lens", "Fuel Rod"]);

    function Rx(mm) {
      return kx.has(mm) ? `buildAFactory2Game:itemPlural_${(0,ym.fd)(mm)}` : null
    }
    var lx = Um(1471),
      Ix = Um(1844),
      Nx = Um(2888),
      sx = Um(2660),
      px = Um(1871),
      Mx = Um(43256),
      Kx = Um(17),
      Qx = Um(43254),
      qx = Um(46133);
    const cx = "baf2QuestView",
      vx = "baf2PlayerY",
      Xx = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
    class tx {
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
      set(mm, Hm) {
        var Um, dm, xm, Am, Dm, Bm, Pm, Lm;
        const Fm = JSON.stringify(mm.baf2QuestName) === JSON.stringify(this.view.name),
          hm = new Set(this.view.rows.filter((mm => mm.done)).map((mm => mm.id))),
          bm = new Set(this.view.rows.filter((mm => mm.justFinished)).map((mm => mm.id))),
          am = mm.baf2QuestSide,
          km = null !== am && !0 === mm.baf2QuestSideFocus;
        let Rm = !1,
          lm = 0;
        const Im = mm.baf2QuestSteps.map((mm => {
            const Hm = ux(mm, Xx.has(mm[0]) ? mm[0] : "" + lm++),
              Um = Fm && Hm.done && !hm.has(Hm.id);
            return Hm.justFinished = Um || Fm && Hm.done && bm.has(Hm.id), Rm ||= Um, Hm
          })),
          Nm = Jx(Im);
        Nm >= 0 && !km && (Im[Nm].current = !0);
        const sm = !Fm && null !== mm.baf2QuestName,
          pm = JSON.stringify(am && [am[0], am[1]]),
          Mm = pm === JSON.stringify(null !== (Um = null === (dm = this.view.side) || void 0 === dm ? void 0 : dm.name) && void 0 !== Um ? Um : null),
          Km = null !== am && !this.sidesSeen.has(pm);
        Km && this.sidesSeen.add(pm), this.serverTutorial = null !== (xm = mm.baf2QuestTutorial) && void 0 !== xm ? xm : "on", (null !== (Am = mm.baf2QuestTutorialSeq) && void 0 !== Am ? Am : 0) >= this.pickSeq && this.endPick();
        const Qm = !Fm || !Mm || mm.baf2QuestTier !== this.view.tier;
        this.view = {
          name: mm.baf2QuestName,
          rows: Im,
          reward: mm.baf2QuestReward,
          goal: mm.baf2QuestGoal,
          pulse: this.view.pulse + (Rm || sm ? 1 : 0),
          itemNames: Hm,
          side: am && {
            name: [am[0], am[1]],
            row: {
              ...ux(am[2], "side"),
              current: km
            },
            goal: null !== (Dm = am[3]) && void 0 !== Dm ? Dm : null
          },
          sideCameUpAt: Km ? Date.now() : this.view.sideCameUpAt,
          tier: mm.baf2QuestTier,
          core: mm.baf2QuestCore,
          chapters: this.view.chapters,
          also: null !== (Bm = mm.baf2QuestAlso) && void 0 !== Bm ? Bm : [],
          depth: null !== (Pm = mm.baf2QuestDepth) && void 0 !== Pm ? Pm : null,
          tutorial: null !== (Lm = this.pickedTutorial) && void 0 !== Lm ? Lm : this.serverTutorial,
          tutorialKnown: !0
        }, this.Oh(), Rm && this.scheduleClear(), Qm && this.requestBook()
      }
      setTutorial(mm) {
        return this.endPick(), this.pickedTutorial = mm, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
          this.pickTimer = null, this.pickedTutorial = null, this.view = {
            ...this.view,
            tutorial: this.serverTutorial
          }, this.Oh()
        }), qx.e), this.view = {
          ...this.view,
          tutorial: mm
        }, this.Oh(), this.pickSeq
      }
      onPlayerY(mm) {
        const Hm = Math.floor(mm);
        Hm !== this.playerY && (this.playerY = Hm, this.view.depth && Kx.l.Oh(vx, Hm))
      }
      lastPlayerY() {
        return this.playerY
      }
      setBook(mm) {
        this.view = {
          ...this.view,
          chapters: mm.baf2BookChapters
        }, this.Oh()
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
          }, this.Oh()
        }), 2400)
      }
      Oh() {
        Kx.l.Oh(cx, this.view, !0)
      }
    }

    function jx(mm, Hm) {
      return mm.sideCameUpAt > 0 && Hm - mm.sideCameUpAt < 2400
    }

    function Zx(mm) {
      return (null === mm.name || Cx(mm)) && null === mm.side && null !== mm.chapters
    }

    function Cx(mm) {
      var Hm;
      return "quest_forgeOngoing" === (null === (Hm = mm.name) || void 0 === Hm ? void 0 : Hm[0])
    }

    function nx(mm) {
      return mm.filter((mm => !Xx.has(mm.key)))
    }

    function ox(mm) {
      return mm.key.startsWith("stepCraft")
    }

    function zx(mm, Hm) {
      const Um = new Set,
        dm = mm.side ? [...mm.rows, mm.side.row] : mm.rows;
      for (const Am of dm)
        if (!Am.done) {
          !Am.item || Hm && !ox(Am) || Um.add(Am.item);
          for (const [mm, Hm, dm] of null !== (xm = Am.chips) && void 0 !== xm ? xm : []) {
            var xm;
            Hm < dm && Um.add(mm)
          }
        } return Um
    }

    function Jx(mm) {
      const Hm = mm.findIndex((mm => !mm.done && !mm.away));
      return Hm >= 0 ? Hm : mm.findIndex((mm => !mm.done))
    }

    function ux(mm, Hm) {
      let [Um, dm, xm, Am, Dm, Bm, Pm, Lm, Fm, hm] = mm;
      return {
        id: Hm,
        key: Um,
        params: dm,
        item: xm,
        amount: Am,
        total: Dm,
        done: Bm,
        chips: null !== Pm && void 0 !== Pm ? Pm : null,
        current: !1,
        away: !0 === Lm,
        madeFor: null !== Fm && void 0 !== Fm ? Fm : [],
        also: null !== hm && void 0 !== hm ? hm : [],
        justFinished: !1
      }
    }
    const Tx = "baf2QuestItems",
      ex = new Set;
    let Sx = new Set,
      rx = null;

    function gx(mm) {
      var Hm;
      const Um = Zm(mm.tutorial),
        dm = Um ? zx(mm, !0) : ex;
      "inventory" === (null === (Hm = Lx.d.topDialog()) || void 0 === Hm ? void 0 : Hm.menu) ? (rx = null, (0, Qx.x)(dm)) : rx = dm;
      const xm = Um ? zx(mm, !1) : ex;
      (0, Mx.d)(xm, Sx) || (Sx = xm, Kx.l.Oh(Tx, Sx))
    }

    function yx() {
      const mm = Kx.l.subscribe(cx, gx),
        Hm = Kx.l.subscribe("appManagerUpdated|menuStack", (mm => {
          "inventory" === (0, Fx.D)(mm) && (() => {
            if (rx) {
              const mm = rx;
              rx = null, (0, Qx.x)(mm)
            }
          })()
        }));
      return () => {
        Kx.l.unsubscribe(mm), Kx.l.unsubscribe(Hm)
      }
    }

    function Ex() {
      return (0, px.e)(Tx, (() => Sx))
    }
    var Vx = Um(66224);
    const Wx = [{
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

    function Ox(mm, Hm) {
      return [`Deposit Seed (${mm})`, {
        item: wH[`${mm} Deposit`],
        amount: Hm
      }]
    }
    const fx = Object.fromEntries([Ox("Coal", 8), Ox("Iron", 8), Ox("Copper", 8), Ox("Gold", 6), Ox("Voltite", 4), Ox("Uranium", 4)]),
      Gx = "Relay Coil",
      wx = new Map;

    function Yx(mm) {
      let Hm = wx.get(mm);
      if (!Hm) {
        const Um = Math.max(1, mm);
        Hm = Wx.filter((mm => {
          var Hm;
          return Um >= mm.fromTier && Um <= (null !== (Hm = mm.untilTier) && void 0 !== Hm ? Hm : 1 / 0)
        })).map((mm => mm.later && Um >= mm.later.tier ? {
          ...mm,
          weight: mm.later.weight
        } : mm)), wx.set(mm, Hm)
      }
      return Hm
    }

    function ix(mm) {
      return Yx(mm).some((mm => {
        let {
          item: Hm
        } = mm;
        return Hm === Gx
      }))
    }

    function mA(mm) {
      return mm.startsWith("Deposit Seed (")
    }

    function HA(mm, Hm) {
      const Um = Yx(mm);
      return Hm ? Um.filter((mm => Hm(mm.item))) : Um
    }

    function UA(mm) {
      return mm.reduce(((mm, Hm) => mm + Hm.weight), 0)
    }

    function dA(mm, Hm) {
      const Um = HA(mm, Hm),
        dm = UA(Um);
      return Um.map((mm => ({
        find: mm,
        chance: mm.weight / dm
      })))
    }
    const xA = 6e4,
      AA = new Intl.NumberFormat("en-US");

    function DA(mm, Hm) {
      const Um = mm >= 10 ? Math.round(mm) : Math.round(10 * mm) / 10;
      return 0 === Um ? "0" : `${Hm}${AA.format(Um)}`
    }

    function BA(mm) {
      return mm < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? AA.format(mm) : mm < 1e6 ? `${mm<1e5?Math.floor(mm/100)/10:Math.floor(mm/1e3)}k` : Math.floor(mm / 1e5) / 10 + "M"
    }

    function PA(mm) {
      return mm < 0 ? "\u2212" + -mm : String(mm)
    }

    function LA(mm, Hm) {
      const Um = Math.max(1, Math.round(Hm));
      if (Um < 60) return mm("buildAFactory2Game:durationSeconds", {
        seconds: String(Um)
      });
      const dm = Math.round(Um / 60);
      if (dm < 60) return mm("buildAFactory2Game:durationMinutes", {
        minutes: String(dm)
      });
      const xm = String(Math.floor(dm / 60));
      return dm % 60 === 0 ? mm("buildAFactory2Game:durationWholeHours", {
        hours: xm
      }) : mm("buildAFactory2Game:durationHours", {
        hours: xm,
        minutes: String(dm % 60)
      })
    }
    var FA = Um(66231),
      hA = Um(1361);

    function bA(mm, Hm) {
      return null !== mm && mm > Hm + 1
    }

    function aA(mm) {
      const Hm = 100 * mm;
      return String(Hm <= 0 || Hm >= 1 ? Math.round(Hm) : Math.max(.1, Math.round(10 * Hm) / 10))
    }

    function kA(mm) {
      let {
        item: Hm,
        amount: Um
      } = mm;
      return (0, hA.jsxs)("span", {
        className: "Baf2RecipeItem",
        children: [(0, hA.jsx)("span", {
          className: "Baf2RecipeIcon",
          children: (0, hA.jsx)(Nx.c, {
            itemName: Hm,
            amount: 0
          })
        }), Um > 1 && (0, hA.jsxs)("span", {
          className: "Baf2RecipeAmount",
          children: ["\xd7", Um]
        })]
      })
    }

    function RA(mm) {
      let {
        label: Hm,
        names: Um
      } = mm;
      const [xm, Am] = (0, dm.useState)(!1), Dm = Um.join(" / ");
      return (0, hA.jsxs)(hA.Fragment, {
        children: [(0, hA.jsx)("button", {
          type: "button",
          className: "Baf2RecipeMore",
          title: Dm,
          "aria-expanded": xm,
          onClick: () => {
            Am(!xm)
          },
          children: Hm
        }), xm && (0, hA.jsx)("span", {
          className: "Baf2RecipeAlts",
          children: Dm
        })]
      })
    }

    function lA(mm) {
      let {
        tier: Hm
      } = mm;
      const {
        t: Um
      } = (0, lx.I)(), {
        key: dm,
        params: xm
      } = am(Hm, {
        tier: "recipeLockedTier",
        stage: "recipeLockedStage",
        atomic: "recipeLockedAtomic"
      }), Am = Um(`buildAFactory2Game:${dm}`, xm);
      return (0, hA.jsxs)("span", {
        className: "Baf2TierTag Baf2RecipeLock",
        children: [(0, hA.jsx)(Ix.d, {
          name: "lock"
        }), Am]
      })
    }
    const IA = (0, dm.createContext)(null);

    function NA() {
      const {
        t: mm
      } = (0, lx.I)(), Hm = (0, dm.useContext)(IA);
      return (0, dm.useEffect)((() => null === Hm || void 0 === Hm ? void 0 : Hm()), [Hm]), (0, hA.jsx)("span", {
        className: "Baf2RecipeQuest",
        role: "img",
        title: mm("buildAFactory2Game:recipeForQuest"),
        "aria-label": mm("buildAFactory2Game:recipeForQuest"),
        children: "!"
      })
    }

    function sA(mm) {
      let {
        title: Hm,
        count: Um,
        children: xm,
        startOpen: Am = !0
      } = mm;
      const {
        t: Dm
      } = (0, lx.I)(), [Bm, Pm] = (0, dm.useState)((() => Am && !(0, FA.d)())), [Lm, Fm] = (0, dm.useState)(0), hm = (0, dm.useCallback)((() => (Fm((mm => mm + 1)), () => {
        Fm((mm => mm - 1))
      })), []);
      return (0, hA.jsxs)("div", {
        className: bx()("Baf2Recipes", {
          Open: Bm
        }),
        children: [(0, hA.jsxs)("button", {
          type: "button",
          className: "Baf2RecipesToggle SmallTextBold",
          onClick: () => {
            Pm(!Bm)
          },
          "aria-expanded": Bm,
          children: [Dm("buildAFactory2Game:recipesToggle", {
            title: Hm,
            count: String(Um)
          }), (0, hA.jsx)("span", {
            className: "Baf2RecipesChevron",
            children: Bm ? "\u25be" : "\u25b8"
          })]
        }), Bm && (0, hA.jsxs)(IA.Provider, {
          value: hm,
          children: [(0, hA.jsx)("ul", {
            className: "Baf2RecipeList",
            children: xm
          }), Lm > 0 && (0, hA.jsxs)("div", {
            className: "Baf2RecipeQuestNote",
            children: [(0, hA.jsx)("span", {
              className: "Baf2RecipeQuest",
              "aria-hidden": "true",
              children: "!"
            }), Dm("buildAFactory2Game:recipeForQuest")]
          })]
        })]
      })
    }
    const pA = "buildAFactory2Game:",
      MA = new Set(["Coal Deposit", "Iron Deposit", "Stone Deposit"]);
    const KA = {
        "Moonstone Dust": "Star Alloy",
        Fertiliser: "Crop Harvester"
      },
      QA = {
        "Uranium Grit": Am,
        "Raw Uranium": Am
      };

    function qA(mm) {
      var Hm;
      return null !== (Hm = QA[mm]) && void 0 !== Hm ? Hm : Math.max(xH(mm), KA[mm] ? xH(KA[mm]) : 1, function(mm) {
        const Hm = xm.findIndex((Hm => Hm.cost.some((Hm => Hm.item === mm))));
        return Hm > Am ? Hm : 1
      }(mm))
    }

    function cA(mm, Hm) {
      return vA(Hm) ? qA(Hm) : function(mm) {
        if (MA.has(mm)) return 1;
        const Hm = xm.findIndex((Hm => Hm.newDeposits.some((Hm => {
          let {
            block: Um
          } = Hm;
          return Um === mm
        }))));
        return Hm < 0 ? 1 : Hm + 1
      }(mm)
    }

    function vA(mm) {
      return mm in QA || hm(qA(mm)) > 0
    }

    function XA(mm, Hm) {
      return rH(mm, {
        coupled: !1,
        taught: null,
        atomic: Bm() && Hm >= 11
      }).recipes
    }

    function tA(mm, Hm) {
      const Um = bm(mm, Hm, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : hm(mm) > 0);
      return "open" === Um || "locked" === Um
    }

    function jA(mm, Hm) {
      return mm.map(((mm, Um) => ({
        value: mm,
        idx: Um,
        tier: Hm(mm)
      }))).sort(((mm, Hm) => mm.tier - Hm.tier || mm.idx - Hm.idx)).map((mm => {
        let {
          value: Hm
        } = mm;
        return Hm
      }))
    }

    function ZA(mm, Hm, Um) {
      const dm = bm(mm, Hm);
      if ("hidden" === dm || "open" === dm) return null;
      if ("teaser" === dm) return {
        tag: {
          translationKey: `${pA}${Um?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
        },
        reason: {
          translationKey: `${pA}recipeLockedAtomicTeaser`
        },
        hideIngredients: !0
      };
      const xm = am(mm, {
          tier: Um ? "craftLockTierShort" : "craftLockTier",
          stage: "craftLockStage",
          atomic: "craftLockAtomic"
        }),
        Am = am(mm, {
          tier: "recipeLockedTier",
          stage: "recipeLockedStage",
          atomic: "recipeLockedAtomic"
        });
      return {
        tag: {
          translationKey: `${pA}${xm.key}`,
          params: xm.params
        },
        reason: {
          translationKey: `${pA}${Am.key}`,
          params: Am.params
        }
      }
    }

    function CA(mm) {
      return !mA(mm)
    }

    function nA(mm) {
      let {
        seconds: Hm
      } = mm;
      const {
        t: Um
      } = (0, lx.I)();
      return (0, hA.jsx)(sA, {
        title: Um("buildAFactory2Game:recipesCuts", {
          seconds: Hm
        }),
        count: 1,
        children: (0, hA.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, hA.jsx)(kA, {
            item: "Maple Sapling",
            amount: 1
          }), (0, hA.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, hA.jsx)(kA, {
            item: "Maple Log",
            amount: 1
          }), (0, hA.jsx)("span", {
            className: "Baf2RecipeName",
            children: Um("buildAFactory2Game:recipeAnyTree")
          })]
        })
      })
    }

    function oA(mm) {
      let {
        fertilised: Hm
      } = mm;
      const {
        t: Um
      } = (0, lx.I)();
      return (0, hA.jsxs)(sA, {
        title: Um("buildAFactory2Game:recipesHarvests"),
        count: 2,
        children: [(0, hA.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, hA.jsx)(kA, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, hA.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, hA.jsx)(kA, {
            item: "Wheat",
            amount: 1
          }), (0, hA.jsx)(kA, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, hA.jsx)("span", {
            className: "Baf2RecipeName",
            children: Um("buildAFactory2Game:recipeField")
          })]
        }), (0, hA.jsxs)("li", {
          className: bx()("Baf2Recipe", {
            InUse: Hm
          }),
          children: [(0, hA.jsx)(kA, {
            item: "Fertiliser",
            amount: 1
          }), (0, hA.jsx)("span", {
            className: "Baf2RecipeName",
            children: Um("buildAFactory2Game:recipeFieldFertiliser")
          })]
        })]
      })
    }

    function zA(mm) {
      let {
        tier: Hm,
        seconds: Um
      } = mm;
      const {
        t: dm
      } = (0, lx.I)(), xm = function(mm) {
        return mm >= 5 ? kH : aH
      }(Hm);
      return (0, hA.jsx)(sA, {
        title: dm("buildAFactory2Game:recipesBringsUp", {
          seconds: Um
        }),
        count: xm.length,
        children: xm.map((mm => {
          let {
            item: Hm,
            chance: Um
          } = mm;
          return (0, hA.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, hA.jsx)(kA, {
              item: Hm,
              amount: 1
            }), (0, hA.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Vx.c)(dm, Hm)
            }), (0, hA.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: dm("buildAFactory2Game:recipeChance", {
                percent: aA(Um)
              })
            })]
          }, Hm)
        }))
      })
    }

    function JA(mm) {
      let {
        tier: Hm,
        seconds: Um,
        noSeeds: dm
      } = mm;
      const {
        t: xm
      } = (0, lx.I)(), Am = Ex(), Dm = dA(Hm, dm ? CA : void 0), Bm = dm && dA(Hm).length > Dm.length, Pm = ix(Hm);
      return (0, hA.jsxs)(sA, {
        title: xm("buildAFactory2Game:recipesRecycles", {
          seconds: Um
        }),
        count: Dm.length,
        children: [Dm.map((mm => {
          let {
            find: Hm,
            chance: Um
          } = mm;
          return (0, hA.jsxs)("li", {
            className: "Baf2Recipe",
            children: [Am.has(Hm.item) && (0, hA.jsx)(NA, {}), (0, hA.jsx)(kA, {
              item: Hm.item,
              amount: Hm.amount
            }), (0, hA.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Vx.c)(xm, Hm.item)
            }), (0, hA.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: xm("buildAFactory2Game:recipeChance", {
                percent: aA(Um)
              })
            })]
          }, Hm.item)
        })), Bm && (0, hA.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, hA.jsx)("span", {
            className: "Baf2RecipeName",
            children: xm("buildAFactory2Game:recipesRecyclerNoSeeds")
          })
        }), Pm && (0, hA.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, hA.jsx)("span", {
            className: "Baf2RecipeName",
            children: xm("buildAFactory2Game:recipesRecyclerPity", {
              amount: String(2)
            })
          })
        })]
      })
    }

    function uA(mm) {
      let {
        tier: Hm,
        seconds: Um
      } = mm;
      const {
        t: dm
      } = (0, lx.I)(), xm = Object.entries(fx).filter((mm => {
        let [, {
          item: Um
        }] = mm;
        return tA(qA(Um), Hm, vA(Um))
      }));
      return (0, hA.jsx)(sA, {
        title: dm("buildAFactory2Game:recipesRecyclesSeeds", {
          seconds: Um
        }),
        count: xm.length,
        children: xm.map((mm => {
          let [Hm, {
            item: Um,
            amount: xm
          }] = mm;
          return (0, hA.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, hA.jsx)(kA, {
              item: Hm,
              amount: 1
            }), (0, hA.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, hA.jsx)(kA, {
              item: Um,
              amount: xm
            }), (0, hA.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Vx.c)(dm, Um)
            })]
          }, Hm)
        }))
      })
    }

    function TA(mm) {
      let {
        tier: Hm,
        seconds: Um
      } = mm;
      const {
        t: dm
      } = (0, lx.I)(), xm = Ex(), Am = jA(Object.entries(wH).filter((mm => {
        let [Um, dm] = mm;
        return tA(cA(Um, dm), Hm, vA(dm))
      })), (mm => {
        let [Hm, Um] = mm;
        return cA(Hm, Um)
      }));
      return (0, hA.jsx)(sA, {
        title: dm("buildAFactory2Game:recipesDigs", {
          seconds: Um
        }),
        count: Am.length,
        children: Am.map((mm => {
          let [Um, Am] = mm;
          const Dm = cA(Um, Am),
            Bm = Dm > Hm ? Dm : null,
            Pm = YH[Um],
            Lm = null === Bm && xm.has(Am);
          return (0, hA.jsxs)("li", {
            className: bx()("Baf2Recipe", {
              Locked: null !== Bm,
              Far: bA(Bm, Hm)
            }),
            children: [Lm && (0, hA.jsx)(NA, {}), (0, hA.jsx)(kA, {
              item: Um,
              amount: 1
            }), (0, hA.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, hA.jsx)(kA, {
              item: Am,
              amount: 1
            }), (0, hA.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Vx.c)(dm, Am)
            }), void 0 !== Pm && (0, hA.jsx)("span", {
              className: "Baf2RecipeMore",
              children: dm("buildAFactory2Game:recipesDigsFixed", {
                perMin: String(6e4 / Pm)
              })
            }), null !== Bm && (0, hA.jsx)(lA, {
              tier: Bm
            })]
          }, Um)
        }))
      })
    }

    function eA(mm) {
      var Hm;
      let {
        def: Um,
        seconds: dm
      } = mm;
      const {
        t: xm
      } = (0, lx.I)();
      return (0, hA.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, hA.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(null !== (Hm = Um.fuels) && void 0 !== Hm ? Hm : []).map((mm => (0, hA.jsx)(kA, {
            item: mm,
            amount: 1
          }, mm))), (0, hA.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, hA.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, hA.jsx)(Ix.d, {
              name: "bolt"
            }), xm("buildAFactory2Game:recipePower", {
              power: AH(Um.powerMade),
              seconds: dm
            })]
          })]
        })
      })
    }

    function SA(mm) {
      let {
        def: Hm
      } = mm;
      const {
        t: Um
      } = (0, lx.I)();
      return (0, hA.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, hA.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, hA.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, hA.jsx)(Ix.d, {
              name: "bolt"
            }), Um("buildAFactory2Game:recipeMixer", {
              cryo: DA((0, DH.I)(Hm, Hm.cryoMade), "")
            })]
          })
        })
      })
    }

    function rA(mm) {
      let {
        def: Hm
      } = mm;
      const {
        t: Um
      } = (0, lx.I)();
      return (0, hA.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, hA.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, hA.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, hA.jsx)(Ix.d, {
              name: "bolt"
            }), Um("buildAFactory2Game:recipeCondenser", {
              power: DA((0, DH.I)(Hm, Hm.powerPerOp), ""),
              water: DA((0, DH.I)(Hm, Hm.fluidMade), "")
            })]
          })
        })
      })
    }

    function gA(mm) {
      let {
        kind: Hm,
        def: Um,
        input: dm,
        tier: xm,
        noSeeds: Am = !1
      } = mm;
      const Dm = String(Um.opMs / 1e3);
      return WH(Um) ? (0, hA.jsx)(nA, {
        seconds: Dm
      }) : Um.field ? (0, hA.jsx)(oA, {
        fertilised: null !== dm
      }) : Um.table ? (0, hA.jsx)(zA, {
        tier: xm,
        seconds: Dm
      }) : Um.recycles ? (0, hA.jsxs)(hA.Fragment, {
        children: [(0, hA.jsx)(JA, {
          tier: xm,
          seconds: Dm,
          noSeeds: Am
        }), (0, hA.jsx)(uA, {
          tier: xm,
          seconds: Dm
        })]
      }) : VH(Um) ? (0, hA.jsx)(TA, {
        tier: xm,
        seconds: Dm
      }) : void 0 !== Um.fluidMade ? (0, hA.jsx)(rA, {
        def: Um
      }) : void 0 !== Um.cryoMade ? (0, hA.jsx)(SA, {
        def: Um
      }) : void 0 !== Um.powerMade ? (0, hA.jsx)(eA, {
        def: Um,
        seconds: Dm
      }) : (0, hA.jsx)(yA, {
        kind: Hm,
        input: dm,
        tier: xm,
        seconds: Dm
      })
    }

    function yA(mm) {
      let {
        kind: Hm,
        input: Um,
        tier: dm,
        seconds: xm
      } = mm;
      const {
        t: Am
      } = (0, lx.I)(), Dm = Ex(), Bm = jA(function(mm) {
        const Hm = new Map;
        for (const xm of mm) {
          var Um, dm;
          const mm = [xm.output, xm.outputAmount, xm.inputAmount, null === (Um = xm.bonus) || void 0 === Um ? void 0 : Um.item, null === (dm = xm.bonus) || void 0 === dm ? void 0 : dm.chance].join("|"),
            Am = Hm.get(mm);
          Am ? Am.inputs.push(xm.input) : Hm.set(mm, {
            inputs: [xm.input],
            inputAmount: xm.inputAmount,
            output: xm.output,
            outputAmount: xm.outputAmount,
            bonus: xm.bonus
          })
        }
        return [...Hm.values()]
      }(XA(Hm, dm).filter(HU)), (mm => qA(mm.output))).filter((mm => tA(qA(mm.output), dm, vA(mm.output))));
      return (0, hA.jsx)(sA, {
        title: Am("buildAFactory2Game:recipesEach", {
          seconds: xm
        }),
        count: Bm.length,
        children: Bm.map((mm => {
          const Hm = null !== Um && mm.inputs.includes(Um),
            xm = mm.inputs.length > 3 ? [Hm ? Um : mm.inputs[0]] : mm.inputs,
            Bm = qA(mm.output) > dm ? qA(mm.output) : null,
            Pm = null === Bm && Dm.has(mm.output);
          return (0, hA.jsxs)("li", {
            className: bx()("Baf2Recipe", {
              InUse: Hm,
              Locked: null !== Bm,
              Far: bA(Bm, dm)
            }),
            children: [Pm && (0, hA.jsx)(NA, {}), xm.map(((Hm, Um) => (0, hA.jsxs)("span", {
              className: "Baf2RecipeInput",
              children: [Um > 0 && (0, hA.jsx)("span", {
                className: "Baf2RecipeOr",
                children: "/"
              }), (0, hA.jsx)(kA, {
                item: Hm,
                amount: mm.inputAmount
              })]
            }, Hm))), xm.length < mm.inputs.length && (0, hA.jsx)(RA, {
              label: Am("buildAFactory2Game:recipeMore", {
                count: String(mm.inputs.length - xm.length)
              }),
              names: mm.inputs.filter((mm => !xm.includes(mm))).map((mm => (0, Vx.c)(Am, mm)))
            }), (0, hA.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, hA.jsx)(kA, {
              item: mm.output,
              amount: mm.outputAmount
            }), (0, hA.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Vx.c)(Am, mm.output)
            }), mm.bonus && (0, hA.jsxs)("span", {
              className: "Baf2RecipeBonus",
              children: [Am("buildAFactory2Game:recipeBonus", {
                percent: aA(mm.bonus.chance)
              }), (0, hA.jsx)(kA, {
                item: mm.bonus.item,
                amount: 1
              })]
            }), null !== Bm && (0, hA.jsx)(lA, {
              tier: Bm
            })]
          }, `${mm.output}|${mm.inputs[0]}`)
        }))
      })
    }

    function EA(mm) {
      let {
        taught: Hm,
        tier: Um
      } = mm;
      const {
        t: dm
      } = (0, lx.I)(), xm = Ex(), Am = jA(Object.values(eH), (mm => mm.tier)).filter((mm => tA(mm.tier, Um)));
      return (0, hA.jsx)(sA, {
        title: dm("buildAFactory2Game:benchCanMake"),
        count: Am.length,
        startOpen: !1,
        children: Am.map((mm => {
          const Am = mm.tier > Um,
            Dm = !Am && xm.has(mm.output);
          return (0, hA.jsxs)("li", {
            className: bx()("Baf2Recipe", {
              InUse: mm.output === Hm,
              Locked: Am,
              Far: bA(Am ? mm.tier : null, Um)
            }),
            children: [Dm && (0, hA.jsx)(NA, {}), (0, hA.jsx)(kA, {
              item: mm.output,
              amount: mm.outputAmount
            }), (0, hA.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Vx.c)(dm, mm.output)
            }), (0, hA.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2190"
            }), mm.inputs.map((mm => (0, hA.jsx)(kA, {
              item: mm.item,
              amount: mm.amount
            }, mm.item))), Am && (0, hA.jsx)(lA, {
              tier: mm.tier
            })]
          }, mm.output)
        }))
      })
    }
    var VA, WA, OA, fA, GA;
    const wA = qH.Generator,
      YA = ["buildAFactory2Game:powerCoupledName", "buildAFactory2Game:powerCoupledNameAdvanced", "buildAFactory2Game:powerCoupledNameNova"],
      iA = 1e3 * (null !== (VA = wA.powerMade) && void 0 !== VA ? VA : 0) / wA.opMs,
      mD = Math.min(...(null !== (WA = wA.fuels) && void 0 !== WA ? WA : []).map((mm => GH[mm]))) / 1e3,
      HD = qH["Volt Engine"],
      UD = 1e3 * (null !== (OA = HD.powerMade) && void 0 !== OA ? OA : 0) / HD.opMs,
      dD = GH[null !== (fA = null === (GA = HD.fuels) || void 0 === GA ? void 0 : GA[0]) && void 0 !== fA ? fA : ""] / 1e3;

    function xD(mm) {
      let {
        item: Hm,
        label: Um,
        value: dm,
        note: xm,
        dim: Am
      } = mm;
      return (0, hA.jsxs)("li", {
        className: bx()("Baf2PowerRow", {
          Dim: Am
        }),
        children: [(0, hA.jsx)("span", {
          className: "Baf2PowerRowIcon",
          children: (0, hA.jsx)(Nx.c, {
            itemName: Hm,
            amount: 0
          })
        }), (0, hA.jsxs)("span", {
          className: "Baf2PowerRowText",
          children: [(0, hA.jsx)("span", {
            className: "Baf2PowerRowLabel",
            children: Um
          }), xm && (0, hA.jsx)("span", {
            className: "Baf2PowerRowNote",
            children: xm
          })]
        }), (0, hA.jsx)("span", {
          className: "Baf2PowerRowValue",
          children: dm
        })]
      })
    }

    function AD(mm, Hm, Um, dm) {
      var xm;
      const Am = void 0 === dm ? qH[mm] : function(mm, Hm) {
          if (null === Hm) return mm;
          let Um = HH.get(Hm);
          return Um || (Um = {
            ...mm,
            powerPerOp: mH(mm, Hm),
            farmMob: Hm
          }, HH.set(Hm, Um)), Um
        }(qH[mm], dm),
        Dm = Hm && Am.couplable ? nH(Am, Um) : Am;
      return 1e3 * (null !== (xm = Dm.powerPerOp) && void 0 !== xm ? xm : 0) / Dm.opMs
    }

    function DD(mm) {
      var Hm, Um, dm, xm, Am, Dm, Bm, Pm;
      let {
        message: Lm
      } = mm;
      const {
        t: Fm
      } = (0, lx.I)(), hm = (mm, Hm) => Fm("buildAFactory2Game:powerPerSecond", {
        rate: DA(mm, Hm)
      }), [bm, am] = Lm.baf2PowerGenerators, km = Lm.baf2PowerGeneratorFuel, Rm = Lm.baf2PowerSunPanels, lm = null !== (Hm = Lm.baf2PowerSunShare) && void 0 !== Hm ? Hm : 1, Im = Lm.baf2PowerVaults, Nm = Lm.baf2PowerUsers, [sm, pm] = null !== (Um = Lm.baf2PowerEngines) && void 0 !== Um ? Um : [0, 0], Mm = null !== (dm = Lm.baf2PowerEngineCells) && void 0 !== dm ? dm : 0, Km = null !== (xm = Lm.baf2PowerPads) && void 0 !== xm ? xm : 0, Qm = null !== (Am = Lm.baf2PowerCharge) && void 0 !== Am ? Am : 0, [qm, cm] = null !== (Dm = Lm.baf2PowerReactors) && void 0 !== Dm ? Dm : [0, 0], [Xm, tm] = null !== (Bm = Lm.baf2PowerBatteries) && void 0 !== Bm ? Bm : [0, 0];
      let jm = Fm("buildAFactory2Game:powerEngineCells", {
        amount: String(Mm)
      });
      Mm > 0 && pm > 0 && (jm = Fm("buildAFactory2Game:powerEngineCellsTime", {
        amount: String(Mm),
        time: LA(Fm, Mm * dD / pm)
      }));
      let Zm = Fm("buildAFactory2Game:powerGeneratorFuel", {
        amount: String(km)
      });
      km > 0 && am > 0 && (Zm = Fm("buildAFactory2Game:powerGeneratorFuelTime", {
        amount: String(km),
        time: LA(Fm, km * mD / am)
      }));
      const Cm = bm + sm + Rm + qm;
      return (0, hA.jsxs)("div", {
        className: "Baf2PowerDetails",
        children: [(0, hA.jsxs)("section", {
          children: [(0, hA.jsxs)("h3", {
            children: [Fm("buildAFactory2Game:powerMaking"), (0, hA.jsx)("span", {
              children: hm(Lm.baf2PowerMadePerS, "+")
            })]
          }), (0, hA.jsxs)("ul", {
            children: [0 === Cm && (0, hA.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: Fm("buildAFactory2Game:powerNoMakers")
            }), bm > 0 && (0, hA.jsx)(xD, {
              item: "Generator",
              label: `${(0,Vx.c)(Fm,"Generator")} \xd7${bm}`,
              note: `${Fm("buildAFactory2Game:powerRunning",{amount:String(am)})} \xb7 ${Zm}`,
              value: hm(am * iA, "+"),
              dim: 0 === am
            }), sm > 0 && (0, hA.jsx)(xD, {
              item: "Volt Engine",
              label: `${(0,Vx.c)(Fm,"Volt Engine")} \xd7${sm}`,
              note: `${Fm("buildAFactory2Game:powerRunning",{amount:String(pm)})} \xb7 ${jm}`,
              value: hm(pm * UD, "+"),
              dim: 0 === pm
            }), Rm > 0 && (0, hA.jsx)(xD, {
              item: "Solar Panel",
              label: `${(0,Vx.c)(Fm,"Solar Panel")} \xd7${Rm}`,
              note: Fm(lm < 1 ? "buildAFactory2Game:powerSunNoteNight" : "buildAFactory2Game:powerSunNote", {
                rate: String(4),
                night: String(2)
              }),
              value: hm(4 * Rm * lm, "+")
            }), qm > 0 && (0, hA.jsx)(xD, {
              item: "Reactor Frame",
              label: `${Fm("buildAFactory2Game:powerReactors")} \xd7${qm}`,
              note: Fm("buildAFactory2Game:powerRunning", {
                amount: String(cm)
              }),
              value: hm(null !== (Pm = Lm.baf2PowerReactorPerS) && void 0 !== Pm ? Pm : 0, "+"),
              dim: 0 === cm
            })]
          })]
        }), (0, hA.jsxs)("section", {
          children: [(0, hA.jsxs)("h3", {
            children: [Fm("buildAFactory2Game:powerStorage"), (0, hA.jsx)("span", {
              children: AH(Lm.baf2PowerCap)
            })]
          }), (Im > 0 || Xm > 0) && (0, hA.jsxs)("ul", {
            children: [Im > 0 && (0, hA.jsx)(xD, {
              item: "Charge Vault",
              label: `${(0,Vx.c)(Fm,"Charge Vault")} \xd7${Im}`,
              value: `+${AH(8e3*Im)}`
            }), Xm > 0 && (0, hA.jsx)(xD, {
              item: "Battery Cell",
              label: `${Fm("buildAFactory2Game:powerBatteries")} \xd7${Xm}`,
              value: `+${AH(tm)}`
            })]
          })]
        }), (0, hA.jsxs)("section", {
          children: [(0, hA.jsxs)("h3", {
            children: [Fm("buildAFactory2Game:powerUsing"), (0, hA.jsx)("span", {
              children: hm(Lm.baf2PowerUsedPerS, "\u2212")
            })]
          }), (0, hA.jsxs)("ul", {
            children: [0 === Nm.length && 0 === Km && 0 === Qm && (0, hA.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: Fm("buildAFactory2Game:powerNoUsers")
            }), Nm.map((mm => {
              let [Hm, Um, dm, xm, Am = 1, Dm] = mm, Bm = Um ? Fm(YA[Am - 1], {
                name: (0, Vx.c)(Fm, Hm)
              }) : (0, Vx.c)(Fm, Hm);
              return void 0 !== Dm && (Bm = Fm("buildAFactory2Game:powerFarmName", {
                name: Bm,
                mob: Fm(wm(Dm))
              })), (0, hA.jsx)(xD, {
                item: Hm,
                label: `${Bm} \xd7${dm}`,
                note: Fm("buildAFactory2Game:powerRunning", {
                  amount: String(xm)
                }),
                value: xm > 0 ? hm(xm * AD(Hm, Um, Am, Dm), "\u2212") : Fm("buildAFactory2Game:powerIdle"),
                dim: 0 === xm
              }, `${Hm}|${Um}|${Am}|${Dm}`)
            })), Km > 0 && (0, hA.jsx)(xD, {
              item: "Charging Pad",
              label: `${(0,Vx.c)(Fm,"Charging Pad")} \xd7${Km}`,
              value: Fm("buildAFactory2Game:powerPadRate", {
                amount: String(60)
              })
            }), Qm > 0 && (0, hA.jsx)(xD, {
              item: "Homestead Core",
              label: Fm("buildAFactory2Game:powerCharge"),
              value: hm(Qm, "\u2212")
            }), Lm.baf2PowerStarved > 0 && (0, hA.jsxs)("li", {
              className: "Baf2PowerStarved",
              children: [(0, hA.jsx)(Ix.d, {
                name: "triangle-exclamation"
              }), Fm("buildAFactory2Game:powerStarved", {
                amount: String(Lm.baf2PowerStarved)
              })]
            })]
          })]
        })]
      })
    }
    var BD = Um(7639),
      PD = Um(1946),
      LD = Um(7287);
    class FD extends LD.c {}

    function hD(mm, Hm) {
      const Um = () => {
          const Um = mm.get();
          if (!Um || !Hm) return Um;
          const [dm, xm, Am] = Um.baf2PowerAt;
          return dm === Hm[0] && xm === Hm[1] && Am === Hm[2] ? Um : null
        },
        [xm, Am] = (0, dm.useState)(Um);
      return (0, dm.useEffect)((() => (Am(Um()), mm.subscribe((() => {
        Am(Um())
      })))), [mm, ...null !== Hm && void 0 !== Hm ? Hm : []]), xm
    }

    function bD(mm) {
      return {
        stored: mm.baf2PowerStored,
        cap: mm.baf2PowerCap,
        madePerS: mm.baf2PowerMadePerS,
        usedPerS: mm.baf2PowerUsedPerS
      }
    }

    function aD(mm) {
      let {
        stored: Hm,
        cap: Um
      } = mm;
      return (0, hA.jsx)("div", {
        className: "Baf2PowerBar",
        children: (0, hA.jsx)("div", {
          style: {
            width: `${Math.min(100,100*Hm/Math.max(1,Um))}%`
          }
        })
      })
    }

    function kD(mm) {
      let {
        figures: Hm,
        labelled: Um = !1
      } = mm;
      const {
        t: dm
      } = (0, lx.I)(), xm = Hm.madePerS - Hm.usedPerS, {
        text: Am,
        draining: Dm
      } = function(mm, Hm) {
        let {
          stored: Um,
          cap: dm,
          madePerS: xm,
          usedPerS: Am
        } = Hm;
        const Dm = xm - Am;
        return Um >= dm ? {
          text: mm("buildAFactory2Game:powerFull"),
          draining: !1
        } : Dm > .05 ? {
          text: mm("buildAFactory2Game:powerFullIn", {
            time: LA(mm, (dm - Um) / Dm)
          }),
          draining: !1
        } : Dm < -.05 ? {
          text: mm("buildAFactory2Game:powerEmptyIn", {
            time: LA(mm, Um / -Dm)
          }),
          draining: !0
        } : {
          text: mm("buildAFactory2Game:powerSteady"),
          draining: !1
        }
      }(dm, Hm);
      return (0, hA.jsxs)("div", {
        className: "Baf2PowerHeadline",
        children: [(0, hA.jsx)(aD, {
          stored: Hm.stored,
          cap: Hm.cap
        }), (0, hA.jsxs)("div", {
          className: "Baf2PowerNumbers",
          children: [(0, hA.jsx)("span", {
            children: dm(Um ? "buildAFactory2Game:powerStoredLabelled" : "buildAFactory2Game:powerStored", {
              stored: AH(Hm.stored),
              cap: AH(Hm.cap)
            })
          }), (0, hA.jsxs)("span", {
            className: bx()("Baf2PowerNet", {
              Draining: Dm
            }),
            children: [dm("buildAFactory2Game:powerPerSecond", {
              rate: DA(Math.abs(xm), xm < 0 ? "\u2212" : "+")
            }), " \xb7 ", Am]
          })]
        })]
      })
    }

    function RD(mm) {
      let {
        stored: Hm,
        cap: Um,
        rates: dm
      } = mm;
      const {
        t: xm
      } = (0, lx.I)();
      return dm ? (0, hA.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, hA.jsx)(kD, {
          figures: {
            stored: Hm,
            cap: Um,
            madePerS: dm[0],
            usedPerS: dm[1]
          },
          labelled: !0
        })
      }) : (0, hA.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, hA.jsxs)("div", {
          className: "Baf2PowerHeadline",
          children: [(0, hA.jsx)(aD, {
            stored: Hm,
            cap: Um
          }), (0, hA.jsx)("div", {
            className: "Baf2PowerNumbers",
            children: (0, hA.jsx)("span", {
              children: xm("buildAFactory2Game:powerStoredLabelled", {
                stored: AH(Hm),
                cap: AH(Um)
              })
            })
          })]
        })
      })
    }

    function lD(mm) {
      let {
        store: Hm,
        close: Um
      } = mm;
      const {
        t: dm
      } = (0, lx.I)(), xm = hD(Hm);
      return (0, hA.jsx)(BD.d, {
        close: Um,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, hA.jsxs)("section", {
          className: "Baf2Panel Baf2PowerPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2PowerTitle",
          children: [(0, hA.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, hA.jsxs)("div", {
              children: [(0, hA.jsx)("h2", {
                id: "baf2PowerTitle",
                children: dm("buildAFactory2Game:powerTitle")
              }), (0, hA.jsx)("p", {
                children: dm("buildAFactory2Game:powerSubtitle")
              })]
            }), (0, hA.jsx)(PD.f, {
              onClick: Um
            })]
          }), xm && (0, hA.jsxs)("div", {
            className: "Baf2PowerBody",
            children: [(0, hA.jsx)(kD, {
              figures: bD(xm)
            }), (0, hA.jsx)(DD, {
              message: xm
            })]
          })]
        })
      })
    }

    function ID(mm) {
      var Hm;
      let {
        kind: Um,
        def: xm,
        VA: Am,
        power: Dm,
        stored: Bm,
        cap: Pm
      } = mm;
      const {
        t: Lm
      } = (0, lx.I)(), Fm = hD(Dm, Am), [hm, bm] = (0, dm.useState)(!1);
      return (0, hA.jsxs)("div", {
        className: "Baf2GeneratorPower",
        children: [(0, hA.jsx)(gA, {
          kind: Um,
          def: xm,
          input: null,
          tier: null !== (Hm = null === Fm || void 0 === Fm ? void 0 : Fm.baf2PowerTier) && void 0 !== Hm ? Hm : 1
        }), (0, hA.jsx)("div", {
          className: "Baf2PowerCardTitle SmallTextBold",
          children: Lm("buildAFactory2Game:powerTitle")
        }), Fm && (0, hA.jsx)(kD, {
          figures: bD(Fm)
        }), !Fm && (0, hA.jsx)(RD, {
          stored: Bm,
          cap: Pm,
          rates: null
        }), Fm && (0, hA.jsx)("button", {
          type: "button",
          className: "Baf2PowerDetailsToggle SmallTextBold",
          onClick: () => {
            bm(!hm)
          },
          "aria-expanded": hm,
          children: Lm(hm ? "buildAFactory2Game:powerHideDetails" : "buildAFactory2Game:powerDetails")
        }), Fm && hm && (0, hA.jsx)(DD, {
          message: Fm
        })]
      })
    }
    class ND {
      constructor(mm) {
        this.sendMessageToServer = mm, this.islandEdits = {
          count: 0,
          lastAtMs: -1 / 0
        }
      }
      send(mm, Hm) {
        this.sendMessageToServer(mm, Hm)
      }
      sendIslandEdit(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        return this.islandEdits.count += 1, this.islandEdits.lastAtMs = Um, this.send(mm, Hm), this.islandEdits.count
      }
      syncIslandEdits(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const {
          islandEdits: Um
        } = this, dm = Hm - Um.lastAtMs < qx.e;
        Um.count = dm ? Math.max(Um.count, mm) : mm
      }
    }
    const sD = (0, dm.createContext)(null);

    function pD() {
      const mm = (0, dm.useContext)(sD);
      if (!mm) throw new Error("A Build a Factory 2 panel or pane outside Baf2RequestsRoot");
      return mm
    }

    function MD(mm, Hm) {
      return null !== Hm && void 0 !== Hm ? Hm : 1 === mm
    }

    function KD(mm, Hm) {
      return mm.every((mm => {
        var Um;
        let [dm, , xm] = mm;
        return !MD(xm, null === (Um = Hm.get(dm)) || void 0 === Um ? void 0 : Um.Gh)
      }))
    }

    function QD(mm, Hm, Um) {
      if (0 === mm.size) return mm;
      const dm = new Map(mm);
      for (const [xm, Am] of mm) {
        const mm = Hm.find((mm => {
          let [Hm] = mm;
          return Hm === xm
        }));
        (!mm || Am.Gh === (1 === mm[2]) || Am.atMs < Um) && dm.delete(xm)
      }
      return dm
    }

    function qD(mm) {
      var Hm;
      let {
        VA: Um,
        input: xm,
        drops: Am,
        seconds: Dm
      } = mm;
      const {
        t: Bm
      } = (0, lx.I)(), Pm = pD(), [Lm, Fm] = (0, dm.useState)(new Map);
      (0, dm.useEffect)((() => {
        Am && Fm((mm => QD(mm, Am, Date.now() - qx.e)))
      }), [Am]), (0, dm.useEffect)((() => {
        const mm = function(mm, Hm) {
          let Um = null;
          for (const {
              atMs: dm
            }
            of mm.values()) Um = null === Um ? dm : Math.min(Um, dm);
          return null === Um ? null : Um + Hm
        }(Lm, qx.e);
        if (null === mm || !Am) return;
        const Hm = setTimeout((() => {
          Fm((mm => QD(mm, Am, Date.now() - qx.e)))
        }), Math.max(0, mm - Date.now()) + 1);
        return () => {
          clearTimeout(Hm)
        }
      }), [Lm, Am]);
      const hm = Ym(xm),
        bm = null !== hm && null !== Am && KD(Am, Lm),
        am = function(mm, Hm, Um) {
          return null === mm || null === Hm || KD(Hm, Um) ? 0 : Om[Vm[mm]]
        }(hm, Am, Lm);
      return (0, hA.jsxs)(sA, {
        title: Bm("buildAFactory2Game:farmDropsTitle", {
          seconds: Dm
        }),
        count: null !== (Hm = null === Am || void 0 === Am ? void 0 : Am.length) && void 0 !== Hm ? Hm : 0,
        children: [am > 0 && (0, hA.jsx)("li", {
          className: "Baf2Recipe Baf2FarmPower SmallTextLight",
          children: Bm("buildAFactory2Game:farmDropsPower", {
            power: String(am)
          })
        }), (null === hm || !Am) && (0, hA.jsx)("li", {
          className: "Baf2Recipe SmallTextLight",
          children: Bm("buildAFactory2Game:farmDropsEmpty")
        }), bm && (0, hA.jsx)("li", {
          className: "Baf2Recipe Baf2FarmWarning SmallTextBold",
          children: Bm("buildAFactory2Game:farmDropsAllVoided")
        }), null !== hm && (null === Am || void 0 === Am ? void 0 : Am.map((mm => {
          var Hm;
          let [dm, xm, Am] = mm;
          const Dm = xm < .1 ? "buildAFactory2Game:farmDropRateLow" : "buildAFactory2Game:farmDropRate",
            hm = MD(Am, null === (Hm = Lm.get(dm)) || void 0 === Hm ? void 0 : Hm.Gh);
          return (0, hA.jsxs)("li", {
            className: bx()("Baf2Recipe Baf2FarmDrop", {
              Voided: !hm
            }),
            children: [(0, hA.jsx)(kA, {
              item: dm,
              amount: 1
            }), (0, hA.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Vx.c)(Bm, dm)
            }), (0, hA.jsx)("span", {
              className: "Baf2FarmRate",
              children: Bm(Dm, {
                amount: String(xm)
              })
            }), (0, hA.jsx)("button", {
              type: "button",
              className: bx()("Baf2FarmToggle SmallTextBold", {
                Kept: hm
              }),
              "aria-pressed": hm,
              onClick: () => {
                Fm(new Map(Lm).set(dm, {
                  Gh: !hm,
                  atMs: Date.now()
                })), Pm.send("baf2FarmVoid", {
                  baf2FarmVoidAt: [Um[0], Um[1], Um[2]],
                  baf2FarmVoidItem: dm
                })
              },
              children: Bm(hm ? "buildAFactory2Game:farmDropKeep" : "buildAFactory2Game:farmDropVoid")
            })]
          }, dm)
        })))]
      })
    }
    var cD;
    const vD = String(null !== (cD = qH.Synthesizer.waterPerOp) && void 0 !== cD ? cD : 0);

    function XD(mm) {
      let {
        VA: Hm,
        taught: Um
      } = mm;
      const {
        t: xm
      } = (0, lx.I)(), Am = pD(), [Dm, Bm] = (0, dm.useState)(null);
      (0, dm.useEffect)((() => {
        null !== Dm && Um === Dm && Bm(null)
      }), [Dm, Um]);
      const Pm = null !== Dm && void 0 !== Dm ? Dm : Um;
      let Lm = xm("buildAFactory2Game:synthPick");
      return null !== Pm && (Lm = xm("buildAFactory2Game:synthGrows", {
        name: (0, Vx.c)(xm, Pm),
        input: (0, Vx.c)(xm, RH),
        water: vD
      })), (0, hA.jsxs)("div", {
        className: "Baf2SynthPicker",
        children: [(0, hA.jsx)("div", {
          className: bx()("Baf2SynthHeader SmallTextBold", {
            Untaught: null === Pm
          }),
          children: Lm
        }), (0, hA.jsx)("ul", {
          className: "Baf2SynthGrid",
          children: lH.map(((mm, Um) => {
            const dm = (0, Vx.c)(xm, mm),
              Dm = mm === Pm;
            return (0, hA.jsx)("li", {
              children: (0, hA.jsx)("button", {
                type: "button",
                className: bx()("Baf2SynthTile", {
                  Selected: Dm
                }),
                title: dm,
                "aria-label": dm,
                "aria-pressed": Dm,
                onClick: () => {
                  Dm || (Bm(mm), Am.send("baf2Synth", {
                    baf2SynthAt: [Hm[0], Hm[1], Hm[2]],
                    baf2SynthChoice: Um
                  }))
                },
                children: (0, hA.jsx)(Nx.c, {
                  itemName: mm,
                  amount: 0
                })
              })
            }, mm)
          }))
        })]
      })
    }
    const tD = ["buildAFactory2Game:machineCoupled", "buildAFactory2Game:machineCoupledAdvanced", "buildAFactory2Game:machineCoupledNova"];

    function jD(mm) {
      let {
        kind: Hm,
        tier: Um,
        coupled: dm,
        level: xm,
        slot: Am
      } = mm;
      const {
        t: Dm
      } = (0, lx.I)(), Pm = xH(vH);
      if (!dm && null !== Um && Um < Pm) return (0, hA.jsxs)("div", {
        className: "Baf2UpgradeSocket Locked",
        children: [(0, hA.jsx)("span", {
          className: "Baf2UpgradeLock",
          children: (0, hA.jsx)(Ix.d, {
            name: "lock"
          })
        }), (0, hA.jsx)("div", {
          className: "Baf2UpgradeCaption SmallTextLight",
          children: Dm("buildAFactory2Game:upgradeLocked")
        }), (0, hA.jsx)("span", {
          className: "Baf2TierTag",
          children: Dm("buildAFactory2Game:tierTag", {
            tier: String(Pm)
          })
        })]
      });
      const Lm = function(mm, Hm) {
          if (Bm() && "Crusher" !== mm && null !== Hm) {
            if (ZD(tH, Hm)) return {
              item: tH,
              emptyKey: "buildAFactory2Game:upgradeEmptyNova"
            };
            if (ZD(XH, Hm)) return {
              item: XH,
              emptyKey: "buildAFactory2Game:upgradeEmptyAdvanced"
            }
          }
          return {
            item: vH,
            emptyKey: "buildAFactory2Game:upgradeEmpty"
          }
        }(Hm, Um),
        Fm = Dm(dm ? tD[xm - 1] : Lm.emptyKey),
        hm = null !== Um ? function(mm, Hm, Um, dm) {
          if (!Bm() || !Um || "Crusher" === mm || Hm < 10) return null;
          const xm = xH(tH);
          if (dm < 3 && xm > 1 && (2 === dm || Hm >= xm)) return {
            tier: xm,
            lockedKey: "buildAFactory2Game:upgradeNovaLocked",
            nextKey: "buildAFactory2Game:upgradeNovaNext"
          };
          const Am = xH(XH);
          if (1 === dm && Am > 1) return {
            tier: Am,
            lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
            nextKey: "buildAFactory2Game:upgradeAdvancedNext"
          };
          return null
        }(Hm, Um, dm, xm) : null;
      return (0, hA.jsxs)("div", {
        className: bx()("Baf2UpgradeSocket", {
          Fitted: dm
        }),
        children: [(0, hA.jsxs)("div", {
          className: "Baf2UpgradeSlot",
          children: [dm && Am, !dm && (0, hA.jsx)("div", {
            className: "Baf2UpgradeGhost",
            children: (0, hA.jsx)(Nx.c, {
              itemName: Lm.item,
              amount: 0
            })
          })]
        }), (0, hA.jsxs)("div", {
          className: "Baf2UpgradeText",
          children: [(0, hA.jsx)("div", {
            className: "Baf2UpgradeTitle SmallTextBold",
            children: Dm("buildAFactory2Game:upgradeTitle")
          }), (0, hA.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: Fm
          }), dm && xm >= 2 && "Crusher" === Hm && (0, hA.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: Dm("buildAFactory2Game:couplerCrusherHint")
          }), hm && null !== Um && Um < hm.tier && (0, hA.jsxs)("div", {
            className: "Baf2UpgradeNext Locked SmallTextLight",
            children: [(0, hA.jsx)("span", {
              className: "Baf2UpgradeLock",
              children: (0, hA.jsx)(Ix.d, {
                name: "lock"
              })
            }), Dm(hm.lockedKey), (0, hA.jsx)("span", {
              className: "Baf2TierTag",
              children: Dm("buildAFactory2Game:tierTag", {
                tier: String(hm.tier)
              })
            })]
          }), hm && null !== Um && Um >= hm.tier && (0, hA.jsx)("div", {
            className: "Baf2UpgradeNext SmallTextLight",
            children: Dm(hm.nextKey)
          })]
        })]
      })
    }

    function ZD(mm, Hm) {
      const Um = xH(mm);
      return Um > 1 && Hm >= Um
    }
    var CD = Um(10461);
    const nD = (0, DH.I)(qH.Condenser, qH.Condenser.fluidMade),
      oD = .05;
    class zD extends LD.c {}

    function JD(mm) {
      return DA(mm, "")
    }

    function uD(mm, Hm, Um) {
      return mm(Hm ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
        rate: Um
      })
    }

    function TD(mm, Hm, Um, dm) {
      return Um <= oD && dm <= oD ? null : dm <= oD || Um <= oD ? uD(mm, Hm, dm <= oD ? DA(Um, "+") : DA(dm, "\u2212")) : mm(Hm ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
        made: JD(Um),
        used: JD(dm)
      })
    }

    function eD(mm, Hm) {
      return Math.min(100, 100 * mm / Math.max(1, Hm))
    }

    function SD(mm) {
      let {
        stored: Hm,
        cap: Um,
        netPerS: dm,
        rates: xm,
        cryo: Am
      } = mm;
      const {
        t: Dm
      } = (0, lx.I)(), Bm = function(mm, Hm, Um, dm) {
        return Um <= 0 ? mm("buildAFactory2Game:waterNoStorage") : Hm >= Um ? mm("buildAFactory2Game:powerFull") : dm > oD ? mm("buildAFactory2Game:powerFullIn", {
          time: LA(mm, (Um - Hm) / dm)
        }) : dm < -.05 ? Hm <= 0 ? mm("buildAFactory2Game:waterEmpty") : mm("buildAFactory2Game:powerEmptyIn", {
          time: LA(mm, Hm / -dm)
        }) : mm("buildAFactory2Game:powerSteady")
      }(Dm, Hm, Um, dm), Pm = Um > 0 && Hm < Um && Math.abs(dm) <= oD, Lm = Dm(Am ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), Fm = null !== xm ? `${xm} \xb7 ${Bm}` : Pm ? Lm : `${Lm} \xb7 ${Bm}`;
      return (0, hA.jsxs)(hA.Fragment, {
        children: [(0, hA.jsx)("div", {
          className: "Baf2WaterBar",
          children: (0, hA.jsx)("div", {
            style: {
              width: `${eD(Hm,Um)}%`
            }
          })
        }), (0, hA.jsxs)("div", {
          className: "Baf2WaterNumbers",
          children: [(0, hA.jsx)("span", {
            children: Um > 0 && Dm("buildAFactory2Game:powerStored", {
              stored: (0, DH.S)(Hm),
              cap: (0, DH.S)(Um)
            })
          }), (0, hA.jsx)("span", {
            className: bx()("Baf2WaterNet", {
              Draining: dm < -.05
            }),
            children: Fm
          })]
        })]
      })
    }

    function rD(mm) {
      let {
        water: Hm,
        at: Um,
        side: dm = null
      } = mm;
      const {
        t: xm
      } = (0, lx.I)(), Am = pD(), [Dm, Bm, Pm] = Hm;
      return (0, hA.jsxs)("div", {
        className: "Baf2WaterStrip",
        children: [(0, hA.jsxs)("div", {
          className: "Baf2WaterStripHead",
          children: [(0, hA.jsx)("span", {
            className: "Baf2WaterStripTitle SmallTextBold",
            children: xm(null === dm ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${dm}`)
          }), (0, hA.jsx)("button", {
            type: "button",
            className: "Baf2WaterStripOpen SmallTextBold",
            onClick: () => {
              Am.send(DH.B, {
                baf2WaterAction: "open",
                baf2WaterOpenAt: [Um[0], Um[1], Um[2]],
                baf2WaterOpenCryo: "cryoOut" === dm
              })
            },
            children: xm("buildAFactory2Game:waterDetails")
          })]
        }), (0, hA.jsx)(SD, {
          stored: Dm,
          cap: Bm,
          netPerS: Pm,
          rates: uD(xm, "cryoOut" === dm, DA(Math.abs(Pm), Pm < 0 ? "\u2212" : "+")),
          cryo: "cryoOut" === dm
        })]
      })
    }

    function gD(mm, Hm) {
      var Um, dm, xm;
      const Am = !0 === Hm.baf2WaterCryo,
        Dm = null !== (Um = null === (dm = Hm.baf2WaterMakers.find((mm => mm[0] === (Am ? DH.d : "Condenser")))) || void 0 === dm ? void 0 : dm[1]) && void 0 !== Um ? Um : 0,
        Bm = [],
        Pm = (Hm, Um, dm) => {
          Hm > 0 && Bm.push(mm(1 === Hm ? Um : dm, {
            count: String(Hm)
          }))
        };
      return Am ? Pm(Dm, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : Pm(Dm, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), Pm(null !== (xm = Hm.baf2WaterPipes) && void 0 !== xm ? xm : 0, "buildAFactory2Game:waterPipe", "buildAFactory2Game:waterPipes"), Pm(Hm.baf2WaterTanks, "buildAFactory2Game:waterTank", "buildAFactory2Game:waterTanks"), Bm.join(" \xb7 ")
    }

    function yD(mm, Hm) {
      if (!0 === Hm.baf2WaterCryo) return function(mm, Hm) {
        const Um = qH[DH.d];
        switch (Hm.baf2WaterThis) {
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
            var dm;
            const [xm, Am] = null !== (dm = Hm.baf2WaterThisRates) && void 0 !== dm ? dm : [(0, DH.I)(Um, Um.cryoMade), (0, DH.I)(Um, Um.powerPerOp)];
            return !0 === Hm.baf2WaterDriven ? {
              text: mm("buildAFactory2Game:cryoThisMixerDriven", {
                rate: JD(xm)
              }),
              bad: !1
            } : {
              text: mm("buildAFactory2Game:cryoThisMixer", {
                rate: JD(xm),
                power: JD(Am)
              }),
              bad: !1
            }
          }
          default:
            return {
              text: mm("buildAFactory2Game:cryoThisUser"), bad: !1
            }
        }
      }(mm, Hm);
      const Um = !0 === Hm.baf2WaterDriven,
        dm = qH.Condenser;
      switch (Hm.baf2WaterThis) {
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
              tank: (0, DH.S)(DH.s),
              cap: (0, DH.S)(Hm.baf2WaterCap)
            }), bad: !1
          };
        case "condenser": {
          var xm;
          const [Am, Dm] = null !== (xm = Hm.baf2WaterThisRates) && void 0 !== xm ? xm : [nD, (0, DH.I)(dm, dm.powerPerOp)];
          return Um ? {
            text: mm("buildAFactory2Game:waterThisCondenserDriven", {
              rate: JD(Am)
            }),
            bad: !1
          } : {
            text: mm("buildAFactory2Game:waterThisCondenser", {
              rate: JD(Am),
              power: JD(Dm)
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

    function ED(mm, Hm) {
      const Um = Hm.baf2WaterMakers.some((mm => !0 === mm[5]));
      if (!0 === Hm.baf2WaterCryo) {
        const dm = Hm.baf2WaterUsedPerS - Hm.baf2WaterMadePerS,
          xm = Um || dm <= oD ? 0 : (0, DH.E)(dm);
        return 0 === xm ? null : xm > 1 ? mm("buildAFactory2Game:cryoNextMixers", {
          mixers: String(xm)
        }) : mm("buildAFactory2Game:cryoNextOne")
      }
      const dm = Um ? null : function(mm, Hm) {
        const Um = Hm - mm;
        return Um <= oD ? null : Math.ceil(Um / nD)
      }(Hm.baf2WaterMadePerS, Hm.baf2WaterUsedPerS);
      return null === dm ? null : dm > 1 ? mm("buildAFactory2Game:waterNextCondensers", {
        condensers: String(dm)
      }) : mm("buildAFactory2Game:waterNextOne")
    }

    function VD(mm) {
      let {
        item: Hm,
        label: Um,
        note: dm,
        value: xm,
        dim: Am,
        bad: Dm
      } = mm;
      return (0, hA.jsxs)("li", {
        className: bx()("Baf2WaterRow", {
          Dim: Am,
          Bad: Dm
        }),
        children: [(0, hA.jsx)("span", {
          className: "Baf2WaterRowIcon",
          children: (0, hA.jsx)(Nx.c, {
            itemName: Hm,
            amount: 0
          })
        }), (0, hA.jsxs)("span", {
          className: "Baf2WaterRowText",
          children: [(0, hA.jsx)("span", {
            className: "Baf2WaterRowLabel",
            children: Um
          }), dm && (0, hA.jsx)("span", {
            className: "Baf2WaterRowNote",
            children: dm
          })]
        }), (0, hA.jsx)("span", {
          className: "Baf2WaterRowValue",
          children: xm
        })]
      })
    }

    function WD(mm) {
      return CD.e[mm] ? mm : "Reactor Port"
    }

    function OD(mm) {
      let {
        message: Hm
      } = mm;
      const {
        t: Um
      } = (0, lx.I)(), dm = !0 === Hm.baf2WaterCryo, xm = (mm, Hm) => uD(Um, dm, DA(mm, Hm));
      return (0, hA.jsxs)("div", {
        className: "Baf2WaterLists",
        children: [(0, hA.jsxs)("section", {
          children: [(0, hA.jsxs)("h3", {
            children: [Um("buildAFactory2Game:waterMakes"), (0, hA.jsx)("span", {
              children: xm(Hm.baf2WaterMadePerS, "+")
            })]
          }), (0, hA.jsxs)("ul", {
            children: [0 === Hm.baf2WaterMakers.length && (0, hA.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: Um(dm ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
            }), Hm.baf2WaterMakers.map((mm => {
              let [Hm, dm, Am, Dm, Bm, Pm] = mm;
              const Lm = Um("buildAFactory2Game:powerRunning", {
                amount: String(Am)
              });
              let Fm = Bm > 0 ? Um("buildAFactory2Game:waterMakerPower", {
                running: Lm,
                power: JD(Bm)
              }) : Lm;
              return Pm && (Fm = Um(0 === Am && Dm <= 0 ? "buildAFactory2Game:waterMakerNoPower" : "buildAFactory2Game:waterMakerShort")), (0, hA.jsx)(VD, {
                item: Hm,
                label: `${(0,Vx.c)(Um,Hm)} \xd7${dm}`,
                note: Fm,
                value: Am > 0 || Pm && Dm > 0 ? xm(Dm, "+") : Um("buildAFactory2Game:powerIdle"),
                dim: 0 === Am && !Pm,
                bad: Pm
              }, Hm)
            }))]
          })]
        }), (0, hA.jsxs)("section", {
          children: [(0, hA.jsxs)("h3", {
            children: [Um("buildAFactory2Game:waterUses"), (0, hA.jsx)("span", {
              children: xm(Hm.baf2WaterUsedPerS, "\u2212")
            })]
          }), (0, hA.jsxs)("ul", {
            children: [0 === Hm.baf2WaterUsers.length && (0, hA.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: Um(dm ? "buildAFactory2Game:cryoNoUsers" : "buildAFactory2Game:waterNoUsers")
            }), Hm.baf2WaterUsers.map((mm => {
              let [Hm, dm, Am, Dm] = mm;
              const Bm = CD.e[Hm] ? (0, Vx.c)(Um, Hm) : Hm;
              return (0, hA.jsx)(VD, {
                item: WD(Hm),
                label: dm > 1 ? `${Bm} \xd7${dm}` : Bm,
                note: Dm ? Um("buildAFactory2Game:waterPortFirst") : void 0,
                value: Am > 0 ? xm(Am, "\u2212") : Um("buildAFactory2Game:powerIdle"),
                dim: 0 === Am
              }, Hm)
            }))]
          })]
        })]
      })
    }

    function fD(mm) {
      var Hm, Um, dm, xm, Am;
      let {
        store: Dm,
        close: Bm
      } = mm;
      const {
        t: Pm
      } = (0, lx.I)(), Lm = (0, LD.d)(Dm), Fm = null !== (Hm = null === Lm || void 0 === Lm ? void 0 : Lm.baf2WaterStored) && void 0 !== Hm ? Hm : 0, hm = null !== (Um = null === Lm || void 0 === Lm ? void 0 : Lm.baf2WaterCap) && void 0 !== Um ? Um : 0, bm = null !== (dm = null === Lm || void 0 === Lm ? void 0 : Lm.baf2WaterMadePerS) && void 0 !== dm ? dm : 0, am = null !== (xm = null === Lm || void 0 === Lm ? void 0 : Lm.baf2WaterUsedPerS) && void 0 !== xm ? xm : 0, km = null !== (Am = null === Lm || void 0 === Lm ? void 0 : Lm.baf2WaterNetPerS) && void 0 !== Am ? Am : bm - am, Rm = Lm && yD(Pm, Lm), lm = Lm && ED(Pm, Lm), Im = !0 === (null === Lm || void 0 === Lm ? void 0 : Lm.baf2WaterCryo);
      return (0, hA.jsx)(BD.d, {
        close: Bm,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, hA.jsxs)("section", {
          className: "Baf2Panel Baf2WaterPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2WaterTitle",
          children: [(0, hA.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, hA.jsxs)("div", {
              className: "Baf2WaterTitle",
              children: [null !== Lm && hm <= 0 ? (0, hA.jsx)("span", {
                className: "Baf2TankIcon NoTank"
              }) : (0, hA.jsx)("span", {
                className: "Baf2TankIcon",
                children: (0, hA.jsx)(Nx.c, {
                  itemName: Im ? AU.d : DH.m,
                  amount: 0
                })
              }), (0, hA.jsxs)("div", {
                children: [(0, hA.jsx)("h2", {
                  id: "baf2WaterTitle",
                  children: Pm(Im ? "buildAFactory2Game:cryoTitle" : "buildAFactory2Game:waterTitle")
                }), Lm && (0, hA.jsx)("p", {
                  children: gD(Pm, Lm)
                })]
              })]
            }), (0, hA.jsx)(PD.f, {
              onClick: Bm
            })]
          }), Lm && Rm && (0, hA.jsxs)("div", {
            className: "Baf2WaterBody",
            children: [(0, hA.jsx)("div", {
              className: "Baf2WaterHead",
              children: (0, hA.jsx)(SD, {
                stored: Fm,
                cap: hm,
                netPerS: km,
                cryo: Im,
                rates: TD(Pm, Im, bm, am)
              })
            }), (0, hA.jsx)("div", {
              className: bx()("Baf2WaterThis", {
                Bad: Rm.bad
              }),
              children: Rm.text
            }), Lm.baf2WaterDriven && (0, hA.jsxs)("div", {
              className: "Baf2WaterDriven",
              children: [(0, hA.jsx)(Ix.d, {
                name: "bolt"
              }), Pm(Im ? "buildAFactory2Game:cryoDriven" : "buildAFactory2Game:waterDriven")]
            }), lm && (0, hA.jsx)("p", {
              className: "Baf2WaterNext",
              children: lm
            }), (0, hA.jsx)(OD, {
              message: Lm
            })]
          })]
        })
      })
    }

    function GD(mm) {
      let {
        requests: Hm,
        children: Um
      } = mm;
      return (0, hA.jsx)(sD.Provider, {
        value: Hm,
        children: (0, hA.jsx)("div", {
          style: {
            display: "contents"
          },
          onKeyDownCapture: mm => {
            mm.repeat && "Enter" === mm.key && (mm.preventDefault(), mm.stopPropagation())
          },
          children: Um
        })
      })
    }
    class wD {
      constructor() {
        this.pos = null, this.view = null, this.updates = 0, this.listeners = new Set
      }
      set(mm, Hm) {
        const Um = this.get(mm);
        Um && null === Hm.opLeftMs && null === Hm.fuelLeftMs && Hm.status === Um.status ? Hm = {
          ...Hm,
          opLeftMs: Um.opLeftMs,
          fuelLeftMs: Um.fuelLeftMs,
          burning: Um.burning
        } : this.updates++, this.pos = mm, this.view = Hm;
        for (const dm of this.listeners) dm()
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

    function YD(mm, Hm, Um, dm) {
      return "noFuel" === Hm && dm && !fH(qH[mm]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === Hm && !0 === (null === Um || void 0 === Um ? void 0 : Um.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === Hm && !0 === (null === Um || void 0 === Um ? void 0 : Um.waterUnpowered) ? "buildAFactory2Game:machineStatus_noWaterPower" : "noPower" === Hm && !0 === (null === Um || void 0 === Um ? void 0 : Um.powerShort) ? "buildAFactory2Game:machineStatus_noPowerShort" : "noPower" === Hm && !0 === (null === Um || void 0 === Um ? void 0 : Um.powerWait) ? "buildAFactory2Game:machineStatus_noPowerWait" : iD(Hm, Um) ? "buildAFactory2Game:machineStatus_noInputShort" : function(mm, Hm) {
        const Um = qH[mm];
        if ("noFuel" === Hm && void 0 !== Um.fuels) return fH(Um) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal";
        if (Um.mobFarm && ("noInput" === Hm || "badInput" === Hm)) return `buildAFactory2Game:machineStatus_${Hm}MobFarm`;
        if ("outputFull" === Hm && (void 0 !== Um.table || Um.recycles)) return "buildAFactory2Game:machineStatus_outputFullSkyTap";
        if ("notTaught" === Hm && uH(Um)) return "buildAFactory2Game:machineStatus_notTaughtSynth";
        if (void 0 !== Um.cryoMade && ("noInput" === Hm || "noOutlet" === Hm || "fluidFull" === Hm)) return `buildAFactory2Game:machineStatus_${Hm}Mixer`;
        return `buildAFactory2Game:machineStatus_${Hm}`
      }(mm, Hm)
    }

    function iD(mm, Hm) {
      return "noInput" === mm && null !== Hm && void 0 !== Hm && Hm.input && Hm.inputShort ? {
        input: Hm.input,
        short: Hm.inputShort
      } : null
    }

    function mB(mm) {
      return ax(mm) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== mm.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
    }

    function HB(mm) {
      const Hm = (0, ym.fd)(mm);
      return `Baf2Pane Baf2Pane${Hm.charAt(0).toUpperCase()}${Hm.slice(1)}`
    }

    function UB(mm, Hm) {
      const [Um, xm] = (0, dm.useState)((() => mm.get(Hm)));
      return (0, dm.useEffect)((() => {
        xm(mm.get(Hm));
        const Um = mm.subscribe((() => {
          xm(mm.get(Hm))
        }));
        return () => {
          Um(), mm.forget(Hm)
        }
      }), [mm, ...Hm]), Um
    }

    function dB(mm, Hm, Um, dm) {
      const xm = qH[mm],
        Am = Hm && xm.couplable ? nH(xm, Um) : xm,
        Dm = null !== dm && VH(Am) ? function(mm, Hm) {
          var Um;
          return null !== (Um = null !== Hm && VH(mm) ? YH[Hm] : void 0) && void 0 !== Um ? Um : mm.opMs
        }(Am, iH(dm)) : Am.opMs;
      return Dm === Am.opMs ? Am : {
        ...Am,
        opMs: Dm
      }
    }

    function xB(mm) {
      let {
        running: Hm,
        opMs: Um,
        opLeftMs: dm,
        updateCount: xm
      } = mm;
      return (0, hA.jsx)("div", {
        className: bx()("Baf2MachineProgress", {
          Running: Hm
        }),
        children: (0, hA.jsx)("div", {
          className: "Baf2MachineProgressFill",
          style: {
            animationDuration: Um / 1e3 + "s",
            animationDelay: null === dm ? void 0 : (dm - Um) / 1e3 + "s"
          }
        }, xm)
      })
    }

    function AB(mm) {
      let {
        running: Hm,
        leftMs: Um,
        periodMs: dm,
        updateCount: xm
      } = mm;
      const {
        t: Am
      } = (0, lx.I)(), Dm = Math.min(Math.max(null !== Um && void 0 !== Um ? Um : 0, 0), dm), Bm = Hm && Dm > 0, Pm = Am("buildAFactory2Game:machineBarFuel");
      return (0, hA.jsx)("div", {
        className: bx()("Baf2FuelBurn", {
          Draining: Bm
        }),
        role: "img",
        title: Pm,
        "aria-label": Pm,
        children: (0, hA.jsx)("div", {
          className: "Baf2FuelBurnFill",
          style: Bm ? {
            animationDuration: dm / 1e3 + "s",
            animationDelay: (Dm - dm) / 1e3 + "s"
          } : {
            transform: `scaleY(${Dm/dm})`
          }
        }, xm)
      })
    }

    function DB(mm, Hm, Um) {
      let [dm, xm] = Um;
      const Am = 1 !== dm ? Rx(Hm) : null;
      return {
        amount: dm,
        have: xm,
        item: mm(Am || (0, Vx.b)(Hm))
      }
    }

    function BB(mm) {
      return VH(mm) ? "buildAFactory2Game:machineBarMining" : WH(mm) ? "buildAFactory2Game:machineBarCutting" : void 0 !== mm.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
    }

    function PB(mm) {
      var Hm, Um, dm, xm, Am, Dm, Bm, Pm, Lm, Fm, hm, bm, am, km, Rm, lm, Im, Nm, sm;
      let {
        kind: pm,
        VA: Mm,
        store: Km,
        power: Qm,
        renderSlot: qm
      } = mm;
      const {
        t: cm
      } = (0, lx.I)(), Xm = UB(Km, Mm), tm = qH[pm], jm = null !== (Hm = null === Xm || void 0 === Xm ? void 0 : Xm.coupled) && void 0 !== Hm && Hm, Zm = null !== (Um = null === Xm || void 0 === Xm ? void 0 : Xm.couplerLevel) && void 0 !== Um ? Um : 1, Cm = dB(pm, jm, Zm, null !== (dm = null === Xm || void 0 === Xm || null === (xm = Xm.dug) || void 0 === xm ? void 0 : xm.item) && void 0 !== dm ? dm : null), nm = null !== (Am = null === Xm || void 0 === Xm ? void 0 : Xm.status) && void 0 !== Am ? Am : null, om = null !== (Dm = null === Xm || void 0 === Xm ? void 0 : Xm.power) && void 0 !== Dm ? Dm : null, zm = null !== (Bm = null === Xm || void 0 === Xm ? void 0 : Xm.opLeftMs) && void 0 !== Bm ? Bm : null, Jm = null !== (Pm = null === Xm || void 0 === Xm ? void 0 : Xm.dug) && void 0 !== Pm ? Pm : null, um = null !== Jm && VH(tm) ? YH[null !== (Lm = iH(Jm.item)) && void 0 !== Lm ? Lm : ""] : void 0, Tm = void 0 === um ? null : 6e4 / um, em = null !== (Fm = null === Xm || void 0 === Xm ? void 0 : Xm.powerCap) && void 0 !== Fm ? Fm : 4e3, Sm = null !== (hm = null === Xm || void 0 === Xm ? void 0 : Xm.tier) && void 0 !== hm ? hm : null, rm = void 0 !== Cm.powerMade, gm = null !== tm.fuelSlot ? qm(tm.fuelSlot) : null, ym = CH(tm), Em = !jm && !0 === (null === Xm || void 0 === Xm ? void 0 : Xm.fuelFed), Vm = !jm && !0 === (null === Xm || void 0 === Xm ? void 0 : Xm.fuelFeeds), Wm = null !== tm.fuelSlot && !jm, Om = null !== (bm = null === Xm || void 0 === Xm ? void 0 : Xm.fuelLeftMs) && void 0 !== bm ? bm : null, fm = function(mm, Hm, Um) {
        var dm;
        const xm = null === Hm ? void 0 : GH[Hm];
        return Math.max(null !== (dm = null !== xm && void 0 !== xm ? xm : Um) && void 0 !== dm ? dm : 0, mm.opMs)
      }(Cm, null !== (am = null === Xm || void 0 === Xm ? void 0 : Xm.burning) && void 0 !== am ? am : null, Om), Gm = null !== (km = null === Xm || void 0 === Xm ? void 0 : Xm.fuelKeep) && void 0 !== km ? km : null, wm = null === nm ? null : YD(pm, nm, Xm, Em), Ym = null === nm ? null : iD(nm, Xm);
      return (0, hA.jsxs)("div", {
        className: "Baf2MachinePane",
        children: [(0, hA.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, hA.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: cm((0, Vx.b)(pm))
          }), Jm && (0, hA.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [cm("Tree Cutter" === pm ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, hA.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, hA.jsx)(Nx.c, {
                itemName: Jm.item,
                amount: 0
              })
            }), (0, hA.jsx)(sx.d, {
              text: Jm.name
            })]
          }), null !== Tm && (0, hA.jsx)("div", {
            className: "Baf2MachineDugNote SmallTextLight",
            children: cm("buildAFactory2Game:machineDigsFixed", {
              perMin: String(Tm)
            })
          }), (null === Xm || void 0 === Xm ? void 0 : Xm.field) && (0, hA.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [(0, hA.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, hA.jsx)(Nx.c, {
                itemName: "Wheat",
                amount: 0
              })
            }), cm("buildAFactory2Game:machineField", {
              planted: String(Xm.field[0]),
              ripe: String(Xm.field[1])
            })]
          }), (0, hA.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, hA.jsxs)("div", {
              className: bx()("Baf2MachineColumn", {
                Baf2Burns: Wm
              }),
              children: [null !== Cm.inputSlot && (0, hA.jsxs)("div", {
                className: "Baf2MachineSlot",
                children: [(0, hA.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: cm(mB(Cm))
                }), qm(Cm.inputSlot)]
              }), null !== tm.fuelSlot && !jm && (0, hA.jsxs)("div", {
                className: bx()("Baf2MachineSlot", {
                  Baf2FuelFed: Em
                }),
                children: [(0, hA.jsxs)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: [Em && (0, hA.jsx)(Ix.d, {
                    name: "fire"
                  }), cm("buildAFactory2Game:machineFuel")]
                }), (0, hA.jsxs)("div", {
                  className: "Baf2FuelSlot",
                  children: [(0, hA.jsx)(AB, {
                    running: "running" === nm,
                    leftMs: Om,
                    periodMs: fm,
                    updateCount: Km.updateCount
                  }), gm]
                })]
              }), null !== tm.fuelSlot && jm && (0, hA.jsxs)("div", {
                className: "Baf2MachineSlot Baf2FuelNotNeeded",
                children: [(0, hA.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: cm("buildAFactory2Game:machineFuel")
                }), (0, hA.jsx)("div", {
                  className: "Baf2FuelNotNeededBox",
                  role: "img",
                  title: cm("buildAFactory2Game:upgradeFuelNotNeeded"),
                  "aria-label": cm("buildAFactory2Game:upgradeFuelNotNeeded"),
                  children: (0, hA.jsx)(Ix.d, {
                    name: "bolt"
                  })
                })]
              })]
            }), (0, hA.jsxs)("div", {
              className: "Baf2MachineMeter",
              children: [(0, hA.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: cm(BB(Cm))
              }), (0, hA.jsx)(xB, {
                running: "running" === nm,
                opMs: Cm.opMs,
                opLeftMs: zm,
                updateCount: Km.updateCount
              })]
            }), Cm.outputSlots.length > 0 && (0, hA.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, hA.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: cm("buildAFactory2Game:machineOutput")
              }), (0, hA.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: Cm.outputSlots.map((mm => (0, hA.jsx)("div", {
                  children: qm(mm)
                }, mm)))
              })]
            }), null !== om && rm && (0, hA.jsx)("div", {
              className: "Baf2MachinePowerStore",
              children: (0, hA.jsx)("div", {
                style: {
                  height: 100 * om / em + "%"
                }
              })
            })]
          }), Wm && null !== Gm && (0, hA.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, hA.jsx)(Ix.d, {
              name: "arrows-rotate"
            }), cm(WH(Cm) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
              amount: String(Gm)
            })]
          }), (Em || Vm) && (0, hA.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, hA.jsx)(Ix.d, {
              name: "fire"
            }), cm(Em ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
          }), tm.couplable && (0, hA.jsx)(jD, {
            kind: pm,
            tier: Sm,
            coupled: jm,
            level: Zm,
            slot: ym === tm.fuelSlot ? gm : null !== ym ? qm(ym) : null
          }), null !== om && !rm && !0 === (null === Xm || void 0 === Xm ? void 0 : Xm.reactorPowered) && (0, hA.jsx)("div", {
            className: "Baf2PowerStrip SmallTextBold",
            children: cm("buildAFactory2Game:machineReactorPowered")
          }), null !== om && !rm && !0 !== (null === Xm || void 0 === Xm ? void 0 : Xm.reactorPowered) && (0, hA.jsx)(RD, {
            stored: om,
            cap: em,
            rates: null !== (Rm = null === Xm || void 0 === Xm ? void 0 : Xm.powerRates) && void 0 !== Rm ? Rm : null
          }), (null === Xm || void 0 === Xm ? void 0 : Xm.water) && (0, hA.jsx)(rD, {
            water: Xm.water,
            at: Mm,
            side: Xm.cryo ? "waterIn" : null
          }), (null === Xm || void 0 === Xm ? void 0 : Xm.cryo) && (0, hA.jsx)(rD, {
            water: Xm.cryo,
            at: Mm,
            side: "cryoOut"
          }), null !== Xm && void 0 !== Xm && Xm.inertCoupler ? (0, hA.jsx)("div", {
            className: "Baf2MachineStatus Stalled SmallTextBold",
            children: cm("buildAFactory2Game:machineStatus_couplerOff", {
              item: (0, Vx.c)(cm, Xm.inertCoupler)
            })
          }) : null !== wm && (0, hA.jsx)("div", {
            className: bx()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== nm
            }),
            children: cm(wm, Ym ? DB(cm, Ym.input, Ym.short) : void 0)
          })]
        }), (0, hA.jsxs)("div", {
          className: bx()("Baf2MachineSide", {
            Baf2SynthSide: uH(tm)
          }),
          children: [uH(tm) && (0, hA.jsx)(XD, {
            VA: Mm,
            taught: null !== (lm = null === Xm || void 0 === Xm ? void 0 : Xm.taught) && void 0 !== lm ? lm : null
          }, Mm.join(",")), rm && (0, hA.jsx)(ID, {
            kind: pm,
            def: Cm,
            VA: Mm,
            power: Qm,
            stored: null !== om && void 0 !== om ? om : 0,
            cap: em
          }), im(tm) && (0, hA.jsx)(qD, {
            VA: Mm,
            input: null !== (Im = null === Xm || void 0 === Xm ? void 0 : Xm.input) && void 0 !== Im ? Im : null,
            drops: null !== (Nm = null === Xm || void 0 === Xm ? void 0 : Xm.farm) && void 0 !== Nm ? Nm : null,
            seconds: String(Cm.opMs / 1e3)
          }), !rm && !im(tm) && !uH(tm) && (0, hA.jsx)(gA, {
            kind: pm,
            def: Cm,
            input: null !== (sm = null === Xm || void 0 === Xm ? void 0 : Xm.input) && void 0 !== sm ? sm : null,
            tier: null !== Sm && void 0 !== Sm ? Sm : 1,
            noSeeds: !0 === (null === Xm || void 0 === Xm ? void 0 : Xm.noSeeds)
          })]
        })]
      })
    }

    function LB(mm, Hm, Um, dm) {
      var xm;
      const Am = qH[mm],
        Dm = [Am.inputSlot, Am.fuelSlot, ...null !== (xm = Am.inputSlots) && void 0 !== xm ? xm : []].filter((mm => null !== mm));
      return {
        render: xm => {
          let {
            VA: Am,
            renderSlot: Dm
          } = xm;
          return (0, hA.jsx)(GD, {
            requests: dm,
            children: (0, hA.jsx)(PB, {
              kind: mm,
              VA: Am,
              store: Hm,
              power: Um,
              renderSlot: Dm
            })
          })
        },
        quickMoveRange: Dm.length > 0 ? [Math.min(...Dm), Math.max(...Dm) + 1] : [0, 0],
        className: HB(mm)
      }
    }
    const FB = "Assembler";

    function hB(mm) {
      var Hm, Um, dm, xm, Am, Dm, Bm, Pm, Lm;
      let {
        VA: Fm,
        store: hm,
        renderSlot: bm
      } = mm;
      const {
        t: am
      } = (0, lx.I)(), km = UB(hm, Fm), Rm = null !== (Hm = null === km || void 0 === km ? void 0 : km.tier) && void 0 !== Hm ? Hm : 1, lm = null !== (Um = null === km || void 0 === km ? void 0 : km.taught) && void 0 !== Um ? Um : null, Im = rH(FB, {
        coupled: !1,
        taught: lm
      }), Nm = null !== (dm = Im.bench) && void 0 !== dm ? dm : null, sm = null !== (xm = null === km || void 0 === km ? void 0 : km.status) && void 0 !== xm ? xm : null, pm = null !== (Am = null === km || void 0 === km ? void 0 : km.power) && void 0 !== Am ? Am : null, Mm = null !== (Dm = null === km || void 0 === km ? void 0 : km.powerCap) && void 0 !== Dm ? Dm : 4e3;
      return (0, hA.jsxs)("div", {
        className: "Baf2MachinePane Baf2BenchPane",
        children: [(0, hA.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, hA.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: am((0, Vx.b)(FB))
          }), Nm && (0, hA.jsxs)("div", {
            className: "Baf2BenchMakes SmallTextBold",
            children: [am("buildAFactory2Game:benchMakes"), (0, hA.jsx)("span", {
              className: "Baf2BenchMakesIcon",
              children: (0, hA.jsx)(Nx.c, {
                itemName: Nm.output,
                amount: 0
              })
            }), (null === km || void 0 === km ? void 0 : km.taughtName) && (0, hA.jsx)(sx.d, {
              text: km.taughtName
            }), Nm.outputAmount > 1 && (0, hA.jsxs)("span", {
              children: ["\xd7", Nm.outputAmount]
            })]
          }), !Nm && (0, hA.jsx)("div", {
            className: "Baf2BenchMakes Untaught SmallTextBold",
            children: am("buildAFactory2Game:benchTeachHint")
          }), (0, hA.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, hA.jsx)("div", {
              className: "Baf2BenchInputs",
              children: (null !== (Bm = Im.inputSlots) && void 0 !== Bm ? Bm : []).map(((mm, Hm) => {
                const Um = null === Nm || void 0 === Nm ? void 0 : Nm.inputs[Hm];
                return (0, hA.jsxs)("div", {
                  className: bx()("Baf2BenchInput", {
                    Spare: !Um
                  }),
                  children: [(0, hA.jsxs)("div", {
                    className: "Baf2BenchSlot",
                    children: [bm(mm), Um && (0, hA.jsx)("div", {
                      className: "Baf2BenchGhost",
                      children: (0, hA.jsx)(Nx.c, {
                        itemName: Um.item,
                        amount: 0
                      })
                    })]
                  }), (0, hA.jsx)("div", {
                    className: "Baf2BenchNeed SmallTextLight",
                    children: Um ? `\xd7${Um.amount}` : "\xa0"
                  })]
                }, mm)
              }))
            }), (0, hA.jsx)(xB, {
              running: "running" === sm,
              opMs: Im.opMs,
              opLeftMs: null !== (Pm = null === km || void 0 === km ? void 0 : km.opLeftMs) && void 0 !== Pm ? Pm : null,
              updateCount: hm.updateCount
            }), (0, hA.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, hA.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: am("buildAFactory2Game:machineOutput")
              }), (0, hA.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: Im.outputSlots.map((mm => (0, hA.jsx)("div", {
                  children: bm(mm)
                }, mm)))
              })]
            })]
          }), null !== pm && (0, hA.jsx)(RD, {
            stored: pm,
            cap: Mm,
            rates: null !== (Lm = null === km || void 0 === km ? void 0 : km.powerRates) && void 0 !== Lm ? Lm : null
          }), null !== sm && (0, hA.jsx)("div", {
            className: bx()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== sm
            }),
            children: am(YD(FB, sm, km, !1))
          }), Nm && Nm.inputs.length > 1 && (0, hA.jsx)("div", {
            className: "Baf2BenchTip SmallTextLight",
            children: am("buildAFactory2Game:benchOneBeltEach")
          })]
        }), (0, hA.jsxs)("div", {
          className: "Baf2MachineSide",
          children: [(0, hA.jsx)(EA, {
            taught: lm,
            tier: Rm
          }), Nm && (0, hA.jsx)("div", {
            className: "Baf2BenchTeachTip SmallTextLight",
            children: am("buildAFactory2Game:benchTeachHint")
          })]
        })]
      })
    }

    function bB(mm) {
      var Hm;
      const Um = null !== (Hm = qH[FB].inputSlots) && void 0 !== Hm ? Hm : [];
      return {
        render: Hm => {
          let {
            VA: Um,
            renderSlot: dm
          } = Hm;
          return (0, hA.jsx)(hB, {
            VA: Um,
            store: mm,
            renderSlot: dm
          })
        },
        quickMoveRange: [Math.min(...Um), Math.max(...Um) + 1],
        className: HB(FB)
      }
    }
    var aB = Um(92),
      kB = Um(1376),
      RB = Um(4714);
    const lB = 600,
      IB = .5,
      NB = 4,
      sB = 1200,
      pB = 140,
      MB = 100,
      KB = 32,
      QB = 16,
      qB = 100.5,
      cB = 90,
      vB = 1.5,
      XB = 50;

    function tB(mm) {
      switch (MU(mm)) {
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
    const jB = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function ZB(mm) {
      const Hm = Math.ceil(60 * mm / MB);
      return {
        fuel: Math.max(KB, Hm),
        waste: Math.max(QB, Hm)
      }
    }

    function CB(mm, Hm, Um) {
      const [dm, xm, Am] = [mm - 2, Hm - 2, Um - 2];
      return 2 * (dm * xm + xm * Am + Am * dm) * pB
    }

    function nB(mm, Hm, Um) {
      return Math.max(0, mm - 2) * Math.max(0, Hm - 2) * Math.max(0, Um - 2)
    }

    function oB(mm, Hm) {
      const [Um, dm, xm] = mm, Am = Um * dm * xm, Dm = new Float32Array(Am);
      let Bm = 0,
        Pm = 0,
        Lm = 0,
        Fm = 0,
        hm = 0;
      const bm = (mm, Am, Dm) => mm < 0 || mm >= Um || Am < 0 || Am >= dm || Dm < 0 || Dm >= xm ? 0 : Hm[(Am * xm + Dm) * Um + mm];
      for (let lm = 0; lm < dm; lm++)
        for (let mm = 0; mm < xm; mm++)
          for (let dm = 0; dm < Um; dm++) {
            const Am = (lm * xm + mm) * Um + dm,
              am = Hm[Am];
            if (1 === am) {
              Bm++;
              let Hm = 0;
              for (const [Um, xm, Am] of jB) {
                const Dm = bm(dm + Um, lm + xm, mm + Am);
                1 !== Dm && 2 !== Dm || Hm++
              }
              Dm[Am] = lB * (1 + IB * Math.min(Hm, NB)), Fm += Dm[Am]
            } else if (2 === am) Pm++;
            else if (3 === am) {
              Lm++;
              jB.some((Hm => {
                let [Um, xm, Am] = Hm;
                return 1 === bm(dm + Um, lm + xm, mm + Am)
              })) && (hm += sB)
            }
          }
      const am = CB(Um + 2, dm + 2, xm + 2),
        km = Math.min(Fm, hm, am),
        Rm = Bm > 0 ? Fm * MB / Bm : 0;
      return {
        rods: Bm,
        graphite: Pm,
        channels: Lm,
        fuelHeat: Fm,
        cooling: hm,
        size: am,
        max: km,
        vol: Am,
        powerPerUnit: Rm,
        pelletsPerMin: Rm > 0 ? km / Rm * 60 : 0,
        waterPerS: km * DH.r,
        rodHeat: Dm
      }
    }
    const zB = 0,
      JB = 1,
      uB = 6,
      TB = 7,
      eB = 8;

    function SB(mm, Hm) {
      const [Um, dm, xm] = mm, Am = new Uint8Array(Um * dm * xm), Dm = (mm, Am, Dm) => mm < 0 || mm >= Um || Am < 0 || Am >= dm || Dm < 0 || Dm >= xm ? 0 : Hm[(Am * xm + Dm) * Um + mm];
      for (let Bm = 0; Bm < dm; Bm++)
        for (let mm = 0; mm < xm; mm++)
          for (let dm = 0; dm < Um; dm++) {
            const Pm = (Bm * xm + mm) * Um + dm,
              Lm = Hm[Pm];
            if (1 === Lm) {
              let Hm = 0;
              for (const [Um, xm, Am] of jB) {
                const Pm = Dm(dm + Um, Bm + xm, mm + Am);
                Hm += 1 === Pm || 2 === Pm ? 1 : 0
              }
              Am[Pm] = JB + Math.min(Hm, NB)
            } else if (3 === Lm) {
              const Hm = jB.some((Hm => {
                let [Um, xm, Am] = Hm;
                return 1 === Dm(dm + Um, Bm + xm, mm + Am)
              }));
              Am[Pm] = Hm ? uB : TB
            } else 2 === Lm && (Am[Pm] = eB)
          }
      return Am
    }

    function rB(mm) {
      return mm.fuelHeat <= mm.cooling && mm.fuelHeat <= mm.size ? "fuel" : mm.cooling <= mm.size ? "cooling" : "size"
    }
    const gB = cB;

    function yB(mm, Hm, Um) {
      return Math.round(mm * Hm * Um * 25e3 * (1 + .25 * (Math.min(mm, Hm, Um) - 2)))
    }

    function EB(mm) {
      return Math.max(0, Math.min(DH.h, mm))
    }

    function VB(mm, Hm, Um) {
      const dm = Hm * EB(Um);
      return mm <= 0 ? 0 : dm > 0 ? Math.min(200, 100 * mm / dm) : 200
    }

    function WB(mm, Hm) {
      const Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? vB : 1;
      return Math.min(mm.fuelHeat * Um, mm.cooling * EB(Hm), mm.size * Um)
    }

    function OB(mm) {
      return 2 + mm / 10
    }
    const fB = "buildAFactory2Game:";

    function GB(mm) {
      var Hm;
      return null !== (Hm = mm.baf2RxMood) && void 0 !== Hm ? Hm : function(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "off";
        const Um = [
          ["calm", 50],
          ["warm", gB],
          ["hot", qB]
        ];
        for (const [dm, xm] of Um)
          if (mm < xm + (dm === Hm ? 3 : 0)) return dm;
        return "alarm"
      }(mm.baf2RxHeat)
    }
    const wB = 120;

    function YB(mm) {
      const Hm = mm.baf2RxState;
      if ("running" === Hm && mm.baf2RxHeat > qB) return {
        label: `${fB}rxState_tooHot`,
        tone: "bad",
        fix: `${fB}rxFix_tooHot`
      };
      switch (Hm) {
        case "running":
          return {
            label: `${fB}rxState_running`, tone: "good", fix: null
          };
        case "idle":
          return {
            label: `${fB}rxState_idle`, tone: "off", fix: `${fB}rxFix_idle`
          };
        case "scram":
          return {
            label: `${fB}rxState_scram`, tone: "off", fix: mm.baf2RxHeat < XB ? `${fB}rxFix_scramCool` : `${fB}rxFix_scram`
          };
        case "paused":
        case "unformed":
          return {
            label: `${fB}rxState_${Hm}`, tone: "off", fix: `${fB}rxFix_${Hm}`
          };
        case "melted":
          return {
            label: `${fB}rxState_melted`, tone: "bad", fix: `${fB}rxFix_melted`
          };
        default:
          return {
            label: `${fB}rxState_${Hm}`, tone: "warn", fix: `${fB}rxFix_${Hm}`
          }
      }
    }

    function iB(mm) {
      const [Hm, Um, dm] = mm.baf2RxStats;
      return {
        fuelHeat: Hm,
        cooling: Um * (mm.baf2RxCryo ? Math.max(1, EB(mm.baf2RxWater / 100)) : 1),
        size: dm
      }
    }

    function mP(mm) {
      var Hm;
      const Um = "idle" === mm.baf2RxState || "running" === mm.baf2RxState && mm.baf2RxHeat <= qB || "scram" === mm.baf2RxState && mm.baf2RxHeat < XB;
      if (0 === (mm.baf2RxFlags & gm) || !mm.baf2RxFormed || !Um) return null;
      const {
        fuelHeat: dm,
        cooling: xm,
        size: Am
      } = iB(mm), Dm = Math.min(dm, xm, Am), Bm = rB({
        fuelHeat: dm,
        cooling: xm,
        size: Am
      }), Pm = "cooling" === Bm && !0 === mm.baf2RxCryoOpen && !mm.baf2RxCryo, Lm = null !== (Hm = mm.baf2RxCells) && void 0 !== Hm ? Hm : "", Fm = ("fuel" === Bm || "cooling" === Bm && !0 === mm.baf2RxCryo) && Lm.length > 0 && !Lm.includes(String(0)), hm = Pm ? "Cryo" : "scram" === mm.baf2RxState ? "Off" : "";
      return Dm < 12e3 ? {
        key: `${fB}rxGrow_${Fm?"full":Bm}${hm}`,
        amount: Dm
      } : null
    }

    function HP(mm, Hm) {
      return mm[0] === Hm[0] && mm[1] === Hm[1] && mm[2] === Hm[2]
    }

    function UP(mm) {
      return [...mm].sort(((mm, Hm) => Number(Hm[2] < Hm[1]) - Number(mm[2] < mm[1])))
    }

    function dP(mm, Hm) {
      return Hm.some((Hm => {
        let [Um, dm] = Hm;
        return !(dm <= 0) && ["edge", "cap", "wall", "inside"].some((Hm => Um === GU(mm, Hm)))
      }))
    }

    function xP(mm, Hm, Um) {
      const dm = mm.baf2RxFuel - mm.baf2RxPu > 0 ? Um : 0;
      return {
        full: mm.baf2RxWaste > Hm - 3,
        fullInS: dm > 0 ? Math.max(0, Hm - mm.baf2RxWaste) / dm : null
      }
    }
    const AP = {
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

    function DP(mm) {
      return BP[mm]
    }
    const BP = {
      "Reactor Frame": "frame",
      "Reactor Glass": "casing",
      "Battery Cell": "cell",
      "Fuel Rod": "rod",
      "Coolant Channel": "channel",
      "Graphite Block": "graphite"
    };

    function PP(mm) {
      let [Hm, Um, dm] = mm;
      return Math.ceil(CB(Hm, Um, dm) * DH.r)
    }

    function LP(mm, Hm) {
      return "battery" === mm ? Hm[0] * Hm[1] * Hm[2] : function(mm) {
        let [Hm, Um, dm] = mm;
        return Hm * Um * dm - Math.max(0, Hm - 2) * Math.max(0, Um - 2) * Math.max(0, dm - 2)
      }(Hm) - 1
    }

    function FP(mm) {
      const Hm = Math.max(0, mm);
      if (Hm < 10) return String(Math.round(10 * Hm) / 10);
      if (Hm < 1e4) return Math.round(Hm).toLocaleString("en-US");
      if (Hm < 1e6) return `${Hm<1e5?(Math.floor(Hm/100)/10).toFixed(1):Math.floor(Hm/1e3)}k`;
      const Um = Hm / 1e6;
      return `${Um<10?(Math.floor(100*Um)/100).toFixed(2):Um<100?(Math.floor(10*Um)/10).toFixed(1):Math.floor(Um)}M`
    }

    function hP(mm) {
      return mm <= 0 ? "0" : mm >= 10 ? String(Math.round(mm)) : mm.toFixed(mm >= 1 ? 1 : 2)
    }

    function bP(mm) {
      const Hm = gU(mm, 0),
        Um = gU(mm, TU(mm) - 1);
      return {
        lo: [Math.min(Hm[0], Um[0]), Math.min(Hm[1], Um[1]), Math.min(Hm[2], Um[2])],
        hi: [Math.max(Hm[0], Um[0]) + 1, Math.max(Hm[1], Um[1]) + 1, Math.max(Hm[2], Um[2]) + 1]
      }
    }
    const aP = "buildAFactory2Game:",
      kP = [`${aP}colNorth`, `${aP}colEast`, `${aP}colSouth`, `${aP}colWest`];

    function RP(mm) {
      return function(mm) {
        if (!Number.isFinite(mm)) return "";
        const Hm = Math.max(1, Math.round(mm));
        if (Hm < 60) return `${Hm}s`;
        const Um = Hm % 60;
        return 0 === Um ? Hm / 60 + "m" : `${Math.floor(Hm/60)}m ${Um}s`
      }(function(mm) {
        const Hm = wU.FOCUS_BY_LASERS[Math.max(0, Math.min(4, mm))];
        return Hm > 0 ? wU.NOVA_FOCUS / Hm : 1 / 0
      }(mm))
    }

    function lP(mm) {
      const Hm = Math.abs(Math.round(mm));
      return Hm < 1e3 ? Math.round(mm).toLocaleString("en-US") : Hm < 1e6 ? `${Hm<1e5?(mm/1e3).toFixed(1).replace(/\.0$/,""):Math.round(mm/1e3)}k` : `${(mm/1e6).toFixed(Hm<1e7?2:1).replace(/\.?0+$/,"")}M`
    }

    function IP(mm, Hm, Um) {
      if (dd(Hm) >= 0) {
        const Hm = function(mm, Hm) {
          return mm.find((mm => {
            let {
              focus: Um
            } = mm;
            return Um[0] === Hm[0] && Um[2] === Hm[2] && (Hm[1] === Um[1] || Hm[1] === Um[1] - 1)
          }))
        }(mm, Um);
        if (!Hm) return null;
        const xm = function(mm) {
          let Hm = 0,
            Um = 0;
          for (let dm = 0; dm < 4; dm++) Hm += mm.laser[dm] ? 1 : 0, Um += mm.live[dm] ? 1 : 0;
          return {
            lasers: Hm,
            live: Um,
            focusPerS: wU.FOCUS_BY_LASERS[Um],
            drawPerS: wU.LASER_DRAW * Um
          }
        }({
          laser: Hm.lasers,
          live: Hm.live
        });
        if (0 === xm.lasers || "noLasers" === Hm.state) return {
          key: `${aP}lookColNoLasers`
        };
        if (0 === xm.live) return {
          key: `${aP}lookColOff_blocked`
        };
        if (!(Hm.on && xm.live > 0) && ("running" !== (dm = Hm.state) && "slowed" !== dm)) return {
          key: `${aP}lookColOff_${Hm.state}`
        };
        if (xm.live < xm.lasers) return {
          key: `${aP}lookColLasersSome`,
          params: {
            lasers: String(xm.lasers),
            live: String(xm.live)
          }
        };
        const Am = Hm.open.filter(Boolean).length;
        return Am < 4 ? {
          key: `${aP}lookColLasersSpots`,
          params: {
            live: String(xm.live),
            spots: String(Am),
            time: RP(xm.live)
          }
        } : {
          key: `${aP}lookColLasers`,
          params: {
            live: String(xm.live),
            time: RP(xm.live)
          }
        }
      }
      var dm;
      if (!xd(Hm)) return null;
      const xm = function(mm, Hm) {
        for (const Um of mm) {
          const mm = Pd(Um.focus, [Hm[0], Hm[1], Hm[2]]);
          if (mm && mm.EB === wU.LASER_D && Um.lasers[mm.dir]) return {
            entry: Um,
            dir: mm.dir
          }
        }
        return null
      }(mm, Um);
      if (!xm) return {
        key: `${aP}lookLaserNoCollider`
      };
      const {
        entry: Am,
        dir: Dm
      } = xm;
      return Am.open[Dm] ? Am.live[Dm] ? {
        key: Am.on ? `${aP}lookLaserFiring` : `${aP}lookLaserReady`
      } : {
        key: `${aP}lookLaserBlocked`
      } : {
        key: `${aP}lookLaserClosed`
      }
    }

    function NP(mm, Hm) {
      const Um = [];
      for (let dm = 1; dm < wU.LASER_D; dm++) mm & 1 << Hm * (wU.LASER_D - 1) + dm - 1 && Um.push(dm);
      return Um
    }
    const sP = {
      firing: `${aP}colSlotFiring`,
      ready: `${aP}colSlotReady`,
      blocked: `${aP}colSlotBlocked`,
      empty: `${aP}colSlotEmpty`,
      closed: `${aP}colSlotClosed`
    };

    function pP(mm, Hm, Um, dm) {
      let xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const Am = FH(mm),
        Dm = FH(Hm),
        Bm = FH(Um),
        Pm = Bm.filter(Boolean).length,
        Lm = Am.filter(Boolean).length,
        Fm = [0, 1, 2, 3].map((mm => Dm[mm] ? Am[mm] ? Bm[mm] ? dm ? "firing" : "ready" : "blocked" : (mm => NP(xm, mm).length > 0)(mm) ? "blocked" : "empty" : "closed")),
        hm = Fm.indexOf("blocked"),
        bm = hm < 0 && Lm > 0 ? Fm.indexOf("empty") : -1;
      return Fm.map(((mm, Hm) => {
        const Um = Hm === hm ? {
          key: `${aP}colSlotClear`
        } : Hm === bm ? {
          key: `${aP}colSlotAdd`,
          params: {
            time: RP(Math.min(4, Pm + 1))
          }
        } : null;
        return {
          dir: Hm,
          tone: mm,
          title: {
            key: "blocked" !== mm || Am[Hm] ? sP[mm] : `${aP}colSlotGap`,
            keys: {
              dir: kP[Hm]
            }
          },
          hint: Um
        }
      }))
    }

    function MP(mm) {
      var Hm;
      return "noPower" === mm.baf2ColState && mm.baf2ColRxState ? YB({
        baf2RxState: mm.baf2ColRxState,
        baf2RxFlags: 0,
        baf2RxHeat: null !== (Hm = mm.baf2ColRxHeat) && void 0 !== Hm ? Hm : 0
      }) : null
    }

    function KP(mm) {
      const Hm = FH(mm.baf2ColSpots).filter(Boolean).length,
        Um = FH(mm.baf2ColLive);
      let dm = 0,
        xm = 0;
      return FH(mm.baf2ColLasers).forEach(((mm, Hm) => {
        mm && (dm++, xm += Um[Hm] ? 0 : 1)
      })), xm > 0 ? {
        key: `${aP}colSubSome`,
        params: {
          blocked: String(xm),
          lasers: String(dm)
        }
      } : Hm < 4 ? {
        key: `${aP}colSubSpots`,
        params: {
          lasers: String(dm),
          spots: String(Hm)
        }
      } : {
        key: `${aP}colSub`,
        params: {
          lasers: String(dm)
        }
      }
    }

    function QP(mm) {
      const Hm = MP(mm);
      if ("idle" === mm.baf2ColRxState && Hm) return {
        key: `${aP}colState_noPowerIdle`
      };
      if (Hm) return {
        key: `${aP}colState_noPowerReactor`,
        keys: {
          state: Hm.label
        }
      };
      if ("noInput" !== mm.baf2ColState) return {
        key: `${aP}colState_${mm.baf2ColState}`
      };
      const Um = String(Math.max(0, wU.NOVA_SA - mm.baf2ColSa)),
        dm = String(Math.max(0, wU.NOVA_GD - mm.baf2ColGd));
      return "0" !== Um && "0" !== dm ? {
        key: `${aP}colState_noInput`,
        params: {
          sa: Um,
          gd: dm
        }
      } : "0" !== Um ? {
        key: `${aP}colState_noStarAlloy`,
        params: {
          sa: Um
        }
      } : "0" !== dm ? {
        key: `${aP}colState_noGlowDust`,
        params: {
          gd: dm
        }
      } : {
        key: `${aP}colState_running`
      }
    }

    function qP(mm) {
      return mm.baf2ColP < 0 ? `${aP}colNext` : function(mm) {
        const Hm = mm.baf2ColState;
        return mm.baf2ColP >= 0 && ("blocked" === Hm || "noLasers" === Hm || "noPower" === Hm)
      }(mm) ? `${aP}colStalled` : null === cP(mm) ? `${aP}colMaking` : `${aP}colNovaIn`
    }

    function cP(mm) {
      if (mm.baf2ColP < 0 || mm.baf2ColWant <= 0) return null;
      const Hm = mm.baf2ColFocusPerS * Math.min(1, mm.baf2ColDraw / mm.baf2ColWant);
      return Hm > 0 ? Math.max(0, wU.NOVA_FOCUS - mm.baf2ColP) / Hm : null
    }

    function vP(mm, Hm) {
      const Um = [];
      for (let dm = 1; dm <= 3; dm++) {
        const xm = [mm[0], mm[1] - dm, mm[2]];
        if (!Hm(xm)) return Um;
        Um.push(xm)
      }
      return []
    }

    function XP(mm, Hm) {
      const Um = {
        free: [],
        blocked: [],
        gaps: [],
        supports: []
      };
      for (let dm = 0; dm < 4; dm++) {
        const xm = dm,
          Am = Bd(mm.focus, xm, wU.LASER_D);
        if (mm.lasers[dm] || !mm.open[dm] || !Hm(Am)) continue;
        const Dm = [];
        for (let Um = 1; Um < wU.LASER_D; Um++) {
          const dm = Bd(mm.focus, xm, Um);
          Hm(dm) || Dm.push(dm)
        }
        Um.supports.push(...vP(Am, Hm)), 0 === Dm.length ? Um.free.push(Am) : (Um.blocked.push(Am), Um.gaps.push(...Dm))
      }
      return Um
    }
    const tP = wU.LASER_D - .25,
      jP = 4,
      ZP = 2,
      CP = 16;
    const nP = {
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
        blendMode: RB.d.Standard,
        soft: !0
      },
      oP = {
        green: nP,
        pink: {
          ...nP,
          colours: [
            [255, 60, 170],
            [225, 30, 120]
          ],
          alpha: .95
        }
      };

    function zP(mm, Hm) {
      const Um = {
        ...Hm.params
      };
      for (const [xm, Am] of Object.entries(null !== (dm = Hm.keys) && void 0 !== dm ? dm : {})) {
        var dm;
        Um[xm] = mm(Am)
      }
      return Um
    }
    const JP = "buildAFactory2Game:",
      uP = 2 * wU.LASER_D + 1,
      TP = wU.LASER_D;

    function eP(mm) {
      return mm(`${JP}colFocusTip`, {
        need: lP(wU.NOVA_FOCUS)
      })
    }

    function SP(mm, Hm) {
      return mm(Hm.key, zP(mm, Hm))
    }

    function rP(mm) {
      const Hm = mm.getStatus();
      return {
        status: Hm,
        entry: Hm ? mm.entryAtRoot(Hm.baf2ColAt) : void 0
      }
    }

    function gP(mm, Hm) {
      return {
        left: 100 * (TP + mm) / uP + "%",
        top: 100 * (TP + Hm) / uP + "%"
      }
    }

    function yP(mm) {
      let {
        status: Hm,
        entry: Um
      } = mm;
      const dm = FH(Hm.baf2ColLasers),
        xm = FH(Hm.baf2ColSpots),
        Am = FH(Hm.baf2ColLive),
        Dm = !0 === (null === Um || void 0 === Um ? void 0 : Um.on),
        Bm = wU.LASER_D,
        Pm = [];
      for (let am = 0; am < 4; am++) {
        const [mm, , Hm] = Dd[am];
        if (Am[am]) {
          const Um = 100 * (Bm - 1) / uP,
            dm = mm + Hm > 0 ? 100 * (TP + 1) / uP : 100 * (TP - (Bm - 1)) / uP,
            xm = 100 * (TP + .35) / uP,
            Am = 30 / uP,
            Lm = 0 !== mm ? {
              left: `${dm}%`,
              width: `${Um}%`,
              top: `${xm}%`,
              height: `${Am}%`
            } : {
              top: `${dm}%`,
              height: `${Um}%`,
              left: `${xm}%`,
              width: `${Am}%`
            };
          Pm.push((0, hA.jsx)("i", {
            className: bx()("Baf2ColDiagramBeam", {
              Off: !Dm
            }),
            style: Lm
          }, `beam${am}`))
        }
        const Um = dm[am] ? "Baf2ColDiagramLaser" : xm[am] ? "Baf2ColDiagramGhost" : "Baf2ColDiagramClosed";
        Pm.push((0, hA.jsx)("i", {
          className: Um,
          style: gP(mm * Bm, Hm * Bm)
        }, `spot${am}`))
      }
      for (let am = 0; am < 4; am++) {
        if (dm[am] || !xm[am]) continue;
        const [mm, , Um] = Dd[am];
        for (const dm of NP(null !== (Lm = Hm.baf2ColGaps) && void 0 !== Lm ? Lm : 0, am)) {
          var Lm;
          Pm.push((0, hA.jsx)("i", {
            className: "Baf2ColDiagramBlocker",
            style: gP(mm * dm, Um * dm)
          }, `gap${am},${dm}`))
        }
      }
      for (const [am, , km] of null !== (Fm = null === Um || void 0 === Um ? void 0 : Um.blockers) && void 0 !== Fm ? Fm : []) {
        var Fm, hm, bm;
        const mm = am - (null !== (hm = null === Um || void 0 === Um ? void 0 : Um.focus[0]) && void 0 !== hm ? hm : 0),
          Hm = km - (null !== (bm = null === Um || void 0 === Um ? void 0 : Um.focus[2]) && void 0 !== bm ? bm : 0);
        Pm.push((0, hA.jsx)("i", {
          className: "Baf2ColDiagramBlocker",
          style: gP(mm, Hm)
        }, `block${mm},${Hm}`))
      }
      return (0, hA.jsxs)("div", {
        className: "Baf2ColDiagram",
        "aria-hidden": "true",
        children: [Pm, (0, hA.jsx)("i", {
          className: "Baf2ColDiagramFocus"
        })]
      })
    }

    function EP(mm) {
      let {
        status: Hm
      } = mm;
      const {
        t: Um
      } = (0, lx.I)(), dm = FH(Hm.baf2ColLive).filter(Boolean).length;
      return (0, hA.jsxs)("div", {
        className: "Baf2ColLadder",
        children: [(0, hA.jsx)("span", {
          className: "Baf2ColLadderHead",
          title: eP(Um),
          children: Um(`${JP}colLadder`)
        }), (0, hA.jsx)("ul", {
          children: [1, 2, 3, 4].map((mm => (0, hA.jsx)("li", {
            className: bx()({
              On: mm === dm
            }),
            children: Um(`${JP}colLadderChip`, {
              lasers: String(mm),
              time: RP(mm)
            })
          }, mm)))
        })]
      })
    }

    function VP(mm) {
      let {
        item: Hm,
        held: Um,
        need: dm,
        cap: xm
      } = mm;
      const {
        t: Am
      } = (0, lx.I)(), Dm = Math.min(Um, dm);
      return (0, hA.jsxs)("li", {
        className: bx()("Baf2ColTile", {
          Short: Um < dm
        }),
        children: [(0, hA.jsx)(WP, {
          item: Hm
        }), (0, hA.jsx)("b", {
          className: "Baf2ColTileValue",
          children: Am(`${JP}colOutOf`, {
            amount: String(Dm),
            cap: String(dm)
          })
        }), (0, hA.jsx)("span", {
          className: "Baf2ColBar",
          children: (0, hA.jsx)("i", {
            style: {
              width: 100 * Dm / dm + "%"
            }
          })
        }), Um > dm && (0, hA.jsx)("span", {
          className: "Baf2ColTileSoft",
          children: Am(`${JP}colIntakeHeld`, {
            amount: String(Um),
            cap: String(xm)
          })
        })]
      })
    }

    function WP(mm) {
      let {
        item: Hm
      } = mm;
      const {
        t: Um
      } = (0, lx.I)();
      return (0, hA.jsxs)("span", {
        className: "Baf2ColTileHead",
        children: [(0, hA.jsx)("span", {
          className: "Baf2ColItemIcon",
          children: (0, hA.jsx)(Nx.c, {
            itemName: Hm,
            amount: 0
          })
        }), (0, hA.jsx)("span", {
          className: "Baf2ColTileName",
          children: (0, Vx.c)(Um, Hm)
        })]
      })
    }

    function OP(mm) {
      switch (mm.baf2ColState) {
        case "running":
          return "Good";
        case "hold":
          return "Off";
        default:
          return "Warn"
      }
    }

    function fP(mm) {
      var Hm, Um, xm;
      let {
        store: Am,
        close: Dm
      } = mm;
      const {
        t: Bm
      } = (0, lx.I)(), Pm = pD(), {
        status: Lm,
        entry: Fm
      } = function(mm) {
        const [Hm, Um] = (0, dm.useState)((() => rP(mm)));
        return (0, dm.useEffect)((() => (Um(rP(mm)), mm.subscribe((() => {
          Um(rP(mm))
        })))), [mm]), Hm
      }(Am), [hm, bm] = (0, dm.useState)(null), am = null === Lm || void 0 === Lm ? void 0 : Lm.baf2ColHold;
      (0, dm.useEffect)((() => {
        bm(null)
      }), [am]);
      const km = (0, dm.useRef)({
          p: -1,
          n: 0
        }),
        Rm = null !== (Hm = null === Lm || void 0 === Lm ? void 0 : Lm.baf2ColP) && void 0 !== Hm ? Hm : -1;
      Rm < km.current.p && km.current.n++, km.current.p = Rm;
      const lm = (0, dm.useRef)(null),
        [Im] = (0, dm.useState)((() => {
          return (mm = Am.heldAtOpen()) === md || mm === Hd ? {
            key: `${aP}colBeltItIn`,
            item: mm
          } : null;
          var mm
        }));
      if (!Lm) return null;
      const Nm = Lm.baf2ColMember,
        sm = Lm.baf2ColP >= 0,
        pm = function(mm, Hm) {
          if (mm.baf2ColP >= 0 && mm.baf2ColDraw > 0) {
            const Hm = mm.baf2ColWant > 0 ? Math.min(1, mm.baf2ColDraw / mm.baf2ColWant) : 0;
            return {
              focus: mm.baf2ColFocusPerS * Hm,
              draw: mm.baf2ColDraw,
              beamsOn: !0
            }
          }
          return "running" === mm.baf2ColState && Hm && Hm.draw > 0 ? {
            ...Hm,
            beamsOn: !0
          } : {
            focus: 0,
            draw: 0,
            beamsOn: !1
          }
        }(Lm, lm.current);
      lm.current = pm.draw > 0 ? pm : null;
      const Mm = "slowed" === Lm.baf2ColState || "noPower" === Lm.baf2ColState,
        Km = cP(Lm),
        Qm = null !== hm && void 0 !== hm ? hm : Lm.baf2ColHold,
        qm = function(mm) {
          var Hm, Um;
          return "idle" === mm.baf2ColRxState ? null : null !== (Hm = null === (Um = MP(mm)) || void 0 === Um ? void 0 : Um.fix) && void 0 !== Hm ? Hm : null
        }(Lm),
        cm = null === qm && null === Im ? function(mm) {
          var Hm;
          const Um = mm.baf2ColSentTo;
          if (!Um) return null;
          const dm = null !== (Hm = mm.baf2ColSentHeld) && void 0 !== Hm ? Hm : null;
          return {
            key: null === dm ? `${aP}colNovaSentToMachine` : `${aP}colNovaSentTo`,
            target: Um,
            held: dm
          }
        }(Lm) : null,
        Xm = sm ? Bm(`${JP}colFocusOf`, {
          focus: lP(Lm.baf2ColP),
          need: lP(wU.NOVA_FOCUS)
        }) : null;
      return (0, hA.jsx)(BD.d, {
        close: Dm,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2ColOverlay",
        children: (0, hA.jsxs)("section", {
          className: "Baf2Panel Baf2ColliderPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2ColTitle",
          children: [(0, hA.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, hA.jsxs)("div", {
              className: "Baf2ColTitle",
              children: [(0, hA.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, hA.jsx)(Nx.c, {
                  itemName: YU,
                  amount: 0
                })
              }), (0, hA.jsxs)("div", {
                children: [(0, hA.jsx)("h2", {
                  id: "baf2ColTitle",
                  children: (0, Vx.c)(Bm, YU)
                }), (0, hA.jsx)("p", {
                  children: SP(Bm, KP(Lm))
                })]
              })]
            }), (0, hA.jsx)(PD.f, {
              onClick: Dm
            })]
          }), (0, hA.jsxs)("div", {
            className: "Baf2ColBody",
            children: [(0, hA.jsxs)("div", {
              className: "Baf2ColMain",
              children: [(0, hA.jsxs)("div", {
                className: "Baf2ColHero",
                children: [(0, hA.jsx)("b", {
                  className: "Baf2ColHeroLine",
                  children: Bm(qP(Lm), {
                    time: null === Km ? "" : LA(Bm, Km)
                  })
                }), (0, hA.jsx)("span", {
                  className: "Baf2ColBar Big",
                  children: (0, hA.jsx)("i", {
                    style: {
                      width: (sm ? 100 * Lm.baf2ColP / wU.NOVA_FOCUS : 0) + "%"
                    }
                  }, km.current.n)
                }), (0, hA.jsxs)("div", {
                  className: "Baf2ColRate",
                  children: [(0, hA.jsxs)("span", {
                    title: eP(Bm),
                    children: [(0, hA.jsx)("b", {
                      children: lP(pm.focus)
                    }), " ", Bm(`${JP}colFocusPerS`)]
                  }), (0, hA.jsxs)("span", {
                    className: bx()("Baf2ColDraw", {
                      Short: Mm
                    }),
                    children: [(0, hA.jsx)(Ix.d, {
                      name: "bolt"
                    }), Mm ? Bm(`${JP}colDrawOf`, {
                      draw: lP(Lm.baf2ColDraw),
                      want: lP(Lm.baf2ColWant)
                    }) : Bm(`${JP}colPowerPerS`, {
                      rate: lP(pm.draw)
                    })]
                  }), null !== Xm && (0, hA.jsx)("span", {
                    className: "Soft",
                    children: Xm
                  })]
                })]
              }), (0, hA.jsx)("p", {
                className: bx()("Baf2ColState", OP(Lm)),
                children: SP(Bm, QP(Lm))
              }), null !== qm && (0, hA.jsx)("p", {
                className: "Baf2ColStateFix",
                children: Bm(qm)
              }), null === qm && null !== Im && (0, hA.jsx)("p", {
                className: "Baf2ColStateFix",
                children: Bm(Im.key, {
                  item: (0, Vx.c)(Bm, Im.item)
                })
              }), cm && (0, hA.jsx)("p", {
                className: "Baf2ColStateFix",
                children: Bm(cm.key, {
                  target: (0, Vx.c)(Bm, cm.target),
                  amount: String(null !== (Um = cm.held) && void 0 !== Um ? Um : 0)
                })
              }), (0, hA.jsxs)("ul", {
                className: "Baf2ColTiles",
                children: [(0, hA.jsx)(VP, {
                  item: md,
                  held: Lm.baf2ColSa,
                  need: wU.NOVA_SA,
                  cap: wU.SA_CAP
                }), (0, hA.jsx)(VP, {
                  item: Hd,
                  held: Lm.baf2ColGd,
                  need: wU.NOVA_GD,
                  cap: wU.GD_CAP
                }), (0, hA.jsxs)("li", {
                  className: "Baf2ColTile",
                  children: [(0, hA.jsx)(WP, {
                    item: "Nova Matter"
                  }), (0, hA.jsx)("b", {
                    className: "Baf2ColTileValue",
                    children: Bm(`${JP}colNovaHeld`, {
                      amount: String(Lm.baf2ColOut),
                      cap: String(wU.OUT_CAP)
                    })
                  }), Nm && (0, hA.jsx)(PD.h, {
                    className: "Baf2ColTake",
                    disabled: 0 === Lm.baf2ColOut,
                    onClick: () => {
                      Pm.send(bH, {
                        baf2ColAt: Lm.baf2ColAt,
                        baf2ColAction: "takeOut"
                      })
                    },
                    children: Bm(`${JP}colTake`)
                  })]
                })]
              }), Nm && (0, hA.jsxs)("button", {
                type: "button",
                role: "switch",
                "aria-checked": Qm,
                className: bx()("Baf2ColHold", {
                  On: Qm
                }),
                onClick: mm => {
                  mm.detail > 0 && mm.currentTarget.blur(), bm(!Qm), Pm.send(bH, {
                    baf2ColAt: Lm.baf2ColAt,
                    baf2ColAction: "hold",
                    baf2ColHold: !Qm
                  })
                },
                children: [(0, hA.jsx)("span", {
                  className: "Baf2ColHoldKnob"
                }), (0, hA.jsxs)("span", {
                  className: "Baf2ColHoldText",
                  children: [(0, hA.jsx)("b", {
                    children: Bm(`${JP}colHold`)
                  }), (0, hA.jsx)("span", {
                    children: Bm(`${JP}colHoldNote`)
                  })]
                })]
              })]
            }), (0, hA.jsxs)("div", {
              className: "Baf2ColSide",
              children: [(0, hA.jsx)(yP, {
                status: Lm,
                entry: Fm
              }), (0, hA.jsx)("ul", {
                className: "Baf2ColSlots",
                children: pP(Lm.baf2ColLasers, Lm.baf2ColSpots, Lm.baf2ColLive, pm.beamsOn, null !== (xm = Lm.baf2ColGaps) && void 0 !== xm ? xm : 0).map((mm => (0, hA.jsxs)("li", {
                  className: mm.tone,
                  children: [(0, hA.jsx)("b", {
                    children: SP(Bm, mm.title)
                  }), null !== mm.hint && (0, hA.jsx)("span", {
                    children: SP(Bm, mm.hint)
                  })]
                }, mm.dir)))
              }), (0, hA.jsx)(EP, {
                status: Lm
              })]
            })]
          })]
        })
      })
    }
    const GP = "buildAFactory2Game:",
      wP = 36e5,
      YP = 864e5;

    function iP(mm, Hm, Um) {
      return Math.max(0, Math.ceil((mm + Hm - Math.max(Um, mm)) / 1e3))
    }

    function mL(mm) {
      return mm.trim().replace(/\s+/g, " ").slice(0, 24).trim()
    }

    function HL(mm) {
      return "Homestead" === mm
    }

    function UL(mm) {
      return function(mm) {
        let Hm = 0;
        for (const Um of mm) {
          const mm = /^Island ([1-9]\d{0,5})$/.exec(Um);
          mm && (Hm = Math.max(Hm, Number(mm[1])))
        }
        return `Island ${Hm+1}`
      }(mm.map((mm => mm.baf2IslandName)))
    }

    function dL(mm, Hm) {
      return function(mm) {
        return `${GP}islandsBlocked${mm[0].toUpperCase()}${mm.slice(1)}`
      }("degraded" === mm && 0 === Hm ? "stuck" : mm)
    }

    function xL(mm) {
      return mm.filter((mm => {
        var Hm;
        return !mm.baf2IslandActive && void 0 === mm.baf2IslandUnreadable && void 0 === (null === (Hm = mm.baf2IslandCoop) || void 0 === Hm ? void 0 : Hm.baf2CoopState)
      })).length
    }

    function AL(mm) {
      return "coopMoving" === mm || "coopUnreachable" === mm
    }

    function DL(mm, Hm) {
      const Um = Hm > 0;
      return {
        change: null === mm && !Um,
        switch: (null === mm || "degraded" === mm || AL(mm)) && !Um,
        rename: "loading" !== mm && "degraded" !== mm && "stuck" !== mm
      }
    }

    function BL(mm, Hm) {
      return void 0 === mm || "corrupt" === mm && Hm
    }
    const PL = qx.e + 15e3;

    function LL(mm, Hm, Um) {
      if (null !== mm && void 0 !== mm && mm.untilGone) {
        var dm;
        return !("dismiss" === mm.untilGone && void 0 === (null === (dm = Hm.baf2IslandCoop) || void 0 === dm ? void 0 : dm.baf2CoopState)) && Um - mm.atMs < PL
      }
      return void 0 !== mm && Um - mm.atMs < qx.e && Hm.baf2IslandName === mm.from
    }

    function FL(mm) {
      return "core" === (null === mm || void 0 === mm ? void 0 : mm.kind) ? mm.core : "islands" === (null === mm || void 0 === mm ? void 0 : mm.kind) ? mm.backToCore : void 0
    }

    function hL(mm) {
      return `\0${mm}\0`
    }

    function bL(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const dm = {
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
      };
      for (const Am of Object.keys(Um)) dm[Am] = hL(Am);
      let xm = Object.keys(dm).length > 0 ? mm(Hm, dm) : mm(Hm);
      for (const [Am, Dm] of Object.entries(Um)) xm = xm.split(hL(Am)).join(Dm);
      return xm
    }

    function aL(mm, Hm) {
      return mm ? Hm ? "enabled" : "disabled" : "hidden"
    }
    const kL = {
      removed: `${GP}islandsCoopRemoved`,
      deleted: `${GP}islandsCoopDeleted`,
      notReady: `${GP}islandsCoopNotReady`,
      gone: `${GP}islandsCoopGone`
    };

    function RL(mm) {
      var Hm;
      return "member" !== (null === (Hm = mm.baf2IslandCoop) || void 0 === Hm ? void 0 : Hm.baf2CoopRole) && "newer" !== mm.baf2IslandUnreadable
    }

    function lL(mm, Hm, Um, dm, xm, Am) {
      const Dm = mm.baf2IslandActive,
        Bm = mm.baf2IslandUnreadable,
        Pm = mm.baf2IslandCoop,
        Lm = function(mm, Hm, Um) {
          return {
            switch: mm.switch && void 0 === Hm,
            delete: mm.change && BL(Hm, Um)
          }
        }(Hm, Bm, dm),
        Fm = Dm && void 0 !== Pm && void 0 === Pm.baf2CoopState && "coopUnreachable" === Am,
        hm = {
          switch: aL((!Dm || Fm) && void 0 === Bm, Fm || Lm.switch),
          switchLabel: Fm ? "tryAgain" : "switch",
          rename: aL(!0, Hm.rename),
          delete: aL(!Dm, Lm.delete),
          deleteWaits: !Dm && BL(Bm, dm),
          people: aL(void 0 !== mm.baf2IslandInvitable || xm && Dm && void 0 === Bm && void 0 === Pm, !0),
          peopleLabel: "invite",
          leave: "hidden",
          dismiss: "hidden",
          unshare: "hidden",
          remove: !1,
          note: null
        },
        bm = !Dm && Lm.delete;
      if (void 0 === Pm) return Um ? {
        ...hm,
        delete: aL(!Dm, !1),
        deleteWaits: !1,
        note: bm ? {
          key: `${GP}islandsCoopKeepOwn`
        } : null
      } : hm;
      const am = Pm.baf2CoopState,
        km = Pm.baf2CoopMembers.length > 1,
        Rm = {
          ...hm,
          switch: "hidden",
          rename: "hidden",
          delete: "hidden",
          deleteWaits: !1,
          people: "hidden"
        };
      if (void 0 !== am && "member" === Pm.baf2CoopRole) return {
        ...Rm,
        dismiss: aL(!0, Hm.rename),
        note: {
          key: kL[am],
          names: {
            owner: Pm.baf2CoopOwner
          }
        }
      };
      if (void 0 !== am) {
        let mm = {
          key: `${GP}islandsCoopOwnLost`
        };
        return bm && km ? mm = {
          key: `${GP}islandsCoopDeleteMembers`
        } : bm && Um && (mm = {
          key: `${GP}islandsCoopKeepOwn`
        }), {
          ...Rm,
          delete: aL(!Dm, Lm.delete && !km && !Um),
          deleteWaits: hm.deleteWaits && !km && !Um,
          note: mm
        }
      }
      if ("member" === Pm.baf2CoopRole) return {
        ...hm,
        rename: "hidden",
        delete: "hidden",
        deleteWaits: !1,
        people: "hidden",
        leave: aL(!0, Dm ? Hm.switch : Hm.rename)
      };
      const lm = Pm.baf2CoopManageHere;
      let Im = null;
      var Nm;
      lm || Dm ? bm && km ? Im = {
        key: `${GP}islandsCoopDeleteMembers`
      } : bm && Um && (Im = {
        key: `${GP}islandsCoopKeepOwn`
      }) : Im = {
        key: null !== (Nm = Pm.baf2CoopLeft) && void 0 !== Nm && Nm.length ? `${GP}islandsCoopManageThereClaim` : `${GP}islandsCoopManageThere`
      };
      return {
        ...hm,
        rename: aL(!0, Hm.rename && lm),
        delete: aL(!Dm, Lm.delete && !km && !Um),
        deleteWaits: hm.deleteWaits && !km && !Um,
        people: "enabled",
        peopleLabel: "players",
        unshare: aL(lm && Dm && !km, Hm.change),
        remove: lm,
        note: Im
      }
    }

    function IL(mm) {
      var Hm;
      const Um = mm.baf2IslandCoop;
      if ("owner" !== (null === Um || void 0 === Um ? void 0 : Um.baf2CoopRole) || void 0 !== Um.baf2CoopState || null === (Hm = Um.baf2CoopLeft) || void 0 === Hm || !Hm.length) return null;
      const dm = mm.baf2IslandActive && Um.baf2CoopManageHere;
      return {
        left: Um.baf2CoopLeft,
        claim: dm,
        goThere: !dm && Um.baf2CoopManageHere
      }
    }

    function NL(mm) {
      return mm.baf2CoopMembers.length >= mm.baf2CoopMax
    }

    function sL(mm, Hm, Um) {
      return void 0 !== mm && Hm < mm.answer && Um - mm.atMs < qx.e
    }
    const pL = "buildAFactory2Game:";

    function ML(mm, Hm) {
      return {
        onKeyDown: Um => {
          Um.stopPropagation(), Um.nativeEvent.isComposing || 229 === Um.nativeEvent.keyCode || ("Enter" === Um.key ? (Um.preventDefault(), mm()) : "Escape" === Um.key && (Um.preventDefault(), Hm()))
        }
      }
    }

    function KL(mm) {
      return {
        onKeyDown: Hm => {
          "Escape" !== Hm.key || Hm.nativeEvent.isComposing || (Hm.preventDefault(), Hm.stopPropagation(), mm())
        }
      }
    }

    function QL(mm) {
      mm.currentTarget.select()
    }

    function qL(mm, Hm) {
      (0, dm.useEffect)((() => {
        var Um;
        mm && (null === (Um = Hm.current) || void 0 === Um || Um.scrollIntoView({
          block: "nearest"
        }))
      }), [mm, Hm])
    }

    function cL(mm) {
      const [Hm, Um] = (0, dm.useState)(null);
      return (0, dm.useEffect)((() => {
        const Hm = document.querySelector(".UiRequests"),
          dm = mm.current;
        if (!Hm || !dm || "undefined" === typeof ResizeObserver) return;
        const xm = () => {
          const mm = Hm.getBoundingClientRect(),
            xm = dm.getBoundingClientRect(),
            Am = dm.parentElement,
            Dm = Am && parseFloat(getComputedStyle(Am).paddingTop) || 0,
            Bm = function(mm, Hm, Um, dm) {
              if (!mm || mm.height <= 0 || mm.right <= Hm.left || mm.left >= Hm.right) return null;
              const xm = Math.max(dm, mm.bottom + 8);
              return {
                marginTop: Math.round(xm - dm),
                maxHeight: Math.max(0, Math.floor(Um - xm - dm))
              }
            }(mm, xm, window.innerHeight, Dm);
          Um((mm => (null === mm || void 0 === mm ? void 0 : mm.marginTop) === (null === Bm || void 0 === Bm ? void 0 : Bm.marginTop) && (null === mm || void 0 === mm ? void 0 : mm.maxHeight) === (null === Bm || void 0 === Bm ? void 0 : Bm.maxHeight) ? mm : Bm))
        };
        xm();
        const Am = new ResizeObserver(xm);
        return Am.observe(Hm), window.addEventListener("resize", xm), () => {
          Am.disconnect(), window.removeEventListener("resize", xm)
        }
      }), [mm]), Hm
    }

    function vL() {
      (0, dm.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
        document.documentElement.classList.remove("Baf2IslandsOverlayShown")
      })), [])
    }

    function XL(mm) {
      (0, dm.useEffect)((() => {
        var Hm;
        null === (Hm = mm.current) || void 0 === Hm || Hm.focus()
      }), [mm])
    }

    function tL(mm) {
      const [Hm, Um] = (0, dm.useState)(Date.now);
      return (0, dm.useEffect)((() => {
        const Hm = window.setInterval((() => {
          Um(Date.now())
        }), mm);
        return () => {
          window.clearInterval(Hm)
        }
      }), [mm]), Hm
    }

    function jL(mm) {
      let {
        tier: Hm,
        t: Um
      } = mm;
      const {
        kind: dm,
        short: xm
      } = lm(Hm), Am = am(Hm, km), Dm = Um(`${pL}${Am.key}`, {
        ...Am.params,
        name: Um(`${pL}${Im(Hm).nameKey}`)
      });
      return (0, hA.jsxs)("span", {
        className: "Baf2IslandTier",
        children: [(0, hA.jsx)("span", {
          className: bx()("Baf2IslandTierPip", {
            Stage: "tier" !== dm
          }),
          "aria-hidden": "true",
          children: xm
        }), Dm]
      })
    }

    function ZL(mm) {
      let {
        note: Hm,
        className: Um,
        t: dm
      } = mm;
      return (0, hA.jsx)("p", {
        className: bx()("Baf2IslandNote", Um),
        children: bL(dm, Hm.key, Hm.names, Hm.params)
      })
    }
    const CL = "buildAFactory2Game:";

    function nL(mm) {
      let {
        message: Hm,
        arrivedAtMs: Um,
        close: xm,
        leave: Am
      } = mm;
      const Dm = pD(),
        {
          t: Bm
        } = (0, lx.I)(),
        Pm = tL(1e3),
        Lm = (0, dm.useRef)(null);
      vL(), (0, dm.useEffect)((() => {
        var mm;
        null === (mm = Lm.current) || void 0 === mm || mm.focus()
      }), []);
      const Fm = iP(Um, Hm.baf2TransferInMs, Pm),
        hm = Um + Hm.baf2TransferInMs - 1e3,
        [bm, am] = (0, dm.useState)(null);
      (0, dm.useEffect)((() => {
        const mm = window.setTimeout((() => {
          am(hm)
        }), Math.max(0, hm - Date.now()));
        return () => {
          window.clearTimeout(mm)
        }
      }), [hm]);
      const km = bm === hm || Pm >= hm,
        Rm = Hm.baf2TransferIsland,
        lm = Hm.baf2TransferOwner;
      return (0, hA.jsx)(BD.d, {
        close: xm,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, hA.jsxs)("section", {
          ref: Lm,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel Baf2TransferPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TransferTitle",
          children: [(0, hA.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, hA.jsxs)("div", {
              children: [(0, hA.jsx)("h2", {
                id: "baf2TransferTitle",
                children: void 0 === lm ? bL(Bm, `${CL}islandsTransferOwn`, {
                  island: Rm
                }) : bL(Bm, `${CL}islandsTransfer`, {
                  island: Rm,
                  owner: lm
                })
              }), (0, hA.jsx)("p", {
                children: km ? Bm(`${CL}islandsTransferNow`) : Bm(`${CL}islandsTransferIn`, {
                  time: LA(Bm, Fm)
                })
              })]
            }), (0, hA.jsx)(PD.f, {
              ariaLabel: Bm(`${CL}islandsClose`),
              onClick: xm
            })]
          }), !km && (0, hA.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [(0, hA.jsx)("p", {
              className: "Baf2TransferNote",
              children: Bm(`${CL}islandsTransferNote`)
            }), (0, hA.jsx)("div", {
              className: "Baf2IslandButtons",
              children: (0, hA.jsx)(PD.d, {
                onClick: () => {
                  Dm.send(dH, {
                    baf2CoopAction: "stay"
                  }), Am()
                },
                children: Bm(`${CL}islandsTransferStay`)
              })
            })]
          })]
        })
      })
    }
    var oL = Um(1934),
      zL = Um(1388),
      JL = Um.n(zL);
    const uL = new Set(["stepItemForCore", "stepItemInCore", "stepBeltItem", "stepBeltItemCarried", "stepBeltCount", "stepBeltCountCarried", "stepHandOverItem", "stepTakeBars", "stepCharge", "stepChargePower", "stepCraftHxForCondenser", "stepCollectFromAssembler"]);
    const TL = "buildAFactory2Game:",
      eL = {
        "--baf2-quest-step-flash": "1600ms",
        "--baf2-quest-step-pop": "600ms"
      };

    function SL(mm, Hm, Um) {
      return void 0 === Hm ? Um : "string" === typeof Hm ? Hm : Array.isArray(Hm) ? Hm.map((Hm => "string" === typeof Hm ? Hm : "translationKey" in Hm ? mm(Hm.translationKey) : "")).join("") : mm(Hm.translationKey)
    }

    function rL(mm) {
      const Hm = {};
      for (const [Um, dm] of Object.entries(null !== mm && void 0 !== mm ? mm : {})) Hm[Um] = dm < 0 ? PA(dm) : dm.toLocaleString("en-US");
      return Hm
    }

    function gL(mm, Hm) {
      const Um = Hm ? "touch" : "mouse";
      return {
        use: mm(`${TL}lookUse_${Um}`),
        Use: mm(`${TL}lookUseStart_${Um}`)
      }
    }
    const yL = (0, dm.memo)((function(mm) {
      let {
        item: Hm
      } = mm;
      return (0, hA.jsx)("span", {
        className: "Baf2QuestStepIcon",
        "aria-hidden": "true",
        children: (0, hA.jsx)(Nx.c, {
          itemName: Hm,
          amount: 0
        })
      })
    }));

    function EL(mm) {
      let {
        label: Hm,
        percent: Um,
        progress: dm
      } = mm;
      return (0, hA.jsxs)("span", {
        className: "Baf2QuestStepBar",
        children: [(0, hA.jsx)("span", {
          className: "Baf2QuestProgressBar",
          role: "progressbar",
          "aria-label": `${Hm}: ${dm}`,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": Um,
          children: (0, hA.jsx)("span", {
            className: "Baf2QuestProgressBarFill",
            style: {
              width: `${Um}%`
            }
          })
        }), (0, hA.jsx)("span", {
          className: "Baf2QuestStepBarLabel",
          children: dm
        })]
      })
    }

    function VL(mm) {
      let {
        chips: Hm
      } = mm;
      return (0, hA.jsx)("span", {
        className: "Baf2QuestChips",
        children: Hm.map((mm => {
          let [Hm, Um, dm] = mm;
          const xm = Um >= dm;
          return (0, hA.jsxs)("span", {
            className: bx()("Baf2QuestChip", {
              Met: xm
            }),
            children: [(0, hA.jsx)(yL, {
              item: Hm
            }), (0, hA.jsx)("span", {
              className: "Baf2QuestChipCount",
              children: xm ? `\u2713${dm}` : `${Um}/${dm}`
            })]
          }, Hm)
        }))
      })
    }

    function WL(mm, Hm) {
      const {
        key: Um,
        params: dm
      } = am(Hm, {
        tier: "questChapter",
        stage: "questChapterStage",
        atomic: "questChapterAtomic"
      });
      return mm(`${TL}${Um}`, {
        ...dm,
        name: mm(`${TL}${Im(Hm).nameKey}`)
      })
    }

    function OL(mm) {
      let {
        core: Hm,
        t: Um
      } = mm;
      const [dm, xm] = Hm, Am = xm > 0 ? Math.floor(100 * dm / xm) : 100;
      return (0, hA.jsxs)("span", {
        className: "Baf2QuestCore",
        role: "progressbar",
        "aria-label": Um(`${TL}questCoreLabel`, {
          have: String(dm),
          need: String(xm)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Am,
        children: [(0, hA.jsx)("span", {
          className: "Baf2QuestCoreText",
          children: Um(`${TL}questCore`, {
            percent: String(Am)
          })
        }), (0, hA.jsx)("span", {
          className: "Baf2QuestCoreBar",
          children: (0, hA.jsx)("span", {
            className: "Baf2QuestCoreBarFill",
            style: {
              width: `${Am}%`
            }
          })
        })]
      })
    }

    function fL(mm) {
      let {
        rows: Hm,
        t: Um
      } = mm;
      const dm = Hm.filter((mm => mm.done)).length;
      return (0, hA.jsx)("span", {
        className: "Baf2QuestSegments",
        role: "progressbar",
        "aria-label": Um(`${TL}questStepsProgress`, {
          done: String(dm),
          total: String(Hm.length)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": Hm.length,
        "aria-valuenow": dm,
        children: Hm.map((mm => (0, hA.jsx)("span", {
          className: bx()("Baf2QuestSegment", {
            Done: mm.done,
            Current: mm.current
          })
        }, mm.id)))
      })
    }
    const GL = (0, dm.memo)(YL, wL);

    function wL(mm, Hm) {
      const Um = Um => mm.view.itemNames[Um] === Hm.view.itemNames[Um];
      return mm.t === Hm.t && mm.extra === Hm.extra && (null === mm.row.item || Um(mm.row.item)) && mm.row.madeFor.every(Um) && mm.row.also.every(Um) && JL()(mm.row, Hm.row)
    }

    function YL(mm) {
      let {
        row: Hm,
        view: Um,
        t: dm,
        extra: xm
      } = mm;
      const {
        isTouchScreen: Am
      } = (0, Bx.l)(["isTouchScreen"]), Dm = Hm.item ? function(mm, Hm, Um) {
        return 1 !== Um && uL.has(mm) ? Rx(Hm) : null
      }(Hm.key, Hm.item, Hm.total) : null, Bm = Dm ? dm(Dm) : Hm.item ? SL(dm, Um.itemNames[Hm.item], Hm.item) : "", Pm = Hm.also.map((mm => SL(dm, Um.itemNames[mm], mm))), Lm = Pm.join(", "), Fm = function(mm, Hm) {
        var Um;
        return Hm.length < 2 ? null !== (Um = Hm[0]) && void 0 !== Um ? Um : "" : mm(`${TL}listAnd`, {
          rest: Hm.slice(0, -1).join(mm(`${TL}listComma`)),
          last: Hm[Hm.length - 1]
        })
      }(dm, [Bm, ...Pm]), hm = dm(`${TL}${Hm.key}`, {
        ...gL(dm, Am),
        ...rL(Hm.params),
        item: Bm,
        also: Lm,
        itemList: Fm,
        total: String(Hm.total)
      }), [bm, ...am] = hm.split("\n"), km = Hm.total > 1 && !Hm.done && !Hm.away;
      return (0, hA.jsxs)("li", {
        className: bx()("Baf2QuestStep", {
          Done: Hm.done,
          Current: Hm.current,
          JustFinished: Hm.justFinished,
          Away: Hm.away
        }),
        children: [!Hm.done && null !== Hm.item && (0, hA.jsx)(yL, {
          item: Hm.item
        }), (Hm.done || null === Hm.item) && (0, hA.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: Hm.done ? "\u2713" : "\u25cb"
        }), (0, hA.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, hA.jsx)("strong", {
            children: bm
          }), am.length > 0 && (0, hA.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: am.join(" ")
          }), !Hm.done && Hm.madeFor.length > 0 && (0, hA.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: dm("buildAFactory2Game:questRowFor", {
              items: Hm.madeFor.map((mm => SL(dm, Um.itemNames[mm], mm))).join(" \u2192 ")
            })
          }), km && (0, hA.jsx)(EL, {
            label: bm,
            percent: Math.round(100 * Hm.amount / Hm.total),
            progress: `${Hm.amount.toLocaleString("en-US")}/${Hm.total.toLocaleString("en-US")}`
          }), !Hm.done && !Hm.away && Hm.chips && Hm.chips.length > 0 && (0, hA.jsx)(VL, {
            chips: Hm.chips
          }), xm]
        })]
      })
    }
    const iL = "buildAFactory2Game:",
      mF = {
        on: "lightbulb",
        hud: "list",
        off: "eye-slash"
      },
      HF = {
        on: `${iL}tutorialButtonOn`,
        hud: `${iL}tutorialButtonHud`,
        off: `${iL}tutorialButtonOff`
      },
      UF = {
        on: `${iL}tutorialPickedOn`,
        hud: `${iL}tutorialPickedHud`,
        off: `${iL}tutorialPickedOff`
      };
    class dF {
      constructor(mm, Hm, Um) {
        this.requests = mm, this.quests = Hm, this.toasts = Um
      }
      next() {
        const mm = function(mm) {
            return jm[(jm.indexOf(mm) + 1) % jm.length]
          }(this.quests.get().tutorial),
          Hm = this.quests.setTutorial(mm);
        this.requests.send("baf2Tutorial", {
          baf2TutorialMode: mm,
          baf2TutorialSeq: Hm
        }), this.toasts.show({
          baf2ToastText: [(0, ym.Uc)({
            translationKey: UF[mm]
          }, ym.q.whiteUiText)],
          baf2ToastMs: 3e3,
          baf2ToastStyle: "baf2ToastInfo"
        })
      }
    }

    function xF(mm, Hm) {
      let [Um, dm] = Hm;
      return mm(`${TL}${Um}`, rL(dm))
    }

    function AF(mm) {
      let [Hm, Um] = mm;
      return Hm + JSON.stringify(Um)
    }

    function DF(mm) {
      let {
        goal: Hm,
        t: Um
      } = mm;
      return Hm ? (0, hA.jsx)("span", {
        className: "Baf2BookGoal",
        children: Um(`${TL}${Hm}`)
      }) : null
    }

    function BF(mm) {
      let {
        view: Hm,
        t: Um
      } = mm;
      if (!Hm.name) return null;
      const dm = nx(Hm.rows);
      return (0, hA.jsxs)("li", {
        className: "Baf2BookQuest Current",
        children: [(0, hA.jsx)("span", {
          className: "Baf2BookEyebrow",
          children: Um(`${TL}currentQuest`)
        }), (0, hA.jsx)("strong", {
          className: "Baf2BookTitle",
          children: xF(Um, Hm.name)
        }), (0, hA.jsx)(DF, {
          goal: Hm.goal,
          t: Um
        }), dm.length > 1 && (0, hA.jsx)(fL, {
          rows: dm,
          t: Um
        }), (0, hA.jsx)("ul", {
          className: "Baf2QuestChecklist",
          children: Hm.rows.map((mm => (0, hA.jsx)(GL, {
            row: mm,
            view: Hm,
            t: Um
          }, mm.id)))
        }), Hm.reward && (0, hA.jsxs)("span", {
          className: "Baf2BookReward",
          children: [Um(`${TL}questReward`), (0, hA.jsx)(yL, {
            item: Hm.reward
          }), SL(Um, Hm.itemNames[Hm.reward], Hm.reward)]
        })]
      })
    }

    function PF(mm) {
      let {
        quest: Hm,
        upcoming: Um,
        t: dm
      } = mm;
      return (0, hA.jsxs)("li", {
        className: bx()("Baf2BookQuest", {
          Done: Hm[3],
          Upcoming: Um
        }),
        children: [(0, hA.jsx)("span", {
          className: "Baf2BookMark",
          "aria-hidden": "true",
          children: Hm[3] ? "\u2713" : "\u25cb"
        }), (0, hA.jsxs)("span", {
          className: "Baf2BookQuestText",
          children: [(0, hA.jsx)("strong", {
            className: "Baf2BookTitle",
            children: xF(dm, Hm)
          }), (0, hA.jsx)(DF, {
            goal: Hm[2],
            t: dm
          })]
        })]
      })
    }

    function LF(mm) {
      let {
        done: Hm,
        total: Um,
        t: dm
      } = mm;
      const xm = Um > 0 ? Math.round(100 * Hm / Um) : 0,
        Am = dm(`${TL}questBookChapterProgress`, {
          done: String(Hm),
          total: String(Um)
        });
      return (0, hA.jsxs)("span", {
        className: "Baf2BookProgress",
        children: [(0, hA.jsx)("span", {
          className: "Baf2BookProgressBar",
          role: "progressbar",
          "aria-label": Am,
          "aria-valuemin": 0,
          "aria-valuemax": Um,
          "aria-valuenow": Hm,
          children: (0, hA.jsx)("span", {
            className: "Baf2BookProgressFill",
            style: {
              width: `${xm}%`
            }
          })
        }), (0, hA.jsx)("span", {
          className: "Baf2BookProgressText",
          children: Am
        })]
      })
    }

    function FF(mm) {
      let {
        view: Hm,
        tier: Um,
        quests: dm,
        t: xm
      } = mm;
      const Am = Um === Hm.tier,
        Dm = (null !== dm && void 0 !== dm ? dm : []).filter((mm => !mm[4])),
        Bm = (null !== dm && void 0 !== dm ? dm : []).filter((mm => mm[4])),
        Pm = Dm.filter((mm => mm[3])).length,
        Lm = Am && Hm.name ? AF(Hm.name) : null,
        Fm = Dm.findIndex((mm => !mm[3] && AF(mm) === Lm));
      return (0, hA.jsxs)("div", {
        className: "Baf2BookChapter",
        children: [(0, hA.jsxs)("div", {
          className: "Baf2BookChapterHead",
          children: [(0, hA.jsx)("h3", {
            children: WL(xm, Um)
          }), Dm.length > 0 && (0, hA.jsx)(LF, {
            done: Pm,
            total: Dm.length,
            t: xm
          }), Am && Hm.core && (0, hA.jsx)(OL, {
            core: Hm.core,
            t: xm
          })]
        }), (0, hA.jsxs)("ol", {
          className: "Baf2BookQuests",
          children: [null === dm && Am && (0, hA.jsx)(BF, {
            view: Hm,
            t: xm
          }), Dm.map(((mm, Um) => Um === Fm ? (0, hA.jsx)(BF, {
            view: Hm,
            t: xm
          }, AF(mm)) : (0, hA.jsx)(PF, {
            quest: mm,
            upcoming: !mm[3],
            t: xm
          }, AF(mm))))]
        }), Am && Hm.side && (0, hA.jsxs)("div", {
          className: "Baf2BookSide",
          children: [(0, hA.jsx)("span", {
            className: "Baf2BookEyebrow",
            children: xm(`${TL}questSide`)
          }), (0, hA.jsx)("strong", {
            className: "Baf2BookTitle",
            children: xF(xm, Hm.side.name)
          }), (0, hA.jsx)(DF, {
            goal: Hm.side.goal,
            t: xm
          }), (0, hA.jsx)("ul", {
            className: "Baf2QuestChecklist",
            children: (0, hA.jsx)(GL, {
              row: Hm.side.row,
              view: Hm,
              t: xm
            })
          })]
        }), Bm.length > 0 && (0, hA.jsxs)(hA.Fragment, {
          children: [(0, hA.jsx)("h4", {
            className: "Baf2BookSubhead",
            children: xm(`${TL}questBookSidesDone`)
          }), (0, hA.jsx)("ol", {
            className: "Baf2BookQuests",
            children: Bm.map((mm => (0, hA.jsx)(PF, {
              quest: mm,
              upcoming: !1,
              t: xm
            }, AF(mm))))
          })]
        })]
      })
    }

    function hF(mm) {
      var Hm, Um, Am;
      let {
        store: Dm,
        tutorial: Bm,
        close: Pm
      } = mm;
      const {
        t: Lm
      } = (0, lx.I)(), hm = (0, oL.h)(cx, Dm.get()), bm = null !== (Hm = hm.tier) && void 0 !== Hm ? Hm : 1, [am, km] = (0, dm.useState)(null), Im = (null === am || void 0 === am ? void 0 : am.at) === bm ? am.tier : bm, Nm = (0, dm.useRef)(null), sm = null !== hm.chapters;
      (0, dm.useEffect)((() => {
        var mm;
        Nm.current && (Nm.current.scrollTop = 0);
        const Hm = null === (mm = Nm.current) || void 0 === mm ? void 0 : mm.querySelector(".Baf2BookQuest.Current");
        if (Nm.current && Hm) {
          const mm = Hm.getBoundingClientRect().bottom - Nm.current.getBoundingClientRect().bottom;
          mm > 0 && (Nm.current.scrollTop += Math.min(mm, Hm.getBoundingClientRect().top - Nm.current.getBoundingClientRect().top))
        }
      }), [Im, sm]);
      const pm = null === (Um = hm.chapters) || void 0 === Um ? void 0 : Um.find((mm => {
        let [Hm] = mm;
        return Hm === Im
      }));
      return (0, hA.jsx)(BD.d, {
        close: Pm,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, hA.jsxs)("section", {
          className: "Baf2Panel Baf2QuestBook",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2QuestBookTitle",
          style: eL,
          children: [(0, hA.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, hA.jsx)("h2", {
              id: "baf2QuestBookTitle",
              children: Lm(`${TL}questBookTitle`)
            }), (0, hA.jsx)(PD.h, {
              className: "Baf2BookTutorialButton",
              disabled: !hm.tutorialKnown,
              ariaLabel: Lm(HF[hm.tutorial]),
              title: Lm(HF[hm.tutorial]),
              onClick: () => {
                Bm.next()
              },
              children: (0, hA.jsx)(Ix.d, {
                name: mF[hm.tutorial]
              })
            }), (0, hA.jsx)(PD.f, {
              onClick: Pm
            })]
          }), (0, hA.jsx)("ol", {
            className: "Baf2BookChapters",
            "aria-label": Lm(`${TL}questBookChapters`),
            "data-pad-initial-area": !0,
            children: xm.slice(0, Fm()).map(((mm, Hm) => {
              const Um = Hm + 1,
                {
                  kind: dm,
                  short: xm
                } = lm(Um),
                Am = Rm(Um, bm),
                Dm = Am ? Lm(`${TL}coreAtomicHidden`) : WL(Lm, Um);
              return (0, hA.jsx)("li", {
                children: (0, hA.jsx)("button", {
                  type: "button",
                  className: bx()({
                    Stage: "tier" !== dm,
                    Atomic: "atomic" === dm,
                    Current: Um === bm,
                    Selected: Um === Im
                  }),
                  disabled: Um > bm,
                  "aria-pressed": Um === Im,
                  "aria-label": Dm,
                  title: Am ? void 0 : Dm,
                  onClick: () => {
                    km({
                      tier: Um,
                      at: bm
                    })
                  },
                  children: Am ? "?" : xm
                })
              }, mm.nameKey)
            }))
          }), (0, hA.jsxs)("div", {
            ref: Nm,
            className: "Baf2BookBody",
            children: [Zx(hm) && Im === bm && (0, hA.jsx)("p", {
              className: "Baf2BookEmpty",
              children: Lm(`${TL}questBookAllDone`)
            }), (0, hA.jsx)(FF, {
              view: hm,
              tier: Im,
              quests: null !== (Am = null === pm || void 0 === pm ? void 0 : pm[1]) && void 0 !== Am ? Am : null,
              t: Lm
            })]
          })]
        })
      })
    }
    const bF = "buildAFactory2Game:";

    function aF(mm) {
      let {
        tiers: Hm,
        from: Um,
        tier: dm,
        shown: xm,
        Mk: Am
      } = mm;
      const {
        t: Dm
      } = (0, lx.I)(), Bm = Hm.map(((mm, Hm) => {
        const Bm = Um + Hm,
          {
            kind: Pm,
            short: Lm
          } = lm(Bm),
          Fm = Rm(Bm, dm);
        return (0, hA.jsx)("li", {
          children: (0, hA.jsx)("button", {
            type: "button",
            className: bx()({
              Stage: "tier" !== Pm,
              Silhouette: Fm,
              Reached: Bm <= dm,
              Current: Bm === dm,
              Next: Bm === dm + 1,
              Selected: Bm === xm
            }),
            disabled: Fm,
            "aria-pressed": Bm === xm,
            "aria-label": Fm ? Dm(`${bF}coreAtomicHidden`) : void 0,
            title: Fm ? void 0 : Dm(`${bF}${mm.nameKey}`),
            onClick: () => {
              Am(Bm)
            },
            children: Fm ? "?" : Lm
          })
        }, mm.nameKey)
      }));
      return (0, hA.jsx)(hA.Fragment, {
        children: Bm
      })
    }

    function kF(mm) {
      let {
        id: Hm,
        label: Um,
        tiers: dm,
        from: xm,
        ...Am
      } = mm;
      return (0, hA.jsxs)("div", {
        className: "Baf2CoreLadderGroup",
        children: [(0, hA.jsx)("span", {
          id: Hm,
          className: "Baf2CoreLadderLabel",
          children: Um
        }), (0, hA.jsx)("ol", {
          "aria-labelledby": Hm,
          children: (0, hA.jsx)(aF, {
            ...Am,
            tiers: dm,
            from: xm
          })
        })]
      })
    }

    function RF(mm) {
      const {
        t: Hm
      } = (0, lx.I)(), Um = xm.findIndex((mm => void 0 !== mm.stage)), dm = xm.findIndex((mm => void 0 !== mm.reactorTier)), Am = Um < 0 ? xm : xm.slice(0, Um), Dm = Um < 0 ? [] : xm.slice(Um, dm < 0 ? void 0 : dm), Pm = dm < 0 || !Bm() ? [] : xm.slice(dm);
      return (0, hA.jsxs)("div", {
        className: "Baf2CoreLadder",
        children: [(0, hA.jsx)(kF, {
          ...mm,
          id: "baf2CoreTiersLabel",
          label: Hm(`${bF}coreTiersLabel`),
          tiers: Am,
          from: 1
        }), Dm.length > 0 && (0, hA.jsx)(kF, {
          ...mm,
          id: "baf2CoreStagesLabel",
          label: Hm(`${bF}coreStagesLabel`),
          tiers: Dm,
          from: Um + 1
        }), Pm.length > 0 && (0, hA.jsx)(kF, {
          ...mm,
          id: "baf2CoreAtomicLabel",
          label: Hm(`${bF}coreAtomicLabel`),
          tiers: Pm,
          from: dm + 1
        })]
      })
    }
    const lF = "buildAFactory2Game:";

    function IF(mm) {
      let {
        item: Hm,
        itemNames: Um,
        children: dm
      } = mm;
      return (0, hA.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, hA.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, hA.jsx)(Nx.c, {
            itemName: Hm,
            amount: 0
          })
        }), (0, hA.jsx)(sx.d, {
          text: Um[Hm]
        }), dm]
      })
    }

    function NF(mm) {
      const Hm = new Map;
      for (const {
          block: dm
        }
        of mm.newDeposits) {
        var Um;
        Hm.set(dm, (null !== (Um = Hm.get(dm)) && void 0 !== Um ? Um : 0) + 1)
      }
      return [...Hm]
    }

    function sF(mm) {
      let {
        value: Hm,
        label: Um,
        more: dm
      } = mm;
      return (0, hA.jsxs)("li", {
        children: [(0, hA.jsx)("strong", {
          children: Hm
        }), (0, hA.jsx)("span", {
          children: Um
        }), dm > 0 && (0, hA.jsxs)("em", {
          children: ["+", dm]
        })]
      })
    }

    function pF(mm) {
      let {
        items: Hm,
        itemNames: Um
      } = mm;
      const {
        t: xm
      } = (0, lx.I)(), [Am, Dm] = (0, dm.useState)(null), Bm = null !== Am && Hm.includes(Am) ? Am : null;
      return (0, hA.jsxs)("div", {
        className: "Baf2CoreRecipes",
        children: [(0, hA.jsx)("div", {
          className: "Baf2CoreGainLabel",
          children: xm(`${lF}coreRewardUnlocks`)
        }), (0, hA.jsx)("ul", {
          children: Hm.map((mm => (0, hA.jsx)("li", {
            children: (0, hA.jsx)("button", {
              type: "button",
              className: bx()("Baf2PanelIcon", {
                Picked: mm === Bm
              }),
              title: (0, Vx.c)(xm, mm),
              "aria-label": (0, Vx.c)(xm, mm),
              "aria-pressed": mm === Bm,
              onClick: () => {
                Dm(mm === Bm ? null : mm)
              },
              children: (0, hA.jsx)(Nx.c, {
                itemName: mm,
                amount: 0
              })
            })
          }, mm)))
        }), (0, hA.jsxs)("p", {
          className: "Baf2CoreRecipeName",
          children: [null !== Bm && (0, hA.jsxs)(hA.Fragment, {
            children: [(0, hA.jsx)(sx.d, {
              text: Um[Bm]
            }), " \xb7 ", (0, hA.jsx)(sx.d, {
              text: Um[Xm(Bm)]
            })]
          }), null === Bm && xm(`${lF}coreRecipeTap`)]
        })]
      })
    }

    function MF(mm) {
      var Hm, Um;
      let {
        def: dm,
        tier: xm,
        itemNames: Am
      } = mm;
      const {
        t: Dm
      } = (0, lx.I)(), Bm = xm > 1 ? Im(xm - 1) : void 0, Pm = Math.round(2 * dm.islandRadius), Lm = Bm ? Math.round(2 * Bm.islandRadius) : Pm, Fm = xm >= 3 ? bd(xm) : null;
      return (0, hA.jsxs)("div", {
        className: "Baf2CoreGains",
        children: [(0, hA.jsxs)("ul", {
          className: bx()("Baf2CoreStats", {
            Four: null !== Fm
          }),
          children: [(0, hA.jsx)(sF, {
            value: `${Pm}\xd7${Pm}`,
            label: Dm(`${lF}coreStatIsland`),
            more: Pm - Lm
          }), (0, hA.jsx)(sF, {
            value: String(dm.machineAllowance),
            label: Dm(`${lF}coreStatMachines`),
            more: dm.machineAllowance - (null !== (Hm = null === Bm || void 0 === Bm ? void 0 : Bm.machineAllowance) && void 0 !== Hm ? Hm : dm.machineAllowance)
          }), (0, hA.jsx)(sF, {
            value: String(dm.beltAllowance),
            label: Dm(`${lF}coreStatBelts`),
            more: dm.beltAllowance - (null !== (Um = null === Bm || void 0 === Bm ? void 0 : Bm.beltAllowance) && void 0 !== Um ? Um : dm.beltAllowance)
          }), null !== Fm && (0, hA.jsx)(sF, {
            value: String(Fm),
            label: Dm(`${lF}coreStatStorage`),
            more: Fm - (Bm ? bd(xm - 1) : Fm)
          })]
        }), dm.reward && (0, hA.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, hA.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: Dm(`${lF}coreRewardItem`)
          }), (0, hA.jsx)(IF, {
            item: dm.reward,
            itemNames: Am
          })]
        }), dm.newDeposits.length > 0 && (0, hA.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, hA.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: Dm(dm.newDeposits.length > 1 ? `${lF}coreRewardDeposits` : `${lF}coreRewardDeposit`)
          }), NF(dm).map((mm => {
            let [Hm, Um] = mm;
            return (0, hA.jsx)(IF, {
              item: Hm,
              itemNames: Am,
              children: Um > 1 && ` \xd7${Um}`
            }, Hm)
          }))]
        }), dm.unlocks.length > 0 && (0, hA.jsx)(pF, {
          items: dm.unlocks,
          itemNames: Am
        }), (0, hA.jsx)(KF, {
          tier: xm
        })]
      })
    }

    function KF(mm) {
      let {
        tier: Hm
      } = mm;
      const {
        t: Um
      } = (0, lx.I)(), dm = dx[Hm];
      if (!dm) return null;
      const xm = Ux(Hm, 0, 0).barrierMax !== Ux(Hm - 1, 0, 0).barrierMax;
      return (0, hA.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, hA.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, hA.jsx)(Nx.c, {
            itemName: xm ? fd.Chestplate : Od,
            amount: 0
          })
        }), Um(`${lF}gearPerkLine`, {
          perk: Um(`${lF}${dm}`)
        })]
      })
    }

    function QF(mm, Hm) {
      return null === mm ? Hm : mm.value
    }

    function qF(mm, Hm, Um, dm) {
      return null === mm || Um - mm.atMs >= dm ? null : Object.is(mm.value, Hm) ? mm.armed ? null : mm : mm.armed ? mm : {
        ...mm,
        armed: !0
      }
    }

    function cF(mm, Hm) {
      const Um = Hm.filter((Hm => {
        var Um;
        return !1 !== (null === (Um = mm.get(Hm)) || void 0 === Um ? void 0 : Um.value)
      }));
      for (const [dm, xm] of mm) xm.value && !Hm.includes(dm) && Um.push(dm);
      return Um
    }

    function vF(mm, Hm) {
      const [Um, xm] = (0, dm.useState)((() => new Map)), Am = () => {
        xm((Hm => function(mm, Hm, Um, dm) {
          var xm;
          let Am = null;
          for (const [Dm, Bm] of mm) {
            const xm = qF(Bm, Hm(Dm), Um, dm);
            xm !== Bm && (Am ??= new Map(mm), null === xm ? Am.delete(Dm) : Am.set(Dm, xm))
          }
          return null !== (xm = Am) && void 0 !== xm ? xm : mm
        }(Hm, mm, Date.now(), qx.e)))
      };
      (0, dm.useEffect)((() => {
        Am()
      }), [Hm]), (0, dm.useEffect)((() => {
        if (0 === Um.size) return;
        const mm = Math.min(...[...Um.values()].map((mm => mm.atMs))),
          Hm = setTimeout(Am, Math.max(0, mm + qx.e - Date.now()) + 1);
        return () => {
          clearTimeout(Hm)
        }
      }), [Um, Hm]);
      return [Um, (Hm, Um) => {
        xm((dm => {
          const xm = new Map(dm);
          return xm.set(Hm, function(mm, Hm, Um) {
            return {
              value: mm,
              atMs: Um,
              armed: !Object.is(mm, Hm)
            }
          }(Um, mm(Hm), Date.now())), xm
        }))
      }]
    }
    const XF = "buildAFactory2Game:";

    function tF(mm) {
      let {
        message: Hm,
        itemNames: Um
      } = mm;
      const xm = pD(),
        {
          t: Am
        } = (0, lx.I)(),
        [Dm, Bm] = (0, dm.useState)(!1),
        [Pm, Lm] = function(mm) {
          const [Hm, Um] = vF((Hm => mm.includes(Hm)), mm);
          return [cF(Hm, mm), Um]
        }(Hm.baf2CoreBankPaused),
        Fm = new Set(Pm),
        hm = [...Hm.baf2CoreBanked];
      for (const dm of Fm) hm.some((mm => {
        let [Hm] = mm;
        return Hm === dm
      })) || hm.push([dm, 0]);
      return 0 === hm.length ? null : (0, hA.jsxs)("div", {
        className: "Baf2CoreBank",
        children: [(0, hA.jsxs)("button", {
          type: "button",
          className: "Baf2CoreBankSummary",
          "aria-expanded": Dm,
          onClick: () => {
            Bm(!Dm)
          },
          children: [(0, hA.jsx)("span", {
            className: "Baf2CoreBankTitle",
            children: Am(`${XF}coreBankedLater`)
          }), (0, hA.jsx)("span", {
            className: "Baf2CoreBankIcons",
            children: hm.map((mm => {
              let [Hm, Um] = mm;
              const dm = Fm.has(Hm);
              return (0, hA.jsxs)("span", {
                className: bx()({
                  Paused: dm
                }),
                title: dm ? Am(`${XF}coreBankPausedTag`) : void 0,
                children: [(0, hA.jsx)("span", {
                  className: "Baf2PanelIcon",
                  children: (0, hA.jsx)(Nx.c, {
                    itemName: Hm,
                    amount: 0
                  })
                }), Um, dm && (0, hA.jsx)(Ix.d, {
                  name: "pause"
                })]
              }, Hm)
            }))
          }), (0, hA.jsx)(Ix.d, {
            name: Dm ? "angle-up" : "angle-down"
          })]
        }), Dm && (0, hA.jsxs)(hA.Fragment, {
          children: [(0, hA.jsx)("ul", {
            children: hm.map((mm => {
              let [Hm, dm] = mm;
              const Dm = Fm.has(Hm);
              return (0, hA.jsxs)("li", {
                children: [(0, hA.jsxs)(IF, {
                  item: Hm,
                  itemNames: Um,
                  children: [(0, hA.jsx)("span", {
                    className: "Baf2CoreBankAmount",
                    children: dm
                  }), Dm && (0, hA.jsx)("em", {
                    className: "Baf2CoreBankPausedTag",
                    children: Am(`${XF}coreBankPausedTag`)
                  })]
                }), (0, hA.jsxs)("span", {
                  className: "Baf2CoreBankActions",
                  children: [(0, hA.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton",
                    disabled: 0 === dm,
                    onClick: () => {
                      xm.send(sm, {
                        baf2CoreAction: "withdraw",
                        baf2CoreItem: Hm,
                        baf2CoreAmount: dm
                      })
                    },
                    children: Am(`${XF}coreTake`)
                  }), (0, hA.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton Secondary",
                    onClick: () => {
                      xm.send(sm, {
                        baf2CoreAction: "bankPause",
                        baf2CoreItem: Hm
                      }), Lm(Hm, !Dm)
                    },
                    children: Am(Dm ? `${XF}coreBankResume` : `${XF}coreBankStop`)
                  })]
                })]
              }, Hm)
            }))
          }), (0, hA.jsx)("p", {
            className: "Baf2CoreHint",
            children: Am(`${XF}coreBankNote`)
          })]
        })]
      })
    }
    const jF = "buildAFactory2Game:";

    function ZF(mm) {
      const Hm = Math.max(0, Math.floor(mm));
      return `${Math.floor(Hm/60)}:${String(Hm%60).padStart(2,"0")}`
    }

    function CF(mm) {
      let {
        item: Hm
      } = mm;
      return (0, hA.jsx)("div", {
        className: "Baf2PanelIcon",
        children: (0, hA.jsx)(Nx.c, {
          itemName: Hm,
          amount: 0
        })
      })
    }

    function nF() {
      return (0, hA.jsx)("div", {
        className: "Baf2PanelIcon Baf2CoreChargeBolt",
        children: (0, hA.jsx)(Ix.d, {
          name: "bolt"
        })
      })
    }

    function oF(mm) {
      let {
        charge: Hm,
        hint: Um,
        itemNames: dm
      } = mm;
      const xm = pD(),
        {
          t: Am
        } = (0, lx.I)(),
        [Dm, Bm, Pm, Lm, Fm, hm, bm] = Hm,
        [am, km] = function(mm) {
          var Hm;
          const [Um, dm] = vF((() => mm), mm);
          return [QF(null !== (Hm = Um.get("")) && void 0 !== Hm ? Hm : null, mm), mm => {
            dm("", mm)
          }]
        }(bm),
        Rm = am === bm ? hm : !am,
        lm = Lm >= Fm,
        Im = Dm.find((mm => {
          let [, Hm, Um] = mm;
          return Um < .9 * Hm
        }));
      let Nm = `${jF}coreChargeWaiting`,
        pm = {};
      return lm ? Nm = `${jF}coreChargeDone` : am ? Nm = `${jF}coreChargeStopped` : Rm && Um ? (Nm = `${jF}${Um[0]}`, pm = {
        item: (0, Vx.c)(Am, Um[1])
      }) : Rm && Im ? (Nm = `${jF}coreChargeShort`, pm = {
        item: (0, Vx.c)(Am, Im[0])
      }) : Rm && Bm > 0 && !Pm ? Nm = `${jF}coreChargePower` : Rm && (Nm = `${jF}coreChargeRunning`), (0, hA.jsxs)("div", {
        className: bx()("Baf2CoreCharge", {
          Waiting: !Rm && !lm,
          Done: lm
        }),
        children: [(0, hA.jsxs)("h4", {
          children: [Am(`${jF}coreChargeTitle`), (0, hA.jsx)("span", {
            children: Am(`${jF}coreChargeProgress`, {
              done: ZF(Lm),
              need: ZF(Fm)
            })
          })]
        }), (0, hA.jsx)("div", {
          className: "Baf2CoreChargeProgress",
          children: (0, hA.jsx)("div", {
            style: {
              width: 100 * Math.min(Lm, Fm) / Fm + "%"
            }
          })
        }), (0, hA.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [Dm.map((mm => {
            var Hm;
            let [Um, xm, Dm] = mm;
            const Bm = Dm >= .9 * xm;
            return (0, hA.jsxs)("li", {
              className: bx()({
                Done: Bm,
                Short: Rm && !Bm
              }),
              children: [(0, hA.jsx)(CF, {
                item: Um
              }), (0, hA.jsxs)("div", {
                className: "Baf2CoreNeedText",
                children: [(0, hA.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, hA.jsx)(sx.d, {
                    text: null !== (Hm = dm[Um]) && void 0 !== Hm ? Hm : Um
                  }), (0, hA.jsx)("span", {
                    children: Am(`${jF}coreChargeItem`, {
                      now: String(Dm),
                      need: String(xm)
                    })
                  })]
                }), (0, hA.jsx)("div", {
                  className: "Baf2CoreBar",
                  children: (0, hA.jsx)("div", {
                    style: {
                      width: `${Math.min(100,100*Dm/xm)}%`
                    }
                  })
                })]
              })]
            }, Um)
          })), Bm > 0 && (0, hA.jsxs)("li", {
            className: bx()("Baf2CoreChargePower", {
              Short: Rm && !Pm
            }),
            children: [(0, hA.jsx)(nF, {}), (0, hA.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, hA.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, hA.jsx)("span", {
                  children: Am(`${jF}coreChargePowerRow`, {
                    power: AH(Bm)
                  })
                })
              })
            })]
          })]
        }), (0, hA.jsx)("p", {
          className: "Baf2CoreHint",
          children: Am(Nm, pm)
        }), !lm && (Rm || am) && (0, hA.jsx)("button", {
          type: "button",
          className: bx()("Baf2CoreChargeToggle", {
            Stopped: am
          }),
          onClick: () => {
            xm.send(sm, {
              baf2CoreAction: "chargePause"
            }), km(!am)
          },
          children: Am(am ? `${jF}coreChargeRestart` : `${jF}coreChargeStop`)
        })]
      })
    }

    function zF(mm) {
      let {
        charge: Hm,
        reached: Um,
        itemNames: dm
      } = mm;
      const {
        t: xm
      } = (0, lx.I)();
      return (0, hA.jsxs)("div", {
        className: bx()("Baf2CoreCharge", {
          Done: Um
        }),
        children: [(0, hA.jsxs)("h4", {
          children: [xm(`${jF}coreChargeTitle`), (0, hA.jsx)("span", {
            children: xm(`${jF}coreChargeSpecTime`, {
              time: ZF(Hm.seconds)
            })
          })]
        }), (0, hA.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [Hm.items.map((mm => {
            var Hm;
            let {
              item: Am,
              amount: Dm
            } = mm;
            return (0, hA.jsxs)("li", {
              className: bx()({
                Done: Um
              }),
              children: [(0, hA.jsx)(CF, {
                item: Am
              }), (0, hA.jsx)("div", {
                className: "Baf2CoreNeedText",
                children: (0, hA.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, hA.jsx)(sx.d, {
                    text: null !== (Hm = dm[Am]) && void 0 !== Hm ? Hm : Am
                  }), (0, hA.jsx)("span", {
                    children: xm(`${jF}coreChargeSpecItem`, {
                      need: String(Dm)
                    })
                  })]
                })
              })]
            }, Am)
          })), Hm.powerPerS > 0 && (0, hA.jsxs)("li", {
            className: "Baf2CoreChargePower",
            children: [(0, hA.jsx)(nF, {}), (0, hA.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, hA.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, hA.jsx)("span", {
                  children: xm(`${jF}coreChargePowerRow`, {
                    power: AH(Hm.powerPerS)
                  })
                })
              })
            })]
          })]
        })]
      })
    }
    const JF = "buildAFactory2Game:";

    function uF(mm) {
      let {
        def: Hm,
        reached: Um,
        banked: dm,
        itemNames: xm
      } = mm;
      const {
        t: Am
      } = (0, lx.I)();
      return (0, hA.jsx)("ul", {
        className: "Baf2CoreCost",
        children: Hm.cost.map((mm => {
          let {
            item: Hm,
            amount: Dm
          } = mm;
          const Bm = Um ? 0 : dm(Hm);
          return (0, hA.jsx)("li", {
            children: (0, hA.jsx)(IF, {
              item: Hm,
              itemNames: xm,
              children: (0, hA.jsx)("span", {
                className: "Baf2CoreCostAmount",
                children: Bm > 0 ? Am(`${JF}coreBankedFor`, {
                  amount: String(Bm),
                  total: String(Dm)
                }) : `\xd7${Dm}`
              })
            })
          }, Hm)
        }))
      })
    }

    function TF(mm, Hm) {
      if (Hm >= Fm()) return mm(`${JF}coreMaxTier`);
      const Um = Lm[Hm + 1];
      return Um && !Um.startsWith("upgradeCore") ? mm(`${JF}coreGateQuest`, {
        quest: mm(`${JF}quest_${Um}`)
      }) : mm(`${JF}coreGateClosed`)
    }

    function eF() {
      const {
        t: mm
      } = (0, lx.I)(), Hm = pD(), Um = (0, dm.useRef)(null), xm = (0, dm.useRef)(Date.now());
      return qL(!0, Um), (0, hA.jsx)("div", {
        ref: Um,
        className: "Baf2CoreGrow",
        children: (0, hA.jsx)(PD.h, {
          className: "Baf2CoreGrowButton",
          onClick: () => {
            Date.now() - xm.current >= 600 && Hm.send(sm, {
              baf2CoreAction: "submit"
            })
          },
          children: mm(`${JF}coreGrow`)
        })
      })
    }

    function SF(mm) {
      let {
        message: Hm,
        itemNames: Um,
        next: dm
      } = mm;
      const xm = pD(),
        {
          t: Am
        } = (0, lx.I)(),
        Dm = Hm.baf2CoreTier,
        Bm = Hm.baf2CoreReady,
        Pm = Hm.baf2CoreNeeds.filter((mm => {
          let [, Hm, Um, dm] = mm;
          return dm > 0 && Hm < Um
        })),
        Lm = Hm.baf2CoreNeeds.every((mm => {
          let [, Hm, Um] = mm;
          return Hm >= Um
        })),
        Fm = Hm.baf2CoreKeep;
      return (0, hA.jsxs)("div", {
        className: "Baf2CoreBody",
        children: [(0, hA.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [Bm && (0, hA.jsx)(eF, {}), (0, hA.jsx)("h3", {
            children: Am(`${JF}coreBring`)
          }), (0, hA.jsx)("ul", {
            className: "Baf2CoreNeeds",
            children: Hm.baf2CoreNeeds.map((mm => {
              let [Hm, dm, Dm, Bm] = mm;
              return (0, hA.jsxs)("li", {
                className: bx()({
                  Done: dm >= Dm
                }),
                children: [(0, hA.jsx)("div", {
                  className: "Baf2PanelIcon",
                  children: (0, hA.jsx)(Nx.c, {
                    itemName: Hm,
                    amount: 0
                  })
                }), (0, hA.jsxs)("div", {
                  className: "Baf2CoreNeedText",
                  children: [(0, hA.jsxs)("div", {
                    className: "Baf2CoreNeedName",
                    children: [(0, hA.jsx)(sx.d, {
                      text: Um[Hm]
                    }), (0, hA.jsxs)("span", {
                      children: [dm, "/", Dm]
                    })]
                  }), (0, hA.jsxs)("div", {
                    className: "Baf2CoreBar",
                    children: [(0, hA.jsx)("div", {
                      style: {
                        width: 100 * dm / Dm + "%"
                      }
                    }), Bm > 0 && (0, hA.jsx)("div", {
                      className: "Baf2CoreBarHeld",
                      style: {
                        width: 100 * Bm / Dm + "%"
                      }
                    })]
                  })]
                }), Bm > 0 && dm < Dm && (0, hA.jsx)("button", {
                  type: "button",
                  className: "Baf2CoreDepositButton",
                  onClick: () => {
                    xm.send(sm, {
                      baf2CoreAction: "deposit",
                      baf2CoreItem: Hm
                    })
                  },
                  children: Am(`${JF}coreDeposit`, {
                    amount: String(Bm)
                  })
                })]
              }, Hm)
            }))
          }), Hm.baf2CoreCharge && (0, hA.jsx)(oF, {
            charge: Hm.baf2CoreCharge,
            hint: Hm.baf2CoreChargeHint,
            itemNames: Um
          }), !Bm && Pm.length > 1 && (0, hA.jsx)(PD.h, {
            className: "Baf2CoreHandOver",
            onClick: () => {
              xm.send(sm, {
                baf2CoreAction: "submit"
              })
            },
            children: Am(`${JF}coreHandOver`)
          }), !Bm && void 0 !== Fm && (0, hA.jsx)("p", {
            className: "Baf2CoreHint",
            children: Am(`${JF}coreKeepRest`, {
              item: (0, Vx.c)(Am, Fm)
            })
          }), !Bm && !Lm && 0 === Pm.length && void 0 === Fm && (0, hA.jsx)("p", {
            className: "Baf2CoreHint",
            children: Am(`${JF}coreNothingHeld`)
          }), (0, hA.jsx)(tF, {
            message: Hm,
            itemNames: Um
          })]
        }), (0, hA.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, hA.jsx)("h3", {
            children: Am(`${JF}coreRewards`)
          }), (0, hA.jsx)(MF, {
            def: dm,
            tier: Dm + 1,
            itemNames: Um
          })]
        })]
      })
    }

    function rF(mm) {
      let {
        message: Hm,
        itemNames: Um,
        shown: dm
      } = mm;
      const {
        t: xm
      } = (0, lx.I)(), Am = Hm.baf2CoreTier, Dm = Im(dm), Bm = dm <= Am, Pm = new Map(Hm.baf2CoreBanked), Lm = !Nm(Am, pm(Hm)) && dm === Am;
      return (0, hA.jsxs)("div", {
        className: bx()("Baf2CoreBody", {
          Locked: !Bm
        }),
        children: [(0, hA.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, hA.jsx)("h3", {
            children: xm(Bm ? `${JF}coreItTook` : `${JF}coreItNeeds`)
          }), 0 === Dm.cost.length && (0, hA.jsx)("p", {
            className: "Baf2CoreHint",
            children: xm(`${JF}coreTierStart`)
          }), Dm.cost.length > 0 && (0, hA.jsx)(uF, {
            def: Dm,
            reached: Bm,
            banked: mm => {
              var Hm;
              return function(mm, Hm, Um, dm) {
                let xm = mm;
                for (let Dm = Hm + 2; Dm <= Um; Dm++) {
                  var Am;
                  const mm = Im(Dm).cost.find((mm => mm.item === dm)),
                    Hm = Math.min(xm, null !== (Am = null === mm || void 0 === mm ? void 0 : mm.amount) && void 0 !== Am ? Am : 0);
                  if (Dm === Um) return Hm;
                  xm -= Hm
                }
                return 0
              }(null !== (Hm = Pm.get(mm)) && void 0 !== Hm ? Hm : 0, Am, dm, mm)
            },
            itemNames: Um
          }), Dm.charge && (0, hA.jsx)(zF, {
            charge: Dm.charge,
            reached: Bm,
            itemNames: Um
          }), Lm && (0, hA.jsxs)(hA.Fragment, {
            children: [(0, hA.jsx)("p", {
              className: "Baf2CoreHint",
              children: TF(xm, Am)
            }), (0, hA.jsx)(tF, {
              message: Hm,
              itemNames: Um
            })]
          })]
        }), (0, hA.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, hA.jsx)("h3", {
            children: xm(Bm ? `${JF}coreGave` : `${JF}coreLockedRewards`)
          }), (0, hA.jsx)(MF, {
            def: Dm,
            tier: dm,
            itemNames: Um
          })]
        })]
      })
    }

    function gF(mm, Hm) {
      const {
        key: Um,
        params: dm
      } = am(Hm - 1, {
        tier: "coreLockedHint",
        stage: "coreLockedStageHint",
        atomic: "coreLockedAtomicHint"
      });
      return mm(`${JF}${Um}`, dm)
    }
    const yF = "buildAFactory2Game:",
      EF = {
        coreTierReached: "coreStageReached",
        coreTierNext: "coreStageNext",
        coreTierLocked: "coreStageLocked"
      },
      VF = {
        coreTierReached: "coreAtomicReached",
        coreTierNext: "coreAtomicNext",
        coreTierLocked: "coreAtomicLocked"
      };

    function WF(mm) {
      let {
        view: Hm,
        close: Um,
        askIslands: xm
      } = mm;
      const {
        t: Am
      } = (0, lx.I)(), [Dm, Bm] = (0, dm.useState)(!1);
      (0, dm.useEffect)((() => {
        if (!Dm) return;
        const mm = window.setTimeout((() => {
          Bm(!1)
        }), qx.e);
        return () => {
          window.clearTimeout(mm)
        }
      }), [Dm]);
      const {
        message: Pm,
        itemNames: Lm
      } = Hm, Fm = Pm.baf2CoreTier, hm = Im(Fm), bm = Nm(Fm, pm(Pm)), [Rm, lm] = Pm.baf2CoreMachines, [sm, Mm] = Pm.baf2CoreBelts, Km = Pm.baf2CoreStorage, Qm = Pm.baf2CoreReady, [qm, cm] = (0, dm.useState)(null), Xm = (null === qm || void 0 === qm ? void 0 : qm.at) === Fm && qm.ready === Qm ? qm.tier : bm ? Fm + 1 : Fm;
      let tm = "coreTierLocked";
      Xm <= Fm ? tm = "coreTierReached" : Xm === Fm + 1 && (tm = "coreTierNext");
      const jm = Am(`${yF}${Im(Xm).nameKey}`),
        Zm = Xm === Fm + 1 ? bm : null,
        Cm = am(Xm, {
          tier: tm,
          stage: EF[tm],
          atomic: VF[tm]
        }),
        nm = Am(`${yF}${Cm.key}`, {
          ...Cm.params,
          name: jm
        }),
        om = am(Fm, km),
        zm = Am(`${yF}${om.key}`, {
          ...om.params,
          name: Am(`${yF}${hm.nameKey}`)
        });
      return (0, hA.jsx)(BD.d, {
        close: Um,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2CoreOverlay",
        children: (0, hA.jsxs)("section", {
          className: "Baf2Panel Baf2CorePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2CoreTitle",
          children: [(0, hA.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, hA.jsxs)("div", {
              children: [(0, hA.jsx)("h2", {
                id: "baf2CoreTitle",
                children: Am(`${yF}coreTitle`)
              }), void 0 !== Pm.baf2CoreIslandName && (0, hA.jsx)("p", {
                className: "Baf2CoreIsland",
                children: Pm.baf2CoreIslandName
              }), (0, hA.jsxs)("p", {
                className: "Baf2CoreStatus",
                children: [(0, hA.jsx)("span", {
                  children: zm
                }), (0, hA.jsx)("span", {
                  className: bx()({
                    Full: Rm >= lm
                  }),
                  children: Am(`${yF}coreMachineCount`, {
                    amount: String(Rm),
                    total: String(lm)
                  })
                }), (0, hA.jsx)("span", {
                  className: bx()({
                    Full: sm >= Mm
                  }),
                  children: Am(`${yF}coreBeltCount`, {
                    amount: String(sm),
                    total: String(Mm)
                  })
                }), void 0 !== Km && (0, hA.jsx)("span", {
                  className: bx()({
                    Full: Km[0] >= Km[1]
                  }),
                  children: Am(`${yF}coreStorageCount`, {
                    amount: String(Km[0]),
                    total: String(Km[1])
                  })
                })]
              })]
            }), (0, hA.jsxs)("div", {
              className: "Baf2CoreHeaderActions",
              children: [Pm.baf2CoreIslands && (0, hA.jsx)(PD.d, {
                className: "Baf2CoreIslandsButton",
                disabled: Dm,
                onClick: () => {
                  Bm(!0), xm()
                },
                children: Am(`${yF}islandsOpenButton`)
              }), (0, hA.jsx)(PD.f, {
                onClick: Um
              })]
            })]
          }), (0, hA.jsx)(RF, {
            tier: Fm,
            shown: Xm,
            Mk: mm => {
              cm({
                tier: mm,
                at: Fm,
                ready: Qm
              })
            }
          }), (0, hA.jsxs)("p", {
            className: "Baf2CoreLadderCaption",
            children: [nm, Xm > Fm + 1 && (0, hA.jsx)("span", {
              className: "Baf2CoreLockedHint",
              children: gF(Am, Xm)
            })]
          }), 6 === Xm && Xm > Fm && (0, hA.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: Am(`${yF}coreStagesNote`)
          }), 11 === Xm && Xm > Fm && (0, hA.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: Am(`${yF}coreAtomicNote`)
          }), Zm && (0, hA.jsx)(SF, {
            message: Pm,
            itemNames: Lm,
            next: Zm
          }), !Zm && (0, hA.jsx)(rF, {
            message: Pm,
            itemNames: Lm,
            shown: Xm
          })]
        })
      })
    }
    const OF = {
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
    const fF = [{
      item: "Machine Parts",
      nameKey: "item:machineParts",
      useKey: "buildAFactory2Game:dropSalvageParts"
    }, {
      item: Gx,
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

    function GF(mm) {
      return mm.baf2DropCometOreOnly ? "dropCometOre" : mm.baf2DropCometIsotope ? "seed" === mm.baf2DropCometIsotope ? "dropCometIsotopeSeed" : "dropCometIsotope" : "dropCometDistance"
    }

    function wF(mm) {
      let {
        message: Hm,
        quests: Um,
        close: xm,
        leave: Am
      } = mm;
      const Dm = pD(),
        {
          t: Bm
        } = (0, lx.I)(),
        Pm = (0, oL.h)(cx, Um.get()),
        Lm = function(mm) {
          var Hm;
          if (!Zm(mm.tutorial)) return null;
          const Um = mm.rows.find((mm => mm.current)),
            dm = Um ? OF[Um.key] : void 0;
          return null !== (Hm = null !== dm && void 0 !== dm ? dm : mm.side ? OF[mm.side.row.key] : void 0) && void 0 !== Hm ? Hm : null
        }(Pm),
        Fm = null === Pm.tier || ix(Pm.tier),
        hm = Fm ? fF : fF.filter((mm => {
          let {
            item: Hm
          } = mm;
          return Hm !== Gx
        })),
        [bm, am] = (0, dm.useState)(null),
        km = null !== bm && void 0 !== bm ? bm : !Hm.baf2DropFoundSalvage && Fm,
        Rm = Hm.baf2DropRuinDistance,
        lm = Hm.baf2DropComet,
        Im = Hm.baf2DropOldWorks,
        Nm = Hm.baf2DropGrove,
        sm = function(mm) {
          return 2 + Number(void 0 !== mm.baf2DropComet) + Number(!!mm.baf2DropOwedComet || void 0 !== mm.baf2DropOwedWaitMinutes) + Number(void 0 !== mm.baf2DropDigDistance) + Number(void 0 !== mm.baf2DropOldWorks) + Number(void 0 !== mm.baf2DropGrove)
        }(Hm),
        pm = mm => {
          Dm.send("baf2Drop", {
            baf2DropTo: mm
          }), Am()
        };
      let Mm = Bm("buildAFactory2Game:dropRuinNone");
      if (null !== Rm) {
        let mm = Hm.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
        Hm.baf2DropRuinOldWorks && (mm = "dropRuinOldWorks");
        const Um = void 0 === Hm.baf2DropRuinCluster ? Bm("buildAFactory2Game:dropRuinOpen") : Bm("buildAFactory2Game:dropRuinCluster", {
          count: String(Hm.baf2DropRuinCluster)
        });
        Mm = `${Bm(`buildAFactory2Game:${mm}`,{distance:String(Rm)})} ${Um}`
      }
      let Km = Bm("buildAFactory2Game:dropBelowDescription");
      void 0 !== Hm.baf2DropBelowLook && (Km = Bm("buildAFactory2Game:dropBelowLook", {
        look: Bm(Hm.baf2DropBelowLook)
      }));
      const Qm = "buildAFactory2Game:wildsRegion_survivorGrove" === Hm.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
        qm = LA(Bm, 60 * function(mm) {
          const [Hm, Um] = (0, dm.useState)((() => Date.now())), [xm, Am] = (0, dm.useState)(Hm);
          return (0, dm.useEffect)((() => {
            const mm = Date.now();
            Um(mm), Am(mm)
          }), [mm]), (0, dm.useEffect)((() => {
            const mm = window.setInterval((() => {
              Am(Date.now())
            }), 1e4);
            return () => {
              window.clearInterval(mm)
            }
          }), []), Math.max(1, mm.baf2DropRenewMinutes - Math.floor((xm - Hm) / 6e4))
        }(Hm)),
        cm = function(mm, Hm, Um) {
          return "ruin" === mm && !Um || "owed" === mm && !Hm.baf2DropOwedComet ? null : mm
        }(Lm, Hm, null !== Rm),
        Xm = function(mm) {
          for (var Hm = arguments.length, Um = new Array(Hm > 1 ? Hm - 1 : 0), dm = 1; dm < Hm; dm++) Um[dm - 1] = arguments[dm];
          return bx()("Baf2DropTile", ...Um, {
            Wanted: cm === mm
          })
        };
      return (0, hA.jsx)(BD.d, {
        close: xm,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, hA.jsxs)("section", {
          className: bx()("Baf2Panel Baf2DropMap", {
            Many: sm >= 5
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2DropMapTitle",
          children: [(0, hA.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, hA.jsxs)("div", {
              children: [(0, hA.jsx)("h2", {
                id: "baf2DropMapTitle",
                children: Bm("buildAFactory2Game:dropMapTitle")
              }), (0, hA.jsx)("p", {
                children: Bm("buildAFactory2Game:dropMapSubtitle")
              })]
            }), (0, hA.jsx)(PD.f, {
              onClick: xm
            })]
          }), (0, hA.jsxs)("div", {
            className: "Baf2DropTiles",
            children: [void 0 !== lm && (0, hA.jsxs)(PD.z, {
              className: Xm("comet", "Baf2DropComet"),
              onClick: () => {
                pm("comet")
              },
              children: [(0, hA.jsx)("strong", {
                children: Bm("buildAFactory2Game:dropComet")
              }), (0, hA.jsx)("span", {
                children: Bm(`buildAFactory2Game:${GF(Hm)}`, {
                  distance: String(lm)
                })
              })]
            }), Hm.baf2DropOwedComet && (0, hA.jsxs)(PD.z, {
              className: Xm("owed", "Baf2DropComet"),
              onClick: () => {
                pm("owed")
              },
              children: [(0, hA.jsx)("strong", {
                children: Bm("buildAFactory2Game:dropOwedComet")
              }), (0, hA.jsx)("span", {
                children: Hm.baf2DropOwedIsotope ? Bm("buildAFactory2Game:dropOwedIsotopeDescription") : Bm("buildAFactory2Game:dropOwedCometDescription")
              })]
            }), void 0 !== Hm.baf2DropOwedWaitMinutes && (0, hA.jsxs)(PD.z, {
              className: Xm("owed", "Baf2DropComet"),
              disabled: !0,
              onClick: () => {},
              children: [(0, hA.jsx)("strong", {
                children: Bm("buildAFactory2Game:dropOwedComet")
              }), (0, hA.jsx)("span", {
                children: Bm("buildAFactory2Game:dropOwedCometWait", {
                  minutes: String(Hm.baf2DropOwedWaitMinutes)
                })
              })]
            }), (0, hA.jsxs)(PD.d, {
              className: Xm("below"),
              onClick: () => {
                pm("below")
              },
              children: [(0, hA.jsx)("strong", {
                children: Bm("buildAFactory2Game:dropBelow")
              }), (0, hA.jsx)("span", {
                children: Km
              })]
            }), void 0 !== Hm.baf2DropDigDistance && (0, hA.jsxs)(PD.k, {
              className: Xm("dig"),
              onClick: () => {
                pm("dig")
              },
              children: [(0, hA.jsx)("strong", {
                children: Bm("buildAFactory2Game:dropDig")
              }), (0, hA.jsx)("span", {
                children: Bm("buildAFactory2Game:dropDigDescription", {
                  distance: String(Hm.baf2DropDigDistance),
                  y: PA(Hm.baf2DropDigY)
                })
              })]
            }), void 0 !== Nm && (0, hA.jsxs)(PD.k, {
              className: Xm("grove", "Baf2DropGrove"),
              onClick: () => {
                pm("grove")
              },
              children: [(0, hA.jsx)("strong", {
                children: Bm("buildAFactory2Game:dropGrove")
              }), (0, hA.jsx)("span", {
                children: Bm(`buildAFactory2Game:${Qm}`, {
                  distance: String(Nm)
                })
              })]
            }), (0, hA.jsxs)(PD.h, {
              className: Xm("ruin"),
              disabled: null === Rm,
              onClick: () => {
                pm("ruin")
              },
              children: [(0, hA.jsx)("strong", {
                children: Bm("buildAFactory2Game:dropRuin")
              }), (0, hA.jsx)("span", {
                children: Mm
              })]
            }), void 0 !== Im && (0, hA.jsxs)(PD.N, {
              className: Xm("works"),
              onClick: () => {
                pm("works")
              },
              children: [(0, hA.jsx)("strong", {
                children: Bm("buildAFactory2Game:dropOldWorks")
              }), (0, hA.jsx)("span", {
                children: Bm("buildAFactory2Game:dropOldWorksDescription", {
                  distance: String(Im)
                })
              })]
            })]
          }), (0, hA.jsx)("p", {
            className: "Baf2DropRenew",
            children: Bm("buildAFactory2Game:dropRenew", {
              time: qm
            })
          }), (0, hA.jsxs)("details", {
            className: "Baf2DropSalvage",
            open: km,
            onToggle: mm => {
              mm.currentTarget.open !== km && am(mm.currentTarget.open)
            },
            children: [(0, hA.jsx)("summary", {
              children: Bm("buildAFactory2Game:dropSalvageWhat")
            }), (0, hA.jsx)("p", {
              children: Bm("buildAFactory2Game:dropSalvageIntro")
            }), (0, hA.jsx)("ul", {
              children: hm.map((mm => {
                let {
                  item: Hm,
                  nameKey: Um,
                  useKey: dm,
                  params: xm
                } = mm;
                return (0, hA.jsxs)("li", {
                  children: [(0, hA.jsx)("span", {
                    className: "Baf2PanelIcon",
                    children: (0, hA.jsx)(Nx.c, {
                      itemName: Hm,
                      amount: 0
                    })
                  }), (0, hA.jsxs)("span", {
                    children: [(0, hA.jsx)("strong", {
                      children: Bm(Um)
                    }), ": ", Bm(dm, xm)]
                  })]
                }, Hm)
              }))
            })]
          })]
        })
      })
    }
    const YF = "buildAFactory2Game:";

    function iF(mm, Hm) {
      return mm.sendIslandEdit(dH, {
        baf2CoopAction: "leave",
        baf2IslandId: Hm.baf2IslandId
      })
    }

    function mh(mm) {
      let {
        card: Hm,
        canRename: Um,
        done: xm,
        t: Am
      } = mm;
      const Dm = pD(),
        [Bm, Pm] = (0, dm.useState)(Hm.baf2IslandName),
        Lm = mL(Bm),
        Fm = "" === Lm || HL(Lm),
        hm = () => {
          !Fm && Um && (Lm !== Hm.baf2IslandName ? xm(Dm.sendIslandEdit(UH, {
            baf2IslandsAction: "rename",
            baf2IslandId: Hm.baf2IslandId,
            baf2IslandName: Lm
          })) : xm(null))
        },
        bm = () => {
          xm(null)
        };
      return (0, hA.jsxs)("div", {
        className: "Baf2IslandForm",
        ...KL(bm),
        children: [(0, hA.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [Am(`${YF}islandsRenameLabel`), (0, hA.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: Bm,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: QL,
            onChange: mm => {
              Pm(mm.target.value)
            },
            ...ML(hm, bm)
          })]
        }), "" === Lm && (0, hA.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: Am(`${YF}islandsRenameEmpty`)
        }), HL(Lm) && (0, hA.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: Am(`${YF}islandsNameReserved`)
        }), (0, hA.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, hA.jsx)(PD.k, {
            disabled: Fm || !Um,
            onClick: hm,
            children: Am(`${YF}islandsRenameSave`)
          }), (0, hA.jsx)(PD.d, {
            onClick: bm,
            children: Am(`${YF}islandsCancel`)
          })]
        })]
      })
    }

    function Hh(mm) {
      let {
        card: Hm,
        canDelete: Um,
        done: xm,
        t: Am
      } = mm;
      const Dm = pD(),
        [Bm, Pm] = (0, dm.useState)(""),
        Lm = function(mm, Hm) {
          return mL(mm).toLowerCase() === mL(Hm).toLowerCase()
        }(Bm, Hm.baf2IslandName),
        Fm = () => {
          Lm && Um && xm(Dm.sendIslandEdit(UH, {
            baf2IslandsAction: "deleteIsland",
            baf2IslandId: Hm.baf2IslandId
          }))
        },
        hm = () => {
          xm(null)
        },
        bm = hL("name"),
        [am, km = ""] = Am(`${YF}islandsDeleteConfirm`, {
          name: bm
        }).split(bm);
      return (0, hA.jsxs)("div", {
        className: "Baf2IslandForm Delete",
        ...KL(hm),
        children: [(0, hA.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [(0, hA.jsxs)("span", {
            children: [am, (0, hA.jsx)("strong", {
              children: Hm.baf2IslandName
            }), km]
          }), (0, hA.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: Bm,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: QL,
            onChange: mm => {
              Pm(mm.target.value)
            },
            ...ML(Fm, hm)
          })]
        }), IL(Hm) && (0, hA.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Am(`${YF}islandsDeleteLeftBack`)
        }), (0, hA.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, hA.jsx)(PD.N, {
            disabled: !Lm || !Um,
            onClick: Fm,
            children: Am(`${YF}islandsDeleteForGood`)
          }), (0, hA.jsx)(PD.d, {
            onClick: hm,
            children: Am(`${YF}islandsCancel`)
          })]
        })]
      })
    }

    function Uh(mm) {
      let {
        members: Hm,
        t: Um
      } = mm;
      const dm = Hm.length;
      return (0, hA.jsxs)("p", {
        className: "Baf2IslandMembers",
        children: [(0, hA.jsxs)("span", {
          children: [1 === dm ? Um(`${YF}islandsPlayersOne`) : Um(`${YF}islandsPlayers`, {
            count: String(dm)
          }), " "]
        }), Hm.map(((mm, Hm) => (0, hA.jsxs)("span", {
          className: bx()("Baf2IslandMember", {
            Here: mm.baf2MemberHere
          }),
          title: mm.baf2MemberHere ? Um(`${YF}islandsPlayerHere`) : void 0,
          children: [mm.baf2MemberName, Hm < dm - 1 ? ", " : ""]
        }, mm.baf2MemberKey)))]
      })
    }

    function dh(mm) {
      let {
        card: Hm,
        answered: Um,
        nowMs: xm,
        t: Am
      } = mm;
      const Dm = pD(),
        [Bm, Pm] = (0, dm.useState)(new Map),
        Lm = IL(Hm);
      if (!Lm) return null;
      return (0, hA.jsxs)("div", {
        className: "Baf2IslandLeft",
        children: [(0, hA.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: Am(`${YF}islandsLeftTitle`)
        }), (0, hA.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: Lm.left.map((mm => {
            const dm = mm.baf2LeftKey,
              Fm = sL(Bm.get(dm), Um, xm),
              hm = function(mm) {
                return 1 === mm ? [`${GP}islandsLeftItemsOne`] : [`${GP}islandsLeftItems`, {
                  count: String(mm)
                }]
              }(mm.baf2LeftItems);
            return (0, hA.jsx)("li", {
              className: bx()("Baf2IslandPerson", {
                Pending: Fm
              }),
              children: (0, hA.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, hA.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: mm.baf2LeftName
                }), (0, hA.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: Am(hm[0], hm[1])
                }), Lm.claim && (0, hA.jsx)(PD.k, {
                  className: "Baf2IslandPersonButton",
                  disabled: Fm,
                  onClick: () => {
                    (mm => {
                      const Um = Dm.sendIslandEdit(dH, {
                        baf2CoopAction: "claim",
                        baf2IslandId: Hm.baf2IslandId,
                        baf2LeftKey: mm
                      });
                      Pm((Hm => new Map(Hm).set(mm, {
                        atMs: Date.now(),
                        answer: Um
                      })))
                    })(dm)
                  },
                  children: Am(`${YF}islandsClaim`)
                })]
              })
            }, dm)
          }))
        }), Lm.goThere && (0, hA.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Am(`${YF}islandsClaimGoThere`)
        })]
      })
    }

    function xh(mm) {
      let {
        card: Hm,
        view: Um,
        blocked: xm,
        maxIslands: Am,
        answered: Dm,
        nowMs: Bm,
        done: Pm,
        openSocial: Lm,
        t: Fm
      } = mm;
      const hm = pD(),
        [bm, am] = (0, dm.useState)(new Map),
        [km, Rm] = (0, dm.useState)(new Map),
        [lm, Im] = (0, dm.useState)(null),
        Nm = (0, dm.useRef)(null);
      XL(Nm);
      const sm = Hm.baf2IslandId,
        pm = Hm.baf2IslandCoop,
        Mm = null !== pm && void 0 !== pm && pm.baf2CoopMembers.some((mm => mm.baf2MemberKey === lm)) ? lm : null,
        Km = function(mm, Hm) {
          const Um = mm.baf2IslandCoop;
          return Um && NL(Um) || null !== Hm ? void 0 : mm.baf2IslandInvitable
        }(Hm, xm),
        Qm = function(mm, Hm) {
          const Um = mm.baf2IslandCoop;
          return Um && NL(Um) ? {
            key: `${GP}islandsCoopFull`,
            params: {
              max: String(Um.baf2CoopMax)
            }
          } : void 0 !== mm.baf2IslandInvitable && null === Hm || Um && !Um.baf2CoopManageHere ? null : "degraded" === Hm || "stuck" === Hm ? {
            key: `${GP}islandsInviteNotLoaded`
          } : null === Hm || function(mm) {
            return "notHome" === mm || "wilds" === mm || "visiting" === mm
          }(Hm) || AL(Hm) ? {
            key: `${GP}islandsInviteGoThere`
          } : {
            key: `${GP}islandsInviteBusy`
          }
        }(Hm, xm),
        qm = () => {
          var mm;
          Im(null), null === (mm = Nm.current) || void 0 === mm || mm.focus()
        };
      return (0, hA.jsxs)("div", {
        ref: Nm,
        tabIndex: -1,
        className: "Baf2IslandForm Baf2IslandPeople",
        ...KL(null === Mm ? Pm : qm),
        children: [pm && (0, hA.jsxs)(hA.Fragment, {
          children: [(0, hA.jsx)("p", {
            className: "Baf2IslandFormTitle",
            children: Fm(`${YF}islandsPlayersTitle`, {
              count: String(pm.baf2CoopMembers.length),
              max: String(pm.baf2CoopMax)
            })
          }), (0, hA.jsx)("ul", {
            className: "Baf2IslandPeopleList",
            children: pm.baf2CoopMembers.map(((mm, Hm) => {
              const dm = mm.baf2MemberKey,
                xm = sL(bm.get(dm), Dm, Bm);
              return (0, hA.jsxs)("li", {
                className: bx()("Baf2IslandPerson", {
                  Pending: xm
                }),
                children: [(0, hA.jsxs)("div", {
                  className: "Baf2IslandPersonRow",
                  children: [(0, hA.jsx)("span", {
                    className: bx()("Baf2IslandPersonName", {
                      Here: mm.baf2MemberHere
                    }),
                    children: mm.baf2MemberName
                  }), mm.baf2MemberHere && (0, hA.jsx)("span", {
                    className: "Baf2IslandPersonTag",
                    children: Fm(`${YF}islandsPlayerHere`)
                  }), 0 === Hm && (0, hA.jsx)("span", {
                    className: "Baf2IslandPersonTag Owner",
                    children: Fm(`${YF}islandsPlayerOwner`)
                  }), Um.remove && Hm > 0 && !xm && Mm !== dm && (0, hA.jsx)(PD.Q, {
                    className: "Baf2IslandPersonButton",
                    onClick: () => {
                      var mm;
                      Im(dm), null === (mm = Nm.current) || void 0 === mm || mm.focus()
                    },
                    children: Fm(`${YF}islandsRemove`)
                  })]
                }), Mm === dm && (0, hA.jsxs)("div", {
                  className: "Baf2IslandConfirm",
                  children: [(0, hA.jsx)("p", {
                    children: bL(Fm, `${YF}islandsRemoveConfirm`, {
                      player: mm.baf2MemberName
                    })
                  }), (0, hA.jsxs)("div", {
                    className: "Baf2IslandButtons",
                    children: [(0, hA.jsx)(PD.N, {
                      onClick: () => {
                        (mm => {
                          const Hm = hm.sendIslandEdit(dH, {
                            baf2CoopAction: "removeMember",
                            baf2IslandId: sm,
                            baf2MemberKey: mm.baf2MemberKey
                          });
                          am((Um => new Map(Um).set(mm.baf2MemberKey, {
                            atMs: Date.now(),
                            answer: Hm
                          }))), qm()
                        })(mm)
                      },
                      children: Fm(`${YF}islandsRemoveYes`)
                    }), (0, hA.jsx)(PD.d, {
                      onClick: qm,
                      children: Fm(`${YF}islandsCancel`)
                    })]
                  })]
                })]
              }, dm)
            }))
          })]
        }), (void 0 !== Km || null !== Qm) && (0, hA.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: Fm(`${YF}islandsInviteTitle`)
        }), !pm && (void 0 !== Km || null !== Qm) && (0, hA.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Fm(`${YF}islandsInviteShareNote`)
        }), 0 === (null === Km || void 0 === Km ? void 0 : Km.length) && (0, hA.jsx)(Ah, {
          openSocial: Lm,
          t: Fm
        }), void 0 !== Km && Km.length > 0 && (0, hA.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: Km.map((mm => {
            const Hm = !0 === mm.baf2InvitableSent || sL(km.get(mm.baf2InvitableId), Dm, Bm);
            return (0, hA.jsx)("li", {
              className: "Baf2IslandPerson",
              children: (0, hA.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, hA.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: mm.baf2InvitableName
                }), mm.baf2InvitableFull && !Hm && (0, hA.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: Fm(`${YF}islandsInviteTheirFull`, {
                    max: String(Am)
                  })
                }), (Hm || !mm.baf2InvitableFull) && (0, hA.jsx)(PD.k, {
                  className: "Baf2IslandPersonButton",
                  disabled: Hm,
                  onClick: () => {
                    (mm => {
                      const Hm = hm.sendIslandEdit(dH, {
                        baf2CoopAction: "invite",
                        baf2IslandId: sm,
                        baf2InvitableId: mm
                      });
                      Rm((Um => new Map(Um).set(mm, {
                        atMs: Date.now(),
                        answer: Hm
                      })))
                    })(mm.baf2InvitableId)
                  },
                  children: Fm(Hm ? `${YF}islandsInvited` : `${YF}islandsInvite`)
                })]
              })
            }, mm.baf2InvitableId)
          }))
        }), Qm && (0, hA.jsx)(ZL, {
          note: Qm,
          t: Fm
        }), (0, hA.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, hA.jsx)(PD.d, {
            onClick: Pm,
            children: Fm(`${YF}islandsDone`)
          })
        })]
      })
    }

    function Ah(mm) {
      let {
        openSocial: Hm,
        t: Um
      } = mm;
      return (0, hA.jsxs)(hA.Fragment, {
        children: [(0, hA.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Um(Hm ? `${YF}islandsInviteNobody` : `${YF}islandsInviteNobodyGuest`)
        }), Hm && (0, hA.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, hA.jsx)(PD.d, {
            onClick: Hm,
            children: Um("socialBar:social")
          })
        })]
      })
    }

    function Dh(mm) {
      let {
        className: Hm,
        text: Um,
        ConfirmButton: xm,
        confirmLabel: Am,
        canConfirm: Dm,
        send: Bm,
        done: Pm,
        t: Lm
      } = mm;
      const Fm = (0, dm.useRef)(null);
      XL(Fm);
      const hm = () => {
        Pm(null)
      };
      return (0, hA.jsxs)("div", {
        ref: Fm,
        tabIndex: -1,
        className: bx()("Baf2IslandForm", Hm),
        ...KL(hm),
        children: [(0, hA.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: Um
        }), (0, hA.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, hA.jsx)(xm, {
            disabled: !Dm,
            onClick: () => {
              Dm && Pm(Bm())
            },
            children: Am
          }), (0, hA.jsx)(PD.d, {
            onClick: hm,
            children: Lm(`${YF}islandsCancel`)
          })]
        })]
      })
    }

    function Bh(mm) {
      return "hidden" !== mm
    }

    function Ph(mm) {
      var Hm, Um;
      let {
        card: xm,
        keepOwn: Am,
        blocked: Dm,
        maxIslands: Bm,
        serverNowMs: Pm,
        nowMs: Lm,
        actions: Fm,
        full: hm,
        waits: bm,
        answered: am,
        mode: km,
        setMode: Rm,
        pending: lm,
        onSent: Im,
        switchTo: Nm,
        leave: sm,
        coopOn: pm,
        openSocial: Mm,
        t: Km
      } = mm;
      const Qm = pD(),
        qm = xm.baf2IslandActive,
        cm = qm ? null : function(mm, Hm) {
          if (mm <= 0) return null;
          const Um = Hm - mm;
          if (Um < xA) return [`${GP}islandsPlayedJustNow`];
          if (Um < wP) return [`${GP}islandsPlayedMinutes`, {
            minutes: String(Math.floor(Um / xA))
          }];
          if (Um < YP) return [`${GP}islandsPlayedHours`, {
            hours: String(Math.floor(Um / wP))
          }];
          const dm = Math.floor(Um / YP);
          return 1 === dm ? [`${GP}islandsPlayedDay`] : [`${GP}islandsPlayedDays`, {
            days: String(dm)
          }]
        }(xm.baf2IslandLastPlayedMs, Pm),
        Xm = void 0 === (tm = xm.baf2IslandItems) ? null : 0 === tm ? [`${GP}islandsItemsNone`] : 1 === tm ? [`${GP}islandsItemsOne`] : [`${GP}islandsItems`, {
          count: String(tm)
        }];
      var tm;
      const jm = function(mm) {
          return mm ? 1 === mm ? [`${GP}islandsWaitingOne`] : [`${GP}islandsWaiting`, {
            count: String(mm)
          }] : null
        }(xm.baf2IslandWaiting),
        Zm = xm.baf2IslandUnreadable,
        Cm = xm.baf2IslandCoop,
        nm = lL(xm, Fm, Am, hm, pm, Dm),
        om = (0, dm.useRef)(null);
      qL(null !== km, om);
      const zm = () => {
          var mm;
          Rm(null), null === (mm = om.current) || void 0 === mm || mm.focus()
        },
        Jm = (mm, Hm) => {
          zm(), null !== mm && Im(mm, Hm)
        },
        um = (mm, Hm) => Km(`${YF}${mm}`, {
          time: LA(Km, Hm)
        });
      return (0, hA.jsxs)("li", {
        ref: om,
        tabIndex: -1,
        className: bx()("Baf2IslandCard", {
          Active: qm,
          Pending: lm,
          Shared: void 0 !== Cm
        }),
        children: [(0, hA.jsxs)("div", {
          className: "Baf2IslandHead",
          children: [(0, hA.jsx)("strong", {
            className: "Baf2IslandName",
            children: xm.baf2IslandName
          }), qm && (0, hA.jsx)("span", {
            className: "Baf2IslandBadge",
            children: Km(`${YF}islandsOnThis`)
          }), Cm && (0, hA.jsx)("span", {
            className: "Baf2IslandBadge Shared",
            children: Km(`${YF}islandsShared`)
          })]
        }), "member" === (null === Cm || void 0 === Cm ? void 0 : Cm.baf2CoopRole) && (0, hA.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: bL(Km, `${YF}islandsSharedBy`, {
            owner: Cm.baf2CoopOwner
          })
        }), void 0 !== Zm && (0, hA.jsx)("p", {
          className: "Baf2IslandUnreadable",
          children: Km("newer" === Zm ? `${YF}islandsUnreadable` : `${YF}islandsDamaged`)
        }), "corrupt" === Zm && hm && (0, hA.jsx)("p", {
          className: "Baf2IslandStats",
          children: Km(`${YF}islandsDamagedFull`)
        }), void 0 === Zm && (0, hA.jsxs)(hA.Fragment, {
          children: [(0, hA.jsx)(jL, {
            tier: xm.baf2IslandTier,
            t: Km
          }), (0, hA.jsxs)("p", {
            className: "Baf2IslandStats",
            children: [(0, hA.jsx)("span", {
              children: 1 === xm.baf2IslandQuestsDone ? Km(`${YF}islandsQuestsDoneOne`) : Km(`${YF}islandsQuestsDone`, {
                count: String(xm.baf2IslandQuestsDone)
              })
            }), (0, hA.jsx)("span", {
              children: 1 === xm.baf2IslandMachines ? Km(`${YF}islandsMachinesOne`) : Km(`${YF}islandsMachines`, {
                count: String(xm.baf2IslandMachines)
              })
            }), Xm && (0, hA.jsx)("span", {
              children: Km(Xm[0], Xm[1])
            }), jm && (0, hA.jsx)("span", {
              className: "Baf2IslandWaiting",
              children: Km(jm[0], jm[1])
            }), cm && (0, hA.jsx)("span", {
              children: Km(cm[0], cm[1])
            })]
          })]
        }), Cm && void 0 === Cm.baf2CoopState && "people" !== km && (0, hA.jsx)(Uh, {
          members: Cm.baf2CoopMembers,
          t: Km
        }), null === km && (0, hA.jsx)(dh, {
          card: xm,
          answered: am,
          nowMs: Lm,
          t: Km
        }), nm.note && (0, hA.jsx)(ZL, {
          note: nm.note,
          className: bx()({
            Unreachable: void 0 !== (null === Cm || void 0 === Cm ? void 0 : Cm.baf2CoopState)
          }),
          t: Km
        }), "rename" === km && (0, hA.jsx)(mh, {
          card: xm,
          canRename: "enabled" === nm.rename,
          done: Jm,
          t: Km
        }), "delete" === km && (0, hA.jsx)(Hh, {
          card: xm,
          canDelete: "enabled" === nm.delete,
          done: mm => {
            Jm(mm, Cm ? "delete" : void 0)
          },
          t: Km
        }), "people" === km && (0, hA.jsx)(xh, {
          card: xm,
          view: nm,
          blocked: Dm,
          maxIslands: Bm,
          answered: am,
          nowMs: Lm,
          done: zm,
          openSocial: Mm,
          t: Km
        }), "leave" === km && (0, hA.jsx)(Dh, {
          className: "Leave",
          text: bL(Km, `${YF}islandsLeaveConfirm`, {
            island: xm.baf2IslandName,
            owner: null !== (Hm = null === (Um = xm.baf2IslandCoop) || void 0 === Um ? void 0 : Um.baf2CoopOwner) && void 0 !== Hm ? Hm : ""
          }),
          ConfirmButton: PD.N,
          confirmLabel: Km(`${YF}islandsLeaveYes`),
          canConfirm: "enabled" === nm.leave,
          send: () => iF(Qm, xm),
          done: mm => {
            Jm(mm, "leave"), null !== mm && qm && sm()
          },
          t: Km
        }), "unshare" === km && (0, hA.jsx)(Dh, {
          className: "Unshare",
          text: bL(Km, `${YF}islandsStopSharingConfirm`, {
            island: xm.baf2IslandName
          }),
          ConfirmButton: PD.k,
          confirmLabel: Km(`${YF}islandsStopSharing`),
          canConfirm: "enabled" === nm.unshare,
          send: () => Qm.sendIslandEdit(dH, {
            baf2CoopAction: "unshare",
            baf2IslandId: xm.baf2IslandId
          }),
          done: mm => {
            Jm(mm), null !== mm && sm()
          },
          t: Km
        }), null === km && !lm && (0, hA.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": xm.baf2IslandName,
          children: [Bh(nm.switch) && (0, hA.jsx)(PD.k, {
            disabled: "enabled" !== nm.switch,
            onClick: Nm,
            children: "tryAgain" === nm.switchLabel ? Km(`${YF}islandsTryAgain`) : bm.switch > 0 ? um("islandsSwitchIn", bm.switch) : Km(`${YF}islandsSwitch`)
          }), Bh(nm.rename) && (0, hA.jsx)(PD.d, {
            disabled: "enabled" !== nm.rename,
            onClick: () => {
              Rm("rename")
            },
            children: Km(`${YF}islandsRename`)
          }), Bh(nm.people) && (0, hA.jsx)(PD.d, {
            disabled: "enabled" !== nm.people,
            onClick: () => {
              Rm("people")
            },
            children: Km("players" === nm.peopleLabel ? `${YF}islandsPlayersButton` : `${YF}islandsInviteButton`)
          }), Bh(nm.unshare) && (0, hA.jsx)(PD.d, {
            disabled: "enabled" !== nm.unshare,
            onClick: () => {
              Rm("unshare")
            },
            children: Km(`${YF}islandsStopSharing`)
          }), Bh(nm.dismiss) && (0, hA.jsx)(PD.d, {
            disabled: "enabled" !== nm.dismiss,
            onClick: () => {
              Im(iF(Qm, xm), "dismiss"), qm && sm()
            },
            children: Km(`${YF}islandsDismiss`)
          }), Bh(nm.leave) && (0, hA.jsx)(PD.Q, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== nm.leave,
            onClick: () => {
              Rm("leave")
            },
            children: qm && bm.switch > 0 ? um("islandsLeaveIn", bm.switch) : Km(`${YF}islandsLeave`)
          }), Bh(nm.delete) && (0, hA.jsx)(PD.Q, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== nm.delete,
            onClick: () => {
              Rm("delete")
            },
            children: bm.change > 0 && nm.deleteWaits ? um("islandsDeleteIn", bm.change) : Km(`${YF}islandsDelete`)
          })]
        })]
      })
    }
    const Lh = "buildAFactory2Game:";

    function Fh(mm) {
      let {
        invite: Hm,
        actions: Um,
        full: xm,
        maxIslands: Am,
        waitSeconds: Dm,
        focus: Bm,
        focused: Pm,
        join: Lm,
        decline: Fm,
        t: hm
      } = mm;
      const [bm, am] = (0, dm.useState)(!1), km = (0, dm.useRef)(null);
      qL(bm, km), (0, dm.useEffect)((() => {
        var mm;
        Bm && (am(!0), null === (mm = km.current) || void 0 === mm || mm.focus(), Pm())
      }), [Bm, Pm]);
      const Rm = function(mm, Hm, Um, dm, xm) {
          return Um ? {
            join: !1,
            note: {
              key: `${GP}islandsJoinTooMany`,
              params: {
                max: String(dm)
              }
            }
          } : mm.baf2InvitePlayers >= xm ? {
            join: !1,
            note: {
              key: `${GP}islandsJoinFull`
            }
          } : {
            join: Hm.switch,
            note: null
          }
        }(Hm, Um, xm, Am, 10),
        lm = Hm.baf2InviteIsland,
        Im = Hm.baf2InvitePlayers,
        Nm = () => {
          var mm;
          am(!1), null === (mm = km.current) || void 0 === mm || mm.focus()
        },
        sm = Dm > 0 && null === Rm.note ? hm(`${Lh}islandsJoinIn`, {
          time: LA(hm, Dm)
        }) : hm(`${Lh}islandsJoin`);
      return (0, hA.jsxs)("li", {
        ref: km,
        tabIndex: -1,
        className: "Baf2IslandCard Invite",
        ...bm ? KL(Nm) : {},
        children: [(0, hA.jsx)("div", {
          className: "Baf2IslandHead",
          children: (0, hA.jsx)("strong", {
            className: "Baf2IslandName",
            children: lm
          })
        }), (0, hA.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: bL(hm, `${Lh}islandsInvitedBy`, {
            owner: Hm.baf2InviteOwner
          })
        }), (0, hA.jsx)(jL, {
          tier: Hm.baf2InviteTier,
          t: hm
        }), (0, hA.jsx)("p", {
          className: "Baf2IslandStats",
          children: (0, hA.jsx)("span", {
            children: 1 === Im ? hm(`${Lh}islandsPlayersCountOne`) : hm(`${Lh}islandsPlayersCount`, {
              count: String(Im)
            })
          })
        }), Rm.note && (0, hA.jsx)(ZL, {
          note: Rm.note,
          t: hm
        }), bm && (0, hA.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: bL(hm, `${Lh}islandsJoinConfirm`, {
            island: lm
          })
        }), !bm && (0, hA.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": lm,
          children: [(0, hA.jsx)(PD.k, {
            disabled: !Rm.join,
            onClick: () => {
              var mm;
              am(!0), null === (mm = km.current) || void 0 === mm || mm.focus()
            },
            children: sm
          }), (0, hA.jsx)(PD.d, {
            onClick: Fm,
            children: hm(`${Lh}islandsDecline`)
          })]
        }), bm && (0, hA.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, hA.jsx)(PD.k, {
            disabled: !Rm.join,
            onClick: Lm,
            children: hm(`${Lh}islandsJoinYes`)
          }), (0, hA.jsx)(PD.d, {
            onClick: Nm,
            children: hm(`${Lh}islandsCancel`)
          })]
        })]
      })
    }

    function hh(mm) {
      let {
        invites: Hm,
        actions: Um,
        full: dm,
        maxIslands: xm,
        waitSeconds: Am,
        focus: Dm,
        focused: Bm,
        leave: Pm,
        declined: Lm,
        t: Fm
      } = mm;
      const hm = pD();
      return (0, hA.jsxs)("section", {
        className: "Baf2IslandInvites",
        "aria-labelledby": "baf2IslandInvitesTitle",
        children: [(0, hA.jsx)("h3", {
          id: "baf2IslandInvitesTitle",
          children: Fm(`${Lh}islandsInvitesTitle`)
        }), (0, hA.jsx)("ul", {
          className: "Baf2IslandCards",
          children: Hm.map((mm => {
            const Hm = mm.baf2InviteId;
            return (0, hA.jsx)(Fh, {
              invite: mm,
              actions: Um,
              full: dm,
              maxIslands: xm,
              waitSeconds: Am,
              focus: Dm === Hm,
              focused: Bm,
              join: () => {
                hm.send(dH, {
                  baf2CoopAction: "accept",
                  baf2InviteId: Hm
                }), Pm()
              },
              decline: () => {
                hm.send(dH, {
                  baf2CoopAction: "decline",
                  baf2InviteId: Hm
                }), Lm(Hm)
              },
              t: Fm
            }, Hm)
          }))
        })]
      })
    }
    const bh = "buildAFactory2Game:";

    function ah(mm) {
      let {
        cards: Hm,
        activeName: Um,
        canStart: xm,
        waitSeconds: Am,
        leave: Dm,
        t: Bm
      } = mm;
      const Pm = pD(),
        [Lm, Fm] = (0, dm.useState)(!1),
        [hm, bm] = (0, dm.useState)(""),
        am = (0, dm.useRef)(null);
      qL(Lm, am), (0, dm.useEffect)((() => {
        var mm;
        Lm && (null === (mm = am.current) || void 0 === mm || mm.focus())
      }), [Lm]);
      const km = UL(Hm),
        Rm = mL(hm),
        lm = HL(Rm),
        Im = () => {
          xm && !lm && (Pm.send(UH, {
            baf2IslandsAction: "new",
            baf2IslandName: Rm === km ? "" : Rm
          }), Dm())
        },
        Nm = () => {
          var mm;
          Fm(!1), null === (mm = am.current) || void 0 === mm || mm.focus()
        };
      return (0, hA.jsxs)("li", {
        ref: am,
        tabIndex: -1,
        className: "Baf2IslandCard New",
        ...Lm ? KL(Nm) : {},
        children: [(0, hA.jsx)("strong", {
          className: "Baf2IslandName",
          children: Bm(`${bh}islandsNewTitle`)
        }), !Lm && (0, hA.jsx)("p", {
          className: "Baf2IslandStats",
          children: Bm(`${bh}islandsNewNote`)
        }), Lm && (0, hA.jsxs)(hA.Fragment, {
          children: [(0, hA.jsx)("p", {
            className: "Baf2IslandNewConfirm",
            children: bL(Bm, `${bh}islandsNewConfirm`, {
              name: Um
            })
          }), (0, hA.jsxs)("label", {
            className: "Baf2IslandFormLabel",
            children: [Bm(`${bh}islandsNewNameLabel`), (0, hA.jsx)("input", {
              type: "text",
              className: "Baf2IslandInput",
              value: hm,
              placeholder: km,
              maxLength: 24,
              autoComplete: "off",
              spellCheck: !1,
              enterKeyHint: "go",
              onFocus: QL,
              onChange: mm => {
                bm(mm.target.value)
              },
              ...ML(Im, Nm)
            })]
          }), lm && (0, hA.jsx)("p", {
            className: "Baf2IslandFormNote",
            children: Bm(`${bh}islandsNameReserved`)
          })]
        }), (0, hA.jsxs)("div", {
          className: bx()("Baf2IslandButtons", {
            Stacked: Lm
          }),
          children: [(0, hA.jsx)(PD.k, {
            disabled: !xm || Lm && lm,
            onClick: () => {
              if (!Lm) return bm(km), void Fm(!0);
              Im()
            },
            children: Am > 0 ? Bm(`${bh}islandsNewIn`, {
              time: LA(Bm, Am)
            }) : Bm(Lm ? `${bh}islandsNewConfirmButton` : `${bh}islandsNew`)
          }), Lm && (0, hA.jsx)(PD.d, {
            onClick: Nm,
            children: Bm(`${bh}islandsCancel`)
          })]
        })]
      })
    }

    function kh(mm) {
      var Hm, Um;
      let {
        message: xm,
        arrivedAtMs: Am,
        close: Dm,
        leave: Bm,
        openSocial: Pm
      } = mm;
      const Lm = pD(),
        {
          t: Fm
        } = (0, lx.I)(),
        hm = tL(1e3),
        [bm, am] = (0, dm.useState)(null),
        [km, Rm] = (0, dm.useState)(new Map),
        [lm, Im] = (0, dm.useState)(new Set),
        Nm = xm.baf2IslandCards,
        sm = function(mm, Hm, Um, dm) {
          return (null !== mm && void 0 !== mm ? mm : []).filter((mm => Hm + mm.baf2InviteLeftMs > Um && !dm.has(mm.baf2InviteId)))
        }(xm.baf2IslandsInvites, Am, hm, lm),
        pm = sm.map((mm => mm.baf2InviteId)).join(" "),
        Mm = (0, dm.useRef)(null),
        Km = cL(Mm);
      vL(), (0, dm.useEffect)((() => {
        var mm, Hm;
        null !== (mm = Mm.current) && void 0 !== mm && mm.contains(document.activeElement) || (null === (Hm = Mm.current) || void 0 === Hm || Hm.focus())
      }), [xm, pm]), (0, dm.useEffect)((() => {
        Rm((mm => function(mm, Hm, Um, dm) {
          const xm = new Map;
          for (const Am of Hm) {
            const Hm = mm.get(Am.baf2IslandId);
            Hm && (void 0 !== Hm.untilGone || dm < Hm.answer) && LL(Hm, Am, Um) && xm.set(Am.baf2IslandId, Hm)
          }
          return xm.size === mm.size ? mm : xm
        }(mm, xm.baf2IslandCards, Date.now(), xm.baf2IslandsAnswered)))
      }), [xm]);
      const Qm = iP(Am, xm.baf2IslandsWaitMs, hm),
        qm = xm.baf2IslandsBlocked,
        cm = DL(qm, Qm),
        Xm = function(mm, Hm) {
          const Um = DL(mm, 0);
          return {
            switch: Um.switch ? Hm : 0,
            change: Um.change ? Hm : 0
          }
        }(qm, Qm),
        tm = Nm.length >= xm.baf2IslandsMax,
        jm = Nm.length > 0,
        Zm = function(mm, Hm, Um) {
          return mm + Math.max(0, Um - Hm)
        }(xm.baf2IslandsNowMs, Am, hm),
        Cm = null !== (Hm = null === (Um = Nm.find((mm => mm.baf2IslandActive))) || void 0 === Um ? void 0 : Um.baf2IslandName) && void 0 !== Hm ? Hm : "",
        nm = function(mm) {
          const Hm = mm.filter(RL).length;
          return Hm <= 1 && Hm < mm.length
        }(Nm),
        om = !0 === xm.baf2IslandsCoop,
        zm = function(mm, Hm) {
          const Um = mm.find((mm => mm.baf2IslandActive)),
            dm = null === Um || void 0 === Um ? void 0 : Um.baf2IslandCoop;
          return Um && "member" === (null === dm || void 0 === dm ? void 0 : dm.baf2CoopRole) ? {
            key: `${GP}islandsKeepOwnMember`,
            names: {
              owner: dm.baf2CoopOwner,
              island: Um.baf2IslandName
            }
          } : {
            key: Hm ? `${GP}islandsKeepOwn` : `${GP}islandsKeepOwnSolo`
          }
        }(Nm, om),
        [Jm, um] = (0, dm.useState)(null);
      (0, dm.useEffect)((() => {
        void 0 !== xm.baf2IslandsFocusInvite && um(xm.baf2IslandsFocusInvite)
      }), [xm]);
      const Tm = (0, dm.useCallback)((() => {
          um(null)
        }), []),
        em = bm ? Nm.find((mm => mm.baf2IslandId === bm.id)) : void 0,
        Sm = bm && em && "hidden" !== lL(em, cm, nm, tm, om, qm)[bm.mode] ? bm : null;
      return (0, hA.jsx)(BD.d, {
        close: Dm,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, hA.jsxs)("section", {
          ref: Mm,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel",
          style: Km ? {
            marginTop: `${Km.marginTop}px`,
            maxHeight: `${Km.maxHeight}px`
          } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2IslandsTitle",
          children: [(0, hA.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, hA.jsxs)("div", {
              children: [(0, hA.jsx)("h2", {
                id: "baf2IslandsTitle",
                children: Fm(`${bh}islandsTitle`)
              }), jm && (0, hA.jsx)("p", {
                children: Fm(`${bh}islandsSubtitle`, {
                  count: String(Nm.length),
                  max: String(xm.baf2IslandsMax)
                })
              })]
            }), (0, hA.jsx)(PD.f, {
              ariaLabel: Fm(`${bh}islandsClose`),
              onClick: Dm
            })]
          }), (0, hA.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [null !== qm && (0, hA.jsx)("p", {
              className: "Baf2IslandsBlocked",
              children: bL(Fm, dL(qm, xL(Nm)), {
                island: Cm
              })
            }), jm && sm.length > 0 && (0, hA.jsx)(hh, {
              invites: sm,
              actions: cm,
              full: tm,
              maxIslands: xm.baf2IslandsMax,
              waitSeconds: Xm.switch,
              focus: Jm,
              focused: Tm,
              leave: Bm,
              declined: mm => {
                Im((Hm => new Set(Hm).add(mm)))
              },
              t: Fm
            }), jm && (0, hA.jsxs)(hA.Fragment, {
              children: [tm && (0, hA.jsx)("p", {
                className: "Baf2IslandsNote Full",
                children: Fm(`${bh}islandsFull`, {
                  max: String(xm.baf2IslandsMax)
                })
              }), (0, hA.jsx)("p", {
                className: "Baf2IslandsNote",
                children: bL(Fm, zm.key, zm.names)
              }), (0, hA.jsxs)("ul", {
                className: "Baf2IslandCards",
                children: [Nm.map((mm => {
                  const Hm = mm.baf2IslandId;
                  return (0, hA.jsx)(Ph, {
                    card: mm,
                    keepOwn: nm,
                    coopOn: om,
                    openSocial: Pm,
                    blocked: qm,
                    maxIslands: xm.baf2IslandsMax,
                    serverNowMs: Zm,
                    nowMs: hm,
                    actions: cm,
                    full: tm,
                    waits: Xm,
                    answered: xm.baf2IslandsAnswered,
                    mode: (null === Sm || void 0 === Sm ? void 0 : Sm.id) === Hm ? Sm.mode : null,
                    setMode: mm => {
                      am(null === mm ? null : {
                        id: Hm,
                        mode: mm
                      })
                    },
                    pending: LL(km.get(Hm), mm, hm),
                    onSent: (Um, dm) => {
                      Rm((xm => {
                        const Am = {
                          atMs: Date.now(),
                          from: mm.baf2IslandName,
                          answer: Um
                        };
                        return new Map(xm).set(Hm, dm ? {
                          ...Am,
                          untilGone: dm
                        } : Am)
                      }))
                    },
                    leave: Bm,
                    switchTo: () => {
                      Lm.send(UH, {
                        baf2IslandsAction: "switch",
                        baf2IslandId: Hm
                      }), Bm()
                    },
                    t: Fm
                  }, Hm)
                })), !tm && (0, hA.jsx)(ah, {
                  cards: Nm,
                  activeName: Cm,
                  canStart: cm.change,
                  waitSeconds: Xm.change,
                  leave: Bm,
                  t: Fm
                })]
              })]
            })]
          })]
        })
      })
    }
    var Rh = Um(5755);
    const lh = {
        all: "buildAFactory2Game:terminalChip_all",
        recent: "buildAFactory2Game:terminalChip_recent",
        gH: "buildAFactory2Game:terminalChip_ores",
        bars: "buildAFactory2Game:terminalChip_bars",
        parts: "buildAFactory2Game:terminalChip_parts",
        nuclear: "buildAFactory2Game:terminalChip_nuclear",
        farm: "buildAFactory2Game:terminalChip_farm",
        other: "buildAFactory2Game:terminalChip_other"
      },
      Ih = Object.keys(lh),
      Nh = new Set([...Object.keys(eH), ...[...qH.Press.recipes, ...qH["Wire Mill"].recipes].map((mm => mm.output))]),
      sh = /Uranium|Plutonium|Pellet|Glow Dust|Nova|Isotope|Graphite|Coolant|Nuclear/,
      ph = / Ore$|^Raw |^Coal$|Voltite|Diamond|Moonstone|Crystal/,
      Mh = / Bar$|Alloy$/,
      Kh = /Porkchop|Beef|Mutton|Venison|Steak/,
      Qh = /Wheat|Seed|Biomass|Fertiliser|Log$|Sapling|Planks|Wool|Leather|Bone|Moss|Bush|Melon|Carrot|Potato|Pumpkin|Apple|Flower/;
    const qh = (0, dm.memo)((function(mm) {
      let {
        item: Hm,
        name: Um,
        amount: dm,
        selected: xm,
        small: Am,
        onPick: Dm
      } = mm;
      return (0, hA.jsxs)("button", {
        type: "button",
        className: bx()("Baf2TermTile", {
          On: xm,
          Small: Am
        }),
        "aria-label": `${Um}: ${dm}`,
        "aria-pressed": xm,
        onClick: () => {
          Dm(Hm)
        },
        children: [(0, hA.jsx)("span", {
          className: "Baf2TermIcon",
          children: (0, hA.jsx)(Nx.c, {
            itemName: Hm,
            amount: 0
          })
        }), (0, hA.jsx)("span", {
          className: "Baf2TermCount",
          children: BA(dm, 1e4)
        }), !Am && (0, hA.jsx)("span", {
          className: "Baf2TermName",
          children: Um
        })]
      })
    }));

    function ch(mm) {
      let {
        store: Hm,
        close: Um,
        send: xm
      } = mm;
      const {
        t: Am
      } = (0, lx.I)(), {
        isTouchScreen: Dm
      } = (0, Bx.l)(["isTouchScreen"]);
      ! function(mm) {
        const [Hm, Um] = (0, dm.useState)(mm.version);
        (0, dm.useEffect)((() => (Um(mm.version), mm.subscribe((() => {
          Um(mm.version)
        })))), [mm])
      }(Hm);
      const [Bm, Pm] = (0, dm.useState)("all"), [Lm, Fm] = (0, dm.useState)(!1), [hm, bm] = (0, dm.useState)(""), [am, km] = (0, dm.useState)(""), [Rm, lm] = (0, dm.useState)(null), [Im, Nm] = (0, dm.useState)(!1), [sm, pm, Mm] = function() {
        const mm = (0, dm.useRef)(null),
          [Hm, Um] = (0, dm.useState)(!1),
          xm = () => {
            const Hm = mm.current;
            Um(null !== Hm && Hm.scrollLeft + Hm.clientWidth < Hm.scrollWidth - 1)
          };
        return (0, dm.useEffect)(xm), (0, dm.useEffect)((() => {
          const Hm = mm.current;
          if (!Hm) return;
          const Um = new ResizeObserver(xm);
          return Um.observe(Hm), () => {
            Um.disconnect()
          }
        }), []), [mm, Hm, xm]
      }(), Km = (0, dm.useMemo)((() => new Map), [Am]), Qm = mm => {
        let Hm = Km.get(mm);
        return void 0 === Hm && (Hm = function(mm, Hm) {
          const Um = /^(.+) \((.+)\)$/.exec(mm);
          return Um ? Hm(Um[2], Um[1]) : mm
        }((0, Vx.c)(Am, mm), ((mm, Hm) => Am("buildAFactory2Game:terminalTileKind", {
          kind: mm,
          base: Hm
        }))), Km.set(mm, Hm)), Hm
      }, qm = Hm.isReadOnly(), cm = Im && !qm, Xm = Hm.recent(), tm = Hm.items(), jm = am.trim().toLowerCase(), Zm = cm ? Hm.heldItems(Rm) : ("recent" === Bm ? Xm : tm).filter((mm => {
        const Hm = Qm(mm);
        return ("all" === Bm || "recent" === Bm || function(mm) {
          return mA(mm) ? "farm" : sh.test(mm) ? "nuclear" : Mh.test(mm) ? "bars" : Kh.test(mm) ? "farm" : ph.test(mm) ? "gH" : Nh.has(mm) ? "parts" : Qh.test(mm) ? "farm" : "other"
        }(mm) === Bm) && ("" === jm || Hm.toLowerCase().includes(jm)) && ("" === hm || Hm.toUpperCase().startsWith(hm))
      })), Cm = new Set(tm.map((mm => Qm(mm).charAt(0).toUpperCase()))), nm = mm => cm ? Hm.heldAmount(mm) : Hm.amount(mm), om = !cm && "recent" !== Bm && Xm.length > 0, zm = function(mm, Hm) {
        return null !== mm && Hm.includes(mm) ? mm : null
      }(Rm, om ? [...Zm, ...Xm] : Zm), Jm = null === zm ? 0 : Hm.amount(zm), um = null === zm ? 0 : nm(zm), Tm = (0, dm.useCallback)((mm => {
        lm((Hm => Hm === mm ? null : mm))
      }), []), em = mm => um > 0 || cm && null === zm && "fill" === mm && Zm.length > 0, Sm = cm ? [
        ["one", Am("buildAFactory2Game:terminalStoreOne")],
        ["stack", Am("buildAFactory2Game:terminalStoreStack", {
          amount: String(99)
        })],
        ["fill", Am(null === zm ? "buildAFactory2Game:terminalStoreEverything" : "buildAFactory2Game:terminalStoreAll")]
      ] : [
        ["one", Am("buildAFactory2Game:terminalTakeOne")],
        ["stack", Am("buildAFactory2Game:terminalTakeStack", {
          amount: String(99)
        })],
        ["fill", Am("buildAFactory2Game:terminalFill")]
      ], rm = cm ? Am("buildAFactory2Game:terminalStoreEmpty") : "" !== hm ? Am("buildAFactory2Game:terminalEmptyLetter", {
        letter: hm
      }) : "" !== jm ? Am("buildAFactory2Game:terminalEmptySearch", {
        query: am
      }) : Am("buildAFactory2Game:terminalEmpty");
      return (0, hA.jsx)(BD.d, {
        close: Um,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2TermOverlay",
        children: (0, hA.jsxs)("section", {
          className: "Baf2Panel Baf2TerminalPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TerminalTitle",
          children: [(0, hA.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, hA.jsxs)("div", {
              children: [(0, hA.jsx)("h2", {
                id: "baf2TerminalTitle",
                children: Am(Hm.isPocket() ? "item:pocketTerminal" : "item:wirelessTerminal")
              }), (0, hA.jsxs)("p", {
                className: "Baf2TermSubtitle",
                children: [(0, hA.jsx)("span", {
                  className: bx()({
                    Off: cm
                  }),
                  children: Am("buildAFactory2Game:terminalSubtitle", {
                    count: String(Hm.siloCount())
                  })
                }), !qm && (0, hA.jsx)("span", {
                  className: bx()({
                    Off: !cm
                  }),
                  children: Am("buildAFactory2Game:terminalStoreSubtitle")
                })]
              })]
            }), !qm && (0, hA.jsx)(Rh.e, {
              className: "Baf2TermModes",
              options: [{
                value: "take",
                label: Am("buildAFactory2Game:terminalModeTake")
              }, {
                value: "store",
                label: Am("buildAFactory2Game:terminalModeStore")
              }],
              value: cm ? "store" : "take",
              onChange: mm => {
                Nm("store" === mm), lm(null)
              },
              ariaLabel: Am("buildAFactory2Game:terminalModes")
            }), (0, hA.jsx)(PD.f, {
              onClick: Um
            })]
          }), (0, hA.jsxs)("div", {
            className: "Baf2TermBody",
            children: [(0, hA.jsxs)("div", {
              className: bx()("Baf2TermTools", {
                Hidden: cm
              }),
              children: [(0, hA.jsx)("div", {
                ref: sm,
                className: bx()("Baf2TermChips", {
                  MoreRight: pm
                }),
                onScroll: Mm,
                children: Lm ? (0, hA.jsxs)(hA.Fragment, {
                  children: [(0, hA.jsx)("button", {
                    type: "button",
                    "aria-label": Am("buildAFactory2Game:terminalCategories"),
                    onClick: () => {
                      Fm(!1), bm("")
                    },
                    children: "\u2190"
                  }), [...Cm].sort().map((mm => (0, hA.jsx)("button", {
                    type: "button",
                    className: bx()({
                      On: hm === mm
                    }),
                    onClick: () => {
                      bm(hm === mm ? "" : mm)
                    },
                    children: mm
                  }, mm)))]
                }) : (0, hA.jsxs)(hA.Fragment, {
                  children: [(0, hA.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      Fm(!0)
                    },
                    children: Am("buildAFactory2Game:terminalLetters")
                  }), Ih.map((mm => (0, hA.jsx)("button", {
                    type: "button",
                    className: bx()({
                      On: Bm === mm
                    }),
                    onClick: () => {
                      Pm(mm)
                    },
                    children: Am(lh[mm])
                  }, mm)))]
                })
              }), !Dm && (0, hA.jsx)("input", {
                className: "Baf2TermSearch",
                type: "search",
                value: am,
                placeholder: Am("buildAFactory2Game:terminalSearch"),
                "aria-label": Am("buildAFactory2Game:terminalSearch"),
                onChange: mm => {
                  km(mm.target.value)
                },
                onKeyDown: mm => {
                  mm.stopPropagation()
                }
              }), (0, hA.jsx)("button", {
                type: "button",
                className: "Baf2TermResort",
                "aria-label": Am("buildAFactory2Game:terminalResort"),
                title: Am("buildAFactory2Game:terminalResort"),
                onClick: () => {
                  Hm.resort()
                },
                children: "\u21c5"
              })]
            }), om && (0, hA.jsxs)("div", {
              className: "Baf2TermRecents",
              children: [(0, hA.jsx)("span", {
                children: Am(lh.recent)
              }), Xm.map((mm => (0, hA.jsx)(qh, {
                item: mm,
                name: Qm(mm),
                amount: Hm.amount(mm),
                selected: zm === mm,
                small: !0,
                onPick: Tm
              }, mm)))]
            }), (0, hA.jsx)("div", {
              className: "Baf2TermTiles",
              children: Zm.length > 0 ? Zm.map((mm => (0, hA.jsx)(qh, {
                item: mm,
                name: Qm(mm),
                amount: nm(mm),
                selected: zm === mm,
                onPick: Tm
              }, mm))) : (0, hA.jsx)("p", {
                className: "Baf2TermEmpty",
                children: rm
              })
            }), (0, hA.jsxs)("div", {
              className: bx()("Baf2TermActions", {
                Hidden: cm && 0 === Zm.length
              }),
              children: [(0, hA.jsx)("span", {
                className: "Baf2TermPicked",
                children: qm ? (0, hA.jsxs)(hA.Fragment, {
                  children: [null !== zm && Jm > 0 ? Qm(zm) : Am("buildAFactory2Game:terminalVisiting"), (0, hA.jsx)("small", {
                    children: Am("buildAFactory2Game:terminalVisitorNote")
                  })]
                }) : null !== zm ? (0, hA.jsxs)(hA.Fragment, {
                  children: [Qm(zm), (0, hA.jsx)("small", {
                    children: Am("buildAFactory2Game:terminalStored", {
                      amount: Jm.toLocaleString()
                    })
                  })]
                }) : Am(cm ? "buildAFactory2Game:terminalStorePick" : "buildAFactory2Game:terminalPick")
              }), !qm && Sm.map((mm => {
                let [Um, dm] = mm;
                const Am = "fill" === Um ? PD.h : PD.d;
                return (0, hA.jsx)(Am, {
                  className: "Baf2TermTake",
                  disabled: !em(Um),
                  onClick: () => {
                    (mm => {
                      em(mm) && xm(null === zm ? Hm.putAll() : cm ? Hm.put(mm, zm) : Hm.take(mm, zm))
                    })(Um)
                  },
                  children: dm
                }, Um)
              }))]
            })]
          })]
        })
      })
    }

    function vh(mm) {
      let {
        kind: Hm,
        icon: Um,
        label: dm,
        number: xm,
        preview: Am,
        note: Dm,
        tone: Bm = null,
        share: Pm,
        onExplain: Lm
      } = mm;
      return (0, hA.jsxs)("button", {
        type: "button",
        className: bx()("NxLane", Hm, {
          Warn: "warn" === Bm,
          Danger: "danger" === Bm
        }),
        onClick: Lm,
        children: [(0, hA.jsxs)("span", {
          className: "NxLaneHead",
          children: [Um, (0, hA.jsx)("span", {
            className: "NxLaneLabel",
            children: dm
          })]
        }), (0, hA.jsxs)("span", {
          className: "NxLaneNum",
          children: [xm, Am && (0, hA.jsxs)("small", {
            className: "NxLanePreview",
            children: [" \u2192 ", Am]
          })]
        }), (0, hA.jsx)("span", {
          className: "NxLaneNote",
          children: Dm
        }), void 0 !== Pm && (0, hA.jsx)("i", {
          className: "NxLaneFill",
          style: {
            width: 100 * Math.max(0, Math.min(1, Pm)) + "%"
          }
        })]
      })
    }

    function Xh(mm) {
      let {
        kind: Hm,
        step: Um,
        short: dm,
        planned: xm
      } = mm;
      return (0, hA.jsx)("i", {
        className: bx()("NxPipe", Hm, `Step${Um}`, {
          Short: dm,
          Planned: xm
        }),
        "aria-hidden": "true"
      })
    }

    function th(mm) {
      let {
        max: Hm,
        bands: Um,
        ticks: dm,
        now: xm,
        settle: Am,
        settleTone: Dm,
        onExplain: Bm
      } = mm;
      const Pm = mm => Math.max(0, Math.min(Hm, mm)) / Hm * 100 + "%";
      let Lm = 0;
      return (0, hA.jsxs)("button", {
        type: "button",
        className: "NxGauge",
        onClick: Bm,
        children: [(0, hA.jsxs)("span", {
          className: "NxGaugeTrack",
          children: [Um.map((mm => {
            const Hm = {
              bottom: Pm(Lm),
              height: `calc(${Pm(mm.upTo)} - ${Pm(Lm)})`
            };
            return Lm = mm.upTo, (0, hA.jsx)("i", {
              className: bx()("NxGaugeBand", mm.kind),
              style: Hm
            }, mm.kind)
          })), null !== xm && (0, hA.jsx)("i", {
            className: "NxGaugeNow",
            style: {
              bottom: Pm(xm)
            }
          }), void 0 !== Am && null !== Am && (0, hA.jsx)("i", {
            className: bx()("NxGaugeSettle", {
              Bad: "bad" === Dm
            }),
            style: {
              bottom: Pm(Am)
            }
          })]
        }), (0, hA.jsx)("span", {
          className: "NxGaugeTicks",
          children: dm.map((mm => (0, hA.jsx)("small", {
            style: {
              bottom: Pm(mm)
            },
            children: mm
          }, mm)))
        })]
      })
    }

    function jh(mm) {
      const [Hm, Um] = (0, dm.useState)(null), [xm, Am] = (0, dm.useState)((() => {
        try {
          return null === window.localStorage.getItem(mm)
        } catch {
          return !1
        }
      })), Dm = (0, dm.useRef)(null);
      (0, dm.useEffect)((() => () => {
        null !== Dm.current && clearTimeout(Dm.current)
      }), []);
      const Bm = (0, dm.useCallback)((Hm => {
          Um(Hm), Am(!1);
          try {
            window.localStorage.setItem(mm, "1")
          } catch {}
          null !== Dm.current && clearTimeout(Dm.current), Dm.current = setTimeout((() => {
            Dm.current = null, Um(null)
          }), 5e3)
        }), [mm]),
        Pm = (0, dm.useCallback)(((Hm, Um) => {
          const dm = `${mm}:${Hm}`;
          try {
            if (null !== window.localStorage.getItem(dm)) return;
            window.localStorage.setItem(dm, "1")
          } catch {
            return
          }
          Bm(Um)
        }), [Bm, mm]);
      return {
        explained: Hm,
        hinting: xm,
        explain: Bm,
        explainOnce: Pm
      }
    }

    function Zh(mm) {
      let {
        text: Hm,
        tone: Um,
        explained: dm
      } = mm;
      return (0, hA.jsxs)("p", {
        className: bx()("NxStatus", null === dm ? Um : "Explain"),
        "aria-live": "polite",
        children: [null !== dm && (0, hA.jsx)("b", {
          className: "NxStatusWhy",
          children: "?"
        }), null !== dm && void 0 !== dm ? dm : Hm]
      })
    }
    const Ch = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];

    function nh(mm, Hm) {
      const Um = Number(mm[Hm]);
      return 1 === Um || 2 === Um || 3 === Um ? Um : 0
    }

    function oh(mm) {
      return !!dP("reactor", mm.baf2RxNeed) || void 0 !== mm.baf2RxLayout && mm.baf2RxNeed.some((mm => {
        let [Hm, Um] = mm;
        return Um > 0 && Ch.includes(Hm)
      }))
    }
    const zh = "buildAFactory2Game:";

    function Jh(mm) {
      let {
        status: Hm,
        store: Um,
        busy: dm
      } = mm;
      const {
        t: xm
      } = (0, lx.I)();
      return function(mm) {
        return 0 !== (mm.baf2RxFlags & um) && (!mm.baf2RxFormed || void 0 !== mm.baf2RxLayout)
      }(Hm) ? (0, hA.jsx)(PD.h, {
        disabled: !oh(Hm) || dm,
        onClick: () => {
          Um.tap("fill", (() => {
            Um.send("fill")
          }))
        },
        children: xm(void 0 !== Hm.baf2RxLayout ? `${zh}rxFillLayout` : `${zh}rxFill`)
      }) : null
    }

    function uh(mm) {
      let {
        status: Hm,
        store: Um,
        readOnly: xm,
        bare: Am = !1
      } = mm;
      const {
        t: Dm
      } = (0, lx.I)(), Bm = Hm.baf2RxLayout, [Pm, Lm, Fm] = Hm.baf2RxDims, hm = (0, dm.useMemo)((() => {
        if (void 0 === Bm) return 0;
        const mm = Uint8Array.from(Bm, ((mm, Hm) => nh(Bm, Hm)));
        return oB([Pm - 2, Lm - 2, Fm - 2], mm).max
      }), [Bm, Pm, Lm, Fm]);
      return void 0 === Bm ? null : (0, hA.jsxs)("div", {
        className: "Baf2RxRow",
        children: [!Am && (0, hA.jsx)("span", {
          className: "Baf2RxHint",
          children: Dm(`${zh}rxLayoutLine`, {
            amount: FP(hm)
          })
        }), !xm && (0, hA.jsx)(PD.d, {
          onClick: () => {
            Um.send("layout", 0)
          },
          children: Dm(`${zh}rxLayoutHide`)
        })]
      })
    }
    const Th = "buildAFactory2Game:",
      eh = {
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

    function Sh(mm) {
      let {
        id: Hm,
        title: Um,
        body: dm,
        bodyParams: xm,
        yes: Am,
        cancel: Dm,
        confirm: Bm
      } = mm;
      const {
        t: Pm
      } = (0, lx.I)();
      return (0, hA.jsxs)("div", {
        className: "Baf2RxConfirm",
        role: "alertdialog",
        "aria-labelledby": Hm,
        children: [(0, hA.jsx)("h3", {
          id: Hm,
          children: Pm(Um)
        }), (0, hA.jsx)("p", {
          children: Pm(dm, xm)
        }), (0, hA.jsxs)("div", {
          className: "Baf2RxActions",
          children: [(0, hA.jsx)(PD.e, {
            onClick: Dm,
            children: Pm(`${Th}rxCancel`)
          }), (0, hA.jsx)(PD.N, {
            onClick: Bm,
            children: Pm(Am)
          })]
        })]
      })
    }

    function rh(mm) {
      const [Hm, Um] = (0, dm.useState)((() => mm.get()));
      return (0, dm.useEffect)((() => (Um(mm.get()), mm.subscribe((() => {
        Um(mm.get())
      })))), [mm]), Hm
    }

    function gh(mm) {
      let {
        kind: Hm,
        cap: Um,
        busy: xm = !1,
        whyNot: Am = null,
        apart: Dm
      } = mm;
      const {
        t: Bm
      } = (0, lx.I)(), [Pm, Lm] = (0, dm.useState)(!1), Fm = null !== Am, hm = (0, dm.useRef)(null);
      if ((0, dm.useEffect)((() => {
          Fm && Lm(!1)
        }), [Fm]), (0, dm.useLayoutEffect)((() => {
          var mm;
          const Hm = null === (mm = hm.current) || void 0 === mm ? void 0 : mm.firstElementChild;
          Fm ? null === Hm || void 0 === Hm || Hm.setAttribute("aria-disabled", "true") : xm || null === Hm || void 0 === Hm || Hm.removeAttribute("aria-disabled")
        })), !Pm || Fm) return (0, hA.jsx)("span", {
        ref: hm,
        className: "Baf2RxApartWrap",
        children: (0, hA.jsx)(PD.e, {
          disabled: xm,
          className: bx()({
            Baf2RxNotYet: Fm
          }),
          onClick: () => {
            Am ? Am() : Lm(!0)
          },
          children: Bm(`${Th}rxApart`)
        })
      });
      const bm = "battery" === Hm,
        am = void 0 === Um ? `${Th}batApartConfirmBodyPlan` : `${Th}batApartConfirmBody`;
      return (0, hA.jsx)(Sh, {
        id: `baf2ApartTitle_${Hm}`,
        title: bm ? `${Th}batApartConfirmTitle` : `${Th}rxApartConfirmTitle`,
        body: bm ? am : `${Th}rxApartConfirmBody`,
        bodyParams: void 0 === Um ? void 0 : {
          cap: Um
        },
        yes: `${Th}rxApart`,
        cancel: () => {
          Lm(!1)
        },
        confirm: () => {
          Lm(!1), Dm()
        }
      })
    }

    function yh(mm) {
      let {
        mood: Hm,
        big: Um
      } = mm;
      const dm = eh[Hm],
        xm = [];
      return dm.rows.forEach(((mm, Hm) => {
        for (let Um = 0; Um < mm.length; Um++) "." !== mm[Um] && xm.push((0, hA.jsx)("rect", {
          x: Um + 1,
          y: Hm + 1,
          width: 1,
          height: 1,
          fill: "w" === mm[Um] ? "#8fd3ff" : dm.colour
        }, `${Um},${Hm}`))
      })), (0, hA.jsxs)("svg", {
        className: bx()("Baf2RxFace", {
          Big: Um,
          Alarm: "alarm" === Hm
        }),
        viewBox: "0 0 10 10",
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: [(0, hA.jsx)("rect", {
          width: 10,
          height: 10,
          fill: "#2f333a"
        }), (0, hA.jsx)("rect", {
          x: 1,
          y: 1,
          width: 8,
          height: 8,
          fill: "#14161b"
        }), xm]
      })
    }

    function Eh(mm) {
      return DA(mm, "+").replace("+", "")
    }

    function Vh(mm) {
      let {
        kind: Hm,
        dims: Um,
        cap: dm,
        disabled: xm,
        compact: Am,
        resize: Dm
      } = mm;
      const {
        t: Bm
      } = (0, lx.I)(), {
        min: Pm,
        max: Lm
      } = jU(Hm), Fm = Math.min(dm, Lm), hm = [`${Th}rxWide`, `${Th}rxTall`, `${Th}rxDeep`], bm = {
        w: String(Um[0]),
        h: String(Um[1]),
        d: String(Um[2]),
        blocks: String(LP(Hm, Um))
      };
      return (0, hA.jsxs)("div", {
        className: "Baf2RxSteppersWrap",
        children: [(0, hA.jsx)("div", {
          className: "Baf2RxSteppers",
          children: Um.map(((mm, Hm) => {
            const Am = dm => {
                const xm = [Um[0], Um[1], Um[2]];
                xm[Hm] = mm + dm, Dm(xm)
              },
              bm = mm >= Fm;
            return (0, hA.jsxs)("div", {
              className: "Baf2RxStepper",
              children: [(0, hA.jsx)("button", {
                type: "button",
                "aria-label": Bm(`${Th}rxSmaller`),
                disabled: xm || mm <= Pm,
                onClick: () => {
                  Am(-1)
                },
                children: "\u2212"
              }), (0, hA.jsxs)("div", {
                className: "Baf2RxStepperValue",
                children: [mm, (0, hA.jsx)("small", {
                  children: Bm(hm[Hm])
                })]
              }), (0, hA.jsx)("button", {
                type: "button",
                "aria-label": Bm(`${Th}rxBigger`),
                disabled: xm || bm,
                onClick: () => {
                  Am(1)
                },
                children: bm && dm < Lm ? "\ud83d\udd12" : "+"
              })]
            }, hm[Hm])
          }))
        }), !Am && (0, hA.jsx)("span", {
          className: "Baf2RxHint",
          children: "reactor" === Hm ? Bm(`${Th}rxSizeLine`, {
            ...bm,
            water: String(PP(Um))
          }) : Bm(`${Th}batSizeLine`, bm)
        })]
      })
    }

    function Wh(mm) {
      let {
        on: Hm,
        label: Um,
        disabled: dm,
        locked: xm,
        pending: Am,
        toggle: Dm
      } = mm;
      return (0, hA.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": Hm,
        disabled: dm,
        "aria-disabled": xm || void 0,
        className: bx()("Baf2RxSwitch", {
          On: Hm,
          Locked: xm,
          Pending: Am
        }),
        onClick: Dm,
        children: [(0, hA.jsx)("span", {
          className: "Baf2RxKnob"
        }), Um]
      })
    }
    const Oh = "buildAFactory2Game:",
      fh = .95;

    function Gh(mm, Hm) {
      return 0 !== (mm.baf2RxFlags & Hm)
    }

    function wh(mm) {
      return "cryo" === mm ? DH.o : DH.r
    }

    function Yh(mm) {
      var Hm, Um, dm, xm, Am, Dm, Bm, Pm, Lm;
      return mm.baf2RxCryo ? {
        zb: "cryo",
        usePerS: null !== (xm = mm.baf2RxCryoUse) && void 0 !== xm ? xm : 0,
        needPerS: null !== (Am = mm.baf2RxCryoNeed) && void 0 !== Am ? Am : 0,
        inPerS: null !== (Dm = mm.baf2RxCryoIn) && void 0 !== Dm ? Dm : 0,
        stored: null !== (Bm = mm.baf2RxCryoStored) && void 0 !== Bm ? Bm : 0,
        makersShort: null !== (Pm = mm.baf2RxMixersShort) && void 0 !== Pm ? Pm : 0,
        waterBeside: null !== (Lm = mm.baf2RxWaterUse) && void 0 !== Lm ? Lm : 0,
        pct: mm.baf2RxWater
      } : {
        zb: "water",
        usePerS: null !== (Hm = mm.baf2RxWaterUse) && void 0 !== Hm ? Hm : 0,
        needPerS: null !== (Um = mm.baf2RxWaterNeed) && void 0 !== Um ? Um : 0,
        inPerS: mm.baf2RxWaterIn,
        stored: mm.baf2RxWaterStored,
        makersShort: null !== (dm = mm.baf2RxCondensersShort) && void 0 !== dm ? dm : 0,
        waterBeside: 0,
        pct: mm.baf2RxWater
      }
    }

    function ih(mm) {
      const Hm = "running" === mm.baf2RxState || "idle" === mm.baf2RxState;
      return mm.baf2RxFormed && mm.baf2RxTarget !== mm.baf2RxThrottle && Hm ? mb(mm, mm.baf2RxTarget) : null
    }

    function mb(mm, Hm) {
      const [Um, dm, xm, , , , Am, , Dm] = mm.baf2RxStats, Bm = Gh(mm, zm), Pm = Yh(mm), Lm = Pm.pct / 100, {
        gen: Fm,
        out: hm,
        load: bm
      } = function(mm, Hm, Um, dm) {
        const xm = Um ? vB : 1,
          Am = Math.min(mm.fuelHeat * xm * Math.max(0, Math.min(1, Hm)), mm.size * xm);
        return {
          gen: Am,
          out: Am,
          load: VB(Am, mm.cooling, dm)
        }
      }({
        fuelHeat: Um,
        cooling: dm,
        size: xm
      }, Hm / 100, Bm, Lm), am = OB(Am || nB(...mm.baf2RxDims)), km = mm.baf2RxHeat, Rm = Math.abs(bm - km), lm = function(mm, Hm, Um, dm) {
        let xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : DH.r;
        const Am = Um ? vB : 1,
          Dm = Math.min(mm.fuelHeat * Am * Hm / 100, mm.size * Am),
          Bm = Dm,
          Pm = mm.fuelHeat * Am,
          Lm = mm.cooling * EB(dm.pct / 100),
          Fm = Pm > 0 && Lm < mm.size * Am ? Math.floor(100 * Lm / Pm) : 100,
          hm = Dm * xm - dm.inPerS;
        return {
          out: Bm,
          hotAbove: Fm >= 100 ? null : Math.max(0, Fm),
          waterSecs: dm.pct >= 100 && hm > 1e-6 ? Math.max(0, dm.stored) / hm : null
        }
      }({
        fuelHeat: Um,
        cooling: dm,
        size: xm
      }, Hm, Bm, {
        pct: Pm.pct,
        inPerS: Pm.inPerS,
        stored: Pm.stored
      }, wh(Pm.zb));
      return {
        pct: Hm,
        out: hm,
        coolPerS: Fm * wh(Pm.zb),
        pelletsPerMin: Dm > 0 ? hm / Dm * 60 : 0,
        settle: bm,
        settleS: Rm > 2 ? am * Math.log(Rm / 2) : 0,
        overheatS: bm > 100 && km < 100 ? am * Math.log((bm - km) / (bm - 100)) : null,
        hotAbove: lm.hotAbove,
        coolantSecs: lm.waterSecs
      }
    }

    function Hb(mm) {
      return mm.baf2RxThrottle <= 0 && "running" !== mm.baf2RxState ? 0 : mb(mm, mm.baf2RxTarget).pelletsPerMin / 60
    }

    function Ub(mm, Hm) {
      if (mm <= 0 || Hm <= 0) return 0;
      const Um = mm / Hm;
      return Um < .25 ? 1 : Um < .5 ? 2 : Um < .8 ? 3 : 4
    }

    function db(mm, Hm) {
      const Um = {};
      for (const [dm, xm] of Object.entries(Hm.params)) Um[dm] = "time" === dm ? LA(mm, xm) : "amount" === dm ? FP(xm) : String(Math.round(xm));
      return mm(Hm.key, Um)
    }

    function xb(mm, Hm) {
      return {
        key: `${Oh}${mm}`,
        params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tone: Hm
      }
    }

    function Ab(mm) {
      var Hm;
      const Um = Gh(mm, zm),
        dm = "running" === mm.baf2RxState,
        xm = YB(mm),
        Am = mm.baf2RxHeat;
      var Dm;
      if (dm && Am > qB) return {
        key: null !== (Dm = xm.fix) && void 0 !== Dm ? Dm : `${Oh}rxFix_tooHot`,
        params: {},
        tone: "bad"
      };
      const Bm = dm ? mb(mm, mm.baf2RxTarget).coolantSecs : null,
        Pm = "cryo" === Yh(mm).zb;
      if (null !== Bm && Bm >= 1 && Bm <= 30) return xb(Pm ? "rxWarnCryo" : "rxWarnWater", "bad");
      const Lm = ZB(nB(...mm.baf2RxDims)).waste,
        Fm = dm ? xP(mm, Lm, Hb(mm)).fullInS : null;
      if (null !== Fm && Fm <= 120 && mm.baf2RxWaste >= .5 * Lm) return xb("rxWarnWaste", "warn");
      if (null !== Bm && Bm >= 1) return xb(Pm ? "rxThrottleCryoOut" : "rxThrottleWaterOut", "warn", {
        time: Bm
      });
      const hm = "noWater" === mm.baf2RxState && Am > qB;
      if (mm.baf2RxDamage >= 1 && !hm) return xb("rxDamagedHeals", "warn", {
        pct: mm.baf2RxDamage
      });
      if (mm.baf2RxCryoCut) return xb("rxFix_cryoCut", "warn");
      const bm = Yh(mm);
      if ("noWater" === mm.baf2RxState && "cryo" === bm.zb) return xb("noWater" === mm.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
      const am = xm.fix === `${Oh}rxFix_scramCool` || "idle" === mm.baf2RxState && mm.baf2RxTarget <= 0;
      if (am && mm.baf2RxFuel <= 0) return xb("rxFix_noFuel", "warn");
      if (am && mm.baf2RxWaterIn <= 0 && (null !== (Hm = mm.baf2RxCryoIn) && void 0 !== Hm ? Hm : 0) <= 0) return xb("rxFix_noWater", "warn");
      const km = xm.fix === `${Oh}rxFix_scramCool` ? mP(mm) : null;
      if (null !== km) return {
        key: km.key,
        params: {
          amount: km.amount
        },
        tone: "info"
      };
      if ("running" !== mm.baf2RxState && "idle" !== mm.baf2RxState && null !== xm.fix) return {
        key: xm.fix,
        params: {},
        tone: "scram" === mm.baf2RxState ? "info" : hm ? "bad" : "warn"
      };
      var Rm;
      if ("idle" === mm.baf2RxState && mm.baf2RxTarget <= 0) return {
        key: null !== (Rm = xm.fix) && void 0 !== Rm ? Rm : `${Oh}rxFix_idle`,
        params: {},
        tone: "info"
      };
      const lm = mm.baf2RxCryoStarved;
      if ("cryo" === bm.zb && lm && bm.needPerS > 0 && bm.usePerS < fh * bm.needPerS) return xb("noWater" === lm ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
      const Im = "cryo" === bm.zb,
        Nm = bm.needPerS > 0 && bm.usePerS < fh * bm.needPerS;
      if (Im ? Nm || bm.makersShort > 0 && bm.pct < 100 : bm.pct < 100) {
        const Hm = Im && Nm ? Math.floor(100 * bm.usePerS / bm.needPerS) : Math.min(100, bm.pct);
        if (bm.makersShort > 0) {
          return xb(`${Im?"rxCryoShortLine":"rxWaterShortLine"}${1===bm.makersShort?"One":""}${!Im&&mm.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
            pct: Hm,
            count: bm.makersShort
          })
        }
        return xb(Im ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
          pct: Hm
        })
      }
      const sm = function(mm) {
        const [Hm, Um, dm] = mm.baf2RxStats, xm = Yh(mm), Am = WB({
          fuelHeat: Hm,
          cooling: Um,
          size: dm
        }, "cryo" === xm.zb ? DH.h : 1, !0);
        return Math.max(0, Am * wh(xm.zb) - xm.inPerS)
      }(mm);
      if (Um && sm > 0) return xb("cryo" === bm.zb ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
        rate: Math.ceil(sm)
      });
      if (Am >= gB) return xb("rxHotLine", "warn");
      const pm = mb(mm, mm.baf2RxTarget);
      var Mm;
      if (null !== pm.overheatS) return xb("rxWillOverheat", "bad", {
        pct: mm.baf2RxTarget,
        time: pm.overheatS,
        safe: null !== (Mm = pm.hotAbove) && void 0 !== Mm ? Mm : 100
      });
      if (Math.abs(pm.settle - Am) >= 3) return xb("rxSettling", "info", {
        pct: mm.baf2RxTarget,
        heat: Math.round(pm.settle),
        time: pm.settleS
      });
      const Km = mP(mm);
      if (null !== Km) return {
        key: Km.key,
        params: {
          amount: Km.amount
        },
        tone: "info"
      };
      const Qm = function(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return null !== Hm && ("running" !== Hm || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === mm.rods ? `${fB}rxLimitNoRods` : `${fB}rxLimit_${rB(mm)}`
      }({
        rods: mm.baf2RxStats[3],
        ...iB(mm)
      }, mm.baf2RxState, mm.baf2RxOut >= fh * mm.baf2RxMaxNow, !1);
      if (Qm === `${Oh}rxLimit_size`) {
        const [Hm, , Um, dm] = mm.baf2RxStats, xm = dm > 0 && Hm > 0 ? Math.ceil(Um / (Hm / dm) - 1e-9) : dm, Am = mm.baf2RxDims.every((mm => mm >= jU("reactor").max));
        if (xm < dm) return xb(Am ? "rxLimitSizeRodsMax" : "rxLimitSizeRods", "info", {
          rods: xm,
          have: dm
        });
        if (Am) return xb("rxLimit_sizeMax", "info")
      }
      return null !== Qm ? {
        key: Qm,
        params: {},
        tone: "info"
      } : xb("rxSteady", "ok", {
        pct: mm.baf2RxTarget
      })
    }

    function Db(mm) {
      var Hm;
      if (mm.melted) return xb("rxMeltedBody", "bad");
      if (-1 === mm.bad) return xb("rxFix_noRoom", "warn");
      if (mm.bad > 0) return xb(1 === mm.bad ? "rxBadOne" : "rxBad", "warn", {
        count: mm.bad
      });
      if (mm.left > 0) {
        const Hm = 1 === mm.left ? "One" : "";
        return xb(mm.canFill ? `rxPlanLeft${Hm}` : `rxPlanLeftNoFill${Hm}`, "info", {
          count: mm.left
        })
      }
      if (0 === mm.rods) return xb("rxLimitNoRods", "warn");
      const Um = null !== (Hm = mm.idle) && void 0 !== Hm ? Hm : 0;
      return Um > 0 ? xb(1 === Um ? "rxIdleChannelOne" : "rxIdleChannels", "warn", {
        count: Um
      }) : xb("rxPlanReady", "ok")
    }

    function Bb(mm) {
      return Math.floor(Math.max(0, mm[1] - 1) / 2)
    }

    function Pb(mm) {
      if (mm >= JB && mm < uB) {
        const Hm = mm - JB;
        return {
          key: 0 === Hm ? `${Oh}rxWhy_rodAlone` : 1 === Hm ? `${Oh}rxWhy_rodOne` : `${Oh}rxWhy_rod`,
          params: {
            count: String(Hm),
            heat: String(lB * (1 + IB * Hm))
          }
        }
      }
      return mm === uB ? {
        key: `${Oh}rxWhy_channel`,
        params: {
          amount: String(sB)
        }
      } : mm === TB ? {
        key: `${Oh}rxWhy_deadChannel`,
        params: {}
      } : mm === eB ? {
        key: `${Oh}rxWhy_graphite`,
        params: {}
      } : {
        key: `${Oh}rxWhy_core`,
        params: {}
      }
    }
    const Lb = "buildAFactory2Game:";

    function Fb(mm, Hm) {
      return 0 !== (mm.baf2RxFlags & Hm)
    }

    function hb(mm) {
      let {
        status: Hm,
        pending: Um,
        store: dm,
        explain: xm
      } = mm;
      const {
        t: Am
      } = (0, lx.I)(), Dm = Fb(Hm, om), Bm = Hm.baf2RxTarget, Pm = Hm.baf2RxThrottle, Lm = function(mm) {
        return {
          press: () => {
            mm.throttlePress()
          },
          drag: Hm => {
            mm.throttleDrag(Hm)
          },
          release: () => {
            mm.throttleRelease()
          }
        }
      }(dm), Fm = null === (hm = mb(Hm, 100).hotAbove) ? {
        amber: 100,
        red: 100
      } : {
        amber: Math.max(0, hm - 10),
        red: hm
      };
      var hm;
      return (0, hA.jsxs)("div", {
        className: bx()("Baf2RxThrottle", {
          Off: Dm
        }),
        "data-click-sound": Dm ? "on" : void 0,
        onClick: () => {
          Dm && xm(`${Lb}rxWhy_startFirst`)
        },
        children: [(0, hA.jsx)("span", {
          className: "HideNarrow",
          children: Am(`${Lb}rxThrottle`)
        }), (0, hA.jsxs)("div", {
          className: "Baf2RxSlider",
          children: [(0, hA.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: Bm,
            disabled: Dm,
            style: Dm ? {
              pointerEvents: "none"
            } : void 0,
            "aria-label": Am(`${Lb}rxThrottle`),
            onPointerDown: () => {
              Lm.press();
              const mm = () => {
                window.removeEventListener("pointerup", mm), window.removeEventListener("pointercancel", mm), Lm.release()
              };
              window.addEventListener("pointerup", mm), window.addEventListener("pointercancel", mm)
            },
            onKeyUp: Lm.release,
            onChange: mm => {
              Lm.drag(Number(mm.target.value))
            }
          }), (0, hA.jsx)("i", {
            className: "Baf2RxZones",
            style: {
              background: `linear-gradient(90deg, #4cc46a 0 ${Fm.amber}%, #ffb020 ${Fm.amber}% ${Fm.red}%, #ff3b30 ${Fm.red}%)`
            },
            "aria-hidden": "true"
          }), (0, hA.jsx)("i", {
            className: "Baf2RxRodTick",
            style: {
              left: `calc(${Pm}% + ${8*(1-Pm/50)}px)`
            },
            "aria-hidden": "true"
          })]
        }), (0, hA.jsxs)("b", {
          children: [`${Bm}%`, (0, hA.jsx)("i", {
            className: bx()("Baf2RxPendingDot", {
              On: Um
            }),
            "aria-hidden": "true"
          })]
        })]
      })
    }

    function bb(mm) {
      let {
        status: Hm
      } = mm;
      const {
        t: Um
      } = (0, lx.I)(), dm = mb(Hm, Hm.baf2RxTarget), xm = Yh(Hm).zb, Am = Um("cryo" === xm ? `${Lb}rxRateCryo` : `${Lb}rxRateWater`, {
        rate: Eh(dm.coolPerS)
      }), Dm = Um(`${Lb}rxChain`, {
        pct: String(Hm.baf2RxTarget),
        out: FP(dm.out),
        heat: String(Math.round(dm.settle)),
        coolant: Am
      }), Bm = null !== dm.coolantSecs ? dm.coolantSecs >= 1 ? Um("cryo" === xm ? `${Lb}rxThrottleCryoOut` : `${Lb}rxThrottleWaterOut`, {
        time: LA(Um, dm.coolantSecs)
      }) : Um("cryo" === xm ? `${Lb}rxThrottleCryoDry` : `${Lb}rxThrottleWaterDry`) : null;
      return (0, hA.jsxs)("p", {
        className: "Baf2RxChain",
        children: [Dm, null !== Bm ? (0, hA.jsxs)("span", {
          className: "Baf2RxChainWarn",
          children: [" \xb7 ", Bm]
        }) : (0, hA.jsxs)("span", {
          children: [" \xb7 ", Um(`${Lb}rxChainPellets`, {
            amount: hP(dm.pelletsPerMin)
          })]
        })]
      })
    }

    function ab(mm) {
      let {
        view: Hm,
        store: Um,
        explain: xm,
        explainOnce: Am
      } = mm;
      const {
        t: Dm
      } = (0, lx.I)(), {
        status: Bm
      } = Hm, [Pm, Lm] = (0, dm.useState)(!1), Fm = Fb(Bm, om), bm = Fb(Bm, zm), am = !Fb(Bm, Tm), km = Bm.baf2RxHeat > 100;
      return (0, hA.jsxs)(hA.Fragment, {
        children: [(0, hA.jsxs)("div", {
          className: "Baf2RxCtl",
          children: [(0, hA.jsx)(hb, {
            status: Bm,
            pending: Hm.throttlePending,
            store: Um,
            explain: xm
          }), (0, hA.jsx)(Wh, {
            on: bm,
            label: bm ? Dm(`${Lb}rxOdLeft`, {
              time: LA(Dm, Bm.baf2RxOdLeft)
            }) : Dm(`${Lb}rxOverdrive`),
            locked: am,
            pending: 0 !== (Hm.pendingFlags & zm),
            toggle: () => {
              am ? xm(`${Lb}rxOverdriveTier`, {
                amount: String(hm(13))
              }) : bm ? Um.setFlag(zm, !1) : Hm.odConfirmed ? Um.setFlag(zm, !0) : Lm(!0)
            }
          }), Fm || Hm.startGuard ? (0, hA.jsx)(PD.k, {
            disabled: Hm.busy.has("start") || Hm.startGuard,
            onClick: () => {
              Um.tap("start", (() => {
                Um.setFlag(om, !1)
              }))
            },
            children: Dm(Hm.startGuard ? `${Lb}rxStarting` : `${Lb}rxStart`)
          }) : (0, hA.jsx)("span", {
            className: bx()("Baf2RxScram", {
              Pulse: km
            }),
            children: (0, hA.jsx)(PD.N, {
              onClick: () => {
                Um.shutDown()
              },
              children: Dm(`${Lb}rxScram`)
            })
          })]
        }), (0, hA.jsx)(bb, {
          status: Bm
        }), Pm && (0, hA.jsx)(Sh, {
          id: "baf2RxOdTitle",
          title: `${Lb}rxOdConfirmTitle`,
          body: `${Lb}rxOdConfirmBody`,
          yes: `${Lb}rxOdConfirm`,
          cancel: () => {
            Lm(!1)
          },
          confirm: () => {
            Lm(!1), Um.tap("odConfirm", (() => {
              Um.confirmOverdrive(), Um.setFlag(zm, !0)
            })), Am(`${Lb}rxWhy_overdrive`)
          }
        })]
      })
    }

    function kb(mm) {
      let {
        view: Hm,
        store: Um,
        keepSize: dm
      } = mm;
      const {
        t: xm
      } = (0, lx.I)(), {
        status: Am
      } = Hm;
      return (0, hA.jsxs)("div", {
        className: "Baf2RxCtl Baf2RxBuild",
        children: [(0, hA.jsx)(Vh, {
          kind: "reactor",
          dims: Hm.dims,
          cap: Am.baf2RxSizeCap,
          disabled: !1,
          compact: !0,
          resize: mm => {
            Um.resize(mm)
          }
        }), dm ? (0, hA.jsx)(PD.e, {
          onClick: dm,
          children: xm(`${Lb}rxKeepSize`)
        }) : (0, hA.jsxs)(hA.Fragment, {
          children: [(0, hA.jsx)(Wh, {
            on: Hm.guide,
            label: xm(`${Lb}rxGuide`),
            toggle: () => {
              Um.toggleGuide()
            }
          }), Fb(Am, Sm) && (0, hA.jsx)(Wh, {
            on: Hm.starter,
            label: xm(`${Lb}rxStarter`),
            toggle: () => {
              Um.toggleStarter()
            }
          }), (0, hA.jsx)(Jh, {
            status: Am,
            store: Um,
            busy: Hm.busy.has("fill")
          })]
        })]
      })
    }

    function Rb(mm) {
      let {
        need: Hm,
        kind: Um = "reactor",
        explain: dm
      } = mm;
      const {
        t: xm
      } = (0, lx.I)(), Am = Hm.length <= 3, Dm = Hm.reduce(((mm, Hm) => {
        let [, Um] = Hm;
        return mm + Um
      }), 0);
      return (0, hA.jsxs)("div", {
        className: bx()("Baf2RxParts", {
          Compact: !Am
        }),
        "data-click-sound": "on",
        onClick: () => {
          dm("battery" === Um ? `${Lb}batWhy_store` : `${Lb}rxShellHint`)
        },
        children: [Dm > 0 && (0, hA.jsx)("span", {
          className: "Baf2RxPartsSize",
          children: 1 === Dm ? xm(`${Lb}rxBlocksOne`) : xm(`${Lb}rxBlocks`, {
            blocks: String(Dm)
          })
        }), 0 === Hm.length ? (0, hA.jsx)("span", {
          className: "Baf2RxShopHave Ok",
          children: xm("battery" === Um ? `${Lb}batPartsDone` : `${Lb}rxShellDone`)
        }) : UP(Hm).map((mm => {
          let [Hm, Um, dm] = mm;
          const Dm = function(mm) {
            const Hm = BP[mm];
            if (void 0 === Hm) return null;
            const [Um, dm, xm] = AP[Hm].colour.map((mm => Math.round(255 * mm)));
            return `rgb(${Um}, ${dm}, ${xm})`
          }(Hm);
          return (0, hA.jsxs)("span", {
            className: "Baf2RxChip",
            title: (0, Vx.c)(xm, Hm),
            children: [(0, hA.jsx)("i", {
              className: "Baf2RxShopSwatch",
              style: null === Dm ? {
                visibility: "hidden"
              } : {
                background: Dm
              },
              title: xm(`${Lb}rxShopGhost`)
            }), (0, hA.jsx)("span", {
              className: "Baf2PanelIcon Baf2RxShopIcon",
              children: (0, hA.jsx)(Nx.c, {
                itemName: Hm,
                amount: 0
              })
            }), (0, hA.jsx)("span", {
              className: "Baf2RxChipName",
              children: Am ? `${Um} ${Bm=(0,Vx.c)(xm,Hm),Bm.replace(/^(Reactor|Battery) (?=\S)/,"")}` : Um
            }), dm >= Um ? (0, hA.jsx)("span", {
              className: "Baf2RxShopHave Ok",
              children: "\u2713"
            }) : (0, hA.jsx)("span", {
              className: "Baf2RxShopHave Short",
              children: Am ? xm(`${Lb}rxShopShort`, {
                count: String(Um - dm)
              }) : "\u2212" + (Um - dm)
            })]
          }, Hm);
          var Bm
        }))]
      })
    }
    const lb = "buildAFactory2Game:";

    function Ib(mm) {
      var Hm, Um, xm, Am, Dm, Bm, Pm;
      let {
        store: Lm,
        close: Fm
      } = mm;
      const {
        t: hm
      } = (0, lx.I)(), bm = pD(), am = rh(Lm), {
        explained: km,
        explain: Rm
      } = jh("baf2RxExplained"), lm = (0, dm.useCallback)(((mm, Hm) => {
        Rm(hm(mm, Hm))
      }), [Rm, hm]), Im = null === am || void 0 === am ? void 0 : am.status, Nm = !0 === (null === Im || void 0 === Im ? void 0 : Im.baf2BatReadOnly), sm = mm => {
        Im && bm.send(Cm, nm(Im.baf2BatAt, mm))
      }, [pm, Mm, Km] = null !== (Hm = null === am || void 0 === am ? void 0 : am.dims) && void 0 !== Hm ? Hm : [0, 0, 0], Qm = FP(null !== (Um = null === am || void 0 === am ? void 0 : am.capacity) && void 0 !== Um ? Um : 0), qm = !0 === (null === Im || void 0 === Im ? void 0 : Im.baf2BatFormed), cm = null !== (xm = null === Im || void 0 === Im ? void 0 : Im.baf2BatStored) && void 0 !== xm ? xm : 0, Xm = Math.max(1, null !== (Am = null === Im || void 0 === Im ? void 0 : Im.baf2BatIslandCap) && void 0 !== Am ? Am : 1), tm = Math.min(100, 100 * cm / Xm), jm = null === Im || void 0 === Im ? void 0 : Im.baf2BatNetPerS, Zm = function(mm, Hm, Um) {
        return Um > 0 && Hm >= Um ? "full" : void 0 !== mm && mm >= .05 ? "charging" : void 0 !== mm && mm <= -.05 && Hm > 0 ? "draining" : "steady"
      }(jm, cm, null !== (Dm = null === Im || void 0 === Im ? void 0 : Im.baf2BatIslandCap) && void 0 !== Dm ? Dm : 0), om = null !== (Bm = null === Im || void 0 === Im ? void 0 : Im.baf2BatMadePerS) && void 0 !== Bm ? Bm : 0, zm = null !== (Pm = null === Im || void 0 === Im ? void 0 : Im.baf2BatUsedPerS) && void 0 !== Pm ? Pm : 0;
      let Jm, um = {},
        Tm = "info";
      if (Im)
        if (qm) "charging" === Zm ? (Jm = `${lb}batLine_charging`, um = {
          time: LA(hm, (Xm - cm) / Math.max(.05, null !== jm && void 0 !== jm ? jm : 0))
        }, Tm = "ok") : "draining" === Zm ? (Jm = `${lb}batLine_draining`, um = {
          time: LA(hm, cm / Math.max(.05, -(null !== jm && void 0 !== jm ? jm : 0)))
        }, Tm = "warn") : Jm = "full" === Zm ? `${lb}batLine_full` : cm <= 0 && zm > 0 ? `${lb}batLine_empty` : `${lb}batLine_steady`;
        else {
          var em;
          const mm = Db({
            left: Im.baf2BatNeed.reduce(((mm, Hm) => {
              let [, Um] = Hm;
              return mm + Um
            }), 0),
            bad: Im.baf2BatBad,
            rods: 1,
            canFill: !0 === Im.baf2BatCanFill,
            melted: !1
          });
          Jm = mm.key, um = {
            count: String(null !== (em = mm.params.count) && void 0 !== em ? em : 0)
          }, Tm = mm.tone
        }
      else Jm = `${lb}batLine_steady`;
      const Sm = Math.max(om, zm, 1);
      return (0, hA.jsx)(BD.d, {
        close: Fm,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, hA.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel Baf2BatPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2BatTitle",
          children: [(0, hA.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, hA.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, hA.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, hA.jsx)(Nx.c, {
                  itemName: "Battery Cell",
                  amount: 0
                })
              }), (0, hA.jsxs)("div", {
                children: [(0, hA.jsx)("h2", {
                  id: "baf2BatTitle",
                  children: hm(`${lb}batTitle`)
                }), Im && (0, hA.jsxs)("p", {
                  className: bx()("Baf2RxSubtitle", {
                    good: qm && "charging" === Zm,
                    warn: qm && "draining" === Zm
                  }),
                  children: [pm, "\xd7", Mm, "\xd7", Km, " \xb7 ", hm(qm ? `${lb}batState_${Zm}` : `${lb}rxSubPlanShort`)]
                })]
              })]
            }), (0, hA.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [Im && !Nm && (0, hA.jsx)(gh, {
                kind: "battery",
                cap: qm ? Qm : void 0,
                busy: null === am || void 0 === am ? void 0 : am.busy.has("apart"),
                apart: () => {
                  Lm.tap("apart", (() => {
                    sm("apart")
                  }))
                }
              }), (0, hA.jsx)(PD.f, {
                onClick: Fm
              })]
            })]
          }), am && Im && (0, hA.jsxs)("div", {
            className: "Baf2RxBody",
            children: [(0, hA.jsxs)("div", {
              className: bx()("Baf2RxFlow Baf2BatFlow", {
                Plan: !qm
              }),
              children: [(0, hA.jsx)(vh, {
                kind: "Power",
                label: hm(`${lb}batMade`),
                number: qm ? `\u26a1 ${FP(om)}/s` : "\u2014",
                note: hm(`${lb}batMadeNote`),
                share: qm ? om / Sm : void 0,
                onExplain: () => {
                  lm(`${lb}batWhy_made`)
                }
              }), (0, hA.jsx)(Xh, {
                kind: "Power",
                step: qm ? Ub(om, Sm) : 0,
                planned: !qm
              }), (0, hA.jsxs)("div", {
                className: "Baf2RxCore Baf2BatCore",
                "data-click-sound": "on",
                onClick: () => {
                  lm(`${lb}batWhy_store`)
                },
                children: [(0, hA.jsx)(th, {
                  max: 100,
                  bands: [{
                    upTo: qm ? tm : 0,
                    kind: "Store"
                  }, {
                    upTo: 100,
                    kind: "Empty"
                  }],
                  ticks: [],
                  now: null
                }), (0, hA.jsxs)("span", {
                  className: "Baf2BatText",
                  children: [(0, hA.jsx)("b", {
                    className: "Baf2BatStored",
                    children: qm ? hm(`${lb}batStoredOf`, {
                      amount: FP(cm),
                      cap: FP(Im.baf2BatIslandCap)
                    }) : hm(`${lb}batWillHold`, {
                      cap: Qm
                    })
                  }), (0, hA.jsx)("span", {
                    children: hm(`${lb}batAdds`, {
                      cap: Qm
                    })
                  }), qm && (0, hA.jsx)("small", {
                    children: hm(`${lb}batBreakNote`, {
                      cap: Qm
                    })
                  })]
                })]
              }), (0, hA.jsx)(Xh, {
                kind: "Power",
                step: qm ? Ub(zm, Sm) : 0,
                planned: !qm
              }), (0, hA.jsx)(vh, {
                kind: "Power",
                label: hm(`${lb}batUsed`),
                number: qm ? `\u26a1 ${FP(zm)}/s` : "\u2014",
                note: hm(`${lb}batUsedNote`),
                share: qm ? zm / Sm : void 0,
                onExplain: () => {
                  lm(`${lb}batWhy_used`)
                }
              })]
            }), (0, hA.jsx)(Zh, {
              text: hm(Jm, um),
              tone: Tm,
              explained: km
            }), Nm ? (0, hA.jsx)("p", {
              className: "Baf2RxHint Baf2RxNotYours",
              children: hm(`${lb}rxNotYours`)
            }) : !qm && (0, hA.jsxs)(hA.Fragment, {
              children: [(0, hA.jsxs)("div", {
                className: "Baf2RxCtl Baf2RxBuild",
                children: [(0, hA.jsx)(Vh, {
                  kind: "battery",
                  dims: am.dims,
                  cap: Im.baf2BatSizeCap,
                  disabled: !1,
                  compact: !0,
                  resize: mm => {
                    Lm.resize(mm)
                  }
                }), (0, hA.jsx)(Wh, {
                  on: am.guide,
                  label: hm(`${lb}rxGuide`),
                  toggle: () => {
                    Lm.toggleGuide()
                  }
                }), Im.baf2BatCanFill && (0, hA.jsx)(PD.h, {
                  disabled: !dP("battery", Im.baf2BatNeed) || am.busy.has("fill"),
                  onClick: () => {
                    Lm.tap("fill", (() => {
                      sm("fill")
                    }))
                  },
                  children: hm(`${lb}rxFill`)
                })]
              }), (0, hA.jsx)(Rb, {
                need: Im.baf2BatNeed,
                kind: "battery",
                explain: lm
              })]
            })]
          })]
        })
      })
    }
    const Nb = "buildAFactory2Game:",
      sb = ["#4d7a12", "#6a9e1a", "#8cc42a", "#acdf3c", "#d2ff63"];

    function pb(mm, Hm) {
      return mm === zB ? null : Hm ? "#4a4440" : mm < uB ? sb[mm - JB] : mm === uB ? "#3fd0f0" : mm === TB ? "#2c3e4c" : "#55585e"
    }

    function Mb(mm) {
      let {
        inner: Hm,
        looks: Um,
        layer: dm,
        setLayer: xm,
        glow: Am,
        melted: Dm,
        explain: Bm
      } = mm;
      const {
        t: Pm
      } = (0, lx.I)(), [Lm, Fm, hm] = Hm, bm = Math.max(0, Math.min(Fm - 1, dm)), am = [];
      for (let Rm = 0; Rm < hm; Rm++)
        for (let mm = 0; mm < Lm; mm++) {
          var km;
          const Hm = null !== (km = Um[(bm * hm + Rm) * Lm + mm]) && void 0 !== km ? km : zB,
            dm = pb(Hm, Dm),
            xm = Hm >= JB && Hm < uB;
          am.push(null === dm ? (0, hA.jsx)("circle", {
            cx: mm + .5,
            cy: Rm + .5,
            r: .08,
            className: "Baf2RxMapAir"
          }, `${mm},${Rm}`) : (0, hA.jsx)("rect", {
            x: mm + .06,
            y: Rm + .06,
            width: .88,
            height: .88,
            fill: dm,
            opacity: xm && !Dm ? .5 + .5 * Am : 1,
            "data-click-sound": "on",
            onClick: mm => {
              mm.stopPropagation();
              const Um = Pb(Hm);
              Bm(Um.key, Um.params)
            }
          }, `${mm},${Rm}`))
        }
      return (0, hA.jsxs)("div", {
        className: "Baf2RxMap",
        children: [(0, hA.jsx)("svg", {
          className: bx()("Baf2RxMapGrid", {
            Melted: Dm
          }),
          "data-click-sound": "on",
          viewBox: `0 0 ${Math.max(1,Lm)} ${Math.max(1,hm)}`,
          shapeRendering: "crispEdges",
          role: "img",
          "aria-label": Pm(`${Nb}rxWhy_core`),
          onClick: () => {
            Bm(`${Nb}rxWhy_core`, {})
          },
          children: am
        }), Fm > 1 && (0, hA.jsxs)("div", {
          className: "Baf2RxLayers",
          children: [(0, hA.jsx)("button", {
            type: "button",
            "aria-label": Pm(`${Nb}rxLayerDown`),
            disabled: bm <= 0,
            onClick: () => {
              xm(bm - 1)
            },
            children: "\u25bc"
          }), (0, hA.jsxs)("span", {
            children: [(0, hA.jsx)("span", {
              className: "HideNarrow",
              children: Pm(`${Nb}rxLayer`, {
                n: String(bm + 1),
                of: String(Fm)
              })
            }), (0, hA.jsx)("span", {
              className: "ShowNarrow",
              children: Pm(`${Nb}rxLayerShort`, {
                n: String(bm + 1),
                of: String(Fm)
              })
            })]
          }), (0, hA.jsx)("button", {
            type: "button",
            "aria-label": Pm(`${Nb}rxLayerUp`),
            disabled: bm >= Fm - 1,
            onClick: () => {
              xm(bm + 1)
            },
            children: "\u25b2"
          })]
        })]
      })
    }
    const Kb = "buildAFactory2Game:",
      Qb = [{
        upTo: 50,
        kind: "cold"
      }, {
        upTo: cB,
        kind: "warm"
      }, {
        upTo: 100,
        kind: "hot"
      }, {
        upTo: wB,
        kind: "red"
      }],
      qb = [50, cB, 100];

    function cb(mm) {
      let {
        stats: Hm,
        t: Um,
        explain: dm
      } = mm;
      const xm = rB(Hm),
        Am = Math.max(1, Hm.fuelHeat, Hm.cooling, Hm.size),
        Dm = [
          ["fuel", `${Kb}rxBarRods`, Hm.fuelHeat],
          ["cooling", `${Kb}rxBarCooling`, Hm.cooling],
          ["size", `${Kb}rxBarSize`, Hm.size]
        ];
      return (0, hA.jsxs)("button", {
        type: "button",
        className: "Baf2RxMost",
        onClick: () => {
          dm(`${Kb}rxWhy_bars`)
        },
        children: [(0, hA.jsx)("span", {
          className: "Baf2RxMostLine",
          children: Um(`${Kb}rxMost`, {
            amount: FP(Math.min(Hm.fuelHeat, Hm.cooling, Hm.size))
          })
        }), (0, hA.jsx)("span", {
          className: "Baf2RxMostBars",
          children: Dm.map((mm => {
            let [Hm, dm, Dm] = mm;
            return (0, hA.jsxs)("span", {
              className: bx()("Baf2RxMostBar", Hm, {
                Low: Hm === xm
              }),
              children: [(0, hA.jsx)("small", {
                children: Um(dm)
              }), (0, hA.jsx)("i", {
                children: (0, hA.jsx)("b", {
                  style: {
                    width: 100 * Dm / Am + "%"
                  }
                })
              })]
            }, Hm)
          }))
        })]
      })
    }

    function vb(mm) {
      var Hm;
      let {
        view: Um,
        heat: xm,
        settle: Am,
        settleLine: Dm,
        settleBad: Bm,
        explain: Pm
      } = mm;
      const {
        t: Lm
      } = (0, lx.I)(), {
        status: Fm
      } = Um, hm = Fm.baf2RxAt.join(","), [bm, am] = (0, dm.useState)((() => Bb(Um.inner)));
      (0, dm.useEffect)((() => {
        am(Bb(Um.inner))
      }), [hm, Um.inner[1]]);
      const km = null !== (Hm = Um.plan) && void 0 !== Hm ? Hm : iB(Fm),
        Rm = Um.plan ? Um.plan.powerPerUnit : Fm.baf2RxStats[8],
        lm = null === xm ? null : "alarm" === (Im = GB(Fm)) ? "red" : "hot" === Im ? "hot" : "warm" === Im ? "warm" : "cold";
      var Im;
      const Nm = !Fm.baf2RxFormed && function(mm, Hm) {
          return 0 !== (mm.baf2RxFlags & Hm)
        }(Fm, Jm),
        sm = Fm.baf2RxDamage,
        pm = Fm.baf2RxDamageTrend;
      return (0, hA.jsxs)("div", {
        className: bx()("Baf2RxCore", null !== lm && void 0 !== lm ? lm : "plan"),
        children: [(0, hA.jsxs)("div", {
          className: "Baf2RxCoreTop",
          children: [(0, hA.jsx)(Mb, {
            inner: Um.inner,
            looks: Um.looks,
            layer: bm,
            setLayer: am,
            glow: Fm.baf2RxFormed ? Fm.baf2RxThrottle / 100 : 1,
            melted: Nm,
            explain: Pm
          }), (0, hA.jsxs)("button", {
            type: "button",
            className: "Baf2RxHeatText",
            onClick: () => {
              Pm(`${Kb}rxWhy_heat`)
            },
            children: [null !== xm ? (0, hA.jsxs)(hA.Fragment, {
              children: [(0, hA.jsx)("b", {
                children: Lm(`${Kb}rxHeatPct`, {
                  pct: String(xm)
                })
              }), (0, hA.jsx)("span", {
                className: bx()("Baf2RxBand", lm),
                children: Lm(`${Kb}rxBand_${lm}`)
              })]
            }) : (0, hA.jsx)("b", {
              children: Lm(`${Kb}rxHeat`)
            }), null !== Dm && (0, hA.jsx)("span", {
              className: bx()("Baf2RxSettle", {
                Bad: Bm
              }),
              children: Dm
            }), sm >= 1 && (0, hA.jsxs)("span", {
              className: bx()("Baf2RxDamage", pm),
              children: [Lm(`${Kb}rxDamageLine`, {
                pct: String(sm)
              }), " \xb7 ", Lm(`${Kb}rxDamage_${pm}`), (0, hA.jsx)("i", {
                children: (0, hA.jsx)("b", {
                  style: {
                    width: `${Math.min(100,sm)}%`
                  }
                })
              })]
            })]
          }), (0, hA.jsx)(th, {
            max: wB,
            bands: Qb,
            ticks: qb,
            now: xm,
            settle: Am,
            settleTone: Bm ? "bad" : null,
            onExplain: () => {
              Pm(`${Kb}rxWhy_heat`)
            }
          })]
        }), (0, hA.jsx)(cb, {
          stats: km,
          t: Lm,
          explain: Pm
        }), Rm > 0 && (0, hA.jsx)("button", {
          type: "button",
          className: "Baf2RxPerPellet",
          onClick: () => {
            Pm(`${Kb}rxWhy_perPellet`)
          },
          children: Lm(`${Kb}rxPerPellet`, {
            amount: FP(Rm)
          })
        })]
      })
    }

    function Xb(mm, Hm) {
      var Um;
      if (!mm.baf2RxStore) return {
        note: Hm(`${Kb}rxUpTo`, {
          amount: FP(mm.baf2RxMaxNow)
        }),
        share: void 0
      };
      const [dm, xm] = mm.baf2RxStore, Am = xm > 0 ? dm / xm : 0, Dm = String(Math.floor(100 * Am)), Bm = null !== (Um = mm.baf2RxStoreNetPerS) && void 0 !== Um ? Um : 0, Pm = function(mm) {
        var Hm, Um;
        const [dm, xm] = null !== (Hm = mm.baf2RxStore) && void 0 !== Hm ? Hm : [0, 0], Am = null !== (Um = mm.baf2RxStoreNetPerS) && void 0 !== Um ? Um : 0;
        return xm > 0 && dm >= xm - 1 ? "running" === mm.baf2RxState ? `${Oh}rxStoreFull` : `${Oh}rxStoreFullOnly` : Am > .05 ? `${Oh}rxStoreLine` : Am < -.05 ? "running" === mm.baf2RxState ? `${Oh}rxStoreUsesMore` : `${Oh}rxStoreDraining` : `${Oh}rxStorePct`
      }(mm);
      return {
        note: Hm(Pm, Pm === `${Kb}rxStoreLine` ? {
          pct: Dm,
          time: LA(Hm, (xm - dm) / Bm)
        } : {
          pct: Dm
        }),
        share: Am
      }
    }

    function tb(mm) {
      let {
        view: Hm,
        explain: Um,
        preview: dm
      } = mm;
      const {
        t: xm
      } = (0, lx.I)(), {
        status: Am
      } = Hm, Dm = ZB(nB(...Hm.dims)), Bm = Hb(Am), Pm = Math.min(Math.round(Am.baf2RxFuel), Dm.fuel), Lm = "running" === Am.baf2RxState, Fm = Lm ? Ub(Am.baf2RxOut, Am.baf2RxMaxNow) : 0, hm = function(mm, Hm, Um) {
        const dm = Yh(mm),
          xm = "cryo" === dm.zb,
          Am = Um ? Um.coolantSecs : dm.pct >= 100 && mm.baf2RxOut >= 1 ? mb(mm, mm.baf2RxThrottle).coolantSecs : null;
        let Dm, Bm = !1;
        if (dm.pct < 100) {
          const Um = 1 === dm.makersShort,
            Am = !xm && mm.baf2RxCryoOpen ? "OrCryo" : "";
          Dm = dm.makersShort > 0 ? Hm(xm ? `${Kb}rxCryoAddMixer${Um?"":"s"}` : `${Kb}rxWaterAddCondenser${Um?"":"s"}${Am}`, {
            count: String(dm.makersShort)
          }) : Hm(`${Kb}rxWaterNeeds`, {
            rate: Eh(dm.needPerS)
          })
        } else if (null !== Am) Dm = Hm(`${Kb}rxWaterRunsOut`, {
          time: LA(Hm, Am)
        });
        else if (dm.waterBeside > 0) Dm = Hm(`${Kb}rxCryoPlusWater`, {
          rate: Eh(dm.waterBeside)
        });
        else {
          const mm = function(mm) {
            return mm.inPerS <= 0 ? "rxWaterNoSupply" : mm.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
          }(dm);
          Bm = "rxWaterNoSupply" === mm, Dm = Hm(`${Kb}${mm}`, {
            amount: FP(dm.stored)
          })
        }
        return {
          kind: xm ? "Cryo" : "Water",
          label: Hm(xm ? `${Kb}rxCryo` : `${Kb}rxWater`),
          number: `${Eh(dm.usePerS)}/s`,
          preview: Um ? `${Eh(Um.coolPerS)}/s` : null,
          note: Dm,
          tone: "noWater" === mm.baf2RxState ? "danger" : Bm ? "warn" : (Pm = dm.pct, Lm = Am, Pm < 100 ? "danger" : null === Lm ? null : Lm < 300 ? "danger" : "warn"),
          share: dm.pct / 100,
          why: xm ? `${Kb}rxWhy_cryo` : `${Kb}rxWhy_water`,
          short: dm.pct < 100
        };
        var Pm, Lm
      }(Am, xm, dm), bm = xP(Am, Dm.waste, Bm), am = Xb(Am, xm), km = mb(Am, Am.baf2RxTarget), Rm = Lm && Math.abs(km.settle - Am.baf2RxHeat) >= 3, lm = dm ? dm.pelletsPerMin / 60 : null;
      return (0, hA.jsxs)("div", {
        className: "Baf2RxFlow",
        children: [(0, hA.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, hA.jsx)(vh, {
            kind: "Fuel",
            label: xm(`${Kb}rxFuel`),
            number: String(Pm),
            preview: null !== lm && lm > 0 && Am.baf2RxFuel > 0 ? LA(xm, Am.baf2RxFuel / lm) : null,
            note: Am.baf2RxFuel <= 0 ? xm(`${Kb}rxFuelEmpty`) : Bm > 0 ? xm(`${Kb}rxFuelLeft`, {
              time: LA(xm, Am.baf2RxFuel / Bm)
            }) : xm(1 === Pm ? `${Kb}rxFuelPellet` : `${Kb}rxFuelPellets`),
            tone: "noFuel" === Am.baf2RxState ? "danger" : Am.baf2RxFuel < 2 ? "warn" : null,
            share: Am.baf2RxFuel / Dm.fuel,
            onExplain: () => {
              Um(`${Kb}rxWhy_fuel`)
            }
          }), (0, hA.jsx)(vh, {
            kind: hm.kind,
            label: hm.label,
            number: hm.number,
            preview: hm.preview,
            note: hm.note,
            tone: hm.tone,
            share: hm.share,
            onExplain: () => {
              Um(hm.why)
            }
          })]
        }), (0, hA.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, hA.jsx)(Xh, {
            kind: "Fuel",
            step: Fm,
            short: "noFuel" === Am.baf2RxState
          }), (0, hA.jsx)(Xh, {
            kind: hm.kind,
            step: Fm,
            short: hm.short || "noWater" === Am.baf2RxState
          })]
        }), (0, hA.jsx)(vb, {
          view: Hm,
          heat: Am.baf2RxHeat,
          settle: Math.min(wB, km.settle),
          settleLine: Rm ? xm(`${Kb}rxHeatSettles`, {
            pct: String(Math.round(km.settle)),
            time: LA(xm, km.settleS)
          }) : null,
          settleBad: km.settle > 100,
          explain: Um
        }), (0, hA.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, hA.jsx)(Xh, {
            kind: "Power",
            step: Fm
          }), (0, hA.jsx)(Xh, {
            kind: "Waste",
            step: Lm && Am.baf2RxFuel - Am.baf2RxPu > 0 ? Fm : 0,
            short: bm.full
          })]
        }), (0, hA.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, hA.jsx)(vh, {
            kind: "Power",
            label: xm(`${Kb}rxPowerOut`),
            number: `\u26a1 ${FP(Am.baf2RxOut)}/s`,
            preview: dm ? FP(dm.out) : null,
            note: am.note,
            share: am.share,
            onExplain: () => {
              Um(`${Kb}rxWhy_power`)
            }
          }), (0, hA.jsx)(vh, {
            kind: "Waste",
            label: xm(`${Kb}rxWaste`),
            number: `${Math.floor(Am.baf2RxWaste)}/${Dm.waste}`,
            note: bm.full ? xm(`${Kb}rxWasteFull`) : null !== bm.fullInS ? xm(`${Kb}rxWasteFullIn`, {
              time: LA(xm, bm.fullInS)
            }) : xm(`${Kb}rxWasteSpent`),
            tone: "wasteFull" === Am.baf2RxState ? "danger" : bm.full ? "warn" : null,
            share: Am.baf2RxWaste / Dm.waste,
            onExplain: () => {
              Um(`${Kb}rxWhy_waste`)
            }
          })]
        })]
      })
    }

    function jb(mm) {
      let {
        view: Hm,
        explain: Um
      } = mm;
      const {
        t: dm
      } = (0, lx.I)(), xm = Hm.plan;
      if (!xm) return null;
      const Am = xm.fuelHeat <= 0 ? null : xm.cooling > 0 ? Math.min(wB, 100 * xm.fuelHeat / xm.cooling) : wB,
        Dm = dm(`${Kb}rxPlanAtFull`);
      return (0, hA.jsxs)("div", {
        className: "Baf2RxFlow Plan",
        children: [(0, hA.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, hA.jsx)(vh, {
            kind: "Fuel",
            label: dm(`${Kb}rxFuel`),
            number: dm(`${Kb}rxPlanPerMin`, {
              amount: hP(xm.pelletsPerMin)
            }),
            note: dm(`${Kb}rxPlanPellets`),
            onExplain: () => {
              Um(`${Kb}rxWhy_fuel`)
            }
          }), (0, hA.jsx)(vh, {
            kind: "Water",
            label: dm(`${Kb}rxWater`),
            number: `${Eh(xm.waterPerS)}/s`,
            note: Hm.status.baf2RxCryoOpen && xm.waterPerS > 0 ? dm(`${Kb}rxPlanOrCryo`, {
              rate: Eh(WB(xm, DH.h) * DH.o)
            }) : Dm,
            onExplain: () => {
              Um(`${Kb}rxWhy_water`)
            }
          })]
        }), (0, hA.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, hA.jsx)(Xh, {
            kind: "Fuel",
            step: 0,
            planned: !0
          }), (0, hA.jsx)(Xh, {
            kind: "Water",
            step: 0,
            planned: !0
          })]
        }), (0, hA.jsx)(vb, {
          view: Hm,
          heat: null,
          settle: Am,
          settleLine: null === Am ? null : dm(`${Kb}rxPlanHeat`, {
            pct: String(Math.round(Am))
          }),
          settleBad: null !== Am && Am > 100,
          explain: Um
        }), (0, hA.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, hA.jsx)(Xh, {
            kind: "Power",
            step: 0,
            planned: !0
          }), (0, hA.jsx)(Xh, {
            kind: "Waste",
            step: 0,
            planned: !0
          })]
        }), (0, hA.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, hA.jsx)(vh, {
            kind: "Power",
            label: dm(`${Kb}rxPowerOut`),
            number: `\u26a1 ${FP(xm.max)}/s`,
            note: Dm,
            onExplain: () => {
              Um(`${Kb}rxWhy_power`)
            }
          }), (0, hA.jsx)(vh, {
            kind: "Waste",
            label: dm(`${Kb}rxWaste`),
            number: dm(`${Kb}rxPlanPerMin`, {
              amount: hP(xm.pelletsPerMin)
            }),
            note: dm(`${Kb}rxWasteSpent`),
            onExplain: () => {
              Um(`${Kb}rxWhy_waste`)
            }
          })]
        })]
      })
    }
    const Zb = "buildAFactory2Game:";

    function Cb(mm, Hm) {
      return 0 !== (mm.baf2RxFlags & Hm)
    }

    function nb(mm) {
      var Hm, Um;
      let {
        store: xm,
        close: Am
      } = mm;
      const {
        t: Dm
      } = (0, lx.I)(), Bm = rh(xm), {
        explained: Pm,
        hinting: Lm,
        explain: Fm,
        explainOnce: hm
      } = jh("baf2RxExplained"), bm = (0, dm.useCallback)(((mm, Hm) => {
        Fm(Dm(mm, Hm))
      }), [Fm, Dm]), am = (0, dm.useCallback)(((mm, Hm) => {
        hm(mm, Dm(mm, Hm))
      }), [hm, Dm]), [km, Rm] = (0, dm.useState)(!1), [lm, Im] = (0, dm.useState)(!1), Nm = null === Bm || void 0 === Bm ? void 0 : Bm.status, sm = null === Nm || void 0 === Nm ? void 0 : Nm.baf2RxAt.join(","), pm = !0 === (null === Nm || void 0 === Nm ? void 0 : Nm.baf2RxFormed);
      (0, dm.useEffect)((() => {
        Im(!1), Rm(!1)
      }), [sm, pm]), (0, dm.useEffect)((() => () => {
        xm.closed()
      }), [xm]);
      const Mm = void 0 !== Nm && Cb(Nm, em),
        Km = Nm ? pm ? GB(Nm) : null !== Bm && void 0 !== Bm && Bm.plan ? function(mm, Hm) {
          if (mm <= 0) return "off";
          if (Hm <= 0) return "alarm";
          const Um = 100 * mm / Hm;
          return Um < 50 ? "calm" : Um < gB ? "warm" : Um <= 100 ? "hot" : "alarm"
        }(Bm.plan.fuelHeat, Bm.plan.cooling) : "off" : "off",
        Qm = Nm ? YB(Nm) : null,
        qm = Bm ? pm ? Ab(Bm.status) : function(mm) {
          var Hm, Um;
          const {
            status: dm
          } = mm;
          return Db({
            left: dm.baf2RxNeed.reduce(((mm, Hm) => {
              let [, Um] = Hm;
              return mm + Um
            }), 0),
            bad: dm.baf2RxBad,
            rods: null !== (Hm = null === (Um = mm.plan) || void 0 === Um ? void 0 : Um.rods) && void 0 !== Hm ? Hm : 0,
            canFill: Cb(dm, um),
            melted: Cb(dm, Jm),
            idle: mm.looks.reduce(((mm, Hm) => mm + (Hm === TB ? 1 : 0)), 0)
          })
        }(Bm) : null,
        cm = Lm && null !== qm && ("ok" === qm.tone || "info" === qm.tone),
        Xm = Nm ? function(mm) {
          const Hm = 0 !== (mm.baf2RxFlags & om),
            Um = mm.baf2RxHeat < XB;
          return 0 !== (mm.baf2RxFlags & Jm) || Um && (Hm || !mm.baf2RxFormed) ? null : mm.baf2RxFormed && !Hm ? {
            key: `${fB}rxApartScram`,
            params: {}
          } : {
            key: `${fB}rxApartCooling`,
            params: {
              pct: String(XB)
            }
          }
        }(Nm) : null,
        [tm, jm, Zm] = null !== (Hm = null === Bm || void 0 === Bm ? void 0 : Bm.dims) && void 0 !== Hm ? Hm : [0, 0, 0],
        Cm = `${tm}\xd7${jm}\xd7${Zm}`;
      return (0, hA.jsx)(BD.d, {
        close: Am,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, hA.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2RxTitle",
          children: [(0, hA.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, hA.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, hA.jsx)(yh, {
                mood: Km
              }), (0, hA.jsxs)("div", {
                children: [(0, hA.jsx)("h2", {
                  id: "baf2RxTitle",
                  children: Dm(`${Zb}rxTitle`)
                }), Bm && (0, hA.jsxs)("p", {
                  className: bx()("Baf2RxSubtitle", pm && (null === Qm || void 0 === Qm ? void 0 : Qm.tone)),
                  children: [pm && !Mm ? (0, hA.jsxs)("button", {
                    type: "button",
                    className: "Baf2RxSizeButton",
                    "aria-label": Dm(`${Zb}rxChangeSize`),
                    onClick: () => {
                      if (!Nm) return;
                      const mm = Cb(Nm, om);
                      var Hm;
                      (Hm = {
                        scram: mm,
                        heat: Nm.baf2RxHeat
                      }).scram && Hm.heat < XB ? Rm(!0) : bm(mm ? `${Zb}rxResizeCooling` : `${Zb}rxResizeHot`, {
                        pct: String(XB)
                      })
                    },
                    children: [Cm, " \u270e"]
                  }) : Cm, " \xb7 ", Dm(pm ? null !== (Um = null === Qm || void 0 === Qm ? void 0 : Qm.label) && void 0 !== Um ? Um : `${Zb}rxState_running` : `${Zb}rxSubPlanShort`)]
                })]
              })]
            }), (0, hA.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [Bm && !Mm && (0, hA.jsx)(gh, {
                kind: "reactor",
                busy: Bm.busy.has("apart"),
                whyNot: Xm ? () => {
                  bm(Xm.key, Xm.params)
                } : null,
                apart: () => {
                  xm.tap("apart", (() => {
                    xm.send("apart")
                  }))
                }
              }), (0, hA.jsx)(PD.f, {
                onClick: Am
              })]
            })]
          }), Bm && qm && (0, hA.jsxs)("div", {
            className: "Baf2RxBody",
            children: [pm ? (0, hA.jsx)(tb, {
              view: Bm,
              explain: bm,
              preview: ih(Bm.status)
            }) : (0, hA.jsx)(jb, {
              view: Bm,
              explain: bm
            }), (0, hA.jsx)(Zh, {
              text: cm ? `${db(Dm,qm)} ${Dm(`${Zb}rxTapHint`)}` : db(Dm, qm),
              tone: qm.tone,
              explained: Pm
            }), Mm ? (0, hA.jsxs)(hA.Fragment, {
              children: [(0, hA.jsx)("p", {
                className: "Baf2RxHint Baf2RxNotYours",
                children: Dm(`${Zb}rxNotYours`)
              }), (0, hA.jsx)(uh, {
                status: Bm.status,
                store: xm,
                readOnly: !0
              })]
            }) : pm && !lm ? (0, hA.jsxs)(hA.Fragment, {
              children: [(0, hA.jsx)(ab, {
                view: Bm,
                store: xm,
                explain: bm,
                explainOnce: am
              }), void 0 !== Bm.status.baf2RxLayout && oh(Bm.status) && (0, hA.jsxs)("div", {
                className: "Baf2RxLayoutRow",
                children: [(0, hA.jsx)(uh, {
                  status: Bm.status,
                  store: xm,
                  readOnly: !1,
                  bare: !0
                }), (0, hA.jsx)(Jh, {
                  status: Bm.status,
                  store: xm,
                  busy: Bm.busy.has("fill")
                })]
              })]
            }) : (0, hA.jsxs)(hA.Fragment, {
              children: [(0, hA.jsx)(kb, {
                view: Bm,
                store: xm,
                keepSize: pm ? () => {
                  Im(!1)
                } : void 0
              }), HP(Bm.dims, Bm.status.baf2RxDims) && (0, hA.jsx)(Rb, {
                need: Bm.status.baf2RxNeed,
                explain: bm
              }), (0, hA.jsx)(uh, {
                status: Bm.status,
                store: xm,
                readOnly: !1
              })]
            }), km && (0, hA.jsx)(Sh, {
              id: "baf2ResizeTitle",
              title: `${Zb}rxResizeConfirmTitle`,
              body: `${Zb}rxResizeConfirmBody`,
              yes: `${Zb}rxChangeSize`,
              cancel: () => {
                Rm(!1)
              },
              confirm: () => {
                Rm(!1), Im(!0)
              }
            })]
          })]
        })
      })
    }
    class ob {
      constructor() {
        this.view = null, this.listeners = new Set
      }
      set(mm) {
        this.view = mm;
        for (const Hm of this.listeners) Hm()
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

    function zb(mm) {
      let {
        requests: Hm,
        store: Um,
        power: xm,
        water: Am,
        reactor: Dm,
        battery: Bm,
        collider: Pm,
        terminal: Lm,
        quests: Fm,
        tutorial: hm,
        close: bm,
        leave: am,
        askIslands: km,
        showCore: Rm,
        openSocial: lm
      } = mm;
      const {
        userContext: Im
      } = (0, kB.e)(), Nm = aB.featureFlags.useSocialFeatures && Im.isLoggedIn(), [sm, pm] = (0, dm.useState)((() => Um.get()));
      (0, dm.useEffect)((() => Um.subscribe((() => {
        pm(Um.get())
      }))), [Um]);
      const Mm = "islands" === (null === sm || void 0 === sm ? void 0 : sm.kind) ? sm.backToCore : void 0;
      return (0, hA.jsxs)(GD, {
        requests: Hm,
        children: ["core" === (null === sm || void 0 === sm ? void 0 : sm.kind) && (0, hA.jsx)(WF, {
          view: sm.core,
          close: bm,
          askIslands: km
        }), "dropMap" === (null === sm || void 0 === sm ? void 0 : sm.kind) && (0, hA.jsx)(wF, {
          message: sm.dropMap,
          quests: Fm,
          close: bm,
          leave: am
        }), "islands" === (null === sm || void 0 === sm ? void 0 : sm.kind) && (0, hA.jsx)(kh, {
          message: sm.islands,
          arrivedAtMs: sm.arrivedAtMs,
          close: Mm ? () => {
            Rm(Mm)
          } : bm,
          leave: am,
          openSocial: Nm ? lm : null
        }), "quests" === (null === sm || void 0 === sm ? void 0 : sm.kind) && (0, hA.jsx)(hF, {
          store: Fm,
          tutorial: hm,
          close: bm
        }), "transfer" === (null === sm || void 0 === sm ? void 0 : sm.kind) && (0, hA.jsx)(nL, {
          message: sm.transfer,
          arrivedAtMs: sm.arrivedAtMs,
          close: bm,
          leave: am
        }), "power" === (null === sm || void 0 === sm ? void 0 : sm.kind) && (0, hA.jsx)(lD, {
          store: xm,
          close: bm
        }), "water" === (null === sm || void 0 === sm ? void 0 : sm.kind) && (0, hA.jsx)(fD, {
          store: Am,
          close: bm
        }), "reactor" === (null === sm || void 0 === sm ? void 0 : sm.kind) && (0, hA.jsx)(nb, {
          store: Dm,
          close: bm
        }), "battery" === (null === sm || void 0 === sm ? void 0 : sm.kind) && (0, hA.jsx)(Ib, {
          store: Bm,
          close: bm
        }), "collider" === (null === sm || void 0 === sm ? void 0 : sm.kind) && (0, hA.jsx)(fP, {
          store: Pm,
          close: bm
        }), "terminal" === (null === sm || void 0 === sm ? void 0 : sm.kind) && (0, hA.jsx)(ch, {
          store: Lm,
          close: bm,
          send: mm => {
            Hm.send(BH, mm)
          }
        })]
      })
    }
    var Jb = Um(66236);

    function ub(mm, Hm) {
      return mm.distSq - Hm.distSq
    }
    class Tb {
      constructor() {
        this.list = [], this.pool = []
      }
      add(mm, Hm, Um, dm) {
        let xm = this.pool[this.list.length];
        xm || (xm = {
          x: 0,
          y: 0,
          distSq: 0,
          element: Hm,
          liftRem: Um,
          dot: dm
        }, this.pool.push(xm)), xm.x = mm.x, xm.y = mm.y, xm.distSq = mm.distSq, xm.element = Hm, xm.liftRem = Um, xm.dot = dm, this.list.push(xm)
      }
    }
    class eb {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.hud = mm, this.sizes = new WeakMap, this.observer = new ResizeObserver((mm => {
          this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          for (const Hm of mm) {
            const mm = Hm.borderBoxSize[0];
            "dot" !== Hm.target.dataset.crowded && 0 !== mm.inlineSize && 0 !== mm.blockSize && this.sizes.set(Hm.target, {
              width: mm.inlineSize,
              height: mm.blockSize
            })
          }
        })), this.remPx = 16, this.Gh = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.dN = () => {
          this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
        }, window.addEventListener("resize", this.dN)
      }
      observe(mm) {
        this.observer.observe(mm)
      }
      unobserve(mm) {
        this.observer.unobserve(mm)
      }
      run(mm) {
        const Hm = mm.list;
        Hm.sort(ub);
        const Um = this.pxPerVw,
          dm = this.pxPerVh;
        this.Gh.length = 0, this.hud && this.Gh.push(...this.hud.boxes(performance.now()));
        for (const Am of Hm) {
          var xm;
          const mm = this.sizes.get(Am.element);
          let Hm = "no";
          if (mm && mm.width > 0) {
            const xm = Am.x * Um,
              Dm = Am.y * dm - Am.liftRem * this.remPx;
            this.fit(xm, Dm, mm.width, mm.height) || (Hm = Am.dot && this.fit(xm, Dm, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
          }(null !== (xm = Am.element.dataset.crowded) && void 0 !== xm ? xm : "no") !== Hm && ("no" === Hm ? delete Am.element.dataset.crowded : Am.element.dataset.crowded = Hm), "hidden" !== Hm && (0, Jb.b)(Am.element, Am.x, Am.y)
        }
        Hm.length = 0
      }
      fit(mm, Hm, Um, dm) {
        const xm = mm - Um / 2,
          Am = mm + Um / 2,
          Dm = Hm - dm,
          Bm = this.Gh;
        for (let Pm = 0; Pm < Bm.length; Pm += 4)
          if (xm < Bm[Pm + 1] - 2 && Am > Bm[Pm] + 2 && Dm < Bm[Pm + 3] - 2 && Hm > Bm[Pm + 2] + 2) return !1;
        return Bm.push(xm, Am, Dm, Hm), !0
      }
      dispose() {
        this.observer.disconnect(), window.removeEventListener("resize", this.dN)
      }
    }
    const Sb = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer", "LeftMenuButtons"];
    class rb {
      constructor() {
        this.cards = Sb.map((mm => document.getElementsByClassName(mm))), this.watched = Sb.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
          this.stale = !0
        }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
      }
      boxes(mm) {
        mm - this.refreshedAt > 1e3 && (this.refreshedAt = mm, this.stale = !0);
        for (let Um = 0; Um < this.cards.length; Um++) {
          var Hm;
          const mm = null !== (Hm = this.cards[Um][0]) && void 0 !== Hm ? Hm : null;
          mm !== this.watched[Um] && this.watch(Um, mm)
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
        for (const Hm of this.watched) {
          if (!Hm || Hm.closest(".NoRoom")) continue;
          const Um = Hm.getBoundingClientRect();
          let dm = Um.top,
            xm = Um.bottom;
          if (Hm === this.watched[0] && this.hud) {
            const mm = this.hud.getBoundingClientRect();
            dm = Math.max(dm, mm.top), xm = Math.min(xm, mm.bottom)
          }
          Um.width > 0 && xm > dm && mm.push(Um.left, Um.right, dm, xm)
        }
      }
      watch(mm, Hm) {
        const Um = this.watched[mm];
        var dm, xm;
        (Um && this.sizes.unobserve(Um), this.watched[mm] = Hm, this.stale = !0, Hm && this.sizes.observe(Hm), 0 === mm) && (null === (dm = this.hud) || void 0 === dm || dm.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (xm = null === Hm || void 0 === Hm ? void 0 : Hm.closest(".Baf2QuestHud")) && void 0 !== xm ? xm : null, this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        })))
      }
    }
    var gb = Um(66243);
    class yb {
      constructor(mm) {
        this.onElement = mm, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
      }
      set(mm) {
        const Hm = [];
        for (let Um = 0; Um + 4 < mm.length; Um += 5) {
          const dm = [mm[Um], mm[Um + 1], mm[Um + 2]];
          Hm.push({
            key: dm.join(","),
            pos: dm,
            status: Wd[mm[Um + 3]],
            kind: NH[mm[Um + 4]]
          })
        }
        this.markers = Hm, this.keys = new Set(Hm.map((mm => {
          let {
            key: Hm
          } = mm;
          return Hm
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
        let Hm = this.refs.get(mm);
        return Hm || (Hm = Hm => {
          const Um = this.elements.get(mm);
          var dm, xm;
          Um && (null === (dm = this.onElement) || void 0 === dm || dm.call(this, Um, !1));
          Hm ? (this.elements.set(mm, Hm), null === (xm = this.onElement) || void 0 === xm || xm.call(this, Hm, !0)) : (this.elements.delete(mm), this.refs.delete(mm))
        }, this.refs.set(mm, Hm)), Hm
      }
      onAfterRender(mm, Hm, Um) {
        for (const dm of this.markers) {
          const xm = this.elements.get(dm.key);
          if (!xm) continue;
          const Am = (0, gb.b)(xm, mm, Hm, dm.pos, 1.05, 24);
          Am && Um.add(Am, xm, .45, !0)
        }
      }
      notify() {
        for (const mm of this.listeners) mm()
      }
    }
    const Eb = {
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
    const Vb = (0, dm.memo)((function(mm) {
        let {
          status: Hm,
          kind: Um,
          bindRef: dm
        } = mm;
        const {
          t: xm
        } = (0, lx.I)(), Am = function(mm, Hm) {
          var Um;
          if ("noFuel" === mm) {
            var dm, xm;
            const mm = null === (dm = qH[Hm]) || void 0 === dm || null === (xm = dm.fuels) || void 0 === xm ? void 0 : xm.find((mm => OH.includes(mm)));
            return null !== mm && void 0 !== mm ? mm : Eb.noFuel
          }
          return void 0 !== (null === (Um = qH[Hm]) || void 0 === Um ? void 0 : Um.cryoMade) ? "noOutlet" === mm ? "Fluid Pipe" : "noInput" === mm ? "Biomass" : Eb[mm] : Eb[mm]
        }(Hm, Um);
        return (0, hA.jsxs)("div", {
          className: bx()("Baf2StallMarker", Hm),
          ref: dm,
          hidden: !0,
          children: [Am && (0, hA.jsx)("div", {
            className: "Baf2StallMarkerIcon",
            children: (0, hA.jsx)(Nx.c, {
              itemName: Am,
              amount: 0
            })
          }), (0, hA.jsx)("span", {
            className: "Baf2StallMarkerBang",
            children: "notTaught" === Hm ? "?" : "!"
          }), (0, hA.jsx)("span", {
            className: "Baf2StallMarkerTag SmallTextBold",
            children: xm(`buildAFactory2Game:stallTag_${Hm}`)
          })]
        })
      })),
      Wb = (0, dm.memo)((function(mm) {
        let {
          controller: Hm
        } = mm;
        const [Um, xm] = (0, dm.useState)((() => Hm.get()));
        return (0, dm.useEffect)((() => (xm(Hm.get()), Hm.subscribe((() => {
          xm(Hm.get())
        })))), [Hm]), (0, hA.jsx)("div", {
          className: "Baf2StallMarkers",
          children: Um.map((mm => (0, hA.jsx)(Vb, {
            status: mm.status,
            kind: mm.kind,
            bindRef: Hm.bind(mm.key)
          }, mm.key)))
        })
      })),
      Ob = DU.l + 150;
    class fb {
      constructor() {
        this.offset = null, this.sampledAt = 0
      }
      sample(mm, Hm) {
        const Um = Hm - mm;
        null === this.offset || Um < this.offset ? this.offset = Um : this.offset = Math.min(Um, this.offset + .02 * (Hm - this.sampledAt)), this.sampledAt = Hm
      }
      toLocal(mm) {
        var Hm;
        return mm + (null !== (Hm = this.offset) && void 0 !== Hm ? Hm : 0) + Ob
      }
    }
    var Gb = Um(66252);
    const wb = 15 * Math.PI / 180,
      Yb = Math.SQRT2,
      ib = [4, 2];

    function ma(mm, Hm) {
      const Um = [1 / 0, 1 / 0, 1 / 0],
        dm = [-1 / 0, -1 / 0, -1 / 0];
      for (const Pm of mm)
        for (let mm = 0; mm < 3; mm++) Um[mm] = Math.min(Um[mm], Pm[mm]), dm[mm] = Math.max(dm[mm], Pm[mm]);
      const xm = (Um[0] + dm[0]) / 2,
        Am = (Um[1] + dm[1]) / 2,
        Dm = (Um[2] + dm[2]) / 2;
      let Bm = 0;
      for (const Pm of mm) Bm = Math.max(Bm, Math.hypot(Pm[0] - xm, Pm[1] - Am, Pm[2] - Dm));
      return {
        x: xm,
        y: Am,
        z: Dm,
        r: Bm + Hm
      }
    }

    function Ha(mm, Hm, Um) {
      const dm = Hm.x - mm.x,
        xm = Hm.y - mm.y,
        Am = Hm.z - mm.z,
        Dm = Math.sqrt(dm * dm + xm * xm + Am * Am);
      if (Dm <= Hm.r + 8) return 1;
      const Bm = Hm.r / Dm,
        Pm = Math.sqrt(1 - Bm * Bm),
        Lm = Pm < -mm.cosHalf,
        Fm = (dm * mm.dx + xm * mm.dy + Am * mm.dz) / Dm;
      if (!Lm && Fm < mm.cosHalf * Pm - mm.sinHalf * Bm) return 0;
      const hm = Um * Yb * mm.frameMs * mm.pxPerBlock / (Dm - Hm.r);
      for (let bm = 0; bm < ib.length; bm++)
        if (hm * ib[bm] <= 1) return ib[bm];
      return 1
    }

    function Ua(mm, Hm) {
      return {
        name: mm,
        at: Hm,
        kind: null,
        slot: -1,
        hidden: !0,
        drawn: NaN
      }
    }
    const da = [0, 0, 0];

    function xa(mm, Hm, Um) {
      let [, dm, xm, Am, Dm, Bm] = Hm;
      const Pm = DU.g * (null !== Dm && void 0 !== Dm ? Dm : 1),
        Lm = [];
      for (let am = 0; am < dm.length; am += 3) Lm.push([dm[am] + .5, dm[am + 1] + .65, dm[am + 2] + .5]);
      const Fm = [];
      for (let am = 0; am < Lm.length - 1; am++) {
        const [mm, Hm] = [Lm[am], Lm[am + 1]];
        Fm.push([(mm[0] + Hm[0]) / 2, (mm[1] + Hm[1]) / 2, (mm[2] + Hm[2]) / 2])
      }
      const hm = Lm.slice(1, -1),
        bm = new Uint8Array(hm.length);
      for (const am of null !== Bm && void 0 !== Bm ? Bm : []) bm[am >> 1] |= 1 & am ? 2 : 1;
      return {
        island: mm,
        length: hm.length,
        loop: Am,
        cellsPerMs: Pm,
        edges: Fm,
        zC: hm,
        bounds: ma([...Fm, ...hm], .3),
        changed: !0,
        culled: !1,
        hide: bm,
        items: xm.map((mm => {
          let [Hm, dm] = mm;
          return Ua(Hm, (0, DU.z)(Hm, dm, Um, Pm).at)
        }))
      }
    }

    function Aa(mm, Hm) {
      const {
        items: Um
      } = mm;
      if (0 === Um.length) return;
      const dm = mm.length / mm.cellsPerMs,
        xm = Math.floor((Hm - Um[0].at) / dm) - 1;
      if (xm > 0)
        for (const Am of Um) Am.at += xm * dm
    }

    function Da(mm, Hm) {
      const Um = Math.min(Math.floor(Hm), mm.length - 1),
        dm = mm.hide[Um];
      return 0 !== dm && 0 !== (dm & (Hm - Um < .5 ? 1 : 2))
    }

    function Ba(mm, Hm) {
      const Um = Math.min(Math.floor(Hm), mm.length - 1),
        dm = Hm - Um,
        xm = dm < .5,
        Am = xm ? mm.edges[Um] : mm.zC[Um],
        Dm = xm ? mm.zC[Um] : mm.edges[Um + 1],
        Bm = xm ? 2 * dm : 2 * dm - 1;
      da[0] = Am[0] + (Dm[0] - Am[0]) * Bm, da[1] = Am[1] + (Dm[1] - Am[1]) * Bm, da[2] = Am[2] + (Dm[2] - Am[2]) * Bm
    }
    const Pa = Math.PI / 4;
    class La {
      constructor() {
        this.lines = new Map, this.shown = [], this.clock = new fb, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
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
        }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.dN = () => {
          this.width = window.innerWidth, this.height = window.innerHeight
        }
      }
      onLines(mm) {
        const Hm = performance.now();
        this.clock.sample(mm.baf2BeltLinesAt, Hm), this.queue(mm.baf2BeltLinesAt, mm, 0, null, null, 0), this.applyDue(Hm)
      }
      onMoves(mm) {
        const Hm = performance.now(),
          Um = mm.baf2BeltMovesAt;
        this.clock.sample(Um, Hm);
        for (const [dm, xm, Am, Dm] of mm.baf2BeltMoveList) null === xm ? this.queue(Um - Am, null, dm, null, null, null !== Dm && void 0 !== Dm ? Dm : 0) : this.queue(Um - Am, null, dm, xm, null !== Dm && void 0 !== Dm ? Dm : null, 0);
        this.applyDue(Hm)
      }
      start(mm) {
        this.pool = new Gb.e(mm, {
          scale: .3,
          yaw: Pa
        }, 64), this.dN(), window.addEventListener("resize", this.dN)
      }
      onAfterRender(mm) {
        const {
          pool: Hm
        } = this;
        if (!Hm) return;
        const Um = performance.now(),
          dm = Um - this.lastRenderAt;
        this.lastRenderAt = Um, dm < 100 && (this.frameMs += .1 * (dm - this.frameMs));
        const xm = Um + this.frameMs;
        this.applyDue(xm);
        const Am = mm.cameraPosition,
          Dm = Hm.follow(Am);
        this.setView(mm, Am);
        const Bm = this.frame++;
        for (let Pm = 0; Pm < this.shown.length; Pm++) {
          const mm = this.shown[Pm],
            Um = Ha(this.view, mm.bounds, mm.cellsPerMs),
            dm = mm.culled && 0 !== Um;
          if (mm.culled = 0 === Um, !Dm && !mm.changed && !dm && (0 === Um || (Bm + Pm) % Um !== 0)) continue;
          mm.changed = !1, mm.loop && (Aa(mm, xm), (0, DU.v)(mm.items, mm.length, xm, mm.cellsPerMs));
          let Am = mm.length;
          for (let Bm = 0; Bm < mm.items.length; Bm++) {
            const Um = mm.items[Bm],
              dm = (0, DU.B)(Um.at, Am, xm, mm.cellsPerMs);
            if (Am = dm - DU.p, Da(mm, dm)) {
              null === Um.kind || Um.hidden || (Um.kind.hide(Um.slot), Um.hidden = !0);
              continue
            }
            let Pm = Um.kind;
            if (null === Pm) {
              if (Pm = Hm.kindOf(Um.name), null === Pm) continue;
              Um.kind = Pm, Um.slot = Pm.take(), Um.hidden = !0, Um.drawn = NaN
            } else if (dm === Um.drawn && !Um.hidden && !Dm) continue;
            Ba(mm, dm), Pm.write(Um.slot, da[0], da[1], da[2]), Um.hidden = !1, Um.drawn = dm
          }
        }
        Hm.commit()
      }
      dispose() {
        var mm;
        window.removeEventListener("resize", this.dN), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (mm = this.pool) || void 0 === mm || mm.dispose(), this.pool = null
      }
      setView(mm, Hm) {
        const {
          cameraDir: Um,
          lastDir: dm
        } = this, xm = mm.cameraDirection;
        for (let Fm = 0; Fm < 3; Fm++) dm[Fm] = Um[Fm], Um[Fm] = xm[Fm];
        const Am = Um[0] * dm[0] + Um[1] * dm[1] + Um[2] * dm[2],
          Dm = Number.isNaN(Am) ? 0 : Math.acos(Math.min(1, Math.max(-1, Am))),
          {
            width: Bm,
            height: Pm
          } = this,
          Lm = mm.tanHalfFovX;
        ! function(mm, Hm, Um, dm, xm, Am, Dm) {
          let Bm = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          mm.x = Hm[0], mm.y = Hm[1], mm.z = Hm[2], mm.dx = Um[0], mm.dy = Um[1], mm.dz = Um[2];
          const Pm = Math.min(Math.PI, Math.atan(Math.sqrt(dm * dm + xm * xm)) + wb + Bm);
          mm.cosHalf = Math.cos(Pm), mm.sinHalf = Math.sin(Pm), mm.pxPerBlock = Am / (2 * xm), mm.frameMs = Dm
        }(this.view, Hm, Um, Lm, Lm * Pm / Bm, Pm * window.devicePixelRatio, this.frameMs, Dm)
      }
      queue(mm, Hm, Um, dm, xm, Am) {
        const Dm = Math.max(this.clock.toLocal(mm), this.lastPendingAt);
        this.lastPendingAt = Dm, this.pending.push({
          at: Dm,
          lines: Hm,
          line: Um,
          name: dm,
          pos: xm,
          idx: Am
        })
      }
      applyDue(mm) {
        const {
          pending: Hm
        } = this;
        for (; this.pendingHead < Hm.length && Hm[this.pendingHead].at <= mm;) {
          const mm = Hm[this.pendingHead++];
          if (mm.lines) this.applyLines(mm.lines, mm.at), mm.lines = null;
          else {
            const Hm = this.lines.get(mm.line);
            Hm && this.applyMove(Hm, mm, mm.at)
          }
        }
        this.pendingHead === Hm.length ? (Hm.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > Hm.length && (Hm.splice(0, this.pendingHead), this.pendingHead = 0)
      }
      applyLines(mm, Hm) {
        this.clearIsland(mm.baf2BeltIsland);
        for (const Um of mm.baf2BeltLineList) this.lines.set(Um[0], xa(mm.baf2BeltIsland, Um, Hm));
        this.shown = [...this.lines.values()]
      }
      applyMove(mm, Hm, Um) {
        let {
          name: dm,
          pos: xm,
          idx: Am
        } = Hm;
        mm.changed = !0, mm.loop && (Aa(mm, Um), (0, DU.v)(mm.items, mm.length, Um, mm.cellsPerMs)), null !== dm && null !== xm ? (0, DU.y)(mm.items, mm.length, Ua(dm, Um), xm, Um, mm.cellsPerMs) : null !== dm ? mm.items.push(Ua(dm, Um)) : mm.items.length > Am && this.release((0, DU.F)(mm.items, mm.length, Um, mm.cellsPerMs, Am))
      }
      clearIsland(mm) {
        for (const [Hm, Um] of this.lines)
          if (Um.island === mm) {
            for (const mm of Um.items) this.release(mm);
            this.lines.delete(Hm)
          }
      }
      release(mm) {
        null !== mm.kind && (mm.kind.release(mm.slot), mm.kind = null, mm.slot = -1, mm.hidden = !0, mm.drawn = NaN)
      }
    }
    var Fa = Um(43162),
      ha = Um(66254);

    function ba(mm) {
      let {
        depth: Hm,
        store: Um,
        t: xm
      } = mm;
      const Am = function(mm) {
        const [Hm, Um] = (0, dm.useState)(mm.lastPlayerY());
        return (0, oL.e)(vx, Um), (0, dm.useEffect)((() => {
          Um(mm.lastPlayerY())
        }), [mm]), Hm
      }(Um);
      if (null === Am) return null;
      const [Dm, Bm] = Hm, Pm = Am > Dm ? Dm : null !== Bm && Am < Bm ? Bm : null, Lm = {
        y: PA(Am),
        target: null === Pm ? "" : PA(Pm)
      };
      return (0, hA.jsx)("span", {
        className: bx()("Baf2QuestDepth", {
          Reached: null === Pm
        }),
        children: xm(`${TL}${null===Pm?"questDepthReached":"questDepth"}`, Lm)
      })
    }

    function aa(mm) {
      let {
        also: Hm,
        view: Um,
        t: dm
      } = mm;
      return (0, hA.jsxs)("li", {
        className: "Baf2QuestStep Baf2QuestAlso",
        children: [(0, hA.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "+"
        }), (0, hA.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, hA.jsx)("strong", {
            children: dm(`${TL}questAlsoDownHere`)
          }), (0, hA.jsx)("span", {
            className: "Baf2QuestChips",
            children: Hm.map((mm => {
              let [Hm, xm, Am, Dm] = mm;
              return (0, hA.jsxs)("span", {
                className: "Baf2QuestChip",
                "aria-label": dm(`${TL}questAlsoItem`, {
                  item: SL(dm, Um.itemNames[Hm], Hm),
                  have: String(xm),
                  need: String(Am)
                }),
                children: [(0, hA.jsx)(yL, {
                  item: Hm
                }), (0, hA.jsx)("span", {
                  className: "Baf2QuestChipCount",
                  children: `${xm}/${Am}`
                }), null !== Dm && (0, hA.jsx)("span", {
                  className: "Baf2QuestChipDepth",
                  children: dm(`${TL}questAlsoDepth`, {
                    y: PA(Dm)
                  })
                })]
              }, Hm)
            }))
          })]
        })]
      })
    }

    function ka(mm) {
      const Hm = mm.firstElementChild,
        Um = Hm ? Hm.scrollHeight - Hm.clientHeight : 0;
      return mm.getBoundingClientRect().height + Math.max(0, Um)
    }

    function Ra(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (Hm.every((Hm => Hm.bottom <= mm))) return mm;
      let dm = 0;
      for (const {
          bottom: xm
        }
        of Hm) {
        if (xm > mm + Um || xm <= dm) continue;
        Hm.some((mm => mm.top < xm - .5 && mm.bottom > xm + .5)) || (dm = xm)
      }
      return dm > 0 ? dm : mm
    }

    function la(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mm;
      const Um = mm.getBoundingClientRect().top,
        dm = [],
        xm = document.createTreeWalker(Hm, NodeFilter.SHOW_TEXT),
        Am = document.createRange(),
        Dm = mm => {
          mm.height > 0 && dm.push({
            top: mm.top - Um,
            bottom: mm.bottom - Um
          })
        };
      for (let Lm = xm.nextNode(); Lm; Lm = xm.nextNode()) {
        var Bm, Pm;
        if (null !== (Bm = Lm.textContent) && void 0 !== Bm && Bm.trim() && (null === (Pm = Lm.parentElement) || void 0 === Pm || !Pm.closest(".Baf2QuestStepMark"))) {
          Am.selectNodeContents(Lm);
          for (const mm of Am.getClientRects()) Dm(mm)
        }
      }
      for (const Lm of Hm.querySelectorAll(".Baf2QuestChip, .Baf2QuestStepBar, .Baf2QuestToggle")) Dm(Lm.getBoundingClientRect());
      return dm
    }
    var Ia = Um(7033),
      Na = Um(7540);

    function sa(mm) {
      let {
        expanded: Hm,
        inventoryOpen: Um,
        children: xm
      } = mm;
      const Am = (0, dm.useRef)(null);
      return (0, dm.useEffect)((() => {
        const mm = Am.current,
          dm = null === mm || void 0 === mm ? void 0 : mm.closest(".RightElements"),
          xm = null === mm || void 0 === mm ? void 0 : mm.firstElementChild;
        if (!mm || !dm || !xm) return;
        const Dm = ".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner, .HudInfo.TopRight",
          Bm = `${Dm}, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory`;
        return (0, ha.c)(Bm, [dm, xm], (() => {
          const Am = [...document.querySelectorAll(Dm)];
          if (0 === Am.length && !(0, Na.g)()) return;
          const Bm = dm.getBoundingClientRect(),
            Pm = 0 === Am.length ? Bm.top : Math.max(...Am.map((mm => mm.getBoundingClientRect().bottom))),
            Lm = Um ? document.querySelector(".InventoryWrapper .Inventory") : null;
          if (Lm) {
            const Hm = parseFloat(getComputedStyle(xm).marginLeft) + parseFloat(getComputedStyle(xm).marginRight),
              Um = Bm.right - Lm.getBoundingClientRect().right - 8 - Hm;
            mm.style.setProperty("--baf2-quest-room", `${Um}px`), mm.classList.toggle("NoRoom", Um < 150)
          } else mm.style.removeProperty("--baf2-quest-room"), mm.classList.remove("NoRoom");
          const Fm = Pm - Bm.top + 8,
            hm = function(mm, Hm, Um) {
              const dm = Hm.getBoundingClientRect(),
                xm = mm.getBoundingClientRect(),
                Am = (0, Ia.p)(xm.left, xm.right, dm.top + Um);
              if (null !== Am && Am < dm.bottom) return Am - dm.top;
              return dm.height - (parseFloat(getComputedStyle(Hm).paddingBottom) || 0)
            }(mm, dm, Fm) - 8,
            bm = window.innerHeight / 2 - Bm.top;
          mm.classList.remove("Tight");
          const am = ka(xm),
            {
              top: km,
              maxHeight: Rm
            } = function(mm, Hm, Um, dm, xm) {
              const Am = Math.min(Um, Math.max(0, Hm - mm)),
                Dm = xm ? mm : Math.max(mm, Math.min(dm - Am / 2, Hm - Am));
              return {
                top: Dm,
                maxHeight: Math.max(0, Hm - Dm)
              }
            }(Fm, hm, am, bm, (0, FA.d)());
          let lm = Rm;
          if (!Hm && am > Rm) {
            lm = am <= Rm + 8 ? am : Ra(Rm, la(xm), 8);
            const Hm = xm.querySelector(".Baf2QuestTrackerBody:not(.Baf2QuestSideCard) .Baf2QuestStep.Current");
            if (Hm && la(xm, Hm).some((mm => mm.bottom > lm))) {
              mm.classList.add("Tight");
              const Hm = ka(xm);
              lm = Hm <= Rm + 8 ? Hm : Ra(Rm, la(xm), 8)
            }
          }
          mm.style.top = `${km}px`, mm.style.maxHeight = `${lm}px`
        }))
      }), [Um, Hm]), (0, hA.jsx)("div", {
        ref: Am,
        className: bx()("Baf2QuestHud", {
          Expanded: Hm
        }),
        children: xm
      })
    }

    function pa(mm) {
      let {
        amount: Hm,
        t: Um
      } = mm;
      return (0, hA.jsxs)("li", {
        className: "Baf2QuestStep Done Folded",
        children: [(0, hA.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "\u2713"
        }), (0, hA.jsx)("span", {
          className: "Baf2QuestStepBody",
          children: Um(`${TL}questStepsDone`, {
            amount: String(Hm)
          })
        })]
      })
    }

    function Ma(mm) {
      let {
        pulse: Hm
      } = mm;
      return 0 === Hm ? null : (0, hA.jsx)("span", {
        className: "Baf2QuestTrackerPulse",
        "aria-hidden": "true"
      }, Hm)
    }

    function Ka(mm) {
      var Hm;
      let {
        store: Um
      } = mm;
      const xm = (0, oL.h)(cx, Um.get()),
        [Am, Dm] = (0, dm.useState)(!1),
        {
          t: Bm
        } = (0, lx.I)(),
        Pm = (0, FA.g)(),
        Lm = (0, Lx.n)(),
        Fm = "inventory" === (0, Fx.D)(Lm),
        hm = Lm.length > 0 && !Fm;
      if (! function(mm) {
          return null !== mm.name || null !== mm.side
        }(xm) || hm || "off" === xm.tutorial) return null;
      const bm = nx(xm.rows),
        am = bm.filter((mm => mm.done)).length,
        km = function(mm, Hm) {
          const Um = Jx(mm);
          let dm = 0;
          return mm.filter(((mm, xm) => !!mm.justFinished || !(mm.done || xm < Um || dm > Hm) && (dm++, !0)))
        }(xm.rows, Pm ? 0 : 2),
        Rm = Pm ? km : function(mm, Hm) {
          const Um = Hm.filter((mm => !mm.justFinished));
          if (Um.length < 2) return [...Hm];
          const dm = mm.indexOf(Um[0]),
            xm = mm.indexOf(Um[Um.length - 1]),
            Am = new Set(nx(mm));
          return mm.filter(((mm, Um) => Hm.includes(mm) || mm.done && Am.has(mm) && Um > dm && Um < xm))
        }(xm.rows, km),
        lm = Am ? xm.rows : Rm,
        Im = Am || Pm ? [] : function(mm, Hm) {
          const Um = new Array(Hm.length + 1).fill(0),
            dm = new Set(nx(mm));
          let xm = 0;
          for (const Am of mm) xm < Hm.length && Am === Hm[xm] ? xm++ : Am.done && dm.has(Am) && Um[xm]++;
          return Um
        }(xm.rows, Rm),
        Nm = Am || Rm.length < xm.rows.length || null !== xm.reward,
        sm = Cx(xm),
        pm = sm ? Bm(`${TL}questLineComplete`) : xm.tier ? WL(Bm, xm.tier) : Bm(`${TL}currentQuest`),
        Mm = function(mm) {
          var Hm, Um;
          if (Cx(mm)) return null;
          const dm = null === (Hm = mm.chapters) || void 0 === Hm ? void 0 : Hm.find((Hm => {
            let [Um] = Hm;
            return Um === mm.tier
          }));
          if (!dm) return null;
          const xm = dm[1].filter((mm => !mm[4]));
          if (0 === xm.length) return null;
          const Am = null === (Um = mm.name) || void 0 === Um ? void 0 : Um[0],
            Dm = mm => xm.findIndex((Hm => Hm[0] === Am && (!mm || !Hm[3]))),
            Bm = Dm(!0),
            Pm = Bm >= 0 ? Bm : Dm(!1);
          if (Pm >= 0) return [Pm + 1, xm.length];
          const Lm = xm.filter((mm => mm[3])).length;
          return [Math.min(Lm + 1, xm.length), xm.length]
        }(xm);
      return (0, hA.jsx)(Fa.c, {
        placement: "topRight",
        children: (0, hA.jsx)(sa, {
          expanded: Am,
          inventoryOpen: Fm,
          children: (0, hA.jsxs)("div", {
            className: "Baf2QuestTracker",
            style: eL,
            children: [null !== xm.name && (0, hA.jsxs)("div", {
              className: "Baf2QuestTrackerBody",
              children: [(0, hA.jsx)(Ma, {
                pulse: xm.pulse
              }), (0, hA.jsx)("div", {
                className: "Baf2QuestTrackerHead",
                children: (0, hA.jsxs)("span", {
                  className: "Baf2QuestEyebrow",
                  children: [pm, Mm && (0, hA.jsx)("span", {
                    className: "Baf2QuestPlace",
                    role: "img",
                    "aria-label": Bm(`${TL}questPlaceLabel`, {
                      n: String(Mm[0]),
                      total: String(Mm[1])
                    }),
                    children: Bm(`${TL}questPlace`, {
                      n: String(Mm[0]),
                      total: String(Mm[1])
                    })
                  }), xm.tier && xm.core && !sm && (0, hA.jsx)(OL, {
                    core: xm.core,
                    t: Bm
                  })]
                })
              }), (0, hA.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: Bm(`${TL}${xm.name[0]}`, rL(xm.name[1]))
              }), (bm.length > 1 || Nm) && (0, hA.jsxs)("div", {
                className: "Baf2QuestStepsLine",
                children: [bm.length > 1 && (0, hA.jsx)(fL, {
                  rows: bm,
                  t: Bm
                }), Nm && (0, hA.jsxs)("button", {
                  type: "button",
                  className: "Baf2QuestToggle",
                  "aria-expanded": Am,
                  onClick: () => {
                    Dm(!Am)
                  },
                  children: [(0, hA.jsx)("span", {
                    className: "Baf2QuestToggleCount",
                    children: Bm(`${TL}questStepsToggle`, {
                      done: String(am),
                      total: String(bm.length)
                    })
                  }), (0, hA.jsx)("span", {
                    className: "Baf2QuestToggleChevron",
                    "aria-hidden": "true",
                    children: Am ? "\u25b4" : "\u25be"
                  })]
                })]
              }), (0, hA.jsxs)("ul", {
                className: "Baf2QuestChecklist",
                children: [lm.map(((mm, Hm) => {
                  var Am;
                  const Dm = mm.current && xm.depth;
                  return (0, hA.jsxs)(dm.Fragment, {
                    children: [(null !== (Am = Im[Hm]) && void 0 !== Am ? Am : 0) > 0 && (0, hA.jsx)(pa, {
                      amount: Im[Hm],
                      t: Bm
                    }), (0, hA.jsx)(GL, {
                      row: mm,
                      view: xm,
                      t: Bm,
                      extra: Dm && (0, hA.jsx)(ba, {
                        depth: Dm,
                        store: Um,
                        t: Bm
                      })
                    })]
                  }, mm.id)
                })), (null !== (Hm = Im[lm.length]) && void 0 !== Hm ? Hm : 0) > 0 && (0, hA.jsx)(pa, {
                  amount: Im[lm.length],
                  t: Bm
                }), xm.also.length > 0 && (0, hA.jsx)(aa, {
                  also: xm.also,
                  view: xm,
                  t: Bm
                })]
              }), Am && xm.reward && (0, hA.jsxs)("span", {
                className: "Baf2QuestReward",
                children: [Bm(`${TL}questReward`), (0, hA.jsx)(yL, {
                  item: xm.reward
                }), SL(Bm, xm.itemNames[xm.reward], xm.reward)]
              })]
            }), xm.side && (0, hA.jsxs)("div", {
              className: "Baf2QuestTrackerBody Baf2QuestSideCard",
              children: [jx(xm, Date.now()) && (0, hA.jsx)(Ma, {
                pulse: xm.sideCameUpAt
              }), (0, hA.jsx)("span", {
                className: "Baf2QuestEyebrow",
                children: Bm(`${TL}questSide`)
              }), (0, hA.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: Bm(`${TL}${xm.side.name[0]}`, rL(xm.side.name[1]))
              }), (0, hA.jsx)("ul", {
                className: "Baf2QuestChecklist",
                children: (0, hA.jsx)(GL, {
                  row: xm.side.row,
                  view: xm,
                  t: Bm
                })
              })]
            })]
          })
        })
      })
    }
    const Qa = "baf2ToastView";
    class qa {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
        this.covered = mm, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
      }
      get() {
        return this.view
      }
      show(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.covered()) return this.covering = {
          message: mm,
          holdMs: Hm
        }, void(this.coveredTimer ??= setInterval((() => {
          if (this.covered()) return;
          const mm = this.dropCovered();
          mm && this.show(mm.message, mm.holdMs)
        }), 250));
        const Um = this.dropCovered();
        null !== Um && (Um.holdMs > 0 || "baf2ToastCelebrate" === Um.message.baf2ToastStyle) && "baf2ToastCelebrate" !== mm.baf2ToastStyle && this.show(Um.message, Um.holdMs);
        const dm = this.holdUntil - Date.now();
        if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== mm.baf2ToastStyle && dm > 0) return this.pending = {
          message: mm,
          holdMs: Hm
        }, void(this.pendingTimer ??= setTimeout((() => {
          this.pendingTimer = null;
          const mm = this.pending;
          this.pending = null, mm && this.present(mm.message, mm.holdMs)
        }), dm));
        this.present(mm, Hm)
      }
      dispose() {
        this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
      }
      present(mm, Hm) {
        this.clearTimers(), this.pending = null;
        const Um = null !== this.view && !this.view.leaving;
        this.view = {
          id: this.nextId++,
          text: mm.baf2ToastText,
          style: mm.baf2ToastStyle,
          swapped: Um,
          leaving: !1
        }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === mm.baf2ToastStyle ? 1500 : Hm), this.Oh();
        const dm = Math.min(8e3, Math.max(1e3, mm.baf2ToastMs));
        this.timer = setTimeout((() => {
          this.leave()
        }), dm)
      }
      leave() {
        this.view && (this.view = {
          ...this.view,
          leaving: !0
        }, this.Oh(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.Oh()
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
      Oh() {
        Kx.l.Oh(Qa, this.view, !0)
      }
    }
    var ca = Um(65),
      va = Um(1943);
    const Xa = {
      baf2ToastInfo: "Info",
      baf2ToastWarn: "Warn",
      baf2ToastGold: "Gold",
      baf2ToastCelebrate: "Celebrate"
    };

    function ta(mm) {
      let {
        store: Hm
      } = mm;
      const Um = (0, oL.h)(Qa, Hm.get()),
        dm = null !== (0, Lx.q)(),
        xm = Um && (0, hA.jsxs)("div", {
          className: bx()("Baf2Toast", Xa[Um.style], {
            Swapped: Um.swapped,
            Leaving: Um.leaving
          }),
          role: "status",
          "data-passing-over-row": "",
          children: ["baf2ToastCelebrate" === Um.style && (0, hA.jsx)("span", {
            className: "Baf2ToastStar",
            "aria-hidden": "true",
            children: "\u2605"
          }), (0, hA.jsx)("span", {
            className: "Baf2ToastText SmallTextBold",
            children: (0, hA.jsx)(sx.d, {
              text: Um.text
            })
          })]
        }, Um.id);
      return dm ? (0, ca.createPortal)((0, hA.jsx)("div", {
        className: "Baf2ToastAboveMenu",
        children: xm
      }), (0, va.e)()) : (0, hA.jsx)(Fa.c, {
        children: xm
      })
    }
    const ja = "baf2AreaView";
    class Za {
      constructor() {
        this.view = null, this.nextId = 1, this.timer = null, this.held = null
      }
      get() {
        return this.view
      }
      dropHeld() {
        this.held = null
      }
      arrive(mm, Hm) {
        Hm && function(mm) {
          return "home" === mm.baf2AreaPlace && void 0 !== mm.baf2AreaNameText
        }(mm) ? this.held = mm : this.show(mm)
      }
      release() {
        const mm = this.held;
        null !== mm && this.show(mm)
      }
      show(mm) {
        this.clearTimer(), this.held = null;
        const Hm = void 0 === mm.baf2AreaResetMinutes ? 3800 : 5e3;
        this.view = {
          id: this.nextId++,
          area: mm,
          ms: Hm
        }, this.Oh(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.Oh()
        }), Hm)
      }
      dispose() {
        this.clearTimer(), this.held = null, this.view = null
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      Oh() {
        Kx.l.Oh(ja, this.view, !0)
      }
    }

    function Ca(mm) {
      var Hm;
      let {
        store: Um
      } = mm;
      const {
        t: dm
      } = (0, lx.I)(), xm = (0, oL.h)(ja, Um.get());
      if (!xm) return null;
      const {
        area: Am
      } = xm, Dm = Am.baf2AreaResetMinutes;
      return (0, hA.jsxs)("div", {
        className: "Baf2AreaBanner",
        "data-baf2-place": Am.baf2AreaPlace,
        style: {
          "--baf2-area-ms": `${xm.ms}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, hA.jsx)("div", {
          className: "Baf2AreaBannerBand",
          "aria-hidden": "true"
        }), Am.baf2AreaHeading && (0, hA.jsx)("span", {
          className: "Baf2AreaBannerHeading",
          children: dm(Am.baf2AreaHeading)
        }), (0, hA.jsx)("strong", {
          className: "Baf2AreaBannerName",
          children: null !== (Hm = Am.baf2AreaNameText) && void 0 !== Hm ? Hm : dm(Am.baf2AreaName)
        }), Am.baf2AreaNote && (0, hA.jsx)("span", {
          className: "Baf2AreaBannerNote",
          children: dm(Am.baf2AreaNote)
        }), void 0 !== Dm && (0, hA.jsx)("span", {
          className: "Baf2AreaBannerReset",
          children: dm("buildAFactory2Game:areaWildsReset", {
            time: LA(dm, 60 * Dm)
          })
        })]
      }, xm.id)
    }
    const na = "baf2GearGauge";
    class oa {
      constructor() {
        this.view = null, this.lingerTimer = null
      }
      get() {
        return this.view
      }
      Jb(mm) {
        var Hm;
        if (this.clearLinger(), null === mm.gearPowerKind) return void this.set(null);
        const Um = "jetpack" === mm.gearPowerKind && (dm = mm.gearChargeState, xm = mm.gearCharge, "flying" === dm || "charging" === dm || "outOfCharge" === dm || "ceiling" === dm || "offPlot" === dm || "noPower" === dm && xm <= 0);
        var dm, xm;
        const Am = !0 === (null === (Hm = this.view) || void 0 === Hm ? void 0 : Hm.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
          Dm = Um || "jetpack" === mm.gearPowerKind && Am;
        this.set({
          gauge: mm,
          jetShown: Dm
        }), Dm && !Um && (this.lingerTimer = setTimeout((() => {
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
        this.view = mm, Kx.l.Oh(na, mm, !0)
      }
      clearLinger() {
        null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
      }
    }
    const za = {
      charging: "buildAFactory2Game:gearJetCharging",
      noPower: "buildAFactory2Game:gearJetNoPower",
      offPlot: "buildAFactory2Game:gearJetOffPlotLine",
      ceiling: "buildAFactory2Game:gearJetCeilingLine"
    };

    function Ja(mm) {
      let {
        store: Hm
      } = mm;
      const Um = (0, oL.h)(na, Hm.get());
      return Um ? "jetpack" === Um.gauge.gearPowerKind ? (0, hA.jsx)(ua, {
        view: Um
      }) : (0, hA.jsx)(Ta, {
        gauge: Um.gauge
      }) : null
    }

    function ua(mm) {
      let {
        view: Hm
      } = mm;
      const {
        t: Um
      } = (0, lx.I)(), {
        gauge: dm
      } = Hm, xm = dm.gearChargeMax > 0 ? Math.max(0, Math.min(1, dm.gearCharge / dm.gearChargeMax)) : 0, Am = za[dm.gearChargeState], Dm = Am ? Um(Am) : null;
      return (0, hA.jsxs)("div", {
        className: bx()("Baf2JetArc", {
          Shown: Hm.jetShown,
          Low: xm < .2,
          Warm: xm >= .2 && xm < .5
        }),
        style: {
          "--baf2-jet-fill": "" + 100 * (1 - xm)
        },
        "aria-hidden": !Hm.jetShown,
        children: [(0, hA.jsxs)("svg", {
          viewBox: "-50 -50 100 100",
          children: [(0, hA.jsx)("path", {
            className: "Baf2JetArcTrack",
            d: ea,
            pathLength: 100
          }), (0, hA.jsx)("path", {
            className: "Baf2JetArcFill",
            d: ea,
            pathLength: 100
          })]
        }), (0, hA.jsxs)("span", {
          className: "Baf2JetArcPct",
          children: [Math.round(100 * xm), "%"]
        }), Dm && (0, hA.jsx)("span", {
          className: "Baf2JetArcLine SmallTextBold",
          children: Dm
        })]
      })
    }

    function Ta(mm) {
      let {
        gauge: Hm
      } = mm;
      const {
        t: Um
      } = (0, lx.I)(), dm = function(mm, Hm) {
        switch (Hm.gearPowerKind) {
          case "skyPack":
            return mm("buildAFactory2Game:gearSkyPack", {
              charge: Hm.gearCharge,
              max: Hm.gearChargeMax
            });
          case "arcCaster":
          case "novaBlade":
            return mm("buildAFactory2Game:gearIslandDraw", {
              power: AH(Hm.gearIslandPower),
              cost: AH(Hm.gearCostPerUse)
            });
          case "barrier":
            return mm("buildAFactory2Game:gearBarrier", {
              shield: Math.round(Hm.gearCharge),
              max: Hm.gearChargeMax,
              power: AH(Hm.gearIslandPower)
            });
          default:
            return null
        }
      }(Um, Hm);
      return null === dm ? null : (0, hA.jsx)(Fa.c, {
        children: (0, hA.jsx)("div", {
          className: bx()("Baf2GearPill SmallTextBold", {
            NoPower: "noPower" === Hm.gearChargeState || "outOfCharge" === Hm.gearChargeState
          }),
          role: "status",
          children: dm
        })
      })
    }
    const ea = (() => {
      const mm = mm => {
        const Hm = mm * Math.PI / 180;
        return `${(40*Math.cos(Hm)).toFixed(2)} ${(40*Math.sin(Hm)).toFixed(2)}`
      };
      return `M ${mm(160)} A 40 40 0 1 1 ${mm(380)}`
    })();
    class Sa {
      constructor(mm) {
        this.onElement = mm, this.island = null, this.labels = new Map, this.snapshot = [], this.changes = 0, this.elements = new Map, this.refs = new Map, this.countElements = new Map, this.countRefs = new Map, this.countWords = String, this.listeners = new Set
      }
      Jb(mm) {
        let Hm = mm.baf2LabelsReset || mm.baf2LabelsIsland !== this.island;
        Hm && (this.labels.clear(), this.island = mm.baf2LabelsIsland);
        for (const [Um, dm, xm, Am, Dm] of mm.baf2LabelsList) {
          const mm = `${Um},${dm},${xm}`,
            Bm = this.labels.get(mm);
          null === Am ? Hm = this.labels.delete(mm) || Hm : Bm && Bm.item === Am && (Bm.count === Dm || Bm.count >= 0 && Dm >= 0) ? Bm.count !== Dm && (Bm.count = Dm, this.writeCount(mm, Dm)) : (this.labels.set(mm, {
            key: mm,
            pos: [Um, dm, xm],
            item: Am,
            count: Dm
          }), this.writeCount(mm, Dm), Hm = !0)
        }
        if (this.changes++, Hm) {
          this.snapshot = [...this.labels.values()];
          for (const mm of this.listeners) mm()
        }
      }
      bindCount(mm) {
        const Hm = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${mm}`;
        let Um = this.countRefs.get(Hm);
        return Um || (Um = Um => {
          var dm, xm;
          Um ? (this.countElements.set(Hm, Um), this.writeCount(mm, null !== (dm = null === (xm = this.labels.get(mm)) || void 0 === xm ? void 0 : xm.count) && void 0 !== dm ? dm : -1)) : (this.countElements.delete(Hm), this.countRefs.delete(Hm))
        }, this.countRefs.set(Hm, Um)), Um
      }
      setCountWords(mm) {
        this.countWords = mm;
        for (const [Hm, Um] of this.labels) this.writePart(`words|${Hm}`, mm(Um.count), Um.count)
      }
      writeCount(mm, Hm) {
        this.writePart(`bare|${mm}`, BA(Hm), Hm), this.countElements.has(`words|${mm}`) && this.writePart(`words|${mm}`, this.countWords(Hm), Hm)
      }
      writePart(mm, Hm, Um) {
        const dm = this.countElements.get(mm);
        if (!dm || Um < 0) return;
        const xm = dm.firstChild;
        xm && 3 === xm.nodeType && !xm.nextSibling ? xm.nodeValue !== Hm && (xm.nodeValue = Hm) : dm.textContent !== Hm && (dm.textContent = Hm)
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
        let Hm = this.refs.get(mm);
        return Hm || (Hm = Hm => {
          const Um = this.elements.get(mm);
          var dm, xm;
          Um && (null === (dm = this.onElement) || void 0 === dm || dm.call(this, Um, !1));
          Hm ? (this.elements.set(mm, Hm), null === (xm = this.onElement) || void 0 === xm || xm.call(this, Hm, !0)) : (this.elements.delete(mm), this.refs.delete(mm))
        }, this.refs.set(mm, Hm)), Hm
      }
      onAfterRender(mm, Hm, Um, dm) {
        for (const xm of this.snapshot) {
          const Am = this.elements.get(xm.key);
          if (!Am) continue;
          if (dm(xm.key)) {
            (0, Jb.d)(Am, !0);
            continue
          }
          const Dm = (0, gb.b)(Am, mm, Hm, xm.pos, 1.1, 24);
          Dm && Um.add(Dm, Am, 0, !1)
        }
      }
    }
    const ra = (0, dm.memo)((function(mm) {
        let {
          item: Hm
        } = mm;
        return (0, hA.jsx)("div", {
          className: "Baf2IslandLabelIcon",
          children: (0, hA.jsx)(Nx.c, {
            itemName: Hm,
            amount: 0
          })
        })
      })),
      ga = (0, dm.memo)((function(mm) {
        let {
          label: Hm,
          bindRef: Um,
          countRef: dm,
          wordsRef: xm
        } = mm;
        return (0, hA.jsxs)("div", {
          className: "Baf2IslandLabel",
          ref: Um,
          hidden: !0,
          children: [(0, hA.jsx)(ra, {
            item: Hm.item
          }), Hm.count >= 0 && (0, hA.jsxs)("span", {
            className: "Baf2IslandLabelCount SmallTextBold",
            children: [(0, hA.jsx)("span", {
              className: "Baf2IslandLabelWords",
              ref: xm
            }), (0, hA.jsx)("span", {
              className: "Baf2IslandLabelBare",
              ref: dm
            })]
          })]
        })
      })),
      ya = (0, dm.memo)((function(mm) {
        let {
          store: Hm
        } = mm;
        const {
          t: Um
        } = (0, lx.I)(), [xm, Am] = (0, dm.useState)((() => Hm.list()));
        return (0, dm.useEffect)((() => (Am(Hm.list()), Hm.subscribe((() => {
          Am(Hm.list())
        })))), [Hm]), (0, dm.useEffect)((() => {
          Hm.setCountWords((mm => Um("buildAFactory2Game:labelSiloCount", {
            count: BA(mm)
          })))
        }), [Hm, Um]), (0, hA.jsx)("div", {
          className: "Baf2IslandLabels",
          children: xm.map((mm => -2 === mm.count ? null : (0, hA.jsx)(ga, {
            label: mm,
            bindRef: Hm.bind(mm.key),
            countRef: Hm.bindCount(mm.key),
            wordsRef: Hm.bindCount(mm.key, "words")
          }, mm.key)))
        })
      })),
      Ea = {
        read: () => !0,
        write: () => {}
      };

    function Va(mm) {
      return `${mm[0]},${mm[1]},${mm[2]}`
    }

    function Wa(mm) {
      let [Hm, Um, dm, xm, Am, Dm, Bm, Pm, Lm, Fm, hm, bm] = mm;
      const am = void 0 === hm || void 0 === bm ? function(mm) {
        return [Math.floor((mm - 1) / 2), 0]
      }(Am) : [hm, bm];
      return {
        kind: 0 === Pm ? "reactor" : "battery",
        box: nU([Hm, Um, dm], xm, Am, Dm, Bm, am),
        formed: 1 === Lm,
        level: Fm
      }
    }
    class Oa {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ea;
        this.guideSetting = mm, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = mm.read()
      }
      Jb(mm) {
        var Hm;
        const Um = new Map;
        for (const dm of mm.baf2RxPlanList) {
          const mm = Wa(dm);
          Um.set(Va(mm.box.ctrl), mm)
        }
        this.plans = Um, this.layouts = new Map((null !== (Hm = mm.baf2RxLayouts) && void 0 !== Hm ? Hm : []).map((mm => {
          let [Hm, Um, dm, xm] = mm;
          return [Va([Hm, Um, dm]), xm]
        }))), this.predicted.clear(), mm.baf2RxFormedAt && (this.formed = {
          ctrl: mm.baf2RxFormedAt,
          receivedAt: performance.now()
        });
        for (const dm of [...this.startersOff]) {
          const mm = Um.get(dm);
          mm && !mm.formed || this.startersOff.delete(dm)
        }
        this.changed()
      }
      all() {
        return [...this.plans.keys()].map((mm => this.planByKey(mm)))
      }
      planAt(mm) {
        return this.planByKey(Va(mm))
      }
      predictSize(mm, Hm) {
        this.predicted.set(Va(mm), Hm), this.changed()
      }
      unpredict(mm) {
        this.predicted.delete(Va(mm)) && this.changed()
      }
      lastFormed() {
        return this.formed
      }
      layoutOf(mm) {
        var Hm;
        const Um = Va(mm);
        return this.predicted.has(Um) ? null : null !== (Hm = this.layouts.get(Um)) && void 0 !== Hm ? Hm : null
      }
      showsStarter(mm) {
        return !this.startersOff.has(Va(mm))
      }
      setStarter(mm, Hm) {
        const Um = Va(mm);
        Hm ? this.startersOff.delete(Um) : this.startersOff.add(Um), this.changed()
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
        const Hm = this.plans.get(mm);
        if (!Hm) return null;
        const Um = this.predicted.get(mm);
        return Um ? {
          ...Hm,
          box: zU(Hm.box, Hm.kind, Um[0], Um[1], Um[2])
        } : Hm
      }
      changed() {
        this.version++;
        for (const mm of this.listeners) mm()
      }
    }
    var fa = Um(911),
      Ga = Um(66069);

    function wa(mm, Hm) {
      const Um = mm.w - 2,
        dm = mm.d - 2;
      return 1 === function(mm, Hm, Um, dm) {
        const [xm, Am, Dm] = mm;
        if (Number(xm <= 2) + Number(Am <= 2) + Number(Dm <= 2) >= 2) return function(mm, Hm, Um) {
          return (mm + Hm + Um) % 2 === 0 ? 1 : 3
        }(Hm, Um, dm);
        const [Bm, Pm] = xm >= Am && xm >= Dm ? [Um, dm] : Am >= Dm ? [Hm, dm] : [Hm, Um];
        return Bm % 2 === 0 && Pm % 2 === 0 ? 1 : 3
      }([Um, mm.h - 2, dm], Hm % Um, Math.floor(Hm / (Um * dm)), Math.floor(Hm / Um) % dm) ? "rod" : "channel"
    }

    function Ya(mm, Hm, Um) {
      if ("reactor" !== mm.kind || mm.formed || !Hm) return !1;
      const dm = TU(mm.box);
      for (let xm = 0; xm < dm; xm++) {
        const mm = Um(xm);
        if (null !== mm && pU(mm)) return !1
      }
      return !0
    }

    function ia(mm, Hm, Um, dm, xm) {
      var Am;
      let Dm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const Bm = EU(mm.box, Hm),
        Pm = fU(mm.kind, Bm, Um);
      if ("wrong" === Pm || "blocked" === Pm) return "wrong";
      if (!xm) return null;
      if ("inside" === Bm && "reactor" === mm.kind && "Air" === MU(Um)) {
        if (null !== Dm) {
          var Lm;
          const Um = Ch[nh(Dm, VU(mm.box, Hm))];
          return Um && null !== (Lm = DP(Um)) && void 0 !== Lm ? Lm : null
        }
        if (dm) return wa(mm.box, VU(mm.box, Hm))
      }
      if ("missing" !== Pm) return null;
      const Fm = GU(mm.kind, Bm);
      return null === Fm ? null : null !== (Am = DP(Fm)) && void 0 !== Am ? Am : null
    }
    const mk = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Hk(mm, Hm, Um) {
      const dm = Um => {
        const dm = Hm(gU(mm.box, Um));
        return null !== dm && function(mm, Hm) {
          return "reactor" !== mm.kind || Hm !== SU(mm.box) && "inside" !== EU(mm.box, Hm)
        }(mm, Um) && "ok" !== fU(mm.kind, EU(mm.box, Um), dm)
      };
      if (Um) {
        const Am = yU(mm.box, [Math.floor(Um[0]), Math.floor(Um[1]), Math.floor(Um[2])]);
        if (Am >= 0 && (dm(Am) || (xm = Am, "reactor" === mm.kind && "inside" === EU(mm.box, xm) && "Air" === Hm(gU(mm.box, xm))))) return Am
      }
      var xm;
      const Am = TU(mm.box);
      for (let Dm = 0; Dm < Am; Dm++)
        if (dm(Dm)) return Dm;
      return -1
    }

    function Uk(mm, Hm) {
      return Math.floor(Hm / (mm.w * mm.d))
    }

    function dk(mm, Hm, Um) {
      return Um >= 0 && Uk(mm, Hm) > Uk(mm, Um)
    }

    function xk(mm, Hm) {
      return Hm >= 0 && mm.h >= 3 && Uk(mm, Hm) === mm.h - 1
    }

    function Ak(mm) {
      const Hm = MU(mm);
      return Hm === LU || "Collider" === Hm || "Laser" === Hm || Hm.startsWith("_Collider ")
    }

    function Dk(mm, Hm, Um, dm) {
      if (dm(mm)) return null;
      if (!mk.every((Hm => {
          let [dm, xm, Am] = Hm;
          const Dm = Um([mm[0] + dm, mm[1] + xm, mm[2] + Am]);
          return null !== Dm && !tU("reactor", Dm) && "reactor" !== KU(Dm)
        }))) return null;
      const xm = jU("reactor").min,
        Am = nU([mm[0], mm[1], mm[2]], function(mm, Hm) {
          const Um = Hm[0] - (mm[0] + .5),
            dm = Hm[2] - (mm[2] + .5);
          return Math.abs(Um) >= Math.abs(dm) ? Um >= 0 ? 2 : 4 : dm >= 0 ? 1 : 3
        }(mm, Hm), xm, xm, xm, oU("reactor", xm)),
        Dm = SU(Am);
      let Bm = !0;
      for (let Pm = 0; Pm < TU(Am) && Bm; Pm++) {
        if (Pm === Dm) continue;
        const mm = gU(Am, Pm),
          Hm = Um(mm);
        Bm = !dm(mm) && (null === Hm || !Ak(Hm))
      }
      return {
        box: Am,
        fits: Bm
      }
    }
    const Bk = AP,
      Pk = "baf2Goal",
      Lk = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 0],
        [1, 1, 0],
        [0, 1, 1],
        [1, 1, 1]
      ],
      Fk = {
        rgb: [1, .93, .45],
        alpha: 1
      },
      hk = .4;

    function bk(mm, Hm) {
      let [Um, dm, xm] = mm;
      const Am = (0, Ga.m)([Um - .02, dm - .02, xm - .02], [Um + 1.02, dm + 1.02, xm + 1.02], .07);
      return Hm && (Am.push([
        [Um + .5, dm + 1 + .7, xm + .5],
        [.08, 1.4, .08]
      ]), Am.push([
        [Um + .5, dm + 1 + 1.4 + .2, xm + .5],
        [hk, hk, hk]
      ])), Am
    }

    function ak(mm, Hm) {
      let [Um, dm, xm] = Hm;
      return mm.isBlockInLoadedChunk(Um, dm, xm) ? mm.blockIdToBlockName(mm.getBlockId(Um, dm, xm)) : null
    }
    let kk = null;
    const Rk = new Set;
    let lk = null;

    function Ik(mm) {
      kk = mm;
      for (const Hm of Rk) Hm(mm)
    }
    class Nk {
      constructor(mm) {
        var Hm;
        this.plans = mm, this.lastCheckMs = -1 / 0, this.lastRescanMs = -1 / 0, this.storeVersion = -1, this.chunkVersions = new Map, this.shownKey = "", this.meshes = [], this.cues = [], this.goal = null, this.startsBattery = !1, this.unwatch = void 0, this.unwatch = (Hm = mm => {
          var Hm, Um;
          this.setGoal(null !== (Hm = null === mm || void 0 === mm ? void 0 : mm.goal) && void 0 !== Hm ? Hm : null, null !== (Um = null === mm || void 0 === mm ? void 0 : mm.startsBattery) && void 0 !== Um && Um)
        }, lk ??= [Kx.l.subscribe("setDirectionArrow", (mm => {
          let {
            id: Hm,
            position: Um,
            text: dm
          } = mm;
          Hm === Pk && Ik({
            goal: [Math.floor(Um[0]), Math.floor(Um[1]), Math.floor(Um[2])],
            startsBattery: JSON.stringify(null !== dm && void 0 !== dm ? dm : null).includes("arrowStartBattery")
          })
        })), Kx.l.subscribe("clearDirectionArrow", (mm => {
          let {
            id: Hm
          } = mm;
          null !== Hm && Hm !== Pk || Ik(null)
        }))], Rk.add(Hm), Hm(kk), () => {
          Rk.delete(Hm)
        })
      }
      onAfterRender(mm, Hm) {
        const Um = performance.now();
        if (this.cues.length > 0) {
          const Hm = .55 + .45 * Math.sin(Um / 1100 * Math.PI * 2);
          for (const Um of this.cues) mm.setGameMesh(Um, {
            visibility: Hm
          })
        }
        if (Um - this.lastCheckMs < 150) return;
        this.lastCheckMs = Um;
        const dm = this.plans.all().filter((mm => {
            const [Um, dm, xm] = mm.box.ctrl;
            return (!mm.formed || null !== this.plans.layoutOf(mm.box.ctrl)) && (Um - Hm[0]) ** 2 + (dm - Hm[1]) ** 2 + (xm - Hm[2]) ** 2 <= 2304
          })),
          xm = function(mm, Hm) {
            const Um = fa.h.Bb,
              dm = new Map;
            for (const Am of Hm) {
              const Hm = gU(Am.box, 0),
                Dm = gU(Am.box, TU(Am.box) - 1),
                Bm = [Math.min(Hm[0], Dm[0]), Math.min(Hm[1], Dm[1]), Math.min(Hm[2], Dm[2])].map((mm => Math.floor(mm / Um))),
                Pm = [Math.max(Hm[0], Dm[0]), Math.max(Hm[1], Dm[1]), Math.max(Hm[2], Dm[2])].map((mm => Math.floor(mm / Um)));
              for (let Um = Bm[0]; Um <= Pm[0]; Um++)
                for (let Hm = Bm[1]; Hm <= Pm[1]; Hm++)
                  for (let Am = Bm[2]; Am <= Pm[2]; Am++) {
                    var xm;
                    dm.set(`${Um},${Hm},${Am}`, null !== (xm = mm.getChunkVersion(Um, Hm, Am)) && void 0 !== xm ? xm : -1)
                  }
            }
            return dm
          }(mm, dm);
        this.plans.getVersion() === this.storeVersion && (function(mm, Hm) {
          if (mm.size !== Hm.size) return !1;
          for (const [Um, dm] of mm)
            if (Hm.get(Um) !== dm) return !1;
          return !0
        }(xm, this.chunkVersions) || Um - this.lastRescanMs < 600) || (this.lastRescanMs = Um, this.storeVersion = this.plans.getVersion(), this.chunkVersions = xm, this.redraw(mm, dm))
      }
      dispose(mm) {
        this.unwatch(), kk = null, this.clearMeshes(mm), this.chunkVersions.clear(), this.shownKey = ""
      }
      setGoal(mm, Hm) {
        var Um;
        (null === mm || void 0 === mm ? void 0 : mm.join()) === (null === (Um = this.goal) || void 0 === Um ? void 0 : Um.join()) && Hm === this.startsBattery || (this.goal = mm, this.startsBattery = Hm, this.storeVersion = -1)
      }
      redraw(mm, Hm) {
        const Um = Hm => ak(mm, Hm),
          dm = new Map,
          xm = [],
          Am = this.plans.guideOn();
        for (const Lm of Hm) {
          const mm = Am && Ya(Lm, this.plans.showsStarter(Lm.box.ctrl), (mm => Um(gU(Lm.box, mm)))),
            Hm = "reactor" === Lm.kind ? this.plans.layoutOf(Lm.box.ctrl) : null,
            Dm = Am && !Lm.formed ? Hk(Lm, Um, this.goal) : -1;
          Dm >= 0 && xm.push([gU(Lm.box, Dm), xk(Lm.box, Dm)]);
          const Bm = TU(Lm.box);
          for (let xm = 0; xm < Bm; xm++) {
            const Bm = gU(Lm.box, xm),
              Pm = Um(Bm),
              Fm = null === Pm ? null : ia(Lm, xm, Pm, mm, Am, Hm);
            if (null !== Fm) {
              const mm = "wrong" !== Fm && dk(Lm.box, xm, Dm),
                Hm = mm ? `${Fm}Dim` : Fm;
              let Um = dm.get(Hm);
              Um || (Um = {
                draw: {
                  ghost: Fm,
                  dim: mm
                },
                list: []
              }, dm.set(Hm, Um)), Um.list.push(Bm)
            }
          }
        }
        if (Am && this.startsBattery && this.goal) {
          const [mm, Hm, xm] = this.goal, Am = [];
          for (const [dm, Dm, Bm] of Lk) {
            const Pm = [mm + dm, Hm + Dm, xm + Bm];
            "Air" === Um(Pm) && Am.push(Pm)
          }
          if (Am.length > 0) {
            var Dm;
            const mm = null !== (Dm = dm.get("cell")) && void 0 !== Dm ? Dm : {
              draw: {
                ghost: "cell",
                dim: !1
              },
              list: []
            };
            mm.list.push(...Am), dm.set("cell", mm)
          }
        }
        const Bm = [...dm.keys()].sort(),
          Pm = [...Bm.map((mm => `${mm}:${dm.get(mm).list.join(";")}`)), `cue:${xm.join(";")}`].join("|");
        if (Pm !== this.shownKey) {
          this.shownKey = Pm, this.clearMeshes(mm);
          for (const Hm of Bm) {
            const {
              draw: Um,
              list: xm
            } = dm.get(Hm);
            this.meshes.push(this.build(mm, Um, xm))
          }
          for (const [Hm, Um] of xm) this.cues.push((0, Ga.k)(mm, bk(Hm, Um), Fk))
        }
      }
      build(mm, Hm, Um) {
        let {
          ghost: dm,
          dim: xm
        } = Hm;
        const {
          size: Am,
          colour: Dm,
          alpha: Bm
        } = Bk[dm], Pm = Um[0], Lm = [], Fm = [];
        for (const [hm, bm, am] of Um)(0, Ga.i)(Lm, Fm, [hm - Pm[0] + .5, bm - Pm[1] + .5, am - Pm[2] + .5], [Am, Am, Am]);
        return mm.createGameMesh({
          positions: Lm,
          indices: Fm
        }, {
          rgb: Dm,
          alpha: Bm * (xm ? .3 : 1)
        }, Pm)
      }
      clearMeshes(mm) {
        for (const Hm of [...this.meshes, ...this.cues]) mm.disposeGameMesh(Hm);
        this.meshes = [], this.cues = []
      }
    }
    const sk = [.56, .83, 1],
      pk = [1, .3, .25];
    class Mk {
      constructor(mm) {
        this.plans = mm, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(mm, Hm, Um) {
        var dm;
        const xm = performance.now();
        if (xm - this.lastCheckMs < 150) return;
        this.lastCheckMs = xm;
        const Am = Hm => ak(mm, Hm),
          Dm = null === (dm = mm.uE(Hm)) || void 0 === dm ? void 0 : dm.name,
          Bm = Dm && "Reactor Frame" === MU(Dm) ? mm.getTargetedBlock() : null,
          Pm = Bm ? [Bm.bC[0], Bm.bC[1], Bm.bC[2]] : null,
          Lm = null !== Pm && "Air" === Am(Pm) && Pm.every(((mm, Hm) => Math.abs(mm + .5 - Um[Hm]) <= 8)) ? Dk(Pm, Um, Am, (mm => this.inPlan(mm))) : null,
          Fm = Lm ? `${Lm.box.ctrl.join()}|${Lm.box.rot}|${Lm.fits}` : "";
        Fm !== this.shownKey && this.show(mm, Fm, Lm)
      }
      dispose(mm) {
        this.clear(mm), this.shownKey = ""
      }
      inPlan(mm) {
        return this.plans.all().some((Hm => yU(Hm.box, mm) >= 0))
      }
      show(mm, Hm, Um) {
        if (this.clear(mm), this.shownKey = Hm, !Um) return;
        const {
          box: dm,
          fits: xm
        } = Um, Am = xm ? sk : pk, {
          lo: Dm,
          hi: Bm
        } = bP(dm);
        this.meshes.push((0, Ga.k)(mm, (0, Ga.m)(Dm, Bm, .05), {
          rgb: Am,
          alpha: 1
        }));
        const Pm = [],
          Lm = gU(dm, 0)[1];
        for (let Fm = 0; Fm < dm.w * dm.d; Fm++) {
          const [mm, , Hm] = gU(dm, Fm);
          Pm.push([
            [mm + .5, Lm + .02 + .01, Hm + .5],
            [.94, .04, .94]
          ])
        }
        this.meshes.push((0, Ga.k)(mm, Pm, {
          rgb: Am,
          alpha: .25
        }))
      }
      clear(mm) {
        for (const Hm of this.meshes) mm.disposeGameMesh(Hm);
        this.meshes = []
      }
    }
    const Kk = "buildAFactory2Game:";

    function Qk(mm, Hm, Um) {
      const dm = mm => {
          const [Um, dm, xm] = mm.box.ctrl;
          return Um === Hm[0] && dm === Hm[1] && xm === Hm[2]
        },
        xm = mm.find((mm => dm(mm) || yU(mm.box, Hm) >= 0));
      if (!xm) return null;
      const Am = function(mm, Hm, Um) {
        const {
          w: dm,
          h: xm,
          d: Am
        } = mm.box, Dm = "reactor" === mm.kind ? `${Kk}rxTitle` : `${Kk}batTitle`;
        if (mm.formed) return {
          key: `${Kk}lookPlanFormed`,
          kindKey: Dm,
          w: dm,
          h: xm,
          d: Am,
          count: 0
        };
        let Bm = 0,
          Pm = 0;
        for (let Fm = 0; Fm < TU(mm.box); Fm++) {
          const Hm = Um(gU(mm.box, Fm)),
            dm = null === Hm ? "ok" : fU(mm.kind, EU(mm.box, Fm), Hm);
          Bm += "missing" === dm ? 1 : 0, Pm += "wrong" === dm || "blocked" === dm ? 1 : 0
        }
        const Lm = function(mm, Hm, Um) {
          if (Hm < 0 || null === Um) return;
          const dm = EU(mm.box, Hm),
            xm = fU(mm.kind, dm, Um);
          return "blocked" === xm ? `${Kk}lookWhy_blocked` : "wrong" === xm ? "ctrl" === dm ? `${Kk}lookWhy_ctrl` : `${Kk}lookWhy_reactor_${dm}` : void 0
        }(mm, yU(mm.box, Hm), Um([Hm[0], Hm[1], Hm[2]]));
        if (Bm > 0) return {
          key: `${Kk}lookPlanToBuild`,
          kindKey: Dm,
          w: dm,
          h: xm,
          d: Am,
          count: Bm,
          why: Lm
        };
        if (Pm > 0) return {
          key: `${Kk}lookPlanTakeOut`,
          kindKey: Dm,
          w: dm,
          h: xm,
          d: Am,
          count: Pm,
          why: Lm
        };
        return {
          key: "reactor" === mm.kind ? `${Kk}lookPlanNoRods` : `${Kk}lookPlanDone`,
          kindKey: Dm,
          w: dm,
          h: xm,
          d: Am,
          count: 0
        }
      }(xm, Hm, Um);
      return "reactor" === xm.kind && dm(xm) ? {
        ...Am,
        ctrl: !0
      } : Am
    }

    function qk(mm, Hm) {
      return mm === Hm || null !== mm && null !== Hm && mm.key === Hm.key && mm.kindKey === Hm.kindKey && mm.w === Hm.w && mm.h === Hm.h && mm.d === Hm.d && mm.count === Hm.count && mm.why === Hm.why && mm.ctrl === Hm.ctrl
    }

    function ck() {
      return performance.now()
    }
    class vk {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ck;
        this.now = mm, this.sentAt = void 0, this.sentAt = mm()
      }
      answered() {
        return this.age() > qx.e
      }
      age() {
        return this.now() - this.sentAt
      }
    }
    class Xk {
      constructor() {
        this.echoes = []
      }
      add(mm) {
        this.echoes = this.echoes.filter((mm => !mm.answered())), this.echoes.push(mm)
      }
      answered() {
        var mm, Hm;
        return null === (mm = null === (Hm = this.echoes.at(-1)) || void 0 === Hm ? void 0 : Hm.answered()) || void 0 === mm || mm
      }
      agreeCounts() {
        return this.echoes.slice(0, -1).every((mm => mm.answered()))
      }
      age() {
        var mm, Hm;
        return null !== (mm = null === (Hm = this.echoes.at(-1)) || void 0 === Hm ? void 0 : Hm.age()) && void 0 !== mm ? mm : null
      }
      clear() {
        this.echoes = []
      }
    }
    class tk {
      constructor(mm) {
        this.send = mm, this.value = null, this.sent = null, this.echoes = new Xk, this.down = !1, this.timer = null
      }
      shown(mm) {
        return null === this.value ? mm : this.down || this.value !== this.sent ? this.value : mm === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), mm) : this.value
      }
      pendingFor(mm) {
        return null !== this.value && this.value === this.sent && mm !== this.value ? this.echoes.age() : null
      }
      assume(mm, Hm) {
        this.disarm(), this.down = !1, this.value = mm, this.sent = mm, this.echoes.clear(), this.echoes.add(Hm)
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
    class jk {
      constructor() {
        this.pending = new Map
      }
      set(mm, Hm, Um) {
        var dm;
        const xm = null !== (dm = this.pending.get(mm)) && void 0 !== dm ? dm : {
          on: Hm,
          echoes: new Xk
        };
        xm.on = Hm, xm.echoes.add(Um), this.pending.set(mm, xm)
      }
      shown(mm) {
        let Hm = mm;
        for (const [Um, {
            on: dm,
            echoes: xm
          }] of this.pending) 0 !== (mm & Um) === dm && xm.agreeCounts() || xm.answered() ? this.pending.delete(Um) : Hm = dm ? Hm | Um : Hm & ~Um;
        return Hm
      }
      pendingMask() {
        let mm = 0;
        for (const Hm of this.pending.keys()) mm |= Hm;
        return mm
      }
      pendingFor(mm) {
        let Hm = null;
        for (const [dm, {
            on: xm,
            echoes: Am
          }] of this.pending) {
          if (void 0 !== mm && 0 !== (mm & dm) === xm) continue;
          const Dm = Am.age();
          var Um;
          if (null !== Dm) Hm = Math.max(null !== (Um = Hm) && void 0 !== Um ? Um : 0, Dm)
        }
        return Hm
      }
      clear() {
        this.pending.clear()
      }
    }
    class Zk {
      constructor() {
        this.dims = null, this.echoes = new Xk, this.unmet = null
      }
      shown(mm) {
        var Hm;
        return this.dims && (Ck(this.dims, mm) && this.echoes.agreeCounts() || this.echoes.answered()) && (Ck(this.dims, mm) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (Hm = this.dims) && void 0 !== Hm ? Hm : mm
      }
      takeUnmet() {
        const mm = this.unmet;
        return this.unmet = null, mm
      }
      set(mm, Hm) {
        this.dims = mm, this.echoes.add(Hm)
      }
      pendingFor(mm) {
        return null === this.dims || mm && Ck(this.dims, mm) ? null : this.echoes.age()
      }
      clear() {
        this.dims = null, this.unmet = null, this.echoes.clear()
      }
    }

    function Ck(mm, Hm) {
      return mm[0] === Hm[0] && mm[1] === Hm[1] && mm[2] === Hm[2]
    }
    class nk {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ck;
        this.now = mm, this.taps = new Map
      }
      tap(mm, Hm, Um) {
        return !this.busy(mm) && (this.taps.set(mm, {
          at: this.now(),
          done: Hm
        }), Um(), !0)
      }
      settle(mm) {
        for (const [Hm, Um] of [...this.taps]) Um.done(mm) && this.taps.delete(Hm)
      }
      busy(mm) {
        const Hm = this.taps.get(mm);
        return !!Hm && (!(this.now() - Hm.at >= qx.e) || (this.taps.delete(mm), !1))
      }
      busyIds() {
        const mm = new Set;
        for (const Hm of [...this.taps.keys()]) this.busy(Hm) && mm.add(Hm);
        return mm
      }
      clear() {
        this.taps.clear()
      }
    }

    function zk() {
      return performance.now()
    }

    function Jk(mm) {
      const Hm = mm.baf2RxNeed.map((mm => {
        let [Hm, Um] = mm;
        return [Hm, Um]
      }));
      return JSON.stringify([mm.baf2RxFormed, Hm, mm.baf2RxBad, mm.baf2RxCells])
    }

    function uk(mm, Hm) {
      const Um = 0 !== (Hm & om),
        dm = 0 !== (mm.baf2RxFlags & om);
      return !Um || dm || "running" !== mm.baf2RxState && "idle" !== mm.baf2RxState ? !Um && dm && "scram" === mm.baf2RxState && mm.baf2RxFuel > 0 ? "idle" : mm.baf2RxState : "scram"
    }

    function Tk(mm) {
      return JSON.stringify([mm.baf2BatFormed, mm.baf2BatNeed, mm.baf2BatBad])
    }

    function ek(mm) {
      return mm.join(",")
    }
    class Sk {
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
    class rk {
      constructor() {
        this.lastAt = -1 / 0, this.lastUntil = -1 / 0
      }
      heard(mm, Hm) {
        this.lastAt = mm, this.lastUntil = mm + Hm
      }
      answered(mm) {
        return this.lastAt >= mm || mm < this.lastUntil
      }
    }
    class gk {
      constructor(mm, Hm) {
        this.send = mm, this.now = Hm, this.hold = new Zk, this.picked = null, this.notTaken = null
      }
      shown(mm) {
        const Hm = this.hold.shown(mm);
        if (this.hold.takeUnmet() && this.picked) {
          var Um;
          const {
            plans: Hm,
            ctrl: dm,
            at: xm
          } = this.picked;
          this.picked = null, Hm.unpredict(dm), null === (Um = this.notTaken) || void 0 === Um || Um.call(this, mm, xm)
        }
        return Hm
      }
      pendingFor(mm) {
        return this.hold.pendingFor(mm)
      }
      Mk(mm, Hm, Um) {
        mm.predictSize(Hm, Um), this.picked = {
          plans: mm,
          ctrl: Hm,
          at: this.now()
        }, this.send(nm(Hm, "plan", ...Um)), this.hold.set(Um, new vk(this.now))
      }
      clear() {
        this.hold.clear(), this.picked = null
      }
    }
    class yk {
      constructor(mm, Hm, Um) {
        let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : zk;
        this.plans = mm, this.readInterior = Hm, this.sendRequest = Um, this.now = dm, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new jk, this.throttle = void 0, this.oneShots = void 0, this.listeners = new Sk, this.redraw = null, this.size = new gk(Um, dm), this.oneShots = new nk(dm), this.throttle = new tk((mm => this.sendEchoed("throttle", mm)))
      }
      set(mm) {
        !mm.baf2RxOpen && this.raw && ek(this.raw.baf2RxAt) === ek(mm.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(mm), this.Oh(mm)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(mm) {
        this.size.notTaken = mm
      }
      resize(mm) {
        this.raw && (this.size.Mk(this.plans, this.raw.baf2RxAt, mm), this.Oh(this.raw))
      }
      toggleStarter() {
        if (!this.raw) return;
        const mm = this.raw.baf2RxAt;
        this.plans.setStarter(mm, !this.plans.showsStarter(mm)), this.Oh(this.raw)
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.raw && this.Oh(this.raw)
      }
      confirmOverdrive() {
        this.odConfirmed = !0, this.raw && this.Oh(this.raw)
      }
      send(mm) {
        if (this.raw) {
          for (var Hm = arguments.length, Um = new Array(Hm > 1 ? Hm - 1 : 0), dm = 1; dm < Hm; dm++) Um[dm - 1] = arguments[dm];
          this.sendRequest(nm(this.raw.baf2RxAt, mm, ...Um))
        }
      }
      tap(mm, Hm) {
        this.raw && this.oneShots.tap(mm, function(mm, Hm) {
          if ("start" === mm) return mm => 0 === (mm.baf2RxFlags & om);
          if ("odConfirm" === mm) return mm => 0 !== (mm.baf2RxFlags & zm);
          const Um = Jk(Hm);
          return mm => Jk(mm) !== Um
        }(mm, this.raw), Hm) && ("start" === mm && (this.startedAt = this.now()), this.Oh(this.raw))
      }
      shutDown() {
        this.startGuard() || this.setFlag(om, !0)
      }
      startGuard() {
        return null !== this.startedAt && this.now() - this.startedAt < 400
      }
      setFlag(mm, Hm) {
        if (!this.raw) return;
        const Um = mm === om ? this.sendEchoed(Hm ? "scram" : "start") : this.sendEchoed("od", Hm ? 1 : 0);
        this.flags.set(mm, Hm, Um), Hm && mm === om && this.throttle.assume(0, Um), this.Oh(this.raw)
      }
      throttlePress() {
        this.throttle.press()
      }
      throttleDrag(mm) {
        this.throttle.drag(mm), this.raw && this.Oh(this.raw)
      }
      throttleRelease() {
        this.throttle.release(), this.raw && this.Oh(this.raw)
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
        for (var Hm = arguments.length, Um = new Array(Hm > 1 ? Hm - 1 : 0), dm = 1; dm < Hm; dm++) Um[dm - 1] = arguments[dm];
        return this.sendRequest(nm(this.raw.baf2RxAt, mm, ...Um)), new vk(this.now)
      }
      Oh(mm) {
        var Hm;
        this.raw = mm;
        const Um = this.flags.shown(mm.baf2RxFlags),
          dm = {
            ...mm,
            baf2RxFlags: Um,
            baf2RxTarget: this.throttle.shown(mm.baf2RxTarget),
            baf2RxState: uk(mm, Um)
          },
          xm = this.size.shown(dm.baf2RxDims),
          Am = this.throttle.pendingFor(),
          Dm = [this.throttle.pendingFor(mm.baf2RxTarget), this.flags.pendingFor(mm.baf2RxFlags), this.size.pendingFor(mm.baf2RxDims)].some((mm => null !== mm)),
          Bm = this.oneShots.busyIds(),
          Pm = dm.baf2RxAt;
        let Lm, Fm, hm = null,
          bm = [Math.max(0, xm[0] - 2), Math.max(0, xm[1] - 2), Math.max(0, xm[2] - 2)];
        if (dm.baf2RxFormed) {
          const [mm, Hm, Um] = dm.baf2RxDims;
          bm = [Math.max(0, mm - 2), Math.max(0, Hm - 2), Math.max(0, Um - 2)], Lm = Array.from(dm.baf2RxCells, Number), Fm = `${bm.join(",")}:${dm.baf2RxCells}`
        } else {
          var am;
          const mm = null === (am = this.plans.planAt(Pm)) || void 0 === am ? void 0 : am.box,
            Hm = mm ? zU(mm, "reactor", ...xm) : nU(Pm, 1, ...xm, oU("reactor", xm[0])),
            Um = this.readInterior(Hm);
          hm = oB(bm, Um), Lm = Um, Fm = `${bm.join(",")}:${Um.join("")}`
        }(null === (Hm = this.looksOf) || void 0 === Hm ? void 0 : Hm.key) !== Fm && (this.looksOf = {
          key: Fm,
          looks: SB(bm, Lm)
        }), this.view = {
          status: dm,
          dims: xm,
          plan: hm,
          inner: bm,
          looks: this.looksOf.looks,
          starter: this.plans.showsStarter(Pm),
          odConfirmed: this.odConfirmed || 0 !== (dm.baf2RxFlags & rm),
          guide: this.plans.guideOn(),
          throttlePending: null !== Am,
          pendingFlags: this.flags.pendingMask(),
          busy: Bm,
          startGuard: this.startGuard()
        }, this.listeners.notify(), (Dm || Bm.size > 0 || this.startGuard()) && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.raw && this.Oh(this.raw)
        }), 250))
      }
    }
    class Ek {
      constructor(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : zk;
        this.plans = mm, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new Sk, this.redraw = null, this.size = new gk(Hm, Um), this.oneShots = new nk(Um)
      }
      set(mm) {
        !mm.baf2BatOpen && this.view && ek(this.view.status.baf2BatAt) === ek(mm.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(mm), this.Oh(mm)
      }
      tap(mm, Hm) {
        if (!this.view) return;
        const Um = Tk(this.view.status);
        this.oneShots.tap(mm, (mm => Tk(mm) !== Um), Hm) && this.Oh(this.view.status)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(mm) {
        this.size.notTaken = mm
      }
      resize(mm) {
        this.view && (this.size.Mk(this.plans, this.view.status.baf2BatAt, mm), this.Oh(this.view.status))
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.view && this.Oh(this.view.status)
      }
      subscribe(mm) {
        return this.listeners.subscribe(mm)
      }
      dispose() {
        this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
      }
      Oh(mm) {
        const Hm = this.size.shown(mm.baf2BatDims),
          Um = this.oneShots.busyIds();
        this.view = {
          status: mm,
          dims: Hm,
          capacity: HP(Hm, mm.baf2BatDims) ? mm.baf2BatCapacity : yB(...Hm),
          guide: this.plans.guideOn(),
          busy: Um
        }, this.listeners.notify(), Um.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.view && this.Oh(this.view.status)
        }), 250))
      }
    }
    const Vk = "buildAFactory2Game:";

    function Wk() {
      var mm;
      const Hm = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
      if (!Hm) return null;
      const Um = Hm.querySelector(".ExitButton");
      return function(mm, Hm) {
        const Um = Hm ? Hm.left - 8 : mm.right;
        return {
          left: mm.left,
          top: mm.top,
          width: Math.max(0, Um - mm.left),
          height: mm.height
        }
      }(Hm.getBoundingClientRect(), null !== (mm = null === Um || void 0 === Um ? void 0 : Um.getBoundingClientRect()) && void 0 !== mm ? mm : null)
    }
    const Ok = (0, dm.memo)((function(mm) {
      let {
        store: Hm
      } = mm;
      const {
        t: Um
      } = (0, lx.I)(), [xm, Am] = (0, dm.useState)((() => Hm.get())), [Dm, Bm] = (0, dm.useState)((() => performance.now()));
      (0, dm.useEffect)((() => (Am(Hm.get()), Hm.subscribe((() => {
        Am(Hm.get()), Bm(performance.now())
      })))), [Hm]);
      const {
        alarm: Pm,
        boomAt: Lm
      } = xm, Fm = null !== Pm && null !== Pm.secs, [hm, bm] = (0, dm.useState)(null);
      (0, dm.useEffect)((() => {
        if (!Fm) return;
        bm(Wk());
        const mm = setInterval((() => {
          Bm(performance.now()), bm(Wk())
        }), 250);
        return () => {
          clearInterval(mm)
        }
      }), [Fm]);
      const [am, km] = (0, dm.useState)(!1);
      return (0, dm.useEffect)((() => {
        if (Lm === -1 / 0) return;
        km(!0);
        const mm = setTimeout((() => {
          km(!1)
        }), 1300);
        return () => {
          clearTimeout(mm)
        }
      }), [Lm]), (0, hA.jsxs)(hA.Fragment, {
        children: [null !== Pm && (0, hA.jsx)("div", {
          className: "Baf2RxSiren",
          role: "alert",
          children: Um(Pm.hot ? `${Vk}rxAlarmSiren` : `${Vk}rxAlarmDamaged`, {
            amount: String(Pm.damage)
          })
        }), null !== Pm && null !== Pm.secs && (0, hA.jsx)("div", {
          className: hm ? "Baf2RxCountdown Docked" : "Baf2RxCountdown",
          style: null !== hm && void 0 !== hm ? hm : void 0,
          "aria-live": "assertive",
          children: Um(`${Vk}rxAlarmCountdown`, {
            amount: String((Rm = Pm.secs, lm = Dm - Pm.receivedAt, Math.max(1, Math.ceil(Rm - lm / 1e3))))
          })
        }), am && (0, hA.jsx)("div", {
          className: "Baf2RxBoom"
        })]
      });
      var Rm, lm
    }));
    class fk {
      constructor() {
        this.byReactor = new Map, this.snapshot = {
          alarm: null,
          boomAt: -1 / 0
        }, this.listeners = new Set
      }
      Jb(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const Um = mm.baf2RxAlarmAt.join(",");
        let dm = this.snapshot.boomAt;
        if (mm.baf2RxAlarmBoom) this.byReactor.delete(Um), dm = Hm;
        else if (mm.baf2RxAlarmDamage <= 0) this.byReactor.delete(Um);
        else {
          var xm;
          this.byReactor.set(Um, {
            damage: mm.baf2RxAlarmDamage,
            secs: null !== (xm = mm.baf2RxAlarmSecs) && void 0 !== xm ? xm : null,
            hot: !0 === mm.baf2RxAlarmHot,
            receivedAt: Hm
          })
        }
        this.Oh(dm)
      }
      retain(mm) {
        let Hm = !1;
        for (const Um of [...this.byReactor.keys()]) mm.has(Um) || (this.byReactor.delete(Um), Hm = !0);
        Hm && this.Oh(this.snapshot.boomAt)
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
      Oh(mm) {
        let Hm = null;
        for (const Um of this.byReactor.values())(!Hm || Um.damage > Hm.damage) && (Hm = Um);
        this.snapshot = {
          alarm: Hm,
          boomAt: mm
        };
        for (const Um of this.listeners) Um()
      }
    }
    const Gk = {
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

    function wk(mm) {
      return [mm[0], mm[1], mm[2]]
    }

    function Yk(mm) {
      return `${mm[0]},${mm[1]},${mm[2]}`
    }
    class ik {
      constructor(mm) {
        if (this.plans = mm, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
            var mm;
            return {
              active: this.glows.flatMap((mm => {
                let {
                  record: Hm
                } = mm;
                return Hm ? [Hm] : []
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
      check(mm, Hm, Um) {
        const dm = new Set(Hm.map((mm => Yk(mm.box.ctrl))));
        for (const Dm of function(mm, Hm) {
            const Um = [],
              dm = new Map(mm);
            mm.clear();
            for (const xm of Hm) {
              const Hm = Va(xm.box.ctrl),
                Am = xm.formed ? xm.level : 0;
              mm.set(Hm, Am), Am > 0 && 0 === dm.get(Hm) && Um.push(xm)
            }
            return Um
          }(this.levels, this.plans.all())) dm.has(Yk(Dm.box.ctrl)) && this.show(mm, Dm, "on", Um);
        const xm = this.plans.lastFormed();
        if (null === xm || xm.receivedAt <= this.flashedAt) return null;
        this.flashedAt = xm.receivedAt;
        const Am = function(mm, Hm) {
          var Um;
          const dm = Va(mm);
          return null !== (Um = Hm.find((mm => Va(mm.box.ctrl) === dm))) && void 0 !== Um ? Um : null
        }(xm.ctrl, Hm);
        return Am && this.show(mm, Am, "formed", Um), Am
      }
      fade(mm, Hm) {
        0 !== this.glows.length && (this.glows = this.glows.filter((Um => {
          let {
            mesh: dm,
            glow: xm,
            startMs: Am,
            record: Dm
          } = Um;
          const Bm = (Hm - Am) / Gk[xm].ms;
          return Bm >= 1 ? (mm.disposeGameMesh(dm), Dm && (Dm.endMs = Hm), !1) : (mm.setGameMesh(dm, {
            visibility: "formed" === xm ? 1 - Bm : Math.sin(Math.PI * Bm)
          }), !0)
        })))
      }
      dispose(mm) {
        for (const {
            mesh: Um
          }
          of this.glows) mm.disposeGameMesh(Um);
        this.glows = [], this.levels.clear();
        const Hm = "undefined" !== typeof window ? window : null;
        (null === Hm || void 0 === Hm ? void 0 : Hm.baf2Glows) === this.devAccessor && delete Hm.baf2Glows
      }
      show(mm, Hm, Um, dm) {
        const {
          lo: xm,
          hi: Am
        } = bP(Hm.box);
        let Dm = null;
        this.devLog && (Dm = {
          glow: Um,
          ctrl: wk(Hm.box.ctrl),
          lo: wk(xm),
          hi: wk(Am),
          startMs: dm,
          endMs: null
        }, this.devLog.push(Dm), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
          mesh: this.build(mm, Um, (0, Ga.m)(xm, Am, Gk[Um].thick)),
          glow: Um,
          startMs: dm,
          record: Dm
        })
      }
      build(mm, Hm, Um) {
        const dm = (0, Ga.k)(mm, Um, {
          rgb: Gk[Hm].colour,
          alpha: 1
        });
        return mm.setGameMesh(dm, {
          visibility: 0
        }), dm
      }
    }
    const mR = 1 / .6,
      HR = {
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
        blendMode: RB.d.Standard,
        soft: !0
      },
      UR = {
        ...HR,
        size: [.25, .4],
        count: 2
      };

    function dR(mm) {
      return {
        colours: [mm, mm],
        alpha: 1,
        size: [.05, .08],
        life: [.4, .7],
        power: [.8, 1.4],
        lift: -3,
        spread: .6,
        count: 2,
        blendMode: RB.d.Add,
        soft: !1
      }
    }
    const xR = dR([150, 225, 255]),
      AR = dR([185, 145, 255]),
      DR = ["Deep Drill", "Shatter Mill", "Sky Tap"];

    function BR(mm) {
      const Hm = qH[mm];
      return null === Hm.fuelSlot || fH(Hm) ? DR.includes(mm) ? AR : xR : HR
    }
    const PR = {
        kind: "smokePuff"
      },
      LR = [.2, .025, .2];

    function FR(mm, Hm) {
      const [
        [Um, dm, xm],
        [Am, Dm, Bm]
      ] = mm.colours;
      return {
        texture: mm.soft ? PR : "square_particle",
        capacity: Hm,
        minLifeTime: mm.life[0] / mR,
        maxLifeTime: mm.life[1] / mR,
        minEmitPower: mm.power[0] * mR,
        maxEmitPower: mm.power[1] * mR,
        minSize: mm.size[0],
        maxSize: mm.size[1],
        emitRate: 0,
        gravity: [0, mm.lift * mR * mR, 0],
        dir1: [-mm.spread, 1, -mm.spread],
        dir2: [mm.spread, 1, mm.spread],
        colorGradients: [{
          timeFraction: 0,
          minColor: [Um, dm, xm, mm.alpha],
          maxColor: [Am, Dm, Bm, mm.alpha]
        }, {
          timeFraction: 1,
          minColor: [Um, dm, xm, 0],
          maxColor: [Am, Dm, Bm, 0]
        }],
        blendMode: mm.blendMode
      }
    }
    class hR {
      constructor(mm) {
        this.fixed = mm, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
      }
      puff(mm, Hm, Um) {
        var dm;
        if (Um === this.lastFrame) return !1;
        this.lastFrame = Um;
        const xm = this.at;
        xm[0] = Hm[0] + .5, xm[1] = Hm[1] + 1.025, xm[2] = Hm[2] + .5;
        const Am = null !== (dm = this.fixed) && void 0 !== dm ? dm : Bm() ? UR : HR;
        let Dm = this.particles.get(Am);
        return Dm || (Dm = mm.createParticles(function(mm) {
          return FR(mm, Math.ceil(12 * mm.count * mm.life[1]) + mm.count)
        }(Am), {
          pos: xm,
          half: LR
        }), this.particles.set(Am, Dm)), Dm.moveTo(xm), Dm.emit(Am.count), !0
      }
      dispose() {
        for (const mm of this.particles.values()) mm.stop();
        this.particles.clear()
      }
    }
    class bR {
      constructor() {
        this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this.frame = 0
      }
      index(mm) {
        this.indexed = !0;
        for (const Hm of NH) {
          const Um = BR(Hm);
          for (let dm = 1; dm <= 4; dm++) {
            const xm = mm.blockNameToBlockId(`${Hm}|meta|rot${dm}|Running`, !0);
            if (null === xm) continue;
            let Am = this.pufferIndexByStyle.get(Um);
            void 0 === Am && (Am = this.pufferList.push(new hR(Um === HR ? null : Um)) - 1, this.pufferIndexByStyle.set(Um, Am)), this.pufferIndexById[xm] = Am + 1
          }
        }
      }
      onAfterRender(mm, Hm) {
        this.indexed || this.index(mm);
        const Um = performance.now(),
          dm = 0 === this.lastMs ? 0 : Math.min(Um - this.lastMs, 250) / 1e3;
        this.lastMs = Um, this.frame++, mm.particlesEnabled() ? (this.scan(mm, Hm), this.puff(mm, dm)) : this.sources = []
      }
      dispose() {
        for (const mm of this.pufferList) mm.dispose();
        this.sources = [], this.found = []
      }
      scan(mm, Hm) {
        0 === this.scanRow && (this.origin = [Math.floor(Hm[0]) - 12, Math.floor(Hm[1]) - 6, Math.floor(Hm[2]) - 12]);
        const Um = Math.min(this.scanRow + 16, 325),
          [dm, xm, Am] = this.origin,
          Dm = this.hits;
        Dm.length = 0;
        for (let Bm = this.scanRow; Bm < Um; Bm++) {
          const Hm = dm + Bm % 25,
            Um = xm + Math.floor(Bm / 25);
          mm.scanBlocks(Hm, Um, Am, Hm + 1, Um + 1, Am + 25, this.pufferIndexById, Dm)
        }
        for (let Bm = 0; Bm < Dm.length; Bm += 4) {
          const mm = Dm[Bm + 3];
          this.found.push({
            pos: [Dm[Bm], Dm[Bm + 1], Dm[Bm + 2]],
            XP: mm,
            puffer: this.pufferList[this.pufferIndexById[mm] - 1]
          })
        }
        this.scanRow = Um, 325 === Um && (this.sources = this.found, this.found = [], this.scanRow = 0)
      }
      puff(mm, Hm) {
        const Um = this.sources.length;
        if (0 !== Um) {
          this.budget = Math.min(this.budget + Math.min(Um / 1.2, 12) * Hm, 2);
          for (let Hm = 0; Hm < Um && this.budget >= 1; Hm++) {
            const Hm = this.sources[this.cursor % Um];
            this.cursor = (this.cursor + 1) % Um, mm.getBlockId(Hm.pos[0], Hm.pos[1], Hm.pos[2]) === Hm.XP && (Hm.puffer.puff(mm, Hm.pos, this.frame) && this.budget--)
          }
        } else this.budget = 0
      }
    }
    const aR = {
        ...dR([190, 255, 150]),
        size: [.16, .26],
        life: [.6, 1],
        power: [1, 1.8],
        count: 5
      },
      kR = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];

    function RR(mm) {
      return 0 === mm.spots.length ? 0 : Math.min(1 * mm.level, 4)
    }

    function lR(mm) {
      return 0 === mm.glass.length ? 0 : Math.min(.75 * mm.level, 3)
    }

    function IR(mm) {
      return `${mm.ctrl.join(",")}:${mm.rot}:${mm.cu},${mm.cv}:${mm.w},${mm.h},${mm.d}`
    }

    function NR(mm, Hm) {
      const Um = Hm.w - 2,
        dm = Hm.h - 2,
        xm = Hm.d - 2,
        Am = [];
      for (let Dm = 0; Dm < Um * dm * xm; Dm++) {
        const Bm = Dm % Um,
          Pm = Math.floor(Dm / Um) % xm,
          Lm = Math.floor(Dm / (Um * xm));
        if (Bm > 0 && Bm < Um - 1 && Pm > 0 && Pm < xm - 1 && Lm > 0 && Lm < dm - 1) continue;
        const Fm = gU(Hm, WU(Hm, Dm)),
          hm = ak(mm, Fm);
        if (null !== hm && "Fuel Rod" === MU(hm))
          for (const Hm of kR) {
            const Um = [Fm[0] + Hm[0], Fm[1] + Hm[1], Fm[2] + Hm[2]];
            pR(mm, Um) && Am.push(MR(Um, Hm))
          }
      }
      return Am
    }

    function sR(mm, Hm) {
      const {
        lo: Um,
        hi: dm
      } = bP(Hm), xm = [];
      for (let Am = Um[0]; Am < dm[0]; Am++)
        for (let Hm = Um[1]; Hm < dm[1]; Hm++) {
          const Dm = Am === Um[0] || Am === dm[0] - 1 || Hm === Um[1] || Hm === dm[1] - 1 ? 1 : Math.max(1, dm[2] - 1 - Um[2]);
          for (let Bm = Um[2]; Bm < dm[2]; Bm += Dm) {
            const Dm = [Am, Hm, Bm];
            if (!pR(mm, Dm)) continue;
            const Pm = Am === Um[0] ? kR[1] : Am === dm[0] - 1 ? kR[0] : Bm === Um[2] ? kR[5] : Bm === dm[2] - 1 ? kR[4] : Hm === Um[1] ? kR[3] : kR[2];
            xm.push(MR(Dm, Pm))
          }
        }
      return xm
    }

    function pR(mm, Hm) {
      const Um = ak(mm, Hm);
      return null !== Um && "Reactor Glass" === MU(Um)
    }

    function MR(mm, Hm) {
      return [
        [mm[0] + .5 + .55 * Hm[0], mm[1] + .5 + .55 * Hm[1], mm[2] + .5 + .55 * Hm[2]],
        [0 === Hm[0] ? .4 : .02, 0 === Hm[1] ? .4 : .02, 0 === Hm[2] ? .4 : .02]
      ]
    }
    class KR {
      constructor() {
        this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
      }
      update(mm, Hm, Um, dm) {
        const xm = [],
          Am = new Set;
        for (const Lm of Hm) {
          var Dm, Bm, Pm;
          const {
            box: Hm
          } = Lm;
          if ("reactor" !== Lm.kind || Lm.level <= 0 || (Hm.ctrl[0] - Um[0]) ** 2 + (Hm.ctrl[1] - Um[1]) ** 2 + (Hm.ctrl[2] - Um[2]) ** 2 > 576) continue;
          const Fm = IR(Hm);
          Am.add(Fm);
          let hm = this.spots.get(Fm);
          if ((!hm || dm - hm.at > 3e3) && (hm = {
              at: dm,
              spots: NR(mm, Hm),
              glass: sR(mm, Hm)
            }, this.spots.set(Fm, hm)), 0 === hm.spots.length && 0 === hm.glass.length) continue;
          const bm = this.sparking.find((mm => mm.key === Fm));
          xm.push({
            key: Fm,
            level: Lm.level,
            spots: hm.spots,
            glass: hm.glass,
            budget: null !== (Dm = null === bm || void 0 === bm ? void 0 : bm.budget) && void 0 !== Dm ? Dm : 0,
            cursor: null !== (Bm = null === bm || void 0 === bm ? void 0 : bm.cursor) && void 0 !== Bm ? Bm : 0,
            glassBudget: null !== (Pm = null === bm || void 0 === bm ? void 0 : bm.glassBudget) && void 0 !== Pm ? Pm : 0
          })
        }
        for (const Lm of this.spots.keys()) Am.has(Lm) || this.spots.delete(Lm);
        this.sparking = xm
      }
      emit(mm, Hm, Um) {
        var dm;
        if (0 === this.sparking.length || !mm.particlesEnabled() || Um === this.lastFrame) return;
        this.lastFrame = Um;
        let xm = 0,
          Am = 0;
        for (const km of this.sparking) xm += RR(km), Am += lR(km);
        const Dm = xm > 8 ? 8 / xm : 1,
          Bm = Am > 6 ? 6 / Am : 1;
        let Pm, Lm = null,
          Fm = null;
        for (const km of this.sparking) km.budget = Math.min(km.budget + RR(km) * Dm * Hm, 2), km.budget >= 1 && (!Lm || km.budget > Lm.budget) && (Lm = km), km.glassBudget = Math.min(km.glassBudget + lR(km) * Bm * Hm, 2), km.glassBudget >= 1 && (!Fm || km.glassBudget > Fm.glassBudget) && (Fm = km);
        if (Lm) Lm.budget--, Pm = Lm.spots[Lm.cursor++ % Lm.spots.length];
        else {
          if (!Fm) return;
          Fm.glassBudget--, Pm = Fm.glass[Math.floor(Math.random() * Fm.glass.length)]
        }
        const [hm, bm] = Pm, am = null !== (dm = this.emitter) && void 0 !== dm ? dm : this.create(mm, hm, bm);
        am.moveTo(hm, bm), am.emit(aR.count)
      }
      dispose() {
        var mm;
        null === (mm = this.emitter) || void 0 === mm || mm.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
      }
      create(mm, Hm, Um) {
        const dm = Math.ceil(14 * aR.count * aR.life[1]) + aR.count;
        return this.emitter = mm.createParticles(FR(aR, dm), {
          pos: Hm,
          half: Um
        }), this.emitter
      }
    }
    const QR = [2, 3.2],
      qR = 1 / 3,
      cR = 1 / .6,
      vR = {
        texture: PR,
        capacity: Math.ceil(18 * QR[1]) + 4,
        minLifeTime: QR[0] / cR,
        maxLifeTime: QR[1] / cR,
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
        blendMode: RB.d.Standard
      };
    class XR {
      constructor(mm) {
        this.plans = mm, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new KR, this.frame = 0, this.outline = new ik(mm)
      }
      onAfterRender(mm, Hm, Um) {
        const dm = performance.now(),
          xm = 0 === this.lastMs ? 0 : Math.min(dm - this.lastMs, 250) / 1e3;
        if (this.lastMs = dm, this.outline.fade(mm, dm), this.puff(mm, xm, Um), this.sparks.emit(mm, xm, this.frame++), dm - this.lastCheckMs < 150) return;
        this.lastCheckMs = dm;
        const Am = this.plans.all().filter((mm => mm.formed && tR(mm.box.ctrl, Um) <= 4096));
        this.plumes = Am.filter((mm => "reactor" === mm.kind && mm.level > 0)).map((mm => ({
          box: mm.box,
          level: mm.level
        }))), this.updateHums(mm, Hm, Am, Um), this.sparks.update(mm, Am, Um, dm), this.chimeFormed(mm, Hm, Am, dm)
      }
      dispose(mm) {
        var Hm;
        this.outline.dispose(mm), null === (Hm = this.steam) || void 0 === Hm || Hm.dispose(), this.steam = null, this.sparks.dispose();
        for (const Um of this.hums.values()) Um.stop();
        this.hums.clear()
      }
      chimeFormed(mm, Hm, Um, dm) {
        const xm = this.outline.check(mm, Um, dm);
        xm && mm.playSound(Hm, "exp_levelup", .6, 1, {
          OU: [xm.box.ctrl[0] + .5, xm.box.ctrl[1], xm.box.ctrl[2] + .5],
          maxHearDist: 64
        })
      }
      puff(mm, Hm, Um) {
        const dm = this.plumes;
        if (0 === dm.length || !mm.particlesEnabled()) return void(this.plumeBudget = 0);
        const xm = dm.reduce(((mm, Hm) => mm + 3 * Hm.level), 0);
        if (this.plumeBudget = Math.min(this.plumeBudget + xm * Hm, 3), this.plumeBudget < 1) return;
        this.plumeBudget--;
        let Am = this.plumeCursor % (xm / 3);
        this.plumeCursor++;
        let Dm = dm[0];
        for (const hm of dm) {
          if (Am < hm.level) {
            Dm = hm;
            break
          }
          Am -= hm.level
        }
        const {
          lo: Bm,
          hi: Pm
        } = bP(Dm.box);
        if (function(mm, Hm, Um) {
            const dm = Math.max(mm[0] - Um[0], 0, Um[0] - Hm[0]),
              xm = Math.max(mm[2] - Um[2], 0, Um[2] - Hm[2]);
            return Math.hypot(dm, Um[1] - Hm[1], xm)
          }(Bm, Pm, Um) < 6 && Math.random() > qR) return;
        const Lm = [(Bm[0] + Pm[0]) / 2, Pm[1] + .05, (Bm[2] + Pm[2]) / 2],
          Fm = [(Pm[0] - Bm[0]) / 2 - .5, .05, (Pm[2] - Bm[2]) / 2 - .5];
        this.steam ??= mm.createParticles(vR, {
          pos: Lm,
          half: Fm
        }), this.steam.moveTo(Lm, Fm), this.steam.emit(1)
      }
      updateHums(mm, Hm, Um, dm) {
        const xm = new Map;
        for (const Dm of Um) "reactor" === Dm.kind && Dm.level > 0 && tR(Dm.box.ctrl, dm) <= 576 && xm.set(`${Am=Dm.box.ctrl,`${Am[0]},${Am[1]},${Am[2]}`}:${Dm.level}`, Dm);
        var Am;
        for (const [Dm, Bm] of this.hums) xm.has(Dm) || (Bm.stop(), this.hums.delete(Dm));
        for (const [Dm, Bm] of xm) {
          if (this.hums.has(Dm)) continue;
          const {
            lo: Um,
            hi: dm
          } = bP(Bm.box), xm = [(Um[0] + dm[0]) / 2, Um[1], (Um[2] + dm[2]) / 2], Am = mm.playSound(Hm, "rocketEngineLoop", .08 + .06 * Bm.level, .55, {
            OU: xm,
            maxHearDist: 26,
            refDistance: 4
          }, !0);
          Am && this.hums.set(Dm, Am)
        }
      }
    }

    function tR(mm, Hm) {
      return (mm[0] - Hm[0]) ** 2 + (mm[1] - Hm[1]) ** 2 + (mm[2] - Hm[2]) ** 2
    }
    class jR {
      constructor() {
        this.snapshot = {
          fuse: null,
          blast: null
        }, this.listeners = new Set
      }
      Jb(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
        const dm = [mm.baf2BombAt[0], mm.baf2BombAt[1], mm.baf2BombAt[2]],
          xm = mm.baf2BombR;
        if (mm.baf2BombBoom) {
          const mm = Math.hypot(Hm[0] - dm[0], Hm[1] - dm[1], Hm[2] - dm[2]);
          this.Oh({
            fuse: null,
            blast: {
              at: dm,
              r: xm,
              receivedAt: Um,
              distance: mm,
              flash: mm <= 3 * xm
            }
          })
        } else this.Oh({
          ...this.snapshot,
          fuse: mm.baf2BombMs > 0 ? {
            at: dm,
            r: xm,
            endsAt: Um + mm.baf2BombMs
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
      Oh(mm) {
        this.snapshot = mm;
        for (const Hm of this.listeners) Hm()
      }
    }
    const ZR = (0, dm.memo)((function(mm) {
      var Hm;
      let {
        store: Um
      } = mm;
      const {
        t: xm
      } = (0, lx.I)(), [Am, Dm] = (0, dm.useState)((() => Um.get())), [Bm, Pm] = (0, dm.useState)((() => performance.now()));
      (0, dm.useEffect)((() => (Dm(Um.get()), Um.subscribe((() => {
        Dm(Um.get()), Pm(performance.now())
      })))), [Um]);
      const {
        fuse: Lm,
        blast: Fm
      } = Am;
      (0, dm.useEffect)((() => {
        if (!Lm) return;
        const mm = setInterval((() => {
          Pm(performance.now())
        }), 250);
        return () => {
          clearInterval(mm)
        }
      }), [Lm]);
      const [hm, bm] = (0, dm.useState)(!1);
      (0, dm.useEffect)((() => {
        if (null === Fm || void 0 === Fm || !Fm.flash) return;
        bm(!0);
        const mm = setTimeout((() => {
          bm(!1)
        }), 2500);
        return () => {
          clearTimeout(mm)
        }
      }), [Fm]);
      const am = Lm ? function(mm, Hm) {
        return mm.endsAt <= Hm ? 0 : Math.ceil((mm.endsAt - Hm) / 1e3)
      }(Lm, Bm) : 0;
      return (0, hA.jsxs)(hA.Fragment, {
        children: [am > 0 && (0, hA.jsx)("div", {
          className: "Baf2RxSiren Baf2BombSiren",
          role: "alert",
          children: xm("buildAFactory2Game:bombCountdown", {
            amount: String(am),
            radius: String(null !== (Hm = null === Lm || void 0 === Lm ? void 0 : Lm.r) && void 0 !== Hm ? Hm : 0)
          })
        }), hm && (0, hA.jsx)("div", {
          className: "Baf2RxBoom Baf2BombFlash"
        })]
      })
    }));

    function CR(mm) {
      const Hm = Math.min(4, Math.max(1, mm / 32));
      return {
        capHeight: Math.min(160, Math.max(40, 5 * mm / 4)),
        capSpread: Math.min(5 * mm / 8, 24 * Hm),
        capThick: 6 * Hm,
        stemHalfWidth: 3 * Hm,
        puffScale: Hm
      }
    }
    class nR {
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
    const oR = 1 / .6,
      zR = [.2, .1, .2],
      JR = [
        ["cannonFire1", 1, .3],
        ["cannonFire2", .8, .25]
      ],
      uR = {
        count: 200,
        fromMs: 0,
        toMs: 2e4,
        life: [8, 10],
        size: [3, 5],
        blend: RB.d.Standard,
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
      TR = {
        count: 280,
        fromMs: 2e3,
        toMs: 2e4,
        life: [10, 12],
        size: [7, 11],
        blend: RB.d.Standard,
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
      eR = {
        count: 100,
        fromMs: 0,
        toMs: 900,
        life: [4, 5.5],
        size: [2, 3.5],
        blend: RB.d.Standard,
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
      SR = {
        texture: PR,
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
        blendMode: RB.d.Add
      };
    class rR {
      constructor(mm) {
        this.store = mm, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new nR, this.timers = []
      }
      onAfterRender(mm, Hm) {
        const Um = performance.now(),
          dm = 0 === this.lastMs ? 0 : Math.min(Um - this.lastMs, 250) / 1e3;
        this.lastMs = Um;
        const {
          fuse: xm,
          blast: Am
        } = this.store.get();
        null !== Am && Am !== this.shownBlast && (this.shownBlast = Am, this.startBlast(mm, Hm, Am, Um));
        const Dm = mm.particlesEnabled();
        null !== xm && xm.endsAt > Um && Dm ? this.emitBeacon(mm, xm, dm, Um) : this.beaconBudget = 0, null !== this.cloud && (Um - this.cloud.startMs > 33e3 ? this.disposeCloud(mm) : (this.far.hold(mm), Dm && this.emitCloud(mm, dm, Um)))
      }
      dispose(mm) {
        var Hm;
        null === (Hm = this.beacon) || void 0 === Hm || Hm.dispose(), this.beacon = null, this.disposeCloud(mm);
        for (const Um of this.timers) clearTimeout(Um);
        this.timers.length = 0
      }
      emitBeacon(mm, Hm, Um, dm) {
        const xm = Hm.endsAt - dm < 5e3 ? 350 : 1e3,
          Am = .5 + .5 * Math.sin(2 * Math.PI * dm / xm);
        if (this.beaconBudget = Math.min(this.beaconBudget + 40 * Am * Um, 4), this.beaconBudget < 1) return;
        const Dm = Math.floor(this.beaconBudget);
        this.beaconBudget -= Dm;
        const [Bm, Pm, Lm] = Hm.at, Fm = [Bm + .5, Pm + 1.1, Lm + .5];
        this.beacon ??= mm.createParticles(SR, {
          pos: Fm,
          half: zR
        }), this.beacon.moveTo(Fm), this.beacon.emit(Dm)
      }
      startBlast(mm, Hm, Um, dm) {
        var xm;
        null === (xm = this.beacon) || void 0 === xm || xm.dispose(), this.beacon = null, this.disposeCloud(mm);
        const Am = (0, aB.isMobile)() ? .5 : 1;
        this.streams = [uR, TR, eR].map((mm => {
          const Hm = Math.round(mm.count * Am);
          return {
            spec: mm,
            particles: null,
            rate: Hm / ((mm.toMs - mm.fromMs) / 1e3),
            budget: 0,
            left: Hm
          }
        })), this.cloud = {
          blast: Um,
          startMs: dm
        };
        const Dm = Math.max(.25, 1 - Um.distance / (6 * Um.r)),
          Bm = Um.distance / 150 * 1e3;
        this.timers.push(setTimeout((() => {
          for (const [Um, dm, xm] of JR) yR(mm, Hm, Um, Dm * dm, xm)
        }), Bm))
      }
      emitCloud(mm, Hm, Um) {
        const {
          blast: dm,
          startMs: xm
        } = this.cloud, Am = Um - xm, [Dm, Bm, Pm] = dm.at, Lm = CR(dm.r);
        for (const Fm of this.streams) {
          const {
            spec: Um
          } = Fm;
          if (Fm.left <= 0 || Am < Um.fromMs) continue;
          Fm.budget += Fm.rate * Hm;
          const xm = Math.min(Math.floor(Fm.budget), Fm.left);
          if (xm < 1) continue;
          Fm.budget -= xm, Fm.left -= xm;
          const hm = Fm.particles ??= this.createStream(mm, Um, dm);
          if (Um === uR) {
            const mm = Lm.stemHalfWidth;
            hm.moveTo([Dm, Bm + 1, Pm], [mm, 1, mm])
          } else if (Um === TR) {
            const mm = Lm.capSpread * Math.min(1, (Am - Um.fromMs) / 3e3),
              Hm = Math.sqrt(Math.random()),
              dm = 2 * Math.random() * Math.PI,
              xm = Math.cos(dm) * Hm,
              Fm = Math.sin(dm) * Hm,
              bm = Dm + xm * mm,
              am = Pm + Fm * mm,
              km = Lm.capThick,
              Rm = Bm + Lm.capHeight + km * (1 - Hm * Hm) * 2;
            hm.setDirections([.7 * xm, .05, .7 * Fm], [xm, .2, Fm]), hm.moveTo([bm, Rm, am], [km, km, km])
          } else {
            this.ringAngle += 2.39996;
            const mm = Math.cos(this.ringAngle),
              Hm = Math.sin(this.ringAngle);
            hm.setDirections([mm, .05, Hm], [mm, .1, Hm]), hm.moveTo([Dm + 2 * mm, Bm + .5, Pm + 2 * Hm], [0, .5, 0])
          }
          hm.emit(xm)
        }
      }
      createStream(mm, Hm, Um) {
        const {
          r: dm
        } = Um, xm = Math.max(Hm.life[0], dm / 25), Am = Hm === eR ? [.9 * xm, xm] : Hm.life, Dm = CR(dm), Bm = Hm === eR ? 1 : Dm.puffScale, Pm = {
          texture: PR,
          capacity: Hm.count + 4,
          minLifeTime: Am[0] / oR,
          maxLifeTime: Am[1] / oR,
          minSize: Hm.size[0] * Bm,
          maxSize: Hm.size[1] * Bm,
          minEmitPower: 0,
          maxEmitPower: 0,
          emitRate: 0,
          gravity: [0, Hm.gravity * oR * oR, 0],
          colorGradients: [{
            timeFraction: 0,
            minColor: Hm.from[0],
            maxColor: Hm.from[1]
          }, {
            timeFraction: .6,
            minColor: gR(Hm.from[0], Hm.to[0]),
            maxColor: gR(Hm.from[1], Hm.to[1])
          }, {
            timeFraction: 1,
            minColor: Hm.to[0],
            maxColor: Hm.to[1]
          }],
          blendMode: Hm.blend
        };
        if (Hm === uR) {
          const mm = Dm.capHeight / ((Am[0] + Am[1]) / 2);
          Pm.minEmitPower = .9 * mm * oR, Pm.maxEmitPower = 1.05 * mm * oR, Pm.dir1 = [-.1, 1, -.1], Pm.dir2 = [.1, 1, .1]
        } else Hm === TR ? (Pm.minEmitPower = 1.2, Pm.maxEmitPower = 2, Pm.dir1 = [-1, .05, -1], Pm.dir2 = [1, .2, 1]) : (Pm.minEmitPower = 39.583333333333336, Pm.maxEmitPower = 41.66666666666667, Pm.dir1 = [1, 0, 0], Pm.dir2 = [1, 0, 0]);
        return mm.createParticles(Pm, {
          pos: Um.at
        })
      }
      disposeCloud(mm) {
        for (const Um of this.streams) {
          var Hm;
          null === (Hm = Um.particles) || void 0 === Hm || Hm.dispose()
        }
        this.streams = [], this.cloud = null, this.far.release(mm)
      }
    }

    function gR(mm, Hm) {
      return [(mm[0] + Hm[0]) / 2, (mm[1] + Hm[1]) / 2, (mm[2] + Hm[2]) / 2, .75 * mm[3]]
    }

    function yR(mm, Hm, Um, dm, xm) {
      try {
        mm.playSound(Hm, Um, dm, xm)
      } catch (Am) {
        console.error(Am)
      }
    }
    const ER = {
        capacity: 720,
        perS: 100
      },
      VR = {
        capacity: 320,
        perS: 44
      };
    class WR {
      constructor() {
        this.zone = null, this.endsAt = 0
      }
      start(mm, Hm) {
        this.zone = {
          centre: [...mm.centre],
          r: mm.r,
          band: mm.band ? [mm.band[0], mm.band[1]] : void 0
        }, this.endsAt = Hm
      }
      stop() {
        this.zone = null
      }
      Jb(mm, Hm) {
        const {
          baf2FalloutMs: Um,
          baf2FalloutAt: dm,
          baf2FalloutR: xm,
          baf2FalloutY: Am
        } = mm;
        Um > 0 && dm && void 0 !== xm ? this.start({
          centre: dm,
          r: xm,
          band: Am
        }, Hm + Um) : this.stop()
      }
      perS(mm, Hm, Um) {
        const dm = this.zone;
        if (!dm) return 0;
        const xm = this.endsAt - mm;
        return xm <= 0 ? (this.zone = null, 0) : dm.band && (Hm[1] < dm.band[0] || Hm[1] > dm.band[1]) || Math.hypot(Hm[0] - dm.centre[0], Hm[2] - dm.centre[2]) > dm.r ? 0 : Um.perS * Math.min(1, xm / 5e3)
      }
    }
    const OR = [5, 7],
      fR = [24, 8, 24],
      GR = .5,
      wR = 1 / .6,
      YR = [{
        rgba: [150, 150, 140, .85],
        share: .7
      }, {
        rgba: [120, 225, 90, .9],
        share: .3
      }];
    class iR {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, aB.isMobile)();
        this.state = new WR, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(mm) {
          return mm ? VR : ER
        }(mm)
      }
      startFallout(mm, Hm) {
        this.state.start(mm, Hm)
      }
      stopFallout() {
        this.state.stop()
      }
      Jb(mm) {
        this.state.Jb(mm, performance.now())
      }
      onAfterRender(mm, Hm) {
        var Um;
        const dm = performance.now(),
          xm = 0 === this.lastMs ? 0 : Math.min(dm - this.lastMs, 250) / 1e3;
        this.lastMs = dm;
        const Am = this.state.perS(dm, Hm, this.tier);
        if (Am <= 0 || !mm.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + Am * xm, Am / 4);
        const Dm = Math.floor(this.budget);
        if (Dm < 1) return;
        this.budget -= Dm;
        const Bm = this.at;
        Bm[0] = Hm[0], Bm[1] = Hm[1] + 12, Bm[2] = Hm[2];
        const Pm = null !== (Um = this.systems) && void 0 !== Um ? Um : this.create(mm, Bm),
          Lm = this.amounts;
        Lm[0] = 0, Lm[1] = 0;
        for (let Fm = 0; Fm < Dm; Fm++) Lm[Math.random() < .3 ? 1 : 0]++;
        for (let Fm = 0; Fm < Pm.length; Fm++) Lm[Fm] > 0 && (Pm[Fm].moveTo(Bm, fR), Pm[Fm].emit(Lm[Fm]))
      }
      dispose() {
        for (const Hm of null !== (mm = this.systems) && void 0 !== mm ? mm : []) {
          var mm;
          Hm.dispose()
        }
        this.systems = null, this.state.stop()
      }
      create(mm, Hm) {
        return this.systems = YR.map((Um => {
          let {
            rgba: [dm, xm, Am, Dm],
            share: Bm
          } = Um;
          const Pm = {
            texture: "square_particle",
            capacity: Math.ceil(this.tier.capacity * Bm),
            minLifeTime: OR[0] / wR,
            maxLifeTime: OR[1] / wR,
            minEmitPower: 1.3333333333333335,
            maxEmitPower: 1.3333333333333335,
            minSize: .16,
            maxSize: .36,
            emitRate: 0,
            gravity: [0, 0, 0],
            dir1: [-.5, -1, -.5],
            dir2: [GR, -1, GR],
            colorGradients: [{
              timeFraction: 0,
              minColor: [dm, xm, Am, 0]
            }, {
              timeFraction: .15,
              minColor: [dm, xm, Am, Dm]
            }, {
              timeFraction: .8,
              minColor: [dm, xm, Am, Dm]
            }, {
              timeFraction: 1,
              minColor: [dm, xm, Am, 0]
            }],
            blendMode: RB.d.Standard
          };
          return mm.createParticles(Pm, {
            pos: Hm,
            half: fR
          })
        })), this.systems
      }
    }
    const ml = {
      1: [0, 0, 1],
      2: [1, 0, 0],
      3: [0, 0, -1],
      4: [-1, 0, 0]
    };

    function Hl(mm) {
      const Hm = /\|rot(\d)/.exec(mm);
      return ml[Hm ? Number(Hm[1]) : 1]
    }
    var Ul = Um(462),
      dl = Um(66256);
    const xl = new Set(Ul.n);

    function Al(mm) {
      if (-2 !== mm.count) return null;
      const Hm = Ym(mm.item);
      return null !== Hm && xl.has(Hm) ? Hm : null
    }

    function Dl(mm) {
      const {
        width: Hm,
        height: Um
      } = (0, dl.b)(mm).hitBoxDimensions;
      return .55 / Math.max(Hm, Um)
    }

    function Bl(mm, Hm, Um) {
      if (!Um) return !1;
      const dm = mm[0] + .5 - Hm[0],
        xm = mm[1] + .5 - Hm[1],
        Am = mm[2] + .5 - Hm[2];
      return dm * dm + xm * xm + Am * Am <= 576
    }

    function Pl(mm, Hm) {
      return Math.atan2(mm[0], mm[2]) + Math.PI + Hm
    }

    function Ll(mm, Hm) {
      const Um = 2 * Math.PI;
      return (mm + Um * Hm / 1e4) % Um
    }
    class Fl {
      constructor(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.labels = mm, this.now = Hm, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = mm.subscribe((() => {
          this.sync()
        }))
      }
      onAfterRender(mm, Hm) {
        if (0 === this.farms.size) return;
        const Um = this.now(),
          dm = Number.isNaN(this.frameMs) ? 0 : Math.min(Um - this.frameMs, 100);
        this.frameMs = Um, Um - this.checkedMs >= 1e3 && (this.checkedMs = Um, this.check(mm, Hm));
        for (const xm of this.farms.values()) xm.shown && xm.running && null !== xm.model && dm > 0 && (xm.spin = Ll(xm.spin, dm), xm.model.setPose(xm.feet, Pl(xm.front, xm.spin)))
      }
      dispose() {
        this.unsubscribe();
        for (const mm of this.farms.values()) this.drop(mm);
        this.farms.clear()
      }
      sync() {
        const mm = new Set;
        for (const Hm of this.labels.list()) {
          const Um = Al(Hm);
          if (null === Um) continue;
          mm.add(Hm.key);
          const dm = this.farms.get(Hm.key);
          if ((null === dm || void 0 === dm ? void 0 : dm.mob) === Um) continue;
          dm && this.drop(dm);
          const [xm, Am, Dm] = Hm.pos;
          this.farms.set(Hm.key, {
            pos: Hm.pos,
            feet: [xm + .5, Am + 1, Dm + .5],
            mob: Um,
            model: null,
            shown: !1,
            running: !1,
            front: [0, 0, 1],
            spin: 0
          })
        }
        for (const [Hm, Um] of this.farms) mm.has(Hm) || (this.drop(Um), this.farms.delete(Hm));
        this.checkedMs = -1 / 0
      }
      check(mm, Hm) {
        for (const Um of this.farms.values()) {
          const [dm, xm, Am] = Um.pos, Dm = ak(mm, Um.pos);
          null !== Dm && MU(Dm) === Em && Bl(Um.pos, Hm, "Air" === ak(mm, [dm, xm + 1, Am])) ? (Um.running = Dm.endsWith("|Running"), Um.front = Hl(Dm), null === Um.model && (Um.model = mm.createMobModel(Um.mob, Dl(Um.mob)), null === Um.model) || (Um.model.setPose(Um.feet, Pl(Um.front, Um.spin)), Um.shown || (Um.model.setVisible(!0), Um.shown = !0))) : (Um.shown && null !== Um.model && Um.model.setVisible(!1), Um.shown = !1)
        }
      }
      drop(mm) {
        var Hm;
        null === (Hm = mm.model) || void 0 === Hm || Hm.dispose(), mm.model = null, mm.shown = !1
      }
    }
    class hl {
      constructor() {
        this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
      }
      onBeams(mm) {
        var Hm;
        this.island = mm.baf2ColIsland, this.islandSite = (Hm = mm.baf2ColSite) && 8 === Hm.length ? {
          spawnXZ: [Hm[0], Hm[1]],
          coreXZ: [Hm[2], Hm[3]],
          minXZ: [Hm[4], Hm[5]],
          maxXZ: [Hm[6], Hm[7]]
        } : null, this.views = mm.baf2ColList.map((mm => ({
          entry: hH(mm)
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
        var Hm;
        return null === (Hm = this.views.find((Hm => {
          let {
            entry: Um
          } = Hm;
          return Um.focus[0] === mm[0] && Um.focus[1] === mm[1] + 1 && Um.focus[2] === mm[2]
        }))) || void 0 === Hm ? void 0 : Hm.entry
      }
      getStatus() {
        return this.status
      }
      version() {
        return this.beamsVersion
      }
      lookLine(mm, Hm) {
        return IP(this.entries(), mm, Hm)
      }
      lookSource() {
        return {
          handles: mm => dd(mm) >= 0 || xd(mm),
          line: (mm, Hm) => this.lookLine(mm, Hm),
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
    const bl = {
      positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((mm => mm / 2)),
      indices: [0, 4, 8, 12, 16, 20].flatMap((mm => [mm, mm + 1, mm + 2, mm, mm + 2, mm + 3]))
    };

    function al(mm, Hm, Um, dm, xm, Am, Dm) {
      let Bm = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      const Pm = Math.cos(Bm),
        Lm = Math.sin(Bm),
        Fm = mm.positions.length / 3,
        {
          positions: hm,
          indices: bm
        } = bl;
      for (let am = 0; am < hm.length; am += 3) {
        const Bm = hm[am] * xm,
          Fm = hm[am + 2] * Dm;
        mm.positions.push(Hm + Bm * Pm + Fm * Lm, Um + hm[am + 1] * Am, dm - Bm * Lm + Fm * Pm)
      }
      for (const am of bm) mm.indices.push(Fm + am)
    }

    function kl(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return Hm < 1 ? {
        rgb: mm,
        alpha: Hm
      } : {
        rgb: mm,
        alpha: 1,
        opaque: !0
      }
    }
    class Rl {
      constructor(mm, Hm) {
        this.style = mm, this.perSource = Hm, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
      }
      setSources(mm) {
        this.sources = mm, 0 === mm.length && (this.budget = 0)
      }
      Rb(mm, Hm, Um) {
        const dm = this.sources.length;
        if (0 !== dm) {
          var xm, Am;
          this.budget = Math.min(this.budget + (xm = dm, Am = this.perSource, Math.min(xm * Am, CP) * Hm), 2);
          for (let Hm = 0; Hm < dm && this.budget >= 1; Hm++) {
            const Hm = this.sources[this.cursor % dm];
            this.cursor = (this.cursor + 1) % dm;
            if (!(Math.max(Math.abs(Hm.x - Um[0]), Math.abs(Hm.y - Um[1]), Math.abs(Hm.z - Um[2])) > 32)) return this.puff(mm, Hm), void this.budget--
          }
        }
      }
      dispose() {
        var mm;
        null === (mm = this.particles) || void 0 === mm || mm.dispose(), this.particles = null, this.sources = []
      }
      puff(mm, Hm) {
        let {
          x: Um,
          y: dm,
          z: xm,
          h: Am,
          faces: Dm
        } = Hm;
        const Bm = function(mm, Hm, Um, dm, xm) {
            const [Am, Dm, Bm] = xm[Math.floor(Math.random() * xm.length)], Pm = .04, Lm = (mm, Hm, Um) => mm > 0 ? Hm + Um + Pm : mm < 0 ? Hm - Pm : Hm + .1, Fm = (mm, Hm, Um) => mm > 0 ? Hm + Um + Pm : mm < 0 ? Hm - Pm : Hm + Um - .1, hm = [Lm(Am, mm, 1), Lm(Dm, Hm, dm), Lm(Bm, Um, 1)], bm = [Fm(Am, mm, 1), Fm(Dm, Hm, dm), Fm(Bm, Um, 1)];
            return {
              pos: [(hm[0] + bm[0]) / 2, (hm[1] + bm[1]) / 2, (hm[2] + bm[2]) / 2],
              half: [(bm[0] - hm[0]) / 2, (bm[1] - hm[1]) / 2, (bm[2] - hm[2]) / 2],
              out: [Am, Dm, Bm]
            }
          }(Um, dm, xm, Am, Dm),
          {
            style: Pm
          } = this,
          Lm = this.particles ??= mm.createParticles(FR(Pm, Math.ceil(Pm.count * CP * Pm.life[1]) + 4), Bm);
        Lm.moveTo(Bm.pos, Bm.half);
        const [Fm, hm, bm] = Bm.out, am = Pm.spread;
        Lm.setDirections([Fm - am, .6 + hm, bm - am], [Fm + am, 1 + hm, bm + am]), Lm.emit(Pm.count)
      }
    }
    const ll = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0]
    ];
    class Il {
      constructor() {
        this.green = new Rl(oP.green, jP), this.pink = new Rl(oP.pink, ZP), this.colliders = [], this.lastMs = 0
      }
      setSources(mm) {
        this.colliders = mm;
        const Hm = [],
          Um = [];
        for (const dm of mm) {
          const [mm, xm, Am] = dm.focus;
          Hm.push({
            x: mm,
            y: xm - 1,
            z: Am,
            h: 2,
            faces: ll
          });
          for (let Hm = 0; Hm < 4; Hm++) {
            if (!dm.live[Hm]) continue;
            const [mm, xm, Am] = Bd(dm.focus, Hm, wU.LASER_D), [Dm, , Bm] = Dd[Hm], Pm = ll.filter((mm => mm[0] !== Dm || mm[2] !== Bm || 0 !== mm[1]));
            Um.push({
              x: mm,
              y: xm,
              z: Am,
              h: 1,
              faces: Pm
            })
          }
        }
        this.green.setSources(Hm), this.pink.setSources(Um)
      }
      onAfterRender(mm) {
        const Hm = performance.now(),
          Um = 0 === this.lastMs ? 0 : Math.min(Hm - this.lastMs, 250) / 1e3;
        if (this.lastMs = Hm, 0 === this.colliders.length || !mm.particlesEnabled()) return;
        const dm = mm.getCameraPosition();
        this.green.Rb(mm, Um, dm), this.pink.Rb(mm, Um, dm)
      }
      dispose() {
        this.green.dispose(), this.pink.dispose(), this.colliders = []
      }
    }
    const Nl = 1.04,
      sl = kl([1, 120 / 255, 220 / 255]),
      pl = kl([1, .25, .25], .35);
    class Ml {
      constructor(mm) {
        this.store = mm, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new Il
      }
      onAfterRender(mm) {
        this.store.version() !== this.builtVersion && this.rebuild(mm);
        const Hm = performance.now();
        for (const Um of this.beams) {
          const dm = 1 + .35 * Math.sin(Hm / 700 * Math.PI * 2 + Um.phase);
          mm.setGameMesh(Um.mesh, {
            scale: [Um.alongX ? 1 : dm, dm, Um.alongX ? dm : 1]
          })
        }
        this.glow.onAfterRender(mm)
      }
      dispose(mm) {
        this.clear(mm), this.glow.dispose(), this.builtVersion = -1
      }
      rebuild(mm) {
        this.clear(mm), this.builtVersion = this.store.version();
        const Hm = [];
        for (const {
            entry: Um
          }
          of this.store.colliders()) Um.on && Um.live.some(Boolean) && (this.addBeams(mm, Um), Hm.push(Um)), Um.blockers.length > 0 && this.addMarkers(mm, Um);
        this.glow.setSources(Hm)
      }
      addBeams(mm, Hm) {
        const [Um, dm, xm] = Hm.focus, Am = tP - .25, Dm = (.25 + tP) / 2;
        for (let Bm = 0; Bm < 4; Bm++) {
          if (!Hm.live[Bm]) continue;
          const [Pm, , Lm] = Dd[Bm], Fm = 0 !== Pm, hm = {
            positions: [],
            indices: []
          };
          al(hm, 0, 0, 0, Fm ? Am : .2, .2, Fm ? .2 : Am);
          const bm = [Um + .5 + Pm * Dm, dm + .5, xm + .5 + Lm * Dm],
            am = mm.createGameMesh(hm, sl, bm);
          this.meshes.push(am), this.beams.push({
            mesh: am,
            alongX: Fm,
            phase: Bm * Math.PI / 2
          })
        }
      }
      addMarkers(mm, Hm) {
        const Um = Hm.blockers[0],
          dm = {
            positions: [],
            indices: []
          };
        for (const [xm, Am, Dm] of Hm.blockers) al(dm, xm - Um[0] + .5, Am - Um[1] + .5, Dm - Um[2] + .5, Nl, Nl, Nl);
        this.meshes.push(mm.createGameMesh(dm, pl, Um))
      }
      clear(mm) {
        for (const Hm of this.meshes) mm.disposeGameMesh(Hm);
        this.meshes = [], this.beams = []
      }
    }
    const Kl = [.56, .83, 1],
      Ql = [1, .73, .08],
      ql = [1, .25, .25],
      cl = [.85, .85, .85],
      vl = [.3, .45, .6];

    function Xl(mm, Hm, Um, dm) {
      let xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
        Am = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
      const Dm = xm / 2,
        Bm = xm + Am;
      for (const Pm of [-Dm, Dm])
        for (const xm of [-Dm, Dm]) al(mm, Hm, Um + Pm, dm + xm, Bm, Am, Am), al(mm, Hm + Pm, Um, dm + xm, Am, Bm, Am), al(mm, Hm + Pm, Um + xm, dm, Am, Am, Bm)
    }

    function tl(mm) {
      return Hm => mm.isBlockInLoadedChunk(Hm[0], Hm[1], Hm[2]) && 0 === mm.getBlockId(Hm[0], Hm[1], Hm[2])
    }

    function jl(mm) {
      return mm.map((mm => {
        let {
          free: Hm,
          blocked: Um,
          gaps: dm,
          supports: xm
        } = mm;
        return `${Hm.join(";")}|${Um.join(";")}|${dm.join(";")}|${xm.join(";")}`
      })).join("/")
    }

    function Zl(mm, Hm, Um) {
      let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
        xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
      const Am = Hm[0],
        Dm = {
          positions: [],
          indices: []
        };
      for (const [Bm, Pm, Lm] of Hm) Xl(Dm, Bm - Am[0] + .5, Pm - Am[1] + .5, Lm - Am[2] + .5, dm, xm);
      return mm.createGameMesh(Dm, Um, Am)
    }
    class Cl {
      constructor(mm) {
        this.store = mm, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(mm, Hm, Um) {
        var dm;
        const xm = null === (dm = mm.uE(Hm)) || void 0 === dm ? void 0 : dm.name;
        if (xm !== iU && xm !== YU) return void("" !== this.shownKey && this.show(mm, "", []));
        const Am = performance.now();
        if (Am - this.lastCheckMs >= 200 && (this.lastCheckMs = Am, xm === iU ? this.check(mm, Um) : this.preview(mm, Um)), this.pulses.length > 0) {
          const Hm = 1 + .12 * Math.sin(Am / 1e3 * 1.25 * Math.PI * 2),
            Um = [Hm, Hm, Hm];
          for (const dm of this.pulses) mm.setGameMesh(dm, {
            scale: Um
          })
        }
      }
      dispose(mm) {
        this.clear(mm), this.shownKey = ""
      }
      check(mm, Hm) {
        const Um = tl(mm),
          dm = [];
        for (const {
            entry: Am
          }
          of this.store.colliders()) {
          Am.focus.every(((mm, Um) => Math.abs(mm + .5 - Hm[Um]) <= wU.GHOST_REACH)) && dm.push(XP(Am, Um))
        }
        const xm = jl(dm);
        xm !== this.shownKey && this.show(mm, xm, dm)
      }
      preview(mm, Hm) {
        const Um = mm.getTargetedBlock(),
          dm = Um ? [Um.bC[0], Um.bC[1], Um.bC[2]] : null,
          xm = null !== dm && dm.every(((mm, Um) => Math.abs(mm + .5 - Hm[Um]) <= 8)),
          Am = this.store.site(),
          Dm = xm && Am ? function(mm, Hm, Um) {
            const dm = Ad(mm);
            if (!dm.every(Hm)) return null;
            const xm = Fd(mm, Um);
            return {
              column: dm,
              spots: XP({
                focus: dm[1],
                lasers: [!1, !1, !1, !1],
                open: xm,
                live: [!1, !1, !1, !1],
                on: !1,
                state: "noLasers",
                blockers: []
              }, Hm),
              fits: xm.filter(Boolean).length >= wU.MIN_SPOTS
            }
          }(dm, tl(mm), Am) : null,
          Bm = Dm ? [Dm.spots] : [],
          Pm = Dm ? `preview ${dm.join(",")}|${Dm.fits}|${jl(Bm)}` : "";
        var Lm, Fm;
        Pm !== this.shownKey && this.show(mm, Pm, Bm, null !== (Lm = null === Dm || void 0 === Dm ? void 0 : Dm.column) && void 0 !== Lm ? Lm : [], null === (Fm = null === Dm || void 0 === Dm ? void 0 : Dm.fits) || void 0 === Fm || Fm)
      }
      show(mm, Hm, Um) {
        let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          xm = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        this.clear(mm), this.shownKey = Hm, dm.length > 0 && this.meshes.push(Zl(mm, dm, kl(xm ? cl : ql)));
        for (const {
            free: Am,
            blocked: Dm,
            gaps: Bm,
            supports: Pm
          }
          of Um) {
          for (const [Hm, Um, dm] of Am) {
            const xm = {
              positions: [],
              indices: []
            };
            Xl(xm, 0, 0, 0);
            const Am = mm.createGameMesh(xm, kl(Kl), [Hm + .5, Um + .5, dm + .5]);
            this.meshes.push(Am), this.pulses.push(Am)
          }
          Dm.length > 0 && this.meshes.push(Zl(mm, Dm, kl(Ql))), Bm.length > 0 && this.meshes.push(Zl(mm, Bm, kl(ql), 1.06, .07)), Pm.length > 0 && this.meshes.push(Zl(mm, Pm, kl(vl)))
        }
      }
      clear(mm) {
        for (const Hm of this.meshes) mm.disposeGameMesh(Hm);
        this.meshes = [], this.pulses = []
      }
    }
    class nl {
      constructor() {
        this.stored = new Map, this.held = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
      }
      apply(mm) {
        if (!mm.baf2TermOpen) return !1;
        mm.baf2TermReset && (this.stored.clear(), this.pending = []);
        for (const [Hm, Um] of mm.baf2TermItems) Um > 0 ? this.stored.set(Hm, Um) : this.stored.delete(Hm);
        if (mm.baf2TermHeld && (this.held = new Map(mm.baf2TermHeld)), this.pending = this.pending.filter((Hm => Hm.seq > mm.baf2TermAcked)), this.silos = mm.baf2TermSilos, this.readOnly = mm.baf2TermReadOnly, this.pocket = !0 === mm.baf2TermPocket, mm.baf2TermReset) this.resort();
        else {
          const mm = new Set(this.order);
          for (const Hm of this.stored.keys()) mm.has(Hm) || this.order.push(Hm)
        }
        return this.changed(), !0
      }
      resort() {
        this.order = [...this.stored.keys()].sort(((mm, Hm) => this.amount(Hm) - this.amount(mm) || mm.localeCompare(Hm))), this.changed()
      }
      take(mm, Hm) {
        const Um = PH(mm, this.amount(Hm));
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: Hm,
          amount: Um,
          put: !1
        }), this.recents = [Hm, ...this.recents.filter((mm => mm !== Hm))].slice(0, 6), this.changed(), {
          baf2TerminalAction: "takeOut",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: mm,
          baf2TerminalItem: Hm
        }
      }
      put(mm, Hm) {
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: Hm,
          amount: PH(mm, this.heldAmount(Hm)),
          put: !0
        }), this.changed(), {
          baf2TerminalAction: "put",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: mm,
          baf2TerminalItem: Hm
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
        var Hm;
        let Um = null !== (Hm = this.stored.get(mm)) && void 0 !== Hm ? Hm : 0;
        for (const dm of this.pending) dm.item === mm && (Um += dm.put ? dm.amount : -dm.amount);
        return Math.max(0, Um)
      }
      heldAmount(mm) {
        var Hm;
        let Um = null !== (Hm = this.held.get(mm)) && void 0 !== Hm ? Hm : 0;
        for (const dm of this.pending) dm.put && dm.item === mm && (Um -= dm.amount);
        return Math.max(0, Um)
      }
      heldItems() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this.order.filter((Hm => Hm === mm || this.heldAmount(Hm) > 0))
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
    var ol = Um(66259);
    const zl = {
      isBlock: mm => void 0 !== tm.k[mm],
      harvestType: mm => {
        var Hm;
        return null === (Hm = tm.k[mm]) || void 0 === Hm ? void 0 : Hm.harvestType
      },
      harvestLevel: mm => {
        var Hm;
        return null === (Hm = tm.k[mm]) || void 0 === Hm ? void 0 : Hm.harvestLevel
      },
      dropsNothing: mm => {
        var Hm;
        return null === (null === (Hm = tm.k[mm]) || void 0 === Hm ? void 0 : Hm.drops)
      },
      displayName: mm => {
        var Hm;
        return null === (Hm = CD.e[mm]) || void 0 === Hm ? void 0 : Hm.displayName
      },
      description: mm => {
        var Hm;
        return null === (Hm = CD.e[mm]) || void 0 === Hm ? void 0 : Hm.description
      },
      harvests: mm => {
        var Hm;
        return null === (Hm = CD.e[mm]) || void 0 === Hm ? void 0 : Hm.harvests
      },
      level: mm => {
        var Hm;
        return null === (Hm = CD.e[mm]) || void 0 === Hm ? void 0 : Hm.level
      }
    };

    function Jl(mm, Hm, Um) {
      return function(mm, Hm, Um, dm) {
        var xm, Am;
        const Dm = Hm.split("|")[0],
          Bm = mm.isBlock(Hm) ? Hm : mm.isBlock(Dm) ? Dm : null;
        if (null === Bm || "rock" !== mm.harvestType(Bm) || mm.dropsNothing(Bm) && !Xd.has(Dm)) return null;
        const Pm = Um && "rock" === mm.harvests(Um) ? null !== (xm = mm.level(Um)) && void 0 !== xm ? xm : 0 : null,
          Lm = null !== (Am = null !== dm && void 0 !== dm ? dm : mm.harvestLevel(Bm)) && void 0 !== Am ? Am : 0;
        return (null !== Pm ? Lm <= Pm : 0 === mm.harvestLevel(Bm)) ? null : Nd(mm, Lm)
      }(zl, mm, Hm, Um)
    }

    function ul(mm, Hm) {
      return function(mm, Hm, Um) {
        if (Hm === Id[0]) return [(0, ym.Uc)({
          translationKey: "buildAFactory2Game:toolNeededAny"
        }, ym.q.whiteUiText)];
        const dm = Um.split("|")[0],
          xm = mm.isBlock(dm) ? mm.displayName(dm) : void 0,
          Am = "string" === typeof xm ? xm : xm && "translationKey" in xm ? `$t(${xm.translationKey})` : dm;
        return [(0, ym.Uc)({
          translationKey: "buildAFactory2Game:toolNeeded",
          params: {
            block: Am
          }
        }, ym.q.whiteUiText), (0, ym.Uc)({
          translationKey: `item:${(0,ym.fd)(Hm)}`
        }, ym.q.yellowUiText)]
      }(zl, mm, Hm)
    }
    const Tl = "buildAFactory2Game:";
    const el = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Sl(mm) {
      return mm.endsWith(" Ore")
    }
    const rl = {
        mode: null,
        detail: null,
        next: null,
        nextState: null
      },
      gl = [],
      yl = {
        info: null,
        visible: !1,
        tool: null,
        live: null,
        wrench: rl,
        plan: null,
        atomic: gl
      },
      El = "buildAFactory2Game:",
      Vl = new Set(["Splitter", "Sorting Gate"]),
      Wl = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
    class Ol {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
          Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
        this.live = mm, this.planAt = Hm, this.tierOf = Um, this.XP = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.held = null, this.express = !1, this.crouching = !1, this.tier = null, this.snapshot = yl, this.rowsByKey = new Map, this.byRootId = new Map, this.listeners = new Set, this.livePos = [NaN, NaN, NaN], this.liveVersion = -1, this.targetsLive = !1, this.planPos = "", this.planMs = -1 / 0, this.plan = null
      }
      onAfterRender(mm, Hm, Um) {
        var dm, xm, Am;
        let Dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const Bm = null !== (dm = null === (xm = mm.uE(Hm)) || void 0 === xm ? void 0 : xm.name) && void 0 !== dm ? dm : null,
          Pm = mm.isPlayerCrouching(Hm),
          Lm = 0 === Um ? null : this.resolve(mm, Um),
          Fm = null !== Lm && null !== Dm && Vl.has(Lm.rootName) && function(mm, Hm) {
            return Wl.some((Um => {
              let [dm, xm] = Um;
              const Am = mm.getBlockId(Hm[0] + dm, Hm[1], Hm[2] + xm);
              return 0 !== Am && "Express Belt" === mm.getMetaInfo(Am).rootName
            }))
          }(mm, Dm),
          hm = this.updatePlan(0 === Um ? null : Dm),
          bm = this.tierOf(),
          am = null === Dm ? null : (0, ol.c)(Um),
          km = null !== am && null !== Dm && (0, ol.g)(function(mm) {
            return (Hm, Um, dm) => mm.getBlockId(Hm, Um, dm)
          }(mm), Dm[0], Dm[1], Dm[2], am),
          Rm = this.readAfloat(mm, Um, Dm);
        if (Um === this.XP && km === this.missesMaker && Rm === this.afloat && Bm === this.held && Pm === this.crouching && Fm === this.express && bm === this.tier && !hm && (!this.targetsLive || !this.liveMoved(Dm))) return;
        this.XP = Um, this.missesMaker = km, this.afloat = Rm, this.held = Bm, this.crouching = Pm, this.express = Fm;
        const lm = Fm && Lm ? function(mm) {
          if (null === mm.info) return null;
          return mm.express ??= {
            ...mm.info,
            detail: `${El}lookKeepsUpExpress`,
            detailItem: null
          }, mm.express
        }(Lm) : null !== Lm && km && null !== am ? this.besideMaker(Lm, Um, am) : null !== Lm && Rm ? this.hanging(Lm) : null !== (Am = null === Lm || void 0 === Lm ? void 0 : Lm.info) && void 0 !== Am ? Am : null;
        this.tier = bm;
        const Im = Lm && lm ? function(mm, Hm) {
          var Um, dm;
          const xm = tm.k[mm];
          if (!mm.endsWith(" Ore") || "rock" !== (null === xm || void 0 === xm ? void 0 : xm.harvestType) || 0 === xm.harvestLevel) return null;
          const Am = null !== (Um = xm.harvestLevel) && void 0 !== Um ? Um : 0,
            Dm = Hm ? CD.e[Hm] : void 0;
          if ("rock" === (null === Dm || void 0 === Dm ? void 0 : Dm.harvests) && (null !== (dm = Dm.level) && void 0 !== dm ? dm : 0) >= Am) return null;
          const Bm = (Pm = Am, Nd(zl, Pm));
          var Pm;
          if (null === Bm) return null;
          const Lm = (0, Vx.b)(Bm),
            Fm = /^[AEIOU]/.test(Bm) ? "An" : "";
          if ("rock" === (null === Dm || void 0 === Dm ? void 0 : Dm.harvests) && Hm) return {
            key: `${El}lookToolTooWeak${Fm}`,
            held: (0, Vx.b)(Hm),
            needed: Lm
          };
          return {
            key: Bm === Id[0] ? `${El}lookNeedAnyPickaxe` : `${El}lookNeedPickaxe${Fm}`,
            held: null,
            needed: Lm
          }
        }(Lm.rootName, Bm) : null;
        this.targetsLive = !0 === (null === Lm || void 0 === Lm ? void 0 : Lm.live) && null !== Dm;
        let Nm = null;
        this.targetsLive && Lm && Dm && this.live && (this.livePos[0] = Dm[0], this.livePos[1] = Dm[1], this.livePos[2] = Dm[2], this.liveVersion = this.live.version(), Nm = this.live.line(Lm.rootName, Dm));
        const sm = null === lm ? rl : function(mm, Hm, Um) {
            const dm = function(mm, Hm, Um) {
              const dm = QU(mm);
              if (null === dm) return null;
              const xm = `${Tl}lookPortMode_${dm}`,
                Am = Zd(Hm);
              if (Am && Um) return {
                mode: null,
                detail: xm,
                next: `${Tl}lookWrenchPickUp`,
                nextState: null
              };
              const Dm = qU(mm),
                Bm = null === Dm ? null : QU(Dm);
              return null === Bm ? {
                mode: null,
                detail: xm,
                next: null,
                nextState: null
              } : {
                mode: null,
                detail: xm,
                next: Am ? `${Tl}lookWrenchNext` : `${Tl}lookPortWrench`,
                nextState: `${Tl}lookPortState_${Bm}`
              }
            }(mm, Hm, Um);
            if (null !== dm) return dm;
            const xm = Vd(mm, Hm, Um);
            return null === xm.mode && null === xm.next ? rl : xm
          }(mm.blockIdToBlockName(Um), Bm, Pm),
          pm = this.plan,
          Mm = Lm && lm ? this.rowsOf(Lm.rootName, bm) : gl,
          Km = this.snapshot;
        if (!(null === lm ? !Km.visible : Km.visible && lm === Km.info && (Qm = Im, qm = Km.tool, Qm === qm || null !== Qm && null !== qm && Qm.key === qm.key && Qm.held === qm.held && Qm.needed === qm.needed) && function(mm, Hm) {
            return mm === Hm || null !== mm && null !== Hm && mm.key === Hm.key && JSON.stringify([mm.params, mm.keys]) === JSON.stringify([Hm.params, Hm.keys])
          }(Nm, Km.live) && function(mm, Hm) {
            return mm.mode === Hm.mode && mm.detail === Hm.detail && mm.next === Hm.next && mm.nextState === Hm.nextState
          }(sm, Km.wrench) && qk(pm, Km.plan) && Mm === Km.atomic)) {
          var Qm, qm;
          this.snapshot = null === lm ? {
            ...Km,
            visible: !1
          } : {
            info: lm,
            visible: !0,
            tool: Im,
            live: Nm,
            wrench: sm,
            plan: pm,
            atomic: Mm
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
        this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = yl, this.XP = 0, this.held = null, this.express = !1, this.crouching = !1, this.targetsLive = !1, this.plan = null, this.planPos = ""
      }
      readAfloat(mm, Hm, Um) {
        if (null === Um || 0 === Hm || !Bm() || !Sl(this.resolve(mm, Hm).rootName)) return !1;
        const dm = `${Um[0]},${Um[1]},${Um[2]},${Hm}`,
          xm = performance.now();
        return dm === this.afloatKey && xm - this.afloatAt < fl ? this.afloat : (this.afloatKey = dm, this.afloatAt = xm, function(mm, Hm) {
          for (const [Um, dm, xm] of el) {
            const Am = Hm(mm[0] + Um, mm[1] + dm, mm[2] + xm);
            if (void 0 === Am || null !== Am && !Sl(Am)) return !1
          }
          return !0
        }(Um, ((Hm, Um, dm) => function(mm, Hm, Um, dm) {
          if (!mm.isBlockInLoadedChunk(Hm, Um, dm)) return;
          const xm = mm.getBlockId(Hm, Um, dm);
          return 0 === xm ? null : mm.getMetaInfo(xm).rootName
        }(mm, Hm, Um, dm))))
      }
      liveMoved(mm) {
        var Hm;
        const {
          livePos: Um
        } = this;
        return null === mm || mm[0] !== Um[0] || mm[1] !== Um[1] || mm[2] !== Um[2] || (null === (Hm = this.live) || void 0 === Hm ? void 0 : Hm.version()) !== this.liveVersion
      }
      updatePlan(mm) {
        const Hm = null === mm ? "" : mm.join(","),
          Um = performance.now();
        if (Hm === this.planPos && Um - this.planMs < 250) return !1;
        this.planPos = Hm, this.planMs = Um;
        const dm = null === mm ? null : this.planAt([mm[0], mm[1], mm[2]]),
          xm = !qk(dm, this.plan);
        return this.plan = dm, xm
      }
      besideMaker(mm, Hm, Um) {
        let {
          info: dm
        } = mm;
        if (null === dm) return null;
        let xm = this.besideMakerById.get(Hm);
        if (void 0 === xm) {
          const mm = "cryo" === Um ? "lookPipeMixerSide" : "lookPipeCondenserSide";
          xm = {
            ...dm,
            detail: `${El}${mm}`,
            detailItem: null
          }, this.besideMakerById.set(Hm, xm)
        }
        return xm
      }
      hanging(mm) {
        let {
          info: Hm,
          rootName: Um
        } = mm;
        if (null === Hm) return null;
        let dm = this.afloatByRoot.get(Um);
        return void 0 === dm && (dm = {
          ...Hm,
          detail: `${El}lookOreAfloat`,
          detailItem: null
        }, this.afloatByRoot.set(Um, dm)), dm
      }
      rowsOf(mm, Hm) {
        if (null === Hm) return gl;
        const Um = `${mm}|${Hm}`;
        let dm = this.rowsByKey.get(Um);
        if (void 0 === dm) {
          const xm = function(mm, Hm) {
            var Um;
            if (!(mm in qH)) return [];
            const dm = null !== (Um = cH[mm]) && void 0 !== Um ? Um : [],
              xm = new Map;
            for (const Dm of XA(mm, Hm))
              if ((dm.includes(Dm) || vA(Dm.output) && qA(Dm.output) > xH(mm)) && qA(Dm.output) <= Hm) {
                var Am;
                const mm = null !== (Am = xm.get(Dm.output)) && void 0 !== Am ? Am : [];
                mm.push(Dm.input), xm.set(Dm.output, mm)
              } return jA([...xm], (mm => {
              let [Hm] = mm;
              return -qA(Hm)
            })).map((mm => {
              let [Hm, Um] = mm;
              return {
                output: Hm,
                inputs: Um
              }
            }))
          }(mm, Hm);
          dm = xm.length > 0 ? xm : gl, this.rowsByKey.set(Um, dm)
        }
        return dm
      }
      resolve(mm, Hm) {
        const {
          rootId: Um,
          rootName: dm
        } = mm.getMetaInfo(Hm), xm = (0, AU.i)(dm) ? Hm : Um;
        let Am = this.byRootId.get(xm);
        const Dm = Bm();
        if (void 0 === Am || Am.nuclear !== Dm) {
          var Pm;
          const Um = function(mm) {
            return cd(zl, mm, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mm)
          }(dm, mm.blockIdToBlockName(Hm));
          Am = {
            info: Um,
            rootName: dm,
            live: null !== Um && !0 === (null === (Pm = this.live) || void 0 === Pm ? void 0 : Pm.handles(dm)),
            nuclear: Dm
          }, this.byRootId.set(xm, Am)
        }
        return Am
      }
    }
    const fl = 500;
    var Gl = Um(7279);
    const wl = (0, dm.memo)((function(mm) {
        var Hm, Um;
        let {
          store: xm
        } = mm;
        const {
          t: Am
        } = (0, lx.I)(), [Dm, Bm] = (0, dm.useState)(null), {
          top: Pm
        } = (0, Gl.T)(Dm), [Lm, Fm] = (0, dm.useState)((() => xm.get()));
        (0, dm.useEffect)((() => (Fm(xm.get()), xm.subscribe((() => {
          Fm(xm.get())
        })))), [xm]);
        const hm = null !== Lm.info;
        (0, dm.useEffect)((() => {
          if (null === Pm || !hm) return;
          const mm = document.documentElement;
          return mm.style.setProperty("--baf2-look-target-top", `${Pm}px`), () => {
            mm.style.removeProperty("--baf2-look-target-top")
          }
        }), [Pm, hm]);
        const {
          isTouchScreen: bm
        } = (0, Bx.l)(["isTouchScreen"]), am = (0, Lx.n)().length > 0, {
          info: km,
          tool: Rm,
          live: lm,
          wrench: Im,
          atomic: Nm
        } = Lm, sm = Lm.visible && !am;
        if (null === km) return null;
        const pm = null !== Im.detail ? Am(Im.detail) : null !== (Hm = Lm.plan) && void 0 !== Hm && Hm.ctrl ? Am("buildAFactory2Game:lookPlanCtrl") : null !== km.detail ? Am(km.detail, null === km.detailItem ? void 0 : {
          item: Am(km.detailItem)
        }) : null;
        return (0, hA.jsxs)("div", {
          ref: Bm,
          className: bx()("Baf2LookTarget", {
            Visible: sm
          }),
          style: null === Pm ? void 0 : {
            top: Pm
          },
          "aria-hidden": !sm,
          children: [(0, hA.jsx)("div", {
            className: "Baf2LookTargetName SmallTextBold",
            children: Am(km.name)
          }), null !== Lm.plan && (0, hA.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Am(Lm.plan.key, {
              kind: Am(Lm.plan.kindKey),
              w: String(Lm.plan.w),
              h: String(Lm.plan.h),
              d: String(Lm.plan.d),
              count: String(Lm.plan.count)
            })
          }), void 0 !== (null === (Um = Lm.plan) || void 0 === Um ? void 0 : Um.why) && (0, hA.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: Am(Lm.plan.why)
          }), null !== Im.mode && (0, hA.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Am(Im.mode)
          }), null !== Rm ? (0, hA.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: Am(Rm.key, {
              item: Am(Rm.needed),
              held: null === Rm.held ? "" : Am(Rm.held)
            })
          }) : null !== lm ? (0, hA.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Am(lm.key, zP(Am, lm))
          }) : null !== pm && (0, hA.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: pm
          }), Nm.length > 0 && (0, hA.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Am("buildAFactory2Game:lookAtomicRecipes", {
              list: Nm.map((mm => {
                let {
                  output: Hm,
                  inputs: Um
                } = mm;
                const dm = Um.length > 1 ? ` ${Am("buildAFactory2Game:recipeMore",{count:String(Um.length-1)})}` : "";
                return `${Am((0,Vx.b)(Um[0]))}${dm} \u2192 ${Am((0,Vx.b)(Hm))}`
              })).join(", ")
            })
          }), null !== Im.next && (0, hA.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Am(Im.next, {
              state: null === Im.nextState ? "" : Am(Im.nextState),
              use: Am(bm ? "buildAFactory2Game:lookUse_touch" : "buildAFactory2Game:lookUse_mouse")
            })
          })]
        })
      })),
      Yl = [],
      il = [
        [0, -1, 0]
      ];

    function mI(mm) {
      const Hm = [mm];
      for (let Um = 1; Um <= 4; Um++) Um > 1 && Hm.push(`${mm}|meta|rot${Um}`), Hm.push(`${mm}|meta|rot${Um}|Running`);
      return Hm
    }

    function HI(mm, Hm) {
      return [Math.floor(mm[0] / Hm), Math.floor(mm[1] / Hm), Math.floor(mm[2] / Hm)]
    }

    function UI(mm, Hm, Um) {
      return `${mm},${Hm},${Um}`
    }

    function dI(mm) {
      const Hm = mm.split("|")[0];
      if (!mU(Hm)) return Yl;
      const Um = qH[Hm];
      if (VH(Um)) return il;
      const dm = Hl(mm);
      return WH(Um) ? [
        [-dm[0], -dm[1], -dm[2]]
      ] : ax(Um) ? function(mm, Hm) {
        const Um = mm[0] - 2 * Hm[0],
          dm = mm[2] - 2 * Hm[2],
          xm = [];
        for (let Am = -1; Am <= 1; Am++)
          for (let Hm = -1; Hm <= 1; Hm++) xm.push([Um + Am, mm[1], dm + Hm]);
        return xm
      }([0, 0, 0], dm) : Yl
    }
    const xI = [.5, .5, .5],
      AI = [.2, .8, .3],
      DI = [.45, 1, .5];
    class BI {
      constructor() {
        this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
      }
      index(mm) {
        this.indexed = !0;
        for (const Hm of NH)
          for (const Um of mI(Hm)) {
            const Hm = mm.blockNameToBlockId(Um, !0),
              dm = dI(Um);
            null !== Hm && dm.length > 0 && (this.offsetsList.push(dm), this.offsetsIndexById[Hm] = this.offsetsList.length)
          }
      }
      onAfterRender(mm, Hm) {
        this.indexed || this.index(mm);
        const Um = performance.now();
        if (Um - this.lastCheckMs < 100) return;
        this.lastCheckMs = Um, this.checks++;
        const dm = fa.h.Bb,
          [xm, Am, Dm] = HI(Hm, dm);
        let Bm = !1;
        const Pm = [];
        let Lm = 0;
        for (let Fm = xm - 2; Fm <= xm + 2; Fm++)
          for (let Hm = Am - 1; Hm <= Am + 1; Hm++)
            for (let xm = Dm - 2; xm <= Dm + 2; xm++) {
              const Am = Lm++,
                Dm = UI(Fm, Hm, xm),
                hm = mm.getChunkVersion(Fm, Hm, xm);
              let bm = this.chunks.get(Dm);
              null !== hm ? (bm || (bm = {
                checkedVersion: -1,
                scannedVersion: -1,
                scannedAt: -1 / 0,
                machines: [],
                cellChunks: [],
                seenAt: 0
              }, this.chunks.set(Dm, bm)), bm.seenAt = this.checks, bm.checkedVersion !== hm && (bm.checkedVersion = hm, Bm = !0), bm.scannedVersion !== hm && Um - bm.scannedAt >= 500 && Pm.push({
                slot: Am,
                entry: bm,
                origin: [Fm * dm, Hm * dm, xm * dm]
              })) : (Bm ||= void 0 !== bm, this.chunks.delete(Dm))
            }
        this.scanDue(mm, Pm) && (Bm = !0);
        for (const [Fm, hm] of this.chunks) hm.seenAt !== this.checks && (Bm ||= hm.machines.length > 0, this.chunks.delete(Fm));
        for (const Fm of this.chunks.values())
          for (const [Hm, Um, dm] of Fm.cellChunks)(Math.abs(Hm - xm) > 2 || Math.abs(Um - Am) > 1 || Math.abs(dm - Dm) > 2) && this.watchCellChunk(mm, Hm, Um, dm) && (Bm = !0);
        for (const [Fm, hm] of this.cellChunks) hm.seenAt !== this.checks && this.cellChunks.delete(Fm);
        Bm && this.refresh(mm)
      }
      dispose(mm) {
        this.clearMeshes(mm), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
      }
      scanDue(mm, Hm) {
        const Um = Math.max(Hm.findIndex((mm => {
          let {
            slot: Hm
          } = mm;
          return Hm >= this.scanFrom
        })), 0);
        let dm = 96;
        for (let xm = 0; xm < Hm.length; xm++) {
          const {
            slot: Am,
            entry: Dm,
            origin: Bm
          } = Hm[(Um + xm) % Hm.length];
          if (dm -= this.scan(mm, Dm, Bm), dm <= 0) {
            this.scanFrom = Am + 1;
            break
          }
        }
        return Hm.length > 0
      }
      scan(mm, Hm, Um) {
        let [dm, xm, Am] = Um;
        const Dm = fa.h.Bb,
          Bm = this.hits;
        Bm.length = 0;
        const Pm = mm.scanBlocks(dm, xm, Am, dm + Dm, xm + Dm, Am + Dm, this.offsetsIndexById, Bm),
          Lm = [];
        for (let Fm = 0; Fm < Bm.length; Fm += 4) Lm.push({
          pos: [Bm[Fm], Bm[Fm + 1], Bm[Fm + 2]],
          offsets: this.offsetsList[this.offsetsIndexById[Bm[Fm + 3]] - 1]
        });
        return Hm.machines = Lm, Hm.cellChunks = function(mm, Hm) {
          const Um = new Set,
            dm = [];
          for (const {
              pos: xm,
              offsets: Am
            }
            of mm)
            for (const [mm, Dm, Bm] of Am) {
              const Am = HI([xm[0] + mm, xm[1] + Dm, xm[2] + Bm], Hm),
                Pm = UI(...Am);
              Um.has(Pm) || (Um.add(Pm), dm.push(Am))
            }
          return dm
        }(Lm, Dm), Hm.scannedVersion = Hm.checkedVersion, Hm.scannedAt = performance.now(), Math.max(Pm, 1)
      }
      watchCellChunk(mm, Hm, Um, dm) {
        const xm = UI(Hm, Um, dm),
          Am = mm.getChunkVersion(Hm, Um, dm),
          Dm = this.cellChunks.get(xm);
        return null === Am ? this.cellChunks.delete(xm) : (null === Dm || void 0 === Dm ? void 0 : Dm.version) === Am ? (Dm.seenAt = this.checks, !1) : (this.cellChunks.set(xm, {
          version: Am,
          seenAt: this.checks
        }), !0)
      }
      refresh(mm) {
        const Hm = function(mm, Hm) {
            const Um = new Set,
              dm = [];
            for (const {
                pos: xm,
                offsets: Am
              }
              of mm)
              for (const [mm, Dm, Bm] of Am) {
                const Am = xm[0] + mm,
                  Pm = xm[1] + Dm,
                  Lm = xm[2] + Bm,
                  Fm = `${Am},${Pm},${Lm}`;
                Um.has(Fm) || (Um.add(Fm), Hm(Am, Pm, Lm) && dm.push([Am, Pm, Lm]))
              }
            return dm
          }([...this.chunks.values()].flatMap((mm => mm.machines)), ((Hm, Um, dm) => mm.isBlockInLoadedChunk(Hm, Um, dm) && 0 === mm.getBlockId(Hm, Um, dm))),
          Um = Hm.join(";");
        Um !== this.shownKey && (this.shownKey = Um, this.clearMeshes(mm), Hm.length > 0 && (this.meshes = [this.build(mm, Hm, !1), this.build(mm, Hm, !0)]))
      }
      build(mm, Hm, Um) {
        const dm = Hm[0],
          xm = [],
          Am = [];
        for (const [Dm, Bm, Pm] of Hm)(0, Ga.h)(xm, Am, [Dm - dm[0] + .5, Bm - dm[1] + .5, Pm - dm[2] + .5], xI, Um);
        return mm.createGameMesh({
          positions: xm,
          indices: Am
        }, {
          rgb: Um ? DI : AI,
          alpha: .4
        }, dm)
      }
      clearMeshes(mm) {
        for (const Hm of this.meshes) mm.disposeGameMesh(Hm);
        this.meshes = []
      }
    }
    const PI = 1 / .6,
      LI = 200,
      FI = {
        colours: [
          [127, 233, 255],
          [180, 140, 255]
        ],
        life: [.12, .22],
        size: [.12, .2],
        perBlock: 3
      },
      hI = {
        colours: [
          [120, 255, 150],
          [200, 255, 120]
        ],
        life: [.3, .5],
        size: [.25, .4],
        perBlock: 6
      },
      bI = 2 * Math.PI / 3;
    class aI {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : FI;
        this.style = mm, this.particles = null, this.points = new Float32Array(800), this.budget = LI, this.lastMs = 0
      }
      static blade() {
        return new aI(hI)
      }
      Jb(mm, Hm) {
        const Um = Math.min(Hm.arcStruck, Hm.arcPoints.length);
        this.draw(mm, [Hm.arcFrom, ...Hm.arcPoints], Hm.arcPoints.slice(0, Um))
      }
      onBlade(mm, Hm) {
        const [Um, dm, xm] = Hm.bladeCentre, [Am, Dm] = Hm.bladeFacing, Bm = Um - 1.5 * Am, Pm = xm - 1.5 * Dm, Lm = Math.atan2(Dm, Am), Fm = [];
        for (let hm = 0; hm <= 8; hm++) {
          const mm = Lm - bI / 2 + bI * hm / 8;
          Fm.push([Bm + 2.5 * Math.cos(mm), dm, Pm + 2.5 * Math.sin(mm)])
        }
        this.draw(mm, Fm, Hm.bladeStruck)
      }
      dispose() {
        var mm;
        null === (mm = this.particles) || void 0 === mm || mm.stop(), this.particles = null
      }
      draw(mm, Hm, Um) {
        if (!mm.particlesEnabled() || Hm.length < 2) return;
        const dm = performance.now();
        this.budget = Math.min(LI, this.budget + (dm - this.lastMs) / 1e3 * LI), this.lastMs = dm;
        const xm = [];
        let Am = 0,
          Dm = Hm[0];
        for (const Im of Hm.slice(1)) {
          const mm = Math.min(48, Math.round(Math.hypot(Im[0] - Dm[0], Im[1] - Dm[1], Im[2] - Dm[2]) * this.style.perBlock));
          xm.push([Dm, Im, mm]), Am += mm, Dm = Im
        }
        const Bm = Um.length;
        Am += 10 * Bm;
        const Pm = Am > this.budget ? this.budget / Am : 1;
        if (0 === Am || Pm * Am < 1) return;
        const Lm = Hm[0],
          [Fm, hm, bm] = Lm,
          am = this.points;
        let km = 0;
        const Rm = (mm, Hm, Um, dm) => {
          const xm = 4 * km;
          am[xm] = mm - Fm, am[xm + 1] = Hm - hm, am[xm + 2] = Um - bm, am[xm + 3] = dm, km++
        };
        xm.forEach(((mm, Hm) => {
          let [Um, dm, xm] = mm;
          const Am = Math.min(Math.floor(xm * Pm), LI - km),
            Dm = Math.hypot(dm[0] - Um[0], dm[1] - Um[1], dm[2] - Um[2]),
            Bm = 0 === Hm && Dm > 0 ? Math.min(.5, .1 * Dm) / Dm : 0;
          for (let Pm = 0; Pm < Am; Pm++) {
            const mm = Bm + (Pm + .5) / Am * (1 - Bm);
            Rm(Um[0] + (dm[0] - Um[0]) * mm, Um[1] + (dm[1] - Um[1]) * mm, Um[2] + (dm[2] - Um[2]) * mm, .15)
          }
        }));
        const lm = Math.floor(10 * Pm);
        for (let Im = 0; Im < Bm; Im++) {
          const [mm, Hm, dm] = Um[Im];
          for (let Um = 0; Um < lm && km < LI; Um++) Rm(mm, Hm, dm, 2.5)
        }
        this.budget -= km, this.particles ??= mm.createParticles(function(mm) {
          const [Hm, Um] = mm.colours;
          return {
            texture: "square_particle",
            capacity: 400,
            minLifeTime: mm.life[0] / PI,
            maxLifeTime: mm.life[1] / PI,
            minSize: mm.size[0],
            maxSize: mm.size[1],
            minEmitPower: 1,
            maxEmitPower: 1,
            emitRate: 0,
            colorGradients: [{
              timeFraction: 0,
              minColor: [Hm[0], Hm[1], Hm[2], 1],
              maxColor: [Um[0], Um[1], Um[2], 1]
            }, {
              timeFraction: 1,
              minColor: [Hm[0], Hm[1], Hm[2], 0],
              maxColor: [Um[0], Um[1], Um[2], 0]
            }],
            blendMode: RB.d.Add
          }
        }(this.style), {
          pos: Lm
        }), this.particles.emitPoints(Lm, am, km)
      }
    }
    const kI = new Set(["Sky Spring"]);

    function RI(mm, Hm, Um) {
      const dm = mm.split("|")[0];
      return "Air" !== Hm || Um || ! function(mm) {
        const Hm = mm.split("|")[0];
        return void 0 !== wH[Hm] || kI.has(Hm)
      }(dm) ? null : mm
    }
    class lI {
      constructor() {
        this.lastTapAt = -1 / 0
      }
      isNewPress(mm) {
        const Hm = mm - this.lastTapAt >= 300;
        return this.lastTapAt = mm, Hm
      }
    }
    class II {
      constructor() {
        this.presses = new lI, this.predicted = null
      }
      tap(mm, Hm) {
        const Um = this.presses.isNewPress(Hm);
        return Um && (this.predicted = {
          station: mm,
          at: Hm
        }), Um
      }
      consumeServerOpen(mm, Hm) {
        const Um = this.predicted;
        return !(null === Um || Um.station !== mm || Hm - Um.at > 2e3) && (this.predicted = null, !0)
      }
    }
    class NI {
      constructor() {
        this.thrustAt = -1 / 0
      }
      lit(mm, Hm) {
        return mm && (this.thrustAt = Hm), Hm - this.thrustAt < 200
      }
    }
    const sI = [.1, .05, .1],
      pI = {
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
        blendMode: RB.d.OneOne
      };
    class MI {
      constructor() {
        this.flames = new Map, this.lit = new Set, this.hold = new NI, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
      }
      Jb(mm, Hm) {
        for (const [Um, dm] of Hm.baf2JetFlames) mm.isLocalPlayer(Um) || (dm ? this.lit.add(Um) : this.lit.delete(Um))
      }
      onAfterRender(mm, Hm) {
        const Um = performance.now(),
          dm = this.hold.lit(this.selfThrusting(mm, Hm), Um);
        for (const [xm, Am] of this.flames)(xm === Hm ? dm : this.lit.has(xm)) || this.setEmitting(Am, !1), xm === Hm || mm.getPositionView(xm) ? !Am.emitting && Um - Am.offAt >= 1300 && (Am.particles.stop(), this.flames.delete(xm)) : (Am.particles.dispose(), this.flames.delete(xm), this.lit.delete(xm));
        dm && this.draw(mm, Hm, Hm);
        for (const xm of this.lit) this.draw(mm, Hm, xm)
      }
      dispose() {
        for (const mm of this.flames.values()) mm.particles.dispose();
        this.flames.clear(), this.lit.clear()
      }
      selfThrusting(mm, Hm) {
        var Um;
        const dm = mm.getLocalPlayerMovement();
        return !!dm && (null !== (xm = {
          option: null !== (Um = mm.getClientOption(Hm, "jumpHoldThrust")) && void 0 !== Um ? Um : null,
          jumping: dm.jumpHeld,
          onGround: dm.onGround,
          alive: mm.isAlive(Hm)
        }).option && xm.option.maxUpSpeed >= 0 && xm.jumping && !xm.onGround && xm.alive);
        var xm
      }
      draw(mm, Hm, Um) {
        var dm, xm;
        const Am = this.pos;
        if (!mm.readDrawnPosition(Um, Am)) return;
        const Dm = mm.readDrawnPosition(Hm, this.camera) ? this.camera : Am;
        if (!((Am[0] - Dm[0]) ** 2 + (Am[1] - Dm[1]) ** 2 + (Am[2] - Dm[2]) ** 2 < 1600) || !mm.particlesEnabled()) {
          const mm = this.flames.get(Um);
          return void(mm && this.setEmitting(mm, !1))
        }
        const Bm = null !== (dm = this.flames.get(Um)) && void 0 !== dm ? dm : this.create(mm, Um, Am),
          Pm = null !== (xm = mm.getDrawnHeading(Um)) && void 0 !== xm ? xm : 0,
          Lm = this.at;
        Lm[0] = Am[0] - .35 * Math.sin(Pm), Lm[1] = Am[1] + 1.05, Lm[2] = Am[2] - .35 * Math.cos(Pm), Bm.particles.moveTo(Lm), this.setEmitting(Bm, !0)
      }
      setEmitting(mm, Hm) {
        mm.emitting !== Hm && (mm.emitting = Hm, Hm || (mm.offAt = performance.now()), mm.particles.setEmitRate(Hm ? 60 : 0))
      }
      create(mm, Hm, Um) {
        const dm = {
          particles: mm.createParticles(pI, {
            pos: Um,
            half: sI
          }),
          emitting: !1,
          offAt: performance.now()
        };
        return this.flames.set(Hm, dm), dm
      }
    }

    function KI(mm) {
      return "Reactor Frame" === OU("reactor", mm)
    }

    function QI(mm) {
      return tU("reactor", mm) && !KI(mm) && (mm.startsWith("Reactor Glass") || mm.startsWith("Reactor Port"))
    }
    const qI = "baf2Goal";
    class cI {
      constructor() {
        this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [Kx.l.subscribe("setDirectionArrow", (mm => {
          let {
            id: Hm,
            position: Um
          } = mm;
          Hm === qI && (this.goal = Um, this.checkedAt = -1 / 0)
        })), Kx.l.subscribe("clearDirectionArrow", (mm => {
          let {
            id: Hm
          } = mm;
          null !== Hm && Hm !== qI || (this.goal = null, this.open = null)
        }))]
      }
      dispose() {
        for (const mm of this.subs) Kx.l.unsubscribe(mm)
      }
      sideOf(mm, Hm, Um, dm) {
        const xm = this.goal;
        if (!xm) return 0;
        Um - this.checkedAt > 1e3 && (this.checkedAt = Um, this.open = function(mm, Hm) {
          const [Um, dm, xm] = mm.map(Math.floor);
          if (!QI(Hm(Um, dm, xm))) return null;
          for (const [Am, Dm] of [
              [1, 0],
              [0, 1]
            ]) {
            const mm = Hm(Um + Am, dm, xm + Dm),
              Bm = Hm(Um - Am, dm, xm - Dm);
            if (KI(Bm) && QI(mm)) return [Am, 0, Dm];
            if (KI(mm) && QI(Bm)) return [0 - Am, 0, 0 - Dm]
          }
          return null
        }(xm, ((Hm, Um, dm) => mm.blockIdToBlockName(mm.getBlockId(Hm, Um, dm)))));
        const Am = this.open;
        if (!Am) return 0;
        const Dm = dm(xm);
        if (Math.abs(Dm.x - Hm.x) > .05 || Math.abs(Dm.y - Hm.y) > .05) return 0;
        const Bm = dm([xm[0] + Am[0], xm[1], xm[2] + Am[2]]).x - Dm.x;
        return Math.abs(Bm) < .3 ? 0 : Bm > 0 ? 1 : -1
      }
    }
    class vI {
      constructor() {
        this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), this.moved = new Map, this.sideLabels = new Map, this.labelOffsets = new WeakMap, this.side = new cI, this.project = null, this.api = null, this.anchors = new WeakMap, this.halfWidths = new WeakMap, this.labels = new Set, this.queued = !1, this.pk = !1, this.em = 12, this.refreshedAt = -1 / 0, this.tracker = null, this.hud = null, this.box = null, this.boxStale = !0, this.bars = null, this.barsStale = !0, this.toastEl = null, this.toast = null, this.onChange = () => {
          this.boxStale = !0
        }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.dN = () => {
          this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
        }, this.sizes = new ResizeObserver((mm => {
          for (const Hm of mm) Hm.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(Hm.target, Hm.borderBoxSize[0].inlineSize / 2)
        })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
          this.queued = !1, this.pk || this.clear()
        }, window.addEventListener("resize", this.dN)
      }
      onAfterRender(mm, Hm) {
        var Um;
        this.api = mm, this.project = null !== (Um = null === Hm || void 0 === Hm ? void 0 : Hm.projectWorldPosToScreenPos) && void 0 !== Um ? Um : null, this.queued || this.pk || (this.queued = !0, queueMicrotask(this.run))
      }
      dispose() {
        this.pk = !0;
        for (const mm of this.moved.keys()) mm.style.transform = "";
        this.moved.clear();
        for (const mm of this.sideLabels.keys()) mm.style.transform = "";
        this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.dN)
      }
      clear() {
        for (const Am of this.moved.keys()) Am.isConnected || this.moved.delete(Am);
        for (const Am of this.sideLabels.keys()) Am.isConnected || this.sideLabels.delete(Am);
        if (0 === this.arrows.length) return;
        const mm = performance.now(),
          Hm = mm - this.refreshedAt > 1e3;
        Hm && (this.refreshedAt = mm, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
        const Um = this.trackerBox(),
          dm = this.barsBox(),
          xm = this.toastBox(Hm);
        (Um || dm || xm) && Hm && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
        for (let Am = 0; Am < this.arrows.length; Am++) {
          const Hm = this.arrows[Am];
          this.labelOffsets.set(Hm, this.runLabelAside(Hm, mm));
          const Dm = (Um ? this.shiftLeftOf(Hm, Um) : 0) || this.shiftOnScreen(Hm),
            Bm = Math.min(dm ? this.liftAbove(Hm, dm, Dm) : 0, xm ? this.liftAbove(Hm, xm, Dm) : 0),
            Pm = this.moved.get(Hm);
          if (0 !== Dm || 0 !== Bm) {
            const mm = 0 === Bm ? `translateX(${Dm}px)` : `translate(${Dm}px, ${Bm}px)`;
            Pm !== mm && (Hm.style.transform = mm, this.moved.set(Hm, mm))
          } else void 0 !== Pm && (Hm.style.transform = "", this.moved.delete(Hm))
        }
      }
      trackerBox() {
        var mm, Hm;
        const Um = null !== (mm = this.tracker) && void 0 !== mm && mm.isConnected ? this.tracker : null !== (Hm = this.trackers[0]) && void 0 !== Hm ? Hm : null;
        if (Um !== this.tracker && this.watch(Um), this.boxStale && Um) {
          var dm, xm, Am;
          this.boxStale = !1;
          const mm = Um.closest(".NoRoom") ? null : Um.getBoundingClientRect(),
            Hm = mm && mm.width > 0 ? null === (dm = this.hud) || void 0 === dm ? void 0 : dm.getBoundingClientRect() : void 0,
            Dm = mm && Hm ? Math.max(mm.top, Hm.top) : null !== (xm = null === mm || void 0 === mm ? void 0 : mm.top) && void 0 !== xm ? xm : 0,
            Bm = mm && Hm ? Math.min(mm.bottom, Hm.bottom) : null !== (Am = null === mm || void 0 === mm ? void 0 : mm.bottom) && void 0 !== Am ? Am : 0;
          this.box = mm && mm.width > 0 && Bm > Dm ? {
            left: mm.left,
            top: Dm,
            right: mm.right,
            bottom: Bm
          } : null
        }
        return Um ? this.box : null
      }
      barsBox() {
        if (this.barsStale) {
          var mm;
          this.barsStale = !1;
          const Hm = null === (mm = this.statBars[0]) || void 0 === mm ? void 0 : mm.getBoundingClientRect();
          this.bars = Hm && Hm.width > 0 && Hm.height > 0 ? {
            left: Hm.left,
            top: Hm.top,
            right: Hm.right,
            bottom: Hm.bottom
          } : null
        }
        return this.bars
      }
      toastBox(mm) {
        var Hm;
        const Um = null !== (Hm = this.toasts[0]) && void 0 !== Hm ? Hm : null;
        if (Um !== this.toastEl || mm && Um) {
          this.toastEl = Um;
          const mm = null === Um || void 0 === Um ? void 0 : Um.getBoundingClientRect();
          this.toast = mm && mm.width > 0 && mm.height > 0 ? {
            left: mm.left,
            top: mm.top,
            right: mm.right,
            bottom: mm.bottom
          } : null
        }
        return this.toast
      }
      liftAbove(mm, Hm, Um) {
        var dm;
        const xm = this.anchorOf(mm);
        if (!xm) return 0;
        const Am = xm.x + Um + (null !== (dm = this.labelOffsets.get(mm)) && void 0 !== dm ? dm : 0),
          {
            halfWidth: Dm,
            labelled: Bm
          } = this.extentOf(mm),
          Pm = xm.y + this.em * (Bm ? 6.2 : 3);
        return Pm < Hm.top - 6 || Am + Dm < Hm.left - 6 || Am - Dm > Hm.right + 6 ? 0 : Hm.top - 6 - Pm
      }
      watch(mm) {
        var Hm, Um;
        this.tracker && this.sizes.unobserve(this.tracker), null === (Hm = this.hud) || void 0 === Hm || Hm.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = mm, this.hud = null !== (Um = null === mm || void 0 === mm ? void 0 : mm.closest(".Baf2QuestHud")) && void 0 !== Um ? Um : null, this.box = null, this.boxStale = !0, mm && this.sizes.observe(mm), this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }))
      }
      shiftLeftOf(mm, Hm) {
        var Um;
        const dm = this.anchorOf(mm);
        if (!dm) return 0;
        const {
          y: xm
        } = dm, Am = dm.x + (null !== (Um = this.labelOffsets.get(mm)) && void 0 !== Um ? Um : 0), Dm = this.em, {
          halfWidth: Bm,
          labelled: Pm
        } = this.extentOf(mm), Lm = xm - Dm, Fm = Am + Bm;
        return xm + Dm * (Pm ? 6.2 : 3) < Hm.top || Lm > Hm.bottom || Fm < Hm.left - 6 || Am - Bm > Hm.right ? 0 : Math.max(Hm.left - 6 - Fm, 6 - (Am - Bm))
      }
      shiftOnScreen(mm) {
        var Hm;
        const Um = this.anchorOf(mm);
        if (!Um) return 0;
        const {
          halfWidth: dm
        } = this.extentOf(mm), xm = Um.x + (null !== (Hm = this.labelOffsets.get(mm)) && void 0 !== Hm ? Hm : 0), Am = xm + dm - (this.innerWidth - 6);
        return Am > 0 ? -Am : Math.max(0, 6 - (xm - dm))
      }
      runLabelAside(mm, Hm) {
        var Um;
        let dm = null;
        for (let Dm = 0; Dm < mm.children.length; Dm++) mm.children[Dm].classList.contains("DirectionArrowLabel") && (dm = mm.children[Dm]);
        if (!dm) return 0;
        const xm = mm.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(mm) : null,
          Am = (xm && this.api ? this.side.sideOf(this.api, {
            x: xm.x / this.innerWidth * 100,
            y: xm.y / this.innerHeight * 100
          }, Hm, this.project) : 0) * this.halfWidthOf(dm);
        return Am !== (null !== (Um = this.sideLabels.get(dm)) && void 0 !== Um ? Um : 0) && (dm.style.transform = 0 === Am ? "" : `translateX(-50%) translateX(${Am}px)`, 0 === Am ? this.sideLabels.delete(dm) : this.sideLabels.set(dm, Am)), Am
      }
      extentOf(mm) {
        let Hm = this.em,
          Um = !1;
        for (let dm = 0; dm < mm.children.length; dm++) {
          const xm = mm.children[dm],
            Am = xm.classList.contains("DirectionArrowLabel");
          Um ||= Am, (Am || xm.classList.contains("DirectionArrowDistance")) && (Hm = Math.max(Hm, this.halfWidthOf(xm)))
        }
        return {
          halfWidth: Hm,
          labelled: Um
        }
      }
      halfWidthOf(mm) {
        let Hm = this.halfWidths.get(mm);
        return void 0 === Hm && (Hm = mm.offsetWidth / 2, this.halfWidths.set(mm, Hm), this.sizes.observe(mm), this.labels.add(mm)), Hm
      }
      forgetGoneLabels() {
        for (const mm of this.labels) mm.isConnected || (this.sizes.unobserve(mm), this.halfWidths.delete(mm), this.labels.delete(mm))
      }
      anchorOf(mm) {
        const Hm = mm.style.translate,
          Um = this.anchors.get(mm);
        if (Um && Um.translate === Hm && Um.innerWidth === this.innerWidth && Um.innerHeight === this.innerHeight) return Um;
        const dm = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(Hm);
        if (!dm) return null;
        const xm = {
          translate: Hm,
          x: parseFloat(dm[1]) / 100 * this.innerWidth,
          y: parseFloat(dm[2]) / 100 * this.innerHeight,
          innerWidth: this.innerWidth,
          innerHeight: this.innerHeight
        };
        return this.anchors.set(mm, xm), xm
      }
    }
    const XI = "Baf2ArrowText";

    function tI(mm, Hm) {
      const Um = mm.rows.find((mm => mm.current));
      return Zm(mm.tutorial) && null !== Um && void 0 !== Um && Um.item && ox(Um) && cm(Um.item).includes(Hm) ? Um.item : null
    }
    const jI = new class {
      constructor(mm) {
        this.select = mm, this.picks = new Map
      }
      open(mm, Hm, Um) {
        const dm = tI(Hm, mm);
        null !== dm && this.Mk(mm, dm, Um)
      }
      follow(mm, Hm) {
        if (Bm())
          for (const [Um, {
              item: dm,
              had: xm
            }] of this.picks) {
            const Am = tI(mm, Um);
            Am !== dm && (null !== Am && Hm(dm) > xm ? this.Mk(Um, Am, Hm) : this.picks.delete(Um))
          } else this.picks.clear()
      }
      clear() {
        this.picks.clear()
      }
      Mk(mm, Hm, Um) {
        this.picks.set(mm, {
          item: Hm,
          had: Um(Hm)
        }), this.select(mm, Hm)
      }
    }(Qx.s);

    function ZI(mm) {
      return Hm => {
        let Um = 0;
        for (const dm of mm.getInventoryItems())(null === dm || void 0 === dm ? void 0 : dm.name) === Hm && (Um += null === dm.amount ? 1 : Math.max(dm.amount, 0));
        return Um
      }
    }

    function CI(mm, Hm, Um, dm) {
      var xm;
      mm.getClientOption(Hm, "canCraft") && "inventory" !== (null === (xm = Lx.d.topDialog()) || void 0 === xm ? void 0 : xm.menu) && (jI.open(Um, dm.get(), ZI(mm)), Lx.d.toggleDialog("inventory", Um))
    }
    let nI = null,
      oI = !1;

    function zI(mm) {
      const Hm = (0, FA.d)();
      mm === nI && Hm === oI || (nI = mm, oI = Hm, (0, Qx.t)(function(mm, Hm) {
        const Um = new Map;
        for (let dm = mm + 1; dm <= xm.length; dm++) {
          const xm = ZA(dm, mm, Hm);
          if (xm)
            for (const Hm of Im(dm).unlocks) Um.set(Hm, {
              ...xm,
              stepsAway: dm - mm
            })
        }
        return Um
      }(mm, Hm)))
    }

    function JI() {
      return (0, Qx.y)(jA(Object.keys(qm), qA)), () => {
        (0, Qx.y)([])
      }
    }

    function uI(mm, Hm, Um) {
      var dm, xm;
      const Am = mm.getTargetedBlock();
      if (!Am || ! function(mm, Hm, Um) {
          if ("Chest" !== Hm) return !1;
          const dm = mm.split("|")[0];
          if (!mU(dm) || 0 === qH[dm].outputSlots.length) return !1;
          const xm = Hl(mm);
          return Um[0] === xm[0] && Um[1] === xm[1] && Um[2] === xm[2]
        }(Um, null === (dm = mm.uE(Hm)) || void 0 === dm ? void 0 : dm.name, Am.normal)) return !1;
      const [Dm, Bm, Pm] = Am.bC, Lm = mm.getBlockId(Dm, Bm, Pm);
      return 0 === Lm || !0 === (null === (xm = tm.k[Lm]) || void 0 === xm ? void 0 : xm.canBePlacedOver)
    }
    var TI = Um(14223);
    const eI = new Set(DU.e);
    class SI {
      constructor(mm) {
        this.toasts = mm, this.lastAt = -1 / 0
      }
      onAltAction(mm, Hm, Um) {
        const dm = mm.getTargetedBlock();
        if (!dm || function(mm) {
            const Hm = mm.split("|")[0];
            return mU(Hm) || null !== Rd(Hm) || Km(Hm) || DU.e.includes(Hm)
          }(Um) && !eI.has(Um.split("|")[0])) return;
        const xm = mm.uE(Hm);
        if (!xm || !eI.has(xm.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
        const Am = xm.typeObj.id,
          [Dm, Bm, Pm] = dm.bC,
          Lm = mm.getBlockId(Dm, Bm, Pm),
          Fm = tm.k[Lm];
        (0 === Lm || null !== Fm && void 0 !== Fm && Fm.zb || null !== Fm && void 0 !== Fm && Fm.canBePlacedOver) && mm.isSolidToPlayerBlockId(Am) && mm.canModifyBlockAt(Dm, Bm, Pm) && mm.kHm(Dm, Bm, Pm, Am) && !mm.kHm(Dm, Bm, Pm, Am, Hm) && (this.lastAt = Date.now(), this.toasts.show({
          baf2ToastText: [(0, ym.Uc)({
            translationKey: "buildAFactory2Game:beltStepBack"
          }, ym.q.whiteUiText)],
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastInfo"
        }))
      }
    }
    class rI {
      constructor(mm) {
        this.show = mm, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
      }
      onMining(mm, Hm, Um) {
        var dm;
        if (!Hm) return this.started = null, void this.gatedThisHold.clear();
        if (!mm) return void(this.started = null);
        const xm = `${mm.x},${mm.y},${mm.z},${mm.held}`;
        if (xm === this.started) return;
        this.started = xm;
        const Am = vd(mm.y) ? Jl(mm.block, mm.held, mm.level) : null;
        if (null === Am || this.gatedThisHold.has(xm)) return;
        this.gatedThisHold.add(xm);
        const Dm = mm.block.split("|")[0];
        Um - (null !== (dm = this.hintedAt.get(Dm)) && void 0 !== dm ? dm : -1 / 0) < 5e3 || (this.hintedAt.set(Dm, Um), this.show({
          baf2ToastText: ul(Am, mm.block),
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastWarn"
        }))
      }
    }
    var gI = Um(25);

    function yI(mm, Hm) {
      const Um = [...mm.baf2CoreBankPaused];
      for (const [xm] of mm.baf2CoreBanked) Um.push(xm);
      for (const Dm of xm) {
        for (const {
            item: mm
          }
          of Dm.cost) Um.push(mm);
        for (const mm of Dm.newDeposits) Um.push(mm.block);
        for (const mm of Dm.unlocks) Um.push(mm, Xm(mm));
        Dm.reward && Um.push(Dm.reward);
        for (const {
            item: mm
          }
          of null !== (dm = null === (Am = Dm.charge) || void 0 === Am ? void 0 : Am.items) && void 0 !== dm ? dm : []) {
          var dm, Am;
          Um.push(mm)
        }
      }
      return {
        message: mm,
        itemNames: Hm([...new Set(Um)])
      }
    }
    const EI = "baf2MultiblockGuide";
    const VI = new Map;
    const WI = function(mm, Hm, Um, xm) {
      let {
        localPlayerId: Am
      } = xm;
      const Dm = new wD,
        Bm = new ob,
        Lm = new rb,
        Fm = new eb(Lm),
        hm = (mm, Hm) => {
          Hm ? Fm.observe(mm) : Fm.unobserve(mm)
        },
        bm = new Tb,
        am = new yb(hm),
        km = mm => am.covers(mm),
        Rm = new La;
      let lm;
      const Im = new ND(((mm, Hm) => {
          lm.sendMessageToServer(mm, Hm)
        })),
        Nm = () => {
          Im.send("baf2QuestBookRequest", null)
        },
        pm = mm => {
          Im.send(Cm, mm)
        },
        Mm = mm => function(mm, Hm, Um) {
          const dm = {};
          for (const xm of Um) {
            let Um = VI.get(xm);
            void 0 === Um && (Um = mm.getItemStat(Hm, xm, "displayName"), VI.set(xm, Um)), dm[xm] = Um
          }
          return dm
        }(lm, Am, mm),
        Qm = new tx(Nm),
        qm = new qa((() => Bx.d.get("loadingOverlayVisible") || null !== document.querySelector(".ControlsTutorialDiv:not(.Covered)"))),
        cm = new dF(Im, Qm, qm),
        Xm = new Za,
        jm = new SI(qm),
        Zm = new rI((mm => {
          qm.show(mm, mm.baf2ToastMs)
        })),
        om = new Sa(hm),
        zm = new Fl(om),
        Jm = new FD,
        um = new nl,
        Tm = new zD,
        em = new Oa({
          read: () => !1 !== gI.f.getItem(EI),
          write: mm => {
            gI.f.setItem(EI, mm)
          }
        }),
        Sm = new Nk(em),
        rm = new Mk(em),
        gm = new yk(em, (mm => function(mm, Hm) {
          const Um = nB(Hm.w, Hm.h, Hm.d),
            dm = new Uint8Array(Um);
          for (let xm = 0; xm < Um; xm++) {
            const Um = ak(mm, gU(Hm, WU(Hm, xm)));
            dm[xm] = null === Um ? 0 : tB(Um)
          }
          return dm
        }(lm, mm)), pm),
        Vm = new Ek(em, pm),
        Wm = new rk,
        Om = (mm, Hm) => {
          let [Um, dm, xm] = mm;
          Wm.answered(Hm) || qm.show({
            baf2ToastText: [(0, ym.Uc)({
              translationKey: "buildAFactory2Game:rxSizeNotTaken",
              params: {
                w: Um,
                h: dm,
                d: xm
              }
            }, ym.q.whiteUiText)],
            baf2ToastMs: 4e3,
            baf2ToastStyle: "baf2ToastWarn"
          })
        };
      gm.onSizeNotTaken(Om), Vm.onSizeNotTaken(Om);
      const fm = new fk,
        Gm = new XR(em),
        im = new jR,
        mH = new rR(im),
        HH = new iR,
        dH = new hl,
        xH = new Ml(dH),
        AH = new Cl(dH),
        PH = dH.lookSource(),
        LH = new Ol({
          handles: mm => PH.handles(mm) || mm === Em,
          line: (mm, Hm) => mm === Em ? function(mm, Hm, Um) {
            var dm;
            const xm = Ym(null === (dm = Hm.at(Um)) || void 0 === dm ? void 0 : dm.item);
            return null === xm ? {
              key: `${El}lookFarmEmpty`
            } : {
              key: mm.blockIdToBlockName(mm.getBlockId(Um[0], Um[1], Um[2])).endsWith("|Running") ? `${El}lookFarmRunning` : `${El}lookFarmWaiting`,
              keys: {
                mob: wm(xm)
              }
            }
          }(lm, om, Hm) : PH.line(mm, Hm),
          version: () => PH.version() + om.version()
        }, (mm => Qk(em.all(), mm, (mm => ak(lm, mm)))), (() => Qm.get().tier)),
        FH = new bR,
        hH = new BI,
        aH = new aI,
        kH = aI.blade(),
        RH = new MI,
        lH = new oa,
        IH = new vI,
        sH = new II,
        pH = new lI;
      let MH = -1 / 0,
        KH = -1 / 0,
        QH = -1 / 0;
      const cH = () => {
          Im.send(UH, {
            baf2IslandsAction: "close"
          }), QH = Date.now()
        },
        vH = [];

      function XH(mm) {
        var Hm, Um, dm, xm, Am, Dm, Pm;
        "core" === (null === (Hm = Bm.get()) || void 0 === Hm ? void 0 : Hm.kind) && "core" !== (null === mm || void 0 === mm ? void 0 : mm.kind) && Im.send(sm, {
          baf2CoreAction: "close"
        }), "power" === (null === (Um = Bm.get()) || void 0 === Um ? void 0 : Um.kind) && "power" !== (null === mm || void 0 === mm ? void 0 : mm.kind) && Im.send("baf2PowerClose", null), "water" === (null === (dm = Bm.get()) || void 0 === dm ? void 0 : dm.kind) && "water" !== (null === mm || void 0 === mm ? void 0 : mm.kind) && Im.send(DH.B, {
          baf2WaterAction: "close"
        }), "terminal" === (null === (xm = Bm.get()) || void 0 === xm ? void 0 : xm.kind) && "terminal" !== (null === mm || void 0 === mm ? void 0 : mm.kind) && Im.send(BH, {
          baf2TerminalAction: "close"
        }), "islands" === (null === (Am = Bm.get()) || void 0 === Am ? void 0 : Am.kind) && "islands" !== (null === mm || void 0 === mm ? void 0 : mm.kind) && cH();
        const Lm = dH.getStatus();
        "collider" === (null === (Dm = Bm.get()) || void 0 === Dm ? void 0 : Dm.kind) && "collider" !== (null === mm || void 0 === mm ? void 0 : mm.kind) && Lm && Im.send(bH, {
          baf2ColAt: Lm.baf2ColAt,
          baf2ColAction: "close"
        });
        const Fm = mm => "reactor" === mm || "battery" === mm;
        if (Fm(null === (Pm = Bm.get()) || void 0 === Pm ? void 0 : Pm.kind) && !Fm(null === mm || void 0 === mm ? void 0 : mm.kind)) {
          var hm, bm, am;
          const mm = "reactor" === (null === (hm = Bm.get()) || void 0 === hm ? void 0 : hm.kind) ? null === (bm = gm.get()) || void 0 === bm ? void 0 : bm.status.baf2RxAt : null === (am = Vm.get()) || void 0 === am ? void 0 : am.status.baf2BatAt;
          mm && pm(nm(mm, "close"))
        }
        "quests" === (null === mm || void 0 === mm ? void 0 : mm.kind) && Nm(), Bm.set(mm), null === mm && Xm.release()
      }

      function tH() {
        (0, Dx.n)(), XH(null)
      }
      let jH = new Set,
        ZH = !1;
      const CH = {
        onCreate: mm => {
          lm = mm, lm.setGroundArrowStyle({
            width: .6,
            alpha: .5,
            endAtSolidFace: !0
          });
          for (const Hm of NH) {
            const mm = qH[Hm].inputSlots ? bB(Dm) : LB(Hm, Dm, Jm, Im);
            vH.push((0, xx.f)(Hm, mm))
          }
          vH.push((0, Dx.R)((0, dm.createElement)(dm.Fragment, null, (0, dm.createElement)(Wb, {
            controller: am
          }), (0, dm.createElement)(ya, {
            store: om
          }), (0, dm.createElement)(wl, {
            store: LH
          }), (0, dm.createElement)(Ka, {
            store: Qm
          }), (0, dm.createElement)(ta, {
            store: qm
          }), (0, dm.createElement)(Ca, {
            store: Xm
          }), (0, dm.createElement)(Ja, {
            store: lH
          }), (0, dm.createElement)(Ok, {
            store: fm
          }), (0, dm.createElement)(ZR, {
            store: im
          })), {
            content: (0, dm.createElement)(zb, {
              requests: Im,
              store: Bm,
              power: Jm,
              water: Tm,
              reactor: gm,
              battery: Vm,
              collider: dH,
              terminal: um,
              quests: Qm,
              tutorial: cm,
              close: Dx.p,
              leave: () => {
                Xm.dropHeld(), (0, Dx.n)()
              },
              askIslands: () => {
                QH = -1 / 0, MH = Date.now(), Im.send(UH, {
                  baf2IslandsAction: "open"
                })
              },
              openSocial: () => {
                (0, Dx.n)(), Lx.d.openPage(UU.q.SOCIAL)
              },
              showCore: mm => {
                XH({
                  kind: "core",
                  core: mm
                }), Im.send(sm, {
                  baf2CoreAction: "reopen"
                })
              }
            }),
            onClose: () => {
              XH(null)
            }
          })), vH.push((0, Ax.x)({
            id: "baf2Quests",
            labelKey: "buildAFactory2Game:questBookTitle",
            icon: {
              kind: "item",
              name: "Book"
            },
            className: "Baf2QuestsButton",
            onClick: () => {
              XH({
                kind: "quests"
              }), (0, Dx.F)()
            }
          })), vH.push(function(mm, Hm) {
            let Um = null,
              dm = () => {};
            const xm = Hm => {
              var xm;
              let {
                tutorial: Am,
                tutorialKnown: Dm
              } = Hm;
              (null === (xm = Um) || void 0 === xm ? void 0 : xm.tutorial) === Am && Um.tutorialKnown === Dm || (Um = {
                tutorial: Am,
                tutorialKnown: Dm
              }, dm = (0, Ax.x)({
                id: "baf2Tutorial",
                order: -1,
                labelKey: HF[Am],
                icon: {
                  kind: "icon",
                  name: mF[Am]
                },
                iconOnly: !0,
                disabled: !Dm,
                className: "Baf2TutorialButton",
                onClick: () => {
                  mm.next()
                }
              }))
            };
            xm(Hm.get());
            const Am = Kx.l.subscribe(cx, xm);
            return () => {
              Kx.l.unsubscribe(Am), dm()
            }
          }(cm, Qm)), ZH = !1, vH.push((0, FA.j)((() => {
            null !== nI && zI(nI)
          }))), vH.push(JI()), vH.push(yx()), vH.push(function(mm) {
            const Hm = ZI(mm),
              Um = Kx.l.subscribe(cx, (mm => {
                jI.follow(mm, Hm)
              }));
            return () => {
              Kx.l.unsubscribe(Um), jI.clear()
            }
          }(lm)), vH.push(function() {
            const mm = document.documentElement,
              Hm = (0, ha.c)(".InvenBodyRight", [], (() => {
                const Hm = document.querySelector(".InvenBodyRight");
                Hm && mm.style.setProperty("--baf2-backpack-width", `${Hm.offsetWidth}px`)
              }));
            return () => {
              Hm(), mm.style.removeProperty("--baf2-backpack-width")
            }
          }()), vH.push(function() {
            const mm = document.documentElement;
            return mm.classList.add(XI), () => {
              mm.classList.remove(XI)
            }
          }()), vH.push((() => {
            Fm.dispose(), Lm.dispose()
          })), Rm.start(lm), vH.push((() => {
            Rm.dispose(), RH.dispose(), zm.dispose()
          }))
        },
        onClose: () => {
          (0, Qx.x)([]), rx = null, Sx = new Set, nI = null, (0, Qx.t)(new Map), VI.clear();
          for (const mm of vH) mm();
          Qm.dispose(), LH.dispose(), qm.dispose(), Xm.dispose(), FH.dispose(), hH.dispose(lm), Sm.dispose(lm), rm.dispose(lm), Gm.dispose(lm), mH.dispose(lm), im.dispose(), HH.dispose(), em.dispose(), gm.dispose(), Vm.dispose(), fm.dispose(), aH.dispose(), kH.dispose(), lH.dispose(), xH.dispose(lm), AH.dispose(lm), dH.dispose(), IH.dispose()
        },
        onAfterRender: (mm, Hm) => {
          var Um, dm, xm;
          try {
            Rm.onAfterRender(Hm)
          } catch (Lm) {
            console.error("Error drawing BAF2 belt items", Lm)
          }
          try {
            RH.onAfterRender(lm, Am)
          } catch (Lm) {
            console.error("Error drawing BAF2 jet flames", Lm)
          }
          ZH || (ZH = !0, Im.send("baf2ClientReady", null));
          const Dm = lm.getPositionView(Am);
          am.onAfterRender(Hm, Dm, bm), om.onAfterRender(Hm, Dm, bm, km), Fm.run(bm), FH.onAfterRender(lm, Dm), hH.onAfterRender(lm, Dm), zm.onAfterRender(lm, Dm), Sm.onAfterRender(lm, Dm), rm.onAfterRender(lm, Am, Dm), Gm.onAfterRender(lm, Am, Dm), mH.onAfterRender(lm, Am), HH.onAfterRender(lm, Dm), Qm.onPlayerY(Dm[1]), xH.onAfterRender(lm), AH.onAfterRender(lm, Am, Dm);
          const Pm = lm.getTargetedBlock();
          LH.onAfterRender(lm, Am, null !== (Um = null === Pm || void 0 === Pm ? void 0 : Pm.QV) && void 0 !== Um ? Um : 0, null !== (dm = null === Pm || void 0 === Pm ? void 0 : Pm.position) && void 0 !== dm ? dm : null), IH.onAfterRender(lm, Hm), Zm.onMining(function(mm, Hm) {
            var Um, dm;
            const xm = mm.getMiningBlock();
            if (!xm) return null;
            const Am = (0, tm.i)(mm.getBlockId(xm[0], xm[1], xm[2])),
              Dm = null !== (Um = null === (dm = mm.uE(Hm)) || void 0 === dm ? void 0 : dm.name) && void 0 !== Um ? Um : null,
              Bm = mm.getItemStat(Hm, Am.split("|")[0], "harvestLevel");
            return {
              block: Am,
              x: xm[0],
              y: xm[1],
              z: xm[2],
              held: Dm,
              level: Bm
            }
          }(lm, Am), lm.isMining(), performance.now()), "dropMap" === (null === (xm = Bm.get()) || void 0 === xm ? void 0 : xm.kind) && vd(Dm[1]) && tH()
        },
        onPlayerChangeBlock: (mm, Hm, Um, dm, xm, Dm) => {
          mm === Am && function(mm, Hm, Um, dm, xm, Am, Dm) {
            const Bm = RI(Am, Dm, mm.isPlayerCrouching(Hm));
            if (null === Bm) return;
            if (mm.rb(Um, dm, xm, Bm), !mm.getClientOption(Hm, "canPickUpItems")) return;
            const Pm = wH[Bm.split("|")[0]];
            var Lm, Fm, hm;
            void 0 !== Pm && (Lm = mm.getInventoryItems(), Fm = Pm, hm = fa.h.maxItemStackSize, mm.getInventoryFreeSlotCount(Hm) > 0 || Lm.some((mm => null !== mm && mm.name === Fm && null !== mm.amount && mm.amount < hm))) && mm.playSound(Hm, (0, TI.e)("pickUp"), .5, 1)
          }(lm, mm, Hm, Um, dm, xm, Dm)
        },
        onPlayerAltAction: (mm, Hm, Um, dm, xm) => {
          var Dm, Bm;
          if (!lm.getClientOption(Am, "canPickUpItems")) return;
          const Pm = null !== (Dm = null === (Bm = lm.uE(Am)) || void 0 === Bm ? void 0 : Bm.name) && void 0 !== Dm ? Dm : null,
            Lm = function(mm, Hm) {
              const Um = mm.split("|")[0];
              return Km(Um) && Hm !== Od && "Sky Pack" !== Hm ? Um : null
            }(xm, Pm);
          if (null !== Lm) return void(sH.tap(Lm, performance.now()) && CI(lm, Am, Lm, Qm));
          if (!Zd(Pm)) return;
          const Fm = pH.isNewPress(performance.now()),
            hm = function(mm, Hm, Um) {
              return !Zd(Hm) || Um ? null : Sd(mm)
            }(xm, Pm, lm.isPlayerCrouching(Am));
          null !== hm && Fm && lm.rb(Hm, Um, dm, hm)
        },
        onPlayerAttemptAltAction: (mm, Hm, Um, dm, xm) => {
          if (function(mm, Hm, Um, dm, xm) {
              "Workbench" === dm.split("|")[0] && mm.getClientOption(Um, "canCraft") && (jI.open("Workbench", xm.get(), ZI(mm)), Hm.send("baf2WorkbenchOpened", null))
            }(lm, Im, Am, xm, Qm), uI(lm, Am, xm)) return "preventAction";
          jm.onAltAction(lm, Am, xm)
        },
        onReceivedMessageFromServer: (mm, Hm) => {
          if ("baf2MachineStatus" === mm) {
            var Um, dm, xm, Lm, Fm, hm, bm, km, Nm, sm, pm, Km, cm, tm, jm, Zm;
            const mm = Hm,
              Am = mm.baf2MachineTaught;
            Dm.set(mm.baf2MachinePos, {
              status: mm.baf2MachineStatus,
              power: null !== (Um = mm.baf2MachinePower) && void 0 !== Um ? Um : null,
              opLeftMs: null !== (dm = mm.baf2MachineOpLeftMs) && void 0 !== dm ? dm : null,
              dug: mm.baf2MachineYield ? {
                item: mm.baf2MachineYield,
                name: Mm([mm.baf2MachineYield])[mm.baf2MachineYield]
              } : null,
              powerCap: null !== (xm = mm.baf2MachinePowerCap) && void 0 !== xm ? xm : null,
              powerRates: null !== (Lm = mm.baf2MachinePowerRates) && void 0 !== Lm ? Lm : null,
              coupled: !0 === mm.baf2MachineCoupled,
              couplerLevel: null !== (Fm = mm.baf2MachineCoupler) && void 0 !== Fm ? Fm : 1,
              taught: Am,
              taughtName: Am ? Mm([Am])[Am] : null,
              tier: null !== (hm = mm.baf2MachineTier) && void 0 !== hm ? hm : null,
              input: null !== (bm = mm.baf2MachineInput) && void 0 !== bm ? bm : null,
              inertCoupler: null !== (km = mm.baf2MachineInertCoupler) && void 0 !== km ? km : null,
              inputShort: null !== (Nm = mm.baf2MachineInputShort) && void 0 !== Nm ? Nm : null,
              field: null !== (sm = mm.baf2MachineField) && void 0 !== sm ? sm : null,
              noSeeds: !0 === mm.baf2MachineNoSeeds,
              fuelFed: !0 === mm.baf2MachineFuelFed,
              fuelFeeds: !0 === mm.baf2MachineFuelFeeds,
              coreFull: !0 === mm.baf2MachineCoreFull,
              waterUnpowered: !0 === mm.baf2MachineWaterUnpowered,
              powerShort: !0 === mm.baf2MachinePowerShort,
              powerWait: !0 === mm.baf2MachinePowerWait,
              reactorPowered: !0 === mm.baf2MachineReactorPowered,
              fuelLeftMs: null !== (pm = mm.baf2MachineFuelLeftMs) && void 0 !== pm ? pm : null,
              burning: null !== (Km = mm.baf2MachineBurning) && void 0 !== Km ? Km : null,
              fuelKeep: null !== (cm = mm.baf2MachineFuelKeep) && void 0 !== cm ? cm : null,
              water: null !== (tm = mm.baf2MachineWater) && void 0 !== tm ? tm : null,
              farm: null !== (jm = mm.baf2MachineFarm) && void 0 !== jm ? jm : null,
              cryo: null !== (Zm = mm.baf2MachineCryo) && void 0 !== Zm ? Zm : null
            })
          } else if ("baf2StationOpen" === mm) {
            const mm = Hm.baf2Station;
            sH.consumeServerOpen(mm, performance.now()) || CI(lm, Am, mm, Qm)
          } else if ("baf2Power" === mm) {
            const mm = Hm;
            Jm.set(mm), mm.baf2PowerOpen && (XH({
              kind: "power"
            }), (0, Dx.F)())
          } else if (mm === DH.y) {
            const mm = Hm;
            Tm.set(mm), mm.baf2WaterOpen && (XH({
              kind: "water"
            }), (0, Dx.F)())
          } else if ("baf2RxPlans" === mm) {
            var Cm, nm, zm;
            const mm = Hm;
            em.Jb(mm);
            const Um = new Set(mm.baf2RxPlanList.map((mm => {
              let [Hm, Um, dm] = mm;
              return `${Hm},${Um},${dm}`
            })));
            fm.retain(Um);
            const dm = null === (Cm = Bm.get()) || void 0 === Cm ? void 0 : Cm.kind,
              xm = "reactor" === dm ? null === (nm = gm.get()) || void 0 === nm ? void 0 : nm.status.baf2RxAt : "battery" === dm ? null === (zm = Vm.get()) || void 0 === zm ? void 0 : zm.status.baf2BatAt : void 0;
            xm && jH.has(xm.join(",")) && !Um.has(xm.join(",")) && tH(), jH = Um
          } else if ("baf2RxStatus" === mm) {
            const mm = Hm;
            gm.set(mm), mm.baf2RxOpen && (XH({
              kind: "reactor"
            }), (0, Dx.F)())
          } else if ("baf2BatStatus" === mm) {
            const mm = Hm;
            Vm.set(mm), mm.baf2BatOpen && (XH({
              kind: "battery"
            }), (0, Dx.F)())
          } else if ("baf2RxAlarm" === mm) fm.Jb(Hm);
          else if ("baf2Bomb" === mm) im.Jb(Hm, lm.getPositionView(Am));
          else if ("baf2Fallout" === mm) HH.Jb(Hm);
          else if ("baf2ColBeams" === mm) dH.onBeams(Hm);
          else if ("baf2ColStatus" === mm) {
            const mm = Hm;
            var Sm, rm;
            if (dH.onStatus(mm), mm.baf2ColOpen) dH.onOpen(null !== (Sm = null === (rm = lm.uE(Am)) || void 0 === rm ? void 0 : rm.name) && void 0 !== Sm ? Sm : null), XH({
              kind: "collider"
            }), (0, Dx.F)()
          } else if ("baf2Terminal" === mm) {
            const mm = Hm;
            var ym;
            if (um.apply(mm)) mm.baf2TermReset && (XH({
              kind: "terminal"
            }), (0, Dx.F)());
            else "terminal" === (null === (ym = Bm.get()) || void 0 === ym ? void 0 : ym.kind) && (Bm.set(null), (0, Dx.n)())
          } else if ("baf2Core" === mm) {
            var Em;
            const mm = Hm;
            if (Pm(!0 === mm.baf2CoreNuclear), function(mm, Hm) {
                return "core" === (null === mm || void 0 === mm ? void 0 : mm.kind) && Hm.baf2CoreTier > mm.core.message.baf2CoreTier
              }(Bm.get(), mm)) return void(0, Dx.n)();
            if (mm.baf2CoreRefresh && "core" !== (null === (Em = Bm.get()) || void 0 === Em ? void 0 : Em.kind)) return;
            XH({
              kind: "core",
              core: yI(mm, Mm)
            }), mm.baf2CoreRefresh || (0, Dx.F)()
          } else if ("baf2WrenchUndo" === mm) {
            const {
              baf2WrenchPos: mm,
              baf2WrenchBlock: Um
            } = Hm;
            lm.rb(mm[0], mm[1], mm[2], Um)
          } else if ("baf2Toast" === mm) {
            const mm = Hm;
            Wm.heard(performance.now(), mm.baf2ToastMs), qm.show(mm)
          } else if ("baf2Area" === mm) Xm.arrive(Hm, null !== Bm.get());
          else if ("baf2Quest" === mm) {
            const mm = Hm;
            Pm(!0 === mm.baf2QuestNuclear), Qm.set(mm, function(mm, Hm) {
              var Um, dm, xm, Am, Dm;
              const Bm = [];
              for (const [, , Fm, , , , , , hm, bm] of mm.baf2QuestSteps) null !== Fm && Bm.push(Fm), Bm.push(...null !== hm && void 0 !== hm ? hm : [], ...null !== bm && void 0 !== bm ? bm : []);
              mm.baf2QuestReward && Bm.push(mm.baf2QuestReward);
              const Pm = null === (Um = mm.baf2QuestSide) || void 0 === Um ? void 0 : Um[2][2];
              Pm && Bm.push(Pm), Bm.push(...null !== (dm = null === (xm = mm.baf2QuestSide) || void 0 === xm ? void 0 : xm[2][8]) && void 0 !== dm ? dm : [], ...null !== (Am = null === (Dm = mm.baf2QuestSide) || void 0 === Dm ? void 0 : Dm[2][9]) && void 0 !== Am ? Am : []);
              for (const [Fm] of null !== (Lm = mm.baf2QuestAlso) && void 0 !== Lm ? Lm : []) {
                var Lm;
                Bm.push(Fm)
              }
              return Hm(Bm)
            }(mm, Mm)), zI(mm.baf2QuestTier)
          } else if ("baf2Route" === mm) ! function(mm, Hm) {
            let {
              baf2RouteCells: Um,
              baf2RouteInto: dm
            } = Hm;
            0 !== Um.length && dm ? mm.setRouteChevrons({
              cells: Um.map(((mm, Hm) => {
                const [xm, , Am] = function(mm, Hm, Um) {
                  const dm = Um + 1 < mm.length ? mm[Um + 1] : Hm;
                  return [dm[0] - mm[Um][0], 0, dm[2] - mm[Um][2]]
                }(Um, dm, Hm);
                return {
                  pos: mm,
                  way: [xm, Am]
                }
              })),
              colour: "#ffd640",
              alpha: .8
            }) : mm.setRouteChevrons(null)
          }(lm, Hm);
          else if ("baf2QuestBook" === mm) Qm.setBook(Hm);
          else if ("baf2Stalls" === mm) am.set(Hm.baf2StallCells);
          else if (mm === DU.m) Rm.onMoves(Hm);
          else if (mm === DU.i) Rm.onLines(Hm);
          else if ("baf2Labels" === mm) om.Jb(Hm);
          else if ("baf2DropMap" === mm) XH({
            kind: "dropMap",
            dropMap: Hm
          }), (0, Dx.F)();
          else if ("baf2Islands" === mm) {
            var Om, Gm;
            const mm = Hm;
            if (Im.syncIslandEdits(mm.baf2IslandsAnswered), !mm.baf2IslandsOpen && "islands" !== (null === (Om = Bm.get()) || void 0 === Om ? void 0 : Om.kind)) return;
            if (mm.baf2IslandsOpen) {
              var wm, Ym;
              const Hm = Lx.d.stack(),
                Um = "other" !== (hH = {
                  askedAtMs: MH,
                  reaskedAtMs: KH,
                  nowMs: Date.now(),
                  panel: null !== (wm = null === (Ym = Bm.get()) || void 0 === Ym ? void 0 : Ym.kind) && void 0 !== wm ? wm : null,
                  inGameMenu: (0, Fx.D)(Hm),
                  everythingMenu: (0, Fx.n)(Hm, UU.q.SHOP) ? "shop" : (0, Fx.i)(Hm) ? "other" : null,
                  focusInvite: void 0 !== mm.baf2IslandsFocusInvite
                }).everythingMenu && (!!hH.focusInvite || "islands" === hH.panel && "clientGame" === hH.inGameMenu || !(hH.nowMs - hH.reaskedAtMs < qx.e) && (hH.nowMs - hH.askedAtMs < qx.e ? "core" === hH.panel && "clientGame" === hH.inGameMenu && null === hH.everythingMenu : "shop" === hH.everythingMenu || null === hH.inGameMenu));
              if (MH = -1 / 0, KH = -1 / 0, !Um) return void cH()
            }
            const Um = (BH = mm.baf2IslandsOpen, PH = "islands" === (null === (Gm = Bm.get()) || void 0 === Gm ? void 0 : Gm.kind), LH = QH, FH = Date.now(), BH && !PH && FH - LH < qx.e);
            var mH;
            if (XH({
                kind: "islands",
                islands: mm,
                arrivedAtMs: Date.now(),
                backToCore: FL(Bm.get())
              }), Um && (QH = -1 / 0, KH = Date.now(), Im.send(UH, {
                baf2IslandsAction: "open"
              })), mm.baf2IslandsOpen) "clientGame" !== (null === (mH = Lx.d.topDialog()) || void 0 === mH ? void 0 : mH.menu) && (0, Px.d)(), (0, Dx.F)()
          } else if ("baf2CoopTransfer" === mm) {
            var xH;
            const mm = Hm;
            mm.baf2TransferOn ? (XH({
              kind: "transfer",
              transfer: mm,
              arrivedAtMs: Date.now()
            }), (0, Dx.F)()) : "transfer" === (null === (xH = Bm.get()) || void 0 === xH ? void 0 : xH.kind) && (0, Dx.n)()
          } else if ("baf2IslandLeft" === mm) {
            var AH;
            Xm.dropHeld(), null !== Bm.get() && tH(), "inventory" === (null === (AH = Lx.d.topDialog()) || void 0 === AH ? void 0 : AH.menu) && (0, Px.d)()
          } else "baf2Arc" === mm ? aH.Jb(lm, Hm) : "baf2Blade" === mm ? kH.onBlade(lm, Hm) : "baf2JetFlame" === mm ? RH.Jb(lm, Hm) : "baf2GearPower" === mm && lH.Jb(Hm);
          var BH, PH, LH, FH, hH
        }
      };
      return CH
    }
  },
  66224: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Dm,
      c: () => Bm
    });
    var dm = Um(151),
      xm = Um(40051),
      Am = Um(6897);

    function Dm(mm) {
      const Hm = (0, Am.e)(mm);
      return (0, dm.Gb)(mm, void 0 === Hm ? void 0 : (0, xm.displayNameOf)(Hm))
    }

    function Bm(mm, Hm) {
      return mm(Dm(Hm))
    }
  },
  66254: (mm, Hm, Um) => {
    function dm(mm, Hm, Um) {
      const dm = new Set,
        xm = new ResizeObserver(Um),
        Am = () => {
          const Hm = new Set(document.querySelectorAll(mm));
          let Am = !1;
          for (const mm of dm) Hm.has(mm) || (xm.unobserve(mm), dm.delete(mm), Am = !0);
          for (const mm of Hm) dm.has(mm) || (xm.observe(mm), Dm.observe(mm, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), dm.add(mm));
          Am && Um()
        },
        Dm = new MutationObserver((Hm => {
          Hm.some((mm => "attributes" === mm.type)) && Um(), Hm.some((Hm => function(mm, Hm, Um) {
            if ("childList" !== mm.type) return !1;
            for (const dm of mm.addedNodes)
              if (dm instanceof Element && (dm.matches(Hm) || dm.querySelector(Hm))) return !0;
            for (const dm of mm.removedNodes)
              if (dm instanceof Element)
                for (const mm of Um)
                  if (dm.contains(mm)) return !0;
            return !1
          }(Hm, mm, dm))) && Am()
        }));
      Dm.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const Bm of Hm) xm.observe(Bm);
      return window.addEventListener("resize", Um), Am(), Um(), () => {
        xm.disconnect(), Dm.disconnect(), window.removeEventListener("resize", Um)
      }
    }
    Um.d(Hm, {
      c: () => dm
    })
  },
  66231: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Am,
      g: () => Bm,
      j: () => Dm
    });
    var dm = Um(1149);
    const xm = "(max-height: 420px), (max-width: 650px)";

    function Am() {
      return (0, dm.d)(xm)
    }

    function Dm(mm) {
      return (0, dm.i)(xm, mm)
    }

    function Bm() {
      return (0, dm.h)(xm)
    }
  },
  66256: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => km
    });
    var dm = Um(911),
      xm = Um(54902);
    const Am = 1.2,
      Dm = {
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
        cL: .5,
        LUm: !1
      },
      Bm = {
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
        cL: .5,
        LUm: !1
      },
      Pm = {
        physicsBodyDimensions: {
          width: dm.h.kk,
          height: dm.h.Rk
        },
        hitBoxDimensions: {
          width: dm.h.kk + .4,
          height: dm.h.Rk + .6
        },
        eyeHeight: dm.h.Rk * dm.h.playerEyeToHeightRatio,
        rideHeight: dm.h.Rk - .3,
        cL: .5,
        LUm: !1
      },
      Lm = {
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
        cL: .5,
        LUm: !1
      },
      Fm = {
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
        cL: .5,
        LUm: !1
      },
      hm = {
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
        cL: .5,
        LUm: !1
      },
      bm = {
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
        cL: .5,
        LUm: !1
      },
      am = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: dm.h.kk,
            height: dm.h.Rk
          },
          hitBoxDimensions: {
            width: dm.h.kk + .4,
            height: dm.h.Rk + .6
          },
          eyeHeight: dm.h.Rk * dm.h.playerEyeToHeightRatio,
          rideHeight: dm.h.Rk - .1,
          cL: xm.e.cL,
          LUm: !0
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
          cL: .5,
          LUm: !1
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
          cL: .5,
          LUm: !1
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
          cL: .5,
          LUm: !1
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
          cL: .5,
          LUm: !1
        },
        Camel: {
          modelScale: Am,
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
          cL: .5,
          LUm: !1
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
          cL: .5,
          LUm: !1
        },
        "Cave Golem": Dm,
        "Draugr Zombie": {
          ...Pm,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": Pm,
        "Frost Golem": Dm,
        "Frost Zombie": {
          ...Pm,
          defaultPose: "zombie"
        },
        "Frost Skeleton": Pm,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: dm.h.kk,
            height: dm.h.Rk
          },
          hitBoxDimensions: {
            width: dm.h.kk + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          cL: .5,
          LUm: !1
        },
        Wolf: Lm,
        Bear: Fm,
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
          cL: .5,
          LUm: !1
        },
        Stag: hm,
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
          cL: .5,
          LUm: !1
        },
        Gorilla: bm,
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
          cL: .5,
          LUm: !1
        },
        "Draugr Huntress": Pm,
        "Magma Golem": Dm,
        "Spirit Golem": Dm,
        "Spirit Wolf": Lm,
        "Spirit Bear": Fm,
        "Spirit Stag": hm,
        "Spirit Gorilla": bm,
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
          cL: .5,
          LUm: !1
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
          cL: .5,
          LUm: !1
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
          cL: .5,
          LUm: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: dm.h.kk,
            height: dm.h.Rk
          },
          hitBoxDimensions: {
            width: dm.h.kk + .4,
            height: dm.h.Rk + .6
          },
          eyeHeight: dm.h.Rk * dm.h.playerEyeToHeightRatio,
          rideHeight: dm.h.Rk - .1,
          cL: .5,
          LUm: !1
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
          cL: .5,
          LUm: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: dm.h.kk,
            height: dm.h.Rk
          },
          hitBoxDimensions: {
            width: dm.h.kk + .4,
            height: dm.h.Rk + .6
          },
          eyeHeight: dm.h.Rk * dm.h.playerEyeToHeightRatio,
          rideHeight: dm.h.Rk - .1,
          cL: .5,
          LUm: !1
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
          cL: .5,
          LUm: !1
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
          cL: .5,
          LUm: !1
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
          cL: .5,
          LUm: !1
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
          cL: .5,
          LUm: !1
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
          cL: .5,
          LUm: !1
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
          cL: .5,
          LUm: !1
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
          cL: .5,
          LUm: !1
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
          cL: .5,
          LUm: !1
        },
        Zombie: {
          ...Pm,
          defaultPose: "zombie"
        },
        Skeleton: Pm,
        Mummy: {
          ...Pm,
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
          cL: .5,
          LUm: !1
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
          cL: .5,
          LUm: !1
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
          cL: .5,
          LUm: !1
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
          cL: .5,
          LUm: !1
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
          cL: .5,
          LUm: !1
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
          cL: .5,
          LUm: !1
        },
        "Iron Guardian": Bm,
        "Gold Guardian": Bm,
        "Diamond Guardian": Bm,
        "Moonstone Guardian": Bm,
        "Iron Goofy Golem": Bm,
        "Gold Goofy Golem": Bm,
        "Diamond Goofy Golem": Bm,
        "Moonstone Goofy Golem": Bm,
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
          cL: .5,
          LUm: !1
        }
      };

    function km(mm) {
      return am[mm]
    }
  },
  10612: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => dm
    });
    const dm = {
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