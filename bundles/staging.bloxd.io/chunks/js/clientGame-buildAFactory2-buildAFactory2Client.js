export const id = 12;
export const ids = [12];
export const modules = {
  40080: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => mD,
      e: () => kD
    });
    const cD = new Map;

    function mD(DD) {
      var ED;
      return null === DD ? null : null !== (ED = cD.get(DD)) && void 0 !== ED ? ED : null
    }

    function kD(DD, ED) {
      return cD.set(DD, ED), () => {
        cD.get(DD) === ED && cD.delete(DD)
      }
    }
  },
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
  66372: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      default: () => OV
    });
    var cD = aD(70);
    const mD = [{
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
      kD = 10;
    let TD = !0;

    function vD() {
      return TD
    }

    function nD(DD) {
      TD = DD
    }
    const sD = {
      11: "uraniumLine",
      12: "centrifuge",
      13: "reactorOnline",
      14: "cryoCoolant",
      15: "moreLasers"
    };

    function ID() {
      return TD ? mD.length : kD
    }

    function uD(DD) {
      var ED, aD;
      return null !== (ED = null === (aD = mD[DD - 1]) || void 0 === aD ? void 0 : aD.reactorTier) && void 0 !== ED ? ED : 0
    }

    function yD(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : uD(DD) > 0;
      return aD && !TD ? "hidden" : DD <= ED ? "open" : aD ? ED < 5 ? "hidden" : ED < kD ? "teaser" : "locked" : "locked"
    }

    function SD(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        kind: cD,
        n: mD
      } = jD(DD);
      return {
        key: ED[cD],
        params: {
          [cD]: aD ? String(mD) : mD
        }
      }
    }
    const CD = {
      tier: "coreTierName",
      stage: "coreStageName",
      atomic: "coreAtomicName"
    };

    function FD(DD, ED) {
      return uD(DD) > 0 && ED < kD
    }

    function jD(DD) {
      const ED = uD(DD);
      if (ED > 0) return {
        kind: "atomic",
        n: ED,
        short: `A${ED}`
      };
      const aD = function(DD) {
        return DD >= 6 && DD <= 10 ? DD - 6 + 1 : 0
      }(DD);
      return aD > 0 ? {
        kind: "stage",
        n: aD,
        short: `S${aD}`
      } : {
        kind: "tier",
        n: DD,
        short: String(DD)
      }
    }

    function VD(DD) {
      return mD[Math.max(1, Math.min(DD, mD.length)) - 1]
    }

    function eD(DD, ED) {
      return DD < ED ? function(DD) {
        var ED;
        return null !== (ED = mD[DD]) && void 0 !== ED ? ED : null
      }(DD) : null
    }
    const bD = "baf2CoreRequest";

    function WD(DD) {
      var ED;
      return null !== (ED = DD.baf2CoreOpen) && void 0 !== ED ? ED : kD
    }
    const wD = ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"];

    function MD(DD) {
      return wD.includes(DD)
    }
    const AD = (DD, ED) => ED.map((ED => [ED, [DD]])),
      PD = Object.fromEntries([...AD("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...AD("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...AD("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator", "Wire Mill", "Press", "Splitter", "Alloy Kiln", "Electric Drill", "Assembler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Charge Vault", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Crystal Vat", "Forge Hopper", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Belt Tunnel"]), ...AD("Parts Bench", ["Motor", "Logic Board", "Machine Hull", "Power Coupler", "Voltite Cell", "Star Alloy", "Starframe", "Comet Core"]), ...AD("Tool Bench", ["Recall Beacon", "Wrench", "Iron Hammer", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Sky Pack", "Starbore Drill", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"]), ...AD("Machine Bench", ["Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Synthesizer", "Coolant Mixer"]), ...AD("Parts Bench", ["Heat Exchanger", "Containment Plate"]), ...AD("Parts Bench", ["Focus Lens"]), ...AD("Machine Bench", ["Laser", "Collider"]), ...AD("Atomic Bench", ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Battery Cell", "Reactor Blueprint", "Atomic Bomb", "Nova Bomb"]), ...AD("Tool Bench", ["Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool"]), ...AD("Machine Bench", ["Express Belt", "Fast Loader", "Dense Silo", "Mob Farm", "Wireless Terminal", "Uranium Glass", "Glow Lamp"]), ...AD("Parts Bench", ["Advanced Coupler", "Nova Coupler"]), ...AD("Tool Bench", ["Mob Cage"]), ...AD("Tool Bench", ["Pocket Terminal"]), ...AD("Tool Bench", ["Comet Beacon"]), ...AD("Tool Bench", ["Nova Wrench"])]);
    new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);

    function ND(DD) {
      var ED;
      return null !== (ED = PD[DD]) && void 0 !== ED ? ED : ["Workbench"]
    }

    function GD(DD) {
      return ND(DD)[0]
    }
    mD.slice(1).map(((DD, ED) => `Core Tier ${ED+2}`));
    var tD = aD(10504);
    const KD = ["on", "hud", "off"];

    function HD(DD) {
      return "on" === DD
    }
    const QD = "baf2RxRequest";

    function rD(DD, ED) {
      for (var aD = arguments.length, cD = new Array(aD > 2 ? aD - 2 : 0), mD = 2; mD < aD; mD++) cD[mD - 2] = arguments[mD];
      return {
        baf2RxAt: [DD[0], DD[1], DD[2]],
        baf2RxVerb: ED,
        baf2RxArgs: cD
      }
    }
    const qD = 2,
      BD = 4,
      JD = 8,
      RD = 16,
      XD = 32,
      oD = 64,
      LD = 128,
      xD = 256,
      iD = 512;
    var zD = aD(148);
    const fD = "Mob Farm",
      lD = {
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
      hD = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
      YD = {
        1: 20,
        2: 60,
        3: 120
      },
      UD = "Caged ",
      pD = " Spawner Block";

    function gD(DD) {
      return `lifeform:${(0,zD.nd)(DD)}`
    }

    function ZD(DD) {
      if (!DD) return null;
      if (DD.startsWith(UD)) {
        const ED = DD.slice(6);
        return hD.includes(ED) ? ED : null
      }
      if (DD.endsWith(pD)) {
        const ED = DD.slice(0, -14);
        return void 0 !== lD[ED] ? ED : null
      }
      return null
    }

    function OD(DD) {
      return !0 === DD.mobFarm
    }

    function dD(DD, ED) {
      return YD[lD[ED]] * DD.opMs / 1e3
    }
    const DE = new Map;
    const EE = "baf2IslandsRequest",
      aE = "baf2CoopRequest";

    function cE(DD) {
      const ED = mD.findIndex((ED => ED.unlocks.includes(DD)));
      return ED < 0 ? 1 : ED + 1
    }

    function mE(DD) {
      return Math.floor(DD).toLocaleString("en-US")
    }
    var kE = aD(66394);
    const TE = "baf2TerminalRequest";

    function vE(DD, ED) {
      const aD = "number" === typeof DD ? DD : "one" === DD ? 1 : "stack" === DD ? 99 : ED;
      return Math.min(ED, aD)
    }
    const nE = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];

    function sE(DD) {
      return [0, 1, 2, 3].map((ED => 0 !== (DD & 1 << ED)))
    }

    function IE(DD) {
      const ED = [];
      for (let aD = 8; aD + 2 < DD.length; aD += 3) ED.push([DD[aD], DD[aD + 1], DD[aD + 2]]);
      return {
        focus: [DD[0], DD[1], DD[2]],
        lasers: sE(DD[3]),
        open: sE(DD[4]),
        live: sE(DD[5]),
        on: 1 === DD[6],
        state: nE[DD[7]],
        blockers: ED
      }
    }
    const uE = "baf2ColRequest",
      yE = [{
        item: "Raw Voltite",
        chance: .55
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }],
      SE = [{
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
    const CE = "Biomass",
      FE = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", "Autumn Fern", "Dead Bush", "Cactus", "Red Mushroom", "Brown Mushroom", "Vines", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Palm Sapling", "Pear Sapling", "Cherry Sapling", "Spectral Sapling", "Mango Sapling"];

    function jE(DD) {
      return {
        input: CE,
        inputAmount: 1,
        output: DD,
        outputAmount: 1
      }
    }
    const VE = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthesizer", "Mob Farm", "Coolant Mixer"],
      eE = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
      bE = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
      WE = function(DD, ED) {
        return {
          input: DD,
          inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          output: ED,
          outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bonus: arguments.length > 4 ? arguments[4] : void 0
        }
      },
      wE = function(DD, ED) {
        return {
          ...WE(DD, ED, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
          nuclear: !0
        }
      },
      ME = eE.map((DD => wE(DD, "Biomass", 2))),
      AE = {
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
          recipes: [WE("Raw Iron", "Iron Grit", 2, 1, {
            item: "Gold Grit",
            chance: .05
          }), WE("Raw Copper", "Copper Grit", 2, 1, {
            item: "Iron Grit",
            chance: .1
          }), WE("Raw Gold", "Gold Grit", 2), WE("Messy Stone", "Sand"), WE("Gravel", "Sand"), WE("Raw Voltite", "Voltite Dust", 2), WE("Moonstone", "Moonstone Dust", 4), WE("Wheat Seeds", "Fertiliser"), WE("Raw Uranium", "Uranium Grit", 2), wE("Mossy Messy Stone", "Sand"), ...ME],
          couplable: !0
        },
        Smelter: {
          kind: "Smelter",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [WE("Iron Grit", "Iron Bar"), WE("Copper Grit", "Copper Bar"), WE("Gold Grit", "Gold Bar"), WE("Raw Iron", "Iron Bar"), WE("Raw Copper", "Copper Bar"), WE("Raw Gold", "Gold Bar"), WE("Sand", "Glass"), WE("Messy Stone", "Stone"), ...zD.Gc.map((DD => WE(DD, "Charcoal", 1, 4))), WE("Wheat", "Bread", 1, 2), ...eE.map(((DD, ED) => wE(DD, bE[ED])))],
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
          recipes: [WE("Iron Bar", "Iron Plate"), WE("Gold Bar", "Gold Plate")],
          powerPerOp: 24
        },
        "Wire Mill": {
          kind: "Wire Mill",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [WE("Copper Bar", "Copper Wire", 3)],
          powerPerOp: 24
        },
        "Alloy Kiln": {
          kind: "Alloy Kiln",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [WE("Iron Grit", "Steel Bar", 1, 2)],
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
          recipes: [WE("Raw Iron", "Iron Grit", 3, 1, {
            item: "Gold Grit",
            chance: .05
          }), WE("Raw Copper", "Copper Grit", 3, 1, {
            item: "Iron Grit",
            chance: .1
          }), WE("Raw Gold", "Gold Grit", 3), WE("Raw Voltite", "Voltite Dust", 3), WE("Messy Stone", "Sand", 2), WE("Gravel", "Sand", 2), WE("Moonstone", "Moonstone Dust", 6), WE("Raw Uranium", "Uranium Grit", 3), wE("Mossy Messy Stone", "Sand", 2), ...ME],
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
          table: yE
        },
        "Crystal Vat": {
          kind: "Crystal Vat",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [WE("Coal", "Diamond", 1, 24), WE("Voltite Dust", "Moonstone", 1, 12)],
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
        ...kE.i
      },
      PE = {
        Crusher: [WE("Spent Pellet", "Glow Dust"), WE("Wheat Seeds", "Biomass"), WE("Wheat", "Biomass"), WE("Dead Bush", "Biomass"), WE("Dusk Moss", "Biomass"), WE("Rotten Flesh", "Biomass"), WE("Bone", "Biomass", 2)],
        "Shatter Mill": [WE("Spent Pellet", "Glow Dust"), WE("Wheat Seeds", "Biomass"), WE("Wheat", "Biomass"), WE("Dead Bush", "Biomass"), WE("Dusk Moss", "Biomass"), WE("Rotten Flesh", "Biomass"), WE("Bone", "Biomass", 2), ...zD.Gc.map((DD => WE(DD, "Biomass")))],
        Smelter: [WE("Biomass", "Fertiliser", 2)],
        Press: [WE("Coal", "Graphite", 1, 4)]
      },
      NE = "Power Coupler",
      GE = "Advanced Coupler",
      tE = "Nova Coupler",
      KE = [{
        item: NE,
        level: 1,
        divisor: 2,
        powerPerS: 8
      }, {
        item: GE,
        level: 2,
        divisor: 4,
        powerPerS: 32
      }, {
        item: tE,
        level: 3,
        divisor: 8,
        powerPerS: 128
      }];
    const HE = new Map;

    function QE(DD) {
      var ED, aD;
      return null !== (ED = null !== (aD = DD.fuelSlot) && void 0 !== aD ? aD : DD.couplerSlot) && void 0 !== ED ? ED : null
    }

    function rE(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!DD.couplable) throw new Error(`${DD.kind} takes no Power Coupler`);
      let aD = HE.get(DD);
      aD || (aD = [], HE.set(DD, aD));
      let cD = aD[ED];
      if (!cD) {
        var mD;
        const {
          divisor: kD,
          powerPerS: TD
        } = KE[ED - 1], vD = DD.opMs / kD, nD = void 0 !== DD.fluidMade || void 0 !== DD.cryoMade ? DD.powerPerOp : TD * vD / 1e3;
        cD = {
          ...DD,
          fuelSlot: null,
          couplerSlot: null !== (mD = QE(DD)) && void 0 !== mD ? mD : void 0,
          opMs: vD,
          powerPerOp: nD,
          coupled: !0
        }, ED > 1 && (cD = {
          ...cD,
          couplerLevel: ED
        }), aD[ED] = cD
      }
      return cD
    }
    const qE = new Map;
    const BE = new Map;

    function JE(DD, ED) {
      if (null === ED || (aD = ED, !FE.includes(aD))) return DD;
      var aD;
      let cD = BE.get(ED);
      return cD || (cD = {
        ...DD,
        recipes: [jE(ED)]
      }, BE.set(ED, cD)), cD
    }

    function RE(DD) {
      return !0 === DD.synth
    }
    const XE = (DD, ED, aD, cD) => ({
        output: DD,
        outputAmount: ED,
        tier: aD,
        inputs: cD.map((DD => {
          let [ED, aD] = DD;
          return {
            item: ED,
            amount: aD
          }
        }))
      }),
      oE = Object.fromEntries([XE("Conveyor Belt", 4, 1, [
        ["Iron Bar", 2]
      ]), XE("Motor", 1, 2, [
        ["Iron Plate", 2],
        ["Copper Wire", 6],
        ["Iron Bar", 1]
      ]), XE("Splitter", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), XE("Logic Board", 1, 3, [
        ["Gold Plate", 1],
        ["Copper Wire", 6],
        ["Glass", 1]
      ]), XE("Machine Hull", 1, 3, [
        ["Steel Bar", 4],
        ["Iron Plate", 2]
      ]), XE("Power Coupler", 1, 3, [
        ["Logic Board", 1],
        ["Copper Wire", 4],
        ["Iron Plate", 2]
      ]), XE("Sorting Gate", 2, 3, [
        ["Iron Plate", 2],
        ["Copper Wire", 4]
      ]), XE("Belt Loader", 1, 3, [
        ["Iron Plate", 2],
        ["Motor", 1]
      ]), XE("Voltite Cell", 1, 4, [
        ["Voltite Dust", 2],
        ["Steel Bar", 1],
        ["Copper Wire", 4]
      ]), XE("Fast Belt", 4, 4, [
        ["Conveyor Belt", 4],
        ["Motor", 1],
        ["Steel Bar", 1]
      ]), XE("Star Alloy", 1, 5, [
        ["Moonstone Dust", 1],
        ["Steel Bar", 2],
        ["Voltite Cell", 1]
      ]), XE("Starframe", 1, 10, [
        ["Star Alloy", 4],
        ["Machine Hull", 2]
      ]), XE("Comet Core", 1, 5, [
        ["Comet Shard", 8]
      ]), XE("Belt Lift", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 2]
      ]), XE("Belt Drop", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), XE("Belt Tunnel", 2, 6, [
        ["Conveyor Belt", 2],
        ["Steel Bar", 4],
        ["Machine Hull", 1]
      ]), XE("Fluid Pipe", 8, 11, [
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), XE("Fluid Tank", 1, 11, [
        ["Glass", 4],
        ["Iron Plate", 2],
        ["Steel Bar", 1]
      ]), XE("Heat Exchanger", 1, 11, [
        ["Copper Wire", 4],
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), XE("Containment Plate", 2, 11, [
        ["Steel Bar", 2],
        ["Star Alloy", 1]
      ]), XE("Focus Lens", 1, 14, [
        ["Diamond", 3],
        ["Moonstone", 2],
        ["Glass", 2],
        ["Glow Dust", 1]
      ]), XE("Graphite Block", 1, 12, [
        ["Graphite", 4]
      ]), XE("Fuel Rod", 1, 12, [
        ["Uranium Pellet", 1],
        ["Graphite", 1],
        ["Steel Bar", 2]
      ]), XE("Coolant Channel", 1, 12, [
        ["Heat Exchanger", 1],
        ["Steel Bar", 1]
      ]), XE("Reactor Frame", 4, 12, [
        ["Containment Plate", 1],
        ["Steel Bar", 1]
      ]), XE("Reactor Glass", 4, 12, [
        ["Glass", 2],
        ["Steel Bar", 1]
      ]), XE("Reactor Port", 1, 12, [
        ["Containment Plate", 2],
        ["Motor", 1],
        ["Logic Board", 1]
      ]), XE("Battery Cell", 1, 11, [
        ["Voltite Cell", 1],
        ["Containment Plate", 1],
        ["Logic Board", 1]
      ]), XE("Advanced Coupler", 1, 13, [
        ["Power Coupler", 1],
        ["Star Alloy", 1],
        ["Logic Board", 2]
      ]), XE("Nova Coupler", 1, 15, [
        ["Nova Matter", 1],
        ["Star Alloy", 2],
        ["Logic Board", 1]
      ])].map((DD => [DD.output, DD]))),
      LE = new Map;

    function xE(DD, ED) {
      let aD = AE[DD];
      if (ED.atomic && (aD = function(DD) {
          const ED = PE[DD.kind];
          if (!ED) return DD;
          let aD = qE.get(DD.kind);
          if (!aD) {
            const cD = new Set(ED.map((DD => DD.input))),
              mD = DD.recipes.filter((DD => !cD.has(DD.input)));
            aD = {
              ...DD,
              recipes: [...mD, ...ED]
            }, qE.set(DD.kind, aD)
          }
          return aD
        }(aD)), aD.synth) return JE(aD, ED.taught);
      if (ED.coupled && aD.couplable) return rE(aD, ED.level);
      const cD = aD.inputSlots && null !== ED.taught ? oE[ED.taught] : void 0;
      if (!cD) return aD;
      const mD = `${DD}|${cD.output}`;
      let kD = LE.get(mD);
      return kD || (kD = {
        ...aD,
        bench: cD
      }, LE.set(mD, kD)), kD
    }
    const iE = ["Diamond", "Moonstone"];

    function zE(DD) {
      return new Set(DD.flatMap((DD => DD.bonus ? [DD.output, DD.bonus.item] : [DD.output])).filter((DD => !iE.includes(DD))))
    }
    const fE = Object.values(AE).flatMap((DD => DD.recipes));
    zE(fE.filter((DD => !0 !== DD.nuclear))), zE([...fE.filter((DD => !0 === DD.nuclear)), ...Object.values(PE).flat()]);

    function lE(DD) {
      return null === DD.inputSlot && void 0 === DD.inputSlots && void 0 === DD.powerMade && void 0 === DD.fluidMade && !DD.treeCutter && void 0 === DD.table
    }

    function hE(DD) {
      return !0 === DD.treeCutter
    }
    const YE = ["Voltite Cell"];

    function UE(DD) {
      var ED, aD;
      return null !== (ED = null === (aD = DD.fuels) || void 0 === aD ? void 0 : aD.some((DD => YE.includes(DD)))) && void 0 !== ED && ED
    }
    const pE = {
        Coal: 32e3,
        Charcoal: 32e3,
        ...Object.fromEntries(zD.Gc.map((DD => [DD, 8e3]))),
        ...Object.fromEntries(zD.Rc.map((DD => [DD, 2e3]))),
        "Voltite Cell": 12e4
      },
      gE = {
        "Coal Deposit": "Coal",
        "Iron Deposit": "Raw Iron",
        "Stone Deposit": "Messy Stone",
        "Copper Deposit": "Raw Copper",
        "Gold Deposit": "Raw Gold",
        "Voltite Deposit": "Raw Voltite",
        "Uranium Deposit": "Raw Uranium"
      },
      ZE = {
        "Uranium Deposit": 4e3
      };

    function OE(DD) {
      var ED;
      return null !== (ED = Object.keys(gE).find((ED => gE[ED] === DD))) && void 0 !== ED ? ED : null
    }

    function dE(DD) {
      return VE.includes(DD)
    }

    function Da(DD) {
      return !0 !== DD.nuclear || vD()
    }
    var Ea = aD(442);
    var aa = aD(10585),
      ca = aD(10517),
      ma = aD(10595),
      ka = aD(10579);
    const Ta = "Reactor Controller",
      va = "Reactor Port",
      na = "Battery Cell",
      sa = ["fuel", "water", "waste"],
      Ia = {
        fuel: va,
        water: "Reactor Port|meta|rot1|Water",
        waste: "Reactor Port|meta|rot1|Waste"
      },
      ua = {
        1: [0, 0, 1],
        2: [1, 0, 0],
        3: [0, 0, -1],
        4: [-1, 0, 0]
      },
      ya = {
        reactor: {
          min: 4,
          max: 12
        },
        battery: {
          min: 2,
          max: 12
        }
      },
      Sa = "Reactor Frame",
      Ca = "Reactor Glass",
      Fa = {
        edge: [Sa],
        cap: [Ca, va],
        wall: [Ca, va],
        inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
        ctrl: [Ta]
      },
      ja = {
        edge: [na],
        cap: [na],
        wall: [na],
        inside: [na],
        ctrl: [na]
      },
      Va = ["edge", "cap", "wall", "inside"],
      ea = ["Reactor Slag"];

    function ba(DD) {
      return ea.includes(Wa(DD))
    }

    function Wa(DD) {
      const ED = DD.indexOf("|");
      return ED < 0 ? DD : DD.slice(0, ED)
    }

    function wa(DD) {
      return Wa(DD) === Ta ? "reactor" : null
    }

    function Ma(DD) {
      return Wa(DD) !== va ? null : DD.endsWith("|Water") ? "water" : DD.endsWith("|Waste") ? "waste" : "fuel"
    }

    function Aa(DD) {
      const ED = Ma(DD);
      return null === ED ? null : Ga(Ia[sa[(sa.indexOf(ED) + 1) % sa.length]], function(DD) {
        return DD.includes(Pa)
      }(DD))
    }
    const Pa = "|meta|rot1|Formed",
      Na = new Set([Sa, Ca, va]);

    function Ga(DD, ED) {
      var aD;
      const cD = Wa(DD);
      if (!Na.has(cD)) return DD;
      if (cD !== va) return ED ? cD + Pa : cD;
      const mD = null !== (aD = Ma(DD)) && void 0 !== aD ? aD : "fuel";
      return ED ? "fuel" === mD ? cD + Pa : `${cD}${Pa}|${"water"===mD?"Water":"Waste"}` : Ia[mD]
    }

    function ta(DD, ED) {
      const aD = Ya(DD, ED);
      if ("Air" === aD) return !1;
      const cD = "reactor" === DD ? Fa : ja;
      return Va.some((DD => cD[DD].includes(aD))) || "reactor" === DD && ea.includes(aD)
    }

    function Ka(DD) {
      return ya[DD]
    }

    function Ha(DD) {
      var ED;
      return null !== (ED = ua[DD]) && void 0 !== ED ? ED : ua[1]
    }

    function Qa(DD) {
      const [ED, , aD] = Ha(DD);
      return [aD, 0, -ED]
    }

    function ra(DD, ED, aD, cD, mD, kD) {
      return {
        ctrl: [DD[0], DD[1], DD[2]],
        rot: ua[ED] ? ED : 1,
        w: aD,
        h: cD,
        d: mD,
        cu: kD[0],
        cv: kD[1]
      }
    }

    function qa(DD, ED) {
      return "reactor" === DD ? [Math.floor((ED - 1) / 2), 0] : [0, 0]
    }

    function Ba(DD, ED, aD, cD, mD) {
      let kD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : DD.rot;
      if (aD === DD.w && cD === DD.h && mD === DD.d && kD === DD.rot) return DD;
      const [TD] = qa(ED, DD.w);
      if (DD.cu === TD && DD.cv <= 1) return ra(DD.ctrl, kD, aD, cD, mD, qa(ED, aD));
      const vD = (DD, ED) => Math.max(1, Math.min(ED, DD));
      return ra(DD.ctrl, kD, aD, cD, mD, [vD(DD.cu, aD - 2), 0 === DD.cv ? 0 : vD(DD.cv, cD - 2)])
    }
    const Ja = 11,
      Ra = 2 * Ja + 1;
    new Uint8Array(Ra * Ra * Ra);

    function Xa(DD) {
      return DD.w * DD.h * DD.d
    }

    function oa(DD) {
      const ED = Qa(DD.rot);
      return [DD.ctrl[0] - ED[0] * DD.cu, DD.ctrl[1] - DD.cv, DD.ctrl[2] - ED[2] * DD.cu]
    }

    function La(DD) {
      return DD.cv * DD.d * DD.w + DD.cu
    }

    function xa(DD, ED) {
      const aD = ED % DD.w,
        cD = Math.floor(ED / DD.w) % DD.d;
      return [aD, Math.floor(ED / (DD.w * DD.d)), cD]
    }

    function ia(DD, ED) {
      const [aD, cD, mD] = xa(DD, ED), kD = oa(DD), TD = Ha(DD.rot), vD = Qa(DD.rot);
      return [kD[0] + vD[0] * aD - TD[0] * mD, kD[1] + cD, kD[2] + vD[2] * aD - TD[2] * mD]
    }

    function za(DD, ED) {
      const aD = oa(DD),
        cD = Ha(DD.rot),
        mD = Qa(DD.rot),
        kD = ED[0] - aD[0],
        TD = ED[2] - aD[2],
        vD = kD * mD[0] + TD * mD[2],
        nD = -(kD * cD[0] + TD * cD[2]),
        sD = ED[1] - aD[1];
      return vD < 0 || vD >= DD.w || sD < 0 || sD >= DD.h || nD < 0 || nD >= DD.d ? -1 : (sD * DD.d + nD) * DD.w + vD
    }

    function fa(DD, ED) {
      if (ED === La(DD)) return "ctrl";
      const [aD, cD, mD] = xa(DD, ED), kD = 0 === cD || cD === DD.h - 1, TD = Number(0 === aD || aD === DD.w - 1) + Number(kD) + Number(0 === mD || mD === DD.d - 1);
      return TD >= 2 ? "edge" : 1 === TD ? kD ? "cap" : "wall" : "inside"
    }

    function la(DD, ED) {
      const [aD, cD, mD] = xa(DD, ED);
      return 0 === aD || aD === DD.w - 1 || 0 === cD || cD === DD.h - 1 || 0 === mD || mD === DD.d - 1 ? -1 : ((cD - 1) * (DD.d - 2) + (mD - 1)) * (DD.w - 2) + (aD - 1)
    }

    function ha(DD, ED) {
      const aD = DD.w - 2,
        cD = DD.d - 2,
        mD = ED % aD + 1,
        kD = Math.floor(ED / aD) % cD + 1;
      return ((Math.floor(ED / (aD * cD)) + 1) * DD.d + kD) * DD.w + mD
    }

    function Ya(DD, ED) {
      const aD = Wa(ED);
      return "reactor" === DD && aD === Ta ? Sa : aD
    }

    function Ua(DD, ED, aD) {
      const cD = "ctrl" === ED ? Wa(aD) : Ya(DD, aD);
      return ("reactor" === DD ? Fa : ja)[ED].includes(cD) ? "ok" : "Air" === cD ? "missing" : ta(DD, aD) ? "wrong" : "blocked"
    }

    function pa(DD, ED) {
      return "battery" === DD ? na : "inside" === ED ? null : function(DD, ED) {
        if ("inside" === ED || "ctrl" === ED || "battery" === DD) return null;
        return "edge" === ED ? Sa : Ca
      }(DD, ED)
    }
    const ga = {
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
      Za = "Collider",
      Oa = "Laser",
      da = "Star Alloy",
      Dc = "Glow Dust",
      Ec = [Za, "_Collider Focus"];

    function ac(DD) {
      return Ec.indexOf(Wa(DD))
    }

    function cc(DD) {
      return Wa(DD) === Oa
    }

    function mc(DD) {
      return [
        [DD[0], DD[1], DD[2]],
        [DD[0], DD[1] + 1, DD[2]]
      ]
    }
    const kc = [
      [0, 0, -1],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0]
    ];

    function Tc(DD, ED, aD) {
      const cD = kc[ED];
      return [DD[0] + cD[0] * aD, DD[1], DD[2] + cD[2] * aD]
    }

    function vc(DD, ED) {
      if (ED[1] !== DD[1]) return null;
      const aD = ED[0] - DD[0],
        cD = ED[2] - DD[2];
      if (0 !== aD === (0 !== cD)) return null;
      const mD = Math.abs(aD + cD);
      if (mD > ga.LASER_D) return null;
      return {
        dir: cD < 0 ? 0 : aD > 0 ? 1 : cD > 0 ? 2 : 3,
        Pv: mD
      }
    }

    function nc(DD, ED, aD) {
      const cD = ED => Math.abs(DD[0] - ED[0]) <= 1 && Math.abs(DD[1] - ED[1]) <= 1;
      return cD(ED) || cD(aD)
    }

    function sc(DD, ED) {
      return function(DD, ED, aD, cD) {
        return [0, 1, 2, 3].map((mD => {
          for (let kD = 1; kD <= ga.LASER_D; kD++) {
            const TD = Tc(DD, mD, kD);
            if (nc([TD[0], TD[2]], ED, aD) || !cD(TD)) return !1
          }
          return !0
        }))
      }(mc(DD)[1], ED.spawnXZ, ED.coreXZ, (DD => DD[1] >= aa.o && DD[1] < aa.o + aa.r && DD[0] >= ED.minXZ[0] && DD[0] <= ED.maxXZ[0] && DD[2] >= ED.minXZ[1] && DD[2] <= ED.maxXZ[1]))
    }
    const Ic = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];

    function uc(DD) {
      return Math.max(48 + 16 * DD, VD(DD).machineAllowance)
    }
    const yc = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];

    function Sc(DD) {
      const ED = DD.split("|")[0];
      return yc.includes(ED) ? "Solar Panel" : ED === ma.b ? "Fluid Pipe" : ac(ED) >= 0 ? "Collider" : (aD = ED, Ic.includes(aD) ? ED : null);
      var aD
    }
    const Cc = "buildAFactory2Game:solarPanelDescription";
    const Fc = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];

    function jc(DD, ED) {
      var aD;
      return null !== (aD = Fc.find((aD => {
        var cD;
        return (null !== (cD = DD.level(aD)) && void 0 !== cD ? cD : 0) >= ED
      }))) && void 0 !== aD ? aD : null
    }
    const Vc = "buildAFactory2Game:";
    let ec = null;
    const bc = {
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
      Wc = {
        "Mob Farm": "lookFarmEmpty",
        "Dense Silo": "lookDenseSilo",
        "Glow Lamp": "lookGlowLamp"
      },
      wc = {
        "Forge Hopper": "lookForgeHopperNuclear"
      },
      Mc = {
        "Loot Chest": `${Vc}lookRuinChestName`
      };

    function Ac(DD, ED) {
      var aD, cD, mD;
      let kD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ED;
      if ("Solar Panel" === Sc(ED)) return {
        name: (0, zD.sd)(DD.displayName("Solar Panel")),
        detail: Cc,
        detailItem: null
      };
      const TD = ED.endsWith(" Ore"),
        nD = (ec ??= new Set([...Object.keys((0, ca.g)()), ...Object.keys((0, ma.q)())].map((DD => DD.split("|")[0]))), ec).has(ED),
        sD = TD || nD ? null : function(DD) {
          var ED;
          return DD.endsWith(" Log") && !DD.startsWith("Barkless ") ? "lookLog" : DD.endsWith(" Sapling") ? "lookSapling" : DD.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (ED = bc[DD]) && void 0 !== ED ? ED : null
        }(ED);
      if (!DD.isBlock(ED) || !TD && !nD && null === sD) return null;
      const ID = null !== (aD = Mc[ED]) && void 0 !== aD ? aD : (0, zD.Jb)(ED, null !== (cD = DD.displayName(kD)) && void 0 !== cD ? cD : DD.displayName(ED));
      if (null !== sD) return {
        name: ID,
        detail: `${Vc}${sD}`,
        detailItem: null
      };
      const uD = null !== (mD = Wc[ED]) && void 0 !== mD ? mD : vD() ? wc[ED] : void 0;
      if (nD && void 0 !== uD) return {
        name: ID,
        detail: `${Vc}${uD}`,
        detailItem: null
      };
      const yD = gE[ED];
      if (void 0 !== yD) return {
        name: ID,
        detail: `${Vc}lookDeposit`,
        detailItem: (0, zD.Jb)(yD, DD.displayName(yD))
      };
      const SD = DD.harvestLevel(ED);
      if (TD && "rock" === DD.harvestType(ED) && 0 !== SD) {
        const ED = jc(DD, null !== SD && void 0 !== SD ? SD : 0);
        if (ED === Fc[0]) return {
          name: ID,
          detail: `${Vc}lookAnyPickaxe`,
          detailItem: null
        };
        if (null !== ED) return {
          name: ID,
          detail: `${Vc}lookPickaxe`,
          detailItem: (0, zD.Jb)(ED, DD.displayName(ED))
        }
      }
      return {
        name: ID,
        detail: (0, zD.sd)(DD.description(ED)),
        detailItem: null
      }
    }

    function Pc(DD) {
      return DD < aa.o - 24
    }
    const Nc = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);
    const Gc = "Wrench",
      tc = "Nova Wrench";

    function Kc(DD) {
      return DD === Gc || DD === tc
    }
    const Hc = [...aa.O, "Belt Lift", "Belt Drop"];
    const Qc = ["Belt Lift", "Belt Drop"],
      rc = {
        leftRight: "leftFront",
        leftFront: "frontRight",
        frontRight: null
      };

    function qc(DD) {
      return DD.split("|")[0]
    }

    function Bc(DD) {
      const ED = /\|rot(\d)/.exec(DD);
      return ED ? Number(ED[1]) : 1
    }

    function Jc(DD) {
      return DD % 4 + 1
    }

    function Rc(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      return 1 === ED && "" === aD ? DD : `${DD}|meta|rot${ED}${aD}`
    }

    function Xc(DD) {
      return qc(DD) === aa.C ? (0, aa.V)(DD) ? "gateRight" : "gateLeft" : (0, aa.bb)(DD)
    }

    function oc(DD) {
      const ED = qc(DD),
        aD = Bc(DD);
      if (aa.O.includes(ED)) return (0, aa.P)(ED, Jc(aD), null);
      if (ED === aa.i) return (0, aa.gb)(Jc(aD), (0, aa.Z)(DD));
      if (ED === aa.G) {
        const cD = rc[(0, aa.bb)(DD)];
        return null === cD ? Rc(ED, Jc(aD)) : Rc(ED, aD, aa.J[cD])
      }
      return ED === aa.C ? (0, aa.V)(DD) ? Rc(ED, Jc(aD)) : Rc(ED, aD, aa.l) : ka.b.includes(ED) && !Qc.includes(ED) || dE(ED) ? Rc(ED, Jc(aD)) : null
    }

    function Lc(DD) {
      return ka.b.includes(DD) || dE(DD) || null !== Sc(DD)
    }

    function xc(DD) {
      return "Solar Panel" === Sc(DD)
    }
    const ic = "buildAFactory2Game:",
      zc = {
        leftFront: `${ic}lookSplitDetail_leftFront`,
        frontRight: `${ic}lookSplitDetail_frontRight`,
        gateRight: `${ic}lookGateDetail_gateRight`
      };

    function fc(DD, ED) {
      var aD;
      let cD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const mD = Xc(DD),
        kD = null === mD ? null : `${ic}${mD.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${mD}`,
        TD = null === mD ? null : null !== (aD = zc[mD]) && void 0 !== aD ? aD : null;
      if (Kc(ED) && cD) {
        const aD = qc(DD);
        return ED === tc && vD() && function(DD) {
          return Hc.includes(qc(DD))
        }(DD) ? {
          mode: kD,
          detail: TD,
          next: `${ic}lookNovaWrenchRun`,
          nextState: null
        } : {
          mode: kD,
          detail: TD,
          next: Lc(aD) && !xc(aD) ? `${ic}lookWrenchPickUp` : null,
          nextState: null
        }
      }
      const nD = Kc(ED) ? oc(DD) : null;
      if (null === nD) return {
        mode: kD,
        detail: TD,
        next: null,
        nextState: null
      };
      const sD = Xc(nD);
      return null === sD || Bc(nD) !== Bc(DD) ? {
        mode: kD,
        detail: TD,
        next: `${ic}lookWrenchTurn`,
        nextState: null
      } : {
        mode: kD,
        detail: TD,
        next: `${ic}lookWrenchNext`,
        nextState: `${ic}lookWrenchState_${sD}`
      }
    }
    const lc = ["running", "noFuel", "noInput", "outputFull", "noDeposit", "badInput", "noPower", "powerFull", "notTaught", "noTree", "treeGrowing", "noSky", "noCrops", "cropsGrowing", "fluidFull", "noWater", "noSpring", "allVoided", "noOutlet"];
    const hc = "Arc Caster",
      Yc = {
        Helmet: "Voltplate Helmet",
        Chestplate: "Voltplate Chestplate",
        Gauntlets: "Voltplate Gauntlets",
        Leggings: "Voltplate Leggings",
        Boots: "Voltplate Boots"
      },
      Uc = (Object.values(Yc), "Jet Chestplate"),
      pc = "Nova Jet Chestplate",
      gc = {
        Helmet: "Nova Helmet",
        Chestplate: "Nova Chestplate",
        Gauntlets: "Nova Gauntlets",
        Leggings: "Nova Leggings",
        Boots: "Nova Boots"
      },
      Zc = Object.values(gc);

    function Oc(DD, ED, aD) {
      return Math.min(function(DD) {
        return vD() && uD(DD) >= 5 ? 20 : 10
      }(aD), Math.floor(function(DD, ED) {
        return Math.max(0, DD) + (vD() ? Math.max(0, ED) : 0)
      }(DD, ED) / 5))
    }

    function dc(DD, ED, aD) {
      const cD = Oc(ED, aD, DD),
        mD = uD(DD),
        kD = (mD >= 3 ? 55 : mD >= 1 ? 50 : DD >= 8 ? 45 : 30) + cD,
        TD = Math.max(100 + cD, 2 * kD);
      return {
        arcDamage: kD,
        arcPierce: DD >= 7 ? 2 : 1,
        arcChain: DD >= 10,
        barrierMax: (mD >= 4 ? 100 : mD >= 2 ? 90 : DD >= 9 ? 80 : DD >= 6 ? 60 : 40) + 5 * cD,
        barrierRegenPerS: mD >= 5 ? 20 : DD >= 9 ? 16 : 8,
        novaShieldMax: 150 + 5 * cD,
        novaShieldRegenPerS: 32,
        bladeDamage: TD,
        bladePunch: Math.round(.5 * TD),
        forgeRank: cD
      }
    }
    const Dm = {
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
    var Em = aD(40080),
      am = aD(5e3),
      cm = aD(4997),
      mm = aD(25),
      km = aD(2238),
      Tm = aD(1407),
      nm = aD(1415),
      sm = aD(1399),
      Im = aD.n(sm);

    function um(DD) {
      return !0 === DD.field
    }
    const ym = new Set(["Iron Bar", "Copper Bar", "Gold Bar", "Steel Bar", "Iron Plate", "Motor", "Logic Board", "Relay Coil", "Machine Hull", "Voltite Cell", "Diamond", "Comet Core", "Fluid Tank", "Uranium Pellet", "Spent Pellet", "Plutonium Pellet", "Heat Exchanger", "Battery Cell", "Containment Plate", "Focus Lens", "Fuel Rod"]);

    function Sm(DD) {
      return ym.has(DD) ? `buildAFactory2Game:itemPlural_${(0,zD.nd)(DD)}` : null
    }
    var Cm = aD(1522),
      Fm = aD(1911),
      jm = aD(2915),
      Vm = aD(2729),
      em = aD(1940),
      bm = aD(43237),
      Wm = aD(28),
      wm = aD(43228),
      Mm = aD(46164);
    const Am = "baf2QuestView",
      Pm = "baf2PlayerY",
      Nm = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
    class Gm {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => {};
        this.requestBook = DD, this.view = {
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
      set(DD, ED) {
        var aD, cD, mD, kD, TD, vD, nD, sD;
        const ID = JSON.stringify(DD.baf2QuestName) === JSON.stringify(this.view.name),
          uD = new Set(this.view.rows.filter((DD => DD.done)).map((DD => DD.id))),
          yD = new Set(this.view.rows.filter((DD => DD.justFinished)).map((DD => DD.id))),
          SD = DD.baf2QuestSide,
          CD = null !== SD && !0 === DD.baf2QuestSideFocus;
        let FD = !1,
          jD = 0;
        const VD = DD.baf2QuestSteps.map((DD => {
            const ED = Jm(DD, Nm.has(DD[0]) ? DD[0] : "" + jD++),
              aD = ID && ED.done && !uD.has(ED.id);
            return ED.justFinished = aD || ID && ED.done && yD.has(ED.id), FD ||= aD, ED
          })),
          eD = Bm(VD);
        eD >= 0 && !CD && (VD[eD].current = !0);
        const bD = !ID && null !== DD.baf2QuestName,
          WD = JSON.stringify(SD && [SD[0], SD[1]]),
          wD = WD === JSON.stringify(null !== (aD = null === (cD = this.view.side) || void 0 === cD ? void 0 : cD.name) && void 0 !== aD ? aD : null),
          MD = null !== SD && !this.sidesSeen.has(WD);
        MD && this.sidesSeen.add(WD), this.serverTutorial = null !== (mD = DD.baf2QuestTutorial) && void 0 !== mD ? mD : "on", (null !== (kD = DD.baf2QuestTutorialSeq) && void 0 !== kD ? kD : 0) >= this.pickSeq && this.endPick();
        const AD = !ID || !wD || DD.baf2QuestTier !== this.view.tier;
        this.view = {
          name: DD.baf2QuestName,
          rows: VD,
          reward: DD.baf2QuestReward,
          goal: DD.baf2QuestGoal,
          pulse: this.view.pulse + (FD || bD ? 1 : 0),
          itemNames: ED,
          side: SD && {
            name: [SD[0], SD[1]],
            row: {
              ...Jm(SD[2], "side"),
              current: CD
            },
            goal: null !== (TD = SD[3]) && void 0 !== TD ? TD : null
          },
          sideCameUpAt: MD ? Date.now() : this.view.sideCameUpAt,
          tier: DD.baf2QuestTier,
          core: DD.baf2QuestCore,
          chapters: this.view.chapters,
          also: null !== (vD = DD.baf2QuestAlso) && void 0 !== vD ? vD : [],
          depth: null !== (nD = DD.baf2QuestDepth) && void 0 !== nD ? nD : null,
          tutorial: null !== (sD = this.pickedTutorial) && void 0 !== sD ? sD : this.serverTutorial,
          tutorialKnown: !0
        }, this.Ou(), FD && this.scheduleClear(), AD && this.requestBook()
      }
      setTutorial(DD) {
        return this.endPick(), this.pickedTutorial = DD, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
          this.pickTimer = null, this.pickedTutorial = null, this.view = {
            ...this.view,
            tutorial: this.serverTutorial
          }, this.Ou()
        }), Mm.b), this.view = {
          ...this.view,
          tutorial: DD
        }, this.Ou(), this.pickSeq
      }
      onPlayerY(DD) {
        const ED = Math.floor(DD);
        ED !== this.playerY && (this.playerY = ED, this.view.depth && Wm.l.Ou(Pm, ED))
      }
      lastPlayerY() {
        return this.playerY
      }
      setBook(DD) {
        this.view = {
          ...this.view,
          chapters: DD.baf2BookChapters
        }, this.Ou()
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
            rows: this.view.rows.map((DD => DD.justFinished ? {
              ...DD,
              justFinished: !1
            } : DD))
          }, this.Ou()
        }), 2400)
      }
      Ou() {
        Wm.l.Ou(Am, this.view, !0)
      }
    }

    function tm(DD, ED) {
      return DD.sideCameUpAt > 0 && ED - DD.sideCameUpAt < 2400
    }

    function Km(DD) {
      return (null === DD.name || Hm(DD)) && null === DD.side && null !== DD.chapters
    }

    function Hm(DD) {
      var ED;
      return "quest_forgeOngoing" === (null === (ED = DD.name) || void 0 === ED ? void 0 : ED[0])
    }

    function Qm(DD) {
      return DD.filter((DD => !Nm.has(DD.key)))
    }

    function rm(DD) {
      return DD.key.startsWith("stepCraft")
    }

    function qm(DD, ED) {
      const aD = new Set,
        cD = DD.side ? [...DD.rows, DD.side.row] : DD.rows;
      for (const kD of cD)
        if (!kD.done) {
          !kD.item || ED && !rm(kD) || aD.add(kD.item);
          for (const [DD, ED, cD] of null !== (mD = kD.chips) && void 0 !== mD ? mD : []) {
            var mD;
            ED < cD && aD.add(DD)
          }
        } return aD
    }

    function Bm(DD) {
      const ED = DD.findIndex((DD => !DD.done && !DD.away));
      return ED >= 0 ? ED : DD.findIndex((DD => !DD.done))
    }

    function Jm(DD, ED) {
      let [aD, cD, mD, kD, TD, vD, nD, sD, ID, uD] = DD;
      return {
        id: ED,
        key: aD,
        params: cD,
        item: mD,
        amount: kD,
        total: TD,
        done: vD,
        chips: null !== nD && void 0 !== nD ? nD : null,
        current: !1,
        away: !0 === sD,
        madeFor: null !== ID && void 0 !== ID ? ID : [],
        also: null !== uD && void 0 !== uD ? uD : [],
        justFinished: !1
      }
    }
    const Rm = "baf2QuestItems",
      Xm = new Set;
    let om = new Set,
      Lm = null;

    function xm(DD) {
      var ED;
      const aD = HD(DD.tutorial),
        cD = aD ? qm(DD, !0) : Xm;
      "inventory" === (null === (ED = Tm.f.topDialog()) || void 0 === ED ? void 0 : ED.menu) ? (Lm = null, (0, wm.x)(cD)) : Lm = cD;
      const mD = aD ? qm(DD, !1) : Xm;
      (0, bm.c)(mD, om) || (om = mD, Wm.l.Ou(Rm, om))
    }

    function im() {
      const DD = Wm.l.subscribe(Am, xm),
        ED = Wm.l.subscribe("appManagerUpdated|menuStack", (DD => {
          "inventory" === (0, nm.u)(DD) && (() => {
            if (Lm) {
              const DD = Lm;
              Lm = null, (0, wm.x)(DD)
            }
          })()
        }));
      return () => {
        Wm.l.unsubscribe(DD), Wm.l.unsubscribe(ED)
      }
    }

    function zm() {
      return (0, em.b)(Rm, (() => om))
    }
    var fm = aD(66380);
    const lm = [{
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

    function hm(DD, ED) {
      return [`Deposit Seed (${DD})`, {
        item: gE[`${DD} Deposit`],
        amount: ED
      }]
    }
    const Ym = Object.fromEntries([hm("Coal", 8), hm("Iron", 8), hm("Copper", 8), hm("Gold", 6), hm("Voltite", 4), hm("Uranium", 4)]),
      Um = "Relay Coil",
      pm = new Map;

    function gm(DD) {
      let ED = pm.get(DD);
      if (!ED) {
        const aD = Math.max(1, DD);
        ED = lm.filter((DD => {
          var ED;
          return aD >= DD.fromTier && aD <= (null !== (ED = DD.untilTier) && void 0 !== ED ? ED : 1 / 0)
        })).map((DD => DD.later && aD >= DD.later.tier ? {
          ...DD,
          weight: DD.later.weight
        } : DD)), pm.set(DD, ED)
      }
      return ED
    }

    function Zm(DD) {
      return gm(DD).some((DD => {
        let {
          item: ED
        } = DD;
        return ED === Um
      }))
    }

    function Om(DD) {
      return DD.startsWith("Deposit Seed (")
    }

    function dm(DD, ED) {
      const aD = gm(DD);
      return ED ? aD.filter((DD => ED(DD.item))) : aD
    }

    function Dk(DD) {
      return DD.reduce(((DD, ED) => DD + ED.weight), 0)
    }

    function Ek(DD, ED) {
      const aD = dm(DD, ED),
        cD = Dk(aD);
      return aD.map((DD => ({
        find: DD,
        chance: DD.weight / cD
      })))
    }
    const ak = 6e4,
      ck = new Intl.NumberFormat("en-US");

    function mk(DD, ED) {
      const aD = DD >= 10 ? Math.round(DD) : Math.round(10 * DD) / 10;
      return 0 === aD ? "0" : `${ED}${ck.format(aD)}`
    }

    function kk(DD) {
      return DD < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? ck.format(DD) : DD < 1e6 ? `${DD<1e5?Math.floor(DD/100)/10:Math.floor(DD/1e3)}k` : Math.floor(DD / 1e5) / 10 + "M"
    }

    function Tk(DD) {
      return DD < 0 ? "\u2212" + -DD : String(DD)
    }

    function vk(DD, ED) {
      const aD = Math.max(1, Math.round(ED));
      if (aD < 60) return DD("buildAFactory2Game:durationSeconds", {
        seconds: String(aD)
      });
      const cD = Math.round(aD / 60);
      if (cD < 60) return DD("buildAFactory2Game:durationMinutes", {
        minutes: String(cD)
      });
      const mD = String(Math.floor(cD / 60));
      return cD % 60 === 0 ? DD("buildAFactory2Game:durationWholeHours", {
        hours: mD
      }) : DD("buildAFactory2Game:durationHours", {
        hours: mD,
        minutes: String(cD % 60)
      })
    }
    var nk = aD(66386),
      sk = aD(1435);

    function Ik(DD, ED) {
      return null !== DD && DD > ED + 1
    }

    function uk(DD) {
      const ED = 100 * DD;
      return String(ED <= 0 || ED >= 1 ? Math.round(ED) : Math.max(.1, Math.round(10 * ED) / 10))
    }

    function yk(DD) {
      let {
        item: ED,
        amount: aD
      } = DD;
      return (0, sk.jsxs)("span", {
        className: "Baf2RecipeItem",
        children: [(0, sk.jsx)("span", {
          className: "Baf2RecipeIcon",
          children: (0, sk.jsx)(jm.e, {
            itemName: ED,
            amount: 0
          })
        }), aD > 1 && (0, sk.jsxs)("span", {
          className: "Baf2RecipeAmount",
          children: ["\xd7", aD]
        })]
      })
    }

    function Sk(DD) {
      let {
        label: ED,
        names: aD
      } = DD;
      const [mD, kD] = (0, cD.useState)(!1), TD = aD.join(" / ");
      return (0, sk.jsxs)(sk.Fragment, {
        children: [(0, sk.jsx)("button", {
          type: "button",
          className: "Baf2RecipeMore",
          title: TD,
          "aria-expanded": mD,
          onClick: () => {
            kD(!mD)
          },
          children: ED
        }), mD && (0, sk.jsx)("span", {
          className: "Baf2RecipeAlts",
          children: TD
        })]
      })
    }

    function Ck(DD) {
      let {
        tier: ED
      } = DD;
      const {
        t: aD
      } = (0, Cm.H)(), {
        key: cD,
        params: mD
      } = SD(ED, {
        tier: "recipeLockedTier",
        stage: "recipeLockedStage",
        atomic: "recipeLockedAtomic"
      }), kD = aD(`buildAFactory2Game:${cD}`, mD);
      return (0, sk.jsxs)("span", {
        className: "Baf2TierTag Baf2RecipeLock",
        children: [(0, sk.jsx)(Fm.e, {
          name: "lock"
        }), kD]
      })
    }
    const Fk = (0, cD.createContext)(null);

    function jk() {
      const {
        t: DD
      } = (0, Cm.H)(), ED = (0, cD.useContext)(Fk);
      return (0, cD.useEffect)((() => null === ED || void 0 === ED ? void 0 : ED()), [ED]), (0, sk.jsx)("span", {
        className: "Baf2RecipeQuest",
        role: "img",
        title: DD("buildAFactory2Game:recipeForQuest"),
        "aria-label": DD("buildAFactory2Game:recipeForQuest"),
        children: "!"
      })
    }

    function Vk(DD) {
      let {
        title: ED,
        count: aD,
        children: mD,
        startOpen: kD = !0
      } = DD;
      const {
        t: TD
      } = (0, Cm.H)(), [vD, nD] = (0, cD.useState)((() => kD && !(0, nk.d)())), [sD, ID] = (0, cD.useState)(0), uD = (0, cD.useCallback)((() => (ID((DD => DD + 1)), () => {
        ID((DD => DD - 1))
      })), []);
      return (0, sk.jsxs)("div", {
        className: Im()("Baf2Recipes", {
          Open: vD
        }),
        children: [(0, sk.jsxs)("button", {
          type: "button",
          className: "Baf2RecipesToggle SmallTextBold",
          onClick: () => {
            nD(!vD)
          },
          "aria-expanded": vD,
          children: [TD("buildAFactory2Game:recipesToggle", {
            title: ED,
            count: String(aD)
          }), (0, sk.jsx)("span", {
            className: "Baf2RecipesChevron",
            children: vD ? "\u25be" : "\u25b8"
          })]
        }), vD && (0, sk.jsxs)(Fk.Provider, {
          value: uD,
          children: [(0, sk.jsx)("ul", {
            className: "Baf2RecipeList",
            children: mD
          }), sD > 0 && (0, sk.jsxs)("div", {
            className: "Baf2RecipeQuestNote",
            children: [(0, sk.jsx)("span", {
              className: "Baf2RecipeQuest",
              "aria-hidden": "true",
              children: "!"
            }), TD("buildAFactory2Game:recipeForQuest")]
          })]
        })]
      })
    }
    const ek = "buildAFactory2Game:",
      bk = new Set(["Coal Deposit", "Iron Deposit", "Stone Deposit"]);
    const Wk = {
        "Moonstone Dust": "Star Alloy",
        Fertiliser: "Crop Harvester"
      },
      wk = {
        "Uranium Grit": kD,
        "Raw Uranium": kD
      };

    function Mk(DD) {
      var ED;
      return null !== (ED = wk[DD]) && void 0 !== ED ? ED : Math.max(cE(DD), Wk[DD] ? cE(Wk[DD]) : 1, function(DD) {
        const ED = mD.findIndex((ED => ED.cost.some((ED => ED.item === DD))));
        return ED > kD ? ED : 1
      }(DD))
    }

    function Ak(DD, ED) {
      return Pk(ED) ? Mk(ED) : function(DD) {
        if (bk.has(DD)) return 1;
        const ED = mD.findIndex((ED => ED.newDeposits.some((ED => {
          let {
            block: aD
          } = ED;
          return aD === DD
        }))));
        return ED < 0 ? 1 : ED + 1
      }(DD)
    }

    function Pk(DD) {
      return DD in wk || uD(Mk(DD)) > 0
    }

    function Nk(DD, ED) {
      return xE(DD, {
        coupled: !1,
        taught: null,
        atomic: vD() && ED >= 11
      }).recipes
    }

    function Gk(DD, ED) {
      const aD = yD(DD, ED, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : uD(DD) > 0);
      return "open" === aD || "locked" === aD
    }

    function tk(DD, ED) {
      return DD.map(((DD, aD) => ({
        value: DD,
        idx: aD,
        tier: ED(DD)
      }))).sort(((DD, ED) => DD.tier - ED.tier || DD.idx - ED.idx)).map((DD => {
        let {
          value: ED
        } = DD;
        return ED
      }))
    }

    function Kk(DD, ED, aD) {
      const cD = yD(DD, ED);
      if ("hidden" === cD || "open" === cD) return null;
      if ("teaser" === cD) return {
        tag: {
          translationKey: `${ek}${aD?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
        },
        reason: {
          translationKey: `${ek}recipeLockedAtomicTeaser`
        },
        hideIngredients: !0
      };
      const mD = SD(DD, {
          tier: aD ? "craftLockTierShort" : "craftLockTier",
          stage: "craftLockStage",
          atomic: "craftLockAtomic"
        }),
        kD = SD(DD, {
          tier: "recipeLockedTier",
          stage: "recipeLockedStage",
          atomic: "recipeLockedAtomic"
        });
      return {
        tag: {
          translationKey: `${ek}${mD.key}`,
          params: mD.params
        },
        reason: {
          translationKey: `${ek}${kD.key}`,
          params: kD.params
        }
      }
    }

    function Hk(DD) {
      return !Om(DD)
    }

    function Qk(DD) {
      let {
        seconds: ED
      } = DD;
      const {
        t: aD
      } = (0, Cm.H)();
      return (0, sk.jsx)(Vk, {
        title: aD("buildAFactory2Game:recipesCuts", {
          seconds: ED
        }),
        count: 1,
        children: (0, sk.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, sk.jsx)(yk, {
            item: "Maple Sapling",
            amount: 1
          }), (0, sk.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, sk.jsx)(yk, {
            item: "Maple Log",
            amount: 1
          }), (0, sk.jsx)("span", {
            className: "Baf2RecipeName",
            children: aD("buildAFactory2Game:recipeAnyTree")
          })]
        })
      })
    }

    function rk(DD) {
      let {
        fertilised: ED
      } = DD;
      const {
        t: aD
      } = (0, Cm.H)();
      return (0, sk.jsxs)(Vk, {
        title: aD("buildAFactory2Game:recipesHarvests"),
        count: 2,
        children: [(0, sk.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, sk.jsx)(yk, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, sk.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, sk.jsx)(yk, {
            item: "Wheat",
            amount: 1
          }), (0, sk.jsx)(yk, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, sk.jsx)("span", {
            className: "Baf2RecipeName",
            children: aD("buildAFactory2Game:recipeField")
          })]
        }), (0, sk.jsxs)("li", {
          className: Im()("Baf2Recipe", {
            InUse: ED
          }),
          children: [(0, sk.jsx)(yk, {
            item: "Fertiliser",
            amount: 1
          }), (0, sk.jsx)("span", {
            className: "Baf2RecipeName",
            children: aD("buildAFactory2Game:recipeFieldFertiliser")
          })]
        })]
      })
    }

    function qk(DD) {
      let {
        tier: ED,
        seconds: aD
      } = DD;
      const {
        t: cD
      } = (0, Cm.H)(), mD = function(DD) {
        return DD >= 5 ? SE : yE
      }(ED);
      return (0, sk.jsx)(Vk, {
        title: cD("buildAFactory2Game:recipesBringsUp", {
          seconds: aD
        }),
        count: mD.length,
        children: mD.map((DD => {
          let {
            item: ED,
            chance: aD
          } = DD;
          return (0, sk.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, sk.jsx)(yk, {
              item: ED,
              amount: 1
            }), (0, sk.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, fm.g)(cD, ED)
            }), (0, sk.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: cD("buildAFactory2Game:recipeChance", {
                percent: uk(aD)
              })
            })]
          }, ED)
        }))
      })
    }

    function Bk(DD) {
      let {
        tier: ED,
        seconds: aD,
        noSeeds: cD
      } = DD;
      const {
        t: mD
      } = (0, Cm.H)(), kD = zm(), TD = Ek(ED, cD ? Hk : void 0), vD = cD && Ek(ED).length > TD.length, nD = Zm(ED);
      return (0, sk.jsxs)(Vk, {
        title: mD("buildAFactory2Game:recipesRecycles", {
          seconds: aD
        }),
        count: TD.length,
        children: [TD.map((DD => {
          let {
            find: ED,
            chance: aD
          } = DD;
          return (0, sk.jsxs)("li", {
            className: "Baf2Recipe",
            children: [kD.has(ED.item) && (0, sk.jsx)(jk, {}), (0, sk.jsx)(yk, {
              item: ED.item,
              amount: ED.amount
            }), (0, sk.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, fm.g)(mD, ED.item)
            }), (0, sk.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: mD("buildAFactory2Game:recipeChance", {
                percent: uk(aD)
              })
            })]
          }, ED.item)
        })), vD && (0, sk.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, sk.jsx)("span", {
            className: "Baf2RecipeName",
            children: mD("buildAFactory2Game:recipesRecyclerNoSeeds")
          })
        }), nD && (0, sk.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, sk.jsx)("span", {
            className: "Baf2RecipeName",
            children: mD("buildAFactory2Game:recipesRecyclerPity", {
              amount: String(2)
            })
          })
        })]
      })
    }

    function Jk(DD) {
      let {
        tier: ED,
        seconds: aD
      } = DD;
      const {
        t: cD
      } = (0, Cm.H)(), mD = Object.entries(Ym).filter((DD => {
        let [, {
          item: aD
        }] = DD;
        return Gk(Mk(aD), ED, Pk(aD))
      }));
      return (0, sk.jsx)(Vk, {
        title: cD("buildAFactory2Game:recipesRecyclesSeeds", {
          seconds: aD
        }),
        count: mD.length,
        children: mD.map((DD => {
          let [ED, {
            item: aD,
            amount: mD
          }] = DD;
          return (0, sk.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, sk.jsx)(yk, {
              item: ED,
              amount: 1
            }), (0, sk.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, sk.jsx)(yk, {
              item: aD,
              amount: mD
            }), (0, sk.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, fm.g)(cD, aD)
            })]
          }, ED)
        }))
      })
    }

    function Rk(DD) {
      let {
        tier: ED,
        seconds: aD
      } = DD;
      const {
        t: cD
      } = (0, Cm.H)(), mD = zm(), kD = tk(Object.entries(gE).filter((DD => {
        let [aD, cD] = DD;
        return Gk(Ak(aD, cD), ED, Pk(cD))
      })), (DD => {
        let [ED, aD] = DD;
        return Ak(ED, aD)
      }));
      return (0, sk.jsx)(Vk, {
        title: cD("buildAFactory2Game:recipesDigs", {
          seconds: aD
        }),
        count: kD.length,
        children: kD.map((DD => {
          let [aD, kD] = DD;
          const TD = Ak(aD, kD),
            vD = TD > ED ? TD : null,
            nD = ZE[aD],
            sD = null === vD && mD.has(kD);
          return (0, sk.jsxs)("li", {
            className: Im()("Baf2Recipe", {
              Locked: null !== vD,
              Far: Ik(vD, ED)
            }),
            children: [sD && (0, sk.jsx)(jk, {}), (0, sk.jsx)(yk, {
              item: aD,
              amount: 1
            }), (0, sk.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, sk.jsx)(yk, {
              item: kD,
              amount: 1
            }), (0, sk.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, fm.g)(cD, kD)
            }), void 0 !== nD && (0, sk.jsx)("span", {
              className: "Baf2RecipeMore",
              children: cD("buildAFactory2Game:recipesDigsFixed", {
                perMin: String(6e4 / nD)
              })
            }), null !== vD && (0, sk.jsx)(Ck, {
              tier: vD
            })]
          }, aD)
        }))
      })
    }

    function Xk(DD) {
      var ED;
      let {
        def: aD,
        seconds: cD
      } = DD;
      const {
        t: mD
      } = (0, Cm.H)();
      return (0, sk.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, sk.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(null !== (ED = aD.fuels) && void 0 !== ED ? ED : []).map((DD => (0, sk.jsx)(yk, {
            item: DD,
            amount: 1
          }, DD))), (0, sk.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, sk.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, sk.jsx)(Fm.e, {
              name: "bolt"
            }), mD("buildAFactory2Game:recipePower", {
              power: mE(aD.powerMade),
              seconds: cD
            })]
          })]
        })
      })
    }

    function Lk(DD) {
      let {
        def: ED
      } = DD;
      const {
        t: aD
      } = (0, Cm.H)();
      return (0, sk.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, sk.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, sk.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, sk.jsx)(Fm.e, {
              name: "bolt"
            }), aD("buildAFactory2Game:recipeMixer", {
              cryo: mk((0, kE.H)(ED, ED.cryoMade), "")
            })]
          })
        })
      })
    }

    function xk(DD) {
      let {
        def: ED
      } = DD;
      const {
        t: aD
      } = (0, Cm.H)();
      return (0, sk.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, sk.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, sk.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, sk.jsx)(Fm.e, {
              name: "bolt"
            }), aD("buildAFactory2Game:recipeCondenser", {
              power: mk((0, kE.H)(ED, ED.powerPerOp), ""),
              water: mk((0, kE.H)(ED, ED.fluidMade), "")
            })]
          })
        })
      })
    }

    function ik(DD) {
      let {
        kind: ED,
        def: aD,
        input: cD,
        tier: mD,
        noSeeds: kD = !1
      } = DD;
      const TD = String(aD.opMs / 1e3);
      return hE(aD) ? (0, sk.jsx)(Qk, {
        seconds: TD
      }) : aD.field ? (0, sk.jsx)(rk, {
        fertilised: null !== cD
      }) : aD.table ? (0, sk.jsx)(qk, {
        tier: mD,
        seconds: TD
      }) : aD.recycles ? (0, sk.jsxs)(sk.Fragment, {
        children: [(0, sk.jsx)(Bk, {
          tier: mD,
          seconds: TD,
          noSeeds: kD
        }), (0, sk.jsx)(Jk, {
          tier: mD,
          seconds: TD
        })]
      }) : lE(aD) ? (0, sk.jsx)(Rk, {
        tier: mD,
        seconds: TD
      }) : void 0 !== aD.fluidMade ? (0, sk.jsx)(xk, {
        def: aD
      }) : void 0 !== aD.cryoMade ? (0, sk.jsx)(Lk, {
        def: aD
      }) : void 0 !== aD.powerMade ? (0, sk.jsx)(Xk, {
        def: aD,
        seconds: TD
      }) : (0, sk.jsx)(zk, {
        kind: ED,
        input: cD,
        tier: mD,
        seconds: TD
      })
    }

    function zk(DD) {
      let {
        kind: ED,
        input: aD,
        tier: cD,
        seconds: mD
      } = DD;
      const {
        t: kD
      } = (0, Cm.H)(), TD = zm(), vD = tk(function(DD) {
        const ED = new Map;
        for (const mD of DD) {
          var aD, cD;
          const DD = [mD.output, mD.outputAmount, mD.inputAmount, null === (aD = mD.bonus) || void 0 === aD ? void 0 : aD.item, null === (cD = mD.bonus) || void 0 === cD ? void 0 : cD.chance].join("|"),
            kD = ED.get(DD);
          kD ? kD.inputs.push(mD.input) : ED.set(DD, {
            inputs: [mD.input],
            inputAmount: mD.inputAmount,
            output: mD.output,
            outputAmount: mD.outputAmount,
            bonus: mD.bonus
          })
        }
        return [...ED.values()]
      }(Nk(ED, cD).filter(Da)), (DD => Mk(DD.output))).filter((DD => Gk(Mk(DD.output), cD, Pk(DD.output))));
      return (0, sk.jsx)(Vk, {
        title: kD("buildAFactory2Game:recipesEach", {
          seconds: mD
        }),
        count: vD.length,
        children: vD.map((DD => {
          const ED = null !== aD && DD.inputs.includes(aD),
            mD = DD.inputs.length > 3 ? [ED ? aD : DD.inputs[0]] : DD.inputs,
            vD = Mk(DD.output) > cD ? Mk(DD.output) : null,
            nD = null === vD && TD.has(DD.output);
          return (0, sk.jsxs)("li", {
            className: Im()("Baf2Recipe", {
              InUse: ED,
              Locked: null !== vD,
              Far: Ik(vD, cD)
            }),
            children: [nD && (0, sk.jsx)(jk, {}), mD.map(((ED, aD) => (0, sk.jsxs)("span", {
              className: "Baf2RecipeInput",
              children: [aD > 0 && (0, sk.jsx)("span", {
                className: "Baf2RecipeOr",
                children: "/"
              }), (0, sk.jsx)(yk, {
                item: ED,
                amount: DD.inputAmount
              })]
            }, ED))), mD.length < DD.inputs.length && (0, sk.jsx)(Sk, {
              label: kD("buildAFactory2Game:recipeMore", {
                count: String(DD.inputs.length - mD.length)
              }),
              names: DD.inputs.filter((DD => !mD.includes(DD))).map((DD => (0, fm.g)(kD, DD)))
            }), (0, sk.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, sk.jsx)(yk, {
              item: DD.output,
              amount: DD.outputAmount
            }), (0, sk.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, fm.g)(kD, DD.output)
            }), DD.bonus && (0, sk.jsxs)("span", {
              className: "Baf2RecipeBonus",
              children: [kD("buildAFactory2Game:recipeBonus", {
                percent: uk(DD.bonus.chance)
              }), (0, sk.jsx)(yk, {
                item: DD.bonus.item,
                amount: 1
              })]
            }), null !== vD && (0, sk.jsx)(Ck, {
              tier: vD
            })]
          }, `${DD.output}|${DD.inputs[0]}`)
        }))
      })
    }

    function fk(DD) {
      let {
        taught: ED,
        tier: aD
      } = DD;
      const {
        t: cD
      } = (0, Cm.H)(), mD = zm(), kD = tk(Object.values(oE), (DD => DD.tier)).filter((DD => Gk(DD.tier, aD)));
      return (0, sk.jsx)(Vk, {
        title: cD("buildAFactory2Game:benchCanMake"),
        count: kD.length,
        startOpen: !1,
        children: kD.map((DD => {
          const kD = DD.tier > aD,
            TD = !kD && mD.has(DD.output);
          return (0, sk.jsxs)("li", {
            className: Im()("Baf2Recipe", {
              InUse: DD.output === ED,
              Locked: kD,
              Far: Ik(kD ? DD.tier : null, aD)
            }),
            children: [TD && (0, sk.jsx)(jk, {}), (0, sk.jsx)(yk, {
              item: DD.output,
              amount: DD.outputAmount
            }), (0, sk.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, fm.g)(cD, DD.output)
            }), (0, sk.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2190"
            }), DD.inputs.map((DD => (0, sk.jsx)(yk, {
              item: DD.item,
              amount: DD.amount
            }, DD.item))), kD && (0, sk.jsx)(Ck, {
              tier: DD.tier
            })]
          }, DD.output)
        }))
      })
    }
    var lk, hk, Yk, Uk, pk;
    const gk = AE.Generator,
      Zk = ["buildAFactory2Game:powerCoupledName", "buildAFactory2Game:powerCoupledNameAdvanced", "buildAFactory2Game:powerCoupledNameNova"],
      Ok = 1e3 * (null !== (lk = gk.powerMade) && void 0 !== lk ? lk : 0) / gk.opMs,
      dk = Math.min(...(null !== (hk = gk.fuels) && void 0 !== hk ? hk : []).map((DD => pE[DD]))) / 1e3,
      DT = AE["Volt Engine"],
      ET = 1e3 * (null !== (Yk = DT.powerMade) && void 0 !== Yk ? Yk : 0) / DT.opMs,
      aT = pE[null !== (Uk = null === (pk = DT.fuels) || void 0 === pk ? void 0 : pk[0]) && void 0 !== Uk ? Uk : ""] / 1e3;

    function cT(DD) {
      let {
        item: ED,
        label: aD,
        value: cD,
        note: mD,
        dim: kD
      } = DD;
      return (0, sk.jsxs)("li", {
        className: Im()("Baf2PowerRow", {
          Dim: kD
        }),
        children: [(0, sk.jsx)("span", {
          className: "Baf2PowerRowIcon",
          children: (0, sk.jsx)(jm.e, {
            itemName: ED,
            amount: 0
          })
        }), (0, sk.jsxs)("span", {
          className: "Baf2PowerRowText",
          children: [(0, sk.jsx)("span", {
            className: "Baf2PowerRowLabel",
            children: aD
          }), mD && (0, sk.jsx)("span", {
            className: "Baf2PowerRowNote",
            children: mD
          })]
        }), (0, sk.jsx)("span", {
          className: "Baf2PowerRowValue",
          children: cD
        })]
      })
    }

    function mT(DD, ED, aD, cD) {
      var mD;
      const kD = void 0 === cD ? AE[DD] : function(DD, ED) {
          if (null === ED) return DD;
          let aD = DE.get(ED);
          return aD || (aD = {
            ...DD,
            powerPerOp: dD(DD, ED),
            farmMob: ED
          }, DE.set(ED, aD)), aD
        }(AE[DD], cD),
        TD = ED && kD.couplable ? rE(kD, aD) : kD;
      return 1e3 * (null !== (mD = TD.powerPerOp) && void 0 !== mD ? mD : 0) / TD.opMs
    }

    function kT(DD) {
      var ED, aD, cD, mD, kD, TD, vD, nD;
      let {
        message: sD
      } = DD;
      const {
        t: ID
      } = (0, Cm.H)(), uD = (DD, ED) => ID("buildAFactory2Game:powerPerSecond", {
        rate: mk(DD, ED)
      }), [yD, SD] = sD.baf2PowerGenerators, CD = sD.baf2PowerGeneratorFuel, FD = sD.baf2PowerSunPanels, jD = null !== (ED = sD.baf2PowerSunShare) && void 0 !== ED ? ED : 1, VD = sD.baf2PowerVaults, eD = sD.baf2PowerUsers, [bD, WD] = null !== (aD = sD.baf2PowerEngines) && void 0 !== aD ? aD : [0, 0], wD = null !== (cD = sD.baf2PowerEngineCells) && void 0 !== cD ? cD : 0, MD = null !== (mD = sD.baf2PowerPads) && void 0 !== mD ? mD : 0, AD = null !== (kD = sD.baf2PowerCharge) && void 0 !== kD ? kD : 0, [PD, ND] = null !== (TD = sD.baf2PowerReactors) && void 0 !== TD ? TD : [0, 0], [GD, tD] = null !== (vD = sD.baf2PowerBatteries) && void 0 !== vD ? vD : [0, 0];
      let KD = ID("buildAFactory2Game:powerEngineCells", {
        amount: String(wD)
      });
      wD > 0 && WD > 0 && (KD = ID("buildAFactory2Game:powerEngineCellsTime", {
        amount: String(wD),
        time: vk(ID, wD * aT / WD)
      }));
      let HD = ID("buildAFactory2Game:powerGeneratorFuel", {
        amount: String(CD)
      });
      CD > 0 && SD > 0 && (HD = ID("buildAFactory2Game:powerGeneratorFuelTime", {
        amount: String(CD),
        time: vk(ID, CD * dk / SD)
      }));
      const QD = yD + bD + FD + PD;
      return (0, sk.jsxs)("div", {
        className: "Baf2PowerDetails",
        children: [(0, sk.jsxs)("section", {
          children: [(0, sk.jsxs)("h3", {
            children: [ID("buildAFactory2Game:powerMaking"), (0, sk.jsx)("span", {
              children: uD(sD.baf2PowerMadePerS, "+")
            })]
          }), (0, sk.jsxs)("ul", {
            children: [0 === QD && (0, sk.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: ID("buildAFactory2Game:powerNoMakers")
            }), yD > 0 && (0, sk.jsx)(cT, {
              item: "Generator",
              label: `${(0,fm.g)(ID,"Generator")} \xd7${yD}`,
              note: `${ID("buildAFactory2Game:powerRunning",{amount:String(SD)})} \xb7 ${HD}`,
              value: uD(SD * Ok, "+"),
              dim: 0 === SD
            }), bD > 0 && (0, sk.jsx)(cT, {
              item: "Volt Engine",
              label: `${(0,fm.g)(ID,"Volt Engine")} \xd7${bD}`,
              note: `${ID("buildAFactory2Game:powerRunning",{amount:String(WD)})} \xb7 ${KD}`,
              value: uD(WD * ET, "+"),
              dim: 0 === WD
            }), FD > 0 && (0, sk.jsx)(cT, {
              item: "Solar Panel",
              label: `${(0,fm.g)(ID,"Solar Panel")} \xd7${FD}`,
              note: ID(jD < 1 ? "buildAFactory2Game:powerSunNoteNight" : "buildAFactory2Game:powerSunNote", {
                rate: String(4),
                night: String(2)
              }),
              value: uD(4 * FD * jD, "+")
            }), PD > 0 && (0, sk.jsx)(cT, {
              item: "Reactor Frame",
              label: `${ID("buildAFactory2Game:powerReactors")} \xd7${PD}`,
              note: ID("buildAFactory2Game:powerRunning", {
                amount: String(ND)
              }),
              value: uD(null !== (nD = sD.baf2PowerReactorPerS) && void 0 !== nD ? nD : 0, "+"),
              dim: 0 === ND
            })]
          })]
        }), (0, sk.jsxs)("section", {
          children: [(0, sk.jsxs)("h3", {
            children: [ID("buildAFactory2Game:powerStorage"), (0, sk.jsx)("span", {
              children: mE(sD.baf2PowerCap)
            })]
          }), (VD > 0 || GD > 0) && (0, sk.jsxs)("ul", {
            children: [VD > 0 && (0, sk.jsx)(cT, {
              item: "Charge Vault",
              label: `${(0,fm.g)(ID,"Charge Vault")} \xd7${VD}`,
              value: `+${mE(8e3*VD)}`
            }), GD > 0 && (0, sk.jsx)(cT, {
              item: "Battery Cell",
              label: `${ID("buildAFactory2Game:powerBatteries")} \xd7${GD}`,
              value: `+${mE(tD)}`
            })]
          })]
        }), (0, sk.jsxs)("section", {
          children: [(0, sk.jsxs)("h3", {
            children: [ID("buildAFactory2Game:powerUsing"), (0, sk.jsx)("span", {
              children: uD(sD.baf2PowerUsedPerS, "\u2212")
            })]
          }), (0, sk.jsxs)("ul", {
            children: [0 === eD.length && 0 === MD && 0 === AD && (0, sk.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: ID("buildAFactory2Game:powerNoUsers")
            }), eD.map((DD => {
              let [ED, aD, cD, mD, kD = 1, TD] = DD, vD = aD ? ID(Zk[kD - 1], {
                name: (0, fm.g)(ID, ED)
              }) : (0, fm.g)(ID, ED);
              return void 0 !== TD && (vD = ID("buildAFactory2Game:powerFarmName", {
                name: vD,
                mob: ID(gD(TD))
              })), (0, sk.jsx)(cT, {
                item: ED,
                label: `${vD} \xd7${cD}`,
                note: ID("buildAFactory2Game:powerRunning", {
                  amount: String(mD)
                }),
                value: mD > 0 ? uD(mD * mT(ED, aD, kD, TD), "\u2212") : ID("buildAFactory2Game:powerIdle"),
                dim: 0 === mD
              }, `${ED}|${aD}|${kD}|${TD}`)
            })), MD > 0 && (0, sk.jsx)(cT, {
              item: "Charging Pad",
              label: `${(0,fm.g)(ID,"Charging Pad")} \xd7${MD}`,
              value: ID("buildAFactory2Game:powerPadRate", {
                amount: String(60)
              })
            }), AD > 0 && (0, sk.jsx)(cT, {
              item: "Homestead Core",
              label: ID("buildAFactory2Game:powerCharge"),
              value: uD(AD, "\u2212")
            }), sD.baf2PowerStarved > 0 && (0, sk.jsxs)("li", {
              className: "Baf2PowerStarved",
              children: [(0, sk.jsx)(Fm.e, {
                name: "triangle-exclamation"
              }), ID("buildAFactory2Game:powerStarved", {
                amount: String(sD.baf2PowerStarved)
              })]
            })]
          })]
        })]
      })
    }
    var TT = aD(7696),
      vT = aD(2012),
      nT = aD(7410);
    class sT extends nT.d {}

    function IT(DD, ED) {
      const aD = () => {
          const aD = DD.get();
          if (!aD || !ED) return aD;
          const [cD, mD, kD] = aD.baf2PowerAt;
          return cD === ED[0] && mD === ED[1] && kD === ED[2] ? aD : null
        },
        [mD, kD] = (0, cD.useState)(aD);
      return (0, cD.useEffect)((() => (kD(aD()), DD.subscribe((() => {
        kD(aD())
      })))), [DD, ...null !== ED && void 0 !== ED ? ED : []]), mD
    }

    function uT(DD) {
      return {
        stored: DD.baf2PowerStored,
        cap: DD.baf2PowerCap,
        madePerS: DD.baf2PowerMadePerS,
        usedPerS: DD.baf2PowerUsedPerS
      }
    }

    function yT(DD) {
      let {
        stored: ED,
        cap: aD
      } = DD;
      return (0, sk.jsx)("div", {
        className: "Baf2PowerBar",
        children: (0, sk.jsx)("div", {
          style: {
            width: `${Math.min(100,100*ED/Math.max(1,aD))}%`
          }
        })
      })
    }

    function ST(DD) {
      let {
        figures: ED,
        labelled: aD = !1
      } = DD;
      const {
        t: cD
      } = (0, Cm.H)(), mD = ED.madePerS - ED.usedPerS, {
        text: kD,
        draining: TD
      } = function(DD, ED) {
        let {
          stored: aD,
          cap: cD,
          madePerS: mD,
          usedPerS: kD
        } = ED;
        const TD = mD - kD;
        return aD >= cD ? {
          text: DD("buildAFactory2Game:powerFull"),
          draining: !1
        } : TD > .05 ? {
          text: DD("buildAFactory2Game:powerFullIn", {
            time: vk(DD, (cD - aD) / TD)
          }),
          draining: !1
        } : TD < -.05 ? {
          text: DD("buildAFactory2Game:powerEmptyIn", {
            time: vk(DD, aD / -TD)
          }),
          draining: !0
        } : {
          text: DD("buildAFactory2Game:powerSteady"),
          draining: !1
        }
      }(cD, ED);
      return (0, sk.jsxs)("div", {
        className: "Baf2PowerHeadline",
        children: [(0, sk.jsx)(yT, {
          stored: ED.stored,
          cap: ED.cap
        }), (0, sk.jsxs)("div", {
          className: "Baf2PowerNumbers",
          children: [(0, sk.jsx)("span", {
            children: cD(aD ? "buildAFactory2Game:powerStoredLabelled" : "buildAFactory2Game:powerStored", {
              stored: mE(ED.stored),
              cap: mE(ED.cap)
            })
          }), (0, sk.jsxs)("span", {
            className: Im()("Baf2PowerNet", {
              Draining: TD
            }),
            children: [cD("buildAFactory2Game:powerPerSecond", {
              rate: mk(Math.abs(mD), mD < 0 ? "\u2212" : "+")
            }), " \xb7 ", kD]
          })]
        })]
      })
    }

    function CT(DD) {
      let {
        stored: ED,
        cap: aD,
        rates: cD
      } = DD;
      const {
        t: mD
      } = (0, Cm.H)();
      return cD ? (0, sk.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, sk.jsx)(ST, {
          figures: {
            stored: ED,
            cap: aD,
            madePerS: cD[0],
            usedPerS: cD[1]
          },
          labelled: !0
        })
      }) : (0, sk.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, sk.jsxs)("div", {
          className: "Baf2PowerHeadline",
          children: [(0, sk.jsx)(yT, {
            stored: ED,
            cap: aD
          }), (0, sk.jsx)("div", {
            className: "Baf2PowerNumbers",
            children: (0, sk.jsx)("span", {
              children: mD("buildAFactory2Game:powerStoredLabelled", {
                stored: mE(ED),
                cap: mE(aD)
              })
            })
          })]
        })
      })
    }

    function FT(DD) {
      let {
        store: ED,
        close: aD
      } = DD;
      const {
        t: cD
      } = (0, Cm.H)(), mD = IT(ED);
      return (0, sk.jsx)(TT.c, {
        close: aD,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, sk.jsxs)("section", {
          className: "Baf2Panel Baf2PowerPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2PowerTitle",
          children: [(0, sk.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, sk.jsxs)("div", {
              children: [(0, sk.jsx)("h2", {
                id: "baf2PowerTitle",
                children: cD("buildAFactory2Game:powerTitle")
              }), (0, sk.jsx)("p", {
                children: cD("buildAFactory2Game:powerSubtitle")
              })]
            }), (0, sk.jsx)(vT.l, {
              onClick: aD
            })]
          }), mD && (0, sk.jsxs)("div", {
            className: "Baf2PowerBody",
            children: [(0, sk.jsx)(ST, {
              figures: uT(mD)
            }), (0, sk.jsx)(kT, {
              message: mD
            })]
          })]
        })
      })
    }

    function jT(DD) {
      var ED;
      let {
        kind: aD,
        def: mD,
        ba: kD,
        power: TD,
        stored: vD,
        cap: nD
      } = DD;
      const {
        t: sD
      } = (0, Cm.H)(), ID = IT(TD, kD), [uD, yD] = (0, cD.useState)(!1);
      return (0, sk.jsxs)("div", {
        className: "Baf2GeneratorPower",
        children: [(0, sk.jsx)(ik, {
          kind: aD,
          def: mD,
          input: null,
          tier: null !== (ED = null === ID || void 0 === ID ? void 0 : ID.baf2PowerTier) && void 0 !== ED ? ED : 1
        }), (0, sk.jsx)("div", {
          className: "Baf2PowerCardTitle SmallTextBold",
          children: sD("buildAFactory2Game:powerTitle")
        }), ID && (0, sk.jsx)(ST, {
          figures: uT(ID)
        }), !ID && (0, sk.jsx)(CT, {
          stored: vD,
          cap: nD,
          rates: null
        }), ID && (0, sk.jsx)("button", {
          type: "button",
          className: "Baf2PowerDetailsToggle SmallTextBold",
          onClick: () => {
            yD(!uD)
          },
          "aria-expanded": uD,
          children: sD(uD ? "buildAFactory2Game:powerHideDetails" : "buildAFactory2Game:powerDetails")
        }), ID && uD && (0, sk.jsx)(kT, {
          message: ID
        })]
      })
    }
    class VT {
      constructor(DD) {
        this.sendMessageToServer = DD, this.islandEdits = {
          count: 0,
          lastAtMs: -1 / 0
        }
      }
      send(DD, ED) {
        this.sendMessageToServer(DD, ED)
      }
      sendIslandEdit(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        return this.islandEdits.count += 1, this.islandEdits.lastAtMs = aD, this.send(DD, ED), this.islandEdits.count
      }
      syncIslandEdits(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const {
          islandEdits: aD
        } = this, cD = ED - aD.lastAtMs < Mm.b;
        aD.count = cD ? Math.max(aD.count, DD) : DD
      }
    }
    const eT = (0, cD.createContext)(null);

    function bT() {
      const DD = (0, cD.useContext)(eT);
      if (!DD) throw new Error("A Build a Factory 2 panel or pane outside Baf2RequestsRoot");
      return DD
    }

    function WT(DD, ED) {
      return null !== ED && void 0 !== ED ? ED : 1 === DD
    }

    function wT(DD, ED) {
      return DD.every((DD => {
        var aD;
        let [cD, , mD] = DD;
        return !WT(mD, null === (aD = ED.get(cD)) || void 0 === aD ? void 0 : aD.Dy)
      }))
    }

    function MT(DD, ED, aD) {
      if (0 === DD.size) return DD;
      const cD = new Map(DD);
      for (const [mD, kD] of DD) {
        const DD = ED.find((DD => {
          let [ED] = DD;
          return ED === mD
        }));
        (!DD || kD.Dy === (1 === DD[2]) || kD.atMs < aD) && cD.delete(mD)
      }
      return cD
    }

    function AT(DD) {
      var ED;
      let {
        ba: aD,
        input: mD,
        drops: kD,
        seconds: TD
      } = DD;
      const {
        t: vD
      } = (0, Cm.H)(), nD = bT(), [sD, ID] = (0, cD.useState)(new Map);
      (0, cD.useEffect)((() => {
        kD && ID((DD => MT(DD, kD, Date.now() - Mm.b)))
      }), [kD]), (0, cD.useEffect)((() => {
        const DD = function(DD, ED) {
          let aD = null;
          for (const {
              atMs: cD
            }
            of DD.values()) aD = null === aD ? cD : Math.min(aD, cD);
          return null === aD ? null : aD + ED
        }(sD, Mm.b);
        if (null === DD || !kD) return;
        const ED = setTimeout((() => {
          ID((DD => MT(DD, kD, Date.now() - Mm.b)))
        }), Math.max(0, DD - Date.now()) + 1);
        return () => {
          clearTimeout(ED)
        }
      }), [sD, kD]);
      const uD = ZD(mD),
        yD = null !== uD && null !== kD && wT(kD, sD),
        SD = function(DD, ED, aD) {
          return null === DD || null === ED || wT(ED, aD) ? 0 : YD[lD[DD]]
        }(uD, kD, sD);
      return (0, sk.jsxs)(Vk, {
        title: vD("buildAFactory2Game:farmDropsTitle", {
          seconds: TD
        }),
        count: null !== (ED = null === kD || void 0 === kD ? void 0 : kD.length) && void 0 !== ED ? ED : 0,
        children: [SD > 0 && (0, sk.jsx)("li", {
          className: "Baf2Recipe Baf2FarmPower SmallTextLight",
          children: vD("buildAFactory2Game:farmDropsPower", {
            power: String(SD)
          })
        }), (null === uD || !kD) && (0, sk.jsx)("li", {
          className: "Baf2Recipe SmallTextLight",
          children: vD("buildAFactory2Game:farmDropsEmpty")
        }), yD && (0, sk.jsx)("li", {
          className: "Baf2Recipe Baf2FarmWarning SmallTextBold",
          children: vD("buildAFactory2Game:farmDropsAllVoided")
        }), null !== uD && (null === kD || void 0 === kD ? void 0 : kD.map((DD => {
          var ED;
          let [cD, mD, kD] = DD;
          const TD = mD < .1 ? "buildAFactory2Game:farmDropRateLow" : "buildAFactory2Game:farmDropRate",
            uD = WT(kD, null === (ED = sD.get(cD)) || void 0 === ED ? void 0 : ED.Dy);
          return (0, sk.jsxs)("li", {
            className: Im()("Baf2Recipe Baf2FarmDrop", {
              Voided: !uD
            }),
            children: [(0, sk.jsx)(yk, {
              item: cD,
              amount: 1
            }), (0, sk.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, fm.g)(vD, cD)
            }), (0, sk.jsx)("span", {
              className: "Baf2FarmRate",
              children: vD(TD, {
                amount: String(mD)
              })
            }), (0, sk.jsx)("button", {
              type: "button",
              className: Im()("Baf2FarmToggle SmallTextBold", {
                Kept: uD
              }),
              "aria-pressed": uD,
              onClick: () => {
                ID(new Map(sD).set(cD, {
                  Dy: !uD,
                  atMs: Date.now()
                })), nD.send("baf2FarmVoid", {
                  baf2FarmVoidAt: [aD[0], aD[1], aD[2]],
                  baf2FarmVoidItem: cD
                })
              },
              children: vD(uD ? "buildAFactory2Game:farmDropKeep" : "buildAFactory2Game:farmDropVoid")
            })]
          }, cD)
        })))]
      })
    }
    var PT;
    const NT = String(null !== (PT = AE.Synthesizer.waterPerOp) && void 0 !== PT ? PT : 0);

    function GT(DD) {
      let {
        ba: ED,
        taught: aD
      } = DD;
      const {
        t: mD
      } = (0, Cm.H)(), kD = bT(), [TD, vD] = (0, cD.useState)(null);
      (0, cD.useEffect)((() => {
        null !== TD && aD === TD && vD(null)
      }), [TD, aD]);
      const nD = null !== TD && void 0 !== TD ? TD : aD;
      let sD = mD("buildAFactory2Game:synthPick");
      return null !== nD && (sD = mD("buildAFactory2Game:synthGrows", {
        name: (0, fm.g)(mD, nD),
        input: (0, fm.g)(mD, CE),
        water: NT
      })), (0, sk.jsxs)("div", {
        className: "Baf2SynthPicker",
        children: [(0, sk.jsx)("div", {
          className: Im()("Baf2SynthHeader SmallTextBold", {
            Untaught: null === nD
          }),
          children: sD
        }), (0, sk.jsx)("ul", {
          className: "Baf2SynthGrid",
          children: FE.map(((DD, aD) => {
            const cD = (0, fm.g)(mD, DD),
              TD = DD === nD;
            return (0, sk.jsx)("li", {
              children: (0, sk.jsx)("button", {
                type: "button",
                className: Im()("Baf2SynthTile", {
                  Selected: TD
                }),
                title: cD,
                "aria-label": cD,
                "aria-pressed": TD,
                onClick: () => {
                  TD || (vD(DD), kD.send("baf2Synth", {
                    baf2SynthAt: [ED[0], ED[1], ED[2]],
                    baf2SynthChoice: aD
                  }))
                },
                children: (0, sk.jsx)(jm.e, {
                  itemName: DD,
                  amount: 0
                })
              })
            }, DD)
          }))
        })]
      })
    }
    const tT = ["buildAFactory2Game:machineCoupled", "buildAFactory2Game:machineCoupledAdvanced", "buildAFactory2Game:machineCoupledNova"];

    function KT(DD) {
      let {
        kind: ED,
        tier: aD,
        coupled: cD,
        level: mD,
        slot: kD
      } = DD;
      const {
        t: TD
      } = (0, Cm.H)(), nD = cE(NE);
      if (!cD && null !== aD && aD < nD) return (0, sk.jsxs)("div", {
        className: "Baf2UpgradeSocket Locked",
        children: [(0, sk.jsx)("span", {
          className: "Baf2UpgradeLock",
          children: (0, sk.jsx)(Fm.e, {
            name: "lock"
          })
        }), (0, sk.jsx)("div", {
          className: "Baf2UpgradeCaption SmallTextLight",
          children: TD("buildAFactory2Game:upgradeLocked")
        }), (0, sk.jsx)("span", {
          className: "Baf2TierTag",
          children: TD("buildAFactory2Game:tierTag", {
            tier: String(nD)
          })
        })]
      });
      const sD = function(DD, ED) {
          if (vD() && "Crusher" !== DD && null !== ED) {
            if (HT(tE, ED)) return {
              item: tE,
              emptyKey: "buildAFactory2Game:upgradeEmptyNova"
            };
            if (HT(GE, ED)) return {
              item: GE,
              emptyKey: "buildAFactory2Game:upgradeEmptyAdvanced"
            }
          }
          return {
            item: NE,
            emptyKey: "buildAFactory2Game:upgradeEmpty"
          }
        }(ED, aD),
        ID = TD(cD ? tT[mD - 1] : sD.emptyKey),
        uD = null !== aD ? function(DD, ED, aD, cD) {
          if (!vD() || !aD || "Crusher" === DD || ED < 10) return null;
          const mD = cE(tE);
          if (cD < 3 && mD > 1 && (2 === cD || ED >= mD)) return {
            tier: mD,
            lockedKey: "buildAFactory2Game:upgradeNovaLocked",
            nextKey: "buildAFactory2Game:upgradeNovaNext"
          };
          const kD = cE(GE);
          if (1 === cD && kD > 1) return {
            tier: kD,
            lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
            nextKey: "buildAFactory2Game:upgradeAdvancedNext"
          };
          return null
        }(ED, aD, cD, mD) : null;
      return (0, sk.jsxs)("div", {
        className: Im()("Baf2UpgradeSocket", {
          Fitted: cD
        }),
        children: [(0, sk.jsxs)("div", {
          className: "Baf2UpgradeSlot",
          children: [cD && kD, !cD && (0, sk.jsx)("div", {
            className: "Baf2UpgradeGhost",
            children: (0, sk.jsx)(jm.e, {
              itemName: sD.item,
              amount: 0
            })
          })]
        }), (0, sk.jsxs)("div", {
          className: "Baf2UpgradeText",
          children: [(0, sk.jsx)("div", {
            className: "Baf2UpgradeTitle SmallTextBold",
            children: TD("buildAFactory2Game:upgradeTitle")
          }), (0, sk.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: ID
          }), cD && mD >= 2 && "Crusher" === ED && (0, sk.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: TD("buildAFactory2Game:couplerCrusherHint")
          }), uD && null !== aD && aD < uD.tier && (0, sk.jsxs)("div", {
            className: "Baf2UpgradeNext Locked SmallTextLight",
            children: [(0, sk.jsx)("span", {
              className: "Baf2UpgradeLock",
              children: (0, sk.jsx)(Fm.e, {
                name: "lock"
              })
            }), TD(uD.lockedKey), (0, sk.jsx)("span", {
              className: "Baf2TierTag",
              children: TD("buildAFactory2Game:tierTag", {
                tier: String(uD.tier)
              })
            })]
          }), uD && null !== aD && aD >= uD.tier && (0, sk.jsx)("div", {
            className: "Baf2UpgradeNext SmallTextLight",
            children: TD(uD.nextKey)
          })]
        })]
      })
    }

    function HT(DD, ED) {
      const aD = cE(DD);
      return aD > 1 && ED >= aD
    }
    var QT = aD(10498);
    const rT = (0, kE.H)(AE.Condenser, AE.Condenser.fluidMade),
      qT = .05;
    class BT extends nT.d {}

    function JT(DD) {
      return mk(DD, "")
    }

    function RT(DD, ED, aD) {
      return DD(ED ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
        rate: aD
      })
    }

    function XT(DD, ED, aD, cD) {
      return aD <= qT && cD <= qT ? null : cD <= qT || aD <= qT ? RT(DD, ED, cD <= qT ? mk(aD, "+") : mk(cD, "\u2212")) : DD(ED ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
        made: JT(aD),
        used: JT(cD)
      })
    }

    function oT(DD, ED) {
      return Math.min(100, 100 * DD / Math.max(1, ED))
    }

    function LT(DD) {
      let {
        stored: ED,
        cap: aD,
        netPerS: cD,
        rates: mD,
        cryo: kD
      } = DD;
      const {
        t: TD
      } = (0, Cm.H)(), vD = function(DD, ED, aD, cD) {
        return aD <= 0 ? DD("buildAFactory2Game:waterNoStorage") : ED >= aD ? DD("buildAFactory2Game:powerFull") : cD > qT ? DD("buildAFactory2Game:powerFullIn", {
          time: vk(DD, (aD - ED) / cD)
        }) : cD < -.05 ? ED <= 0 ? DD("buildAFactory2Game:waterEmpty") : DD("buildAFactory2Game:powerEmptyIn", {
          time: vk(DD, ED / -cD)
        }) : DD("buildAFactory2Game:powerSteady")
      }(TD, ED, aD, cD), nD = aD > 0 && ED < aD && Math.abs(cD) <= qT, sD = TD(kD ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), ID = null !== mD ? `${mD} \xb7 ${vD}` : nD ? sD : `${sD} \xb7 ${vD}`;
      return (0, sk.jsxs)(sk.Fragment, {
        children: [(0, sk.jsx)("div", {
          className: "Baf2WaterBar",
          children: (0, sk.jsx)("div", {
            style: {
              width: `${oT(ED,aD)}%`
            }
          })
        }), (0, sk.jsxs)("div", {
          className: "Baf2WaterNumbers",
          children: [(0, sk.jsx)("span", {
            children: aD > 0 && TD("buildAFactory2Game:powerStored", {
              stored: (0, kE.M)(ED),
              cap: (0, kE.M)(aD)
            })
          }), (0, sk.jsx)("span", {
            className: Im()("Baf2WaterNet", {
              Draining: cD < -.05
            }),
            children: ID
          })]
        })]
      })
    }

    function xT(DD) {
      let {
        water: ED,
        at: aD,
        side: cD = null
      } = DD;
      const {
        t: mD
      } = (0, Cm.H)(), kD = bT(), [TD, vD, nD] = ED;
      return (0, sk.jsxs)("div", {
        className: "Baf2WaterStrip",
        children: [(0, sk.jsxs)("div", {
          className: "Baf2WaterStripHead",
          children: [(0, sk.jsx)("span", {
            className: "Baf2WaterStripTitle SmallTextBold",
            children: mD(null === cD ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${cD}`)
          }), (0, sk.jsx)("button", {
            type: "button",
            className: "Baf2WaterStripOpen SmallTextBold",
            onClick: () => {
              kD.send(kE.C, {
                baf2WaterAction: "open",
                baf2WaterOpenAt: [aD[0], aD[1], aD[2]],
                baf2WaterOpenCryo: "cryoOut" === cD
              })
            },
            children: mD("buildAFactory2Game:waterDetails")
          })]
        }), (0, sk.jsx)(LT, {
          stored: TD,
          cap: vD,
          netPerS: nD,
          rates: RT(mD, "cryoOut" === cD, mk(Math.abs(nD), nD < 0 ? "\u2212" : "+")),
          cryo: "cryoOut" === cD
        })]
      })
    }

    function iT(DD, ED) {
      var aD, cD, mD;
      const kD = !0 === ED.baf2WaterCryo,
        TD = null !== (aD = null === (cD = ED.baf2WaterMakers.find((DD => DD[0] === (kD ? kE.e : "Condenser")))) || void 0 === cD ? void 0 : cD[1]) && void 0 !== aD ? aD : 0,
        vD = [],
        nD = (ED, aD, cD) => {
          ED > 0 && vD.push(DD(1 === ED ? aD : cD, {
            count: String(ED)
          }))
        };
      return kD ? nD(TD, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : nD(TD, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), nD(null !== (mD = ED.baf2WaterPipes) && void 0 !== mD ? mD : 0, "buildAFactory2Game:waterPipe", "buildAFactory2Game:waterPipes"), nD(ED.baf2WaterTanks, "buildAFactory2Game:waterTank", "buildAFactory2Game:waterTanks"), vD.join(" \xb7 ")
    }

    function zT(DD, ED) {
      if (!0 === ED.baf2WaterCryo) return function(DD, ED) {
        const aD = AE[kE.e];
        switch (ED.baf2WaterThis) {
          case "pipe":
            return {
              text: DD("buildAFactory2Game:cryoThisPipe"), bad: !1
            };
          case "condenserFull":
            return {
              text: DD("buildAFactory2Game:cryoThisMixerFull"), bad: !1
            };
          case "condenserNoPower":
            return {
              text: DD("buildAFactory2Game:cryoThisMixerNoPower"), bad: !0
            };
          case "condenserNoOutlet":
            return {
              text: DD("buildAFactory2Game:cryoThisMixerNoOutlet"), bad: !0
            };
          case "mixerNoInput":
            return {
              text: DD("buildAFactory2Game:cryoThisMixerNoInput"), bad: !0
            };
          case "mixerBadInput":
            return {
              text: DD("buildAFactory2Game:cryoThisMixerBadInput"), bad: !0
            };
          case "mixerNoWater":
            return {
              text: DD("buildAFactory2Game:cryoThisMixerNoWater"), bad: !0
            };
          case "condenser": {
            var cD;
            const [mD, kD] = null !== (cD = ED.baf2WaterThisRates) && void 0 !== cD ? cD : [(0, kE.H)(aD, aD.cryoMade), (0, kE.H)(aD, aD.powerPerOp)];
            return !0 === ED.baf2WaterDriven ? {
              text: DD("buildAFactory2Game:cryoThisMixerDriven", {
                rate: JT(mD)
              }),
              bad: !1
            } : {
              text: DD("buildAFactory2Game:cryoThisMixer", {
                rate: JT(mD),
                power: JT(kD)
              }),
              bad: !1
            }
          }
          default:
            return {
              text: DD("buildAFactory2Game:cryoThisUser"), bad: !1
            }
        }
      }(DD, ED);
      const aD = !0 === ED.baf2WaterDriven,
        cD = AE.Condenser;
      switch (ED.baf2WaterThis) {
        case "pipe":
          return {
            text: DD("buildAFactory2Game:waterThisPipe"), bad: !1
          };
        case "condenserFull":
          return {
            text: DD("buildAFactory2Game:waterThisCondenserFull"), bad: !1
          };
        case "condenserNoPower":
          return {
            text: DD("buildAFactory2Game:waterThisCondenserNoPower"), bad: !0
          };
        case "condenserNoOutlet":
          return {
            text: DD("buildAFactory2Game:waterThisCondenserNoOutlet"), bad: !0
          };
        case "tank":
          return {
            text: DD("buildAFactory2Game:waterThisTank", {
              tank: (0, kE.M)(kE.u),
              cap: (0, kE.M)(ED.baf2WaterCap)
            }), bad: !1
          };
        case "condenser": {
          var mD;
          const [kD, TD] = null !== (mD = ED.baf2WaterThisRates) && void 0 !== mD ? mD : [rT, (0, kE.H)(cD, cD.powerPerOp)];
          return aD ? {
            text: DD("buildAFactory2Game:waterThisCondenserDriven", {
              rate: JT(kD)
            }),
            bad: !1
          } : {
            text: DD("buildAFactory2Game:waterThisCondenser", {
              rate: JT(kD),
              power: JT(TD)
            }),
            bad: !1
          }
        }
        default:
          return {
            text: DD("buildAFactory2Game:waterThisUser"), bad: !1
          }
      }
    }

    function fT(DD, ED) {
      const aD = ED.baf2WaterMakers.some((DD => !0 === DD[5]));
      if (!0 === ED.baf2WaterCryo) {
        const cD = ED.baf2WaterUsedPerS - ED.baf2WaterMadePerS,
          mD = aD || cD <= qT ? 0 : (0, kE.G)(cD);
        return 0 === mD ? null : mD > 1 ? DD("buildAFactory2Game:cryoNextMixers", {
          mixers: String(mD)
        }) : DD("buildAFactory2Game:cryoNextOne")
      }
      const cD = aD ? null : function(DD, ED) {
        const aD = ED - DD;
        return aD <= qT ? null : Math.ceil(aD / rT)
      }(ED.baf2WaterMadePerS, ED.baf2WaterUsedPerS);
      return null === cD ? null : cD > 1 ? DD("buildAFactory2Game:waterNextCondensers", {
        condensers: String(cD)
      }) : DD("buildAFactory2Game:waterNextOne")
    }

    function lT(DD) {
      let {
        item: ED,
        label: aD,
        note: cD,
        value: mD,
        dim: kD,
        bad: TD
      } = DD;
      return (0, sk.jsxs)("li", {
        className: Im()("Baf2WaterRow", {
          Dim: kD,
          Bad: TD
        }),
        children: [(0, sk.jsx)("span", {
          className: "Baf2WaterRowIcon",
          children: (0, sk.jsx)(jm.e, {
            itemName: ED,
            amount: 0
          })
        }), (0, sk.jsxs)("span", {
          className: "Baf2WaterRowText",
          children: [(0, sk.jsx)("span", {
            className: "Baf2WaterRowLabel",
            children: aD
          }), cD && (0, sk.jsx)("span", {
            className: "Baf2WaterRowNote",
            children: cD
          })]
        }), (0, sk.jsx)("span", {
          className: "Baf2WaterRowValue",
          children: mD
        })]
      })
    }

    function hT(DD) {
      return QT.i[DD] ? DD : "Reactor Port"
    }

    function YT(DD) {
      let {
        message: ED
      } = DD;
      const {
        t: aD
      } = (0, Cm.H)(), cD = !0 === ED.baf2WaterCryo, mD = (DD, ED) => RT(aD, cD, mk(DD, ED));
      return (0, sk.jsxs)("div", {
        className: "Baf2WaterLists",
        children: [(0, sk.jsxs)("section", {
          children: [(0, sk.jsxs)("h3", {
            children: [aD("buildAFactory2Game:waterMakes"), (0, sk.jsx)("span", {
              children: mD(ED.baf2WaterMadePerS, "+")
            })]
          }), (0, sk.jsxs)("ul", {
            children: [0 === ED.baf2WaterMakers.length && (0, sk.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: aD(cD ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
            }), ED.baf2WaterMakers.map((DD => {
              let [ED, cD, kD, TD, vD, nD] = DD;
              const sD = aD("buildAFactory2Game:powerRunning", {
                amount: String(kD)
              });
              let ID = vD > 0 ? aD("buildAFactory2Game:waterMakerPower", {
                running: sD,
                power: JT(vD)
              }) : sD;
              return nD && (ID = aD(0 === kD && TD <= 0 ? "buildAFactory2Game:waterMakerNoPower" : "buildAFactory2Game:waterMakerShort")), (0, sk.jsx)(lT, {
                item: ED,
                label: `${(0,fm.g)(aD,ED)} \xd7${cD}`,
                note: ID,
                value: kD > 0 || nD && TD > 0 ? mD(TD, "+") : aD("buildAFactory2Game:powerIdle"),
                dim: 0 === kD && !nD,
                bad: nD
              }, ED)
            }))]
          })]
        }), (0, sk.jsxs)("section", {
          children: [(0, sk.jsxs)("h3", {
            children: [aD("buildAFactory2Game:waterUses"), (0, sk.jsx)("span", {
              children: mD(ED.baf2WaterUsedPerS, "\u2212")
            })]
          }), (0, sk.jsxs)("ul", {
            children: [0 === ED.baf2WaterUsers.length && (0, sk.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: aD(cD ? "buildAFactory2Game:cryoNoUsers" : "buildAFactory2Game:waterNoUsers")
            }), ED.baf2WaterUsers.map((DD => {
              let [ED, cD, kD, TD] = DD;
              const vD = QT.i[ED] ? (0, fm.g)(aD, ED) : ED;
              return (0, sk.jsx)(lT, {
                item: hT(ED),
                label: cD > 1 ? `${vD} \xd7${cD}` : vD,
                note: TD ? aD("buildAFactory2Game:waterPortFirst") : void 0,
                value: kD > 0 ? mD(kD, "\u2212") : aD("buildAFactory2Game:powerIdle"),
                dim: 0 === kD
              }, ED)
            }))]
          })]
        })]
      })
    }

    function UT(DD) {
      var ED, aD, cD, mD, kD;
      let {
        store: TD,
        close: vD
      } = DD;
      const {
        t: nD
      } = (0, Cm.H)(), sD = (0, nT.h)(TD), ID = null !== (ED = null === sD || void 0 === sD ? void 0 : sD.baf2WaterStored) && void 0 !== ED ? ED : 0, uD = null !== (aD = null === sD || void 0 === sD ? void 0 : sD.baf2WaterCap) && void 0 !== aD ? aD : 0, yD = null !== (cD = null === sD || void 0 === sD ? void 0 : sD.baf2WaterMadePerS) && void 0 !== cD ? cD : 0, SD = null !== (mD = null === sD || void 0 === sD ? void 0 : sD.baf2WaterUsedPerS) && void 0 !== mD ? mD : 0, CD = null !== (kD = null === sD || void 0 === sD ? void 0 : sD.baf2WaterNetPerS) && void 0 !== kD ? kD : yD - SD, FD = sD && zT(nD, sD), jD = sD && fT(nD, sD), VD = !0 === (null === sD || void 0 === sD ? void 0 : sD.baf2WaterCryo);
      return (0, sk.jsx)(TT.c, {
        close: vD,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, sk.jsxs)("section", {
          className: "Baf2Panel Baf2WaterPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2WaterTitle",
          children: [(0, sk.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, sk.jsxs)("div", {
              className: "Baf2WaterTitle",
              children: [null !== sD && uD <= 0 ? (0, sk.jsx)("span", {
                className: "Baf2TankIcon NoTank"
              }) : (0, sk.jsx)("span", {
                className: "Baf2TankIcon",
                children: (0, sk.jsx)(jm.e, {
                  itemName: VD ? ma.e : kE.m,
                  amount: 0
                })
              }), (0, sk.jsxs)("div", {
                children: [(0, sk.jsx)("h2", {
                  id: "baf2WaterTitle",
                  children: nD(VD ? "buildAFactory2Game:cryoTitle" : "buildAFactory2Game:waterTitle")
                }), sD && (0, sk.jsx)("p", {
                  children: iT(nD, sD)
                })]
              })]
            }), (0, sk.jsx)(vT.l, {
              onClick: vD
            })]
          }), sD && FD && (0, sk.jsxs)("div", {
            className: "Baf2WaterBody",
            children: [(0, sk.jsx)("div", {
              className: "Baf2WaterHead",
              children: (0, sk.jsx)(LT, {
                stored: ID,
                cap: uD,
                netPerS: CD,
                cryo: VD,
                rates: XT(nD, VD, yD, SD)
              })
            }), (0, sk.jsx)("div", {
              className: Im()("Baf2WaterThis", {
                Bad: FD.bad
              }),
              children: FD.text
            }), sD.baf2WaterDriven && (0, sk.jsxs)("div", {
              className: "Baf2WaterDriven",
              children: [(0, sk.jsx)(Fm.e, {
                name: "bolt"
              }), nD(VD ? "buildAFactory2Game:cryoDriven" : "buildAFactory2Game:waterDriven")]
            }), jD && (0, sk.jsx)("p", {
              className: "Baf2WaterNext",
              children: jD
            }), (0, sk.jsx)(YT, {
              message: sD
            })]
          })]
        })
      })
    }

    function pT(DD) {
      let {
        requests: ED,
        children: aD
      } = DD;
      return (0, sk.jsx)(eT.Provider, {
        value: ED,
        children: (0, sk.jsx)("div", {
          style: {
            display: "contents"
          },
          onKeyDownCapture: DD => {
            DD.repeat && "Enter" === DD.key && (DD.preventDefault(), DD.stopPropagation())
          },
          children: aD
        })
      })
    }
    class gT {
      constructor() {
        this.pos = null, this.view = null, this.updates = 0, this.listeners = new Set
      }
      set(DD, ED) {
        const aD = this.get(DD);
        aD && null === ED.opLeftMs && null === ED.fuelLeftMs && ED.status === aD.status ? ED = {
          ...ED,
          opLeftMs: aD.opLeftMs,
          fuelLeftMs: aD.fuelLeftMs,
          burning: aD.burning
        } : this.updates++, this.pos = DD, this.view = ED;
        for (const cD of this.listeners) cD()
      }
      get(DD) {
        return null !== this.pos && this.pos[0] === DD[0] && this.pos[1] === DD[1] && this.pos[2] === DD[2] ? this.view : null
      }
      forget(DD) {
        null !== this.get(DD) && (this.pos = null, this.view = null)
      }
      get updateCount() {
        return this.updates
      }
      subscribe(DD) {
        return this.listeners.add(DD), () => {
          this.listeners.delete(DD)
        }
      }
    }

    function ZT(DD, ED, aD, cD) {
      return "noFuel" === ED && cD && !UE(AE[DD]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === ED && !0 === (null === aD || void 0 === aD ? void 0 : aD.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === ED && !0 === (null === aD || void 0 === aD ? void 0 : aD.waterUnpowered) ? "buildAFactory2Game:machineStatus_noWaterPower" : "noPower" === ED && !0 === (null === aD || void 0 === aD ? void 0 : aD.powerShort) ? "buildAFactory2Game:machineStatus_noPowerShort" : "noPower" === ED && !0 === (null === aD || void 0 === aD ? void 0 : aD.powerWait) ? "buildAFactory2Game:machineStatus_noPowerWait" : OT(ED, aD) ? "buildAFactory2Game:machineStatus_noInputShort" : function(DD, ED) {
        const aD = AE[DD];
        if ("noFuel" === ED && void 0 !== aD.fuels) return UE(aD) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal";
        if (aD.mobFarm && ("noInput" === ED || "badInput" === ED)) return `buildAFactory2Game:machineStatus_${ED}MobFarm`;
        if ("outputFull" === ED && (void 0 !== aD.table || aD.recycles)) return "buildAFactory2Game:machineStatus_outputFullSkyTap";
        if ("notTaught" === ED && RE(aD)) return "buildAFactory2Game:machineStatus_notTaughtSynth";
        if (void 0 !== aD.cryoMade && ("noInput" === ED || "noOutlet" === ED || "fluidFull" === ED)) return `buildAFactory2Game:machineStatus_${ED}Mixer`;
        return `buildAFactory2Game:machineStatus_${ED}`
      }(DD, ED)
    }

    function OT(DD, ED) {
      return "noInput" === DD && null !== ED && void 0 !== ED && ED.input && ED.inputShort ? {
        input: ED.input,
        short: ED.inputShort
      } : null
    }

    function dT(DD) {
      return um(DD) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== DD.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
    }

    function Dv(DD) {
      const ED = (0, zD.nd)(DD);
      return `Baf2Pane Baf2Pane${ED.charAt(0).toUpperCase()}${ED.slice(1)}`
    }

    function Ev(DD, ED) {
      const [aD, mD] = (0, cD.useState)((() => DD.get(ED)));
      return (0, cD.useEffect)((() => {
        mD(DD.get(ED));
        const aD = DD.subscribe((() => {
          mD(DD.get(ED))
        }));
        return () => {
          aD(), DD.forget(ED)
        }
      }), [DD, ...ED]), aD
    }

    function av(DD, ED, aD, cD) {
      const mD = AE[DD],
        kD = ED && mD.couplable ? rE(mD, aD) : mD,
        TD = null !== cD && lE(kD) ? function(DD, ED) {
          var aD;
          return null !== (aD = null !== ED && lE(DD) ? ZE[ED] : void 0) && void 0 !== aD ? aD : DD.opMs
        }(kD, OE(cD)) : kD.opMs;
      return TD === kD.opMs ? kD : {
        ...kD,
        opMs: TD
      }
    }

    function cv(DD) {
      let {
        running: ED,
        opMs: aD,
        opLeftMs: cD,
        updateCount: mD
      } = DD;
      return (0, sk.jsx)("div", {
        className: Im()("Baf2MachineProgress", {
          Running: ED
        }),
        children: (0, sk.jsx)("div", {
          className: "Baf2MachineProgressFill",
          style: {
            animationDuration: aD / 1e3 + "s",
            animationDelay: null === cD ? void 0 : (cD - aD) / 1e3 + "s"
          }
        }, mD)
      })
    }

    function mv(DD) {
      let {
        running: ED,
        leftMs: aD,
        periodMs: cD,
        updateCount: mD
      } = DD;
      const {
        t: kD
      } = (0, Cm.H)(), TD = Math.min(Math.max(null !== aD && void 0 !== aD ? aD : 0, 0), cD), vD = ED && TD > 0, nD = kD("buildAFactory2Game:machineBarFuel");
      return (0, sk.jsx)("div", {
        className: Im()("Baf2FuelBurn", {
          Draining: vD
        }),
        role: "img",
        title: nD,
        "aria-label": nD,
        children: (0, sk.jsx)("div", {
          className: "Baf2FuelBurnFill",
          style: vD ? {
            animationDuration: cD / 1e3 + "s",
            animationDelay: (TD - cD) / 1e3 + "s"
          } : {
            transform: `scaleY(${TD/cD})`
          }
        }, mD)
      })
    }

    function kv(DD, ED, aD) {
      let [cD, mD] = aD;
      const kD = 1 !== cD ? Sm(ED) : null;
      return {
        amount: cD,
        have: mD,
        item: DD(kD || (0, fm.e)(ED))
      }
    }

    function Tv(DD) {
      return lE(DD) ? "buildAFactory2Game:machineBarMining" : hE(DD) ? "buildAFactory2Game:machineBarCutting" : void 0 !== DD.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
    }

    function vv(DD) {
      var ED, aD, cD, mD, kD, TD, vD, nD, sD, ID, uD, yD, SD, CD, FD, jD, VD, eD, bD;
      let {
        kind: WD,
        ba: wD,
        store: MD,
        power: AD,
        renderSlot: PD
      } = DD;
      const {
        t: ND
      } = (0, Cm.H)(), GD = Ev(MD, wD), tD = AE[WD], KD = null !== (ED = null === GD || void 0 === GD ? void 0 : GD.coupled) && void 0 !== ED && ED, HD = null !== (aD = null === GD || void 0 === GD ? void 0 : GD.couplerLevel) && void 0 !== aD ? aD : 1, QD = av(WD, KD, HD, null !== (cD = null === GD || void 0 === GD || null === (mD = GD.dug) || void 0 === mD ? void 0 : mD.item) && void 0 !== cD ? cD : null), rD = null !== (kD = null === GD || void 0 === GD ? void 0 : GD.status) && void 0 !== kD ? kD : null, qD = null !== (TD = null === GD || void 0 === GD ? void 0 : GD.power) && void 0 !== TD ? TD : null, BD = null !== (vD = null === GD || void 0 === GD ? void 0 : GD.opLeftMs) && void 0 !== vD ? vD : null, JD = null !== (nD = null === GD || void 0 === GD ? void 0 : GD.dug) && void 0 !== nD ? nD : null, RD = null !== JD && lE(tD) ? ZE[null !== (sD = OE(JD.item)) && void 0 !== sD ? sD : ""] : void 0, XD = void 0 === RD ? null : 6e4 / RD, oD = null !== (ID = null === GD || void 0 === GD ? void 0 : GD.powerCap) && void 0 !== ID ? ID : 4e3, LD = null !== (uD = null === GD || void 0 === GD ? void 0 : GD.tier) && void 0 !== uD ? uD : null, xD = void 0 !== QD.powerMade, iD = null !== tD.fuelSlot ? PD(tD.fuelSlot) : null, zD = QE(tD), fD = !KD && !0 === (null === GD || void 0 === GD ? void 0 : GD.fuelFed), lD = !KD && !0 === (null === GD || void 0 === GD ? void 0 : GD.fuelFeeds), hD = null !== tD.fuelSlot && !KD, YD = null !== (yD = null === GD || void 0 === GD ? void 0 : GD.fuelLeftMs) && void 0 !== yD ? yD : null, UD = function(DD, ED, aD) {
        var cD;
        const mD = null === ED ? void 0 : pE[ED];
        return Math.max(null !== (cD = null !== mD && void 0 !== mD ? mD : aD) && void 0 !== cD ? cD : 0, DD.opMs)
      }(QD, null !== (SD = null === GD || void 0 === GD ? void 0 : GD.burning) && void 0 !== SD ? SD : null, YD), pD = null !== (CD = null === GD || void 0 === GD ? void 0 : GD.fuelKeep) && void 0 !== CD ? CD : null, gD = null === rD ? null : ZT(WD, rD, GD, fD), ZD = null === rD ? null : OT(rD, GD);
      return (0, sk.jsxs)("div", {
        className: "Baf2MachinePane",
        children: [(0, sk.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, sk.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: ND((0, fm.e)(WD))
          }), JD && (0, sk.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [ND("Tree Cutter" === WD ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, sk.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, sk.jsx)(jm.e, {
                itemName: JD.item,
                amount: 0
              })
            }), (0, sk.jsx)(Vm.c, {
              text: JD.name
            })]
          }), null !== XD && (0, sk.jsx)("div", {
            className: "Baf2MachineDugNote SmallTextLight",
            children: ND("buildAFactory2Game:machineDigsFixed", {
              perMin: String(XD)
            })
          }), (null === GD || void 0 === GD ? void 0 : GD.field) && (0, sk.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [(0, sk.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, sk.jsx)(jm.e, {
                itemName: "Wheat",
                amount: 0
              })
            }), ND("buildAFactory2Game:machineField", {
              planted: String(GD.field[0]),
              ripe: String(GD.field[1])
            })]
          }), (0, sk.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, sk.jsxs)("div", {
              className: Im()("Baf2MachineColumn", {
                Baf2Burns: hD
              }),
              children: [null !== QD.inputSlot && (0, sk.jsxs)("div", {
                className: "Baf2MachineSlot",
                children: [(0, sk.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: ND(dT(QD))
                }), PD(QD.inputSlot)]
              }), null !== tD.fuelSlot && !KD && (0, sk.jsxs)("div", {
                className: Im()("Baf2MachineSlot", {
                  Baf2FuelFed: fD
                }),
                children: [(0, sk.jsxs)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: [fD && (0, sk.jsx)(Fm.e, {
                    name: "fire"
                  }), ND("buildAFactory2Game:machineFuel")]
                }), (0, sk.jsxs)("div", {
                  className: "Baf2FuelSlot",
                  children: [(0, sk.jsx)(mv, {
                    running: "running" === rD,
                    leftMs: YD,
                    periodMs: UD,
                    updateCount: MD.updateCount
                  }), iD]
                })]
              }), null !== tD.fuelSlot && KD && (0, sk.jsxs)("div", {
                className: "Baf2MachineSlot Baf2FuelNotNeeded",
                children: [(0, sk.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: ND("buildAFactory2Game:machineFuel")
                }), (0, sk.jsx)("div", {
                  className: "Baf2FuelNotNeededBox",
                  role: "img",
                  title: ND("buildAFactory2Game:upgradeFuelNotNeeded"),
                  "aria-label": ND("buildAFactory2Game:upgradeFuelNotNeeded"),
                  children: (0, sk.jsx)(Fm.e, {
                    name: "bolt"
                  })
                })]
              })]
            }), (0, sk.jsxs)("div", {
              className: "Baf2MachineMeter",
              children: [(0, sk.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: ND(Tv(QD))
              }), (0, sk.jsx)(cv, {
                running: "running" === rD,
                opMs: QD.opMs,
                opLeftMs: BD,
                updateCount: MD.updateCount
              })]
            }), QD.outputSlots.length > 0 && (0, sk.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, sk.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: ND("buildAFactory2Game:machineOutput")
              }), (0, sk.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: QD.outputSlots.map((DD => (0, sk.jsx)("div", {
                  children: PD(DD)
                }, DD)))
              })]
            }), null !== qD && xD && (0, sk.jsx)("div", {
              className: "Baf2MachinePowerStore",
              children: (0, sk.jsx)("div", {
                style: {
                  height: 100 * qD / oD + "%"
                }
              })
            })]
          }), hD && null !== pD && (0, sk.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, sk.jsx)(Fm.e, {
              name: "arrows-rotate"
            }), ND(hE(QD) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
              amount: String(pD)
            })]
          }), (fD || lD) && (0, sk.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, sk.jsx)(Fm.e, {
              name: "fire"
            }), ND(fD ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
          }), tD.couplable && (0, sk.jsx)(KT, {
            kind: WD,
            tier: LD,
            coupled: KD,
            level: HD,
            slot: zD === tD.fuelSlot ? iD : null !== zD ? PD(zD) : null
          }), null !== qD && !xD && !0 === (null === GD || void 0 === GD ? void 0 : GD.reactorPowered) && (0, sk.jsx)("div", {
            className: "Baf2PowerStrip SmallTextBold",
            children: ND("buildAFactory2Game:machineReactorPowered")
          }), null !== qD && !xD && !0 !== (null === GD || void 0 === GD ? void 0 : GD.reactorPowered) && (0, sk.jsx)(CT, {
            stored: qD,
            cap: oD,
            rates: null !== (FD = null === GD || void 0 === GD ? void 0 : GD.powerRates) && void 0 !== FD ? FD : null
          }), (null === GD || void 0 === GD ? void 0 : GD.water) && (0, sk.jsx)(xT, {
            water: GD.water,
            at: wD,
            side: GD.cryo ? "waterIn" : null
          }), (null === GD || void 0 === GD ? void 0 : GD.cryo) && (0, sk.jsx)(xT, {
            water: GD.cryo,
            at: wD,
            side: "cryoOut"
          }), null !== GD && void 0 !== GD && GD.inertCoupler ? (0, sk.jsx)("div", {
            className: "Baf2MachineStatus Stalled SmallTextBold",
            children: ND("buildAFactory2Game:machineStatus_couplerOff", {
              item: (0, fm.g)(ND, GD.inertCoupler)
            })
          }) : null !== gD && (0, sk.jsx)("div", {
            className: Im()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== rD
            }),
            children: ND(gD, ZD ? kv(ND, ZD.input, ZD.short) : void 0)
          })]
        }), (0, sk.jsxs)("div", {
          className: Im()("Baf2MachineSide", {
            Baf2SynthSide: RE(tD)
          }),
          children: [RE(tD) && (0, sk.jsx)(GT, {
            ba: wD,
            taught: null !== (jD = null === GD || void 0 === GD ? void 0 : GD.taught) && void 0 !== jD ? jD : null
          }, wD.join(",")), xD && (0, sk.jsx)(jT, {
            kind: WD,
            def: QD,
            ba: wD,
            power: AD,
            stored: null !== qD && void 0 !== qD ? qD : 0,
            cap: oD
          }), OD(tD) && (0, sk.jsx)(AT, {
            ba: wD,
            input: null !== (VD = null === GD || void 0 === GD ? void 0 : GD.input) && void 0 !== VD ? VD : null,
            drops: null !== (eD = null === GD || void 0 === GD ? void 0 : GD.farm) && void 0 !== eD ? eD : null,
            seconds: String(QD.opMs / 1e3)
          }), !xD && !OD(tD) && !RE(tD) && (0, sk.jsx)(ik, {
            kind: WD,
            def: QD,
            input: null !== (bD = null === GD || void 0 === GD ? void 0 : GD.input) && void 0 !== bD ? bD : null,
            tier: null !== LD && void 0 !== LD ? LD : 1,
            noSeeds: !0 === (null === GD || void 0 === GD ? void 0 : GD.noSeeds)
          })]
        })]
      })
    }

    function nv(DD, ED, aD, cD) {
      var mD;
      const kD = AE[DD],
        TD = [kD.inputSlot, kD.fuelSlot, ...null !== (mD = kD.inputSlots) && void 0 !== mD ? mD : []].filter((DD => null !== DD));
      return {
        render: mD => {
          let {
            ba: kD,
            renderSlot: TD
          } = mD;
          return (0, sk.jsx)(pT, {
            requests: cD,
            children: (0, sk.jsx)(vv, {
              kind: DD,
              ba: kD,
              store: ED,
              power: aD,
              renderSlot: TD
            })
          })
        },
        quickMoveRange: TD.length > 0 ? [Math.min(...TD), Math.max(...TD) + 1] : [0, 0],
        className: Dv(DD)
      }
    }
    const sv = "Assembler";

    function Iv(DD) {
      var ED, aD, cD, mD, kD, TD, vD, nD, sD;
      let {
        ba: ID,
        store: uD,
        renderSlot: yD
      } = DD;
      const {
        t: SD
      } = (0, Cm.H)(), CD = Ev(uD, ID), FD = null !== (ED = null === CD || void 0 === CD ? void 0 : CD.tier) && void 0 !== ED ? ED : 1, jD = null !== (aD = null === CD || void 0 === CD ? void 0 : CD.taught) && void 0 !== aD ? aD : null, VD = xE(sv, {
        coupled: !1,
        taught: jD
      }), eD = null !== (cD = VD.bench) && void 0 !== cD ? cD : null, bD = null !== (mD = null === CD || void 0 === CD ? void 0 : CD.status) && void 0 !== mD ? mD : null, WD = null !== (kD = null === CD || void 0 === CD ? void 0 : CD.power) && void 0 !== kD ? kD : null, wD = null !== (TD = null === CD || void 0 === CD ? void 0 : CD.powerCap) && void 0 !== TD ? TD : 4e3;
      return (0, sk.jsxs)("div", {
        className: "Baf2MachinePane Baf2BenchPane",
        children: [(0, sk.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, sk.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: SD((0, fm.e)(sv))
          }), eD && (0, sk.jsxs)("div", {
            className: "Baf2BenchMakes SmallTextBold",
            children: [SD("buildAFactory2Game:benchMakes"), (0, sk.jsx)("span", {
              className: "Baf2BenchMakesIcon",
              children: (0, sk.jsx)(jm.e, {
                itemName: eD.output,
                amount: 0
              })
            }), (null === CD || void 0 === CD ? void 0 : CD.taughtName) && (0, sk.jsx)(Vm.c, {
              text: CD.taughtName
            }), eD.outputAmount > 1 && (0, sk.jsxs)("span", {
              children: ["\xd7", eD.outputAmount]
            })]
          }), !eD && (0, sk.jsx)("div", {
            className: "Baf2BenchMakes Untaught SmallTextBold",
            children: SD("buildAFactory2Game:benchTeachHint")
          }), (0, sk.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, sk.jsx)("div", {
              className: "Baf2BenchInputs",
              children: (null !== (vD = VD.inputSlots) && void 0 !== vD ? vD : []).map(((DD, ED) => {
                const aD = null === eD || void 0 === eD ? void 0 : eD.inputs[ED];
                return (0, sk.jsxs)("div", {
                  className: Im()("Baf2BenchInput", {
                    Spare: !aD
                  }),
                  children: [(0, sk.jsxs)("div", {
                    className: "Baf2BenchSlot",
                    children: [yD(DD), aD && (0, sk.jsx)("div", {
                      className: "Baf2BenchGhost",
                      children: (0, sk.jsx)(jm.e, {
                        itemName: aD.item,
                        amount: 0
                      })
                    })]
                  }), (0, sk.jsx)("div", {
                    className: "Baf2BenchNeed SmallTextLight",
                    children: aD ? `\xd7${aD.amount}` : "\xa0"
                  })]
                }, DD)
              }))
            }), (0, sk.jsx)(cv, {
              running: "running" === bD,
              opMs: VD.opMs,
              opLeftMs: null !== (nD = null === CD || void 0 === CD ? void 0 : CD.opLeftMs) && void 0 !== nD ? nD : null,
              updateCount: uD.updateCount
            }), (0, sk.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, sk.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: SD("buildAFactory2Game:machineOutput")
              }), (0, sk.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: VD.outputSlots.map((DD => (0, sk.jsx)("div", {
                  children: yD(DD)
                }, DD)))
              })]
            })]
          }), null !== WD && (0, sk.jsx)(CT, {
            stored: WD,
            cap: wD,
            rates: null !== (sD = null === CD || void 0 === CD ? void 0 : CD.powerRates) && void 0 !== sD ? sD : null
          }), null !== bD && (0, sk.jsx)("div", {
            className: Im()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== bD
            }),
            children: SD(ZT(sv, bD, CD, !1))
          }), eD && eD.inputs.length > 1 && (0, sk.jsx)("div", {
            className: "Baf2BenchTip SmallTextLight",
            children: SD("buildAFactory2Game:benchOneBeltEach")
          })]
        }), (0, sk.jsxs)("div", {
          className: "Baf2MachineSide",
          children: [(0, sk.jsx)(fk, {
            taught: jD,
            tier: FD
          }), eD && (0, sk.jsx)("div", {
            className: "Baf2BenchTeachTip SmallTextLight",
            children: SD("buildAFactory2Game:benchTeachHint")
          })]
        })]
      })
    }

    function uv(DD) {
      var ED;
      const aD = null !== (ED = AE[sv].inputSlots) && void 0 !== ED ? ED : [];
      return {
        render: ED => {
          let {
            ba: aD,
            renderSlot: cD
          } = ED;
          return (0, sk.jsx)(Iv, {
            ba: aD,
            store: DD,
            renderSlot: cD
          })
        },
        quickMoveRange: [Math.min(...aD), Math.max(...aD) + 1],
        className: Dv(sv)
      }
    }
    var yv = aD(104),
      Sv = aD(1454),
      Cv = aD(4700);
    const Fv = 600,
      jv = .5,
      Vv = 4,
      ev = 1200,
      bv = 140,
      Wv = 100,
      wv = 32,
      Mv = 16,
      Av = 100.5,
      Pv = 90,
      Nv = 1.5,
      Gv = 50;

    function tv(DD) {
      switch (Wa(DD)) {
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
    const Kv = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Hv(DD) {
      const ED = Math.ceil(60 * DD / Wv);
      return {
        fuel: Math.max(wv, ED),
        waste: Math.max(Mv, ED)
      }
    }

    function Qv(DD, ED, aD) {
      const [cD, mD, kD] = [DD - 2, ED - 2, aD - 2];
      return 2 * (cD * mD + mD * kD + kD * cD) * bv
    }

    function rv(DD, ED, aD) {
      return Math.max(0, DD - 2) * Math.max(0, ED - 2) * Math.max(0, aD - 2)
    }

    function qv(DD, ED) {
      const [aD, cD, mD] = DD, kD = aD * cD * mD, TD = new Float32Array(kD);
      let vD = 0,
        nD = 0,
        sD = 0,
        ID = 0,
        uD = 0;
      const yD = (DD, kD, TD) => DD < 0 || DD >= aD || kD < 0 || kD >= cD || TD < 0 || TD >= mD ? 0 : ED[(kD * mD + TD) * aD + DD];
      for (let jD = 0; jD < cD; jD++)
        for (let DD = 0; DD < mD; DD++)
          for (let cD = 0; cD < aD; cD++) {
            const kD = (jD * mD + DD) * aD + cD,
              SD = ED[kD];
            if (1 === SD) {
              vD++;
              let ED = 0;
              for (const [aD, mD, kD] of Kv) {
                const TD = yD(cD + aD, jD + mD, DD + kD);
                1 !== TD && 2 !== TD || ED++
              }
              TD[kD] = Fv * (1 + jv * Math.min(ED, Vv)), ID += TD[kD]
            } else if (2 === SD) nD++;
            else if (3 === SD) {
              sD++;
              Kv.some((ED => {
                let [aD, mD, kD] = ED;
                return 1 === yD(cD + aD, jD + mD, DD + kD)
              })) && (uD += ev)
            }
          }
      const SD = Qv(aD + 2, cD + 2, mD + 2),
        CD = Math.min(ID, uD, SD),
        FD = vD > 0 ? ID * Wv / vD : 0;
      return {
        rods: vD,
        graphite: nD,
        channels: sD,
        fuelHeat: ID,
        cooling: uD,
        size: SD,
        max: CD,
        vol: kD,
        powerPerUnit: FD,
        pelletsPerMin: FD > 0 ? CD / FD * 60 : 0,
        waterPerS: CD * kE.q,
        rodHeat: TD
      }
    }
    const Bv = 0,
      Jv = 1,
      Rv = 6,
      Xv = 7,
      ov = 8;

    function Lv(DD, ED) {
      const [aD, cD, mD] = DD, kD = new Uint8Array(aD * cD * mD), TD = (DD, kD, TD) => DD < 0 || DD >= aD || kD < 0 || kD >= cD || TD < 0 || TD >= mD ? 0 : ED[(kD * mD + TD) * aD + DD];
      for (let vD = 0; vD < cD; vD++)
        for (let DD = 0; DD < mD; DD++)
          for (let cD = 0; cD < aD; cD++) {
            const nD = (vD * mD + DD) * aD + cD,
              sD = ED[nD];
            if (1 === sD) {
              let ED = 0;
              for (const [aD, mD, kD] of Kv) {
                const nD = TD(cD + aD, vD + mD, DD + kD);
                ED += 1 === nD || 2 === nD ? 1 : 0
              }
              kD[nD] = Jv + Math.min(ED, Vv)
            } else if (3 === sD) {
              const ED = Kv.some((ED => {
                let [aD, mD, kD] = ED;
                return 1 === TD(cD + aD, vD + mD, DD + kD)
              }));
              kD[nD] = ED ? Rv : Xv
            } else 2 === sD && (kD[nD] = ov)
          }
      return kD
    }

    function xv(DD) {
      return DD.fuelHeat <= DD.cooling && DD.fuelHeat <= DD.size ? "fuel" : DD.cooling <= DD.size ? "cooling" : "size"
    }
    const iv = Pv;

    function zv(DD, ED, aD) {
      return Math.round(DD * ED * aD * 25e3 * (1 + .25 * (Math.min(DD, ED, aD) - 2)))
    }

    function fv(DD) {
      return Math.max(0, Math.min(kE.f, DD))
    }

    function lv(DD, ED, aD) {
      const cD = ED * fv(aD);
      return DD <= 0 ? 0 : cD > 0 ? Math.min(200, 100 * DD / cD) : 200
    }

    function hv(DD, ED) {
      const aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? Nv : 1;
      return Math.min(DD.fuelHeat * aD, DD.cooling * fv(ED), DD.size * aD)
    }

    function Yv(DD) {
      return 2 + DD / 10
    }
    const Uv = "buildAFactory2Game:";

    function pv(DD) {
      var ED;
      return null !== (ED = DD.baf2RxMood) && void 0 !== ED ? ED : function(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "off";
        const aD = [
          ["calm", 50],
          ["warm", iv],
          ["hot", Av]
        ];
        for (const [cD, mD] of aD)
          if (DD < mD + (cD === ED ? 3 : 0)) return cD;
        return "alarm"
      }(DD.baf2RxHeat)
    }
    const gv = 120;

    function Zv(DD) {
      const ED = DD.baf2RxState;
      if ("running" === ED && DD.baf2RxHeat > Av) return {
        label: `${Uv}rxState_tooHot`,
        tone: "bad",
        fix: `${Uv}rxFix_tooHot`
      };
      switch (ED) {
        case "running":
          return {
            label: `${Uv}rxState_running`, tone: "good", fix: null
          };
        case "idle":
          return {
            label: `${Uv}rxState_idle`, tone: "off", fix: `${Uv}rxFix_idle`
          };
        case "scram":
          return {
            label: `${Uv}rxState_scram`, tone: "off", fix: DD.baf2RxHeat < Gv ? `${Uv}rxFix_scramCool` : `${Uv}rxFix_scram`
          };
        case "paused":
        case "unformed":
          return {
            label: `${Uv}rxState_${ED}`, tone: "off", fix: `${Uv}rxFix_${ED}`
          };
        case "melted":
          return {
            label: `${Uv}rxState_melted`, tone: "bad", fix: `${Uv}rxFix_melted`
          };
        default:
          return {
            label: `${Uv}rxState_${ED}`, tone: "warn", fix: `${Uv}rxFix_${ED}`
          }
      }
    }

    function Ov(DD) {
      const [ED, aD, cD] = DD.baf2RxStats;
      return {
        fuelHeat: ED,
        cooling: aD * (DD.baf2RxCryo ? Math.max(1, fv(DD.baf2RxWater / 100)) : 1),
        size: cD
      }
    }

    function dv(DD) {
      var ED;
      const aD = "idle" === DD.baf2RxState || "running" === DD.baf2RxState && DD.baf2RxHeat <= Av || "scram" === DD.baf2RxState && DD.baf2RxHeat < Gv;
      if (0 === (DD.baf2RxFlags & iD) || !DD.baf2RxFormed || !aD) return null;
      const {
        fuelHeat: cD,
        cooling: mD,
        size: kD
      } = Ov(DD), TD = Math.min(cD, mD, kD), vD = xv({
        fuelHeat: cD,
        cooling: mD,
        size: kD
      }), nD = "cooling" === vD && !0 === DD.baf2RxCryoOpen && !DD.baf2RxCryo, sD = null !== (ED = DD.baf2RxCells) && void 0 !== ED ? ED : "", ID = ("fuel" === vD || "cooling" === vD && !0 === DD.baf2RxCryo) && sD.length > 0 && !sD.includes(String(0)), uD = nD ? "Cryo" : "scram" === DD.baf2RxState ? "Off" : "";
      return TD < 12e3 ? {
        key: `${Uv}rxGrow_${ID?"full":vD}${uD}`,
        amount: TD
      } : null
    }

    function Dn(DD, ED) {
      return DD[0] === ED[0] && DD[1] === ED[1] && DD[2] === ED[2]
    }

    function En(DD) {
      return [...DD].sort(((DD, ED) => Number(ED[2] < ED[1]) - Number(DD[2] < DD[1])))
    }

    function an(DD, ED) {
      return ED.some((ED => {
        let [aD, cD] = ED;
        return !(cD <= 0) && ["edge", "cap", "wall", "inside"].some((ED => aD === pa(DD, ED)))
      }))
    }

    function cn(DD, ED, aD) {
      const cD = DD.baf2RxFuel - DD.baf2RxPu > 0 ? aD : 0;
      return {
        full: DD.baf2RxWaste > ED - 3,
        fullInS: cD > 0 ? Math.max(0, ED - DD.baf2RxWaste) / cD : null
      }
    }
    const mn = {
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

    function kn(DD) {
      return Tn[DD]
    }
    const Tn = {
      "Reactor Frame": "frame",
      "Reactor Glass": "casing",
      "Battery Cell": "cell",
      "Fuel Rod": "rod",
      "Coolant Channel": "channel",
      "Graphite Block": "graphite"
    };

    function vn(DD) {
      let [ED, aD, cD] = DD;
      return Math.ceil(Qv(ED, aD, cD) * kE.q)
    }

    function nn(DD, ED) {
      return "battery" === DD ? ED[0] * ED[1] * ED[2] : function(DD) {
        let [ED, aD, cD] = DD;
        return ED * aD * cD - Math.max(0, ED - 2) * Math.max(0, aD - 2) * Math.max(0, cD - 2)
      }(ED) - 1
    }

    function sn(DD) {
      const ED = Math.max(0, DD);
      if (ED < 10) return String(Math.round(10 * ED) / 10);
      if (ED < 1e4) return Math.round(ED).toLocaleString("en-US");
      if (ED < 1e6) return `${ED<1e5?(Math.floor(ED/100)/10).toFixed(1):Math.floor(ED/1e3)}k`;
      const aD = ED / 1e6;
      return `${aD<10?(Math.floor(100*aD)/100).toFixed(2):aD<100?(Math.floor(10*aD)/10).toFixed(1):Math.floor(aD)}M`
    }

    function In(DD) {
      return DD <= 0 ? "0" : DD >= 10 ? String(Math.round(DD)) : DD.toFixed(DD >= 1 ? 1 : 2)
    }

    function un(DD) {
      const ED = ia(DD, 0),
        aD = ia(DD, Xa(DD) - 1);
      return {
        lo: [Math.min(ED[0], aD[0]), Math.min(ED[1], aD[1]), Math.min(ED[2], aD[2])],
        hi: [Math.max(ED[0], aD[0]) + 1, Math.max(ED[1], aD[1]) + 1, Math.max(ED[2], aD[2]) + 1]
      }
    }
    const yn = "buildAFactory2Game:",
      Sn = [`${yn}colNorth`, `${yn}colEast`, `${yn}colSouth`, `${yn}colWest`];

    function Cn(DD) {
      return function(DD) {
        if (!Number.isFinite(DD)) return "";
        const ED = Math.max(1, Math.round(DD));
        if (ED < 60) return `${ED}s`;
        const aD = ED % 60;
        return 0 === aD ? ED / 60 + "m" : `${Math.floor(ED/60)}m ${aD}s`
      }(function(DD) {
        const ED = ga.FOCUS_BY_LASERS[Math.max(0, Math.min(4, DD))];
        return ED > 0 ? ga.NOVA_FOCUS / ED : 1 / 0
      }(DD))
    }

    function Fn(DD) {
      const ED = Math.abs(Math.round(DD));
      return ED < 1e3 ? Math.round(DD).toLocaleString("en-US") : ED < 1e6 ? `${ED<1e5?(DD/1e3).toFixed(1).replace(/\.0$/,""):Math.round(DD/1e3)}k` : `${(DD/1e6).toFixed(ED<1e7?2:1).replace(/\.?0+$/,"")}M`
    }

    function jn(DD, ED, aD) {
      if (ac(ED) >= 0) {
        const ED = function(DD, ED) {
          return DD.find((DD => {
            let {
              focus: aD
            } = DD;
            return aD[0] === ED[0] && aD[2] === ED[2] && (ED[1] === aD[1] || ED[1] === aD[1] - 1)
          }))
        }(DD, aD);
        if (!ED) return null;
        const mD = function(DD) {
          let ED = 0,
            aD = 0;
          for (let cD = 0; cD < 4; cD++) ED += DD.laser[cD] ? 1 : 0, aD += DD.live[cD] ? 1 : 0;
          return {
            lasers: ED,
            live: aD,
            focusPerS: ga.FOCUS_BY_LASERS[aD],
            drawPerS: ga.LASER_DRAW * aD
          }
        }({
          laser: ED.lasers,
          live: ED.live
        });
        if (0 === mD.lasers || "noLasers" === ED.state) return {
          key: `${yn}lookColNoLasers`
        };
        if (0 === mD.live) return {
          key: `${yn}lookColOff_blocked`
        };
        if (!(ED.on && mD.live > 0) && ("running" !== (cD = ED.state) && "slowed" !== cD)) return {
          key: `${yn}lookColOff_${ED.state}`
        };
        if (mD.live < mD.lasers) return {
          key: `${yn}lookColLasersSome`,
          params: {
            lasers: String(mD.lasers),
            live: String(mD.live)
          }
        };
        const kD = ED.open.filter(Boolean).length;
        return kD < 4 ? {
          key: `${yn}lookColLasersSpots`,
          params: {
            live: String(mD.live),
            spots: String(kD),
            time: Cn(mD.live)
          }
        } : {
          key: `${yn}lookColLasers`,
          params: {
            live: String(mD.live),
            time: Cn(mD.live)
          }
        }
      }
      var cD;
      if (!cc(ED)) return null;
      const mD = function(DD, ED) {
        for (const aD of DD) {
          const DD = vc(aD.focus, [ED[0], ED[1], ED[2]]);
          if (DD && DD.Pv === ga.LASER_D && aD.lasers[DD.dir]) return {
            entry: aD,
            dir: DD.dir
          }
        }
        return null
      }(DD, aD);
      if (!mD) return {
        key: `${yn}lookLaserNoCollider`
      };
      const {
        entry: kD,
        dir: TD
      } = mD;
      return kD.open[TD] ? kD.live[TD] ? {
        key: kD.on ? `${yn}lookLaserFiring` : `${yn}lookLaserReady`
      } : {
        key: `${yn}lookLaserBlocked`
      } : {
        key: `${yn}lookLaserClosed`
      }
    }

    function Vn(DD, ED) {
      const aD = [];
      for (let cD = 1; cD < ga.LASER_D; cD++) DD & 1 << ED * (ga.LASER_D - 1) + cD - 1 && aD.push(cD);
      return aD
    }
    const en = {
      firing: `${yn}colSlotFiring`,
      ready: `${yn}colSlotReady`,
      blocked: `${yn}colSlotBlocked`,
      empty: `${yn}colSlotEmpty`,
      closed: `${yn}colSlotClosed`
    };

    function bn(DD, ED, aD, cD) {
      let mD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const kD = sE(DD),
        TD = sE(ED),
        vD = sE(aD),
        nD = vD.filter(Boolean).length,
        sD = kD.filter(Boolean).length,
        ID = [0, 1, 2, 3].map((DD => TD[DD] ? kD[DD] ? vD[DD] ? cD ? "firing" : "ready" : "blocked" : (DD => Vn(mD, DD).length > 0)(DD) ? "blocked" : "empty" : "closed")),
        uD = ID.indexOf("blocked"),
        yD = uD < 0 && sD > 0 ? ID.indexOf("empty") : -1;
      return ID.map(((DD, ED) => {
        const aD = ED === uD ? {
          key: `${yn}colSlotClear`
        } : ED === yD ? {
          key: `${yn}colSlotAdd`,
          params: {
            time: Cn(Math.min(4, nD + 1))
          }
        } : null;
        return {
          dir: ED,
          tone: DD,
          title: {
            key: "blocked" !== DD || kD[ED] ? en[DD] : `${yn}colSlotGap`,
            keys: {
              dir: Sn[ED]
            }
          },
          hint: aD
        }
      }))
    }

    function Wn(DD) {
      var ED;
      return "noPower" === DD.baf2ColState && DD.baf2ColRxState ? Zv({
        baf2RxState: DD.baf2ColRxState,
        baf2RxFlags: 0,
        baf2RxHeat: null !== (ED = DD.baf2ColRxHeat) && void 0 !== ED ? ED : 0
      }) : null
    }

    function wn(DD) {
      const ED = sE(DD.baf2ColSpots).filter(Boolean).length,
        aD = sE(DD.baf2ColLive);
      let cD = 0,
        mD = 0;
      return sE(DD.baf2ColLasers).forEach(((DD, ED) => {
        DD && (cD++, mD += aD[ED] ? 0 : 1)
      })), mD > 0 ? {
        key: `${yn}colSubSome`,
        params: {
          blocked: String(mD),
          lasers: String(cD)
        }
      } : ED < 4 ? {
        key: `${yn}colSubSpots`,
        params: {
          lasers: String(cD),
          spots: String(ED)
        }
      } : {
        key: `${yn}colSub`,
        params: {
          lasers: String(cD)
        }
      }
    }

    function Mn(DD) {
      const ED = Wn(DD);
      if ("idle" === DD.baf2ColRxState && ED) return {
        key: `${yn}colState_noPowerIdle`
      };
      if (ED) return {
        key: `${yn}colState_noPowerReactor`,
        keys: {
          state: ED.label
        }
      };
      if ("noInput" !== DD.baf2ColState) return {
        key: `${yn}colState_${DD.baf2ColState}`
      };
      const aD = String(Math.max(0, ga.NOVA_SA - DD.baf2ColSa)),
        cD = String(Math.max(0, ga.NOVA_GD - DD.baf2ColGd));
      return "0" !== aD && "0" !== cD ? {
        key: `${yn}colState_noInput`,
        params: {
          sa: aD,
          gd: cD
        }
      } : "0" !== aD ? {
        key: `${yn}colState_noStarAlloy`,
        params: {
          sa: aD
        }
      } : "0" !== cD ? {
        key: `${yn}colState_noGlowDust`,
        params: {
          gd: cD
        }
      } : {
        key: `${yn}colState_running`
      }
    }

    function An(DD) {
      return DD.baf2ColP < 0 ? `${yn}colNext` : function(DD) {
        const ED = DD.baf2ColState;
        return DD.baf2ColP >= 0 && ("blocked" === ED || "noLasers" === ED || "noPower" === ED)
      }(DD) ? `${yn}colStalled` : null === Pn(DD) ? `${yn}colMaking` : `${yn}colNovaIn`
    }

    function Pn(DD) {
      if (DD.baf2ColP < 0 || DD.baf2ColWant <= 0) return null;
      const ED = DD.baf2ColFocusPerS * Math.min(1, DD.baf2ColDraw / DD.baf2ColWant);
      return ED > 0 ? Math.max(0, ga.NOVA_FOCUS - DD.baf2ColP) / ED : null
    }

    function Nn(DD, ED) {
      const aD = [];
      for (let cD = 1; cD <= 3; cD++) {
        const mD = [DD[0], DD[1] - cD, DD[2]];
        if (!ED(mD)) return aD;
        aD.push(mD)
      }
      return []
    }

    function Gn(DD, ED) {
      const aD = {
        free: [],
        blocked: [],
        gaps: [],
        supports: []
      };
      for (let cD = 0; cD < 4; cD++) {
        const mD = cD,
          kD = Tc(DD.focus, mD, ga.LASER_D);
        if (DD.lasers[cD] || !DD.open[cD] || !ED(kD)) continue;
        const TD = [];
        for (let aD = 1; aD < ga.LASER_D; aD++) {
          const cD = Tc(DD.focus, mD, aD);
          ED(cD) || TD.push(cD)
        }
        aD.supports.push(...Nn(kD, ED)), 0 === TD.length ? aD.free.push(kD) : (aD.blocked.push(kD), aD.gaps.push(...TD))
      }
      return aD
    }
    const tn = ga.LASER_D - .25,
      Kn = 4,
      Hn = 2,
      Qn = 16;
    const rn = {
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
        blendMode: Cv.d.Standard,
        soft: !0
      },
      qn = {
        green: rn,
        pink: {
          ...rn,
          colours: [
            [255, 60, 170],
            [225, 30, 120]
          ],
          alpha: .95
        }
      };

    function Bn(DD, ED) {
      const aD = {
        ...ED.params
      };
      for (const [mD, kD] of Object.entries(null !== (cD = ED.keys) && void 0 !== cD ? cD : {})) {
        var cD;
        aD[mD] = DD(kD)
      }
      return aD
    }
    const Jn = "buildAFactory2Game:",
      Rn = 2 * ga.LASER_D + 1,
      Xn = ga.LASER_D;

    function Ln(DD) {
      return DD(`${Jn}colFocusTip`, {
        need: Fn(ga.NOVA_FOCUS)
      })
    }

    function xn(DD, ED) {
      return DD(ED.key, Bn(DD, ED))
    }

    function zn(DD) {
      const ED = DD.getStatus();
      return {
        status: ED,
        entry: ED ? DD.entryAtRoot(ED.baf2ColAt) : void 0
      }
    }

    function fn(DD, ED) {
      return {
        left: 100 * (Xn + DD) / Rn + "%",
        top: 100 * (Xn + ED) / Rn + "%"
      }
    }

    function hn(DD) {
      let {
        status: ED,
        entry: aD
      } = DD;
      const cD = sE(ED.baf2ColLasers),
        mD = sE(ED.baf2ColSpots),
        kD = sE(ED.baf2ColLive),
        TD = !0 === (null === aD || void 0 === aD ? void 0 : aD.on),
        vD = ga.LASER_D,
        nD = [];
      for (let SD = 0; SD < 4; SD++) {
        const [DD, , ED] = kc[SD];
        if (kD[SD]) {
          const aD = 100 * (vD - 1) / Rn,
            cD = DD + ED > 0 ? 100 * (Xn + 1) / Rn : 100 * (Xn - (vD - 1)) / Rn,
            mD = 100 * (Xn + .35) / Rn,
            kD = 30 / Rn,
            sD = 0 !== DD ? {
              left: `${cD}%`,
              width: `${aD}%`,
              top: `${mD}%`,
              height: `${kD}%`
            } : {
              top: `${cD}%`,
              height: `${aD}%`,
              left: `${mD}%`,
              width: `${kD}%`
            };
          nD.push((0, sk.jsx)("i", {
            className: Im()("Baf2ColDiagramBeam", {
              Off: !TD
            }),
            style: sD
          }, `beam${SD}`))
        }
        const aD = cD[SD] ? "Baf2ColDiagramLaser" : mD[SD] ? "Baf2ColDiagramGhost" : "Baf2ColDiagramClosed";
        nD.push((0, sk.jsx)("i", {
          className: aD,
          style: fn(DD * vD, ED * vD)
        }, `spot${SD}`))
      }
      for (let SD = 0; SD < 4; SD++) {
        if (cD[SD] || !mD[SD]) continue;
        const [DD, , aD] = kc[SD];
        for (const cD of Vn(null !== (sD = ED.baf2ColGaps) && void 0 !== sD ? sD : 0, SD)) {
          var sD;
          nD.push((0, sk.jsx)("i", {
            className: "Baf2ColDiagramBlocker",
            style: fn(DD * cD, aD * cD)
          }, `gap${SD},${cD}`))
        }
      }
      for (const [SD, , CD] of null !== (ID = null === aD || void 0 === aD ? void 0 : aD.blockers) && void 0 !== ID ? ID : []) {
        var ID, uD, yD;
        const DD = SD - (null !== (uD = null === aD || void 0 === aD ? void 0 : aD.focus[0]) && void 0 !== uD ? uD : 0),
          ED = CD - (null !== (yD = null === aD || void 0 === aD ? void 0 : aD.focus[2]) && void 0 !== yD ? yD : 0);
        nD.push((0, sk.jsx)("i", {
          className: "Baf2ColDiagramBlocker",
          style: fn(DD, ED)
        }, `block${DD},${ED}`))
      }
      return (0, sk.jsxs)("div", {
        className: "Baf2ColDiagram",
        "aria-hidden": "true",
        children: [nD, (0, sk.jsx)("i", {
          className: "Baf2ColDiagramFocus"
        })]
      })
    }

    function Yn(DD) {
      let {
        status: ED
      } = DD;
      const {
        t: aD
      } = (0, Cm.H)(), cD = sE(ED.baf2ColLive).filter(Boolean).length;
      return (0, sk.jsxs)("div", {
        className: "Baf2ColLadder",
        children: [(0, sk.jsx)("span", {
          className: "Baf2ColLadderHead",
          title: Ln(aD),
          children: aD(`${Jn}colLadder`)
        }), (0, sk.jsx)("ul", {
          children: [1, 2, 3, 4].map((DD => (0, sk.jsx)("li", {
            className: Im()({
              On: DD === cD
            }),
            children: aD(`${Jn}colLadderChip`, {
              lasers: String(DD),
              time: Cn(DD)
            })
          }, DD)))
        })]
      })
    }

    function Un(DD) {
      let {
        item: ED,
        held: aD,
        need: cD,
        cap: mD
      } = DD;
      const {
        t: kD
      } = (0, Cm.H)(), TD = Math.min(aD, cD);
      return (0, sk.jsxs)("li", {
        className: Im()("Baf2ColTile", {
          Short: aD < cD
        }),
        children: [(0, sk.jsx)(pn, {
          item: ED
        }), (0, sk.jsx)("b", {
          className: "Baf2ColTileValue",
          children: kD(`${Jn}colOutOf`, {
            amount: String(TD),
            cap: String(cD)
          })
        }), (0, sk.jsx)("span", {
          className: "Baf2ColBar",
          children: (0, sk.jsx)("i", {
            style: {
              width: 100 * TD / cD + "%"
            }
          })
        }), aD > cD && (0, sk.jsx)("span", {
          className: "Baf2ColTileSoft",
          children: kD(`${Jn}colIntakeHeld`, {
            amount: String(aD),
            cap: String(mD)
          })
        })]
      })
    }

    function pn(DD) {
      let {
        item: ED
      } = DD;
      const {
        t: aD
      } = (0, Cm.H)();
      return (0, sk.jsxs)("span", {
        className: "Baf2ColTileHead",
        children: [(0, sk.jsx)("span", {
          className: "Baf2ColItemIcon",
          children: (0, sk.jsx)(jm.e, {
            itemName: ED,
            amount: 0
          })
        }), (0, sk.jsx)("span", {
          className: "Baf2ColTileName",
          children: (0, fm.g)(aD, ED)
        })]
      })
    }

    function gn(DD) {
      switch (DD.baf2ColState) {
        case "running":
          return "Good";
        case "hold":
          return "Off";
        default:
          return "Warn"
      }
    }

    function Zn(DD) {
      var ED, aD, mD;
      let {
        store: kD,
        close: TD
      } = DD;
      const {
        t: vD
      } = (0, Cm.H)(), nD = bT(), {
        status: sD,
        entry: ID
      } = function(DD) {
        const [ED, aD] = (0, cD.useState)((() => zn(DD)));
        return (0, cD.useEffect)((() => (aD(zn(DD)), DD.subscribe((() => {
          aD(zn(DD))
        })))), [DD]), ED
      }(kD), [uD, yD] = (0, cD.useState)(null), SD = null === sD || void 0 === sD ? void 0 : sD.baf2ColHold;
      (0, cD.useEffect)((() => {
        yD(null)
      }), [SD]);
      const CD = (0, cD.useRef)({
          p: -1,
          n: 0
        }),
        FD = null !== (ED = null === sD || void 0 === sD ? void 0 : sD.baf2ColP) && void 0 !== ED ? ED : -1;
      FD < CD.current.p && CD.current.n++, CD.current.p = FD;
      const jD = (0, cD.useRef)(null),
        [VD] = (0, cD.useState)((() => {
          return (DD = kD.heldAtOpen()) === da || DD === Dc ? {
            key: `${yn}colBeltItIn`,
            item: DD
          } : null;
          var DD
        }));
      if (!sD) return null;
      const eD = sD.baf2ColMember,
        bD = sD.baf2ColP >= 0,
        WD = function(DD, ED) {
          if (DD.baf2ColP >= 0 && DD.baf2ColDraw > 0) {
            const ED = DD.baf2ColWant > 0 ? Math.min(1, DD.baf2ColDraw / DD.baf2ColWant) : 0;
            return {
              focus: DD.baf2ColFocusPerS * ED,
              draw: DD.baf2ColDraw,
              beamsOn: !0
            }
          }
          return "running" === DD.baf2ColState && ED && ED.draw > 0 ? {
            ...ED,
            beamsOn: !0
          } : {
            focus: 0,
            draw: 0,
            beamsOn: !1
          }
        }(sD, jD.current);
      jD.current = WD.draw > 0 ? WD : null;
      const wD = "slowed" === sD.baf2ColState || "noPower" === sD.baf2ColState,
        MD = Pn(sD),
        AD = null !== uD && void 0 !== uD ? uD : sD.baf2ColHold,
        PD = function(DD) {
          var ED, aD;
          return "idle" === DD.baf2ColRxState ? null : null !== (ED = null === (aD = Wn(DD)) || void 0 === aD ? void 0 : aD.fix) && void 0 !== ED ? ED : null
        }(sD),
        ND = null === PD && null === VD ? function(DD) {
          var ED;
          const aD = DD.baf2ColSentTo;
          if (!aD) return null;
          const cD = null !== (ED = DD.baf2ColSentHeld) && void 0 !== ED ? ED : null;
          return {
            key: null === cD ? `${yn}colNovaSentToMachine` : `${yn}colNovaSentTo`,
            target: aD,
            held: cD
          }
        }(sD) : null,
        GD = bD ? vD(`${Jn}colFocusOf`, {
          focus: Fn(sD.baf2ColP),
          need: Fn(ga.NOVA_FOCUS)
        }) : null;
      return (0, sk.jsx)(TT.c, {
        close: TD,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2ColOverlay",
        children: (0, sk.jsxs)("section", {
          className: "Baf2Panel Baf2ColliderPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2ColTitle",
          children: [(0, sk.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, sk.jsxs)("div", {
              className: "Baf2ColTitle",
              children: [(0, sk.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, sk.jsx)(jm.e, {
                  itemName: Za,
                  amount: 0
                })
              }), (0, sk.jsxs)("div", {
                children: [(0, sk.jsx)("h2", {
                  id: "baf2ColTitle",
                  children: (0, fm.g)(vD, Za)
                }), (0, sk.jsx)("p", {
                  children: xn(vD, wn(sD))
                })]
              })]
            }), (0, sk.jsx)(vT.l, {
              onClick: TD
            })]
          }), (0, sk.jsxs)("div", {
            className: "Baf2ColBody",
            children: [(0, sk.jsxs)("div", {
              className: "Baf2ColMain",
              children: [(0, sk.jsxs)("div", {
                className: "Baf2ColHero",
                children: [(0, sk.jsx)("b", {
                  className: "Baf2ColHeroLine",
                  children: vD(An(sD), {
                    time: null === MD ? "" : vk(vD, MD)
                  })
                }), (0, sk.jsx)("span", {
                  className: "Baf2ColBar Big",
                  children: (0, sk.jsx)("i", {
                    style: {
                      width: (bD ? 100 * sD.baf2ColP / ga.NOVA_FOCUS : 0) + "%"
                    }
                  }, CD.current.n)
                }), (0, sk.jsxs)("div", {
                  className: "Baf2ColRate",
                  children: [(0, sk.jsxs)("span", {
                    title: Ln(vD),
                    children: [(0, sk.jsx)("b", {
                      children: Fn(WD.focus)
                    }), " ", vD(`${Jn}colFocusPerS`)]
                  }), (0, sk.jsxs)("span", {
                    className: Im()("Baf2ColDraw", {
                      Short: wD
                    }),
                    children: [(0, sk.jsx)(Fm.e, {
                      name: "bolt"
                    }), wD ? vD(`${Jn}colDrawOf`, {
                      draw: Fn(sD.baf2ColDraw),
                      want: Fn(sD.baf2ColWant)
                    }) : vD(`${Jn}colPowerPerS`, {
                      rate: Fn(WD.draw)
                    })]
                  }), null !== GD && (0, sk.jsx)("span", {
                    className: "Soft",
                    children: GD
                  })]
                })]
              }), (0, sk.jsx)("p", {
                className: Im()("Baf2ColState", gn(sD)),
                children: xn(vD, Mn(sD))
              }), null !== PD && (0, sk.jsx)("p", {
                className: "Baf2ColStateFix",
                children: vD(PD)
              }), null === PD && null !== VD && (0, sk.jsx)("p", {
                className: "Baf2ColStateFix",
                children: vD(VD.key, {
                  item: (0, fm.g)(vD, VD.item)
                })
              }), ND && (0, sk.jsx)("p", {
                className: "Baf2ColStateFix",
                children: vD(ND.key, {
                  target: (0, fm.g)(vD, ND.target),
                  amount: String(null !== (aD = ND.held) && void 0 !== aD ? aD : 0)
                })
              }), (0, sk.jsxs)("ul", {
                className: "Baf2ColTiles",
                children: [(0, sk.jsx)(Un, {
                  item: da,
                  held: sD.baf2ColSa,
                  need: ga.NOVA_SA,
                  cap: ga.SA_CAP
                }), (0, sk.jsx)(Un, {
                  item: Dc,
                  held: sD.baf2ColGd,
                  need: ga.NOVA_GD,
                  cap: ga.GD_CAP
                }), (0, sk.jsxs)("li", {
                  className: "Baf2ColTile",
                  children: [(0, sk.jsx)(pn, {
                    item: "Nova Matter"
                  }), (0, sk.jsx)("b", {
                    className: "Baf2ColTileValue",
                    children: vD(`${Jn}colNovaHeld`, {
                      amount: String(sD.baf2ColOut),
                      cap: String(ga.OUT_CAP)
                    })
                  }), eD && (0, sk.jsx)(vT.m, {
                    className: "Baf2ColTake",
                    disabled: 0 === sD.baf2ColOut,
                    onClick: () => {
                      nD.send(uE, {
                        baf2ColAt: sD.baf2ColAt,
                        baf2ColAction: "takeOut"
                      })
                    },
                    children: vD(`${Jn}colTake`)
                  })]
                })]
              }), eD && (0, sk.jsxs)("button", {
                type: "button",
                role: "switch",
                "aria-checked": AD,
                className: Im()("Baf2ColHold", {
                  On: AD
                }),
                onClick: DD => {
                  DD.detail > 0 && DD.currentTarget.blur(), yD(!AD), nD.send(uE, {
                    baf2ColAt: sD.baf2ColAt,
                    baf2ColAction: "hold",
                    baf2ColHold: !AD
                  })
                },
                children: [(0, sk.jsx)("span", {
                  className: "Baf2ColHoldKnob"
                }), (0, sk.jsxs)("span", {
                  className: "Baf2ColHoldText",
                  children: [(0, sk.jsx)("b", {
                    children: vD(`${Jn}colHold`)
                  }), (0, sk.jsx)("span", {
                    children: vD(`${Jn}colHoldNote`)
                  })]
                })]
              })]
            }), (0, sk.jsxs)("div", {
              className: "Baf2ColSide",
              children: [(0, sk.jsx)(hn, {
                status: sD,
                entry: ID
              }), (0, sk.jsx)("ul", {
                className: "Baf2ColSlots",
                children: bn(sD.baf2ColLasers, sD.baf2ColSpots, sD.baf2ColLive, WD.beamsOn, null !== (mD = sD.baf2ColGaps) && void 0 !== mD ? mD : 0).map((DD => (0, sk.jsxs)("li", {
                  className: DD.tone,
                  children: [(0, sk.jsx)("b", {
                    children: xn(vD, DD.title)
                  }), null !== DD.hint && (0, sk.jsx)("span", {
                    children: xn(vD, DD.hint)
                  })]
                }, DD.dir)))
              }), (0, sk.jsx)(Yn, {
                status: sD
              })]
            })]
          })]
        })
      })
    }
    const On = "buildAFactory2Game:",
      dn = 36e5,
      Ds = 864e5;

    function Es(DD, ED, aD) {
      return Math.max(0, Math.ceil((DD + ED - Math.max(aD, DD)) / 1e3))
    }

    function as(DD) {
      return DD.trim().replace(/\s+/g, " ").slice(0, 24).trim()
    }

    function cs(DD) {
      return "Homestead" === DD
    }

    function ms(DD) {
      return function(DD) {
        let ED = 0;
        for (const aD of DD) {
          const DD = /^Island ([1-9]\d{0,5})$/.exec(aD);
          DD && (ED = Math.max(ED, Number(DD[1])))
        }
        return `Island ${ED+1}`
      }(DD.map((DD => DD.baf2IslandName)))
    }

    function ks(DD, ED) {
      return function(DD) {
        return `${On}islandsBlocked${DD[0].toUpperCase()}${DD.slice(1)}`
      }("degraded" === DD && 0 === ED ? "stuck" : DD)
    }

    function Ts(DD) {
      return DD.filter((DD => {
        var ED;
        return !DD.baf2IslandActive && void 0 === DD.baf2IslandUnreadable && void 0 === (null === (ED = DD.baf2IslandCoop) || void 0 === ED ? void 0 : ED.baf2CoopState)
      })).length
    }

    function vs(DD) {
      return "coopMoving" === DD || "coopUnreachable" === DD
    }

    function ns(DD, ED) {
      const aD = ED > 0;
      return {
        change: null === DD && !aD,
        switch: (null === DD || "degraded" === DD || vs(DD)) && !aD,
        rename: "loading" !== DD && "degraded" !== DD && "stuck" !== DD
      }
    }

    function ss(DD, ED) {
      return void 0 === DD || "corrupt" === DD && ED
    }
    const Is = Mm.b + 15e3;

    function us(DD, ED, aD) {
      if (null !== DD && void 0 !== DD && DD.untilGone) {
        var cD;
        return !("dismiss" === DD.untilGone && void 0 === (null === (cD = ED.baf2IslandCoop) || void 0 === cD ? void 0 : cD.baf2CoopState)) && aD - DD.atMs < Is
      }
      return void 0 !== DD && aD - DD.atMs < Mm.b && ED.baf2IslandName === DD.from
    }

    function ys(DD) {
      return "core" === (null === DD || void 0 === DD ? void 0 : DD.kind) ? DD.core : "islands" === (null === DD || void 0 === DD ? void 0 : DD.kind) ? DD.backToCore : void 0
    }

    function Ss(DD) {
      return `\0${DD}\0`
    }

    function Cs(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const cD = {
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
      };
      for (const kD of Object.keys(aD)) cD[kD] = Ss(kD);
      let mD = Object.keys(cD).length > 0 ? DD(ED, cD) : DD(ED);
      for (const [kD, TD] of Object.entries(aD)) mD = mD.split(Ss(kD)).join(TD);
      return mD
    }

    function Fs(DD, ED) {
      return DD ? ED ? "enabled" : "disabled" : "hidden"
    }
    const Vs = {
      removed: `${On}islandsCoopRemoved`,
      deleted: `${On}islandsCoopDeleted`,
      notReady: `${On}islandsCoopNotReady`,
      gone: `${On}islandsCoopGone`
    };

    function es(DD) {
      var ED;
      return "member" !== (null === (ED = DD.baf2IslandCoop) || void 0 === ED ? void 0 : ED.baf2CoopRole) && "newer" !== DD.baf2IslandUnreadable
    }

    function bs(DD, ED, aD, cD, mD, kD) {
      const TD = DD.baf2IslandActive,
        vD = DD.baf2IslandUnreadable,
        nD = DD.baf2IslandCoop,
        sD = function(DD, ED, aD) {
          return {
            switch: DD.switch && void 0 === ED,
            delete: DD.change && ss(ED, aD)
          }
        }(ED, vD, cD),
        ID = TD && void 0 !== nD && void 0 === nD.baf2CoopState && "coopUnreachable" === kD,
        uD = {
          switch: Fs((!TD || ID) && void 0 === vD, ID || sD.switch),
          switchLabel: ID ? "tryAgain" : "switch",
          rename: Fs(!0, ED.rename),
          delete: Fs(!TD, sD.delete),
          deleteWaits: !TD && ss(vD, cD),
          people: Fs(void 0 !== DD.baf2IslandInvitable || mD && TD && void 0 === vD && void 0 === nD, !0),
          peopleLabel: "invite",
          leave: "hidden",
          dismiss: "hidden",
          unshare: "hidden",
          remove: !1,
          note: null
        },
        yD = !TD && sD.delete;
      if (void 0 === nD) return aD ? {
        ...uD,
        delete: Fs(!TD, !1),
        deleteWaits: !1,
        note: yD ? {
          key: `${On}islandsCoopKeepOwn`
        } : null
      } : uD;
      const SD = nD.baf2CoopState,
        CD = nD.baf2CoopMembers.length > 1,
        FD = {
          ...uD,
          switch: "hidden",
          rename: "hidden",
          delete: "hidden",
          deleteWaits: !1,
          people: "hidden"
        };
      if (void 0 !== SD && "member" === nD.baf2CoopRole) return {
        ...FD,
        dismiss: Fs(!0, ED.rename),
        note: {
          key: Vs[SD],
          names: {
            owner: nD.baf2CoopOwner
          }
        }
      };
      if (void 0 !== SD) {
        let DD = {
          key: `${On}islandsCoopOwnLost`
        };
        return yD && CD ? DD = {
          key: `${On}islandsCoopDeleteMembers`
        } : yD && aD && (DD = {
          key: `${On}islandsCoopKeepOwn`
        }), {
          ...FD,
          delete: Fs(!TD, sD.delete && !CD && !aD),
          deleteWaits: uD.deleteWaits && !CD && !aD,
          note: DD
        }
      }
      if ("member" === nD.baf2CoopRole) return {
        ...uD,
        rename: "hidden",
        delete: "hidden",
        deleteWaits: !1,
        people: "hidden",
        leave: Fs(!0, TD ? ED.switch : ED.rename)
      };
      const jD = nD.baf2CoopManageHere;
      let VD = null;
      var eD;
      jD || TD ? yD && CD ? VD = {
        key: `${On}islandsCoopDeleteMembers`
      } : yD && aD && (VD = {
        key: `${On}islandsCoopKeepOwn`
      }) : VD = {
        key: null !== (eD = nD.baf2CoopLeft) && void 0 !== eD && eD.length ? `${On}islandsCoopManageThereClaim` : `${On}islandsCoopManageThere`
      };
      return {
        ...uD,
        rename: Fs(!0, ED.rename && jD),
        delete: Fs(!TD, sD.delete && !CD && !aD),
        deleteWaits: uD.deleteWaits && !CD && !aD,
        people: "enabled",
        peopleLabel: "players",
        unshare: Fs(jD && TD && !CD, ED.change),
        remove: jD,
        note: VD
      }
    }

    function Ws(DD) {
      var ED;
      const aD = DD.baf2IslandCoop;
      if ("owner" !== (null === aD || void 0 === aD ? void 0 : aD.baf2CoopRole) || void 0 !== aD.baf2CoopState || null === (ED = aD.baf2CoopLeft) || void 0 === ED || !ED.length) return null;
      const cD = DD.baf2IslandActive && aD.baf2CoopManageHere;
      return {
        left: aD.baf2CoopLeft,
        claim: cD,
        goThere: !cD && aD.baf2CoopManageHere
      }
    }

    function ws(DD) {
      return DD.baf2CoopMembers.length >= DD.baf2CoopMax
    }

    function Ms(DD, ED, aD) {
      return void 0 !== DD && ED < DD.answer && aD - DD.atMs < Mm.b
    }
    var As = aD(1618);
    const Ps = "buildAFactory2Game:";

    function Ns(DD, ED) {
      return {
        onKeyDown: aD => {
          aD.stopPropagation(), (0, As.b)(aD.nativeEvent) || ("Enter" === aD.key ? (aD.preventDefault(), DD()) : "Escape" === aD.key && (aD.preventDefault(), ED()))
        }
      }
    }

    function Gs(DD) {
      return {
        onKeyDown: ED => {
          "Escape" !== ED.key || ED.nativeEvent.isComposing || (ED.preventDefault(), ED.stopPropagation(), DD())
        }
      }
    }

    function ts(DD) {
      DD.currentTarget.select()
    }

    function Ks(DD, ED) {
      (0, cD.useEffect)((() => {
        var aD;
        DD && (null === (aD = ED.current) || void 0 === aD || aD.scrollIntoView({
          block: "nearest"
        }))
      }), [DD, ED])
    }

    function Hs(DD) {
      const [ED, aD] = (0, cD.useState)(null);
      return (0, cD.useEffect)((() => {
        const ED = document.querySelector(".UiRequests"),
          cD = DD.current;
        if (!ED || !cD || "undefined" === typeof ResizeObserver) return;
        const mD = () => {
          const DD = ED.getBoundingClientRect(),
            mD = cD.getBoundingClientRect(),
            kD = cD.parentElement,
            TD = kD && parseFloat(getComputedStyle(kD).paddingTop) || 0,
            vD = function(DD, ED, aD, cD) {
              if (!DD || DD.height <= 0 || DD.right <= ED.left || DD.left >= ED.right) return null;
              const mD = Math.max(cD, DD.bottom + 8);
              return {
                marginTop: Math.round(mD - cD),
                maxHeight: Math.max(0, Math.floor(aD - mD - cD))
              }
            }(DD, mD, window.innerHeight, TD);
          aD((DD => (null === DD || void 0 === DD ? void 0 : DD.marginTop) === (null === vD || void 0 === vD ? void 0 : vD.marginTop) && (null === DD || void 0 === DD ? void 0 : DD.maxHeight) === (null === vD || void 0 === vD ? void 0 : vD.maxHeight) ? DD : vD))
        };
        mD();
        const kD = new ResizeObserver(mD);
        return kD.observe(ED), window.addEventListener("resize", mD), () => {
          kD.disconnect(), window.removeEventListener("resize", mD)
        }
      }), [DD]), ED
    }

    function Qs() {
      (0, cD.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
        document.documentElement.classList.remove("Baf2IslandsOverlayShown")
      })), [])
    }

    function rs(DD) {
      (0, cD.useEffect)((() => {
        var ED;
        null === (ED = DD.current) || void 0 === ED || ED.focus()
      }), [DD])
    }

    function qs(DD) {
      const [ED, aD] = (0, cD.useState)(Date.now);
      return (0, cD.useEffect)((() => {
        const ED = window.setInterval((() => {
          aD(Date.now())
        }), DD);
        return () => {
          window.clearInterval(ED)
        }
      }), [DD]), ED
    }

    function Bs(DD) {
      let {
        tier: ED,
        t: aD
      } = DD;
      const {
        kind: cD,
        short: mD
      } = jD(ED), kD = SD(ED, CD), TD = aD(`${Ps}${kD.key}`, {
        ...kD.params,
        name: aD(`${Ps}${VD(ED).nameKey}`)
      });
      return (0, sk.jsxs)("span", {
        className: "Baf2IslandTier",
        children: [(0, sk.jsx)("span", {
          className: Im()("Baf2IslandTierPip", {
            Stage: "tier" !== cD
          }),
          "aria-hidden": "true",
          children: mD
        }), TD]
      })
    }

    function Rs(DD) {
      let {
        note: ED,
        className: aD,
        t: cD
      } = DD;
      return (0, sk.jsx)("p", {
        className: Im()("Baf2IslandNote", aD),
        children: Cs(cD, ED.key, ED.names, ED.params)
      })
    }
    const Xs = "buildAFactory2Game:";

    function os(DD) {
      let {
        message: ED,
        arrivedAtMs: aD,
        close: mD,
        leave: kD
      } = DD;
      const TD = bT(),
        {
          t: vD
        } = (0, Cm.H)(),
        nD = qs(1e3),
        sD = (0, cD.useRef)(null);
      Qs(), (0, cD.useEffect)((() => {
        var DD;
        null === (DD = sD.current) || void 0 === DD || DD.focus()
      }), []);
      const ID = Es(aD, ED.baf2TransferInMs, nD),
        uD = aD + ED.baf2TransferInMs - 1e3,
        [yD, SD] = (0, cD.useState)(null);
      (0, cD.useEffect)((() => {
        const DD = window.setTimeout((() => {
          SD(uD)
        }), Math.max(0, uD - Date.now()));
        return () => {
          window.clearTimeout(DD)
        }
      }), [uD]);
      const CD = yD === uD || nD >= uD,
        FD = ED.baf2TransferIsland,
        jD = ED.baf2TransferOwner;
      return (0, sk.jsx)(TT.c, {
        close: mD,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, sk.jsxs)("section", {
          ref: sD,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel Baf2TransferPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TransferTitle",
          children: [(0, sk.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, sk.jsxs)("div", {
              children: [(0, sk.jsx)("h2", {
                id: "baf2TransferTitle",
                children: void 0 === jD ? Cs(vD, `${Xs}islandsTransferOwn`, {
                  island: FD
                }) : Cs(vD, `${Xs}islandsTransfer`, {
                  island: FD,
                  owner: jD
                })
              }), (0, sk.jsx)("p", {
                children: CD ? vD(`${Xs}islandsTransferNow`) : vD(`${Xs}islandsTransferIn`, {
                  time: vk(vD, ID)
                })
              })]
            }), (0, sk.jsx)(vT.l, {
              ariaLabel: vD(`${Xs}islandsClose`),
              onClick: mD
            })]
          }), !CD && (0, sk.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [(0, sk.jsx)("p", {
              className: "Baf2TransferNote",
              children: vD(`${Xs}islandsTransferNote`)
            }), (0, sk.jsx)("div", {
              className: "Baf2IslandButtons",
              children: (0, sk.jsx)(vT.h, {
                onClick: () => {
                  TD.send(aE, {
                    baf2CoopAction: "stay"
                  }), kD()
                },
                children: vD(`${Xs}islandsTransferStay`)
              })
            })]
          })]
        })
      })
    }
    var Ls = aD(2e3),
      xs = aD(1463),
      zs = aD.n(xs);
    const fs = new Set(["stepItemForCore", "stepItemInCore", "stepBeltItem", "stepBeltItemCarried", "stepBeltCount", "stepBeltCountCarried", "stepHandOverItem", "stepTakeBars", "stepCharge", "stepChargePower", "stepCraftHxForCondenser", "stepCollectFromAssembler"]);
    const ls = "buildAFactory2Game:",
      hs = {
        "--baf2-quest-step-flash": "1600ms",
        "--baf2-quest-step-pop": "600ms"
      };

    function Ys(DD, ED, aD) {
      return void 0 === ED ? aD : "string" === typeof ED ? ED : Array.isArray(ED) ? ED.map((ED => "string" === typeof ED ? ED : "translationKey" in ED ? DD(ED.translationKey) : "")).join("") : DD(ED.translationKey)
    }

    function Us(DD) {
      const ED = {};
      for (const [aD, cD] of Object.entries(null !== DD && void 0 !== DD ? DD : {})) ED[aD] = cD < 0 ? Tk(cD) : cD.toLocaleString("en-US");
      return ED
    }

    function ps(DD, ED) {
      const aD = ED ? "touch" : "mouse";
      return {
        use: DD(`${ls}lookUse_${aD}`),
        Use: DD(`${ls}lookUseStart_${aD}`)
      }
    }
    const gs = (0, cD.memo)((function(DD) {
      let {
        item: ED
      } = DD;
      return (0, sk.jsx)("span", {
        className: "Baf2QuestStepIcon",
        "aria-hidden": "true",
        children: (0, sk.jsx)(jm.e, {
          itemName: ED,
          amount: 0
        })
      })
    }));

    function Zs(DD) {
      let {
        label: ED,
        percent: aD,
        progress: cD
      } = DD;
      return (0, sk.jsxs)("span", {
        className: "Baf2QuestStepBar",
        children: [(0, sk.jsx)("span", {
          className: "Baf2QuestProgressBar",
          role: "progressbar",
          "aria-label": `${ED}: ${cD}`,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": aD,
          children: (0, sk.jsx)("span", {
            className: "Baf2QuestProgressBarFill",
            style: {
              width: `${aD}%`
            }
          })
        }), (0, sk.jsx)("span", {
          className: "Baf2QuestStepBarLabel",
          children: cD
        })]
      })
    }

    function Os(DD) {
      let {
        chips: ED
      } = DD;
      return (0, sk.jsx)("span", {
        className: "Baf2QuestChips",
        children: ED.map((DD => {
          let [ED, aD, cD] = DD;
          const mD = aD >= cD;
          return (0, sk.jsxs)("span", {
            className: Im()("Baf2QuestChip", {
              Met: mD
            }),
            children: [(0, sk.jsx)(gs, {
              item: ED
            }), (0, sk.jsx)("span", {
              className: "Baf2QuestChipCount",
              children: mD ? `\u2713${cD}` : `${aD}/${cD}`
            })]
          }, ED)
        }))
      })
    }

    function ds(DD, ED) {
      const {
        key: aD,
        params: cD
      } = SD(ED, {
        tier: "questChapter",
        stage: "questChapterStage",
        atomic: "questChapterAtomic"
      });
      return DD(`${ls}${aD}`, {
        ...cD,
        name: DD(`${ls}${VD(ED).nameKey}`)
      })
    }

    function DI(DD) {
      let {
        core: ED,
        t: aD
      } = DD;
      const [cD, mD] = ED, kD = mD > 0 ? Math.floor(100 * cD / mD) : 100;
      return (0, sk.jsxs)("span", {
        className: "Baf2QuestCore",
        role: "progressbar",
        "aria-label": aD(`${ls}questCoreLabel`, {
          have: String(cD),
          need: String(mD)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": kD,
        children: [(0, sk.jsx)("span", {
          className: "Baf2QuestCoreText",
          children: aD(`${ls}questCore`, {
            percent: String(kD)
          })
        }), (0, sk.jsx)("span", {
          className: "Baf2QuestCoreBar",
          children: (0, sk.jsx)("span", {
            className: "Baf2QuestCoreBarFill",
            style: {
              width: `${kD}%`
            }
          })
        })]
      })
    }

    function EI(DD) {
      let {
        rows: ED,
        t: aD
      } = DD;
      const cD = ED.filter((DD => DD.done)).length;
      return (0, sk.jsx)("span", {
        className: "Baf2QuestSegments",
        role: "progressbar",
        "aria-label": aD(`${ls}questStepsProgress`, {
          done: String(cD),
          total: String(ED.length)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": ED.length,
        "aria-valuenow": cD,
        children: ED.map((DD => (0, sk.jsx)("span", {
          className: Im()("Baf2QuestSegment", {
            Done: DD.done,
            Current: DD.current
          })
        }, DD.id)))
      })
    }
    const aI = (0, cD.memo)(mI, cI);

    function cI(DD, ED) {
      const aD = aD => DD.view.itemNames[aD] === ED.view.itemNames[aD];
      return DD.t === ED.t && DD.extra === ED.extra && (null === DD.row.item || aD(DD.row.item)) && DD.row.madeFor.every(aD) && DD.row.also.every(aD) && zs()(DD.row, ED.row)
    }

    function mI(DD) {
      let {
        row: ED,
        view: aD,
        t: cD,
        extra: mD
      } = DD;
      const {
        isTouchScreen: kD
      } = (0, mm.n)(["isTouchScreen"]), TD = ED.item ? function(DD, ED, aD) {
        return 1 !== aD && fs.has(DD) ? Sm(ED) : null
      }(ED.key, ED.item, ED.total) : null, vD = TD ? cD(TD) : ED.item ? Ys(cD, aD.itemNames[ED.item], ED.item) : "", nD = ED.also.map((DD => Ys(cD, aD.itemNames[DD], DD))), sD = nD.join(", "), ID = function(DD, ED) {
        var aD;
        return ED.length < 2 ? null !== (aD = ED[0]) && void 0 !== aD ? aD : "" : DD(`${ls}listAnd`, {
          rest: ED.slice(0, -1).join(DD(`${ls}listComma`)),
          last: ED[ED.length - 1]
        })
      }(cD, [vD, ...nD]), uD = cD(`${ls}${ED.key}`, {
        ...ps(cD, kD),
        ...Us(ED.params),
        item: vD,
        also: sD,
        itemList: ID,
        total: String(ED.total)
      }), [yD, ...SD] = uD.split("\n"), CD = ED.total > 1 && !ED.done && !ED.away;
      return (0, sk.jsxs)("li", {
        className: Im()("Baf2QuestStep", {
          Done: ED.done,
          Current: ED.current,
          JustFinished: ED.justFinished,
          Away: ED.away
        }),
        children: [!ED.done && null !== ED.item && (0, sk.jsx)(gs, {
          item: ED.item
        }), (ED.done || null === ED.item) && (0, sk.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: ED.done ? "\u2713" : "\u25cb"
        }), (0, sk.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, sk.jsx)("strong", {
            children: yD
          }), SD.length > 0 && (0, sk.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: SD.join(" ")
          }), !ED.done && ED.madeFor.length > 0 && (0, sk.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: cD("buildAFactory2Game:questRowFor", {
              items: ED.madeFor.map((DD => Ys(cD, aD.itemNames[DD], DD))).join(" \u2192 ")
            })
          }), CD && (0, sk.jsx)(Zs, {
            label: yD,
            percent: Math.round(100 * ED.amount / ED.total),
            progress: `${ED.amount.toLocaleString("en-US")}/${ED.total.toLocaleString("en-US")}`
          }), !ED.done && !ED.away && ED.chips && ED.chips.length > 0 && (0, sk.jsx)(Os, {
            chips: ED.chips
          }), mD]
        })]
      })
    }
    const kI = "buildAFactory2Game:",
      TI = {
        on: "lightbulb",
        hud: "list",
        off: "eye-slash"
      },
      vI = {
        on: `${kI}tutorialButtonOn`,
        hud: `${kI}tutorialButtonHud`,
        off: `${kI}tutorialButtonOff`
      },
      nI = {
        on: `${kI}tutorialPickedOn`,
        hud: `${kI}tutorialPickedHud`,
        off: `${kI}tutorialPickedOff`
      };
    class sI {
      constructor(DD, ED, aD) {
        this.requests = DD, this.quests = ED, this.toasts = aD
      }
      next() {
        const DD = function(DD) {
            return KD[(KD.indexOf(DD) + 1) % KD.length]
          }(this.quests.get().tutorial),
          ED = this.quests.setTutorial(DD);
        this.requests.send("baf2Tutorial", {
          baf2TutorialMode: DD,
          baf2TutorialSeq: ED
        }), this.toasts.show({
          baf2ToastText: [(0, zD.ad)({
            translationKey: nI[DD]
          }, zD.w.whiteUiText)],
          baf2ToastMs: 3e3,
          baf2ToastStyle: "baf2ToastInfo"
        })
      }
    }

    function II(DD, ED) {
      let [aD, cD] = ED;
      return DD(`${ls}${aD}`, Us(cD))
    }

    function uI(DD) {
      let [ED, aD] = DD;
      return ED + JSON.stringify(aD)
    }

    function yI(DD) {
      let {
        goal: ED,
        t: aD
      } = DD;
      return ED ? (0, sk.jsx)("span", {
        className: "Baf2BookGoal",
        children: aD(`${ls}${ED}`)
      }) : null
    }

    function SI(DD) {
      let {
        view: ED,
        t: aD
      } = DD;
      if (!ED.name) return null;
      const cD = Qm(ED.rows);
      return (0, sk.jsxs)("li", {
        className: "Baf2BookQuest Current",
        children: [(0, sk.jsx)("span", {
          className: "Baf2BookEyebrow",
          children: aD(`${ls}currentQuest`)
        }), (0, sk.jsx)("strong", {
          className: "Baf2BookTitle",
          children: II(aD, ED.name)
        }), (0, sk.jsx)(yI, {
          goal: ED.goal,
          t: aD
        }), cD.length > 1 && (0, sk.jsx)(EI, {
          rows: cD,
          t: aD
        }), (0, sk.jsx)("ul", {
          className: "Baf2QuestChecklist",
          children: ED.rows.map((DD => (0, sk.jsx)(aI, {
            row: DD,
            view: ED,
            t: aD
          }, DD.id)))
        }), ED.reward && (0, sk.jsxs)("span", {
          className: "Baf2BookReward",
          children: [aD(`${ls}questReward`), (0, sk.jsx)(gs, {
            item: ED.reward
          }), Ys(aD, ED.itemNames[ED.reward], ED.reward)]
        })]
      })
    }

    function CI(DD) {
      let {
        quest: ED,
        upcoming: aD,
        t: cD
      } = DD;
      return (0, sk.jsxs)("li", {
        className: Im()("Baf2BookQuest", {
          Done: ED[3],
          Upcoming: aD
        }),
        children: [(0, sk.jsx)("span", {
          className: "Baf2BookMark",
          "aria-hidden": "true",
          children: ED[3] ? "\u2713" : "\u25cb"
        }), (0, sk.jsxs)("span", {
          className: "Baf2BookQuestText",
          children: [(0, sk.jsx)("strong", {
            className: "Baf2BookTitle",
            children: II(cD, ED)
          }), (0, sk.jsx)(yI, {
            goal: ED[2],
            t: cD
          })]
        })]
      })
    }

    function FI(DD) {
      let {
        done: ED,
        total: aD,
        t: cD
      } = DD;
      const mD = aD > 0 ? Math.round(100 * ED / aD) : 0,
        kD = cD(`${ls}questBookChapterProgress`, {
          done: String(ED),
          total: String(aD)
        });
      return (0, sk.jsxs)("span", {
        className: "Baf2BookProgress",
        children: [(0, sk.jsx)("span", {
          className: "Baf2BookProgressBar",
          role: "progressbar",
          "aria-label": kD,
          "aria-valuemin": 0,
          "aria-valuemax": aD,
          "aria-valuenow": ED,
          children: (0, sk.jsx)("span", {
            className: "Baf2BookProgressFill",
            style: {
              width: `${mD}%`
            }
          })
        }), (0, sk.jsx)("span", {
          className: "Baf2BookProgressText",
          children: kD
        })]
      })
    }

    function jI(DD) {
      let {
        view: ED,
        tier: aD,
        quests: cD,
        t: mD
      } = DD;
      const kD = aD === ED.tier,
        TD = (null !== cD && void 0 !== cD ? cD : []).filter((DD => !DD[4])),
        vD = (null !== cD && void 0 !== cD ? cD : []).filter((DD => DD[4])),
        nD = TD.filter((DD => DD[3])).length,
        sD = kD && ED.name ? uI(ED.name) : null,
        ID = TD.findIndex((DD => !DD[3] && uI(DD) === sD));
      return (0, sk.jsxs)("div", {
        className: "Baf2BookChapter",
        children: [(0, sk.jsxs)("div", {
          className: "Baf2BookChapterHead",
          children: [(0, sk.jsx)("h3", {
            children: ds(mD, aD)
          }), TD.length > 0 && (0, sk.jsx)(FI, {
            done: nD,
            total: TD.length,
            t: mD
          }), kD && ED.core && (0, sk.jsx)(DI, {
            core: ED.core,
            t: mD
          })]
        }), (0, sk.jsxs)("ol", {
          className: "Baf2BookQuests",
          children: [null === cD && kD && (0, sk.jsx)(SI, {
            view: ED,
            t: mD
          }), TD.map(((DD, aD) => aD === ID ? (0, sk.jsx)(SI, {
            view: ED,
            t: mD
          }, uI(DD)) : (0, sk.jsx)(CI, {
            quest: DD,
            upcoming: !DD[3],
            t: mD
          }, uI(DD))))]
        }), kD && ED.side && (0, sk.jsxs)("div", {
          className: "Baf2BookSide",
          children: [(0, sk.jsx)("span", {
            className: "Baf2BookEyebrow",
            children: mD(`${ls}questSide`)
          }), (0, sk.jsx)("strong", {
            className: "Baf2BookTitle",
            children: II(mD, ED.side.name)
          }), (0, sk.jsx)(yI, {
            goal: ED.side.goal,
            t: mD
          }), (0, sk.jsx)("ul", {
            className: "Baf2QuestChecklist",
            children: (0, sk.jsx)(aI, {
              row: ED.side.row,
              view: ED,
              t: mD
            })
          })]
        }), vD.length > 0 && (0, sk.jsxs)(sk.Fragment, {
          children: [(0, sk.jsx)("h4", {
            className: "Baf2BookSubhead",
            children: mD(`${ls}questBookSidesDone`)
          }), (0, sk.jsx)("ol", {
            className: "Baf2BookQuests",
            children: vD.map((DD => (0, sk.jsx)(CI, {
              quest: DD,
              upcoming: !1,
              t: mD
            }, uI(DD))))
          })]
        })]
      })
    }

    function VI(DD) {
      var ED, aD, kD;
      let {
        store: TD,
        tutorial: vD,
        close: nD
      } = DD;
      const {
        t: sD
      } = (0, Cm.H)(), uD = (0, Ls.i)(Am, TD.get()), yD = null !== (ED = uD.tier) && void 0 !== ED ? ED : 1, [SD, CD] = (0, cD.useState)(null), VD = (null === SD || void 0 === SD ? void 0 : SD.at) === yD ? SD.tier : yD, eD = (0, cD.useRef)(null), bD = null !== uD.chapters;
      (0, cD.useEffect)((() => {
        var DD;
        eD.current && (eD.current.scrollTop = 0);
        const ED = null === (DD = eD.current) || void 0 === DD ? void 0 : DD.querySelector(".Baf2BookQuest.Current");
        if (eD.current && ED) {
          const DD = ED.getBoundingClientRect().bottom - eD.current.getBoundingClientRect().bottom;
          DD > 0 && (eD.current.scrollTop += Math.min(DD, ED.getBoundingClientRect().top - eD.current.getBoundingClientRect().top))
        }
      }), [VD, bD]);
      const WD = null === (aD = uD.chapters) || void 0 === aD ? void 0 : aD.find((DD => {
        let [ED] = DD;
        return ED === VD
      }));
      return (0, sk.jsx)(TT.c, {
        close: nD,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, sk.jsxs)("section", {
          className: "Baf2Panel Baf2QuestBook",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2QuestBookTitle",
          style: hs,
          children: [(0, sk.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, sk.jsx)("h2", {
              id: "baf2QuestBookTitle",
              children: sD(`${ls}questBookTitle`)
            }), (0, sk.jsx)(vT.m, {
              className: "Baf2BookTutorialButton",
              disabled: !uD.tutorialKnown,
              ariaLabel: sD(vI[uD.tutorial]),
              title: sD(vI[uD.tutorial]),
              onClick: () => {
                vD.next()
              },
              children: (0, sk.jsx)(Fm.e, {
                name: TI[uD.tutorial]
              })
            }), (0, sk.jsx)(vT.l, {
              onClick: nD
            })]
          }), (0, sk.jsx)("ol", {
            className: "Baf2BookChapters",
            "aria-label": sD(`${ls}questBookChapters`),
            "data-pad-initial-area": !0,
            children: mD.slice(0, ID()).map(((DD, ED) => {
              const aD = ED + 1,
                {
                  kind: cD,
                  short: mD
                } = jD(aD),
                kD = FD(aD, yD),
                TD = kD ? sD(`${ls}coreAtomicHidden`) : ds(sD, aD);
              return (0, sk.jsx)("li", {
                children: (0, sk.jsx)("button", {
                  type: "button",
                  className: Im()({
                    Stage: "tier" !== cD,
                    Atomic: "atomic" === cD,
                    Current: aD === yD,
                    Selected: aD === VD
                  }),
                  disabled: aD > yD,
                  "aria-pressed": aD === VD,
                  "aria-label": TD,
                  title: kD ? void 0 : TD,
                  onClick: () => {
                    CD({
                      tier: aD,
                      at: yD
                    })
                  },
                  children: kD ? "?" : mD
                })
              }, DD.nameKey)
            }))
          }), (0, sk.jsxs)("div", {
            ref: eD,
            className: "Baf2BookBody",
            children: [Km(uD) && VD === yD && (0, sk.jsx)("p", {
              className: "Baf2BookEmpty",
              children: sD(`${ls}questBookAllDone`)
            }), (0, sk.jsx)(jI, {
              view: uD,
              tier: VD,
              quests: null !== (kD = null === WD || void 0 === WD ? void 0 : WD[1]) && void 0 !== kD ? kD : null,
              t: sD
            })]
          })]
        })
      })
    }
    const eI = "buildAFactory2Game:";

    function bI(DD) {
      let {
        tiers: ED,
        from: aD,
        tier: cD,
        shown: mD,
        OC: kD
      } = DD;
      const {
        t: TD
      } = (0, Cm.H)(), vD = ED.map(((DD, ED) => {
        const vD = aD + ED,
          {
            kind: nD,
            short: sD
          } = jD(vD),
          ID = FD(vD, cD);
        return (0, sk.jsx)("li", {
          children: (0, sk.jsx)("button", {
            type: "button",
            className: Im()({
              Stage: "tier" !== nD,
              Silhouette: ID,
              Reached: vD <= cD,
              Current: vD === cD,
              Next: vD === cD + 1,
              Selected: vD === mD
            }),
            disabled: ID,
            "aria-pressed": vD === mD,
            "aria-label": ID ? TD(`${eI}coreAtomicHidden`) : void 0,
            title: ID ? void 0 : TD(`${eI}${DD.nameKey}`),
            onClick: () => {
              kD(vD)
            },
            children: ID ? "?" : sD
          })
        }, DD.nameKey)
      }));
      return (0, sk.jsx)(sk.Fragment, {
        children: vD
      })
    }

    function WI(DD) {
      let {
        id: ED,
        label: aD,
        tiers: cD,
        from: mD,
        ...kD
      } = DD;
      return (0, sk.jsxs)("div", {
        className: "Baf2CoreLadderGroup",
        children: [(0, sk.jsx)("span", {
          id: ED,
          className: "Baf2CoreLadderLabel",
          children: aD
        }), (0, sk.jsx)("ol", {
          "aria-labelledby": ED,
          children: (0, sk.jsx)(bI, {
            ...kD,
            tiers: cD,
            from: mD
          })
        })]
      })
    }

    function wI(DD) {
      const {
        t: ED
      } = (0, Cm.H)(), aD = mD.findIndex((DD => void 0 !== DD.stage)), cD = mD.findIndex((DD => void 0 !== DD.reactorTier)), kD = aD < 0 ? mD : mD.slice(0, aD), TD = aD < 0 ? [] : mD.slice(aD, cD < 0 ? void 0 : cD), nD = cD < 0 || !vD() ? [] : mD.slice(cD);
      return (0, sk.jsxs)("div", {
        className: "Baf2CoreLadder",
        children: [(0, sk.jsx)(WI, {
          ...DD,
          id: "baf2CoreTiersLabel",
          label: ED(`${eI}coreTiersLabel`),
          tiers: kD,
          from: 1
        }), TD.length > 0 && (0, sk.jsx)(WI, {
          ...DD,
          id: "baf2CoreStagesLabel",
          label: ED(`${eI}coreStagesLabel`),
          tiers: TD,
          from: aD + 1
        }), nD.length > 0 && (0, sk.jsx)(WI, {
          ...DD,
          id: "baf2CoreAtomicLabel",
          label: ED(`${eI}coreAtomicLabel`),
          tiers: nD,
          from: cD + 1
        })]
      })
    }
    const MI = "buildAFactory2Game:";

    function AI(DD) {
      let {
        item: ED,
        itemNames: aD,
        children: cD
      } = DD;
      return (0, sk.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, sk.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, sk.jsx)(jm.e, {
            itemName: ED,
            amount: 0
          })
        }), (0, sk.jsx)(Vm.c, {
          text: aD[ED]
        }), cD]
      })
    }

    function PI(DD) {
      const ED = new Map;
      for (const {
          block: cD
        }
        of DD.newDeposits) {
        var aD;
        ED.set(cD, (null !== (aD = ED.get(cD)) && void 0 !== aD ? aD : 0) + 1)
      }
      return [...ED]
    }

    function NI(DD) {
      let {
        value: ED,
        label: aD,
        more: cD
      } = DD;
      return (0, sk.jsxs)("li", {
        children: [(0, sk.jsx)("strong", {
          children: ED
        }), (0, sk.jsx)("span", {
          children: aD
        }), cD > 0 && (0, sk.jsxs)("em", {
          children: ["+", cD]
        })]
      })
    }

    function GI(DD) {
      let {
        items: ED,
        itemNames: aD
      } = DD;
      const {
        t: mD
      } = (0, Cm.H)(), [kD, TD] = (0, cD.useState)(null), vD = null !== kD && ED.includes(kD) ? kD : null;
      return (0, sk.jsxs)("div", {
        className: "Baf2CoreRecipes",
        children: [(0, sk.jsx)("div", {
          className: "Baf2CoreGainLabel",
          children: mD(`${MI}coreRewardUnlocks`)
        }), (0, sk.jsx)("ul", {
          children: ED.map((DD => (0, sk.jsx)("li", {
            children: (0, sk.jsx)("button", {
              type: "button",
              className: Im()("Baf2PanelIcon", {
                Picked: DD === vD
              }),
              title: (0, fm.g)(mD, DD),
              "aria-label": (0, fm.g)(mD, DD),
              "aria-pressed": DD === vD,
              onClick: () => {
                TD(DD === vD ? null : DD)
              },
              children: (0, sk.jsx)(jm.e, {
                itemName: DD,
                amount: 0
              })
            })
          }, DD)))
        }), (0, sk.jsxs)("p", {
          className: "Baf2CoreRecipeName",
          children: [null !== vD && (0, sk.jsxs)(sk.Fragment, {
            children: [(0, sk.jsx)(Vm.c, {
              text: aD[vD]
            }), " \xb7 ", (0, sk.jsx)(Vm.c, {
              text: aD[GD(vD)]
            })]
          }), null === vD && mD(`${MI}coreRecipeTap`)]
        })]
      })
    }

    function tI(DD) {
      var ED, aD;
      let {
        def: cD,
        tier: mD,
        itemNames: kD
      } = DD;
      const {
        t: TD
      } = (0, Cm.H)(), vD = mD > 1 ? VD(mD - 1) : void 0, nD = Math.round(2 * cD.islandRadius), sD = vD ? Math.round(2 * vD.islandRadius) : nD, ID = mD >= 3 ? uc(mD) : null;
      return (0, sk.jsxs)("div", {
        className: "Baf2CoreGains",
        children: [(0, sk.jsxs)("ul", {
          className: Im()("Baf2CoreStats", {
            Four: null !== ID
          }),
          children: [(0, sk.jsx)(NI, {
            value: `${nD}\xd7${nD}`,
            label: TD(`${MI}coreStatIsland`),
            more: nD - sD
          }), (0, sk.jsx)(NI, {
            value: String(cD.machineAllowance),
            label: TD(`${MI}coreStatMachines`),
            more: cD.machineAllowance - (null !== (ED = null === vD || void 0 === vD ? void 0 : vD.machineAllowance) && void 0 !== ED ? ED : cD.machineAllowance)
          }), (0, sk.jsx)(NI, {
            value: String(cD.beltAllowance),
            label: TD(`${MI}coreStatBelts`),
            more: cD.beltAllowance - (null !== (aD = null === vD || void 0 === vD ? void 0 : vD.beltAllowance) && void 0 !== aD ? aD : cD.beltAllowance)
          }), null !== ID && (0, sk.jsx)(NI, {
            value: String(ID),
            label: TD(`${MI}coreStatStorage`),
            more: ID - (vD ? uc(mD - 1) : ID)
          })]
        }), cD.reward && (0, sk.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, sk.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: TD(`${MI}coreRewardItem`)
          }), (0, sk.jsx)(AI, {
            item: cD.reward,
            itemNames: kD
          })]
        }), cD.newDeposits.length > 0 && (0, sk.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, sk.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: TD(cD.newDeposits.length > 1 ? `${MI}coreRewardDeposits` : `${MI}coreRewardDeposit`)
          }), PI(cD).map((DD => {
            let [ED, aD] = DD;
            return (0, sk.jsx)(AI, {
              item: ED,
              itemNames: kD,
              children: aD > 1 && ` \xd7${aD}`
            }, ED)
          }))]
        }), cD.unlocks.length > 0 && (0, sk.jsx)(GI, {
          items: cD.unlocks,
          itemNames: kD
        }), (0, sk.jsx)(KI, {
          tier: mD
        })]
      })
    }

    function KI(DD) {
      let {
        tier: ED
      } = DD;
      const {
        t: aD
      } = (0, Cm.H)(), cD = Dm[ED];
      if (!cD) return null;
      const mD = dc(ED, 0, 0).barrierMax !== dc(ED - 1, 0, 0).barrierMax;
      return (0, sk.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, sk.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, sk.jsx)(jm.e, {
            itemName: mD ? Yc.Chestplate : hc,
            amount: 0
          })
        }), aD(`${MI}gearPerkLine`, {
          perk: aD(`${MI}${cD}`)
        })]
      })
    }

    function HI(DD, ED) {
      return null === DD ? ED : DD.value
    }

    function QI(DD, ED, aD, cD) {
      return null === DD || aD - DD.atMs >= cD ? null : Object.is(DD.value, ED) ? DD.armed ? null : DD : DD.armed ? DD : {
        ...DD,
        armed: !0
      }
    }

    function rI(DD, ED) {
      const aD = ED.filter((ED => {
        var aD;
        return !1 !== (null === (aD = DD.get(ED)) || void 0 === aD ? void 0 : aD.value)
      }));
      for (const [cD, mD] of DD) mD.value && !ED.includes(cD) && aD.push(cD);
      return aD
    }

    function qI(DD, ED) {
      const [aD, mD] = (0, cD.useState)((() => new Map)), kD = () => {
        mD((ED => function(DD, ED, aD, cD) {
          var mD;
          let kD = null;
          for (const [TD, vD] of DD) {
            const mD = QI(vD, ED(TD), aD, cD);
            mD !== vD && (kD ??= new Map(DD), null === mD ? kD.delete(TD) : kD.set(TD, mD))
          }
          return null !== (mD = kD) && void 0 !== mD ? mD : DD
        }(ED, DD, Date.now(), Mm.b)))
      };
      (0, cD.useEffect)((() => {
        kD()
      }), [ED]), (0, cD.useEffect)((() => {
        if (0 === aD.size) return;
        const DD = Math.min(...[...aD.values()].map((DD => DD.atMs))),
          ED = setTimeout(kD, Math.max(0, DD + Mm.b - Date.now()) + 1);
        return () => {
          clearTimeout(ED)
        }
      }), [aD, ED]);
      return [aD, (ED, aD) => {
        mD((cD => {
          const mD = new Map(cD);
          return mD.set(ED, function(DD, ED, aD) {
            return {
              value: DD,
              atMs: aD,
              armed: !Object.is(DD, ED)
            }
          }(aD, DD(ED), Date.now())), mD
        }))
      }]
    }
    const BI = "buildAFactory2Game:";

    function JI(DD) {
      let {
        message: ED,
        itemNames: aD
      } = DD;
      const mD = bT(),
        {
          t: kD
        } = (0, Cm.H)(),
        [TD, vD] = (0, cD.useState)(!1),
        [nD, sD] = function(DD) {
          const [ED, aD] = qI((ED => DD.includes(ED)), DD);
          return [rI(ED, DD), aD]
        }(ED.baf2CoreBankPaused),
        ID = new Set(nD),
        uD = [...ED.baf2CoreBanked];
      for (const cD of ID) uD.some((DD => {
        let [ED] = DD;
        return ED === cD
      })) || uD.push([cD, 0]);
      return 0 === uD.length ? null : (0, sk.jsxs)("div", {
        className: "Baf2CoreBank",
        children: [(0, sk.jsxs)("button", {
          type: "button",
          className: "Baf2CoreBankSummary",
          "aria-expanded": TD,
          onClick: () => {
            vD(!TD)
          },
          children: [(0, sk.jsx)("span", {
            className: "Baf2CoreBankTitle",
            children: kD(`${BI}coreBankedLater`)
          }), (0, sk.jsx)("span", {
            className: "Baf2CoreBankIcons",
            children: uD.map((DD => {
              let [ED, aD] = DD;
              const cD = ID.has(ED);
              return (0, sk.jsxs)("span", {
                className: Im()({
                  Paused: cD
                }),
                title: cD ? kD(`${BI}coreBankPausedTag`) : void 0,
                children: [(0, sk.jsx)("span", {
                  className: "Baf2PanelIcon",
                  children: (0, sk.jsx)(jm.e, {
                    itemName: ED,
                    amount: 0
                  })
                }), aD, cD && (0, sk.jsx)(Fm.e, {
                  name: "pause"
                })]
              }, ED)
            }))
          }), (0, sk.jsx)(Fm.e, {
            name: TD ? "angle-up" : "angle-down"
          })]
        }), TD && (0, sk.jsxs)(sk.Fragment, {
          children: [(0, sk.jsx)("ul", {
            children: uD.map((DD => {
              let [ED, cD] = DD;
              const TD = ID.has(ED);
              return (0, sk.jsxs)("li", {
                children: [(0, sk.jsxs)(AI, {
                  item: ED,
                  itemNames: aD,
                  children: [(0, sk.jsx)("span", {
                    className: "Baf2CoreBankAmount",
                    children: cD
                  }), TD && (0, sk.jsx)("em", {
                    className: "Baf2CoreBankPausedTag",
                    children: kD(`${BI}coreBankPausedTag`)
                  })]
                }), (0, sk.jsxs)("span", {
                  className: "Baf2CoreBankActions",
                  children: [(0, sk.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton",
                    disabled: 0 === cD,
                    onClick: () => {
                      mD.send(bD, {
                        baf2CoreAction: "withdraw",
                        baf2CoreItem: ED,
                        baf2CoreAmount: cD
                      })
                    },
                    children: kD(`${BI}coreTake`)
                  }), (0, sk.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton Secondary",
                    onClick: () => {
                      mD.send(bD, {
                        baf2CoreAction: "bankPause",
                        baf2CoreItem: ED
                      }), sD(ED, !TD)
                    },
                    children: kD(TD ? `${BI}coreBankResume` : `${BI}coreBankStop`)
                  })]
                })]
              }, ED)
            }))
          }), (0, sk.jsx)("p", {
            className: "Baf2CoreHint",
            children: kD(`${BI}coreBankNote`)
          })]
        })]
      })
    }
    const RI = "buildAFactory2Game:";

    function XI(DD) {
      const ED = Math.max(0, Math.floor(DD));
      return `${Math.floor(ED/60)}:${String(ED%60).padStart(2,"0")}`
    }

    function oI(DD) {
      let {
        item: ED
      } = DD;
      return (0, sk.jsx)("div", {
        className: "Baf2PanelIcon",
        children: (0, sk.jsx)(jm.e, {
          itemName: ED,
          amount: 0
        })
      })
    }

    function LI() {
      return (0, sk.jsx)("div", {
        className: "Baf2PanelIcon Baf2CoreChargeBolt",
        children: (0, sk.jsx)(Fm.e, {
          name: "bolt"
        })
      })
    }

    function xI(DD) {
      let {
        charge: ED,
        hint: aD,
        itemNames: cD
      } = DD;
      const mD = bT(),
        {
          t: kD
        } = (0, Cm.H)(),
        [TD, vD, nD, sD, ID, uD, yD] = ED,
        [SD, CD] = function(DD) {
          var ED;
          const [aD, cD] = qI((() => DD), DD);
          return [HI(null !== (ED = aD.get("")) && void 0 !== ED ? ED : null, DD), DD => {
            cD("", DD)
          }]
        }(yD),
        FD = SD === yD ? uD : !SD,
        jD = sD >= ID,
        VD = TD.find((DD => {
          let [, ED, aD] = DD;
          return aD < .9 * ED
        }));
      let eD = `${RI}coreChargeWaiting`,
        WD = {};
      return jD ? eD = `${RI}coreChargeDone` : SD ? eD = `${RI}coreChargeStopped` : FD && aD ? (eD = `${RI}${aD[0]}`, WD = {
        item: (0, fm.g)(kD, aD[1])
      }) : FD && VD ? (eD = `${RI}coreChargeShort`, WD = {
        item: (0, fm.g)(kD, VD[0])
      }) : FD && vD > 0 && !nD ? eD = `${RI}coreChargePower` : FD && (eD = `${RI}coreChargeRunning`), (0, sk.jsxs)("div", {
        className: Im()("Baf2CoreCharge", {
          Waiting: !FD && !jD,
          Done: jD
        }),
        children: [(0, sk.jsxs)("h4", {
          children: [kD(`${RI}coreChargeTitle`), (0, sk.jsx)("span", {
            children: kD(`${RI}coreChargeProgress`, {
              done: XI(sD),
              need: XI(ID)
            })
          })]
        }), (0, sk.jsx)("div", {
          className: "Baf2CoreChargeProgress",
          children: (0, sk.jsx)("div", {
            style: {
              width: 100 * Math.min(sD, ID) / ID + "%"
            }
          })
        }), (0, sk.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [TD.map((DD => {
            var ED;
            let [aD, mD, TD] = DD;
            const vD = TD >= .9 * mD;
            return (0, sk.jsxs)("li", {
              className: Im()({
                Done: vD,
                Short: FD && !vD
              }),
              children: [(0, sk.jsx)(oI, {
                item: aD
              }), (0, sk.jsxs)("div", {
                className: "Baf2CoreNeedText",
                children: [(0, sk.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, sk.jsx)(Vm.c, {
                    text: null !== (ED = cD[aD]) && void 0 !== ED ? ED : aD
                  }), (0, sk.jsx)("span", {
                    children: kD(`${RI}coreChargeItem`, {
                      now: String(TD),
                      need: String(mD)
                    })
                  })]
                }), (0, sk.jsx)("div", {
                  className: "Baf2CoreBar",
                  children: (0, sk.jsx)("div", {
                    style: {
                      width: `${Math.min(100,100*TD/mD)}%`
                    }
                  })
                })]
              })]
            }, aD)
          })), vD > 0 && (0, sk.jsxs)("li", {
            className: Im()("Baf2CoreChargePower", {
              Short: FD && !nD
            }),
            children: [(0, sk.jsx)(LI, {}), (0, sk.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, sk.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, sk.jsx)("span", {
                  children: kD(`${RI}coreChargePowerRow`, {
                    power: mE(vD)
                  })
                })
              })
            })]
          })]
        }), (0, sk.jsx)("p", {
          className: "Baf2CoreHint",
          children: kD(eD, WD)
        }), !jD && (FD || SD) && (0, sk.jsx)("button", {
          type: "button",
          className: Im()("Baf2CoreChargeToggle", {
            Stopped: SD
          }),
          onClick: () => {
            mD.send(bD, {
              baf2CoreAction: "chargePause"
            }), CD(!SD)
          },
          children: kD(SD ? `${RI}coreChargeRestart` : `${RI}coreChargeStop`)
        })]
      })
    }

    function iI(DD) {
      let {
        charge: ED,
        reached: aD,
        itemNames: cD
      } = DD;
      const {
        t: mD
      } = (0, Cm.H)();
      return (0, sk.jsxs)("div", {
        className: Im()("Baf2CoreCharge", {
          Done: aD
        }),
        children: [(0, sk.jsxs)("h4", {
          children: [mD(`${RI}coreChargeTitle`), (0, sk.jsx)("span", {
            children: mD(`${RI}coreChargeSpecTime`, {
              time: XI(ED.seconds)
            })
          })]
        }), (0, sk.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [ED.items.map((DD => {
            var ED;
            let {
              item: kD,
              amount: TD
            } = DD;
            return (0, sk.jsxs)("li", {
              className: Im()({
                Done: aD
              }),
              children: [(0, sk.jsx)(oI, {
                item: kD
              }), (0, sk.jsx)("div", {
                className: "Baf2CoreNeedText",
                children: (0, sk.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, sk.jsx)(Vm.c, {
                    text: null !== (ED = cD[kD]) && void 0 !== ED ? ED : kD
                  }), (0, sk.jsx)("span", {
                    children: mD(`${RI}coreChargeSpecItem`, {
                      need: String(TD)
                    })
                  })]
                })
              })]
            }, kD)
          })), ED.powerPerS > 0 && (0, sk.jsxs)("li", {
            className: "Baf2CoreChargePower",
            children: [(0, sk.jsx)(LI, {}), (0, sk.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, sk.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, sk.jsx)("span", {
                  children: mD(`${RI}coreChargePowerRow`, {
                    power: mE(ED.powerPerS)
                  })
                })
              })
            })]
          })]
        })]
      })
    }
    const zI = "buildAFactory2Game:";

    function fI(DD) {
      let {
        def: ED,
        reached: aD,
        banked: cD,
        itemNames: mD
      } = DD;
      const {
        t: kD
      } = (0, Cm.H)();
      return (0, sk.jsx)("ul", {
        className: "Baf2CoreCost",
        children: ED.cost.map((DD => {
          let {
            item: ED,
            amount: TD
          } = DD;
          const vD = aD ? 0 : cD(ED);
          return (0, sk.jsx)("li", {
            children: (0, sk.jsx)(AI, {
              item: ED,
              itemNames: mD,
              children: (0, sk.jsx)("span", {
                className: "Baf2CoreCostAmount",
                children: vD > 0 ? kD(`${zI}coreBankedFor`, {
                  amount: String(vD),
                  total: String(TD)
                }) : `\xd7${TD}`
              })
            })
          }, ED)
        }))
      })
    }

    function lI(DD, ED) {
      if (ED >= ID()) return DD(`${zI}coreMaxTier`);
      const aD = sD[ED + 1];
      return aD && !aD.startsWith("upgradeCore") ? DD(`${zI}coreGateQuest`, {
        quest: DD(`${zI}quest_${aD}`)
      }) : DD(`${zI}coreGateClosed`)
    }

    function hI() {
      const {
        t: DD
      } = (0, Cm.H)(), ED = bT(), aD = (0, cD.useRef)(null), mD = (0, cD.useRef)(Date.now());
      return Ks(!0, aD), (0, sk.jsx)("div", {
        ref: aD,
        className: "Baf2CoreGrow",
        children: (0, sk.jsx)(vT.m, {
          className: "Baf2CoreGrowButton",
          onClick: () => {
            Date.now() - mD.current >= 600 && ED.send(bD, {
              baf2CoreAction: "submit"
            })
          },
          children: DD(`${zI}coreGrow`)
        })
      })
    }

    function YI(DD) {
      let {
        message: ED,
        itemNames: aD,
        next: cD
      } = DD;
      const mD = bT(),
        {
          t: kD
        } = (0, Cm.H)(),
        TD = ED.baf2CoreTier,
        vD = ED.baf2CoreReady,
        nD = ED.baf2CoreNeeds.filter((DD => {
          let [, ED, aD, cD] = DD;
          return cD > 0 && ED < aD
        })),
        sD = ED.baf2CoreNeeds.every((DD => {
          let [, ED, aD] = DD;
          return ED >= aD
        })),
        ID = ED.baf2CoreKeep;
      return (0, sk.jsxs)("div", {
        className: "Baf2CoreBody",
        children: [(0, sk.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [vD && (0, sk.jsx)(hI, {}), (0, sk.jsx)("h3", {
            children: kD(`${zI}coreBring`)
          }), (0, sk.jsx)("ul", {
            className: "Baf2CoreNeeds",
            children: ED.baf2CoreNeeds.map((DD => {
              let [ED, cD, TD, vD] = DD;
              return (0, sk.jsxs)("li", {
                className: Im()({
                  Done: cD >= TD
                }),
                children: [(0, sk.jsx)("div", {
                  className: "Baf2PanelIcon",
                  children: (0, sk.jsx)(jm.e, {
                    itemName: ED,
                    amount: 0
                  })
                }), (0, sk.jsxs)("div", {
                  className: "Baf2CoreNeedText",
                  children: [(0, sk.jsxs)("div", {
                    className: "Baf2CoreNeedName",
                    children: [(0, sk.jsx)(Vm.c, {
                      text: aD[ED]
                    }), (0, sk.jsxs)("span", {
                      children: [cD, "/", TD]
                    })]
                  }), (0, sk.jsxs)("div", {
                    className: "Baf2CoreBar",
                    children: [(0, sk.jsx)("div", {
                      style: {
                        width: 100 * cD / TD + "%"
                      }
                    }), vD > 0 && (0, sk.jsx)("div", {
                      className: "Baf2CoreBarHeld",
                      style: {
                        width: 100 * vD / TD + "%"
                      }
                    })]
                  })]
                }), vD > 0 && cD < TD && (0, sk.jsx)("button", {
                  type: "button",
                  className: "Baf2CoreDepositButton",
                  onClick: () => {
                    mD.send(bD, {
                      baf2CoreAction: "deposit",
                      baf2CoreItem: ED
                    })
                  },
                  children: kD(`${zI}coreDeposit`, {
                    amount: String(vD)
                  })
                })]
              }, ED)
            }))
          }), ED.baf2CoreCharge && (0, sk.jsx)(xI, {
            charge: ED.baf2CoreCharge,
            hint: ED.baf2CoreChargeHint,
            itemNames: aD
          }), !vD && nD.length > 1 && (0, sk.jsx)(vT.m, {
            className: "Baf2CoreHandOver",
            onClick: () => {
              mD.send(bD, {
                baf2CoreAction: "submit"
              })
            },
            children: kD(`${zI}coreHandOver`)
          }), !vD && void 0 !== ID && (0, sk.jsx)("p", {
            className: "Baf2CoreHint",
            children: kD(`${zI}coreKeepRest`, {
              item: (0, fm.g)(kD, ID)
            })
          }), !vD && !sD && 0 === nD.length && void 0 === ID && (0, sk.jsx)("p", {
            className: "Baf2CoreHint",
            children: kD(`${zI}coreNothingHeld`)
          }), (0, sk.jsx)(JI, {
            message: ED,
            itemNames: aD
          })]
        }), (0, sk.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, sk.jsx)("h3", {
            children: kD(`${zI}coreRewards`)
          }), (0, sk.jsx)(tI, {
            def: cD,
            tier: TD + 1,
            itemNames: aD
          })]
        })]
      })
    }

    function UI(DD) {
      let {
        message: ED,
        itemNames: aD,
        shown: cD
      } = DD;
      const {
        t: mD
      } = (0, Cm.H)(), kD = ED.baf2CoreTier, TD = VD(cD), vD = cD <= kD, nD = new Map(ED.baf2CoreBanked), sD = !eD(kD, WD(ED)) && cD === kD;
      return (0, sk.jsxs)("div", {
        className: Im()("Baf2CoreBody", {
          Locked: !vD
        }),
        children: [(0, sk.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, sk.jsx)("h3", {
            children: mD(vD ? `${zI}coreItTook` : `${zI}coreItNeeds`)
          }), 0 === TD.cost.length && (0, sk.jsx)("p", {
            className: "Baf2CoreHint",
            children: mD(`${zI}coreTierStart`)
          }), TD.cost.length > 0 && (0, sk.jsx)(fI, {
            def: TD,
            reached: vD,
            banked: DD => {
              var ED;
              return function(DD, ED, aD, cD) {
                let mD = DD;
                for (let TD = ED + 2; TD <= aD; TD++) {
                  var kD;
                  const DD = VD(TD).cost.find((DD => DD.item === cD)),
                    ED = Math.min(mD, null !== (kD = null === DD || void 0 === DD ? void 0 : DD.amount) && void 0 !== kD ? kD : 0);
                  if (TD === aD) return ED;
                  mD -= ED
                }
                return 0
              }(null !== (ED = nD.get(DD)) && void 0 !== ED ? ED : 0, kD, cD, DD)
            },
            itemNames: aD
          }), TD.charge && (0, sk.jsx)(iI, {
            charge: TD.charge,
            reached: vD,
            itemNames: aD
          }), sD && (0, sk.jsxs)(sk.Fragment, {
            children: [(0, sk.jsx)("p", {
              className: "Baf2CoreHint",
              children: lI(mD, kD)
            }), (0, sk.jsx)(JI, {
              message: ED,
              itemNames: aD
            })]
          })]
        }), (0, sk.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, sk.jsx)("h3", {
            children: mD(vD ? `${zI}coreGave` : `${zI}coreLockedRewards`)
          }), (0, sk.jsx)(tI, {
            def: TD,
            tier: cD,
            itemNames: aD
          })]
        })]
      })
    }

    function pI(DD, ED) {
      const {
        key: aD,
        params: cD
      } = SD(ED - 1, {
        tier: "coreLockedHint",
        stage: "coreLockedStageHint",
        atomic: "coreLockedAtomicHint"
      });
      return DD(`${zI}${aD}`, cD)
    }
    const gI = "buildAFactory2Game:",
      ZI = {
        coreTierReached: "coreStageReached",
        coreTierNext: "coreStageNext",
        coreTierLocked: "coreStageLocked"
      },
      OI = {
        coreTierReached: "coreAtomicReached",
        coreTierNext: "coreAtomicNext",
        coreTierLocked: "coreAtomicLocked"
      };

    function dI(DD) {
      let {
        view: ED,
        close: aD,
        askIslands: mD
      } = DD;
      const {
        t: kD
      } = (0, Cm.H)(), [TD, vD] = (0, cD.useState)(!1);
      (0, cD.useEffect)((() => {
        if (!TD) return;
        const DD = window.setTimeout((() => {
          vD(!1)
        }), Mm.b);
        return () => {
          window.clearTimeout(DD)
        }
      }), [TD]);
      const {
        message: nD,
        itemNames: sD
      } = ED, ID = nD.baf2CoreTier, uD = VD(ID), yD = eD(ID, WD(nD)), [FD, jD] = nD.baf2CoreMachines, [bD, wD] = nD.baf2CoreBelts, MD = nD.baf2CoreStorage, AD = nD.baf2CoreReady, [PD, ND] = (0, cD.useState)(null), GD = (null === PD || void 0 === PD ? void 0 : PD.at) === ID && PD.ready === AD ? PD.tier : yD ? ID + 1 : ID;
      let tD = "coreTierLocked";
      GD <= ID ? tD = "coreTierReached" : GD === ID + 1 && (tD = "coreTierNext");
      const KD = kD(`${gI}${VD(GD).nameKey}`),
        HD = GD === ID + 1 ? yD : null,
        QD = SD(GD, {
          tier: tD,
          stage: ZI[tD],
          atomic: OI[tD]
        }),
        rD = kD(`${gI}${QD.key}`, {
          ...QD.params,
          name: KD
        }),
        qD = SD(ID, CD),
        BD = kD(`${gI}${qD.key}`, {
          ...qD.params,
          name: kD(`${gI}${uD.nameKey}`)
        });
      return (0, sk.jsx)(TT.c, {
        close: aD,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2CoreOverlay",
        children: (0, sk.jsxs)("section", {
          className: "Baf2Panel Baf2CorePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2CoreTitle",
          children: [(0, sk.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, sk.jsxs)("div", {
              children: [(0, sk.jsx)("h2", {
                id: "baf2CoreTitle",
                children: kD(`${gI}coreTitle`)
              }), void 0 !== nD.baf2CoreIslandName && (0, sk.jsx)("p", {
                className: "Baf2CoreIsland",
                children: nD.baf2CoreIslandName
              }), (0, sk.jsxs)("p", {
                className: "Baf2CoreStatus",
                children: [(0, sk.jsx)("span", {
                  children: BD
                }), (0, sk.jsx)("span", {
                  className: Im()({
                    Full: FD >= jD
                  }),
                  children: kD(`${gI}coreMachineCount`, {
                    amount: String(FD),
                    total: String(jD)
                  })
                }), (0, sk.jsx)("span", {
                  className: Im()({
                    Full: bD >= wD
                  }),
                  children: kD(`${gI}coreBeltCount`, {
                    amount: String(bD),
                    total: String(wD)
                  })
                }), void 0 !== MD && (0, sk.jsx)("span", {
                  className: Im()({
                    Full: MD[0] >= MD[1]
                  }),
                  children: kD(`${gI}coreStorageCount`, {
                    amount: String(MD[0]),
                    total: String(MD[1])
                  })
                })]
              })]
            }), (0, sk.jsxs)("div", {
              className: "Baf2CoreHeaderActions",
              children: [nD.baf2CoreIslands && (0, sk.jsx)(vT.h, {
                className: "Baf2CoreIslandsButton",
                disabled: TD,
                onClick: () => {
                  vD(!0), mD()
                },
                children: kD(`${gI}islandsOpenButton`)
              }), (0, sk.jsx)(vT.l, {
                onClick: aD
              })]
            })]
          }), (0, sk.jsx)(wI, {
            tier: ID,
            shown: GD,
            OC: DD => {
              ND({
                tier: DD,
                at: ID,
                ready: AD
              })
            }
          }), (0, sk.jsxs)("p", {
            className: "Baf2CoreLadderCaption",
            children: [rD, GD > ID + 1 && (0, sk.jsx)("span", {
              className: "Baf2CoreLockedHint",
              children: pI(kD, GD)
            })]
          }), 6 === GD && GD > ID && (0, sk.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: kD(`${gI}coreStagesNote`)
          }), 11 === GD && GD > ID && (0, sk.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: kD(`${gI}coreAtomicNote`)
          }), HD && (0, sk.jsx)(YI, {
            message: nD,
            itemNames: sD,
            next: HD
          }), !HD && (0, sk.jsx)(UI, {
            message: nD,
            itemNames: sD,
            shown: GD
          })]
        })
      })
    }
    const Du = {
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
    const Eu = [{
      item: "Machine Parts",
      nameKey: "item:machineParts",
      useKey: "buildAFactory2Game:dropSalvageParts"
    }, {
      item: Um,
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

    function au(DD) {
      return DD.baf2DropCometOreOnly ? "dropCometOre" : DD.baf2DropCometIsotope ? "seed" === DD.baf2DropCometIsotope ? "dropCometIsotopeSeed" : "dropCometIsotope" : "dropCometDistance"
    }

    function cu(DD) {
      let {
        message: ED,
        quests: aD,
        close: mD,
        leave: kD
      } = DD;
      const TD = bT(),
        {
          t: vD
        } = (0, Cm.H)(),
        nD = (0, Ls.i)(Am, aD.get()),
        sD = function(DD) {
          var ED;
          if (!HD(DD.tutorial)) return null;
          const aD = DD.rows.find((DD => DD.current)),
            cD = aD ? Du[aD.key] : void 0;
          return null !== (ED = null !== cD && void 0 !== cD ? cD : DD.side ? Du[DD.side.row.key] : void 0) && void 0 !== ED ? ED : null
        }(nD),
        ID = null === nD.tier || Zm(nD.tier),
        uD = ID ? Eu : Eu.filter((DD => {
          let {
            item: ED
          } = DD;
          return ED !== Um
        })),
        [yD, SD] = (0, cD.useState)(null),
        CD = null !== yD && void 0 !== yD ? yD : !ED.baf2DropFoundSalvage && ID,
        FD = ED.baf2DropRuinDistance,
        jD = ED.baf2DropComet,
        VD = ED.baf2DropOldWorks,
        eD = ED.baf2DropGrove,
        bD = function(DD) {
          return 2 + Number(void 0 !== DD.baf2DropComet) + Number(!!DD.baf2DropOwedComet || void 0 !== DD.baf2DropOwedWaitMinutes) + Number(void 0 !== DD.baf2DropDigDistance) + Number(void 0 !== DD.baf2DropOldWorks) + Number(void 0 !== DD.baf2DropGrove)
        }(ED),
        WD = DD => {
          TD.send("baf2Drop", {
            baf2DropTo: DD
          }), kD()
        };
      let wD = vD("buildAFactory2Game:dropRuinNone");
      if (null !== FD) {
        let DD = ED.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
        ED.baf2DropRuinOldWorks && (DD = "dropRuinOldWorks");
        const aD = void 0 === ED.baf2DropRuinCluster ? vD("buildAFactory2Game:dropRuinOpen") : vD("buildAFactory2Game:dropRuinCluster", {
          count: String(ED.baf2DropRuinCluster)
        });
        wD = `${vD(`buildAFactory2Game:${DD}`,{distance:String(FD)})} ${aD}`
      }
      let MD = vD("buildAFactory2Game:dropBelowDescription");
      void 0 !== ED.baf2DropBelowLook && (MD = vD("buildAFactory2Game:dropBelowLook", {
        look: vD(ED.baf2DropBelowLook)
      }));
      const AD = "buildAFactory2Game:wildsRegion_survivorGrove" === ED.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
        PD = vk(vD, 60 * function(DD) {
          const [ED, aD] = (0, cD.useState)((() => Date.now())), [mD, kD] = (0, cD.useState)(ED);
          return (0, cD.useEffect)((() => {
            const DD = Date.now();
            aD(DD), kD(DD)
          }), [DD]), (0, cD.useEffect)((() => {
            const DD = window.setInterval((() => {
              kD(Date.now())
            }), 1e4);
            return () => {
              window.clearInterval(DD)
            }
          }), []), Math.max(1, DD.baf2DropRenewMinutes - Math.floor((mD - ED) / 6e4))
        }(ED)),
        ND = function(DD, ED, aD) {
          return "ruin" === DD && !aD || "owed" === DD && !ED.baf2DropOwedComet ? null : DD
        }(sD, ED, null !== FD),
        GD = function(DD) {
          for (var ED = arguments.length, aD = new Array(ED > 1 ? ED - 1 : 0), cD = 1; cD < ED; cD++) aD[cD - 1] = arguments[cD];
          return Im()("Baf2DropTile", ...aD, {
            Wanted: ND === DD
          })
        };
      return (0, sk.jsx)(TT.c, {
        close: mD,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, sk.jsxs)("section", {
          className: Im()("Baf2Panel Baf2DropMap", {
            Many: bD >= 5
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2DropMapTitle",
          children: [(0, sk.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, sk.jsxs)("div", {
              children: [(0, sk.jsx)("h2", {
                id: "baf2DropMapTitle",
                children: vD("buildAFactory2Game:dropMapTitle")
              }), (0, sk.jsx)("p", {
                children: vD("buildAFactory2Game:dropMapSubtitle")
              })]
            }), (0, sk.jsx)(vT.l, {
              onClick: mD
            })]
          }), (0, sk.jsxs)("div", {
            className: "Baf2DropTiles",
            children: [void 0 !== jD && (0, sk.jsxs)(vT.G, {
              className: GD("comet", "Baf2DropComet"),
              onClick: () => {
                WD("comet")
              },
              children: [(0, sk.jsx)("strong", {
                children: vD("buildAFactory2Game:dropComet")
              }), (0, sk.jsx)("span", {
                children: vD(`buildAFactory2Game:${au(ED)}`, {
                  distance: String(jD)
                })
              })]
            }), ED.baf2DropOwedComet && (0, sk.jsxs)(vT.G, {
              className: GD("owed", "Baf2DropComet"),
              onClick: () => {
                WD("owed")
              },
              children: [(0, sk.jsx)("strong", {
                children: vD("buildAFactory2Game:dropOwedComet")
              }), (0, sk.jsx)("span", {
                children: ED.baf2DropOwedIsotope ? vD("buildAFactory2Game:dropOwedIsotopeDescription") : vD("buildAFactory2Game:dropOwedCometDescription")
              })]
            }), void 0 !== ED.baf2DropOwedWaitMinutes && (0, sk.jsxs)(vT.G, {
              className: GD("owed", "Baf2DropComet"),
              disabled: !0,
              onClick: () => {},
              children: [(0, sk.jsx)("strong", {
                children: vD("buildAFactory2Game:dropOwedComet")
              }), (0, sk.jsx)("span", {
                children: vD("buildAFactory2Game:dropOwedCometWait", {
                  minutes: String(ED.baf2DropOwedWaitMinutes)
                })
              })]
            }), (0, sk.jsxs)(vT.h, {
              className: GD("below"),
              onClick: () => {
                WD("below")
              },
              children: [(0, sk.jsx)("strong", {
                children: vD("buildAFactory2Game:dropBelow")
              }), (0, sk.jsx)("span", {
                children: MD
              })]
            }), void 0 !== ED.baf2DropDigDistance && (0, sk.jsxs)(vT.s, {
              className: GD("dig"),
              onClick: () => {
                WD("dig")
              },
              children: [(0, sk.jsx)("strong", {
                children: vD("buildAFactory2Game:dropDig")
              }), (0, sk.jsx)("span", {
                children: vD("buildAFactory2Game:dropDigDescription", {
                  distance: String(ED.baf2DropDigDistance),
                  y: Tk(ED.baf2DropDigY)
                })
              })]
            }), void 0 !== eD && (0, sk.jsxs)(vT.s, {
              className: GD("grove", "Baf2DropGrove"),
              onClick: () => {
                WD("grove")
              },
              children: [(0, sk.jsx)("strong", {
                children: vD("buildAFactory2Game:dropGrove")
              }), (0, sk.jsx)("span", {
                children: vD(`buildAFactory2Game:${AD}`, {
                  distance: String(eD)
                })
              })]
            }), (0, sk.jsxs)(vT.m, {
              className: GD("ruin"),
              disabled: null === FD,
              onClick: () => {
                WD("ruin")
              },
              children: [(0, sk.jsx)("strong", {
                children: vD("buildAFactory2Game:dropRuin")
              }), (0, sk.jsx)("span", {
                children: wD
              })]
            }), void 0 !== VD && (0, sk.jsxs)(vT.R, {
              className: GD("works"),
              onClick: () => {
                WD("works")
              },
              children: [(0, sk.jsx)("strong", {
                children: vD("buildAFactory2Game:dropOldWorks")
              }), (0, sk.jsx)("span", {
                children: vD("buildAFactory2Game:dropOldWorksDescription", {
                  distance: String(VD)
                })
              })]
            })]
          }), (0, sk.jsx)("p", {
            className: "Baf2DropRenew",
            children: vD("buildAFactory2Game:dropRenew", {
              time: PD
            })
          }), (0, sk.jsxs)("details", {
            className: "Baf2DropSalvage",
            open: CD,
            onToggle: DD => {
              DD.currentTarget.open !== CD && SD(DD.currentTarget.open)
            },
            children: [(0, sk.jsx)("summary", {
              children: vD("buildAFactory2Game:dropSalvageWhat")
            }), (0, sk.jsx)("p", {
              children: vD("buildAFactory2Game:dropSalvageIntro")
            }), (0, sk.jsx)("ul", {
              children: uD.map((DD => {
                let {
                  item: ED,
                  nameKey: aD,
                  useKey: cD,
                  params: mD
                } = DD;
                return (0, sk.jsxs)("li", {
                  children: [(0, sk.jsx)("span", {
                    className: "Baf2PanelIcon",
                    children: (0, sk.jsx)(jm.e, {
                      itemName: ED,
                      amount: 0
                    })
                  }), (0, sk.jsxs)("span", {
                    children: [(0, sk.jsx)("strong", {
                      children: vD(aD)
                    }), ": ", vD(cD, mD)]
                  })]
                }, ED)
              }))
            })]
          })]
        })
      })
    }
    const mu = "buildAFactory2Game:";

    function ku(DD, ED) {
      return DD.sendIslandEdit(aE, {
        baf2CoopAction: "leave",
        baf2IslandId: ED.baf2IslandId
      })
    }

    function Tu(DD) {
      let {
        card: ED,
        canRename: aD,
        done: mD,
        t: kD
      } = DD;
      const TD = bT(),
        [vD, nD] = (0, cD.useState)(ED.baf2IslandName),
        sD = as(vD),
        ID = "" === sD || cs(sD),
        uD = () => {
          !ID && aD && (sD !== ED.baf2IslandName ? mD(TD.sendIslandEdit(EE, {
            baf2IslandsAction: "rename",
            baf2IslandId: ED.baf2IslandId,
            baf2IslandName: sD
          })) : mD(null))
        },
        yD = () => {
          mD(null)
        };
      return (0, sk.jsxs)("div", {
        className: "Baf2IslandForm",
        ...Gs(yD),
        children: [(0, sk.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [kD(`${mu}islandsRenameLabel`), (0, sk.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: vD,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: ts,
            onChange: DD => {
              nD(DD.target.value)
            },
            ...Ns(uD, yD)
          })]
        }), "" === sD && (0, sk.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: kD(`${mu}islandsRenameEmpty`)
        }), cs(sD) && (0, sk.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: kD(`${mu}islandsNameReserved`)
        }), (0, sk.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, sk.jsx)(vT.s, {
            disabled: ID || !aD,
            onClick: uD,
            children: kD(`${mu}islandsRenameSave`)
          }), (0, sk.jsx)(vT.h, {
            onClick: yD,
            children: kD(`${mu}islandsCancel`)
          })]
        })]
      })
    }

    function vu(DD) {
      let {
        card: ED,
        canDelete: aD,
        done: mD,
        t: kD
      } = DD;
      const TD = bT(),
        [vD, nD] = (0, cD.useState)(""),
        sD = function(DD, ED) {
          return as(DD).toLowerCase() === as(ED).toLowerCase()
        }(vD, ED.baf2IslandName),
        ID = () => {
          sD && aD && mD(TD.sendIslandEdit(EE, {
            baf2IslandsAction: "deleteIsland",
            baf2IslandId: ED.baf2IslandId
          }))
        },
        uD = () => {
          mD(null)
        },
        yD = Ss("name"),
        [SD, CD = ""] = kD(`${mu}islandsDeleteConfirm`, {
          name: yD
        }).split(yD);
      return (0, sk.jsxs)("div", {
        className: "Baf2IslandForm Delete",
        ...Gs(uD),
        children: [(0, sk.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [(0, sk.jsxs)("span", {
            children: [SD, (0, sk.jsx)("strong", {
              children: ED.baf2IslandName
            }), CD]
          }), (0, sk.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: vD,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: ts,
            onChange: DD => {
              nD(DD.target.value)
            },
            ...Ns(ID, uD)
          })]
        }), Ws(ED) && (0, sk.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: kD(`${mu}islandsDeleteLeftBack`)
        }), (0, sk.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, sk.jsx)(vT.R, {
            disabled: !sD || !aD,
            onClick: ID,
            children: kD(`${mu}islandsDeleteForGood`)
          }), (0, sk.jsx)(vT.h, {
            onClick: uD,
            children: kD(`${mu}islandsCancel`)
          })]
        })]
      })
    }

    function nu(DD) {
      let {
        members: ED,
        t: aD
      } = DD;
      const cD = ED.length;
      return (0, sk.jsxs)("p", {
        className: "Baf2IslandMembers",
        children: [(0, sk.jsxs)("span", {
          children: [1 === cD ? aD(`${mu}islandsPlayersOne`) : aD(`${mu}islandsPlayers`, {
            count: String(cD)
          }), " "]
        }), ED.map(((DD, ED) => (0, sk.jsxs)("span", {
          className: Im()("Baf2IslandMember", {
            Here: DD.baf2MemberHere
          }),
          title: DD.baf2MemberHere ? aD(`${mu}islandsPlayerHere`) : void 0,
          children: [DD.baf2MemberName, ED < cD - 1 ? ", " : ""]
        }, DD.baf2MemberKey)))]
      })
    }

    function su(DD) {
      let {
        card: ED,
        answered: aD,
        nowMs: mD,
        t: kD
      } = DD;
      const TD = bT(),
        [vD, nD] = (0, cD.useState)(new Map),
        sD = Ws(ED);
      if (!sD) return null;
      return (0, sk.jsxs)("div", {
        className: "Baf2IslandLeft",
        children: [(0, sk.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: kD(`${mu}islandsLeftTitle`)
        }), (0, sk.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: sD.left.map((DD => {
            const cD = DD.baf2LeftKey,
              ID = Ms(vD.get(cD), aD, mD),
              uD = function(DD) {
                return 1 === DD ? [`${On}islandsLeftItemsOne`] : [`${On}islandsLeftItems`, {
                  count: String(DD)
                }]
              }(DD.baf2LeftItems);
            return (0, sk.jsx)("li", {
              className: Im()("Baf2IslandPerson", {
                Pending: ID
              }),
              children: (0, sk.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, sk.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: DD.baf2LeftName
                }), (0, sk.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: kD(uD[0], uD[1])
                }), sD.claim && (0, sk.jsx)(vT.s, {
                  className: "Baf2IslandPersonButton",
                  disabled: ID,
                  onClick: () => {
                    (DD => {
                      const aD = TD.sendIslandEdit(aE, {
                        baf2CoopAction: "claim",
                        baf2IslandId: ED.baf2IslandId,
                        baf2LeftKey: DD
                      });
                      nD((ED => new Map(ED).set(DD, {
                        atMs: Date.now(),
                        answer: aD
                      })))
                    })(cD)
                  },
                  children: kD(`${mu}islandsClaim`)
                })]
              })
            }, cD)
          }))
        }), sD.goThere && (0, sk.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: kD(`${mu}islandsClaimGoThere`)
        })]
      })
    }

    function Iu(DD) {
      let {
        card: ED,
        view: aD,
        blocked: mD,
        maxIslands: kD,
        answered: TD,
        nowMs: vD,
        done: nD,
        openSocial: sD,
        t: ID
      } = DD;
      const uD = bT(),
        [yD, SD] = (0, cD.useState)(new Map),
        [CD, FD] = (0, cD.useState)(new Map),
        [jD, VD] = (0, cD.useState)(null),
        eD = (0, cD.useRef)(null);
      rs(eD);
      const bD = ED.baf2IslandId,
        WD = ED.baf2IslandCoop,
        wD = null !== WD && void 0 !== WD && WD.baf2CoopMembers.some((DD => DD.baf2MemberKey === jD)) ? jD : null,
        MD = function(DD, ED) {
          const aD = DD.baf2IslandCoop;
          return aD && ws(aD) || null !== ED ? void 0 : DD.baf2IslandInvitable
        }(ED, mD),
        AD = function(DD, ED) {
          const aD = DD.baf2IslandCoop;
          return aD && ws(aD) ? {
            key: `${On}islandsCoopFull`,
            params: {
              max: String(aD.baf2CoopMax)
            }
          } : void 0 !== DD.baf2IslandInvitable && null === ED || aD && !aD.baf2CoopManageHere ? null : "degraded" === ED || "stuck" === ED ? {
            key: `${On}islandsInviteNotLoaded`
          } : null === ED || function(DD) {
            return "notHome" === DD || "wilds" === DD || "visiting" === DD
          }(ED) || vs(ED) ? {
            key: `${On}islandsInviteGoThere`
          } : {
            key: `${On}islandsInviteBusy`
          }
        }(ED, mD),
        PD = () => {
          var DD;
          VD(null), null === (DD = eD.current) || void 0 === DD || DD.focus()
        };
      return (0, sk.jsxs)("div", {
        ref: eD,
        tabIndex: -1,
        className: "Baf2IslandForm Baf2IslandPeople",
        ...Gs(null === wD ? nD : PD),
        children: [WD && (0, sk.jsxs)(sk.Fragment, {
          children: [(0, sk.jsx)("p", {
            className: "Baf2IslandFormTitle",
            children: ID(`${mu}islandsPlayersTitle`, {
              count: String(WD.baf2CoopMembers.length),
              max: String(WD.baf2CoopMax)
            })
          }), (0, sk.jsx)("ul", {
            className: "Baf2IslandPeopleList",
            children: WD.baf2CoopMembers.map(((DD, ED) => {
              const cD = DD.baf2MemberKey,
                mD = Ms(yD.get(cD), TD, vD);
              return (0, sk.jsxs)("li", {
                className: Im()("Baf2IslandPerson", {
                  Pending: mD
                }),
                children: [(0, sk.jsxs)("div", {
                  className: "Baf2IslandPersonRow",
                  children: [(0, sk.jsx)("span", {
                    className: Im()("Baf2IslandPersonName", {
                      Here: DD.baf2MemberHere
                    }),
                    children: DD.baf2MemberName
                  }), DD.baf2MemberHere && (0, sk.jsx)("span", {
                    className: "Baf2IslandPersonTag",
                    children: ID(`${mu}islandsPlayerHere`)
                  }), 0 === ED && (0, sk.jsx)("span", {
                    className: "Baf2IslandPersonTag Owner",
                    children: ID(`${mu}islandsPlayerOwner`)
                  }), aD.remove && ED > 0 && !mD && wD !== cD && (0, sk.jsx)(vT.U, {
                    className: "Baf2IslandPersonButton",
                    onClick: () => {
                      var DD;
                      VD(cD), null === (DD = eD.current) || void 0 === DD || DD.focus()
                    },
                    children: ID(`${mu}islandsRemove`)
                  })]
                }), wD === cD && (0, sk.jsxs)("div", {
                  className: "Baf2IslandConfirm",
                  children: [(0, sk.jsx)("p", {
                    children: Cs(ID, `${mu}islandsRemoveConfirm`, {
                      player: DD.baf2MemberName
                    })
                  }), (0, sk.jsxs)("div", {
                    className: "Baf2IslandButtons",
                    children: [(0, sk.jsx)(vT.R, {
                      onClick: () => {
                        (DD => {
                          const ED = uD.sendIslandEdit(aE, {
                            baf2CoopAction: "removeMember",
                            baf2IslandId: bD,
                            baf2MemberKey: DD.baf2MemberKey
                          });
                          SD((aD => new Map(aD).set(DD.baf2MemberKey, {
                            atMs: Date.now(),
                            answer: ED
                          }))), PD()
                        })(DD)
                      },
                      children: ID(`${mu}islandsRemoveYes`)
                    }), (0, sk.jsx)(vT.h, {
                      onClick: PD,
                      children: ID(`${mu}islandsCancel`)
                    })]
                  })]
                })]
              }, cD)
            }))
          })]
        }), (void 0 !== MD || null !== AD) && (0, sk.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: ID(`${mu}islandsInviteTitle`)
        }), !WD && (void 0 !== MD || null !== AD) && (0, sk.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: ID(`${mu}islandsInviteShareNote`)
        }), 0 === (null === MD || void 0 === MD ? void 0 : MD.length) && (0, sk.jsx)(uu, {
          openSocial: sD,
          t: ID
        }), void 0 !== MD && MD.length > 0 && (0, sk.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: MD.map((DD => {
            const ED = !0 === DD.baf2InvitableSent || Ms(CD.get(DD.baf2InvitableId), TD, vD);
            return (0, sk.jsx)("li", {
              className: "Baf2IslandPerson",
              children: (0, sk.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, sk.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: DD.baf2InvitableName
                }), DD.baf2InvitableFull && !ED && (0, sk.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: ID(`${mu}islandsInviteTheirFull`, {
                    max: String(kD)
                  })
                }), (ED || !DD.baf2InvitableFull) && (0, sk.jsx)(vT.s, {
                  className: "Baf2IslandPersonButton",
                  disabled: ED,
                  onClick: () => {
                    (DD => {
                      const ED = uD.sendIslandEdit(aE, {
                        baf2CoopAction: "invite",
                        baf2IslandId: bD,
                        baf2InvitableId: DD
                      });
                      FD((aD => new Map(aD).set(DD, {
                        atMs: Date.now(),
                        answer: ED
                      })))
                    })(DD.baf2InvitableId)
                  },
                  children: ID(ED ? `${mu}islandsInvited` : `${mu}islandsInvite`)
                })]
              })
            }, DD.baf2InvitableId)
          }))
        }), AD && (0, sk.jsx)(Rs, {
          note: AD,
          t: ID
        }), (0, sk.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, sk.jsx)(vT.h, {
            onClick: nD,
            children: ID(`${mu}islandsDone`)
          })
        })]
      })
    }

    function uu(DD) {
      let {
        openSocial: ED,
        t: aD
      } = DD;
      return (0, sk.jsxs)(sk.Fragment, {
        children: [(0, sk.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: aD(ED ? `${mu}islandsInviteNobody` : `${mu}islandsInviteNobodyGuest`)
        }), ED && (0, sk.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, sk.jsx)(vT.h, {
            onClick: ED,
            children: aD("socialBar:social")
          })
        })]
      })
    }

    function yu(DD) {
      let {
        className: ED,
        text: aD,
        ConfirmButton: mD,
        confirmLabel: kD,
        canConfirm: TD,
        send: vD,
        done: nD,
        t: sD
      } = DD;
      const ID = (0, cD.useRef)(null);
      rs(ID);
      const uD = () => {
        nD(null)
      };
      return (0, sk.jsxs)("div", {
        ref: ID,
        tabIndex: -1,
        className: Im()("Baf2IslandForm", ED),
        ...Gs(uD),
        children: [(0, sk.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: aD
        }), (0, sk.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, sk.jsx)(mD, {
            disabled: !TD,
            onClick: () => {
              TD && nD(vD())
            },
            children: kD
          }), (0, sk.jsx)(vT.h, {
            onClick: uD,
            children: sD(`${mu}islandsCancel`)
          })]
        })]
      })
    }

    function Su(DD) {
      return "hidden" !== DD
    }

    function Cu(DD) {
      var ED, aD;
      let {
        card: mD,
        keepOwn: kD,
        blocked: TD,
        maxIslands: vD,
        serverNowMs: nD,
        nowMs: sD,
        actions: ID,
        full: uD,
        waits: yD,
        answered: SD,
        mode: CD,
        setMode: FD,
        pending: jD,
        onSent: VD,
        switchTo: eD,
        leave: bD,
        coopOn: WD,
        openSocial: wD,
        t: MD
      } = DD;
      const AD = bT(),
        PD = mD.baf2IslandActive,
        ND = PD ? null : function(DD, ED) {
          if (DD <= 0) return null;
          const aD = ED - DD;
          if (aD < ak) return [`${On}islandsPlayedJustNow`];
          if (aD < dn) return [`${On}islandsPlayedMinutes`, {
            minutes: String(Math.floor(aD / ak))
          }];
          if (aD < Ds) return [`${On}islandsPlayedHours`, {
            hours: String(Math.floor(aD / dn))
          }];
          const cD = Math.floor(aD / Ds);
          return 1 === cD ? [`${On}islandsPlayedDay`] : [`${On}islandsPlayedDays`, {
            days: String(cD)
          }]
        }(mD.baf2IslandLastPlayedMs, nD),
        GD = void 0 === (tD = mD.baf2IslandItems) ? null : 0 === tD ? [`${On}islandsItemsNone`] : 1 === tD ? [`${On}islandsItemsOne`] : [`${On}islandsItems`, {
          count: String(tD)
        }];
      var tD;
      const KD = function(DD) {
          return DD ? 1 === DD ? [`${On}islandsWaitingOne`] : [`${On}islandsWaiting`, {
            count: String(DD)
          }] : null
        }(mD.baf2IslandWaiting),
        HD = mD.baf2IslandUnreadable,
        QD = mD.baf2IslandCoop,
        rD = bs(mD, ID, kD, uD, WD, TD),
        qD = (0, cD.useRef)(null);
      Ks(null !== CD, qD);
      const BD = () => {
          var DD;
          FD(null), null === (DD = qD.current) || void 0 === DD || DD.focus()
        },
        JD = (DD, ED) => {
          BD(), null !== DD && VD(DD, ED)
        },
        RD = (DD, ED) => MD(`${mu}${DD}`, {
          time: vk(MD, ED)
        });
      return (0, sk.jsxs)("li", {
        ref: qD,
        tabIndex: -1,
        className: Im()("Baf2IslandCard", {
          Active: PD,
          Pending: jD,
          Shared: void 0 !== QD
        }),
        children: [(0, sk.jsxs)("div", {
          className: "Baf2IslandHead",
          children: [(0, sk.jsx)("strong", {
            className: "Baf2IslandName",
            children: mD.baf2IslandName
          }), PD && (0, sk.jsx)("span", {
            className: "Baf2IslandBadge",
            children: MD(`${mu}islandsOnThis`)
          }), QD && (0, sk.jsx)("span", {
            className: "Baf2IslandBadge Shared",
            children: MD(`${mu}islandsShared`)
          })]
        }), "member" === (null === QD || void 0 === QD ? void 0 : QD.baf2CoopRole) && (0, sk.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: Cs(MD, `${mu}islandsSharedBy`, {
            owner: QD.baf2CoopOwner
          })
        }), void 0 !== HD && (0, sk.jsx)("p", {
          className: "Baf2IslandUnreadable",
          children: MD("newer" === HD ? `${mu}islandsUnreadable` : `${mu}islandsDamaged`)
        }), "corrupt" === HD && uD && (0, sk.jsx)("p", {
          className: "Baf2IslandStats",
          children: MD(`${mu}islandsDamagedFull`)
        }), void 0 === HD && (0, sk.jsxs)(sk.Fragment, {
          children: [(0, sk.jsx)(Bs, {
            tier: mD.baf2IslandTier,
            t: MD
          }), (0, sk.jsxs)("p", {
            className: "Baf2IslandStats",
            children: [(0, sk.jsx)("span", {
              children: 1 === mD.baf2IslandQuestsDone ? MD(`${mu}islandsQuestsDoneOne`) : MD(`${mu}islandsQuestsDone`, {
                count: String(mD.baf2IslandQuestsDone)
              })
            }), (0, sk.jsx)("span", {
              children: 1 === mD.baf2IslandMachines ? MD(`${mu}islandsMachinesOne`) : MD(`${mu}islandsMachines`, {
                count: String(mD.baf2IslandMachines)
              })
            }), GD && (0, sk.jsx)("span", {
              children: MD(GD[0], GD[1])
            }), KD && (0, sk.jsx)("span", {
              className: "Baf2IslandWaiting",
              children: MD(KD[0], KD[1])
            }), ND && (0, sk.jsx)("span", {
              children: MD(ND[0], ND[1])
            })]
          })]
        }), QD && void 0 === QD.baf2CoopState && "people" !== CD && (0, sk.jsx)(nu, {
          members: QD.baf2CoopMembers,
          t: MD
        }), null === CD && (0, sk.jsx)(su, {
          card: mD,
          answered: SD,
          nowMs: sD,
          t: MD
        }), rD.note && (0, sk.jsx)(Rs, {
          note: rD.note,
          className: Im()({
            Unreachable: void 0 !== (null === QD || void 0 === QD ? void 0 : QD.baf2CoopState)
          }),
          t: MD
        }), "rename" === CD && (0, sk.jsx)(Tu, {
          card: mD,
          canRename: "enabled" === rD.rename,
          done: JD,
          t: MD
        }), "delete" === CD && (0, sk.jsx)(vu, {
          card: mD,
          canDelete: "enabled" === rD.delete,
          done: DD => {
            JD(DD, QD ? "delete" : void 0)
          },
          t: MD
        }), "people" === CD && (0, sk.jsx)(Iu, {
          card: mD,
          view: rD,
          blocked: TD,
          maxIslands: vD,
          answered: SD,
          nowMs: sD,
          done: BD,
          openSocial: wD,
          t: MD
        }), "leave" === CD && (0, sk.jsx)(yu, {
          className: "Leave",
          text: Cs(MD, `${mu}islandsLeaveConfirm`, {
            island: mD.baf2IslandName,
            owner: null !== (ED = null === (aD = mD.baf2IslandCoop) || void 0 === aD ? void 0 : aD.baf2CoopOwner) && void 0 !== ED ? ED : ""
          }),
          ConfirmButton: vT.R,
          confirmLabel: MD(`${mu}islandsLeaveYes`),
          canConfirm: "enabled" === rD.leave,
          send: () => ku(AD, mD),
          done: DD => {
            JD(DD, "leave"), null !== DD && PD && bD()
          },
          t: MD
        }), "unshare" === CD && (0, sk.jsx)(yu, {
          className: "Unshare",
          text: Cs(MD, `${mu}islandsStopSharingConfirm`, {
            island: mD.baf2IslandName
          }),
          ConfirmButton: vT.s,
          confirmLabel: MD(`${mu}islandsStopSharing`),
          canConfirm: "enabled" === rD.unshare,
          send: () => AD.sendIslandEdit(aE, {
            baf2CoopAction: "unshare",
            baf2IslandId: mD.baf2IslandId
          }),
          done: DD => {
            JD(DD), null !== DD && bD()
          },
          t: MD
        }), null === CD && !jD && (0, sk.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": mD.baf2IslandName,
          children: [Su(rD.switch) && (0, sk.jsx)(vT.s, {
            disabled: "enabled" !== rD.switch,
            onClick: eD,
            children: "tryAgain" === rD.switchLabel ? MD(`${mu}islandsTryAgain`) : yD.switch > 0 ? RD("islandsSwitchIn", yD.switch) : MD(`${mu}islandsSwitch`)
          }), Su(rD.rename) && (0, sk.jsx)(vT.h, {
            disabled: "enabled" !== rD.rename,
            onClick: () => {
              FD("rename")
            },
            children: MD(`${mu}islandsRename`)
          }), Su(rD.people) && (0, sk.jsx)(vT.h, {
            disabled: "enabled" !== rD.people,
            onClick: () => {
              FD("people")
            },
            children: MD("players" === rD.peopleLabel ? `${mu}islandsPlayersButton` : `${mu}islandsInviteButton`)
          }), Su(rD.unshare) && (0, sk.jsx)(vT.h, {
            disabled: "enabled" !== rD.unshare,
            onClick: () => {
              FD("unshare")
            },
            children: MD(`${mu}islandsStopSharing`)
          }), Su(rD.dismiss) && (0, sk.jsx)(vT.h, {
            disabled: "enabled" !== rD.dismiss,
            onClick: () => {
              VD(ku(AD, mD), "dismiss"), PD && bD()
            },
            children: MD(`${mu}islandsDismiss`)
          }), Su(rD.leave) && (0, sk.jsx)(vT.U, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== rD.leave,
            onClick: () => {
              FD("leave")
            },
            children: PD && yD.switch > 0 ? RD("islandsLeaveIn", yD.switch) : MD(`${mu}islandsLeave`)
          }), Su(rD.delete) && (0, sk.jsx)(vT.U, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== rD.delete,
            onClick: () => {
              FD("delete")
            },
            children: yD.change > 0 && rD.deleteWaits ? RD("islandsDeleteIn", yD.change) : MD(`${mu}islandsDelete`)
          })]
        })]
      })
    }
    const Fu = "buildAFactory2Game:";

    function ju(DD) {
      let {
        invite: ED,
        actions: aD,
        full: mD,
        maxIslands: kD,
        waitSeconds: TD,
        focus: vD,
        focused: nD,
        join: sD,
        decline: ID,
        t: uD
      } = DD;
      const [yD, SD] = (0, cD.useState)(!1), CD = (0, cD.useRef)(null);
      Ks(yD, CD), (0, cD.useEffect)((() => {
        var DD;
        vD && (SD(!0), null === (DD = CD.current) || void 0 === DD || DD.focus(), nD())
      }), [vD, nD]);
      const FD = function(DD, ED, aD, cD, mD) {
          return aD ? {
            join: !1,
            note: {
              key: `${On}islandsJoinTooMany`,
              params: {
                max: String(cD)
              }
            }
          } : DD.baf2InvitePlayers >= mD ? {
            join: !1,
            note: {
              key: `${On}islandsJoinFull`
            }
          } : {
            join: ED.switch,
            note: null
          }
        }(ED, aD, mD, kD, 10),
        jD = ED.baf2InviteIsland,
        VD = ED.baf2InvitePlayers,
        eD = () => {
          var DD;
          SD(!1), null === (DD = CD.current) || void 0 === DD || DD.focus()
        },
        bD = TD > 0 && null === FD.note ? uD(`${Fu}islandsJoinIn`, {
          time: vk(uD, TD)
        }) : uD(`${Fu}islandsJoin`);
      return (0, sk.jsxs)("li", {
        ref: CD,
        tabIndex: -1,
        className: "Baf2IslandCard Invite",
        ...yD ? Gs(eD) : {},
        children: [(0, sk.jsx)("div", {
          className: "Baf2IslandHead",
          children: (0, sk.jsx)("strong", {
            className: "Baf2IslandName",
            children: jD
          })
        }), (0, sk.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: Cs(uD, `${Fu}islandsInvitedBy`, {
            owner: ED.baf2InviteOwner
          })
        }), (0, sk.jsx)(Bs, {
          tier: ED.baf2InviteTier,
          t: uD
        }), (0, sk.jsx)("p", {
          className: "Baf2IslandStats",
          children: (0, sk.jsx)("span", {
            children: 1 === VD ? uD(`${Fu}islandsPlayersCountOne`) : uD(`${Fu}islandsPlayersCount`, {
              count: String(VD)
            })
          })
        }), FD.note && (0, sk.jsx)(Rs, {
          note: FD.note,
          t: uD
        }), yD && (0, sk.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: Cs(uD, `${Fu}islandsJoinConfirm`, {
            island: jD
          })
        }), !yD && (0, sk.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": jD,
          children: [(0, sk.jsx)(vT.s, {
            disabled: !FD.join,
            onClick: () => {
              var DD;
              SD(!0), null === (DD = CD.current) || void 0 === DD || DD.focus()
            },
            children: bD
          }), (0, sk.jsx)(vT.h, {
            onClick: ID,
            children: uD(`${Fu}islandsDecline`)
          })]
        }), yD && (0, sk.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, sk.jsx)(vT.s, {
            disabled: !FD.join,
            onClick: sD,
            children: uD(`${Fu}islandsJoinYes`)
          }), (0, sk.jsx)(vT.h, {
            onClick: eD,
            children: uD(`${Fu}islandsCancel`)
          })]
        })]
      })
    }

    function Vu(DD) {
      let {
        invites: ED,
        actions: aD,
        full: cD,
        maxIslands: mD,
        waitSeconds: kD,
        focus: TD,
        focused: vD,
        leave: nD,
        declined: sD,
        t: ID
      } = DD;
      const uD = bT();
      return (0, sk.jsxs)("section", {
        className: "Baf2IslandInvites",
        "aria-labelledby": "baf2IslandInvitesTitle",
        children: [(0, sk.jsx)("h3", {
          id: "baf2IslandInvitesTitle",
          children: ID(`${Fu}islandsInvitesTitle`)
        }), (0, sk.jsx)("ul", {
          className: "Baf2IslandCards",
          children: ED.map((DD => {
            const ED = DD.baf2InviteId;
            return (0, sk.jsx)(ju, {
              invite: DD,
              actions: aD,
              full: cD,
              maxIslands: mD,
              waitSeconds: kD,
              focus: TD === ED,
              focused: vD,
              join: () => {
                uD.send(aE, {
                  baf2CoopAction: "accept",
                  baf2InviteId: ED
                }), nD()
              },
              decline: () => {
                uD.send(aE, {
                  baf2CoopAction: "decline",
                  baf2InviteId: ED
                }), sD(ED)
              },
              t: ID
            }, ED)
          }))
        })]
      })
    }
    const eu = "buildAFactory2Game:";

    function bu(DD) {
      let {
        cards: ED,
        activeName: aD,
        canStart: mD,
        waitSeconds: kD,
        leave: TD,
        t: vD
      } = DD;
      const nD = bT(),
        [sD, ID] = (0, cD.useState)(!1),
        [uD, yD] = (0, cD.useState)(""),
        SD = (0, cD.useRef)(null);
      Ks(sD, SD), (0, cD.useEffect)((() => {
        var DD;
        sD && (null === (DD = SD.current) || void 0 === DD || DD.focus())
      }), [sD]);
      const CD = ms(ED),
        FD = as(uD),
        jD = cs(FD),
        VD = () => {
          mD && !jD && (nD.send(EE, {
            baf2IslandsAction: "new",
            baf2IslandName: FD === CD ? "" : FD
          }), TD())
        },
        eD = () => {
          var DD;
          ID(!1), null === (DD = SD.current) || void 0 === DD || DD.focus()
        };
      return (0, sk.jsxs)("li", {
        ref: SD,
        tabIndex: -1,
        className: "Baf2IslandCard New",
        ...sD ? Gs(eD) : {},
        children: [(0, sk.jsx)("strong", {
          className: "Baf2IslandName",
          children: vD(`${eu}islandsNewTitle`)
        }), !sD && (0, sk.jsx)("p", {
          className: "Baf2IslandStats",
          children: vD(`${eu}islandsNewNote`)
        }), sD && (0, sk.jsxs)(sk.Fragment, {
          children: [(0, sk.jsx)("p", {
            className: "Baf2IslandNewConfirm",
            children: Cs(vD, `${eu}islandsNewConfirm`, {
              name: aD
            })
          }), (0, sk.jsxs)("label", {
            className: "Baf2IslandFormLabel",
            children: [vD(`${eu}islandsNewNameLabel`), (0, sk.jsx)("input", {
              type: "text",
              className: "Baf2IslandInput",
              value: uD,
              placeholder: CD,
              maxLength: 24,
              autoComplete: "off",
              spellCheck: !1,
              enterKeyHint: "go",
              onFocus: ts,
              onChange: DD => {
                yD(DD.target.value)
              },
              ...Ns(VD, eD)
            })]
          }), jD && (0, sk.jsx)("p", {
            className: "Baf2IslandFormNote",
            children: vD(`${eu}islandsNameReserved`)
          })]
        }), (0, sk.jsxs)("div", {
          className: Im()("Baf2IslandButtons", {
            Stacked: sD
          }),
          children: [(0, sk.jsx)(vT.s, {
            disabled: !mD || sD && jD,
            onClick: () => {
              if (!sD) return yD(CD), void ID(!0);
              VD()
            },
            children: kD > 0 ? vD(`${eu}islandsNewIn`, {
              time: vk(vD, kD)
            }) : vD(sD ? `${eu}islandsNewConfirmButton` : `${eu}islandsNew`)
          }), sD && (0, sk.jsx)(vT.h, {
            onClick: eD,
            children: vD(`${eu}islandsCancel`)
          })]
        })]
      })
    }

    function Wu(DD) {
      var ED, aD;
      let {
        message: mD,
        arrivedAtMs: kD,
        close: TD,
        leave: vD,
        openSocial: nD
      } = DD;
      const sD = bT(),
        {
          t: ID
        } = (0, Cm.H)(),
        uD = qs(1e3),
        [yD, SD] = (0, cD.useState)(null),
        [CD, FD] = (0, cD.useState)(new Map),
        [jD, VD] = (0, cD.useState)(new Set),
        eD = mD.baf2IslandCards,
        bD = function(DD, ED, aD, cD) {
          return (null !== DD && void 0 !== DD ? DD : []).filter((DD => ED + DD.baf2InviteLeftMs > aD && !cD.has(DD.baf2InviteId)))
        }(mD.baf2IslandsInvites, kD, uD, jD),
        WD = bD.map((DD => DD.baf2InviteId)).join(" "),
        wD = (0, cD.useRef)(null),
        MD = Hs(wD);
      Qs(), (0, cD.useEffect)((() => {
        var DD, ED;
        null !== (DD = wD.current) && void 0 !== DD && DD.contains(document.activeElement) || (null === (ED = wD.current) || void 0 === ED || ED.focus())
      }), [mD, WD]), (0, cD.useEffect)((() => {
        FD((DD => function(DD, ED, aD, cD) {
          const mD = new Map;
          for (const kD of ED) {
            const ED = DD.get(kD.baf2IslandId);
            ED && (void 0 !== ED.untilGone || cD < ED.answer) && us(ED, kD, aD) && mD.set(kD.baf2IslandId, ED)
          }
          return mD.size === DD.size ? DD : mD
        }(DD, mD.baf2IslandCards, Date.now(), mD.baf2IslandsAnswered)))
      }), [mD]);
      const AD = Es(kD, mD.baf2IslandsWaitMs, uD),
        PD = mD.baf2IslandsBlocked,
        ND = ns(PD, AD),
        GD = function(DD, ED) {
          const aD = ns(DD, 0);
          return {
            switch: aD.switch ? ED : 0,
            change: aD.change ? ED : 0
          }
        }(PD, AD),
        tD = eD.length >= mD.baf2IslandsMax,
        KD = eD.length > 0,
        HD = function(DD, ED, aD) {
          return DD + Math.max(0, aD - ED)
        }(mD.baf2IslandsNowMs, kD, uD),
        QD = null !== (ED = null === (aD = eD.find((DD => DD.baf2IslandActive))) || void 0 === aD ? void 0 : aD.baf2IslandName) && void 0 !== ED ? ED : "",
        rD = function(DD) {
          const ED = DD.filter(es).length;
          return ED <= 1 && ED < DD.length
        }(eD),
        qD = !0 === mD.baf2IslandsCoop,
        BD = function(DD, ED) {
          const aD = DD.find((DD => DD.baf2IslandActive)),
            cD = null === aD || void 0 === aD ? void 0 : aD.baf2IslandCoop;
          return aD && "member" === (null === cD || void 0 === cD ? void 0 : cD.baf2CoopRole) ? {
            key: `${On}islandsKeepOwnMember`,
            names: {
              owner: cD.baf2CoopOwner,
              island: aD.baf2IslandName
            }
          } : {
            key: ED ? `${On}islandsKeepOwn` : `${On}islandsKeepOwnSolo`
          }
        }(eD, qD),
        [JD, RD] = (0, cD.useState)(null);
      (0, cD.useEffect)((() => {
        void 0 !== mD.baf2IslandsFocusInvite && RD(mD.baf2IslandsFocusInvite)
      }), [mD]);
      const XD = (0, cD.useCallback)((() => {
          RD(null)
        }), []),
        oD = yD ? eD.find((DD => DD.baf2IslandId === yD.id)) : void 0,
        LD = yD && oD && "hidden" !== bs(oD, ND, rD, tD, qD, PD)[yD.mode] ? yD : null;
      return (0, sk.jsx)(TT.c, {
        close: TD,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, sk.jsxs)("section", {
          ref: wD,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel",
          style: MD ? {
            marginTop: `${MD.marginTop}px`,
            maxHeight: `${MD.maxHeight}px`
          } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2IslandsTitle",
          children: [(0, sk.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, sk.jsxs)("div", {
              children: [(0, sk.jsx)("h2", {
                id: "baf2IslandsTitle",
                children: ID(`${eu}islandsTitle`)
              }), KD && (0, sk.jsx)("p", {
                children: ID(`${eu}islandsSubtitle`, {
                  count: String(eD.length),
                  max: String(mD.baf2IslandsMax)
                })
              })]
            }), (0, sk.jsx)(vT.l, {
              ariaLabel: ID(`${eu}islandsClose`),
              onClick: TD
            })]
          }), (0, sk.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [null !== PD && (0, sk.jsx)("p", {
              className: "Baf2IslandsBlocked",
              children: Cs(ID, ks(PD, Ts(eD)), {
                island: QD
              })
            }), KD && bD.length > 0 && (0, sk.jsx)(Vu, {
              invites: bD,
              actions: ND,
              full: tD,
              maxIslands: mD.baf2IslandsMax,
              waitSeconds: GD.switch,
              focus: JD,
              focused: XD,
              leave: vD,
              declined: DD => {
                VD((ED => new Set(ED).add(DD)))
              },
              t: ID
            }), KD && (0, sk.jsxs)(sk.Fragment, {
              children: [tD && (0, sk.jsx)("p", {
                className: "Baf2IslandsNote Full",
                children: ID(`${eu}islandsFull`, {
                  max: String(mD.baf2IslandsMax)
                })
              }), (0, sk.jsx)("p", {
                className: "Baf2IslandsNote",
                children: Cs(ID, BD.key, BD.names)
              }), (0, sk.jsxs)("ul", {
                className: "Baf2IslandCards",
                children: [eD.map((DD => {
                  const ED = DD.baf2IslandId;
                  return (0, sk.jsx)(Cu, {
                    card: DD,
                    keepOwn: rD,
                    coopOn: qD,
                    openSocial: nD,
                    blocked: PD,
                    maxIslands: mD.baf2IslandsMax,
                    serverNowMs: HD,
                    nowMs: uD,
                    actions: ND,
                    full: tD,
                    waits: GD,
                    answered: mD.baf2IslandsAnswered,
                    mode: (null === LD || void 0 === LD ? void 0 : LD.id) === ED ? LD.mode : null,
                    setMode: DD => {
                      SD(null === DD ? null : {
                        id: ED,
                        mode: DD
                      })
                    },
                    pending: us(CD.get(ED), DD, uD),
                    onSent: (aD, cD) => {
                      FD((mD => {
                        const kD = {
                          atMs: Date.now(),
                          from: DD.baf2IslandName,
                          answer: aD
                        };
                        return new Map(mD).set(ED, cD ? {
                          ...kD,
                          untilGone: cD
                        } : kD)
                      }))
                    },
                    leave: vD,
                    switchTo: () => {
                      sD.send(EE, {
                        baf2IslandsAction: "switch",
                        baf2IslandId: ED
                      }), vD()
                    },
                    t: ID
                  }, ED)
                })), !tD && (0, sk.jsx)(bu, {
                  cards: eD,
                  activeName: QD,
                  canStart: ND.change,
                  waitSeconds: GD.change,
                  leave: vD,
                  t: ID
                })]
              })]
            })]
          })]
        })
      })
    }
    var wu = aD(5867);
    const Mu = {
        all: "buildAFactory2Game:terminalChip_all",
        recent: "buildAFactory2Game:terminalChip_recent",
        hE: "buildAFactory2Game:terminalChip_ores",
        bars: "buildAFactory2Game:terminalChip_bars",
        parts: "buildAFactory2Game:terminalChip_parts",
        nuclear: "buildAFactory2Game:terminalChip_nuclear",
        farm: "buildAFactory2Game:terminalChip_farm",
        other: "buildAFactory2Game:terminalChip_other"
      },
      Au = Object.keys(Mu),
      Pu = new Set([...Object.keys(oE), ...[...AE.Press.recipes, ...AE["Wire Mill"].recipes].map((DD => DD.output))]),
      Nu = /Uranium|Plutonium|Pellet|Glow Dust|Nova|Isotope|Graphite|Coolant|Nuclear/,
      Gu = / Ore$|^Raw |^Coal$|Voltite|Diamond|Moonstone|Crystal/,
      tu = / Bar$|Alloy$/,
      Ku = /Porkchop|Beef|Mutton|Venison|Steak/,
      Hu = /Wheat|Seed|Biomass|Fertiliser|Log$|Sapling|Planks|Wool|Leather|Bone|Moss|Bush|Melon|Carrot|Potato|Pumpkin|Apple|Flower/;
    const Qu = (0, cD.memo)((function(DD) {
      let {
        item: ED,
        name: aD,
        amount: cD,
        selected: mD,
        small: kD,
        onPick: TD
      } = DD;
      return (0, sk.jsxs)("button", {
        type: "button",
        className: Im()("Baf2TermTile", {
          On: mD,
          Small: kD
        }),
        "aria-label": `${aD}: ${cD}`,
        "aria-pressed": mD,
        onClick: () => {
          TD(ED)
        },
        children: [(0, sk.jsx)("span", {
          className: "Baf2TermIcon",
          children: (0, sk.jsx)(jm.e, {
            itemName: ED,
            amount: 0
          })
        }), (0, sk.jsx)("span", {
          className: "Baf2TermCount",
          children: kk(cD, 1e4)
        }), !kD && (0, sk.jsx)("span", {
          className: "Baf2TermName",
          children: aD
        })]
      })
    }));

    function ru(DD) {
      let {
        store: ED,
        close: aD,
        send: mD
      } = DD;
      const {
        t: kD
      } = (0, Cm.H)(), {
        isTouchScreen: TD
      } = (0, mm.n)(["isTouchScreen"]);
      ! function(DD) {
        const [ED, aD] = (0, cD.useState)(DD.version);
        (0, cD.useEffect)((() => (aD(DD.version), DD.subscribe((() => {
          aD(DD.version)
        })))), [DD])
      }(ED);
      const [vD, nD] = (0, cD.useState)("all"), [sD, ID] = (0, cD.useState)(!1), [uD, yD] = (0, cD.useState)(""), [SD, CD] = (0, cD.useState)(""), [FD, jD] = (0, cD.useState)(null), [VD, eD] = (0, cD.useState)(!1), [bD, WD, wD] = function() {
        const DD = (0, cD.useRef)(null),
          [ED, aD] = (0, cD.useState)(!1),
          mD = () => {
            const ED = DD.current;
            aD(null !== ED && ED.scrollLeft + ED.clientWidth < ED.scrollWidth - 1)
          };
        return (0, cD.useEffect)(mD), (0, cD.useEffect)((() => {
          const ED = DD.current;
          if (!ED) return;
          const aD = new ResizeObserver(mD);
          return aD.observe(ED), () => {
            aD.disconnect()
          }
        }), []), [DD, ED, mD]
      }(), MD = (0, cD.useMemo)((() => new Map), [kD]), AD = DD => {
        let ED = MD.get(DD);
        return void 0 === ED && (ED = function(DD, ED) {
          const aD = /^(.+) \((.+)\)$/.exec(DD);
          return aD ? ED(aD[2], aD[1]) : DD
        }((0, fm.g)(kD, DD), ((DD, ED) => kD("buildAFactory2Game:terminalTileKind", {
          kind: DD,
          base: ED
        }))), MD.set(DD, ED)), ED
      }, PD = ED.isReadOnly(), ND = VD && !PD, GD = ED.recent(), tD = ED.items(), KD = SD.trim().toLowerCase(), HD = ND ? ED.heldItems(FD) : ("recent" === vD ? GD : tD).filter((DD => {
        const ED = AD(DD);
        return ("all" === vD || "recent" === vD || function(DD) {
          return Om(DD) ? "farm" : Nu.test(DD) ? "nuclear" : tu.test(DD) ? "bars" : Ku.test(DD) ? "farm" : Gu.test(DD) ? "hE" : Pu.has(DD) ? "parts" : Hu.test(DD) ? "farm" : "other"
        }(DD) === vD) && ("" === KD || ED.toLowerCase().includes(KD)) && ("" === uD || ED.toUpperCase().startsWith(uD))
      })), QD = new Set(tD.map((DD => AD(DD).charAt(0).toUpperCase()))), rD = DD => ND ? ED.heldAmount(DD) : ED.amount(DD), qD = !ND && "recent" !== vD && GD.length > 0, BD = function(DD, ED) {
        return null !== DD && ED.includes(DD) ? DD : null
      }(FD, qD ? [...HD, ...GD] : HD), JD = null === BD ? 0 : ED.amount(BD), RD = null === BD ? 0 : rD(BD), XD = (0, cD.useCallback)((DD => {
        jD((ED => ED === DD ? null : DD))
      }), []), oD = DD => RD > 0 || ND && null === BD && "fill" === DD && HD.length > 0, LD = ND ? [
        ["one", kD("buildAFactory2Game:terminalStoreOne")],
        ["stack", kD("buildAFactory2Game:terminalStoreStack", {
          amount: String(99)
        })],
        ["fill", kD(null === BD ? "buildAFactory2Game:terminalStoreEverything" : "buildAFactory2Game:terminalStoreAll")]
      ] : [
        ["one", kD("buildAFactory2Game:terminalTakeOne")],
        ["stack", kD("buildAFactory2Game:terminalTakeStack", {
          amount: String(99)
        })],
        ["fill", kD("buildAFactory2Game:terminalFill")]
      ], xD = ND ? kD("buildAFactory2Game:terminalStoreEmpty") : "" !== uD ? kD("buildAFactory2Game:terminalEmptyLetter", {
        letter: uD
      }) : "" !== KD ? kD("buildAFactory2Game:terminalEmptySearch", {
        query: SD
      }) : kD("buildAFactory2Game:terminalEmpty");
      return (0, sk.jsx)(TT.c, {
        close: aD,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2TermOverlay",
        children: (0, sk.jsxs)("section", {
          className: "Baf2Panel Baf2TerminalPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TerminalTitle",
          children: [(0, sk.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, sk.jsxs)("div", {
              children: [(0, sk.jsx)("h2", {
                id: "baf2TerminalTitle",
                children: kD(ED.isPocket() ? "item:pocketTerminal" : "item:wirelessTerminal")
              }), (0, sk.jsxs)("p", {
                className: "Baf2TermSubtitle",
                children: [(0, sk.jsx)("span", {
                  className: Im()({
                    Off: ND
                  }),
                  children: kD("buildAFactory2Game:terminalSubtitle", {
                    count: String(ED.siloCount())
                  })
                }), !PD && (0, sk.jsx)("span", {
                  className: Im()({
                    Off: !ND
                  }),
                  children: kD("buildAFactory2Game:terminalStoreSubtitle")
                })]
              })]
            }), !PD && (0, sk.jsx)(wu.c, {
              className: "Baf2TermModes",
              options: [{
                value: "take",
                label: kD("buildAFactory2Game:terminalModeTake")
              }, {
                value: "store",
                label: kD("buildAFactory2Game:terminalModeStore")
              }],
              value: ND ? "store" : "take",
              onChange: DD => {
                eD("store" === DD), jD(null)
              },
              ariaLabel: kD("buildAFactory2Game:terminalModes")
            }), (0, sk.jsx)(vT.l, {
              onClick: aD
            })]
          }), (0, sk.jsxs)("div", {
            className: "Baf2TermBody",
            children: [(0, sk.jsxs)("div", {
              className: Im()("Baf2TermTools", {
                Hidden: ND
              }),
              children: [(0, sk.jsx)("div", {
                ref: bD,
                className: Im()("Baf2TermChips", {
                  MoreRight: WD
                }),
                onScroll: wD,
                children: sD ? (0, sk.jsxs)(sk.Fragment, {
                  children: [(0, sk.jsx)("button", {
                    type: "button",
                    "aria-label": kD("buildAFactory2Game:terminalCategories"),
                    onClick: () => {
                      ID(!1), yD("")
                    },
                    children: "\u2190"
                  }), [...QD].sort().map((DD => (0, sk.jsx)("button", {
                    type: "button",
                    className: Im()({
                      On: uD === DD
                    }),
                    onClick: () => {
                      yD(uD === DD ? "" : DD)
                    },
                    children: DD
                  }, DD)))]
                }) : (0, sk.jsxs)(sk.Fragment, {
                  children: [(0, sk.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      ID(!0)
                    },
                    children: kD("buildAFactory2Game:terminalLetters")
                  }), Au.map((DD => (0, sk.jsx)("button", {
                    type: "button",
                    className: Im()({
                      On: vD === DD
                    }),
                    onClick: () => {
                      nD(DD)
                    },
                    children: kD(Mu[DD])
                  }, DD)))]
                })
              }), !TD && (0, sk.jsx)("input", {
                className: "Baf2TermSearch",
                type: "search",
                value: SD,
                placeholder: kD("buildAFactory2Game:terminalSearch"),
                "aria-label": kD("buildAFactory2Game:terminalSearch"),
                onChange: DD => {
                  CD(DD.target.value)
                },
                onKeyDown: DD => {
                  DD.stopPropagation()
                }
              }), (0, sk.jsx)("button", {
                type: "button",
                className: "Baf2TermResort",
                "aria-label": kD("buildAFactory2Game:terminalResort"),
                title: kD("buildAFactory2Game:terminalResort"),
                onClick: () => {
                  ED.resort()
                },
                children: "\u21c5"
              })]
            }), qD && (0, sk.jsxs)("div", {
              className: "Baf2TermRecents",
              children: [(0, sk.jsx)("span", {
                children: kD(Mu.recent)
              }), GD.map((DD => (0, sk.jsx)(Qu, {
                item: DD,
                name: AD(DD),
                amount: ED.amount(DD),
                selected: BD === DD,
                small: !0,
                onPick: XD
              }, DD)))]
            }), (0, sk.jsx)("div", {
              className: "Baf2TermTiles",
              children: HD.length > 0 ? HD.map((DD => (0, sk.jsx)(Qu, {
                item: DD,
                name: AD(DD),
                amount: rD(DD),
                selected: BD === DD,
                onPick: XD
              }, DD))) : (0, sk.jsx)("p", {
                className: "Baf2TermEmpty",
                children: xD
              })
            }), (0, sk.jsxs)("div", {
              className: Im()("Baf2TermActions", {
                Hidden: ND && 0 === HD.length
              }),
              children: [(0, sk.jsx)("span", {
                className: "Baf2TermPicked",
                children: PD ? (0, sk.jsxs)(sk.Fragment, {
                  children: [null !== BD && JD > 0 ? AD(BD) : kD("buildAFactory2Game:terminalVisiting"), (0, sk.jsx)("small", {
                    children: kD("buildAFactory2Game:terminalVisitorNote")
                  })]
                }) : null !== BD ? (0, sk.jsxs)(sk.Fragment, {
                  children: [AD(BD), (0, sk.jsx)("small", {
                    children: kD("buildAFactory2Game:terminalStored", {
                      amount: JD.toLocaleString()
                    })
                  })]
                }) : kD(ND ? "buildAFactory2Game:terminalStorePick" : "buildAFactory2Game:terminalPick")
              }), !PD && LD.map((DD => {
                let [aD, cD] = DD;
                const kD = "fill" === aD ? vT.m : vT.h;
                return (0, sk.jsx)(kD, {
                  className: "Baf2TermTake",
                  disabled: !oD(aD),
                  onClick: () => {
                    (DD => {
                      oD(DD) && mD(null === BD ? ED.putAll() : ND ? ED.put(DD, BD) : ED.take(DD, BD))
                    })(aD)
                  },
                  children: cD
                }, aD)
              }))]
            })]
          })]
        })
      })
    }

    function qu(DD) {
      let {
        kind: ED,
        icon: aD,
        label: cD,
        number: mD,
        preview: kD,
        note: TD,
        tone: vD = null,
        share: nD,
        onExplain: sD
      } = DD;
      return (0, sk.jsxs)("button", {
        type: "button",
        className: Im()("NxLane", ED, {
          Warn: "warn" === vD,
          Danger: "danger" === vD
        }),
        onClick: sD,
        children: [(0, sk.jsxs)("span", {
          className: "NxLaneHead",
          children: [aD, (0, sk.jsx)("span", {
            className: "NxLaneLabel",
            children: cD
          })]
        }), (0, sk.jsxs)("span", {
          className: "NxLaneNum",
          children: [mD, kD && (0, sk.jsxs)("small", {
            className: "NxLanePreview",
            children: [" \u2192 ", kD]
          })]
        }), (0, sk.jsx)("span", {
          className: "NxLaneNote",
          children: TD
        }), void 0 !== nD && (0, sk.jsx)("i", {
          className: "NxLaneFill",
          style: {
            width: 100 * Math.max(0, Math.min(1, nD)) + "%"
          }
        })]
      })
    }

    function Bu(DD) {
      let {
        kind: ED,
        step: aD,
        short: cD,
        planned: mD
      } = DD;
      return (0, sk.jsx)("i", {
        className: Im()("NxPipe", ED, `Step${aD}`, {
          Short: cD,
          Planned: mD
        }),
        "aria-hidden": "true"
      })
    }

    function Ju(DD) {
      let {
        max: ED,
        bands: aD,
        ticks: cD,
        now: mD,
        settle: kD,
        settleTone: TD,
        onExplain: vD
      } = DD;
      const nD = DD => Math.max(0, Math.min(ED, DD)) / ED * 100 + "%";
      let sD = 0;
      return (0, sk.jsxs)("button", {
        type: "button",
        className: "NxGauge",
        onClick: vD,
        children: [(0, sk.jsxs)("span", {
          className: "NxGaugeTrack",
          children: [aD.map((DD => {
            const ED = {
              bottom: nD(sD),
              height: `calc(${nD(DD.upTo)} - ${nD(sD)})`
            };
            return sD = DD.upTo, (0, sk.jsx)("i", {
              className: Im()("NxGaugeBand", DD.kind),
              style: ED
            }, DD.kind)
          })), null !== mD && (0, sk.jsx)("i", {
            className: "NxGaugeNow",
            style: {
              bottom: nD(mD)
            }
          }), void 0 !== kD && null !== kD && (0, sk.jsx)("i", {
            className: Im()("NxGaugeSettle", {
              Bad: "bad" === TD
            }),
            style: {
              bottom: nD(kD)
            }
          })]
        }), (0, sk.jsx)("span", {
          className: "NxGaugeTicks",
          children: cD.map((DD => (0, sk.jsx)("small", {
            style: {
              bottom: nD(DD)
            },
            children: DD
          }, DD)))
        })]
      })
    }

    function Ru(DD) {
      const [ED, aD] = (0, cD.useState)(null), [mD, kD] = (0, cD.useState)((() => {
        try {
          return null === window.localStorage.getItem(DD)
        } catch {
          return !1
        }
      })), TD = (0, cD.useRef)(null);
      (0, cD.useEffect)((() => () => {
        null !== TD.current && clearTimeout(TD.current)
      }), []);
      const vD = (0, cD.useCallback)((ED => {
          aD(ED), kD(!1);
          try {
            window.localStorage.setItem(DD, "1")
          } catch {}
          null !== TD.current && clearTimeout(TD.current), TD.current = setTimeout((() => {
            TD.current = null, aD(null)
          }), 5e3)
        }), [DD]),
        nD = (0, cD.useCallback)(((ED, aD) => {
          const cD = `${DD}:${ED}`;
          try {
            if (null !== window.localStorage.getItem(cD)) return;
            window.localStorage.setItem(cD, "1")
          } catch {
            return
          }
          vD(aD)
        }), [vD, DD]);
      return {
        explained: ED,
        hinting: mD,
        explain: vD,
        explainOnce: nD
      }
    }

    function Xu(DD) {
      let {
        text: ED,
        tone: aD,
        explained: cD
      } = DD;
      return (0, sk.jsxs)("p", {
        className: Im()("NxStatus", null === cD ? aD : "Explain"),
        "aria-live": "polite",
        children: [null !== cD && (0, sk.jsx)("b", {
          className: "NxStatusWhy",
          children: "?"
        }), null !== cD && void 0 !== cD ? cD : ED]
      })
    }
    const ou = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];

    function Lu(DD, ED) {
      const aD = Number(DD[ED]);
      return 1 === aD || 2 === aD || 3 === aD ? aD : 0
    }

    function xu(DD) {
      return !!an("reactor", DD.baf2RxNeed) || void 0 !== DD.baf2RxLayout && DD.baf2RxNeed.some((DD => {
        let [ED, aD] = DD;
        return aD > 0 && ou.includes(ED)
      }))
    }
    const iu = "buildAFactory2Game:";

    function zu(DD) {
      let {
        status: ED,
        store: aD,
        busy: cD
      } = DD;
      const {
        t: mD
      } = (0, Cm.H)();
      return function(DD) {
        return 0 !== (DD.baf2RxFlags & RD) && (!DD.baf2RxFormed || void 0 !== DD.baf2RxLayout)
      }(ED) ? (0, sk.jsx)(vT.m, {
        disabled: !xu(ED) || cD,
        onClick: () => {
          aD.tap("fill", (() => {
            aD.send("fill")
          }))
        },
        children: mD(void 0 !== ED.baf2RxLayout ? `${iu}rxFillLayout` : `${iu}rxFill`)
      }) : null
    }

    function fu(DD) {
      let {
        status: ED,
        store: aD,
        readOnly: mD,
        bare: kD = !1
      } = DD;
      const {
        t: TD
      } = (0, Cm.H)(), vD = ED.baf2RxLayout, [nD, sD, ID] = ED.baf2RxDims, uD = (0, cD.useMemo)((() => {
        if (void 0 === vD) return 0;
        const DD = Uint8Array.from(vD, ((DD, ED) => Lu(vD, ED)));
        return qv([nD - 2, sD - 2, ID - 2], DD).max
      }), [vD, nD, sD, ID]);
      return void 0 === vD ? null : (0, sk.jsxs)("div", {
        className: "Baf2RxRow",
        children: [!kD && (0, sk.jsx)("span", {
          className: "Baf2RxHint",
          children: TD(`${iu}rxLayoutLine`, {
            amount: sn(uD)
          })
        }), !mD && (0, sk.jsx)(vT.h, {
          onClick: () => {
            aD.send("layout", 0)
          },
          children: TD(`${iu}rxLayoutHide`)
        })]
      })
    }
    const lu = "buildAFactory2Game:",
      hu = {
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

    function Yu(DD) {
      let {
        id: ED,
        title: aD,
        body: cD,
        bodyParams: mD,
        yes: kD,
        cancel: TD,
        confirm: vD
      } = DD;
      const {
        t: nD
      } = (0, Cm.H)();
      return (0, sk.jsxs)("div", {
        className: "Baf2RxConfirm",
        role: "alertdialog",
        "aria-labelledby": ED,
        children: [(0, sk.jsx)("h3", {
          id: ED,
          children: nD(aD)
        }), (0, sk.jsx)("p", {
          children: nD(cD, mD)
        }), (0, sk.jsxs)("div", {
          className: "Baf2RxActions",
          children: [(0, sk.jsx)(vT.i, {
            onClick: TD,
            children: nD(`${lu}rxCancel`)
          }), (0, sk.jsx)(vT.R, {
            onClick: vD,
            children: nD(kD)
          })]
        })]
      })
    }

    function Uu(DD) {
      const [ED, aD] = (0, cD.useState)((() => DD.get()));
      return (0, cD.useEffect)((() => (aD(DD.get()), DD.subscribe((() => {
        aD(DD.get())
      })))), [DD]), ED
    }

    function pu(DD) {
      let {
        kind: ED,
        cap: aD,
        busy: mD = !1,
        whyNot: kD = null,
        apart: TD
      } = DD;
      const {
        t: vD
      } = (0, Cm.H)(), [nD, sD] = (0, cD.useState)(!1), ID = null !== kD, uD = (0, cD.useRef)(null);
      if ((0, cD.useEffect)((() => {
          ID && sD(!1)
        }), [ID]), (0, cD.useLayoutEffect)((() => {
          var DD;
          const ED = null === (DD = uD.current) || void 0 === DD ? void 0 : DD.firstElementChild;
          ID ? null === ED || void 0 === ED || ED.setAttribute("aria-disabled", "true") : mD || null === ED || void 0 === ED || ED.removeAttribute("aria-disabled")
        })), !nD || ID) return (0, sk.jsx)("span", {
        ref: uD,
        className: "Baf2RxApartWrap",
        children: (0, sk.jsx)(vT.i, {
          disabled: mD,
          className: Im()({
            Baf2RxNotYet: ID
          }),
          onClick: () => {
            kD ? kD() : sD(!0)
          },
          children: vD(`${lu}rxApart`)
        })
      });
      const yD = "battery" === ED,
        SD = void 0 === aD ? `${lu}batApartConfirmBodyPlan` : `${lu}batApartConfirmBody`;
      return (0, sk.jsx)(Yu, {
        id: `baf2ApartTitle_${ED}`,
        title: yD ? `${lu}batApartConfirmTitle` : `${lu}rxApartConfirmTitle`,
        body: yD ? SD : `${lu}rxApartConfirmBody`,
        bodyParams: void 0 === aD ? void 0 : {
          cap: aD
        },
        yes: `${lu}rxApart`,
        cancel: () => {
          sD(!1)
        },
        confirm: () => {
          sD(!1), TD()
        }
      })
    }

    function gu(DD) {
      let {
        mood: ED,
        big: aD
      } = DD;
      const cD = hu[ED],
        mD = [];
      return cD.rows.forEach(((DD, ED) => {
        for (let aD = 0; aD < DD.length; aD++) "." !== DD[aD] && mD.push((0, sk.jsx)("rect", {
          x: aD + 1,
          y: ED + 1,
          width: 1,
          height: 1,
          fill: "w" === DD[aD] ? "#8fd3ff" : cD.colour
        }, `${aD},${ED}`))
      })), (0, sk.jsxs)("svg", {
        className: Im()("Baf2RxFace", {
          Big: aD,
          Alarm: "alarm" === ED
        }),
        viewBox: "0 0 10 10",
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: [(0, sk.jsx)("rect", {
          width: 10,
          height: 10,
          fill: "#2f333a"
        }), (0, sk.jsx)("rect", {
          x: 1,
          y: 1,
          width: 8,
          height: 8,
          fill: "#14161b"
        }), mD]
      })
    }

    function Zu(DD) {
      return mk(DD, "+").replace("+", "")
    }

    function Ou(DD) {
      let {
        kind: ED,
        dims: aD,
        cap: cD,
        disabled: mD,
        compact: kD,
        resize: TD
      } = DD;
      const {
        t: vD
      } = (0, Cm.H)(), {
        min: nD,
        max: sD
      } = Ka(ED), ID = Math.min(cD, sD), uD = [`${lu}rxWide`, `${lu}rxTall`, `${lu}rxDeep`], yD = {
        w: String(aD[0]),
        h: String(aD[1]),
        d: String(aD[2]),
        blocks: String(nn(ED, aD))
      };
      return (0, sk.jsxs)("div", {
        className: "Baf2RxSteppersWrap",
        children: [(0, sk.jsx)("div", {
          className: "Baf2RxSteppers",
          children: aD.map(((DD, ED) => {
            const kD = cD => {
                const mD = [aD[0], aD[1], aD[2]];
                mD[ED] = DD + cD, TD(mD)
              },
              yD = DD >= ID;
            return (0, sk.jsxs)("div", {
              className: "Baf2RxStepper",
              children: [(0, sk.jsx)("button", {
                type: "button",
                "aria-label": vD(`${lu}rxSmaller`),
                disabled: mD || DD <= nD,
                onClick: () => {
                  kD(-1)
                },
                children: "\u2212"
              }), (0, sk.jsxs)("div", {
                className: "Baf2RxStepperValue",
                children: [DD, (0, sk.jsx)("small", {
                  children: vD(uD[ED])
                })]
              }), (0, sk.jsx)("button", {
                type: "button",
                "aria-label": vD(`${lu}rxBigger`),
                disabled: mD || yD,
                onClick: () => {
                  kD(1)
                },
                children: yD && cD < sD ? "\ud83d\udd12" : "+"
              })]
            }, uD[ED])
          }))
        }), !kD && (0, sk.jsx)("span", {
          className: "Baf2RxHint",
          children: "reactor" === ED ? vD(`${lu}rxSizeLine`, {
            ...yD,
            water: String(vn(aD))
          }) : vD(`${lu}batSizeLine`, yD)
        })]
      })
    }

    function du(DD) {
      let {
        on: ED,
        label: aD,
        disabled: cD,
        locked: mD,
        pending: kD,
        toggle: TD
      } = DD;
      return (0, sk.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": ED,
        disabled: cD,
        "aria-disabled": mD || void 0,
        className: Im()("Baf2RxSwitch", {
          On: ED,
          Locked: mD,
          Pending: kD
        }),
        onClick: TD,
        children: [(0, sk.jsx)("span", {
          className: "Baf2RxKnob"
        }), aD]
      })
    }
    const Dy = "buildAFactory2Game:",
      Ey = .95;

    function ay(DD, ED) {
      return 0 !== (DD.baf2RxFlags & ED)
    }

    function cy(DD) {
      return "cryo" === DD ? kE.n : kE.q
    }

    function my(DD) {
      var ED, aD, cD, mD, kD, TD, vD, nD, sD;
      return DD.baf2RxCryo ? {
        xy: "cryo",
        usePerS: null !== (mD = DD.baf2RxCryoUse) && void 0 !== mD ? mD : 0,
        needPerS: null !== (kD = DD.baf2RxCryoNeed) && void 0 !== kD ? kD : 0,
        inPerS: null !== (TD = DD.baf2RxCryoIn) && void 0 !== TD ? TD : 0,
        stored: null !== (vD = DD.baf2RxCryoStored) && void 0 !== vD ? vD : 0,
        makersShort: null !== (nD = DD.baf2RxMixersShort) && void 0 !== nD ? nD : 0,
        waterBeside: null !== (sD = DD.baf2RxWaterUse) && void 0 !== sD ? sD : 0,
        pct: DD.baf2RxWater
      } : {
        xy: "water",
        usePerS: null !== (ED = DD.baf2RxWaterUse) && void 0 !== ED ? ED : 0,
        needPerS: null !== (aD = DD.baf2RxWaterNeed) && void 0 !== aD ? aD : 0,
        inPerS: DD.baf2RxWaterIn,
        stored: DD.baf2RxWaterStored,
        makersShort: null !== (cD = DD.baf2RxCondensersShort) && void 0 !== cD ? cD : 0,
        waterBeside: 0,
        pct: DD.baf2RxWater
      }
    }

    function ky(DD) {
      const ED = "running" === DD.baf2RxState || "idle" === DD.baf2RxState;
      return DD.baf2RxFormed && DD.baf2RxTarget !== DD.baf2RxThrottle && ED ? Ty(DD, DD.baf2RxTarget) : null
    }

    function Ty(DD, ED) {
      const [aD, cD, mD, , , , kD, , TD] = DD.baf2RxStats, vD = ay(DD, BD), nD = my(DD), sD = nD.pct / 100, {
        gen: ID,
        out: uD,
        load: yD
      } = function(DD, ED, aD, cD) {
        const mD = aD ? Nv : 1,
          kD = Math.min(DD.fuelHeat * mD * Math.max(0, Math.min(1, ED)), DD.size * mD);
        return {
          gen: kD,
          out: kD,
          load: lv(kD, DD.cooling, cD)
        }
      }({
        fuelHeat: aD,
        cooling: cD,
        size: mD
      }, ED / 100, vD, sD), SD = Yv(kD || rv(...DD.baf2RxDims)), CD = DD.baf2RxHeat, FD = Math.abs(yD - CD), jD = function(DD, ED, aD, cD) {
        let mD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : kE.q;
        const kD = aD ? Nv : 1,
          TD = Math.min(DD.fuelHeat * kD * ED / 100, DD.size * kD),
          vD = TD,
          nD = DD.fuelHeat * kD,
          sD = DD.cooling * fv(cD.pct / 100),
          ID = nD > 0 && sD < DD.size * kD ? Math.floor(100 * sD / nD) : 100,
          uD = TD * mD - cD.inPerS;
        return {
          out: vD,
          hotAbove: ID >= 100 ? null : Math.max(0, ID),
          waterSecs: cD.pct >= 100 && uD > 1e-6 ? Math.max(0, cD.stored) / uD : null
        }
      }({
        fuelHeat: aD,
        cooling: cD,
        size: mD
      }, ED, vD, {
        pct: nD.pct,
        inPerS: nD.inPerS,
        stored: nD.stored
      }, cy(nD.xy));
      return {
        pct: ED,
        out: uD,
        coolPerS: ID * cy(nD.xy),
        pelletsPerMin: TD > 0 ? uD / TD * 60 : 0,
        settle: yD,
        settleS: FD > 2 ? SD * Math.log(FD / 2) : 0,
        overheatS: yD > 100 && CD < 100 ? SD * Math.log((yD - CD) / (yD - 100)) : null,
        hotAbove: jD.hotAbove,
        coolantSecs: jD.waterSecs
      }
    }

    function vy(DD) {
      return DD.baf2RxThrottle <= 0 && "running" !== DD.baf2RxState ? 0 : Ty(DD, DD.baf2RxTarget).pelletsPerMin / 60
    }

    function ny(DD, ED) {
      if (DD <= 0 || ED <= 0) return 0;
      const aD = DD / ED;
      return aD < .25 ? 1 : aD < .5 ? 2 : aD < .8 ? 3 : 4
    }

    function sy(DD, ED) {
      const aD = {};
      for (const [cD, mD] of Object.entries(ED.params)) aD[cD] = "time" === cD ? vk(DD, mD) : "amount" === cD ? sn(mD) : String(Math.round(mD));
      return DD(ED.key, aD)
    }

    function Iy(DD, ED) {
      return {
        key: `${Dy}${DD}`,
        params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tone: ED
      }
    }

    function uy(DD) {
      var ED;
      const aD = ay(DD, BD),
        cD = "running" === DD.baf2RxState,
        mD = Zv(DD),
        kD = DD.baf2RxHeat;
      var TD;
      if (cD && kD > Av) return {
        key: null !== (TD = mD.fix) && void 0 !== TD ? TD : `${Dy}rxFix_tooHot`,
        params: {},
        tone: "bad"
      };
      const vD = cD ? Ty(DD, DD.baf2RxTarget).coolantSecs : null,
        nD = "cryo" === my(DD).xy;
      if (null !== vD && vD >= 1 && vD <= 30) return Iy(nD ? "rxWarnCryo" : "rxWarnWater", "bad");
      const sD = Hv(rv(...DD.baf2RxDims)).waste,
        ID = cD ? cn(DD, sD, vy(DD)).fullInS : null;
      if (null !== ID && ID <= 120 && DD.baf2RxWaste >= .5 * sD) return Iy("rxWarnWaste", "warn");
      if (null !== vD && vD >= 1) return Iy(nD ? "rxThrottleCryoOut" : "rxThrottleWaterOut", "warn", {
        time: vD
      });
      const uD = "noWater" === DD.baf2RxState && kD > Av;
      if (DD.baf2RxDamage >= 1 && !uD) return Iy("rxDamagedHeals", "warn", {
        pct: DD.baf2RxDamage
      });
      if (DD.baf2RxCryoCut) return Iy("rxFix_cryoCut", "warn");
      const yD = my(DD);
      if ("noWater" === DD.baf2RxState && "cryo" === yD.xy) return Iy("noWater" === DD.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
      const SD = mD.fix === `${Dy}rxFix_scramCool` || "idle" === DD.baf2RxState && DD.baf2RxTarget <= 0;
      if (SD && DD.baf2RxFuel <= 0) return Iy("rxFix_noFuel", "warn");
      if (SD && DD.baf2RxWaterIn <= 0 && (null !== (ED = DD.baf2RxCryoIn) && void 0 !== ED ? ED : 0) <= 0) return Iy("rxFix_noWater", "warn");
      const CD = mD.fix === `${Dy}rxFix_scramCool` ? dv(DD) : null;
      if (null !== CD) return {
        key: CD.key,
        params: {
          amount: CD.amount
        },
        tone: "info"
      };
      if ("running" !== DD.baf2RxState && "idle" !== DD.baf2RxState && null !== mD.fix) return {
        key: mD.fix,
        params: {},
        tone: "scram" === DD.baf2RxState ? "info" : uD ? "bad" : "warn"
      };
      var FD;
      if ("idle" === DD.baf2RxState && DD.baf2RxTarget <= 0) return {
        key: null !== (FD = mD.fix) && void 0 !== FD ? FD : `${Dy}rxFix_idle`,
        params: {},
        tone: "info"
      };
      const jD = DD.baf2RxCryoStarved;
      if ("cryo" === yD.xy && jD && yD.needPerS > 0 && yD.usePerS < Ey * yD.needPerS) return Iy("noWater" === jD ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
      const VD = "cryo" === yD.xy,
        eD = yD.needPerS > 0 && yD.usePerS < Ey * yD.needPerS;
      if (VD ? eD || yD.makersShort > 0 && yD.pct < 100 : yD.pct < 100) {
        const ED = VD && eD ? Math.floor(100 * yD.usePerS / yD.needPerS) : Math.min(100, yD.pct);
        if (yD.makersShort > 0) {
          return Iy(`${VD?"rxCryoShortLine":"rxWaterShortLine"}${1===yD.makersShort?"One":""}${!VD&&DD.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
            pct: ED,
            count: yD.makersShort
          })
        }
        return Iy(VD ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
          pct: ED
        })
      }
      const bD = function(DD) {
        const [ED, aD, cD] = DD.baf2RxStats, mD = my(DD), kD = hv({
          fuelHeat: ED,
          cooling: aD,
          size: cD
        }, "cryo" === mD.xy ? kE.f : 1, !0);
        return Math.max(0, kD * cy(mD.xy) - mD.inPerS)
      }(DD);
      if (aD && bD > 0) return Iy("cryo" === yD.xy ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
        rate: Math.ceil(bD)
      });
      if (kD >= iv) return Iy("rxHotLine", "warn");
      const WD = Ty(DD, DD.baf2RxTarget);
      var wD;
      if (null !== WD.overheatS) return Iy("rxWillOverheat", "bad", {
        pct: DD.baf2RxTarget,
        time: WD.overheatS,
        safe: null !== (wD = WD.hotAbove) && void 0 !== wD ? wD : 100
      });
      if (Math.abs(WD.settle - kD) >= 3) return Iy("rxSettling", "info", {
        pct: DD.baf2RxTarget,
        heat: Math.round(WD.settle),
        time: WD.settleS
      });
      const MD = dv(DD);
      if (null !== MD) return {
        key: MD.key,
        params: {
          amount: MD.amount
        },
        tone: "info"
      };
      const AD = function(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return null !== ED && ("running" !== ED || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === DD.rods ? `${Uv}rxLimitNoRods` : `${Uv}rxLimit_${xv(DD)}`
      }({
        rods: DD.baf2RxStats[3],
        ...Ov(DD)
      }, DD.baf2RxState, DD.baf2RxOut >= Ey * DD.baf2RxMaxNow, !1);
      if (AD === `${Dy}rxLimit_size`) {
        const [ED, , aD, cD] = DD.baf2RxStats, mD = cD > 0 && ED > 0 ? Math.ceil(aD / (ED / cD) - 1e-9) : cD, kD = DD.baf2RxDims.every((DD => DD >= Ka("reactor").max));
        if (mD < cD) return Iy(kD ? "rxLimitSizeRodsMax" : "rxLimitSizeRods", "info", {
          rods: mD,
          have: cD
        });
        if (kD) return Iy("rxLimit_sizeMax", "info")
      }
      return null !== AD ? {
        key: AD,
        params: {},
        tone: "info"
      } : Iy("rxSteady", "ok", {
        pct: DD.baf2RxTarget
      })
    }

    function yy(DD) {
      var ED;
      if (DD.melted) return Iy("rxMeltedBody", "bad");
      if (-1 === DD.bad) return Iy("rxFix_noRoom", "warn");
      if (DD.bad > 0) return Iy(1 === DD.bad ? "rxBadOne" : "rxBad", "warn", {
        count: DD.bad
      });
      if (DD.left > 0) {
        const ED = 1 === DD.left ? "One" : "";
        return Iy(DD.canFill ? `rxPlanLeft${ED}` : `rxPlanLeftNoFill${ED}`, "info", {
          count: DD.left
        })
      }
      if (0 === DD.rods) return Iy("rxLimitNoRods", "warn");
      const aD = null !== (ED = DD.idle) && void 0 !== ED ? ED : 0;
      return aD > 0 ? Iy(1 === aD ? "rxIdleChannelOne" : "rxIdleChannels", "warn", {
        count: aD
      }) : Iy("rxPlanReady", "ok")
    }

    function Sy(DD) {
      return Math.floor(Math.max(0, DD[1] - 1) / 2)
    }

    function Cy(DD) {
      if (DD >= Jv && DD < Rv) {
        const ED = DD - Jv;
        return {
          key: 0 === ED ? `${Dy}rxWhy_rodAlone` : 1 === ED ? `${Dy}rxWhy_rodOne` : `${Dy}rxWhy_rod`,
          params: {
            count: String(ED),
            heat: String(Fv * (1 + jv * ED))
          }
        }
      }
      return DD === Rv ? {
        key: `${Dy}rxWhy_channel`,
        params: {
          amount: String(ev)
        }
      } : DD === Xv ? {
        key: `${Dy}rxWhy_deadChannel`,
        params: {}
      } : DD === ov ? {
        key: `${Dy}rxWhy_graphite`,
        params: {}
      } : {
        key: `${Dy}rxWhy_core`,
        params: {}
      }
    }
    const Fy = "buildAFactory2Game:";

    function jy(DD, ED) {
      return 0 !== (DD.baf2RxFlags & ED)
    }

    function Vy(DD) {
      let {
        status: ED,
        pending: aD,
        store: cD,
        explain: mD
      } = DD;
      const {
        t: kD
      } = (0, Cm.H)(), TD = jy(ED, qD), vD = ED.baf2RxTarget, nD = ED.baf2RxThrottle, sD = function(DD) {
        return {
          press: () => {
            DD.throttlePress()
          },
          drag: ED => {
            DD.throttleDrag(ED)
          },
          release: () => {
            DD.throttleRelease()
          }
        }
      }(cD), ID = null === (uD = Ty(ED, 100).hotAbove) ? {
        amber: 100,
        red: 100
      } : {
        amber: Math.max(0, uD - 10),
        red: uD
      };
      var uD;
      return (0, sk.jsxs)("div", {
        className: Im()("Baf2RxThrottle", {
          Off: TD
        }),
        "data-click-sound": TD ? "on" : void 0,
        onClick: () => {
          TD && mD(`${Fy}rxWhy_startFirst`)
        },
        children: [(0, sk.jsx)("span", {
          className: "HideNarrow",
          children: kD(`${Fy}rxThrottle`)
        }), (0, sk.jsxs)("div", {
          className: "Baf2RxSlider",
          children: [(0, sk.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: vD,
            disabled: TD,
            style: TD ? {
              pointerEvents: "none"
            } : void 0,
            "aria-label": kD(`${Fy}rxThrottle`),
            onPointerDown: () => {
              sD.press();
              const DD = () => {
                window.removeEventListener("pointerup", DD), window.removeEventListener("pointercancel", DD), sD.release()
              };
              window.addEventListener("pointerup", DD), window.addEventListener("pointercancel", DD)
            },
            onKeyUp: sD.release,
            onChange: DD => {
              sD.drag(Number(DD.target.value))
            }
          }), (0, sk.jsx)("i", {
            className: "Baf2RxZones",
            style: {
              background: `linear-gradient(90deg, #4cc46a 0 ${ID.amber}%, #ffb020 ${ID.amber}% ${ID.red}%, #ff3b30 ${ID.red}%)`
            },
            "aria-hidden": "true"
          }), (0, sk.jsx)("i", {
            className: "Baf2RxRodTick",
            style: {
              left: `calc(${nD}% + ${8*(1-nD/50)}px)`
            },
            "aria-hidden": "true"
          })]
        }), (0, sk.jsxs)("b", {
          children: [`${vD}%`, (0, sk.jsx)("i", {
            className: Im()("Baf2RxPendingDot", {
              On: aD
            }),
            "aria-hidden": "true"
          })]
        })]
      })
    }

    function ey(DD) {
      let {
        status: ED
      } = DD;
      const {
        t: aD
      } = (0, Cm.H)(), cD = Ty(ED, ED.baf2RxTarget), mD = my(ED).xy, kD = aD("cryo" === mD ? `${Fy}rxRateCryo` : `${Fy}rxRateWater`, {
        rate: Zu(cD.coolPerS)
      }), TD = aD(`${Fy}rxChain`, {
        pct: String(ED.baf2RxTarget),
        out: sn(cD.out),
        heat: String(Math.round(cD.settle)),
        coolant: kD
      }), vD = null !== cD.coolantSecs ? cD.coolantSecs >= 1 ? aD("cryo" === mD ? `${Fy}rxThrottleCryoOut` : `${Fy}rxThrottleWaterOut`, {
        time: vk(aD, cD.coolantSecs)
      }) : aD("cryo" === mD ? `${Fy}rxThrottleCryoDry` : `${Fy}rxThrottleWaterDry`) : null;
      return (0, sk.jsxs)("p", {
        className: "Baf2RxChain",
        children: [TD, null !== vD ? (0, sk.jsxs)("span", {
          className: "Baf2RxChainWarn",
          children: [" \xb7 ", vD]
        }) : (0, sk.jsxs)("span", {
          children: [" \xb7 ", aD(`${Fy}rxChainPellets`, {
            amount: In(cD.pelletsPerMin)
          })]
        })]
      })
    }

    function by(DD) {
      let {
        view: ED,
        store: aD,
        explain: mD,
        explainOnce: kD
      } = DD;
      const {
        t: TD
      } = (0, Cm.H)(), {
        status: vD
      } = ED, [nD, sD] = (0, cD.useState)(!1), ID = jy(vD, qD), yD = jy(vD, BD), SD = !jy(vD, XD), CD = vD.baf2RxHeat > 100;
      return (0, sk.jsxs)(sk.Fragment, {
        children: [(0, sk.jsxs)("div", {
          className: "Baf2RxCtl",
          children: [(0, sk.jsx)(Vy, {
            status: vD,
            pending: ED.throttlePending,
            store: aD,
            explain: mD
          }), (0, sk.jsx)(du, {
            on: yD,
            label: yD ? TD(`${Fy}rxOdLeft`, {
              time: vk(TD, vD.baf2RxOdLeft)
            }) : TD(`${Fy}rxOverdrive`),
            locked: SD,
            pending: 0 !== (ED.pendingFlags & BD),
            toggle: () => {
              SD ? mD(`${Fy}rxOverdriveTier`, {
                amount: String(uD(13))
              }) : yD ? aD.setFlag(BD, !1) : ED.odConfirmed ? aD.setFlag(BD, !0) : sD(!0)
            }
          }), ID || ED.startGuard ? (0, sk.jsx)(vT.s, {
            disabled: ED.busy.has("start") || ED.startGuard,
            onClick: () => {
              aD.tap("start", (() => {
                aD.setFlag(qD, !1)
              }))
            },
            children: TD(ED.startGuard ? `${Fy}rxStarting` : `${Fy}rxStart`)
          }) : (0, sk.jsx)("span", {
            className: Im()("Baf2RxScram", {
              Pulse: CD
            }),
            children: (0, sk.jsx)(vT.R, {
              onClick: () => {
                aD.shutDown()
              },
              children: TD(`${Fy}rxScram`)
            })
          })]
        }), (0, sk.jsx)(ey, {
          status: vD
        }), nD && (0, sk.jsx)(Yu, {
          id: "baf2RxOdTitle",
          title: `${Fy}rxOdConfirmTitle`,
          body: `${Fy}rxOdConfirmBody`,
          yes: `${Fy}rxOdConfirm`,
          cancel: () => {
            sD(!1)
          },
          confirm: () => {
            sD(!1), aD.tap("odConfirm", (() => {
              aD.confirmOverdrive(), aD.setFlag(BD, !0)
            })), kD(`${Fy}rxWhy_overdrive`)
          }
        })]
      })
    }

    function Wy(DD) {
      let {
        view: ED,
        store: aD,
        keepSize: cD
      } = DD;
      const {
        t: mD
      } = (0, Cm.H)(), {
        status: kD
      } = ED;
      return (0, sk.jsxs)("div", {
        className: "Baf2RxCtl Baf2RxBuild",
        children: [(0, sk.jsx)(Ou, {
          kind: "reactor",
          dims: ED.dims,
          cap: kD.baf2RxSizeCap,
          disabled: !1,
          compact: !0,
          resize: DD => {
            aD.resize(DD)
          }
        }), cD ? (0, sk.jsx)(vT.i, {
          onClick: cD,
          children: mD(`${Fy}rxKeepSize`)
        }) : (0, sk.jsxs)(sk.Fragment, {
          children: [(0, sk.jsx)(du, {
            on: ED.guide,
            label: mD(`${Fy}rxGuide`),
            toggle: () => {
              aD.toggleGuide()
            }
          }), jy(kD, LD) && (0, sk.jsx)(du, {
            on: ED.starter,
            label: mD(`${Fy}rxStarter`),
            toggle: () => {
              aD.toggleStarter()
            }
          }), (0, sk.jsx)(zu, {
            status: kD,
            store: aD,
            busy: ED.busy.has("fill")
          })]
        })]
      })
    }

    function wy(DD) {
      let {
        need: ED,
        kind: aD = "reactor",
        explain: cD
      } = DD;
      const {
        t: mD
      } = (0, Cm.H)(), kD = ED.length <= 3, TD = ED.reduce(((DD, ED) => {
        let [, aD] = ED;
        return DD + aD
      }), 0);
      return (0, sk.jsxs)("div", {
        className: Im()("Baf2RxParts", {
          Compact: !kD
        }),
        "data-click-sound": "on",
        onClick: () => {
          cD("battery" === aD ? `${Fy}batWhy_store` : `${Fy}rxShellHint`)
        },
        children: [TD > 0 && (0, sk.jsx)("span", {
          className: "Baf2RxPartsSize",
          children: 1 === TD ? mD(`${Fy}rxBlocksOne`) : mD(`${Fy}rxBlocks`, {
            blocks: String(TD)
          })
        }), 0 === ED.length ? (0, sk.jsx)("span", {
          className: "Baf2RxShopHave Ok",
          children: mD("battery" === aD ? `${Fy}batPartsDone` : `${Fy}rxShellDone`)
        }) : En(ED).map((DD => {
          let [ED, aD, cD] = DD;
          const TD = function(DD) {
            const ED = Tn[DD];
            if (void 0 === ED) return null;
            const [aD, cD, mD] = mn[ED].colour.map((DD => Math.round(255 * DD)));
            return `rgb(${aD}, ${cD}, ${mD})`
          }(ED);
          return (0, sk.jsxs)("span", {
            className: "Baf2RxChip",
            title: (0, fm.g)(mD, ED),
            children: [(0, sk.jsx)("i", {
              className: "Baf2RxShopSwatch",
              style: null === TD ? {
                visibility: "hidden"
              } : {
                background: TD
              },
              title: mD(`${Fy}rxShopGhost`)
            }), (0, sk.jsx)("span", {
              className: "Baf2PanelIcon Baf2RxShopIcon",
              children: (0, sk.jsx)(jm.e, {
                itemName: ED,
                amount: 0
              })
            }), (0, sk.jsx)("span", {
              className: "Baf2RxChipName",
              children: kD ? `${aD} ${vD=(0,fm.g)(mD,ED),vD.replace(/^(Reactor|Battery) (?=\S)/,"")}` : aD
            }), cD >= aD ? (0, sk.jsx)("span", {
              className: "Baf2RxShopHave Ok",
              children: "\u2713"
            }) : (0, sk.jsx)("span", {
              className: "Baf2RxShopHave Short",
              children: kD ? mD(`${Fy}rxShopShort`, {
                count: String(aD - cD)
              }) : "\u2212" + (aD - cD)
            })]
          }, ED);
          var vD
        }))]
      })
    }
    const My = "buildAFactory2Game:";

    function Ay(DD) {
      var ED, aD, mD, kD, TD, vD, nD;
      let {
        store: sD,
        close: ID
      } = DD;
      const {
        t: uD
      } = (0, Cm.H)(), yD = bT(), SD = Uu(sD), {
        explained: CD,
        explain: FD
      } = Ru("baf2RxExplained"), jD = (0, cD.useCallback)(((DD, ED) => {
        FD(uD(DD, ED))
      }), [FD, uD]), VD = null === SD || void 0 === SD ? void 0 : SD.status, eD = !0 === (null === VD || void 0 === VD ? void 0 : VD.baf2BatReadOnly), bD = DD => {
        VD && yD.send(QD, rD(VD.baf2BatAt, DD))
      }, [WD, wD, MD] = null !== (ED = null === SD || void 0 === SD ? void 0 : SD.dims) && void 0 !== ED ? ED : [0, 0, 0], AD = sn(null !== (aD = null === SD || void 0 === SD ? void 0 : SD.capacity) && void 0 !== aD ? aD : 0), PD = !0 === (null === VD || void 0 === VD ? void 0 : VD.baf2BatFormed), ND = null !== (mD = null === VD || void 0 === VD ? void 0 : VD.baf2BatStored) && void 0 !== mD ? mD : 0, GD = Math.max(1, null !== (kD = null === VD || void 0 === VD ? void 0 : VD.baf2BatIslandCap) && void 0 !== kD ? kD : 1), tD = Math.min(100, 100 * ND / GD), KD = null === VD || void 0 === VD ? void 0 : VD.baf2BatNetPerS, HD = function(DD, ED, aD) {
        return aD > 0 && ED >= aD ? "full" : void 0 !== DD && DD >= .05 ? "charging" : void 0 !== DD && DD <= -.05 && ED > 0 ? "draining" : "steady"
      }(KD, ND, null !== (TD = null === VD || void 0 === VD ? void 0 : VD.baf2BatIslandCap) && void 0 !== TD ? TD : 0), qD = null !== (vD = null === VD || void 0 === VD ? void 0 : VD.baf2BatMadePerS) && void 0 !== vD ? vD : 0, BD = null !== (nD = null === VD || void 0 === VD ? void 0 : VD.baf2BatUsedPerS) && void 0 !== nD ? nD : 0;
      let JD, RD = {},
        XD = "info";
      if (VD)
        if (PD) "charging" === HD ? (JD = `${My}batLine_charging`, RD = {
          time: vk(uD, (GD - ND) / Math.max(.05, null !== KD && void 0 !== KD ? KD : 0))
        }, XD = "ok") : "draining" === HD ? (JD = `${My}batLine_draining`, RD = {
          time: vk(uD, ND / Math.max(.05, -(null !== KD && void 0 !== KD ? KD : 0)))
        }, XD = "warn") : JD = "full" === HD ? `${My}batLine_full` : ND <= 0 && BD > 0 ? `${My}batLine_empty` : `${My}batLine_steady`;
        else {
          var oD;
          const DD = yy({
            left: VD.baf2BatNeed.reduce(((DD, ED) => {
              let [, aD] = ED;
              return DD + aD
            }), 0),
            bad: VD.baf2BatBad,
            rods: 1,
            canFill: !0 === VD.baf2BatCanFill,
            melted: !1
          });
          JD = DD.key, RD = {
            count: String(null !== (oD = DD.params.count) && void 0 !== oD ? oD : 0)
          }, XD = DD.tone
        }
      else JD = `${My}batLine_steady`;
      const LD = Math.max(qD, BD, 1);
      return (0, sk.jsx)(TT.c, {
        close: ID,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, sk.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel Baf2BatPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2BatTitle",
          children: [(0, sk.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, sk.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, sk.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, sk.jsx)(jm.e, {
                  itemName: "Battery Cell",
                  amount: 0
                })
              }), (0, sk.jsxs)("div", {
                children: [(0, sk.jsx)("h2", {
                  id: "baf2BatTitle",
                  children: uD(`${My}batTitle`)
                }), VD && (0, sk.jsxs)("p", {
                  className: Im()("Baf2RxSubtitle", {
                    good: PD && "charging" === HD,
                    warn: PD && "draining" === HD
                  }),
                  children: [WD, "\xd7", wD, "\xd7", MD, " \xb7 ", uD(PD ? `${My}batState_${HD}` : `${My}rxSubPlanShort`)]
                })]
              })]
            }), (0, sk.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [VD && !eD && (0, sk.jsx)(pu, {
                kind: "battery",
                cap: PD ? AD : void 0,
                busy: null === SD || void 0 === SD ? void 0 : SD.busy.has("apart"),
                apart: () => {
                  sD.tap("apart", (() => {
                    bD("apart")
                  }))
                }
              }), (0, sk.jsx)(vT.l, {
                onClick: ID
              })]
            })]
          }), SD && VD && (0, sk.jsxs)("div", {
            className: "Baf2RxBody",
            children: [(0, sk.jsxs)("div", {
              className: Im()("Baf2RxFlow Baf2BatFlow", {
                Plan: !PD
              }),
              children: [(0, sk.jsx)(qu, {
                kind: "Power",
                label: uD(`${My}batMade`),
                number: PD ? `\u26a1 ${sn(qD)}/s` : "\u2014",
                note: uD(`${My}batMadeNote`),
                share: PD ? qD / LD : void 0,
                onExplain: () => {
                  jD(`${My}batWhy_made`)
                }
              }), (0, sk.jsx)(Bu, {
                kind: "Power",
                step: PD ? ny(qD, LD) : 0,
                planned: !PD
              }), (0, sk.jsxs)("div", {
                className: "Baf2RxCore Baf2BatCore",
                "data-click-sound": "on",
                onClick: () => {
                  jD(`${My}batWhy_store`)
                },
                children: [(0, sk.jsx)(Ju, {
                  max: 100,
                  bands: [{
                    upTo: PD ? tD : 0,
                    kind: "Store"
                  }, {
                    upTo: 100,
                    kind: "Empty"
                  }],
                  ticks: [],
                  now: null
                }), (0, sk.jsxs)("span", {
                  className: "Baf2BatText",
                  children: [(0, sk.jsx)("b", {
                    className: "Baf2BatStored",
                    children: PD ? uD(`${My}batStoredOf`, {
                      amount: sn(ND),
                      cap: sn(VD.baf2BatIslandCap)
                    }) : uD(`${My}batWillHold`, {
                      cap: AD
                    })
                  }), (0, sk.jsx)("span", {
                    children: uD(`${My}batAdds`, {
                      cap: AD
                    })
                  }), PD && (0, sk.jsx)("small", {
                    children: uD(`${My}batBreakNote`, {
                      cap: AD
                    })
                  })]
                })]
              }), (0, sk.jsx)(Bu, {
                kind: "Power",
                step: PD ? ny(BD, LD) : 0,
                planned: !PD
              }), (0, sk.jsx)(qu, {
                kind: "Power",
                label: uD(`${My}batUsed`),
                number: PD ? `\u26a1 ${sn(BD)}/s` : "\u2014",
                note: uD(`${My}batUsedNote`),
                share: PD ? BD / LD : void 0,
                onExplain: () => {
                  jD(`${My}batWhy_used`)
                }
              })]
            }), (0, sk.jsx)(Xu, {
              text: uD(JD, RD),
              tone: XD,
              explained: CD
            }), eD ? (0, sk.jsx)("p", {
              className: "Baf2RxHint Baf2RxNotYours",
              children: uD(`${My}rxNotYours`)
            }) : !PD && (0, sk.jsxs)(sk.Fragment, {
              children: [(0, sk.jsxs)("div", {
                className: "Baf2RxCtl Baf2RxBuild",
                children: [(0, sk.jsx)(Ou, {
                  kind: "battery",
                  dims: SD.dims,
                  cap: VD.baf2BatSizeCap,
                  disabled: !1,
                  compact: !0,
                  resize: DD => {
                    sD.resize(DD)
                  }
                }), (0, sk.jsx)(du, {
                  on: SD.guide,
                  label: uD(`${My}rxGuide`),
                  toggle: () => {
                    sD.toggleGuide()
                  }
                }), VD.baf2BatCanFill && (0, sk.jsx)(vT.m, {
                  disabled: !an("battery", VD.baf2BatNeed) || SD.busy.has("fill"),
                  onClick: () => {
                    sD.tap("fill", (() => {
                      bD("fill")
                    }))
                  },
                  children: uD(`${My}rxFill`)
                })]
              }), (0, sk.jsx)(wy, {
                need: VD.baf2BatNeed,
                kind: "battery",
                explain: jD
              })]
            })]
          })]
        })
      })
    }
    const Py = "buildAFactory2Game:",
      Ny = ["#4d7a12", "#6a9e1a", "#8cc42a", "#acdf3c", "#d2ff63"];

    function Gy(DD, ED) {
      return DD === Bv ? null : ED ? "#4a4440" : DD < Rv ? Ny[DD - Jv] : DD === Rv ? "#3fd0f0" : DD === Xv ? "#2c3e4c" : "#55585e"
    }

    function ty(DD) {
      let {
        inner: ED,
        looks: aD,
        layer: cD,
        setLayer: mD,
        glow: kD,
        melted: TD,
        explain: vD
      } = DD;
      const {
        t: nD
      } = (0, Cm.H)(), [sD, ID, uD] = ED, yD = Math.max(0, Math.min(ID - 1, cD)), SD = [];
      for (let FD = 0; FD < uD; FD++)
        for (let DD = 0; DD < sD; DD++) {
          var CD;
          const ED = null !== (CD = aD[(yD * uD + FD) * sD + DD]) && void 0 !== CD ? CD : Bv,
            cD = Gy(ED, TD),
            mD = ED >= Jv && ED < Rv;
          SD.push(null === cD ? (0, sk.jsx)("circle", {
            cx: DD + .5,
            cy: FD + .5,
            r: .08,
            className: "Baf2RxMapAir"
          }, `${DD},${FD}`) : (0, sk.jsx)("rect", {
            x: DD + .06,
            y: FD + .06,
            width: .88,
            height: .88,
            fill: cD,
            opacity: mD && !TD ? .5 + .5 * kD : 1,
            "data-click-sound": "on",
            onClick: DD => {
              DD.stopPropagation();
              const aD = Cy(ED);
              vD(aD.key, aD.params)
            }
          }, `${DD},${FD}`))
        }
      return (0, sk.jsxs)("div", {
        className: "Baf2RxMap",
        children: [(0, sk.jsx)("svg", {
          className: Im()("Baf2RxMapGrid", {
            Melted: TD
          }),
          "data-click-sound": "on",
          viewBox: `0 0 ${Math.max(1,sD)} ${Math.max(1,uD)}`,
          shapeRendering: "crispEdges",
          role: "img",
          "aria-label": nD(`${Py}rxWhy_core`),
          onClick: () => {
            vD(`${Py}rxWhy_core`, {})
          },
          children: SD
        }), ID > 1 && (0, sk.jsxs)("div", {
          className: "Baf2RxLayers",
          children: [(0, sk.jsx)("button", {
            type: "button",
            "aria-label": nD(`${Py}rxLayerDown`),
            disabled: yD <= 0,
            onClick: () => {
              mD(yD - 1)
            },
            children: "\u25bc"
          }), (0, sk.jsxs)("span", {
            children: [(0, sk.jsx)("span", {
              className: "HideNarrow",
              children: nD(`${Py}rxLayer`, {
                n: String(yD + 1),
                of: String(ID)
              })
            }), (0, sk.jsx)("span", {
              className: "ShowNarrow",
              children: nD(`${Py}rxLayerShort`, {
                n: String(yD + 1),
                of: String(ID)
              })
            })]
          }), (0, sk.jsx)("button", {
            type: "button",
            "aria-label": nD(`${Py}rxLayerUp`),
            disabled: yD >= ID - 1,
            onClick: () => {
              mD(yD + 1)
            },
            children: "\u25b2"
          })]
        })]
      })
    }
    const Ky = "buildAFactory2Game:",
      Hy = [{
        upTo: 50,
        kind: "cold"
      }, {
        upTo: Pv,
        kind: "warm"
      }, {
        upTo: 100,
        kind: "hot"
      }, {
        upTo: gv,
        kind: "red"
      }],
      Qy = [50, Pv, 100];

    function ry(DD) {
      let {
        stats: ED,
        t: aD,
        explain: cD
      } = DD;
      const mD = xv(ED),
        kD = Math.max(1, ED.fuelHeat, ED.cooling, ED.size),
        TD = [
          ["fuel", `${Ky}rxBarRods`, ED.fuelHeat],
          ["cooling", `${Ky}rxBarCooling`, ED.cooling],
          ["size", `${Ky}rxBarSize`, ED.size]
        ];
      return (0, sk.jsxs)("button", {
        type: "button",
        className: "Baf2RxMost",
        onClick: () => {
          cD(`${Ky}rxWhy_bars`)
        },
        children: [(0, sk.jsx)("span", {
          className: "Baf2RxMostLine",
          children: aD(`${Ky}rxMost`, {
            amount: sn(Math.min(ED.fuelHeat, ED.cooling, ED.size))
          })
        }), (0, sk.jsx)("span", {
          className: "Baf2RxMostBars",
          children: TD.map((DD => {
            let [ED, cD, TD] = DD;
            return (0, sk.jsxs)("span", {
              className: Im()("Baf2RxMostBar", ED, {
                Low: ED === mD
              }),
              children: [(0, sk.jsx)("small", {
                children: aD(cD)
              }), (0, sk.jsx)("i", {
                children: (0, sk.jsx)("b", {
                  style: {
                    width: 100 * TD / kD + "%"
                  }
                })
              })]
            }, ED)
          }))
        })]
      })
    }

    function qy(DD) {
      var ED;
      let {
        view: aD,
        heat: mD,
        settle: kD,
        settleLine: TD,
        settleBad: vD,
        explain: nD
      } = DD;
      const {
        t: sD
      } = (0, Cm.H)(), {
        status: ID
      } = aD, uD = ID.baf2RxAt.join(","), [yD, SD] = (0, cD.useState)((() => Sy(aD.inner)));
      (0, cD.useEffect)((() => {
        SD(Sy(aD.inner))
      }), [uD, aD.inner[1]]);
      const CD = null !== (ED = aD.plan) && void 0 !== ED ? ED : Ov(ID),
        FD = aD.plan ? aD.plan.powerPerUnit : ID.baf2RxStats[8],
        jD = null === mD ? null : "alarm" === (VD = pv(ID)) ? "red" : "hot" === VD ? "hot" : "warm" === VD ? "warm" : "cold";
      var VD;
      const eD = !ID.baf2RxFormed && function(DD, ED) {
          return 0 !== (DD.baf2RxFlags & ED)
        }(ID, JD),
        bD = ID.baf2RxDamage,
        WD = ID.baf2RxDamageTrend;
      return (0, sk.jsxs)("div", {
        className: Im()("Baf2RxCore", null !== jD && void 0 !== jD ? jD : "plan"),
        children: [(0, sk.jsxs)("div", {
          className: "Baf2RxCoreTop",
          children: [(0, sk.jsx)(ty, {
            inner: aD.inner,
            looks: aD.looks,
            layer: yD,
            setLayer: SD,
            glow: ID.baf2RxFormed ? ID.baf2RxThrottle / 100 : 1,
            melted: eD,
            explain: nD
          }), (0, sk.jsxs)("button", {
            type: "button",
            className: "Baf2RxHeatText",
            onClick: () => {
              nD(`${Ky}rxWhy_heat`)
            },
            children: [null !== mD ? (0, sk.jsxs)(sk.Fragment, {
              children: [(0, sk.jsx)("b", {
                children: sD(`${Ky}rxHeatPct`, {
                  pct: String(mD)
                })
              }), (0, sk.jsx)("span", {
                className: Im()("Baf2RxBand", jD),
                children: sD(`${Ky}rxBand_${jD}`)
              })]
            }) : (0, sk.jsx)("b", {
              children: sD(`${Ky}rxHeat`)
            }), null !== TD && (0, sk.jsx)("span", {
              className: Im()("Baf2RxSettle", {
                Bad: vD
              }),
              children: TD
            }), bD >= 1 && (0, sk.jsxs)("span", {
              className: Im()("Baf2RxDamage", WD),
              children: [sD(`${Ky}rxDamageLine`, {
                pct: String(bD)
              }), " \xb7 ", sD(`${Ky}rxDamage_${WD}`), (0, sk.jsx)("i", {
                children: (0, sk.jsx)("b", {
                  style: {
                    width: `${Math.min(100,bD)}%`
                  }
                })
              })]
            })]
          }), (0, sk.jsx)(Ju, {
            max: gv,
            bands: Hy,
            ticks: Qy,
            now: mD,
            settle: kD,
            settleTone: vD ? "bad" : null,
            onExplain: () => {
              nD(`${Ky}rxWhy_heat`)
            }
          })]
        }), (0, sk.jsx)(ry, {
          stats: CD,
          t: sD,
          explain: nD
        }), FD > 0 && (0, sk.jsx)("button", {
          type: "button",
          className: "Baf2RxPerPellet",
          onClick: () => {
            nD(`${Ky}rxWhy_perPellet`)
          },
          children: sD(`${Ky}rxPerPellet`, {
            amount: sn(FD)
          })
        })]
      })
    }

    function By(DD, ED) {
      var aD;
      if (!DD.baf2RxStore) return {
        note: ED(`${Ky}rxUpTo`, {
          amount: sn(DD.baf2RxMaxNow)
        }),
        share: void 0
      };
      const [cD, mD] = DD.baf2RxStore, kD = mD > 0 ? cD / mD : 0, TD = String(Math.floor(100 * kD)), vD = null !== (aD = DD.baf2RxStoreNetPerS) && void 0 !== aD ? aD : 0, nD = function(DD) {
        var ED, aD;
        const [cD, mD] = null !== (ED = DD.baf2RxStore) && void 0 !== ED ? ED : [0, 0], kD = null !== (aD = DD.baf2RxStoreNetPerS) && void 0 !== aD ? aD : 0;
        return mD > 0 && cD >= mD - 1 ? "running" === DD.baf2RxState ? `${Dy}rxStoreFull` : `${Dy}rxStoreFullOnly` : kD > .05 ? `${Dy}rxStoreLine` : kD < -.05 ? "running" === DD.baf2RxState ? `${Dy}rxStoreUsesMore` : `${Dy}rxStoreDraining` : `${Dy}rxStorePct`
      }(DD);
      return {
        note: ED(nD, nD === `${Ky}rxStoreLine` ? {
          pct: TD,
          time: vk(ED, (mD - cD) / vD)
        } : {
          pct: TD
        }),
        share: kD
      }
    }

    function Jy(DD) {
      let {
        view: ED,
        explain: aD,
        preview: cD
      } = DD;
      const {
        t: mD
      } = (0, Cm.H)(), {
        status: kD
      } = ED, TD = Hv(rv(...ED.dims)), vD = vy(kD), nD = Math.min(Math.round(kD.baf2RxFuel), TD.fuel), sD = "running" === kD.baf2RxState, ID = sD ? ny(kD.baf2RxOut, kD.baf2RxMaxNow) : 0, uD = function(DD, ED, aD) {
        const cD = my(DD),
          mD = "cryo" === cD.xy,
          kD = aD ? aD.coolantSecs : cD.pct >= 100 && DD.baf2RxOut >= 1 ? Ty(DD, DD.baf2RxThrottle).coolantSecs : null;
        let TD, vD = !1;
        if (cD.pct < 100) {
          const aD = 1 === cD.makersShort,
            kD = !mD && DD.baf2RxCryoOpen ? "OrCryo" : "";
          TD = cD.makersShort > 0 ? ED(mD ? `${Ky}rxCryoAddMixer${aD?"":"s"}` : `${Ky}rxWaterAddCondenser${aD?"":"s"}${kD}`, {
            count: String(cD.makersShort)
          }) : ED(`${Ky}rxWaterNeeds`, {
            rate: Zu(cD.needPerS)
          })
        } else if (null !== kD) TD = ED(`${Ky}rxWaterRunsOut`, {
          time: vk(ED, kD)
        });
        else if (cD.waterBeside > 0) TD = ED(`${Ky}rxCryoPlusWater`, {
          rate: Zu(cD.waterBeside)
        });
        else {
          const DD = function(DD) {
            return DD.inPerS <= 0 ? "rxWaterNoSupply" : DD.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
          }(cD);
          vD = "rxWaterNoSupply" === DD, TD = ED(`${Ky}${DD}`, {
            amount: sn(cD.stored)
          })
        }
        return {
          kind: mD ? "Cryo" : "Water",
          label: ED(mD ? `${Ky}rxCryo` : `${Ky}rxWater`),
          number: `${Zu(cD.usePerS)}/s`,
          preview: aD ? `${Zu(aD.coolPerS)}/s` : null,
          note: TD,
          tone: "noWater" === DD.baf2RxState ? "danger" : vD ? "warn" : (nD = cD.pct, sD = kD, nD < 100 ? "danger" : null === sD ? null : sD < 300 ? "danger" : "warn"),
          share: cD.pct / 100,
          why: mD ? `${Ky}rxWhy_cryo` : `${Ky}rxWhy_water`,
          short: cD.pct < 100
        };
        var nD, sD
      }(kD, mD, cD), yD = cn(kD, TD.waste, vD), SD = By(kD, mD), CD = Ty(kD, kD.baf2RxTarget), FD = sD && Math.abs(CD.settle - kD.baf2RxHeat) >= 3, jD = cD ? cD.pelletsPerMin / 60 : null;
      return (0, sk.jsxs)("div", {
        className: "Baf2RxFlow",
        children: [(0, sk.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, sk.jsx)(qu, {
            kind: "Fuel",
            label: mD(`${Ky}rxFuel`),
            number: String(nD),
            preview: null !== jD && jD > 0 && kD.baf2RxFuel > 0 ? vk(mD, kD.baf2RxFuel / jD) : null,
            note: kD.baf2RxFuel <= 0 ? mD(`${Ky}rxFuelEmpty`) : vD > 0 ? mD(`${Ky}rxFuelLeft`, {
              time: vk(mD, kD.baf2RxFuel / vD)
            }) : mD(1 === nD ? `${Ky}rxFuelPellet` : `${Ky}rxFuelPellets`),
            tone: "noFuel" === kD.baf2RxState ? "danger" : kD.baf2RxFuel < 2 ? "warn" : null,
            share: kD.baf2RxFuel / TD.fuel,
            onExplain: () => {
              aD(`${Ky}rxWhy_fuel`)
            }
          }), (0, sk.jsx)(qu, {
            kind: uD.kind,
            label: uD.label,
            number: uD.number,
            preview: uD.preview,
            note: uD.note,
            tone: uD.tone,
            share: uD.share,
            onExplain: () => {
              aD(uD.why)
            }
          })]
        }), (0, sk.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, sk.jsx)(Bu, {
            kind: "Fuel",
            step: ID,
            short: "noFuel" === kD.baf2RxState
          }), (0, sk.jsx)(Bu, {
            kind: uD.kind,
            step: ID,
            short: uD.short || "noWater" === kD.baf2RxState
          })]
        }), (0, sk.jsx)(qy, {
          view: ED,
          heat: kD.baf2RxHeat,
          settle: Math.min(gv, CD.settle),
          settleLine: FD ? mD(`${Ky}rxHeatSettles`, {
            pct: String(Math.round(CD.settle)),
            time: vk(mD, CD.settleS)
          }) : null,
          settleBad: CD.settle > 100,
          explain: aD
        }), (0, sk.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, sk.jsx)(Bu, {
            kind: "Power",
            step: ID
          }), (0, sk.jsx)(Bu, {
            kind: "Waste",
            step: sD && kD.baf2RxFuel - kD.baf2RxPu > 0 ? ID : 0,
            short: yD.full
          })]
        }), (0, sk.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, sk.jsx)(qu, {
            kind: "Power",
            label: mD(`${Ky}rxPowerOut`),
            number: `\u26a1 ${sn(kD.baf2RxOut)}/s`,
            preview: cD ? sn(cD.out) : null,
            note: SD.note,
            share: SD.share,
            onExplain: () => {
              aD(`${Ky}rxWhy_power`)
            }
          }), (0, sk.jsx)(qu, {
            kind: "Waste",
            label: mD(`${Ky}rxWaste`),
            number: `${Math.floor(kD.baf2RxWaste)}/${TD.waste}`,
            note: yD.full ? mD(`${Ky}rxWasteFull`) : null !== yD.fullInS ? mD(`${Ky}rxWasteFullIn`, {
              time: vk(mD, yD.fullInS)
            }) : mD(`${Ky}rxWasteSpent`),
            tone: "wasteFull" === kD.baf2RxState ? "danger" : yD.full ? "warn" : null,
            share: kD.baf2RxWaste / TD.waste,
            onExplain: () => {
              aD(`${Ky}rxWhy_waste`)
            }
          })]
        })]
      })
    }

    function Ry(DD) {
      let {
        view: ED,
        explain: aD
      } = DD;
      const {
        t: cD
      } = (0, Cm.H)(), mD = ED.plan;
      if (!mD) return null;
      const kD = mD.fuelHeat <= 0 ? null : mD.cooling > 0 ? Math.min(gv, 100 * mD.fuelHeat / mD.cooling) : gv,
        TD = cD(`${Ky}rxPlanAtFull`);
      return (0, sk.jsxs)("div", {
        className: "Baf2RxFlow Plan",
        children: [(0, sk.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, sk.jsx)(qu, {
            kind: "Fuel",
            label: cD(`${Ky}rxFuel`),
            number: cD(`${Ky}rxPlanPerMin`, {
              amount: In(mD.pelletsPerMin)
            }),
            note: cD(`${Ky}rxPlanPellets`),
            onExplain: () => {
              aD(`${Ky}rxWhy_fuel`)
            }
          }), (0, sk.jsx)(qu, {
            kind: "Water",
            label: cD(`${Ky}rxWater`),
            number: `${Zu(mD.waterPerS)}/s`,
            note: ED.status.baf2RxCryoOpen && mD.waterPerS > 0 ? cD(`${Ky}rxPlanOrCryo`, {
              rate: Zu(hv(mD, kE.f) * kE.n)
            }) : TD,
            onExplain: () => {
              aD(`${Ky}rxWhy_water`)
            }
          })]
        }), (0, sk.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, sk.jsx)(Bu, {
            kind: "Fuel",
            step: 0,
            planned: !0
          }), (0, sk.jsx)(Bu, {
            kind: "Water",
            step: 0,
            planned: !0
          })]
        }), (0, sk.jsx)(qy, {
          view: ED,
          heat: null,
          settle: kD,
          settleLine: null === kD ? null : cD(`${Ky}rxPlanHeat`, {
            pct: String(Math.round(kD))
          }),
          settleBad: null !== kD && kD > 100,
          explain: aD
        }), (0, sk.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, sk.jsx)(Bu, {
            kind: "Power",
            step: 0,
            planned: !0
          }), (0, sk.jsx)(Bu, {
            kind: "Waste",
            step: 0,
            planned: !0
          })]
        }), (0, sk.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, sk.jsx)(qu, {
            kind: "Power",
            label: cD(`${Ky}rxPowerOut`),
            number: `\u26a1 ${sn(mD.max)}/s`,
            note: TD,
            onExplain: () => {
              aD(`${Ky}rxWhy_power`)
            }
          }), (0, sk.jsx)(qu, {
            kind: "Waste",
            label: cD(`${Ky}rxWaste`),
            number: cD(`${Ky}rxPlanPerMin`, {
              amount: In(mD.pelletsPerMin)
            }),
            note: cD(`${Ky}rxWasteSpent`),
            onExplain: () => {
              aD(`${Ky}rxWhy_waste`)
            }
          })]
        })]
      })
    }
    const Xy = "buildAFactory2Game:";

    function oy(DD, ED) {
      return 0 !== (DD.baf2RxFlags & ED)
    }

    function Ly(DD) {
      var ED, aD;
      let {
        store: mD,
        close: kD
      } = DD;
      const {
        t: TD
      } = (0, Cm.H)(), vD = Uu(mD), {
        explained: nD,
        hinting: sD,
        explain: ID,
        explainOnce: uD
      } = Ru("baf2RxExplained"), yD = (0, cD.useCallback)(((DD, ED) => {
        ID(TD(DD, ED))
      }), [ID, TD]), SD = (0, cD.useCallback)(((DD, ED) => {
        uD(DD, TD(DD, ED))
      }), [uD, TD]), [CD, FD] = (0, cD.useState)(!1), [jD, VD] = (0, cD.useState)(!1), eD = null === vD || void 0 === vD ? void 0 : vD.status, bD = null === eD || void 0 === eD ? void 0 : eD.baf2RxAt.join(","), WD = !0 === (null === eD || void 0 === eD ? void 0 : eD.baf2RxFormed);
      (0, cD.useEffect)((() => {
        VD(!1), FD(!1)
      }), [bD, WD]), (0, cD.useEffect)((() => () => {
        mD.closed()
      }), [mD]);
      const wD = void 0 !== eD && oy(eD, oD),
        MD = eD ? WD ? pv(eD) : null !== vD && void 0 !== vD && vD.plan ? function(DD, ED) {
          if (DD <= 0) return "off";
          if (ED <= 0) return "alarm";
          const aD = 100 * DD / ED;
          return aD < 50 ? "calm" : aD < iv ? "warm" : aD <= 100 ? "hot" : "alarm"
        }(vD.plan.fuelHeat, vD.plan.cooling) : "off" : "off",
        AD = eD ? Zv(eD) : null,
        PD = vD ? WD ? uy(vD.status) : function(DD) {
          var ED, aD;
          const {
            status: cD
          } = DD;
          return yy({
            left: cD.baf2RxNeed.reduce(((DD, ED) => {
              let [, aD] = ED;
              return DD + aD
            }), 0),
            bad: cD.baf2RxBad,
            rods: null !== (ED = null === (aD = DD.plan) || void 0 === aD ? void 0 : aD.rods) && void 0 !== ED ? ED : 0,
            canFill: oy(cD, RD),
            melted: oy(cD, JD),
            idle: DD.looks.reduce(((DD, ED) => DD + (ED === Xv ? 1 : 0)), 0)
          })
        }(vD) : null,
        ND = sD && null !== PD && ("ok" === PD.tone || "info" === PD.tone),
        GD = eD ? function(DD) {
          const ED = 0 !== (DD.baf2RxFlags & qD),
            aD = DD.baf2RxHeat < Gv;
          return 0 !== (DD.baf2RxFlags & JD) || aD && (ED || !DD.baf2RxFormed) ? null : DD.baf2RxFormed && !ED ? {
            key: `${Uv}rxApartScram`,
            params: {}
          } : {
            key: `${Uv}rxApartCooling`,
            params: {
              pct: String(Gv)
            }
          }
        }(eD) : null,
        [tD, KD, HD] = null !== (ED = null === vD || void 0 === vD ? void 0 : vD.dims) && void 0 !== ED ? ED : [0, 0, 0],
        QD = `${tD}\xd7${KD}\xd7${HD}`;
      return (0, sk.jsx)(TT.c, {
        close: kD,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, sk.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2RxTitle",
          children: [(0, sk.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, sk.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, sk.jsx)(gu, {
                mood: MD
              }), (0, sk.jsxs)("div", {
                children: [(0, sk.jsx)("h2", {
                  id: "baf2RxTitle",
                  children: TD(`${Xy}rxTitle`)
                }), vD && (0, sk.jsxs)("p", {
                  className: Im()("Baf2RxSubtitle", WD && (null === AD || void 0 === AD ? void 0 : AD.tone)),
                  children: [WD && !wD ? (0, sk.jsxs)("button", {
                    type: "button",
                    className: "Baf2RxSizeButton",
                    "aria-label": TD(`${Xy}rxChangeSize`),
                    onClick: () => {
                      if (!eD) return;
                      const DD = oy(eD, qD);
                      var ED;
                      (ED = {
                        scram: DD,
                        heat: eD.baf2RxHeat
                      }).scram && ED.heat < Gv ? FD(!0) : yD(DD ? `${Xy}rxResizeCooling` : `${Xy}rxResizeHot`, {
                        pct: String(Gv)
                      })
                    },
                    children: [QD, " \u270e"]
                  }) : QD, " \xb7 ", TD(WD ? null !== (aD = null === AD || void 0 === AD ? void 0 : AD.label) && void 0 !== aD ? aD : `${Xy}rxState_running` : `${Xy}rxSubPlanShort`)]
                })]
              })]
            }), (0, sk.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [vD && !wD && (0, sk.jsx)(pu, {
                kind: "reactor",
                busy: vD.busy.has("apart"),
                whyNot: GD ? () => {
                  yD(GD.key, GD.params)
                } : null,
                apart: () => {
                  mD.tap("apart", (() => {
                    mD.send("apart")
                  }))
                }
              }), (0, sk.jsx)(vT.l, {
                onClick: kD
              })]
            })]
          }), vD && PD && (0, sk.jsxs)("div", {
            className: "Baf2RxBody",
            children: [WD ? (0, sk.jsx)(Jy, {
              view: vD,
              explain: yD,
              preview: ky(vD.status)
            }) : (0, sk.jsx)(Ry, {
              view: vD,
              explain: yD
            }), (0, sk.jsx)(Xu, {
              text: ND ? `${sy(TD,PD)} ${TD(`${Xy}rxTapHint`)}` : sy(TD, PD),
              tone: PD.tone,
              explained: nD
            }), wD ? (0, sk.jsxs)(sk.Fragment, {
              children: [(0, sk.jsx)("p", {
                className: "Baf2RxHint Baf2RxNotYours",
                children: TD(`${Xy}rxNotYours`)
              }), (0, sk.jsx)(fu, {
                status: vD.status,
                store: mD,
                readOnly: !0
              })]
            }) : WD && !jD ? (0, sk.jsxs)(sk.Fragment, {
              children: [(0, sk.jsx)(by, {
                view: vD,
                store: mD,
                explain: yD,
                explainOnce: SD
              }), void 0 !== vD.status.baf2RxLayout && xu(vD.status) && (0, sk.jsxs)("div", {
                className: "Baf2RxLayoutRow",
                children: [(0, sk.jsx)(fu, {
                  status: vD.status,
                  store: mD,
                  readOnly: !1,
                  bare: !0
                }), (0, sk.jsx)(zu, {
                  status: vD.status,
                  store: mD,
                  busy: vD.busy.has("fill")
                })]
              })]
            }) : (0, sk.jsxs)(sk.Fragment, {
              children: [(0, sk.jsx)(Wy, {
                view: vD,
                store: mD,
                keepSize: WD ? () => {
                  VD(!1)
                } : void 0
              }), Dn(vD.dims, vD.status.baf2RxDims) && (0, sk.jsx)(wy, {
                need: vD.status.baf2RxNeed,
                explain: yD
              }), (0, sk.jsx)(fu, {
                status: vD.status,
                store: mD,
                readOnly: !1
              })]
            }), CD && (0, sk.jsx)(Yu, {
              id: "baf2ResizeTitle",
              title: `${Xy}rxResizeConfirmTitle`,
              body: `${Xy}rxResizeConfirmBody`,
              yes: `${Xy}rxChangeSize`,
              cancel: () => {
                FD(!1)
              },
              confirm: () => {
                FD(!1), VD(!0)
              }
            })]
          })]
        })
      })
    }
    class xy {
      constructor() {
        this.view = null, this.listeners = new Set
      }
      set(DD) {
        this.view = DD;
        for (const ED of this.listeners) ED()
      }
      get() {
        return this.view
      }
      subscribe(DD) {
        return this.listeners.add(DD), () => {
          this.listeners.delete(DD)
        }
      }
    }

    function iy(DD) {
      let {
        requests: ED,
        store: aD,
        power: mD,
        water: kD,
        reactor: TD,
        battery: vD,
        collider: nD,
        terminal: sD,
        quests: ID,
        tutorial: uD,
        close: yD,
        leave: SD,
        askIslands: CD,
        showCore: FD,
        openSocial: jD
      } = DD;
      const {
        userContext: VD
      } = (0, Sv.d)(), eD = yv.featureFlags.useSocialFeatures && VD.isLoggedIn(), [bD, WD] = (0, cD.useState)((() => aD.get()));
      (0, cD.useEffect)((() => aD.subscribe((() => {
        WD(aD.get())
      }))), [aD]);
      const wD = "islands" === (null === bD || void 0 === bD ? void 0 : bD.kind) ? bD.backToCore : void 0;
      return (0, sk.jsxs)(pT, {
        requests: ED,
        children: ["core" === (null === bD || void 0 === bD ? void 0 : bD.kind) && (0, sk.jsx)(dI, {
          view: bD.core,
          close: yD,
          askIslands: CD
        }), "dropMap" === (null === bD || void 0 === bD ? void 0 : bD.kind) && (0, sk.jsx)(cu, {
          message: bD.dropMap,
          quests: ID,
          close: yD,
          leave: SD
        }), "islands" === (null === bD || void 0 === bD ? void 0 : bD.kind) && (0, sk.jsx)(Wu, {
          message: bD.islands,
          arrivedAtMs: bD.arrivedAtMs,
          close: wD ? () => {
            FD(wD)
          } : yD,
          leave: SD,
          openSocial: eD ? jD : null
        }), "quests" === (null === bD || void 0 === bD ? void 0 : bD.kind) && (0, sk.jsx)(VI, {
          store: ID,
          tutorial: uD,
          close: yD
        }), "transfer" === (null === bD || void 0 === bD ? void 0 : bD.kind) && (0, sk.jsx)(os, {
          message: bD.transfer,
          arrivedAtMs: bD.arrivedAtMs,
          close: yD,
          leave: SD
        }), "power" === (null === bD || void 0 === bD ? void 0 : bD.kind) && (0, sk.jsx)(FT, {
          store: mD,
          close: yD
        }), "water" === (null === bD || void 0 === bD ? void 0 : bD.kind) && (0, sk.jsx)(UT, {
          store: kD,
          close: yD
        }), "reactor" === (null === bD || void 0 === bD ? void 0 : bD.kind) && (0, sk.jsx)(Ly, {
          store: TD,
          close: yD
        }), "battery" === (null === bD || void 0 === bD ? void 0 : bD.kind) && (0, sk.jsx)(Ay, {
          store: vD,
          close: yD
        }), "collider" === (null === bD || void 0 === bD ? void 0 : bD.kind) && (0, sk.jsx)(Zn, {
          store: nD,
          close: yD
        }), "terminal" === (null === bD || void 0 === bD ? void 0 : bD.kind) && (0, sk.jsx)(ru, {
          store: sD,
          close: yD,
          send: DD => {
            ED.send(TE, DD)
          }
        })]
      })
    }
    var zy = aD(66401);

    function fy(DD, ED) {
      return DD.distSq - ED.distSq
    }
    class ly {
      constructor() {
        this.list = [], this.pool = []
      }
      add(DD, ED, aD, cD) {
        let mD = this.pool[this.list.length];
        mD || (mD = {
          x: 0,
          y: 0,
          distSq: 0,
          element: ED,
          liftRem: aD,
          dot: cD
        }, this.pool.push(mD)), mD.x = DD.x, mD.y = DD.y, mD.distSq = DD.distSq, mD.element = ED, mD.liftRem = aD, mD.dot = cD, this.list.push(mD)
      }
    }
    class hy {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.hud = DD, this.sizes = new WeakMap, this.observer = new ResizeObserver((DD => {
          this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          for (const ED of DD) {
            const DD = ED.borderBoxSize[0];
            "dot" !== ED.target.dataset.crowded && 0 !== DD.inlineSize && 0 !== DD.blockSize && this.sizes.set(ED.target, {
              width: DD.inlineSize,
              height: DD.blockSize
            })
          }
        })), this.remPx = 16, this.Dy = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.cW = () => {
          this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
        }, window.addEventListener("resize", this.cW)
      }
      observe(DD) {
        this.observer.observe(DD)
      }
      unobserve(DD) {
        this.observer.unobserve(DD)
      }
      run(DD) {
        const ED = DD.list;
        ED.sort(fy);
        const aD = this.pxPerVw,
          cD = this.pxPerVh;
        this.Dy.length = 0, this.hud && this.Dy.push(...this.hud.boxes(performance.now()));
        for (const kD of ED) {
          var mD;
          const DD = this.sizes.get(kD.element);
          let ED = "no";
          if (DD && DD.width > 0) {
            const mD = kD.x * aD,
              TD = kD.y * cD - kD.liftRem * this.remPx;
            this.fit(mD, TD, DD.width, DD.height) || (ED = kD.dot && this.fit(mD, TD, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
          }(null !== (mD = kD.element.dataset.crowded) && void 0 !== mD ? mD : "no") !== ED && ("no" === ED ? delete kD.element.dataset.crowded : kD.element.dataset.crowded = ED), "hidden" !== ED && (0, zy.c)(kD.element, kD.x, kD.y)
        }
        ED.length = 0
      }
      fit(DD, ED, aD, cD) {
        const mD = DD - aD / 2,
          kD = DD + aD / 2,
          TD = ED - cD,
          vD = this.Dy;
        for (let nD = 0; nD < vD.length; nD += 4)
          if (mD < vD[nD + 1] - 2 && kD > vD[nD] + 2 && TD < vD[nD + 3] - 2 && ED > vD[nD + 2] + 2) return !1;
        return vD.push(mD, kD, TD, ED), !0
      }
      dispose() {
        this.observer.disconnect(), window.removeEventListener("resize", this.cW)
      }
    }
    const Yy = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer", "LeftMenuButtons"];
    class Uy {
      constructor() {
        this.cards = Yy.map((DD => document.getElementsByClassName(DD))), this.watched = Yy.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
          this.stale = !0
        }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
      }
      boxes(DD) {
        DD - this.refreshedAt > 1e3 && (this.refreshedAt = DD, this.stale = !0);
        for (let aD = 0; aD < this.cards.length; aD++) {
          var ED;
          const DD = null !== (ED = this.cards[aD][0]) && void 0 !== ED ? ED : null;
          DD !== this.watched[aD] && this.watch(aD, DD)
        }
        return this.stale && (this.stale = !1, this.measure()), this.list
      }
      dispose() {
        for (let DD = 0; DD < this.watched.length; DD++) this.watch(DD, null);
        this.sizes.disconnect(), window.removeEventListener("resize", this.onChange)
      }
      measure() {
        const DD = this.list;
        DD.length = 0;
        for (const ED of this.watched) {
          if (!ED || ED.closest(".NoRoom")) continue;
          const aD = ED.getBoundingClientRect();
          let cD = aD.top,
            mD = aD.bottom;
          if (ED === this.watched[0] && this.hud) {
            const DD = this.hud.getBoundingClientRect();
            cD = Math.max(cD, DD.top), mD = Math.min(mD, DD.bottom)
          }
          aD.width > 0 && mD > cD && DD.push(aD.left, aD.right, cD, mD)
        }
      }
      watch(DD, ED) {
        const aD = this.watched[DD];
        var cD, mD;
        (aD && this.sizes.unobserve(aD), this.watched[DD] = ED, this.stale = !0, ED && this.sizes.observe(ED), 0 === DD) && (null === (cD = this.hud) || void 0 === cD || cD.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (mD = null === ED || void 0 === ED ? void 0 : ED.closest(".Baf2QuestHud")) && void 0 !== mD ? mD : null, this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        })))
      }
    }
    var py = aD(66407);
    class gy {
      constructor(DD) {
        this.onElement = DD, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
      }
      set(DD) {
        const ED = [];
        for (let aD = 0; aD + 4 < DD.length; aD += 5) {
          const cD = [DD[aD], DD[aD + 1], DD[aD + 2]];
          ED.push({
            key: cD.join(","),
            pos: cD,
            status: lc[DD[aD + 3]],
            kind: VE[DD[aD + 4]]
          })
        }
        this.markers = ED, this.keys = new Set(ED.map((DD => {
          let {
            key: ED
          } = DD;
          return ED
        }))), this.notify()
      }
      covers(DD) {
        return this.keys.has(DD)
      }
      get() {
        return this.markers
      }
      subscribe(DD) {
        return this.listeners.add(DD), () => {
          this.listeners.delete(DD)
        }
      }
      bind(DD) {
        let ED = this.refs.get(DD);
        return ED || (ED = ED => {
          const aD = this.elements.get(DD);
          var cD, mD;
          aD && (null === (cD = this.onElement) || void 0 === cD || cD.call(this, aD, !1));
          ED ? (this.elements.set(DD, ED), null === (mD = this.onElement) || void 0 === mD || mD.call(this, ED, !0)) : (this.elements.delete(DD), this.refs.delete(DD))
        }, this.refs.set(DD, ED)), ED
      }
      onAfterRender(DD, ED, aD) {
        for (const cD of this.markers) {
          const mD = this.elements.get(cD.key);
          if (!mD) continue;
          const kD = (0, py.c)(mD, DD, ED, cD.pos, 1.05, 24);
          kD && aD.add(kD, mD, .45, !0)
        }
      }
      notify() {
        for (const DD of this.listeners) DD()
      }
    }
    const Zy = {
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
    const Oy = (0, cD.memo)((function(DD) {
        let {
          status: ED,
          kind: aD,
          bindRef: cD
        } = DD;
        const {
          t: mD
        } = (0, Cm.H)(), kD = function(DD, ED) {
          var aD;
          if ("noFuel" === DD) {
            var cD, mD;
            const DD = null === (cD = AE[ED]) || void 0 === cD || null === (mD = cD.fuels) || void 0 === mD ? void 0 : mD.find((DD => YE.includes(DD)));
            return null !== DD && void 0 !== DD ? DD : Zy.noFuel
          }
          return void 0 !== (null === (aD = AE[ED]) || void 0 === aD ? void 0 : aD.cryoMade) ? "noOutlet" === DD ? "Fluid Pipe" : "noInput" === DD ? "Biomass" : Zy[DD] : Zy[DD]
        }(ED, aD);
        return (0, sk.jsxs)("div", {
          className: Im()("Baf2StallMarker", ED),
          ref: cD,
          hidden: !0,
          children: [kD && (0, sk.jsx)("div", {
            className: "Baf2StallMarkerIcon",
            children: (0, sk.jsx)(jm.e, {
              itemName: kD,
              amount: 0
            })
          }), (0, sk.jsx)("span", {
            className: "Baf2StallMarkerBang",
            children: "notTaught" === ED ? "?" : "!"
          }), (0, sk.jsx)("span", {
            className: "Baf2StallMarkerTag SmallTextBold",
            children: mD(`buildAFactory2Game:stallTag_${ED}`)
          })]
        })
      })),
      dy = (0, cD.memo)((function(DD) {
        let {
          controller: ED
        } = DD;
        const [aD, mD] = (0, cD.useState)((() => ED.get()));
        return (0, cD.useEffect)((() => (mD(ED.get()), ED.subscribe((() => {
          mD(ED.get())
        })))), [ED]), (0, sk.jsx)("div", {
          className: "Baf2StallMarkers",
          children: aD.map((DD => (0, sk.jsx)(Oy, {
            status: DD.status,
            kind: DD.kind,
            bindRef: ED.bind(DD.key)
          }, DD.key)))
        })
      })),
      DS = ka.n + 150;
    class ES {
      constructor() {
        this.offset = null, this.sampledAt = 0
      }
      sample(DD, ED) {
        const aD = ED - DD;
        null === this.offset || aD < this.offset ? this.offset = aD : this.offset = Math.min(aD, this.offset + .02 * (ED - this.sampledAt)), this.sampledAt = ED
      }
      toLocal(DD) {
        var ED;
        return DD + (null !== (ED = this.offset) && void 0 !== ED ? ED : 0) + DS
      }
    }
    var aS = aD(66416);
    const cS = 15 * Math.PI / 180,
      mS = Math.SQRT2,
      kS = [4, 2];

    function TS(DD, ED) {
      const aD = [1 / 0, 1 / 0, 1 / 0],
        cD = [-1 / 0, -1 / 0, -1 / 0];
      for (const nD of DD)
        for (let DD = 0; DD < 3; DD++) aD[DD] = Math.min(aD[DD], nD[DD]), cD[DD] = Math.max(cD[DD], nD[DD]);
      const mD = (aD[0] + cD[0]) / 2,
        kD = (aD[1] + cD[1]) / 2,
        TD = (aD[2] + cD[2]) / 2;
      let vD = 0;
      for (const nD of DD) vD = Math.max(vD, Math.hypot(nD[0] - mD, nD[1] - kD, nD[2] - TD));
      return {
        x: mD,
        y: kD,
        z: TD,
        r: vD + ED
      }
    }

    function vS(DD, ED, aD) {
      const cD = ED.x - DD.x,
        mD = ED.y - DD.y,
        kD = ED.z - DD.z,
        TD = Math.sqrt(cD * cD + mD * mD + kD * kD);
      if (TD <= ED.r + 8) return 1;
      const vD = ED.r / TD,
        nD = Math.sqrt(1 - vD * vD),
        sD = nD < -DD.cosHalf,
        ID = (cD * DD.dx + mD * DD.dy + kD * DD.dz) / TD;
      if (!sD && ID < DD.cosHalf * nD - DD.sinHalf * vD) return 0;
      const uD = aD * mS * DD.frameMs * DD.pxPerBlock / (TD - ED.r);
      for (let yD = 0; yD < kS.length; yD++)
        if (uD * kS[yD] <= 1) return kS[yD];
      return 1
    }

    function nS(DD, ED) {
      return {
        name: DD,
        at: ED,
        kind: null,
        slot: -1,
        hidden: !0,
        drawn: NaN
      }
    }
    const sS = [0, 0, 0];

    function IS(DD, ED, aD) {
      let [, cD, mD, kD, TD, vD] = ED;
      const nD = ka.f * (null !== TD && void 0 !== TD ? TD : 1),
        sD = [];
      for (let SD = 0; SD < cD.length; SD += 3) sD.push([cD[SD] + .5, cD[SD + 1] + .65, cD[SD + 2] + .5]);
      const ID = [];
      for (let SD = 0; SD < sD.length - 1; SD++) {
        const [DD, ED] = [sD[SD], sD[SD + 1]];
        ID.push([(DD[0] + ED[0]) / 2, (DD[1] + ED[1]) / 2, (DD[2] + ED[2]) / 2])
      }
      const uD = sD.slice(1, -1),
        yD = new Uint8Array(uD.length);
      for (const SD of null !== vD && void 0 !== vD ? vD : []) yD[SD >> 1] |= 1 & SD ? 2 : 1;
      return {
        island: DD,
        length: uD.length,
        loop: kD,
        cellsPerMs: nD,
        edges: ID,
        lK: uD,
        bounds: TS([...ID, ...uD], .3),
        changed: !0,
        culled: !1,
        hide: yD,
        items: mD.map((DD => {
          let [ED, cD] = DD;
          return nS(ED, (0, ka.E)(ED, cD, aD, nD).at)
        }))
      }
    }

    function uS(DD, ED) {
      const {
        items: aD
      } = DD;
      if (0 === aD.length) return;
      const cD = DD.length / DD.cellsPerMs,
        mD = Math.floor((ED - aD[0].at) / cD) - 1;
      if (mD > 0)
        for (const kD of aD) kD.at += mD * cD
    }

    function yS(DD, ED) {
      const aD = Math.min(Math.floor(ED), DD.length - 1),
        cD = DD.hide[aD];
      return 0 !== cD && 0 !== (cD & (ED - aD < .5 ? 1 : 2))
    }

    function SS(DD, ED) {
      const aD = Math.min(Math.floor(ED), DD.length - 1),
        cD = ED - aD,
        mD = cD < .5,
        kD = mD ? DD.edges[aD] : DD.lK[aD],
        TD = mD ? DD.lK[aD] : DD.edges[aD + 1],
        vD = mD ? 2 * cD : 2 * cD - 1;
      sS[0] = kD[0] + (TD[0] - kD[0]) * vD, sS[1] = kD[1] + (TD[1] - kD[1]) * vD, sS[2] = kD[2] + (TD[2] - kD[2]) * vD
    }
    const CS = Math.PI / 4;
    class FS {
      constructor() {
        this.lines = new Map, this.shown = [], this.clock = new ES, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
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
        }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.cW = () => {
          this.width = window.innerWidth, this.height = window.innerHeight
        }
      }
      onLines(DD) {
        const ED = performance.now();
        this.clock.sample(DD.baf2BeltLinesAt, ED), this.queue(DD.baf2BeltLinesAt, DD, 0, null, null, 0), this.applyDue(ED)
      }
      onMoves(DD) {
        const ED = performance.now(),
          aD = DD.baf2BeltMovesAt;
        this.clock.sample(aD, ED);
        for (const [cD, mD, kD, TD] of DD.baf2BeltMoveList) null === mD ? this.queue(aD - kD, null, cD, null, null, null !== TD && void 0 !== TD ? TD : 0) : this.queue(aD - kD, null, cD, mD, null !== TD && void 0 !== TD ? TD : null, 0);
        this.applyDue(ED)
      }
      start(DD) {
        this.pool = new aS.b(DD, {
          scale: .3,
          yaw: CS
        }, 64), this.cW(), window.addEventListener("resize", this.cW)
      }
      onAfterRender(DD) {
        const {
          pool: ED
        } = this;
        if (!ED) return;
        const aD = performance.now(),
          cD = aD - this.lastRenderAt;
        this.lastRenderAt = aD, cD < 100 && (this.frameMs += .1 * (cD - this.frameMs));
        const mD = aD + this.frameMs;
        this.applyDue(mD);
        const kD = DD.cameraPosition,
          TD = ED.follow(kD);
        this.setView(DD, kD);
        const vD = this.frame++;
        for (let nD = 0; nD < this.shown.length; nD++) {
          const DD = this.shown[nD],
            aD = vS(this.view, DD.bounds, DD.cellsPerMs),
            cD = DD.culled && 0 !== aD;
          if (DD.culled = 0 === aD, !TD && !DD.changed && !cD && (0 === aD || (vD + nD) % aD !== 0)) continue;
          DD.changed = !1, DD.loop && (uS(DD, mD), (0, ka.z)(DD.items, DD.length, mD, DD.cellsPerMs));
          let kD = DD.length;
          for (let vD = 0; vD < DD.items.length; vD++) {
            const aD = DD.items[vD],
              cD = (0, ka.H)(aD.at, kD, mD, DD.cellsPerMs);
            if (kD = cD - ka.s, yS(DD, cD)) {
              null === aD.kind || aD.hidden || (aD.kind.hide(aD.slot), aD.hidden = !0);
              continue
            }
            let nD = aD.kind;
            if (null === nD) {
              if (nD = ED.kindOf(aD.name), null === nD) continue;
              aD.kind = nD, aD.slot = nD.take(), aD.hidden = !0, aD.drawn = NaN
            } else if (cD === aD.drawn && !aD.hidden && !TD) continue;
            SS(DD, cD), nD.write(aD.slot, sS[0], sS[1], sS[2]), aD.hidden = !1, aD.drawn = cD
          }
        }
        ED.commit()
      }
      dispose() {
        var DD;
        window.removeEventListener("resize", this.cW), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (DD = this.pool) || void 0 === DD || DD.dispose(), this.pool = null
      }
      setView(DD, ED) {
        const {
          cameraDir: aD,
          lastDir: cD
        } = this, mD = DD.cameraDirection;
        for (let ID = 0; ID < 3; ID++) cD[ID] = aD[ID], aD[ID] = mD[ID];
        const kD = aD[0] * cD[0] + aD[1] * cD[1] + aD[2] * cD[2],
          TD = Number.isNaN(kD) ? 0 : Math.acos(Math.min(1, Math.max(-1, kD))),
          {
            width: vD,
            height: nD
          } = this,
          sD = DD.tanHalfFovX;
        ! function(DD, ED, aD, cD, mD, kD, TD) {
          let vD = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          DD.x = ED[0], DD.y = ED[1], DD.z = ED[2], DD.dx = aD[0], DD.dy = aD[1], DD.dz = aD[2];
          const nD = Math.min(Math.PI, Math.atan(Math.sqrt(cD * cD + mD * mD)) + cS + vD);
          DD.cosHalf = Math.cos(nD), DD.sinHalf = Math.sin(nD), DD.pxPerBlock = kD / (2 * mD), DD.frameMs = TD
        }(this.view, ED, aD, sD, sD * nD / vD, nD * window.devicePixelRatio, this.frameMs, TD)
      }
      queue(DD, ED, aD, cD, mD, kD) {
        const TD = Math.max(this.clock.toLocal(DD), this.lastPendingAt);
        this.lastPendingAt = TD, this.pending.push({
          at: TD,
          lines: ED,
          line: aD,
          name: cD,
          pos: mD,
          idx: kD
        })
      }
      applyDue(DD) {
        const {
          pending: ED
        } = this;
        for (; this.pendingHead < ED.length && ED[this.pendingHead].at <= DD;) {
          const DD = ED[this.pendingHead++];
          if (DD.lines) this.applyLines(DD.lines, DD.at), DD.lines = null;
          else {
            const ED = this.lines.get(DD.line);
            ED && this.applyMove(ED, DD, DD.at)
          }
        }
        this.pendingHead === ED.length ? (ED.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > ED.length && (ED.splice(0, this.pendingHead), this.pendingHead = 0)
      }
      applyLines(DD, ED) {
        this.clearIsland(DD.baf2BeltIsland);
        for (const aD of DD.baf2BeltLineList) this.lines.set(aD[0], IS(DD.baf2BeltIsland, aD, ED));
        this.shown = [...this.lines.values()]
      }
      applyMove(DD, ED, aD) {
        let {
          name: cD,
          pos: mD,
          idx: kD
        } = ED;
        DD.changed = !0, DD.loop && (uS(DD, aD), (0, ka.z)(DD.items, DD.length, aD, DD.cellsPerMs)), null !== cD && null !== mD ? (0, ka.A)(DD.items, DD.length, nS(cD, aD), mD, aD, DD.cellsPerMs) : null !== cD ? DD.items.push(nS(cD, aD)) : DD.items.length > kD && this.release((0, ka.K)(DD.items, DD.length, aD, DD.cellsPerMs, kD))
      }
      clearIsland(DD) {
        for (const [ED, aD] of this.lines)
          if (aD.island === DD) {
            for (const DD of aD.items) this.release(DD);
            this.lines.delete(ED)
          }
      }
      release(DD) {
        null !== DD.kind && (DD.kind.release(DD.slot), DD.kind = null, DD.slot = -1, DD.hidden = !0, DD.drawn = NaN)
      }
    }
    var jS = aD(43128),
      VS = aD(66421);

    function eS(DD) {
      let {
        depth: ED,
        store: aD,
        t: mD
      } = DD;
      const kD = function(DD) {
        const [ED, aD] = (0, cD.useState)(DD.lastPlayerY());
        return (0, Ls.e)(Pm, aD), (0, cD.useEffect)((() => {
          aD(DD.lastPlayerY())
        }), [DD]), ED
      }(aD);
      if (null === kD) return null;
      const [TD, vD] = ED, nD = kD > TD ? TD : null !== vD && kD < vD ? vD : null, sD = {
        y: Tk(kD),
        target: null === nD ? "" : Tk(nD)
      };
      return (0, sk.jsx)("span", {
        className: Im()("Baf2QuestDepth", {
          Reached: null === nD
        }),
        children: mD(`${ls}${null===nD?"questDepthReached":"questDepth"}`, sD)
      })
    }

    function bS(DD) {
      let {
        also: ED,
        view: aD,
        t: cD
      } = DD;
      return (0, sk.jsxs)("li", {
        className: "Baf2QuestStep Baf2QuestAlso",
        children: [(0, sk.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "+"
        }), (0, sk.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, sk.jsx)("strong", {
            children: cD(`${ls}questAlsoDownHere`)
          }), (0, sk.jsx)("span", {
            className: "Baf2QuestChips",
            children: ED.map((DD => {
              let [ED, mD, kD, TD] = DD;
              return (0, sk.jsxs)("span", {
                className: "Baf2QuestChip",
                "aria-label": cD(`${ls}questAlsoItem`, {
                  item: Ys(cD, aD.itemNames[ED], ED),
                  have: String(mD),
                  need: String(kD)
                }),
                children: [(0, sk.jsx)(gs, {
                  item: ED
                }), (0, sk.jsx)("span", {
                  className: "Baf2QuestChipCount",
                  children: `${mD}/${kD}`
                }), null !== TD && (0, sk.jsx)("span", {
                  className: "Baf2QuestChipDepth",
                  children: cD(`${ls}questAlsoDepth`, {
                    y: Tk(TD)
                  })
                })]
              }, ED)
            }))
          })]
        })]
      })
    }

    function WS(DD) {
      const ED = DD.firstElementChild,
        aD = ED ? ED.scrollHeight - ED.clientHeight : 0;
      return DD.getBoundingClientRect().height + Math.max(0, aD)
    }

    function wS(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (ED.every((ED => ED.bottom <= DD))) return DD;
      let cD = 0;
      for (const {
          bottom: mD
        }
        of ED) {
        if (mD > DD + aD || mD <= cD) continue;
        ED.some((DD => DD.top < mD - .5 && DD.bottom > mD + .5)) || (cD = mD)
      }
      return cD > 0 ? cD : DD
    }

    function MS(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD;
      const aD = DD.getBoundingClientRect().top,
        cD = [],
        mD = document.createTreeWalker(ED, NodeFilter.SHOW_TEXT),
        kD = document.createRange(),
        TD = DD => {
          DD.height > 0 && cD.push({
            top: DD.top - aD,
            bottom: DD.bottom - aD
          })
        };
      for (let sD = mD.nextNode(); sD; sD = mD.nextNode()) {
        var vD, nD;
        if (null !== (vD = sD.textContent) && void 0 !== vD && vD.trim() && (null === (nD = sD.parentElement) || void 0 === nD || !nD.closest(".Baf2QuestStepMark"))) {
          kD.selectNodeContents(sD);
          for (const DD of kD.getClientRects()) TD(DD)
        }
      }
      for (const sD of ED.querySelectorAll(".Baf2QuestChip, .Baf2QuestStepBar, .Baf2QuestToggle")) TD(sD.getBoundingClientRect());
      return cD
    }
    var AS = aD(7116),
      PS = aD(7628);

    function NS(DD) {
      let {
        expanded: ED,
        inventoryOpen: aD,
        children: mD
      } = DD;
      const kD = (0, cD.useRef)(null);
      return (0, cD.useEffect)((() => {
        const DD = kD.current,
          cD = null === DD || void 0 === DD ? void 0 : DD.closest(".RightElements"),
          mD = null === DD || void 0 === DD ? void 0 : DD.firstElementChild;
        if (!DD || !cD || !mD) return;
        const TD = ".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner, .HudInfo.TopRight",
          vD = `${TD}, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory`;
        return (0, VS.b)(vD, [cD, mD], (() => {
          const kD = [...document.querySelectorAll(TD)];
          if (0 === kD.length && !(0, PS.f)()) return;
          const vD = cD.getBoundingClientRect(),
            nD = 0 === kD.length ? vD.top : Math.max(...kD.map((DD => DD.getBoundingClientRect().bottom))),
            sD = aD ? document.querySelector(".InventoryWrapper .Inventory") : null;
          if (sD) {
            const ED = parseFloat(getComputedStyle(mD).marginLeft) + parseFloat(getComputedStyle(mD).marginRight),
              aD = vD.right - sD.getBoundingClientRect().right - 8 - ED;
            DD.style.setProperty("--baf2-quest-room", `${aD}px`), DD.classList.toggle("NoRoom", aD < 150)
          } else DD.style.removeProperty("--baf2-quest-room"), DD.classList.remove("NoRoom");
          const ID = nD - vD.top + 8,
            uD = function(DD, ED, aD) {
              const cD = ED.getBoundingClientRect(),
                mD = DD.getBoundingClientRect(),
                kD = (0, AS.n)(mD.left, mD.right, cD.top + aD);
              if (null !== kD && kD < cD.bottom) return kD - cD.top;
              return cD.height - (parseFloat(getComputedStyle(ED).paddingBottom) || 0)
            }(DD, cD, ID) - 8,
            yD = window.innerHeight / 2 - vD.top;
          DD.classList.remove("Tight");
          const SD = WS(mD),
            {
              top: CD,
              maxHeight: FD
            } = function(DD, ED, aD, cD, mD) {
              const kD = Math.min(aD, Math.max(0, ED - DD)),
                TD = mD ? DD : Math.max(DD, Math.min(cD - kD / 2, ED - kD));
              return {
                top: TD,
                maxHeight: Math.max(0, ED - TD)
              }
            }(ID, uD, SD, yD, (0, nk.d)());
          let jD = FD;
          if (!ED && SD > FD) {
            jD = SD <= FD + 8 ? SD : wS(FD, MS(mD), 8);
            const ED = mD.querySelector(".Baf2QuestTrackerBody:not(.Baf2QuestSideCard) .Baf2QuestStep.Current");
            if (ED && MS(mD, ED).some((DD => DD.bottom > jD))) {
              DD.classList.add("Tight");
              const ED = WS(mD);
              jD = ED <= FD + 8 ? ED : wS(FD, MS(mD), 8)
            }
          }
          DD.style.top = `${CD}px`, DD.style.maxHeight = `${jD}px`
        }))
      }), [aD, ED]), (0, sk.jsx)("div", {
        ref: kD,
        className: Im()("Baf2QuestHud", {
          Expanded: ED
        }),
        children: mD
      })
    }

    function GS(DD) {
      let {
        amount: ED,
        t: aD
      } = DD;
      return (0, sk.jsxs)("li", {
        className: "Baf2QuestStep Done Folded",
        children: [(0, sk.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "\u2713"
        }), (0, sk.jsx)("span", {
          className: "Baf2QuestStepBody",
          children: aD(`${ls}questStepsDone`, {
            amount: String(ED)
          })
        })]
      })
    }

    function tS(DD) {
      let {
        pulse: ED
      } = DD;
      return 0 === ED ? null : (0, sk.jsx)("span", {
        className: "Baf2QuestTrackerPulse",
        "aria-hidden": "true"
      }, ED)
    }

    function KS(DD) {
      var ED;
      let {
        store: aD
      } = DD;
      const mD = (0, Ls.i)(Am, aD.get()),
        [kD, TD] = (0, cD.useState)(!1),
        {
          t: vD
        } = (0, Cm.H)(),
        nD = (0, nk.e)(),
        sD = (0, Tm.p)(),
        ID = "inventory" === (0, nm.u)(sD),
        uD = sD.length > 0 && !ID;
      if (! function(DD) {
          return null !== DD.name || null !== DD.side
        }(mD) || uD || "off" === mD.tutorial) return null;
      const yD = Qm(mD.rows),
        SD = yD.filter((DD => DD.done)).length,
        CD = function(DD, ED) {
          const aD = Bm(DD);
          let cD = 0;
          return DD.filter(((DD, mD) => !!DD.justFinished || !(DD.done || mD < aD || cD > ED) && (cD++, !0)))
        }(mD.rows, nD ? 0 : 2),
        FD = nD ? CD : function(DD, ED) {
          const aD = ED.filter((DD => !DD.justFinished));
          if (aD.length < 2) return [...ED];
          const cD = DD.indexOf(aD[0]),
            mD = DD.indexOf(aD[aD.length - 1]),
            kD = new Set(Qm(DD));
          return DD.filter(((DD, aD) => ED.includes(DD) || DD.done && kD.has(DD) && aD > cD && aD < mD))
        }(mD.rows, CD),
        jD = kD ? mD.rows : FD,
        VD = kD || nD ? [] : function(DD, ED) {
          const aD = new Array(ED.length + 1).fill(0),
            cD = new Set(Qm(DD));
          let mD = 0;
          for (const kD of DD) mD < ED.length && kD === ED[mD] ? mD++ : kD.done && cD.has(kD) && aD[mD]++;
          return aD
        }(mD.rows, FD),
        eD = kD || FD.length < mD.rows.length || null !== mD.reward,
        bD = Hm(mD),
        WD = bD ? vD(`${ls}questLineComplete`) : mD.tier ? ds(vD, mD.tier) : vD(`${ls}currentQuest`),
        wD = function(DD) {
          var ED, aD;
          if (Hm(DD)) return null;
          const cD = null === (ED = DD.chapters) || void 0 === ED ? void 0 : ED.find((ED => {
            let [aD] = ED;
            return aD === DD.tier
          }));
          if (!cD) return null;
          const mD = cD[1].filter((DD => !DD[4]));
          if (0 === mD.length) return null;
          const kD = null === (aD = DD.name) || void 0 === aD ? void 0 : aD[0],
            TD = DD => mD.findIndex((ED => ED[0] === kD && (!DD || !ED[3]))),
            vD = TD(!0),
            nD = vD >= 0 ? vD : TD(!1);
          if (nD >= 0) return [nD + 1, mD.length];
          const sD = mD.filter((DD => DD[3])).length;
          return [Math.min(sD + 1, mD.length), mD.length]
        }(mD);
      return (0, sk.jsx)(jS.e, {
        placement: "topRight",
        children: (0, sk.jsx)(NS, {
          expanded: kD,
          inventoryOpen: ID,
          children: (0, sk.jsxs)("div", {
            className: "Baf2QuestTracker",
            style: hs,
            children: [null !== mD.name && (0, sk.jsxs)("div", {
              className: "Baf2QuestTrackerBody",
              children: [(0, sk.jsx)(tS, {
                pulse: mD.pulse
              }), (0, sk.jsx)("div", {
                className: "Baf2QuestTrackerHead",
                children: (0, sk.jsxs)("span", {
                  className: "Baf2QuestEyebrow",
                  children: [WD, wD && (0, sk.jsx)("span", {
                    className: "Baf2QuestPlace",
                    role: "img",
                    "aria-label": vD(`${ls}questPlaceLabel`, {
                      n: String(wD[0]),
                      total: String(wD[1])
                    }),
                    children: vD(`${ls}questPlace`, {
                      n: String(wD[0]),
                      total: String(wD[1])
                    })
                  }), mD.tier && mD.core && !bD && (0, sk.jsx)(DI, {
                    core: mD.core,
                    t: vD
                  })]
                })
              }), (0, sk.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: vD(`${ls}${mD.name[0]}`, Us(mD.name[1]))
              }), (yD.length > 1 || eD) && (0, sk.jsxs)("div", {
                className: "Baf2QuestStepsLine",
                children: [yD.length > 1 && (0, sk.jsx)(EI, {
                  rows: yD,
                  t: vD
                }), eD && (0, sk.jsxs)("button", {
                  type: "button",
                  className: "Baf2QuestToggle",
                  "aria-expanded": kD,
                  onClick: () => {
                    TD(!kD)
                  },
                  children: [(0, sk.jsx)("span", {
                    className: "Baf2QuestToggleCount",
                    children: vD(`${ls}questStepsToggle`, {
                      done: String(SD),
                      total: String(yD.length)
                    })
                  }), (0, sk.jsx)("span", {
                    className: "Baf2QuestToggleChevron",
                    "aria-hidden": "true",
                    children: kD ? "\u25b4" : "\u25be"
                  })]
                })]
              }), (0, sk.jsxs)("ul", {
                className: "Baf2QuestChecklist",
                children: [jD.map(((DD, ED) => {
                  var kD;
                  const TD = DD.current && mD.depth;
                  return (0, sk.jsxs)(cD.Fragment, {
                    children: [(null !== (kD = VD[ED]) && void 0 !== kD ? kD : 0) > 0 && (0, sk.jsx)(GS, {
                      amount: VD[ED],
                      t: vD
                    }), (0, sk.jsx)(aI, {
                      row: DD,
                      view: mD,
                      t: vD,
                      extra: TD && (0, sk.jsx)(eS, {
                        depth: TD,
                        store: aD,
                        t: vD
                      })
                    })]
                  }, DD.id)
                })), (null !== (ED = VD[jD.length]) && void 0 !== ED ? ED : 0) > 0 && (0, sk.jsx)(GS, {
                  amount: VD[jD.length],
                  t: vD
                }), mD.also.length > 0 && (0, sk.jsx)(bS, {
                  also: mD.also,
                  view: mD,
                  t: vD
                })]
              }), kD && mD.reward && (0, sk.jsxs)("span", {
                className: "Baf2QuestReward",
                children: [vD(`${ls}questReward`), (0, sk.jsx)(gs, {
                  item: mD.reward
                }), Ys(vD, mD.itemNames[mD.reward], mD.reward)]
              })]
            }), mD.side && (0, sk.jsxs)("div", {
              className: "Baf2QuestTrackerBody Baf2QuestSideCard",
              children: [tm(mD, Date.now()) && (0, sk.jsx)(tS, {
                pulse: mD.sideCameUpAt
              }), (0, sk.jsx)("span", {
                className: "Baf2QuestEyebrow",
                children: vD(`${ls}questSide`)
              }), (0, sk.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: vD(`${ls}${mD.side.name[0]}`, Us(mD.side.name[1]))
              }), (0, sk.jsx)("ul", {
                className: "Baf2QuestChecklist",
                children: (0, sk.jsx)(aI, {
                  row: mD.side.row,
                  view: mD,
                  t: vD
                })
              })]
            })]
          })
        })
      })
    }
    const HS = "baf2ToastView";
    class QS {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
        this.covered = DD, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
      }
      get() {
        return this.view
      }
      show(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.covered()) return this.covering = {
          message: DD,
          holdMs: ED
        }, void(this.coveredTimer ??= setInterval((() => {
          if (this.covered()) return;
          const DD = this.dropCovered();
          DD && this.show(DD.message, DD.holdMs)
        }), 250));
        const aD = this.dropCovered();
        null !== aD && (aD.holdMs > 0 || "baf2ToastCelebrate" === aD.message.baf2ToastStyle) && "baf2ToastCelebrate" !== DD.baf2ToastStyle && this.show(aD.message, aD.holdMs);
        const cD = this.holdUntil - Date.now();
        if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== DD.baf2ToastStyle && cD > 0) return this.pending = {
          message: DD,
          holdMs: ED
        }, void(this.pendingTimer ??= setTimeout((() => {
          this.pendingTimer = null;
          const DD = this.pending;
          this.pending = null, DD && this.present(DD.message, DD.holdMs)
        }), cD));
        this.present(DD, ED)
      }
      dispose() {
        this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
      }
      present(DD, ED) {
        this.clearTimers(), this.pending = null;
        const aD = null !== this.view && !this.view.leaving;
        this.view = {
          id: this.nextId++,
          text: DD.baf2ToastText,
          style: DD.baf2ToastStyle,
          swapped: aD,
          leaving: !1
        }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === DD.baf2ToastStyle ? 1500 : ED), this.Ou();
        const cD = Math.min(8e3, Math.max(1e3, DD.baf2ToastMs));
        this.timer = setTimeout((() => {
          this.leave()
        }), cD)
      }
      leave() {
        this.view && (this.view = {
          ...this.view,
          leaving: !0
        }, this.Ou(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.Ou()
        }), 200))
      }
      clearTimers() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      dropCovered() {
        null !== this.coveredTimer && (clearInterval(this.coveredTimer), this.coveredTimer = null);
        const DD = this.covering;
        return this.covering = null, DD
      }
      Ou() {
        Wm.l.Ou(HS, this.view, !0)
      }
    }
    var rS = aD(85),
      qS = aD(2007);
    const BS = {
      baf2ToastInfo: "Info",
      baf2ToastWarn: "Warn",
      baf2ToastGold: "Gold",
      baf2ToastCelebrate: "Celebrate"
    };

    function JS(DD) {
      let {
        store: ED
      } = DD;
      const aD = (0, Ls.i)(HS, ED.get()),
        cD = null !== (0, Tm.w)(),
        mD = aD && (0, sk.jsxs)("div", {
          className: Im()("Baf2Toast", BS[aD.style], {
            Swapped: aD.swapped,
            Leaving: aD.leaving
          }),
          role: "status",
          "data-passing-over-row": "",
          children: ["baf2ToastCelebrate" === aD.style && (0, sk.jsx)("span", {
            className: "Baf2ToastStar",
            "aria-hidden": "true",
            children: "\u2605"
          }), (0, sk.jsx)("span", {
            className: "Baf2ToastText SmallTextBold",
            children: (0, sk.jsx)(Vm.c, {
              text: aD.text
            })
          })]
        }, aD.id);
      return cD ? (0, rS.createPortal)((0, sk.jsx)("div", {
        className: "Baf2ToastAboveMenu",
        children: mD
      }), (0, qS.d)()) : (0, sk.jsx)(jS.e, {
        children: mD
      })
    }
    const RS = "baf2AreaView";
    class XS {
      constructor() {
        this.view = null, this.nextId = 1, this.timer = null, this.held = null
      }
      get() {
        return this.view
      }
      dropHeld() {
        this.held = null
      }
      arrive(DD, ED) {
        ED && function(DD) {
          return "home" === DD.baf2AreaPlace && void 0 !== DD.baf2AreaNameText
        }(DD) ? this.held = DD : this.show(DD)
      }
      release() {
        const DD = this.held;
        null !== DD && this.show(DD)
      }
      show(DD) {
        this.clearTimer(), this.held = null;
        const ED = void 0 === DD.baf2AreaResetMinutes ? 3800 : 5e3;
        this.view = {
          id: this.nextId++,
          area: DD,
          ms: ED
        }, this.Ou(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.Ou()
        }), ED)
      }
      dispose() {
        this.clearTimer(), this.held = null, this.view = null
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      Ou() {
        Wm.l.Ou(RS, this.view, !0)
      }
    }

    function oS(DD) {
      var ED;
      let {
        store: aD
      } = DD;
      const {
        t: cD
      } = (0, Cm.H)(), mD = (0, Ls.i)(RS, aD.get());
      if (!mD) return null;
      const {
        area: kD
      } = mD, TD = kD.baf2AreaResetMinutes;
      return (0, sk.jsxs)("div", {
        className: "Baf2AreaBanner",
        "data-baf2-place": kD.baf2AreaPlace,
        style: {
          "--baf2-area-ms": `${mD.ms}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, sk.jsx)("div", {
          className: "Baf2AreaBannerBand",
          "aria-hidden": "true"
        }), kD.baf2AreaHeading && (0, sk.jsx)("span", {
          className: "Baf2AreaBannerHeading",
          children: cD(kD.baf2AreaHeading)
        }), (0, sk.jsx)("strong", {
          className: "Baf2AreaBannerName",
          children: null !== (ED = kD.baf2AreaNameText) && void 0 !== ED ? ED : cD(kD.baf2AreaName)
        }), kD.baf2AreaNote && (0, sk.jsx)("span", {
          className: "Baf2AreaBannerNote",
          children: cD(kD.baf2AreaNote)
        }), void 0 !== TD && (0, sk.jsx)("span", {
          className: "Baf2AreaBannerReset",
          children: cD("buildAFactory2Game:areaWildsReset", {
            time: vk(cD, 60 * TD)
          })
        })]
      }, mD.id)
    }
    const LS = "baf2GearGauge";
    class xS {
      constructor() {
        this.view = null, this.lingerTimer = null
      }
      get() {
        return this.view
      }
      iy(DD) {
        var ED;
        if (this.clearLinger(), null === DD.gearPowerKind) return void this.set(null);
        const aD = "jetpack" === DD.gearPowerKind && (cD = DD.gearChargeState, mD = DD.gearCharge, "flying" === cD || "charging" === cD || "outOfCharge" === cD || "ceiling" === cD || "offPlot" === cD || "noPower" === cD && mD <= 0);
        var cD, mD;
        const kD = !0 === (null === (ED = this.view) || void 0 === ED ? void 0 : ED.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
          TD = aD || "jetpack" === DD.gearPowerKind && kD;
        this.set({
          gauge: DD,
          jetShown: TD
        }), TD && !aD && (this.lingerTimer = setTimeout((() => {
          this.lingerTimer = null, this.view && this.set({
            ...this.view,
            jetShown: !1
          })
        }), 1500))
      }
      dispose() {
        this.clearLinger(), this.view = null
      }
      set(DD) {
        this.view = DD, Wm.l.Ou(LS, DD, !0)
      }
      clearLinger() {
        null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
      }
    }
    const iS = {
      charging: "buildAFactory2Game:gearJetCharging",
      noPower: "buildAFactory2Game:gearJetNoPower",
      offPlot: "buildAFactory2Game:gearJetOffPlotLine",
      ceiling: "buildAFactory2Game:gearJetCeilingLine"
    };

    function zS(DD) {
      let {
        store: ED
      } = DD;
      const aD = (0, Ls.i)(LS, ED.get());
      return aD ? "jetpack" === aD.gauge.gearPowerKind ? (0, sk.jsx)(fS, {
        view: aD
      }) : (0, sk.jsx)(lS, {
        gauge: aD.gauge
      }) : null
    }

    function fS(DD) {
      let {
        view: ED
      } = DD;
      const {
        t: aD
      } = (0, Cm.H)(), {
        gauge: cD
      } = ED, mD = cD.gearChargeMax > 0 ? Math.max(0, Math.min(1, cD.gearCharge / cD.gearChargeMax)) : 0, kD = iS[cD.gearChargeState], TD = kD ? aD(kD) : null;
      return (0, sk.jsxs)("div", {
        className: Im()("Baf2JetArc", {
          Shown: ED.jetShown,
          Low: mD < .2,
          Warm: mD >= .2 && mD < .5
        }),
        style: {
          "--baf2-jet-fill": "" + 100 * (1 - mD)
        },
        "aria-hidden": !ED.jetShown,
        children: [(0, sk.jsxs)("svg", {
          viewBox: "-50 -50 100 100",
          children: [(0, sk.jsx)("path", {
            className: "Baf2JetArcTrack",
            d: hS,
            pathLength: 100
          }), (0, sk.jsx)("path", {
            className: "Baf2JetArcFill",
            d: hS,
            pathLength: 100
          })]
        }), (0, sk.jsxs)("span", {
          className: "Baf2JetArcPct",
          children: [Math.round(100 * mD), "%"]
        }), TD && (0, sk.jsx)("span", {
          className: "Baf2JetArcLine SmallTextBold",
          children: TD
        })]
      })
    }

    function lS(DD) {
      let {
        gauge: ED
      } = DD;
      const {
        t: aD
      } = (0, Cm.H)(), cD = function(DD, ED) {
        switch (ED.gearPowerKind) {
          case "skyPack":
            return DD("buildAFactory2Game:gearSkyPack", {
              charge: ED.gearCharge,
              max: ED.gearChargeMax
            });
          case "arcCaster":
          case "novaBlade":
            return DD("buildAFactory2Game:gearIslandDraw", {
              power: mE(ED.gearIslandPower),
              cost: mE(ED.gearCostPerUse)
            });
          case "barrier":
            return DD("buildAFactory2Game:gearBarrier", {
              shield: Math.round(ED.gearCharge),
              max: ED.gearChargeMax,
              power: mE(ED.gearIslandPower)
            });
          default:
            return null
        }
      }(aD, ED);
      return null === cD ? null : (0, sk.jsx)(jS.e, {
        children: (0, sk.jsx)("div", {
          className: Im()("Baf2GearPill SmallTextBold", {
            NoPower: "noPower" === ED.gearChargeState || "outOfCharge" === ED.gearChargeState
          }),
          role: "status",
          children: cD
        })
      })
    }
    const hS = (() => {
      const DD = DD => {
        const ED = DD * Math.PI / 180;
        return `${(40*Math.cos(ED)).toFixed(2)} ${(40*Math.sin(ED)).toFixed(2)}`
      };
      return `M ${DD(160)} A 40 40 0 1 1 ${DD(380)}`
    })();
    class YS {
      constructor(DD) {
        this.onElement = DD, this.island = null, this.labels = new Map, this.snapshot = [], this.changes = 0, this.elements = new Map, this.refs = new Map, this.countElements = new Map, this.countRefs = new Map, this.countWords = String, this.listeners = new Set
      }
      iy(DD) {
        let ED = DD.baf2LabelsReset || DD.baf2LabelsIsland !== this.island;
        ED && (this.labels.clear(), this.island = DD.baf2LabelsIsland);
        for (const [aD, cD, mD, kD, TD] of DD.baf2LabelsList) {
          const DD = `${aD},${cD},${mD}`,
            vD = this.labels.get(DD);
          null === kD ? ED = this.labels.delete(DD) || ED : vD && vD.item === kD && (vD.count === TD || vD.count >= 0 && TD >= 0) ? vD.count !== TD && (vD.count = TD, this.writeCount(DD, TD)) : (this.labels.set(DD, {
            key: DD,
            pos: [aD, cD, mD],
            item: kD,
            count: TD
          }), this.writeCount(DD, TD), ED = !0)
        }
        if (this.changes++, ED) {
          this.snapshot = [...this.labels.values()];
          for (const DD of this.listeners) DD()
        }
      }
      bindCount(DD) {
        const ED = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${DD}`;
        let aD = this.countRefs.get(ED);
        return aD || (aD = aD => {
          var cD, mD;
          aD ? (this.countElements.set(ED, aD), this.writeCount(DD, null !== (cD = null === (mD = this.labels.get(DD)) || void 0 === mD ? void 0 : mD.count) && void 0 !== cD ? cD : -1)) : (this.countElements.delete(ED), this.countRefs.delete(ED))
        }, this.countRefs.set(ED, aD)), aD
      }
      setCountWords(DD) {
        this.countWords = DD;
        for (const [ED, aD] of this.labels) this.writePart(`words|${ED}`, DD(aD.count), aD.count)
      }
      writeCount(DD, ED) {
        this.writePart(`bare|${DD}`, kk(ED), ED), this.countElements.has(`words|${DD}`) && this.writePart(`words|${DD}`, this.countWords(ED), ED)
      }
      writePart(DD, ED, aD) {
        const cD = this.countElements.get(DD);
        if (!cD || aD < 0) return;
        const mD = cD.firstChild;
        mD && 3 === mD.nodeType && !mD.nextSibling ? mD.nodeValue !== ED && (mD.nodeValue = ED) : cD.textContent !== ED && (cD.textContent = ED)
      }
      list() {
        return this.snapshot
      }
      at(DD) {
        return this.labels.get(`${DD[0]},${DD[1]},${DD[2]}`)
      }
      version() {
        return this.changes
      }
      subscribe(DD) {
        return this.listeners.add(DD), () => {
          this.listeners.delete(DD)
        }
      }
      bind(DD) {
        let ED = this.refs.get(DD);
        return ED || (ED = ED => {
          const aD = this.elements.get(DD);
          var cD, mD;
          aD && (null === (cD = this.onElement) || void 0 === cD || cD.call(this, aD, !1));
          ED ? (this.elements.set(DD, ED), null === (mD = this.onElement) || void 0 === mD || mD.call(this, ED, !0)) : (this.elements.delete(DD), this.refs.delete(DD))
        }, this.refs.set(DD, ED)), ED
      }
      onAfterRender(DD, ED, aD, cD) {
        for (const mD of this.snapshot) {
          const kD = this.elements.get(mD.key);
          if (!kD) continue;
          if (cD(mD.key)) {
            (0, zy.d)(kD, !0);
            continue
          }
          const TD = (0, py.c)(kD, DD, ED, mD.pos, 1.1, 24);
          TD && aD.add(TD, kD, 0, !1)
        }
      }
    }
    const US = (0, cD.memo)((function(DD) {
        let {
          item: ED
        } = DD;
        return (0, sk.jsx)("div", {
          className: "Baf2IslandLabelIcon",
          children: (0, sk.jsx)(jm.e, {
            itemName: ED,
            amount: 0
          })
        })
      })),
      pS = (0, cD.memo)((function(DD) {
        let {
          label: ED,
          bindRef: aD,
          countRef: cD,
          wordsRef: mD
        } = DD;
        return (0, sk.jsxs)("div", {
          className: "Baf2IslandLabel",
          ref: aD,
          hidden: !0,
          children: [(0, sk.jsx)(US, {
            item: ED.item
          }), ED.count >= 0 && (0, sk.jsxs)("span", {
            className: "Baf2IslandLabelCount SmallTextBold",
            children: [(0, sk.jsx)("span", {
              className: "Baf2IslandLabelWords",
              ref: mD
            }), (0, sk.jsx)("span", {
              className: "Baf2IslandLabelBare",
              ref: cD
            })]
          })]
        })
      })),
      gS = (0, cD.memo)((function(DD) {
        let {
          store: ED
        } = DD;
        const {
          t: aD
        } = (0, Cm.H)(), [mD, kD] = (0, cD.useState)((() => ED.list()));
        return (0, cD.useEffect)((() => (kD(ED.list()), ED.subscribe((() => {
          kD(ED.list())
        })))), [ED]), (0, cD.useEffect)((() => {
          ED.setCountWords((DD => aD("buildAFactory2Game:labelSiloCount", {
            count: kk(DD)
          })))
        }), [ED, aD]), (0, sk.jsx)("div", {
          className: "Baf2IslandLabels",
          children: mD.map((DD => -2 === DD.count ? null : (0, sk.jsx)(pS, {
            label: DD,
            bindRef: ED.bind(DD.key),
            countRef: ED.bindCount(DD.key),
            wordsRef: ED.bindCount(DD.key, "words")
          }, DD.key)))
        })
      })),
      ZS = {
        read: () => !0,
        write: () => {}
      };

    function OS(DD) {
      return `${DD[0]},${DD[1]},${DD[2]}`
    }

    function dS(DD) {
      let [ED, aD, cD, mD, kD, TD, vD, nD, sD, ID, uD, yD] = DD;
      const SD = void 0 === uD || void 0 === yD ? function(DD) {
        return [Math.floor((DD - 1) / 2), 0]
      }(kD) : [uD, yD];
      return {
        kind: 0 === nD ? "reactor" : "battery",
        box: ra([ED, aD, cD], mD, kD, TD, vD, SD),
        formed: 1 === sD,
        level: ID
      }
    }
    class DC {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ZS;
        this.guideSetting = DD, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = DD.read()
      }
      iy(DD) {
        var ED;
        const aD = new Map;
        for (const cD of DD.baf2RxPlanList) {
          const DD = dS(cD);
          aD.set(OS(DD.box.ctrl), DD)
        }
        this.plans = aD, this.layouts = new Map((null !== (ED = DD.baf2RxLayouts) && void 0 !== ED ? ED : []).map((DD => {
          let [ED, aD, cD, mD] = DD;
          return [OS([ED, aD, cD]), mD]
        }))), this.predicted.clear(), DD.baf2RxFormedAt && (this.formed = {
          ctrl: DD.baf2RxFormedAt,
          receivedAt: performance.now()
        });
        for (const cD of [...this.startersOff]) {
          const DD = aD.get(cD);
          DD && !DD.formed || this.startersOff.delete(cD)
        }
        this.changed()
      }
      all() {
        return [...this.plans.keys()].map((DD => this.planByKey(DD)))
      }
      planAt(DD) {
        return this.planByKey(OS(DD))
      }
      predictSize(DD, ED) {
        this.predicted.set(OS(DD), ED), this.changed()
      }
      unpredict(DD) {
        this.predicted.delete(OS(DD)) && this.changed()
      }
      lastFormed() {
        return this.formed
      }
      layoutOf(DD) {
        var ED;
        const aD = OS(DD);
        return this.predicted.has(aD) ? null : null !== (ED = this.layouts.get(aD)) && void 0 !== ED ? ED : null
      }
      showsStarter(DD) {
        return !this.startersOff.has(OS(DD))
      }
      setStarter(DD, ED) {
        const aD = OS(DD);
        ED ? this.startersOff.delete(aD) : this.startersOff.add(aD), this.changed()
      }
      guideOn() {
        return this.guide
      }
      setGuide(DD) {
        this.guide = DD, this.guideSetting.write(DD), this.changed()
      }
      getVersion() {
        return this.version
      }
      subscribe(DD) {
        return this.listeners.add(DD), () => {
          this.listeners.delete(DD)
        }
      }
      dispose() {
        this.plans.clear(), this.predicted.clear(), this.startersOff.clear(), this.layouts.clear(), this.listeners.clear(), this.formed = null
      }
      planByKey(DD) {
        const ED = this.plans.get(DD);
        if (!ED) return null;
        const aD = this.predicted.get(DD);
        return aD ? {
          ...ED,
          box: Ba(ED.box, ED.kind, aD[0], aD[1], aD[2])
        } : ED
      }
      changed() {
        this.version++;
        for (const DD of this.listeners) DD()
      }
    }
    var EC = aD(879),
      aC = aD(66229);

    function cC(DD, ED) {
      const aD = DD.w - 2,
        cD = DD.d - 2;
      return 1 === function(DD, ED, aD, cD) {
        const [mD, kD, TD] = DD;
        if (Number(mD <= 2) + Number(kD <= 2) + Number(TD <= 2) >= 2) return function(DD, ED, aD) {
          return (DD + ED + aD) % 2 === 0 ? 1 : 3
        }(ED, aD, cD);
        const [vD, nD] = mD >= kD && mD >= TD ? [aD, cD] : kD >= TD ? [ED, cD] : [ED, aD];
        return vD % 2 === 0 && nD % 2 === 0 ? 1 : 3
      }([aD, DD.h - 2, cD], ED % aD, Math.floor(ED / (aD * cD)), Math.floor(ED / aD) % cD) ? "rod" : "channel"
    }

    function mC(DD, ED, aD) {
      if ("reactor" !== DD.kind || DD.formed || !ED) return !1;
      const cD = Xa(DD.box);
      for (let mD = 0; mD < cD; mD++) {
        const DD = aD(mD);
        if (null !== DD && ba(DD)) return !1
      }
      return !0
    }

    function kC(DD, ED, aD, cD, mD) {
      var kD;
      let TD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const vD = fa(DD.box, ED),
        nD = Ua(DD.kind, vD, aD);
      if ("wrong" === nD || "blocked" === nD) return "wrong";
      if (!mD) return null;
      if ("inside" === vD && "reactor" === DD.kind && "Air" === Wa(aD)) {
        if (null !== TD) {
          var sD;
          const aD = ou[Lu(TD, la(DD.box, ED))];
          return aD && null !== (sD = kn(aD)) && void 0 !== sD ? sD : null
        }
        if (cD) return cC(DD.box, la(DD.box, ED))
      }
      if ("missing" !== nD) return null;
      const ID = pa(DD.kind, vD);
      return null === ID ? null : null !== (kD = kn(ID)) && void 0 !== kD ? kD : null
    }
    const TC = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function vC(DD, ED, aD) {
      const cD = aD => {
        const cD = ED(ia(DD.box, aD));
        return null !== cD && function(DD, ED) {
          return "reactor" !== DD.kind || ED !== La(DD.box) && "inside" !== fa(DD.box, ED)
        }(DD, aD) && "ok" !== Ua(DD.kind, fa(DD.box, aD), cD)
      };
      if (aD) {
        const kD = za(DD.box, [Math.floor(aD[0]), Math.floor(aD[1]), Math.floor(aD[2])]);
        if (kD >= 0 && (cD(kD) || (mD = kD, "reactor" === DD.kind && "inside" === fa(DD.box, mD) && "Air" === ED(ia(DD.box, mD))))) return kD
      }
      var mD;
      const kD = Xa(DD.box);
      for (let TD = 0; TD < kD; TD++)
        if (cD(TD)) return TD;
      return -1
    }

    function nC(DD, ED) {
      return Math.floor(ED / (DD.w * DD.d))
    }

    function sC(DD, ED, aD) {
      return aD >= 0 && nC(DD, ED) > nC(DD, aD)
    }

    function IC(DD, ED) {
      return ED >= 0 && DD.h >= 3 && nC(DD, ED) === DD.h - 1
    }

    function uC(DD) {
      const ED = Wa(DD);
      return ED === na || "Collider" === ED || "Laser" === ED || ED.startsWith("_Collider ")
    }

    function yC(DD, ED, aD, cD) {
      if (cD(DD)) return null;
      if (!TC.every((ED => {
          let [cD, mD, kD] = ED;
          const TD = aD([DD[0] + cD, DD[1] + mD, DD[2] + kD]);
          return null !== TD && !ta("reactor", TD) && "reactor" !== wa(TD)
        }))) return null;
      const mD = Ka("reactor").min,
        kD = ra([DD[0], DD[1], DD[2]], function(DD, ED) {
          const aD = ED[0] - (DD[0] + .5),
            cD = ED[2] - (DD[2] + .5);
          return Math.abs(aD) >= Math.abs(cD) ? aD >= 0 ? 2 : 4 : cD >= 0 ? 1 : 3
        }(DD, ED), mD, mD, mD, qa("reactor", mD)),
        TD = La(kD);
      let vD = !0;
      for (let nD = 0; nD < Xa(kD) && vD; nD++) {
        if (nD === TD) continue;
        const DD = ia(kD, nD),
          ED = aD(DD);
        vD = !cD(DD) && (null === ED || !uC(ED))
      }
      return {
        box: kD,
        fits: vD
      }
    }
    const SC = mn,
      CC = "baf2Goal",
      FC = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 0],
        [1, 1, 0],
        [0, 1, 1],
        [1, 1, 1]
      ],
      jC = {
        rgb: [1, .93, .45],
        alpha: 1
      },
      VC = .4;

    function eC(DD, ED) {
      let [aD, cD, mD] = DD;
      const kD = (0, aC.s)([aD - .02, cD - .02, mD - .02], [aD + 1.02, cD + 1.02, mD + 1.02], .07);
      return ED && (kD.push([
        [aD + .5, cD + 1 + .7, mD + .5],
        [.08, 1.4, .08]
      ]), kD.push([
        [aD + .5, cD + 1 + 1.4 + .2, mD + .5],
        [VC, VC, VC]
      ])), kD
    }

    function bC(DD, ED) {
      let [aD, cD, mD] = ED;
      return DD.isBlockInLoadedChunk(aD, cD, mD) ? DD.blockIdToBlockName(DD.getBlockId(aD, cD, mD)) : null
    }
    let WC = null;
    const wC = new Set;
    let MC = null;

    function AC(DD) {
      WC = DD;
      for (const ED of wC) ED(DD)
    }
    class PC {
      constructor(DD) {
        var ED;
        this.plans = DD, this.lastCheckMs = -1 / 0, this.lastRescanMs = -1 / 0, this.storeVersion = -1, this.chunkVersions = new Map, this.shownKey = "", this.meshes = [], this.cues = [], this.goal = null, this.startsBattery = !1, this.unwatch = void 0, this.unwatch = (ED = DD => {
          var ED, aD;
          this.setGoal(null !== (ED = null === DD || void 0 === DD ? void 0 : DD.goal) && void 0 !== ED ? ED : null, null !== (aD = null === DD || void 0 === DD ? void 0 : DD.startsBattery) && void 0 !== aD && aD)
        }, MC ??= [Wm.l.subscribe("setDirectionArrow", (DD => {
          let {
            id: ED,
            position: aD,
            text: cD
          } = DD;
          ED === CC && AC({
            goal: [Math.floor(aD[0]), Math.floor(aD[1]), Math.floor(aD[2])],
            startsBattery: JSON.stringify(null !== cD && void 0 !== cD ? cD : null).includes("arrowStartBattery")
          })
        })), Wm.l.subscribe("clearDirectionArrow", (DD => {
          let {
            id: ED
          } = DD;
          null !== ED && ED !== CC || AC(null)
        }))], wC.add(ED), ED(WC), () => {
          wC.delete(ED)
        })
      }
      onAfterRender(DD, ED) {
        const aD = performance.now();
        if (this.cues.length > 0) {
          const ED = .55 + .45 * Math.sin(aD / 1100 * Math.PI * 2);
          for (const aD of this.cues) DD.setGameMesh(aD, {
            visibility: ED
          })
        }
        if (aD - this.lastCheckMs < 150) return;
        this.lastCheckMs = aD;
        const cD = this.plans.all().filter((DD => {
            const [aD, cD, mD] = DD.box.ctrl;
            return (!DD.formed || null !== this.plans.layoutOf(DD.box.ctrl)) && (aD - ED[0]) ** 2 + (cD - ED[1]) ** 2 + (mD - ED[2]) ** 2 <= 2304
          })),
          mD = function(DD, ED) {
            const aD = EC.f.Sy,
              cD = new Map;
            for (const kD of ED) {
              const ED = ia(kD.box, 0),
                TD = ia(kD.box, Xa(kD.box) - 1),
                vD = [Math.min(ED[0], TD[0]), Math.min(ED[1], TD[1]), Math.min(ED[2], TD[2])].map((DD => Math.floor(DD / aD))),
                nD = [Math.max(ED[0], TD[0]), Math.max(ED[1], TD[1]), Math.max(ED[2], TD[2])].map((DD => Math.floor(DD / aD)));
              for (let aD = vD[0]; aD <= nD[0]; aD++)
                for (let ED = vD[1]; ED <= nD[1]; ED++)
                  for (let kD = vD[2]; kD <= nD[2]; kD++) {
                    var mD;
                    cD.set(`${aD},${ED},${kD}`, null !== (mD = DD.getChunkVersion(aD, ED, kD)) && void 0 !== mD ? mD : -1)
                  }
            }
            return cD
          }(DD, cD);
        this.plans.getVersion() === this.storeVersion && (function(DD, ED) {
          if (DD.size !== ED.size) return !1;
          for (const [aD, cD] of DD)
            if (ED.get(aD) !== cD) return !1;
          return !0
        }(mD, this.chunkVersions) || aD - this.lastRescanMs < 600) || (this.lastRescanMs = aD, this.storeVersion = this.plans.getVersion(), this.chunkVersions = mD, this.redraw(DD, cD))
      }
      dispose(DD) {
        this.unwatch(), WC = null, this.clearMeshes(DD), this.chunkVersions.clear(), this.shownKey = ""
      }
      setGoal(DD, ED) {
        var aD;
        (null === DD || void 0 === DD ? void 0 : DD.join()) === (null === (aD = this.goal) || void 0 === aD ? void 0 : aD.join()) && ED === this.startsBattery || (this.goal = DD, this.startsBattery = ED, this.storeVersion = -1)
      }
      redraw(DD, ED) {
        const aD = ED => bC(DD, ED),
          cD = new Map,
          mD = [],
          kD = this.plans.guideOn();
        for (const sD of ED) {
          const DD = kD && mC(sD, this.plans.showsStarter(sD.box.ctrl), (DD => aD(ia(sD.box, DD)))),
            ED = "reactor" === sD.kind ? this.plans.layoutOf(sD.box.ctrl) : null,
            TD = kD && !sD.formed ? vC(sD, aD, this.goal) : -1;
          TD >= 0 && mD.push([ia(sD.box, TD), IC(sD.box, TD)]);
          const vD = Xa(sD.box);
          for (let mD = 0; mD < vD; mD++) {
            const vD = ia(sD.box, mD),
              nD = aD(vD),
              ID = null === nD ? null : kC(sD, mD, nD, DD, kD, ED);
            if (null !== ID) {
              const DD = "wrong" !== ID && sC(sD.box, mD, TD),
                ED = DD ? `${ID}Dim` : ID;
              let aD = cD.get(ED);
              aD || (aD = {
                draw: {
                  ghost: ID,
                  dim: DD
                },
                list: []
              }, cD.set(ED, aD)), aD.list.push(vD)
            }
          }
        }
        if (kD && this.startsBattery && this.goal) {
          const [DD, ED, mD] = this.goal, kD = [];
          for (const [cD, TD, vD] of FC) {
            const nD = [DD + cD, ED + TD, mD + vD];
            "Air" === aD(nD) && kD.push(nD)
          }
          if (kD.length > 0) {
            var TD;
            const DD = null !== (TD = cD.get("cell")) && void 0 !== TD ? TD : {
              draw: {
                ghost: "cell",
                dim: !1
              },
              list: []
            };
            DD.list.push(...kD), cD.set("cell", DD)
          }
        }
        const vD = [...cD.keys()].sort(),
          nD = [...vD.map((DD => `${DD}:${cD.get(DD).list.join(";")}`)), `cue:${mD.join(";")}`].join("|");
        if (nD !== this.shownKey) {
          this.shownKey = nD, this.clearMeshes(DD);
          for (const ED of vD) {
            const {
              draw: aD,
              list: mD
            } = cD.get(ED);
            this.meshes.push(this.build(DD, aD, mD))
          }
          for (const [ED, aD] of mD) this.cues.push((0, aC.m)(DD, eC(ED, aD), jC))
        }
      }
      build(DD, ED, aD) {
        let {
          ghost: cD,
          dim: mD
        } = ED;
        const {
          size: kD,
          colour: TD,
          alpha: vD
        } = SC[cD], nD = aD[0], sD = [], ID = [];
        for (const [uD, yD, SD] of aD)(0, aC.h)(sD, ID, [uD - nD[0] + .5, yD - nD[1] + .5, SD - nD[2] + .5], [kD, kD, kD]);
        return DD.createGameMesh({
          positions: sD,
          indices: ID
        }, {
          rgb: TD,
          alpha: vD * (mD ? .3 : 1)
        }, nD)
      }
      clearMeshes(DD) {
        for (const ED of [...this.meshes, ...this.cues]) DD.disposeGameMesh(ED);
        this.meshes = [], this.cues = []
      }
    }
    const NC = [.56, .83, 1],
      GC = [1, .3, .25];
    class tC {
      constructor(DD) {
        this.plans = DD, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(DD, ED, aD) {
        var cD;
        const mD = performance.now();
        if (mD - this.lastCheckMs < 150) return;
        this.lastCheckMs = mD;
        const kD = ED => bC(DD, ED),
          TD = null === (cD = DD.gJ(ED)) || void 0 === cD ? void 0 : cD.name,
          vD = TD && "Reactor Frame" === Wa(TD) ? DD.getTargetedBlock() : null,
          nD = vD ? [vD.NK[0], vD.NK[1], vD.NK[2]] : null,
          sD = null !== nD && "Air" === kD(nD) && nD.every(((DD, ED) => Math.abs(DD + .5 - aD[ED]) <= 8)) ? yC(nD, aD, kD, (DD => this.inPlan(DD))) : null,
          ID = sD ? `${sD.box.ctrl.join()}|${sD.box.rot}|${sD.fits}` : "";
        ID !== this.shownKey && this.show(DD, ID, sD)
      }
      dispose(DD) {
        this.clear(DD), this.shownKey = ""
      }
      inPlan(DD) {
        return this.plans.all().some((ED => za(ED.box, DD) >= 0))
      }
      show(DD, ED, aD) {
        if (this.clear(DD), this.shownKey = ED, !aD) return;
        const {
          box: cD,
          fits: mD
        } = aD, kD = mD ? NC : GC, {
          lo: TD,
          hi: vD
        } = un(cD);
        this.meshes.push((0, aC.m)(DD, (0, aC.s)(TD, vD, .05), {
          rgb: kD,
          alpha: 1
        }));
        const nD = [],
          sD = ia(cD, 0)[1];
        for (let ID = 0; ID < cD.w * cD.d; ID++) {
          const [DD, , ED] = ia(cD, ID);
          nD.push([
            [DD + .5, sD + .02 + .01, ED + .5],
            [.94, .04, .94]
          ])
        }
        this.meshes.push((0, aC.m)(DD, nD, {
          rgb: kD,
          alpha: .25
        }))
      }
      clear(DD) {
        for (const ED of this.meshes) DD.disposeGameMesh(ED);
        this.meshes = []
      }
    }
    const KC = "buildAFactory2Game:";

    function HC(DD, ED, aD) {
      const cD = DD => {
          const [aD, cD, mD] = DD.box.ctrl;
          return aD === ED[0] && cD === ED[1] && mD === ED[2]
        },
        mD = DD.find((DD => cD(DD) || za(DD.box, ED) >= 0));
      if (!mD) return null;
      const kD = function(DD, ED, aD) {
        const {
          w: cD,
          h: mD,
          d: kD
        } = DD.box, TD = "reactor" === DD.kind ? `${KC}rxTitle` : `${KC}batTitle`;
        if (DD.formed) return {
          key: `${KC}lookPlanFormed`,
          kindKey: TD,
          w: cD,
          h: mD,
          d: kD,
          count: 0
        };
        let vD = 0,
          nD = 0;
        for (let ID = 0; ID < Xa(DD.box); ID++) {
          const ED = aD(ia(DD.box, ID)),
            cD = null === ED ? "ok" : Ua(DD.kind, fa(DD.box, ID), ED);
          vD += "missing" === cD ? 1 : 0, nD += "wrong" === cD || "blocked" === cD ? 1 : 0
        }
        const sD = function(DD, ED, aD) {
          if (ED < 0 || null === aD) return;
          const cD = fa(DD.box, ED),
            mD = Ua(DD.kind, cD, aD);
          return "blocked" === mD ? `${KC}lookWhy_blocked` : "wrong" === mD ? "ctrl" === cD ? `${KC}lookWhy_ctrl` : `${KC}lookWhy_reactor_${cD}` : void 0
        }(DD, za(DD.box, ED), aD([ED[0], ED[1], ED[2]]));
        if (vD > 0) return {
          key: `${KC}lookPlanToBuild`,
          kindKey: TD,
          w: cD,
          h: mD,
          d: kD,
          count: vD,
          why: sD
        };
        if (nD > 0) return {
          key: `${KC}lookPlanTakeOut`,
          kindKey: TD,
          w: cD,
          h: mD,
          d: kD,
          count: nD,
          why: sD
        };
        return {
          key: "reactor" === DD.kind ? `${KC}lookPlanNoRods` : `${KC}lookPlanDone`,
          kindKey: TD,
          w: cD,
          h: mD,
          d: kD,
          count: 0
        }
      }(mD, ED, aD);
      return "reactor" === mD.kind && cD(mD) ? {
        ...kD,
        ctrl: !0
      } : kD
    }

    function QC(DD, ED) {
      return DD === ED || null !== DD && null !== ED && DD.key === ED.key && DD.kindKey === ED.kindKey && DD.w === ED.w && DD.h === ED.h && DD.d === ED.d && DD.count === ED.count && DD.why === ED.why && DD.ctrl === ED.ctrl
    }

    function rC() {
      return performance.now()
    }
    class qC {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rC;
        this.now = DD, this.sentAt = void 0, this.sentAt = DD()
      }
      answered() {
        return this.age() > Mm.b
      }
      age() {
        return this.now() - this.sentAt
      }
    }
    class BC {
      constructor() {
        this.echoes = []
      }
      add(DD) {
        this.echoes = this.echoes.filter((DD => !DD.answered())), this.echoes.push(DD)
      }
      answered() {
        var DD, ED;
        return null === (DD = null === (ED = this.echoes.at(-1)) || void 0 === ED ? void 0 : ED.answered()) || void 0 === DD || DD
      }
      agreeCounts() {
        return this.echoes.slice(0, -1).every((DD => DD.answered()))
      }
      age() {
        var DD, ED;
        return null !== (DD = null === (ED = this.echoes.at(-1)) || void 0 === ED ? void 0 : ED.age()) && void 0 !== DD ? DD : null
      }
      clear() {
        this.echoes = []
      }
    }
    class JC {
      constructor(DD) {
        this.send = DD, this.value = null, this.sent = null, this.echoes = new BC, this.down = !1, this.timer = null
      }
      shown(DD) {
        return null === this.value ? DD : this.down || this.value !== this.sent ? this.value : DD === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), DD) : this.value
      }
      pendingFor(DD) {
        return null !== this.value && this.value === this.sent && DD !== this.value ? this.echoes.age() : null
      }
      assume(DD, ED) {
        this.disarm(), this.down = !1, this.value = DD, this.sent = DD, this.echoes.clear(), this.echoes.add(ED)
      }
      press() {
        this.down = !0
      }
      drag(DD) {
        this.value = DD, this.arm(this.down ? 1e3 : 400)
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
      arm(DD) {
        this.disarm(), this.timer = setTimeout((() => {
          this.timer = null, this.flush()
        }), DD)
      }
      disarm() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class RC {
      constructor() {
        this.pending = new Map
      }
      set(DD, ED, aD) {
        var cD;
        const mD = null !== (cD = this.pending.get(DD)) && void 0 !== cD ? cD : {
          on: ED,
          echoes: new BC
        };
        mD.on = ED, mD.echoes.add(aD), this.pending.set(DD, mD)
      }
      shown(DD) {
        let ED = DD;
        for (const [aD, {
            on: cD,
            echoes: mD
          }] of this.pending) 0 !== (DD & aD) === cD && mD.agreeCounts() || mD.answered() ? this.pending.delete(aD) : ED = cD ? ED | aD : ED & ~aD;
        return ED
      }
      pendingMask() {
        let DD = 0;
        for (const ED of this.pending.keys()) DD |= ED;
        return DD
      }
      pendingFor(DD) {
        let ED = null;
        for (const [cD, {
            on: mD,
            echoes: kD
          }] of this.pending) {
          if (void 0 !== DD && 0 !== (DD & cD) === mD) continue;
          const TD = kD.age();
          var aD;
          if (null !== TD) ED = Math.max(null !== (aD = ED) && void 0 !== aD ? aD : 0, TD)
        }
        return ED
      }
      clear() {
        this.pending.clear()
      }
    }
    class XC {
      constructor() {
        this.dims = null, this.echoes = new BC, this.unmet = null
      }
      shown(DD) {
        var ED;
        return this.dims && (oC(this.dims, DD) && this.echoes.agreeCounts() || this.echoes.answered()) && (oC(this.dims, DD) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (ED = this.dims) && void 0 !== ED ? ED : DD
      }
      takeUnmet() {
        const DD = this.unmet;
        return this.unmet = null, DD
      }
      set(DD, ED) {
        this.dims = DD, this.echoes.add(ED)
      }
      pendingFor(DD) {
        return null === this.dims || DD && oC(this.dims, DD) ? null : this.echoes.age()
      }
      clear() {
        this.dims = null, this.unmet = null, this.echoes.clear()
      }
    }

    function oC(DD, ED) {
      return DD[0] === ED[0] && DD[1] === ED[1] && DD[2] === ED[2]
    }
    class LC {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rC;
        this.now = DD, this.taps = new Map
      }
      tap(DD, ED, aD) {
        return !this.busy(DD) && (this.taps.set(DD, {
          at: this.now(),
          done: ED
        }), aD(), !0)
      }
      settle(DD) {
        for (const [ED, aD] of [...this.taps]) aD.done(DD) && this.taps.delete(ED)
      }
      busy(DD) {
        const ED = this.taps.get(DD);
        return !!ED && (!(this.now() - ED.at >= Mm.b) || (this.taps.delete(DD), !1))
      }
      busyIds() {
        const DD = new Set;
        for (const ED of [...this.taps.keys()]) this.busy(ED) && DD.add(ED);
        return DD
      }
      clear() {
        this.taps.clear()
      }
    }

    function xC() {
      return performance.now()
    }

    function iC(DD) {
      const ED = DD.baf2RxNeed.map((DD => {
        let [ED, aD] = DD;
        return [ED, aD]
      }));
      return JSON.stringify([DD.baf2RxFormed, ED, DD.baf2RxBad, DD.baf2RxCells])
    }

    function zC(DD, ED) {
      const aD = 0 !== (ED & qD),
        cD = 0 !== (DD.baf2RxFlags & qD);
      return !aD || cD || "running" !== DD.baf2RxState && "idle" !== DD.baf2RxState ? !aD && cD && "scram" === DD.baf2RxState && DD.baf2RxFuel > 0 ? "idle" : DD.baf2RxState : "scram"
    }

    function fC(DD) {
      return JSON.stringify([DD.baf2BatFormed, DD.baf2BatNeed, DD.baf2BatBad])
    }

    function lC(DD) {
      return DD.join(",")
    }
    class hC {
      constructor() {
        this.listeners = new Set
      }
      subscribe(DD) {
        return this.listeners.add(DD), () => {
          this.listeners.delete(DD)
        }
      }
      notify() {
        for (const DD of this.listeners) DD()
      }
      clear() {
        this.listeners.clear()
      }
    }
    class YC {
      constructor() {
        this.lastAt = -1 / 0, this.lastUntil = -1 / 0
      }
      heard(DD, ED) {
        this.lastAt = DD, this.lastUntil = DD + ED
      }
      answered(DD) {
        return this.lastAt >= DD || DD < this.lastUntil
      }
    }
    class UC {
      constructor(DD, ED) {
        this.send = DD, this.now = ED, this.hold = new XC, this.picked = null, this.notTaken = null
      }
      shown(DD) {
        const ED = this.hold.shown(DD);
        if (this.hold.takeUnmet() && this.picked) {
          var aD;
          const {
            plans: ED,
            ctrl: cD,
            at: mD
          } = this.picked;
          this.picked = null, ED.unpredict(cD), null === (aD = this.notTaken) || void 0 === aD || aD.call(this, DD, mD)
        }
        return ED
      }
      pendingFor(DD) {
        return this.hold.pendingFor(DD)
      }
      OC(DD, ED, aD) {
        DD.predictSize(ED, aD), this.picked = {
          plans: DD,
          ctrl: ED,
          at: this.now()
        }, this.send(rD(ED, "plan", ...aD)), this.hold.set(aD, new qC(this.now))
      }
      clear() {
        this.hold.clear(), this.picked = null
      }
    }
    class pC {
      constructor(DD, ED, aD) {
        let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xC;
        this.plans = DD, this.readInterior = ED, this.sendRequest = aD, this.now = cD, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new RC, this.throttle = void 0, this.oneShots = void 0, this.listeners = new hC, this.redraw = null, this.size = new UC(aD, cD), this.oneShots = new LC(cD), this.throttle = new JC((DD => this.sendEchoed("throttle", DD)))
      }
      set(DD) {
        !DD.baf2RxOpen && this.raw && lC(this.raw.baf2RxAt) === lC(DD.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(DD), this.Ou(DD)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(DD) {
        this.size.notTaken = DD
      }
      resize(DD) {
        this.raw && (this.size.OC(this.plans, this.raw.baf2RxAt, DD), this.Ou(this.raw))
      }
      toggleStarter() {
        if (!this.raw) return;
        const DD = this.raw.baf2RxAt;
        this.plans.setStarter(DD, !this.plans.showsStarter(DD)), this.Ou(this.raw)
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.raw && this.Ou(this.raw)
      }
      confirmOverdrive() {
        this.odConfirmed = !0, this.raw && this.Ou(this.raw)
      }
      send(DD) {
        if (this.raw) {
          for (var ED = arguments.length, aD = new Array(ED > 1 ? ED - 1 : 0), cD = 1; cD < ED; cD++) aD[cD - 1] = arguments[cD];
          this.sendRequest(rD(this.raw.baf2RxAt, DD, ...aD))
        }
      }
      tap(DD, ED) {
        this.raw && this.oneShots.tap(DD, function(DD, ED) {
          if ("start" === DD) return DD => 0 === (DD.baf2RxFlags & qD);
          if ("odConfirm" === DD) return DD => 0 !== (DD.baf2RxFlags & BD);
          const aD = iC(ED);
          return DD => iC(DD) !== aD
        }(DD, this.raw), ED) && ("start" === DD && (this.startedAt = this.now()), this.Ou(this.raw))
      }
      shutDown() {
        this.startGuard() || this.setFlag(qD, !0)
      }
      startGuard() {
        return null !== this.startedAt && this.now() - this.startedAt < 400
      }
      setFlag(DD, ED) {
        if (!this.raw) return;
        const aD = DD === qD ? this.sendEchoed(ED ? "scram" : "start") : this.sendEchoed("od", ED ? 1 : 0);
        this.flags.set(DD, ED, aD), ED && DD === qD && this.throttle.assume(0, aD), this.Ou(this.raw)
      }
      throttlePress() {
        this.throttle.press()
      }
      throttleDrag(DD) {
        this.throttle.drag(DD), this.raw && this.Ou(this.raw)
      }
      throttleRelease() {
        this.throttle.release(), this.raw && this.Ou(this.raw)
      }
      subscribe(DD) {
        return this.listeners.subscribe(DD)
      }
      closed() {
        this.throttle.release()
      }
      dispose() {
        this.closed(), this.throttle.clear(), this.flags.clear(), this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.raw = null, this.looksOf = null, this.listeners.clear()
      }
      sendEchoed(DD) {
        for (var ED = arguments.length, aD = new Array(ED > 1 ? ED - 1 : 0), cD = 1; cD < ED; cD++) aD[cD - 1] = arguments[cD];
        return this.sendRequest(rD(this.raw.baf2RxAt, DD, ...aD)), new qC(this.now)
      }
      Ou(DD) {
        var ED;
        this.raw = DD;
        const aD = this.flags.shown(DD.baf2RxFlags),
          cD = {
            ...DD,
            baf2RxFlags: aD,
            baf2RxTarget: this.throttle.shown(DD.baf2RxTarget),
            baf2RxState: zC(DD, aD)
          },
          mD = this.size.shown(cD.baf2RxDims),
          kD = this.throttle.pendingFor(),
          TD = [this.throttle.pendingFor(DD.baf2RxTarget), this.flags.pendingFor(DD.baf2RxFlags), this.size.pendingFor(DD.baf2RxDims)].some((DD => null !== DD)),
          vD = this.oneShots.busyIds(),
          nD = cD.baf2RxAt;
        let sD, ID, uD = null,
          yD = [Math.max(0, mD[0] - 2), Math.max(0, mD[1] - 2), Math.max(0, mD[2] - 2)];
        if (cD.baf2RxFormed) {
          const [DD, ED, aD] = cD.baf2RxDims;
          yD = [Math.max(0, DD - 2), Math.max(0, ED - 2), Math.max(0, aD - 2)], sD = Array.from(cD.baf2RxCells, Number), ID = `${yD.join(",")}:${cD.baf2RxCells}`
        } else {
          var SD;
          const DD = null === (SD = this.plans.planAt(nD)) || void 0 === SD ? void 0 : SD.box,
            ED = DD ? Ba(DD, "reactor", ...mD) : ra(nD, 1, ...mD, qa("reactor", mD[0])),
            aD = this.readInterior(ED);
          uD = qv(yD, aD), sD = aD, ID = `${yD.join(",")}:${aD.join("")}`
        }(null === (ED = this.looksOf) || void 0 === ED ? void 0 : ED.key) !== ID && (this.looksOf = {
          key: ID,
          looks: Lv(yD, sD)
        }), this.view = {
          status: cD,
          dims: mD,
          plan: uD,
          inner: yD,
          looks: this.looksOf.looks,
          starter: this.plans.showsStarter(nD),
          odConfirmed: this.odConfirmed || 0 !== (cD.baf2RxFlags & xD),
          guide: this.plans.guideOn(),
          throttlePending: null !== kD,
          pendingFlags: this.flags.pendingMask(),
          busy: vD,
          startGuard: this.startGuard()
        }, this.listeners.notify(), (TD || vD.size > 0 || this.startGuard()) && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.raw && this.Ou(this.raw)
        }), 250))
      }
    }
    class gC {
      constructor(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xC;
        this.plans = DD, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new hC, this.redraw = null, this.size = new UC(ED, aD), this.oneShots = new LC(aD)
      }
      set(DD) {
        !DD.baf2BatOpen && this.view && lC(this.view.status.baf2BatAt) === lC(DD.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(DD), this.Ou(DD)
      }
      tap(DD, ED) {
        if (!this.view) return;
        const aD = fC(this.view.status);
        this.oneShots.tap(DD, (DD => fC(DD) !== aD), ED) && this.Ou(this.view.status)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(DD) {
        this.size.notTaken = DD
      }
      resize(DD) {
        this.view && (this.size.OC(this.plans, this.view.status.baf2BatAt, DD), this.Ou(this.view.status))
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.view && this.Ou(this.view.status)
      }
      subscribe(DD) {
        return this.listeners.subscribe(DD)
      }
      dispose() {
        this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
      }
      Ou(DD) {
        const ED = this.size.shown(DD.baf2BatDims),
          aD = this.oneShots.busyIds();
        this.view = {
          status: DD,
          dims: ED,
          capacity: Dn(ED, DD.baf2BatDims) ? DD.baf2BatCapacity : zv(...ED),
          guide: this.plans.guideOn(),
          busy: aD
        }, this.listeners.notify(), aD.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.view && this.Ou(this.view.status)
        }), 250))
      }
    }
    const ZC = "buildAFactory2Game:";

    function OC() {
      var DD;
      const ED = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
      if (!ED) return null;
      const aD = ED.querySelector(".ExitButton");
      return function(DD, ED) {
        const aD = ED ? ED.left - 8 : DD.right;
        return {
          left: DD.left,
          top: DD.top,
          width: Math.max(0, aD - DD.left),
          height: DD.height
        }
      }(ED.getBoundingClientRect(), null !== (DD = null === aD || void 0 === aD ? void 0 : aD.getBoundingClientRect()) && void 0 !== DD ? DD : null)
    }
    const dC = (0, cD.memo)((function(DD) {
      let {
        store: ED
      } = DD;
      const {
        t: aD
      } = (0, Cm.H)(), [mD, kD] = (0, cD.useState)((() => ED.get())), [TD, vD] = (0, cD.useState)((() => performance.now()));
      (0, cD.useEffect)((() => (kD(ED.get()), ED.subscribe((() => {
        kD(ED.get()), vD(performance.now())
      })))), [ED]);
      const {
        alarm: nD,
        boomAt: sD
      } = mD, ID = null !== nD && null !== nD.secs, [uD, yD] = (0, cD.useState)(null);
      (0, cD.useEffect)((() => {
        if (!ID) return;
        yD(OC());
        const DD = setInterval((() => {
          vD(performance.now()), yD(OC())
        }), 250);
        return () => {
          clearInterval(DD)
        }
      }), [ID]);
      const [SD, CD] = (0, cD.useState)(!1);
      return (0, cD.useEffect)((() => {
        if (sD === -1 / 0) return;
        CD(!0);
        const DD = setTimeout((() => {
          CD(!1)
        }), 1300);
        return () => {
          clearTimeout(DD)
        }
      }), [sD]), (0, sk.jsxs)(sk.Fragment, {
        children: [null !== nD && (0, sk.jsx)("div", {
          className: "Baf2RxSiren",
          role: "alert",
          children: aD(nD.hot ? `${ZC}rxAlarmSiren` : `${ZC}rxAlarmDamaged`, {
            amount: String(nD.damage)
          })
        }), null !== nD && null !== nD.secs && (0, sk.jsx)("div", {
          className: uD ? "Baf2RxCountdown Docked" : "Baf2RxCountdown",
          style: null !== uD && void 0 !== uD ? uD : void 0,
          "aria-live": "assertive",
          children: aD(`${ZC}rxAlarmCountdown`, {
            amount: String((FD = nD.secs, jD = TD - nD.receivedAt, Math.max(1, Math.ceil(FD - jD / 1e3))))
          })
        }), SD && (0, sk.jsx)("div", {
          className: "Baf2RxBoom"
        })]
      });
      var FD, jD
    }));
    class DF {
      constructor() {
        this.byReactor = new Map, this.snapshot = {
          alarm: null,
          boomAt: -1 / 0
        }, this.listeners = new Set
      }
      iy(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const aD = DD.baf2RxAlarmAt.join(",");
        let cD = this.snapshot.boomAt;
        if (DD.baf2RxAlarmBoom) this.byReactor.delete(aD), cD = ED;
        else if (DD.baf2RxAlarmDamage <= 0) this.byReactor.delete(aD);
        else {
          var mD;
          this.byReactor.set(aD, {
            damage: DD.baf2RxAlarmDamage,
            secs: null !== (mD = DD.baf2RxAlarmSecs) && void 0 !== mD ? mD : null,
            hot: !0 === DD.baf2RxAlarmHot,
            receivedAt: ED
          })
        }
        this.Ou(cD)
      }
      retain(DD) {
        let ED = !1;
        for (const aD of [...this.byReactor.keys()]) DD.has(aD) || (this.byReactor.delete(aD), ED = !0);
        ED && this.Ou(this.snapshot.boomAt)
      }
      has(DD) {
        return this.byReactor.has(DD)
      }
      get() {
        return this.snapshot
      }
      subscribe(DD) {
        return this.listeners.add(DD), () => {
          this.listeners.delete(DD)
        }
      }
      dispose() {
        this.listeners.clear(), this.byReactor.clear()
      }
      Ou(DD) {
        let ED = null;
        for (const aD of this.byReactor.values())(!ED || aD.damage > ED.damage) && (ED = aD);
        this.snapshot = {
          alarm: ED,
          boomAt: DD
        };
        for (const aD of this.listeners) aD()
      }
    }
    const EF = {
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

    function aF(DD) {
      return [DD[0], DD[1], DD[2]]
    }

    function cF(DD) {
      return `${DD[0]},${DD[1]},${DD[2]}`
    }
    class mF {
      constructor(DD) {
        if (this.plans = DD, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
            var DD;
            return {
              active: this.glows.flatMap((DD => {
                let {
                  record: ED
                } = DD;
                return ED ? [ED] : []
              })),
              log: [...null !== (DD = this.devLog) && void 0 !== DD ? DD : []]
            }
          }, this.devLog && "undefined" !== typeof window) {
          window.baf2Glows = this.devAccessor
        }
      }
      glowLog() {
        var DD;
        return null !== (DD = this.devLog) && void 0 !== DD ? DD : []
      }
      check(DD, ED, aD) {
        const cD = new Set(ED.map((DD => cF(DD.box.ctrl))));
        for (const TD of function(DD, ED) {
            const aD = [],
              cD = new Map(DD);
            DD.clear();
            for (const mD of ED) {
              const ED = OS(mD.box.ctrl),
                kD = mD.formed ? mD.level : 0;
              DD.set(ED, kD), kD > 0 && 0 === cD.get(ED) && aD.push(mD)
            }
            return aD
          }(this.levels, this.plans.all())) cD.has(cF(TD.box.ctrl)) && this.show(DD, TD, "on", aD);
        const mD = this.plans.lastFormed();
        if (null === mD || mD.receivedAt <= this.flashedAt) return null;
        this.flashedAt = mD.receivedAt;
        const kD = function(DD, ED) {
          var aD;
          const cD = OS(DD);
          return null !== (aD = ED.find((DD => OS(DD.box.ctrl) === cD))) && void 0 !== aD ? aD : null
        }(mD.ctrl, ED);
        return kD && this.show(DD, kD, "formed", aD), kD
      }
      fade(DD, ED) {
        0 !== this.glows.length && (this.glows = this.glows.filter((aD => {
          let {
            mesh: cD,
            glow: mD,
            startMs: kD,
            record: TD
          } = aD;
          const vD = (ED - kD) / EF[mD].ms;
          return vD >= 1 ? (DD.disposeGameMesh(cD), TD && (TD.endMs = ED), !1) : (DD.setGameMesh(cD, {
            visibility: "formed" === mD ? 1 - vD : Math.sin(Math.PI * vD)
          }), !0)
        })))
      }
      dispose(DD) {
        for (const {
            mesh: aD
          }
          of this.glows) DD.disposeGameMesh(aD);
        this.glows = [], this.levels.clear();
        const ED = "undefined" !== typeof window ? window : null;
        (null === ED || void 0 === ED ? void 0 : ED.baf2Glows) === this.devAccessor && delete ED.baf2Glows
      }
      show(DD, ED, aD, cD) {
        const {
          lo: mD,
          hi: kD
        } = un(ED.box);
        let TD = null;
        this.devLog && (TD = {
          glow: aD,
          ctrl: aF(ED.box.ctrl),
          lo: aF(mD),
          hi: aF(kD),
          startMs: cD,
          endMs: null
        }, this.devLog.push(TD), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
          mesh: this.build(DD, aD, (0, aC.s)(mD, kD, EF[aD].thick)),
          glow: aD,
          startMs: cD,
          record: TD
        })
      }
      build(DD, ED, aD) {
        const cD = (0, aC.m)(DD, aD, {
          rgb: EF[ED].colour,
          alpha: 1
        });
        return DD.setGameMesh(cD, {
          visibility: 0
        }), cD
      }
    }
    const kF = 1 / .6,
      TF = {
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
        blendMode: Cv.d.Standard,
        soft: !0
      },
      vF = {
        ...TF,
        size: [.25, .4],
        count: 2
      };

    function nF(DD) {
      return {
        colours: [DD, DD],
        alpha: 1,
        size: [.05, .08],
        life: [.4, .7],
        power: [.8, 1.4],
        lift: -3,
        spread: .6,
        count: 2,
        blendMode: Cv.d.Add,
        soft: !1
      }
    }
    const sF = nF([150, 225, 255]),
      IF = nF([185, 145, 255]),
      uF = ["Deep Drill", "Shatter Mill", "Sky Tap"];

    function yF(DD) {
      const ED = AE[DD];
      return null === ED.fuelSlot || UE(ED) ? uF.includes(DD) ? IF : sF : TF
    }
    const SF = {
        kind: "smokePuff"
      },
      CF = [.2, .025, .2];

    function FF(DD, ED) {
      const [
        [aD, cD, mD],
        [kD, TD, vD]
      ] = DD.colours;
      return {
        texture: DD.soft ? SF : "square_particle",
        capacity: ED,
        minLifeTime: DD.life[0] / kF,
        maxLifeTime: DD.life[1] / kF,
        minEmitPower: DD.power[0] * kF,
        maxEmitPower: DD.power[1] * kF,
        minSize: DD.size[0],
        maxSize: DD.size[1],
        emitRate: 0,
        gravity: [0, DD.lift * kF * kF, 0],
        dir1: [-DD.spread, 1, -DD.spread],
        dir2: [DD.spread, 1, DD.spread],
        colorGradients: [{
          timeFraction: 0,
          minColor: [aD, cD, mD, DD.alpha],
          maxColor: [kD, TD, vD, DD.alpha]
        }, {
          timeFraction: 1,
          minColor: [aD, cD, mD, 0],
          maxColor: [kD, TD, vD, 0]
        }],
        blendMode: DD.blendMode
      }
    }
    class jF {
      constructor(DD) {
        this.fixed = DD, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
      }
      puff(DD, ED, aD) {
        var cD;
        if (aD === this.lastFrame) return !1;
        this.lastFrame = aD;
        const mD = this.at;
        mD[0] = ED[0] + .5, mD[1] = ED[1] + 1.025, mD[2] = ED[2] + .5;
        const kD = null !== (cD = this.fixed) && void 0 !== cD ? cD : vD() ? vF : TF;
        let TD = this.particles.get(kD);
        return TD || (TD = DD.createParticles(function(DD) {
          return FF(DD, Math.ceil(12 * DD.count * DD.life[1]) + DD.count)
        }(kD), {
          pos: mD,
          half: CF
        }), this.particles.set(kD, TD)), TD.moveTo(mD), TD.emit(kD.count), !0
      }
      dispose() {
        for (const DD of this.particles.values()) DD.stop();
        this.particles.clear()
      }
    }
    class VF {
      constructor() {
        this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this.frame = 0
      }
      index(DD) {
        this.indexed = !0;
        for (const ED of VE) {
          const aD = yF(ED);
          for (let cD = 1; cD <= 4; cD++) {
            const mD = DD.blockNameToBlockId(`${ED}|meta|rot${cD}|Running`, !0);
            if (null === mD) continue;
            let kD = this.pufferIndexByStyle.get(aD);
            void 0 === kD && (kD = this.pufferList.push(new jF(aD === TF ? null : aD)) - 1, this.pufferIndexByStyle.set(aD, kD)), this.pufferIndexById[mD] = kD + 1
          }
        }
      }
      onAfterRender(DD, ED) {
        this.indexed || this.index(DD);
        const aD = performance.now(),
          cD = 0 === this.lastMs ? 0 : Math.min(aD - this.lastMs, 250) / 1e3;
        this.lastMs = aD, this.frame++, DD.particlesEnabled() ? (this.scan(DD, ED), this.puff(DD, cD)) : this.sources = []
      }
      dispose() {
        for (const DD of this.pufferList) DD.dispose();
        this.sources = [], this.found = []
      }
      scan(DD, ED) {
        0 === this.scanRow && (this.origin = [Math.floor(ED[0]) - 12, Math.floor(ED[1]) - 6, Math.floor(ED[2]) - 12]);
        const aD = Math.min(this.scanRow + 16, 325),
          [cD, mD, kD] = this.origin,
          TD = this.hits;
        TD.length = 0;
        for (let vD = this.scanRow; vD < aD; vD++) {
          const ED = cD + vD % 25,
            aD = mD + Math.floor(vD / 25);
          DD.scanBlocks(ED, aD, kD, ED + 1, aD + 1, kD + 25, this.pufferIndexById, TD)
        }
        for (let vD = 0; vD < TD.length; vD += 4) {
          const DD = TD[vD + 3];
          this.found.push({
            pos: [TD[vD], TD[vD + 1], TD[vD + 2]],
            Ln: DD,
            puffer: this.pufferList[this.pufferIndexById[DD] - 1]
          })
        }
        this.scanRow = aD, 325 === aD && (this.sources = this.found, this.found = [], this.scanRow = 0)
      }
      puff(DD, ED) {
        const aD = this.sources.length;
        if (0 !== aD) {
          this.budget = Math.min(this.budget + Math.min(aD / 1.2, 12) * ED, 2);
          for (let ED = 0; ED < aD && this.budget >= 1; ED++) {
            const ED = this.sources[this.cursor % aD];
            this.cursor = (this.cursor + 1) % aD, DD.getBlockId(ED.pos[0], ED.pos[1], ED.pos[2]) === ED.Ln && (ED.puffer.puff(DD, ED.pos, this.frame) && this.budget--)
          }
        } else this.budget = 0
      }
    }
    const eF = {
        ...nF([190, 255, 150]),
        size: [.16, .26],
        life: [.6, 1],
        power: [1, 1.8],
        count: 5
      },
      bF = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];

    function WF(DD) {
      return 0 === DD.spots.length ? 0 : Math.min(1 * DD.level, 4)
    }

    function wF(DD) {
      return 0 === DD.glass.length ? 0 : Math.min(.75 * DD.level, 3)
    }

    function MF(DD) {
      return `${DD.ctrl.join(",")}:${DD.rot}:${DD.cu},${DD.cv}:${DD.w},${DD.h},${DD.d}`
    }

    function AF(DD, ED) {
      const aD = ED.w - 2,
        cD = ED.h - 2,
        mD = ED.d - 2,
        kD = [];
      for (let TD = 0; TD < aD * cD * mD; TD++) {
        const vD = TD % aD,
          nD = Math.floor(TD / aD) % mD,
          sD = Math.floor(TD / (aD * mD));
        if (vD > 0 && vD < aD - 1 && nD > 0 && nD < mD - 1 && sD > 0 && sD < cD - 1) continue;
        const ID = ia(ED, ha(ED, TD)),
          uD = bC(DD, ID);
        if (null !== uD && "Fuel Rod" === Wa(uD))
          for (const ED of bF) {
            const aD = [ID[0] + ED[0], ID[1] + ED[1], ID[2] + ED[2]];
            NF(DD, aD) && kD.push(GF(aD, ED))
          }
      }
      return kD
    }

    function PF(DD, ED) {
      const {
        lo: aD,
        hi: cD
      } = un(ED), mD = [];
      for (let kD = aD[0]; kD < cD[0]; kD++)
        for (let ED = aD[1]; ED < cD[1]; ED++) {
          const TD = kD === aD[0] || kD === cD[0] - 1 || ED === aD[1] || ED === cD[1] - 1 ? 1 : Math.max(1, cD[2] - 1 - aD[2]);
          for (let vD = aD[2]; vD < cD[2]; vD += TD) {
            const TD = [kD, ED, vD];
            if (!NF(DD, TD)) continue;
            const nD = kD === aD[0] ? bF[1] : kD === cD[0] - 1 ? bF[0] : vD === aD[2] ? bF[5] : vD === cD[2] - 1 ? bF[4] : ED === aD[1] ? bF[3] : bF[2];
            mD.push(GF(TD, nD))
          }
        }
      return mD
    }

    function NF(DD, ED) {
      const aD = bC(DD, ED);
      return null !== aD && "Reactor Glass" === Wa(aD)
    }

    function GF(DD, ED) {
      return [
        [DD[0] + .5 + .55 * ED[0], DD[1] + .5 + .55 * ED[1], DD[2] + .5 + .55 * ED[2]],
        [0 === ED[0] ? .4 : .02, 0 === ED[1] ? .4 : .02, 0 === ED[2] ? .4 : .02]
      ]
    }
    class tF {
      constructor() {
        this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
      }
      update(DD, ED, aD, cD) {
        const mD = [],
          kD = new Set;
        for (const sD of ED) {
          var TD, vD, nD;
          const {
            box: ED
          } = sD;
          if ("reactor" !== sD.kind || sD.level <= 0 || (ED.ctrl[0] - aD[0]) ** 2 + (ED.ctrl[1] - aD[1]) ** 2 + (ED.ctrl[2] - aD[2]) ** 2 > 576) continue;
          const ID = MF(ED);
          kD.add(ID);
          let uD = this.spots.get(ID);
          if ((!uD || cD - uD.at > 3e3) && (uD = {
              at: cD,
              spots: AF(DD, ED),
              glass: PF(DD, ED)
            }, this.spots.set(ID, uD)), 0 === uD.spots.length && 0 === uD.glass.length) continue;
          const yD = this.sparking.find((DD => DD.key === ID));
          mD.push({
            key: ID,
            level: sD.level,
            spots: uD.spots,
            glass: uD.glass,
            budget: null !== (TD = null === yD || void 0 === yD ? void 0 : yD.budget) && void 0 !== TD ? TD : 0,
            cursor: null !== (vD = null === yD || void 0 === yD ? void 0 : yD.cursor) && void 0 !== vD ? vD : 0,
            glassBudget: null !== (nD = null === yD || void 0 === yD ? void 0 : yD.glassBudget) && void 0 !== nD ? nD : 0
          })
        }
        for (const sD of this.spots.keys()) kD.has(sD) || this.spots.delete(sD);
        this.sparking = mD
      }
      emit(DD, ED, aD) {
        var cD;
        if (0 === this.sparking.length || !DD.particlesEnabled() || aD === this.lastFrame) return;
        this.lastFrame = aD;
        let mD = 0,
          kD = 0;
        for (const CD of this.sparking) mD += WF(CD), kD += wF(CD);
        const TD = mD > 8 ? 8 / mD : 1,
          vD = kD > 6 ? 6 / kD : 1;
        let nD, sD = null,
          ID = null;
        for (const CD of this.sparking) CD.budget = Math.min(CD.budget + WF(CD) * TD * ED, 2), CD.budget >= 1 && (!sD || CD.budget > sD.budget) && (sD = CD), CD.glassBudget = Math.min(CD.glassBudget + wF(CD) * vD * ED, 2), CD.glassBudget >= 1 && (!ID || CD.glassBudget > ID.glassBudget) && (ID = CD);
        if (sD) sD.budget--, nD = sD.spots[sD.cursor++ % sD.spots.length];
        else {
          if (!ID) return;
          ID.glassBudget--, nD = ID.glass[Math.floor(Math.random() * ID.glass.length)]
        }
        const [uD, yD] = nD, SD = null !== (cD = this.emitter) && void 0 !== cD ? cD : this.create(DD, uD, yD);
        SD.moveTo(uD, yD), SD.emit(eF.count)
      }
      dispose() {
        var DD;
        null === (DD = this.emitter) || void 0 === DD || DD.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
      }
      create(DD, ED, aD) {
        const cD = Math.ceil(14 * eF.count * eF.life[1]) + eF.count;
        return this.emitter = DD.createParticles(FF(eF, cD), {
          pos: ED,
          half: aD
        }), this.emitter
      }
    }
    const KF = [2, 3.2],
      HF = 1 / 3,
      QF = 1 / .6,
      rF = {
        texture: SF,
        capacity: Math.ceil(18 * KF[1]) + 4,
        minLifeTime: KF[0] / QF,
        maxLifeTime: KF[1] / QF,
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
        blendMode: Cv.d.Standard
      };
    class qF {
      constructor(DD) {
        this.plans = DD, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new tF, this.frame = 0, this.outline = new mF(DD)
      }
      onAfterRender(DD, ED, aD) {
        const cD = performance.now(),
          mD = 0 === this.lastMs ? 0 : Math.min(cD - this.lastMs, 250) / 1e3;
        if (this.lastMs = cD, this.outline.fade(DD, cD), this.puff(DD, mD, aD), this.sparks.emit(DD, mD, this.frame++), cD - this.lastCheckMs < 150) return;
        this.lastCheckMs = cD;
        const kD = this.plans.all().filter((DD => DD.formed && BF(DD.box.ctrl, aD) <= 4096));
        this.plumes = kD.filter((DD => "reactor" === DD.kind && DD.level > 0)).map((DD => ({
          box: DD.box,
          level: DD.level
        }))), this.updateHums(DD, ED, kD, aD), this.sparks.update(DD, kD, aD, cD), this.chimeFormed(DD, ED, kD, cD)
      }
      dispose(DD) {
        var ED;
        this.outline.dispose(DD), null === (ED = this.steam) || void 0 === ED || ED.dispose(), this.steam = null, this.sparks.dispose();
        for (const aD of this.hums.values()) aD.stop();
        this.hums.clear()
      }
      chimeFormed(DD, ED, aD, cD) {
        const mD = this.outline.check(DD, aD, cD);
        mD && DD.playSound(ED, "exp_levelup", .6, 1, {
          Oc: [mD.box.ctrl[0] + .5, mD.box.ctrl[1], mD.box.ctrl[2] + .5],
          maxHearDist: 64
        })
      }
      puff(DD, ED, aD) {
        const cD = this.plumes;
        if (0 === cD.length || !DD.particlesEnabled()) return void(this.plumeBudget = 0);
        const mD = cD.reduce(((DD, ED) => DD + 3 * ED.level), 0);
        if (this.plumeBudget = Math.min(this.plumeBudget + mD * ED, 3), this.plumeBudget < 1) return;
        this.plumeBudget--;
        let kD = this.plumeCursor % (mD / 3);
        this.plumeCursor++;
        let TD = cD[0];
        for (const uD of cD) {
          if (kD < uD.level) {
            TD = uD;
            break
          }
          kD -= uD.level
        }
        const {
          lo: vD,
          hi: nD
        } = un(TD.box);
        if (function(DD, ED, aD) {
            const cD = Math.max(DD[0] - aD[0], 0, aD[0] - ED[0]),
              mD = Math.max(DD[2] - aD[2], 0, aD[2] - ED[2]);
            return Math.hypot(cD, aD[1] - ED[1], mD)
          }(vD, nD, aD) < 6 && Math.random() > HF) return;
        const sD = [(vD[0] + nD[0]) / 2, nD[1] + .05, (vD[2] + nD[2]) / 2],
          ID = [(nD[0] - vD[0]) / 2 - .5, .05, (nD[2] - vD[2]) / 2 - .5];
        this.steam ??= DD.createParticles(rF, {
          pos: sD,
          half: ID
        }), this.steam.moveTo(sD, ID), this.steam.emit(1)
      }
      updateHums(DD, ED, aD, cD) {
        const mD = new Map;
        for (const TD of aD) "reactor" === TD.kind && TD.level > 0 && BF(TD.box.ctrl, cD) <= 576 && mD.set(`${kD=TD.box.ctrl,`${kD[0]},${kD[1]},${kD[2]}`}:${TD.level}`, TD);
        var kD;
        for (const [TD, vD] of this.hums) mD.has(TD) || (vD.stop(), this.hums.delete(TD));
        for (const [TD, vD] of mD) {
          if (this.hums.has(TD)) continue;
          const {
            lo: aD,
            hi: cD
          } = un(vD.box), mD = [(aD[0] + cD[0]) / 2, aD[1], (aD[2] + cD[2]) / 2], kD = DD.playSound(ED, "rocketEngineLoop", .08 + .06 * vD.level, .55, {
            Oc: mD,
            maxHearDist: 26,
            refDistance: 4
          }, !0);
          kD && this.hums.set(TD, kD)
        }
      }
    }

    function BF(DD, ED) {
      return (DD[0] - ED[0]) ** 2 + (DD[1] - ED[1]) ** 2 + (DD[2] - ED[2]) ** 2
    }
    class JF {
      constructor() {
        this.snapshot = {
          fuse: null,
          blast: null
        }, this.listeners = new Set
      }
      iy(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
        const cD = [DD.baf2BombAt[0], DD.baf2BombAt[1], DD.baf2BombAt[2]],
          mD = DD.baf2BombR;
        if (DD.baf2BombBoom) {
          const DD = Math.hypot(ED[0] - cD[0], ED[1] - cD[1], ED[2] - cD[2]);
          this.Ou({
            fuse: null,
            blast: {
              at: cD,
              r: mD,
              receivedAt: aD,
              distance: DD,
              flash: DD <= 3 * mD
            }
          })
        } else this.Ou({
          ...this.snapshot,
          fuse: DD.baf2BombMs > 0 ? {
            at: cD,
            r: mD,
            endsAt: aD + DD.baf2BombMs
          } : null
        })
      }
      get() {
        return this.snapshot
      }
      subscribe(DD) {
        return this.listeners.add(DD), () => {
          this.listeners.delete(DD)
        }
      }
      dispose() {
        this.listeners.clear(), this.snapshot = {
          fuse: null,
          blast: null
        }
      }
      Ou(DD) {
        this.snapshot = DD;
        for (const ED of this.listeners) ED()
      }
    }
    const RF = (0, cD.memo)((function(DD) {
      var ED;
      let {
        store: aD
      } = DD;
      const {
        t: mD
      } = (0, Cm.H)(), [kD, TD] = (0, cD.useState)((() => aD.get())), [vD, nD] = (0, cD.useState)((() => performance.now()));
      (0, cD.useEffect)((() => (TD(aD.get()), aD.subscribe((() => {
        TD(aD.get()), nD(performance.now())
      })))), [aD]);
      const {
        fuse: sD,
        blast: ID
      } = kD;
      (0, cD.useEffect)((() => {
        if (!sD) return;
        const DD = setInterval((() => {
          nD(performance.now())
        }), 250);
        return () => {
          clearInterval(DD)
        }
      }), [sD]);
      const [uD, yD] = (0, cD.useState)(!1);
      (0, cD.useEffect)((() => {
        if (null === ID || void 0 === ID || !ID.flash) return;
        yD(!0);
        const DD = setTimeout((() => {
          yD(!1)
        }), 2500);
        return () => {
          clearTimeout(DD)
        }
      }), [ID]);
      const SD = sD ? function(DD, ED) {
        return DD.endsAt <= ED ? 0 : Math.ceil((DD.endsAt - ED) / 1e3)
      }(sD, vD) : 0;
      return (0, sk.jsxs)(sk.Fragment, {
        children: [SD > 0 && (0, sk.jsx)("div", {
          className: "Baf2RxSiren Baf2BombSiren",
          role: "alert",
          children: mD("buildAFactory2Game:bombCountdown", {
            amount: String(SD),
            radius: String(null !== (ED = null === sD || void 0 === sD ? void 0 : sD.r) && void 0 !== ED ? ED : 0)
          })
        }), uD && (0, sk.jsx)("div", {
          className: "Baf2RxBoom Baf2BombFlash"
        })]
      })
    }));

    function XF(DD) {
      const ED = Math.min(4, Math.max(1, DD / 32));
      return {
        capHeight: Math.min(160, Math.max(40, 5 * DD / 4)),
        capSpread: Math.min(5 * DD / 8, 24 * ED),
        capThick: 6 * ED,
        stemHalfWidth: 3 * ED,
        puffScale: ED
      }
    }
    class oF {
      constructor() {
        this.held = !1
      }
      hold(DD) {
        DD.getCameraFar() < 1e3 && (DD.setCameraFar(1e3), this.held = !0)
      }
      release(DD) {
        this.held && (this.held = !1, DD.setCameraFar(null))
      }
    }
    const LF = 1 / .6,
      xF = [.2, .1, .2],
      iF = [
        ["cannonFire1", 1, .3],
        ["cannonFire2", .8, .25]
      ],
      zF = {
        count: 200,
        fromMs: 0,
        toMs: 2e4,
        life: [8, 10],
        size: [3, 5],
        blend: Cv.d.Standard,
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
      fF = {
        count: 280,
        fromMs: 2e3,
        toMs: 2e4,
        life: [10, 12],
        size: [7, 11],
        blend: Cv.d.Standard,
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
      lF = {
        count: 100,
        fromMs: 0,
        toMs: 900,
        life: [4, 5.5],
        size: [2, 3.5],
        blend: Cv.d.Standard,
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
      hF = {
        texture: SF,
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
        blendMode: Cv.d.Add
      };
    class YF {
      constructor(DD) {
        this.store = DD, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new oF, this.timers = []
      }
      onAfterRender(DD, ED) {
        const aD = performance.now(),
          cD = 0 === this.lastMs ? 0 : Math.min(aD - this.lastMs, 250) / 1e3;
        this.lastMs = aD;
        const {
          fuse: mD,
          blast: kD
        } = this.store.get();
        null !== kD && kD !== this.shownBlast && (this.shownBlast = kD, this.startBlast(DD, ED, kD, aD));
        const TD = DD.particlesEnabled();
        null !== mD && mD.endsAt > aD && TD ? this.emitBeacon(DD, mD, cD, aD) : this.beaconBudget = 0, null !== this.cloud && (aD - this.cloud.startMs > 33e3 ? this.disposeCloud(DD) : (this.far.hold(DD), TD && this.emitCloud(DD, cD, aD)))
      }
      dispose(DD) {
        var ED;
        null === (ED = this.beacon) || void 0 === ED || ED.dispose(), this.beacon = null, this.disposeCloud(DD);
        for (const aD of this.timers) clearTimeout(aD);
        this.timers.length = 0
      }
      emitBeacon(DD, ED, aD, cD) {
        const mD = ED.endsAt - cD < 5e3 ? 350 : 1e3,
          kD = .5 + .5 * Math.sin(2 * Math.PI * cD / mD);
        if (this.beaconBudget = Math.min(this.beaconBudget + 40 * kD * aD, 4), this.beaconBudget < 1) return;
        const TD = Math.floor(this.beaconBudget);
        this.beaconBudget -= TD;
        const [vD, nD, sD] = ED.at, ID = [vD + .5, nD + 1.1, sD + .5];
        this.beacon ??= DD.createParticles(hF, {
          pos: ID,
          half: xF
        }), this.beacon.moveTo(ID), this.beacon.emit(TD)
      }
      startBlast(DD, ED, aD, cD) {
        var mD;
        null === (mD = this.beacon) || void 0 === mD || mD.dispose(), this.beacon = null, this.disposeCloud(DD);
        const kD = (0, yv.isMobile)() ? .5 : 1;
        this.streams = [zF, fF, lF].map((DD => {
          const ED = Math.round(DD.count * kD);
          return {
            spec: DD,
            particles: null,
            rate: ED / ((DD.toMs - DD.fromMs) / 1e3),
            budget: 0,
            left: ED
          }
        })), this.cloud = {
          blast: aD,
          startMs: cD
        };
        const TD = Math.max(.25, 1 - aD.distance / (6 * aD.r)),
          vD = aD.distance / 150 * 1e3;
        this.timers.push(setTimeout((() => {
          for (const [aD, cD, mD] of iF) pF(DD, ED, aD, TD * cD, mD)
        }), vD))
      }
      emitCloud(DD, ED, aD) {
        const {
          blast: cD,
          startMs: mD
        } = this.cloud, kD = aD - mD, [TD, vD, nD] = cD.at, sD = XF(cD.r);
        for (const ID of this.streams) {
          const {
            spec: aD
          } = ID;
          if (ID.left <= 0 || kD < aD.fromMs) continue;
          ID.budget += ID.rate * ED;
          const mD = Math.min(Math.floor(ID.budget), ID.left);
          if (mD < 1) continue;
          ID.budget -= mD, ID.left -= mD;
          const uD = ID.particles ??= this.createStream(DD, aD, cD);
          if (aD === zF) {
            const DD = sD.stemHalfWidth;
            uD.moveTo([TD, vD + 1, nD], [DD, 1, DD])
          } else if (aD === fF) {
            const DD = sD.capSpread * Math.min(1, (kD - aD.fromMs) / 3e3),
              ED = Math.sqrt(Math.random()),
              cD = 2 * Math.random() * Math.PI,
              mD = Math.cos(cD) * ED,
              ID = Math.sin(cD) * ED,
              yD = TD + mD * DD,
              SD = nD + ID * DD,
              CD = sD.capThick,
              FD = vD + sD.capHeight + CD * (1 - ED * ED) * 2;
            uD.setDirections([.7 * mD, .05, .7 * ID], [mD, .2, ID]), uD.moveTo([yD, FD, SD], [CD, CD, CD])
          } else {
            this.ringAngle += 2.39996;
            const DD = Math.cos(this.ringAngle),
              ED = Math.sin(this.ringAngle);
            uD.setDirections([DD, .05, ED], [DD, .1, ED]), uD.moveTo([TD + 2 * DD, vD + .5, nD + 2 * ED], [0, .5, 0])
          }
          uD.emit(mD)
        }
      }
      createStream(DD, ED, aD) {
        const {
          r: cD
        } = aD, mD = Math.max(ED.life[0], cD / 25), kD = ED === lF ? [.9 * mD, mD] : ED.life, TD = XF(cD), vD = ED === lF ? 1 : TD.puffScale, nD = {
          texture: SF,
          capacity: ED.count + 4,
          minLifeTime: kD[0] / LF,
          maxLifeTime: kD[1] / LF,
          minSize: ED.size[0] * vD,
          maxSize: ED.size[1] * vD,
          minEmitPower: 0,
          maxEmitPower: 0,
          emitRate: 0,
          gravity: [0, ED.gravity * LF * LF, 0],
          colorGradients: [{
            timeFraction: 0,
            minColor: ED.from[0],
            maxColor: ED.from[1]
          }, {
            timeFraction: .6,
            minColor: UF(ED.from[0], ED.to[0]),
            maxColor: UF(ED.from[1], ED.to[1])
          }, {
            timeFraction: 1,
            minColor: ED.to[0],
            maxColor: ED.to[1]
          }],
          blendMode: ED.blend
        };
        if (ED === zF) {
          const DD = TD.capHeight / ((kD[0] + kD[1]) / 2);
          nD.minEmitPower = .9 * DD * LF, nD.maxEmitPower = 1.05 * DD * LF, nD.dir1 = [-.1, 1, -.1], nD.dir2 = [.1, 1, .1]
        } else ED === fF ? (nD.minEmitPower = 1.2, nD.maxEmitPower = 2, nD.dir1 = [-1, .05, -1], nD.dir2 = [1, .2, 1]) : (nD.minEmitPower = 39.583333333333336, nD.maxEmitPower = 41.66666666666667, nD.dir1 = [1, 0, 0], nD.dir2 = [1, 0, 0]);
        return DD.createParticles(nD, {
          pos: aD.at
        })
      }
      disposeCloud(DD) {
        for (const aD of this.streams) {
          var ED;
          null === (ED = aD.particles) || void 0 === ED || ED.dispose()
        }
        this.streams = [], this.cloud = null, this.far.release(DD)
      }
    }

    function UF(DD, ED) {
      return [(DD[0] + ED[0]) / 2, (DD[1] + ED[1]) / 2, (DD[2] + ED[2]) / 2, .75 * DD[3]]
    }

    function pF(DD, ED, aD, cD, mD) {
      try {
        DD.playSound(ED, aD, cD, mD)
      } catch (kD) {
        console.error(kD)
      }
    }
    const gF = {
        capacity: 720,
        perS: 100
      },
      ZF = {
        capacity: 320,
        perS: 44
      };
    class OF {
      constructor() {
        this.zone = null, this.endsAt = 0
      }
      start(DD, ED) {
        this.zone = {
          centre: [...DD.centre],
          r: DD.r,
          band: DD.band ? [DD.band[0], DD.band[1]] : void 0
        }, this.endsAt = ED
      }
      stop() {
        this.zone = null
      }
      iy(DD, ED) {
        const {
          baf2FalloutMs: aD,
          baf2FalloutAt: cD,
          baf2FalloutR: mD,
          baf2FalloutY: kD
        } = DD;
        aD > 0 && cD && void 0 !== mD ? this.start({
          centre: cD,
          r: mD,
          band: kD
        }, ED + aD) : this.stop()
      }
      perS(DD, ED, aD) {
        const cD = this.zone;
        if (!cD) return 0;
        const mD = this.endsAt - DD;
        return mD <= 0 ? (this.zone = null, 0) : cD.band && (ED[1] < cD.band[0] || ED[1] > cD.band[1]) || Math.hypot(ED[0] - cD.centre[0], ED[2] - cD.centre[2]) > cD.r ? 0 : aD.perS * Math.min(1, mD / 5e3)
      }
    }
    const dF = [5, 7],
      Dj = [24, 8, 24],
      Ej = .5,
      aj = 1 / .6,
      cj = [{
        rgba: [150, 150, 140, .85],
        share: .7
      }, {
        rgba: [120, 225, 90, .9],
        share: .3
      }];
    class mj {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, yv.isMobile)();
        this.state = new OF, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(DD) {
          return DD ? ZF : gF
        }(DD)
      }
      startFallout(DD, ED) {
        this.state.start(DD, ED)
      }
      stopFallout() {
        this.state.stop()
      }
      iy(DD) {
        this.state.iy(DD, performance.now())
      }
      onAfterRender(DD, ED) {
        var aD;
        const cD = performance.now(),
          mD = 0 === this.lastMs ? 0 : Math.min(cD - this.lastMs, 250) / 1e3;
        this.lastMs = cD;
        const kD = this.state.perS(cD, ED, this.tier);
        if (kD <= 0 || !DD.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + kD * mD, kD / 4);
        const TD = Math.floor(this.budget);
        if (TD < 1) return;
        this.budget -= TD;
        const vD = this.at;
        vD[0] = ED[0], vD[1] = ED[1] + 12, vD[2] = ED[2];
        const nD = null !== (aD = this.systems) && void 0 !== aD ? aD : this.create(DD, vD),
          sD = this.amounts;
        sD[0] = 0, sD[1] = 0;
        for (let ID = 0; ID < TD; ID++) sD[Math.random() < .3 ? 1 : 0]++;
        for (let ID = 0; ID < nD.length; ID++) sD[ID] > 0 && (nD[ID].moveTo(vD, Dj), nD[ID].emit(sD[ID]))
      }
      dispose() {
        for (const ED of null !== (DD = this.systems) && void 0 !== DD ? DD : []) {
          var DD;
          ED.dispose()
        }
        this.systems = null, this.state.stop()
      }
      create(DD, ED) {
        return this.systems = cj.map((aD => {
          let {
            rgba: [cD, mD, kD, TD],
            share: vD
          } = aD;
          const nD = {
            texture: "square_particle",
            capacity: Math.ceil(this.tier.capacity * vD),
            minLifeTime: dF[0] / aj,
            maxLifeTime: dF[1] / aj,
            minEmitPower: 1.3333333333333335,
            maxEmitPower: 1.3333333333333335,
            minSize: .16,
            maxSize: .36,
            emitRate: 0,
            gravity: [0, 0, 0],
            dir1: [-.5, -1, -.5],
            dir2: [Ej, -1, Ej],
            colorGradients: [{
              timeFraction: 0,
              minColor: [cD, mD, kD, 0]
            }, {
              timeFraction: .15,
              minColor: [cD, mD, kD, TD]
            }, {
              timeFraction: .8,
              minColor: [cD, mD, kD, TD]
            }, {
              timeFraction: 1,
              minColor: [cD, mD, kD, 0]
            }],
            blendMode: Cv.d.Standard
          };
          return DD.createParticles(nD, {
            pos: ED,
            half: Dj
          })
        })), this.systems
      }
    }
    const kj = {
      1: [0, 0, 1],
      2: [1, 0, 0],
      3: [0, 0, -1],
      4: [-1, 0, 0]
    };

    function Tj(DD) {
      const ED = /\|rot(\d)/.exec(DD);
      return kj[ED ? Number(ED[1]) : 1]
    }
    var vj = aD(428),
      nj = aD(66428);
    const sj = new Set(vj.j);

    function Ij(DD) {
      if (-2 !== DD.count) return null;
      const ED = ZD(DD.item);
      return null !== ED && sj.has(ED) ? ED : null
    }

    function uj(DD) {
      const {
        width: ED,
        height: aD
      } = (0, nj.e)(DD).hitBoxDimensions;
      return .55 / Math.max(ED, aD)
    }

    function yj(DD, ED, aD) {
      if (!aD) return !1;
      const cD = DD[0] + .5 - ED[0],
        mD = DD[1] + .5 - ED[1],
        kD = DD[2] + .5 - ED[2];
      return cD * cD + mD * mD + kD * kD <= 576
    }

    function Sj(DD, ED) {
      return Math.atan2(DD[0], DD[2]) + Math.PI + ED
    }

    function Cj(DD, ED) {
      const aD = 2 * Math.PI;
      return (DD + aD * ED / 1e4) % aD
    }
    class Fj {
      constructor(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.labels = DD, this.now = ED, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = DD.subscribe((() => {
          this.sync()
        }))
      }
      onAfterRender(DD, ED) {
        if (0 === this.farms.size) return;
        const aD = this.now(),
          cD = Number.isNaN(this.frameMs) ? 0 : Math.min(aD - this.frameMs, 100);
        this.frameMs = aD, aD - this.checkedMs >= 1e3 && (this.checkedMs = aD, this.check(DD, ED));
        for (const mD of this.farms.values()) mD.shown && mD.running && null !== mD.model && cD > 0 && (mD.spin = Cj(mD.spin, cD), mD.model.setPose(mD.feet, Sj(mD.front, mD.spin)))
      }
      dispose() {
        this.unsubscribe();
        for (const DD of this.farms.values()) this.drop(DD);
        this.farms.clear()
      }
      sync() {
        const DD = new Set;
        for (const ED of this.labels.list()) {
          const aD = Ij(ED);
          if (null === aD) continue;
          DD.add(ED.key);
          const cD = this.farms.get(ED.key);
          if ((null === cD || void 0 === cD ? void 0 : cD.mob) === aD) continue;
          cD && this.drop(cD);
          const [mD, kD, TD] = ED.pos;
          this.farms.set(ED.key, {
            pos: ED.pos,
            feet: [mD + .5, kD + 1, TD + .5],
            mob: aD,
            model: null,
            shown: !1,
            running: !1,
            front: [0, 0, 1],
            spin: 0
          })
        }
        for (const [ED, aD] of this.farms) DD.has(ED) || (this.drop(aD), this.farms.delete(ED));
        this.checkedMs = -1 / 0
      }
      check(DD, ED) {
        for (const aD of this.farms.values()) {
          const [cD, mD, kD] = aD.pos, TD = bC(DD, aD.pos);
          null !== TD && Wa(TD) === fD && yj(aD.pos, ED, "Air" === bC(DD, [cD, mD + 1, kD])) ? (aD.running = TD.endsWith("|Running"), aD.front = Tj(TD), null === aD.model && (aD.model = DD.createMobModel(aD.mob, uj(aD.mob)), null === aD.model) || (aD.model.setPose(aD.feet, Sj(aD.front, aD.spin)), aD.shown || (aD.model.setVisible(!0), aD.shown = !0))) : (aD.shown && null !== aD.model && aD.model.setVisible(!1), aD.shown = !1)
        }
      }
      drop(DD) {
        var ED;
        null === (ED = DD.model) || void 0 === ED || ED.dispose(), DD.model = null, DD.shown = !1
      }
    }
    class jj {
      constructor() {
        this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
      }
      onBeams(DD) {
        var ED;
        this.island = DD.baf2ColIsland, this.islandSite = (ED = DD.baf2ColSite) && 8 === ED.length ? {
          spawnXZ: [ED[0], ED[1]],
          coreXZ: [ED[2], ED[3]],
          minXZ: [ED[4], ED[5]],
          maxXZ: [ED[6], ED[7]]
        } : null, this.views = DD.baf2ColList.map((DD => ({
          entry: IE(DD)
        }))), this.beamsVersion++, this.emit()
      }
      onStatus(DD) {
        this.status = DD, this.emit()
      }
      onOpen(DD) {
        this.openHeld = DD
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
        return this.views.map((DD => DD.entry))
      }
      entryAtRoot(DD) {
        var ED;
        return null === (ED = this.views.find((ED => {
          let {
            entry: aD
          } = ED;
          return aD.focus[0] === DD[0] && aD.focus[1] === DD[1] + 1 && aD.focus[2] === DD[2]
        }))) || void 0 === ED ? void 0 : ED.entry
      }
      getStatus() {
        return this.status
      }
      version() {
        return this.beamsVersion
      }
      lookLine(DD, ED) {
        return jn(this.entries(), DD, ED)
      }
      lookSource() {
        return {
          handles: DD => ac(DD) >= 0 || cc(DD),
          line: (DD, ED) => this.lookLine(DD, ED),
          version: () => this.beamsVersion
        }
      }
      subscribe(DD) {
        return this.listeners.add(DD), () => {
          this.listeners.delete(DD)
        }
      }
      dispose() {
        this.listeners.clear(), this.island = null, this.views = [], this.status = null, this.openHeld = null
      }
      emit() {
        for (const DD of this.listeners) DD()
      }
    }
    const Vj = {
      positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((DD => DD / 2)),
      indices: [0, 4, 8, 12, 16, 20].flatMap((DD => [DD, DD + 1, DD + 2, DD, DD + 2, DD + 3]))
    };

    function ej(DD, ED, aD, cD, mD, kD, TD) {
      let vD = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      const nD = Math.cos(vD),
        sD = Math.sin(vD),
        ID = DD.positions.length / 3,
        {
          positions: uD,
          indices: yD
        } = Vj;
      for (let SD = 0; SD < uD.length; SD += 3) {
        const vD = uD[SD] * mD,
          ID = uD[SD + 2] * TD;
        DD.positions.push(ED + vD * nD + ID * sD, aD + uD[SD + 1] * kD, cD - vD * sD + ID * nD)
      }
      for (const SD of yD) DD.indices.push(ID + SD)
    }

    function bj(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return ED < 1 ? {
        rgb: DD,
        alpha: ED
      } : {
        rgb: DD,
        alpha: 1,
        opaque: !0
      }
    }
    class Wj {
      constructor(DD, ED) {
        this.style = DD, this.perSource = ED, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
      }
      setSources(DD) {
        this.sources = DD, 0 === DD.length && (this.budget = 0)
      }
      My(DD, ED, aD) {
        const cD = this.sources.length;
        if (0 !== cD) {
          var mD, kD;
          this.budget = Math.min(this.budget + (mD = cD, kD = this.perSource, Math.min(mD * kD, Qn) * ED), 2);
          for (let ED = 0; ED < cD && this.budget >= 1; ED++) {
            const ED = this.sources[this.cursor % cD];
            this.cursor = (this.cursor + 1) % cD;
            if (!(Math.max(Math.abs(ED.x - aD[0]), Math.abs(ED.y - aD[1]), Math.abs(ED.z - aD[2])) > 32)) return this.puff(DD, ED), void this.budget--
          }
        }
      }
      dispose() {
        var DD;
        null === (DD = this.particles) || void 0 === DD || DD.dispose(), this.particles = null, this.sources = []
      }
      puff(DD, ED) {
        let {
          x: aD,
          y: cD,
          z: mD,
          h: kD,
          faces: TD
        } = ED;
        const vD = function(DD, ED, aD, cD, mD) {
            const [kD, TD, vD] = mD[Math.floor(Math.random() * mD.length)], nD = .04, sD = (DD, ED, aD) => DD > 0 ? ED + aD + nD : DD < 0 ? ED - nD : ED + .1, ID = (DD, ED, aD) => DD > 0 ? ED + aD + nD : DD < 0 ? ED - nD : ED + aD - .1, uD = [sD(kD, DD, 1), sD(TD, ED, cD), sD(vD, aD, 1)], yD = [ID(kD, DD, 1), ID(TD, ED, cD), ID(vD, aD, 1)];
            return {
              pos: [(uD[0] + yD[0]) / 2, (uD[1] + yD[1]) / 2, (uD[2] + yD[2]) / 2],
              half: [(yD[0] - uD[0]) / 2, (yD[1] - uD[1]) / 2, (yD[2] - uD[2]) / 2],
              out: [kD, TD, vD]
            }
          }(aD, cD, mD, kD, TD),
          {
            style: nD
          } = this,
          sD = this.particles ??= DD.createParticles(FF(nD, Math.ceil(nD.count * Qn * nD.life[1]) + 4), vD);
        sD.moveTo(vD.pos, vD.half);
        const [ID, uD, yD] = vD.out, SD = nD.spread;
        sD.setDirections([ID - SD, .6 + uD, yD - SD], [ID + SD, 1 + uD, yD + SD]), sD.emit(nD.count)
      }
    }
    const wj = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0]
    ];
    class Mj {
      constructor() {
        this.green = new Wj(qn.green, Kn), this.pink = new Wj(qn.pink, Hn), this.colliders = [], this.lastMs = 0
      }
      setSources(DD) {
        this.colliders = DD;
        const ED = [],
          aD = [];
        for (const cD of DD) {
          const [DD, mD, kD] = cD.focus;
          ED.push({
            x: DD,
            y: mD - 1,
            z: kD,
            h: 2,
            faces: wj
          });
          for (let ED = 0; ED < 4; ED++) {
            if (!cD.live[ED]) continue;
            const [DD, mD, kD] = Tc(cD.focus, ED, ga.LASER_D), [TD, , vD] = kc[ED], nD = wj.filter((DD => DD[0] !== TD || DD[2] !== vD || 0 !== DD[1]));
            aD.push({
              x: DD,
              y: mD,
              z: kD,
              h: 1,
              faces: nD
            })
          }
        }
        this.green.setSources(ED), this.pink.setSources(aD)
      }
      onAfterRender(DD) {
        const ED = performance.now(),
          aD = 0 === this.lastMs ? 0 : Math.min(ED - this.lastMs, 250) / 1e3;
        if (this.lastMs = ED, 0 === this.colliders.length || !DD.particlesEnabled()) return;
        const cD = DD.getCameraPosition();
        this.green.My(DD, aD, cD), this.pink.My(DD, aD, cD)
      }
      dispose() {
        this.green.dispose(), this.pink.dispose(), this.colliders = []
      }
    }
    const Aj = 1.04,
      Pj = bj([1, 120 / 255, 220 / 255]),
      Nj = bj([1, .25, .25], .35);
    class Gj {
      constructor(DD) {
        this.store = DD, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new Mj
      }
      onAfterRender(DD) {
        this.store.version() !== this.builtVersion && this.rebuild(DD);
        const ED = performance.now();
        for (const aD of this.beams) {
          const cD = 1 + .35 * Math.sin(ED / 700 * Math.PI * 2 + aD.phase);
          DD.setGameMesh(aD.mesh, {
            scale: [aD.alongX ? 1 : cD, cD, aD.alongX ? cD : 1]
          })
        }
        this.glow.onAfterRender(DD)
      }
      dispose(DD) {
        this.clear(DD), this.glow.dispose(), this.builtVersion = -1
      }
      rebuild(DD) {
        this.clear(DD), this.builtVersion = this.store.version();
        const ED = [];
        for (const {
            entry: aD
          }
          of this.store.colliders()) aD.on && aD.live.some(Boolean) && (this.addBeams(DD, aD), ED.push(aD)), aD.blockers.length > 0 && this.addMarkers(DD, aD);
        this.glow.setSources(ED)
      }
      addBeams(DD, ED) {
        const [aD, cD, mD] = ED.focus, kD = tn - .25, TD = (.25 + tn) / 2;
        for (let vD = 0; vD < 4; vD++) {
          if (!ED.live[vD]) continue;
          const [nD, , sD] = kc[vD], ID = 0 !== nD, uD = {
            positions: [],
            indices: []
          };
          ej(uD, 0, 0, 0, ID ? kD : .2, .2, ID ? .2 : kD);
          const yD = [aD + .5 + nD * TD, cD + .5, mD + .5 + sD * TD],
            SD = DD.createGameMesh(uD, Pj, yD);
          this.meshes.push(SD), this.beams.push({
            mesh: SD,
            alongX: ID,
            phase: vD * Math.PI / 2
          })
        }
      }
      addMarkers(DD, ED) {
        const aD = ED.blockers[0],
          cD = {
            positions: [],
            indices: []
          };
        for (const [mD, kD, TD] of ED.blockers) ej(cD, mD - aD[0] + .5, kD - aD[1] + .5, TD - aD[2] + .5, Aj, Aj, Aj);
        this.meshes.push(DD.createGameMesh(cD, Nj, aD))
      }
      clear(DD) {
        for (const ED of this.meshes) DD.disposeGameMesh(ED);
        this.meshes = [], this.beams = []
      }
    }
    const tj = [.56, .83, 1],
      Kj = [1, .73, .08],
      Hj = [1, .25, .25],
      Qj = [.85, .85, .85],
      rj = [.3, .45, .6];

    function qj(DD, ED, aD, cD) {
      let mD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
        kD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
      const TD = mD / 2,
        vD = mD + kD;
      for (const nD of [-TD, TD])
        for (const mD of [-TD, TD]) ej(DD, ED, aD + nD, cD + mD, vD, kD, kD), ej(DD, ED + nD, aD, cD + mD, kD, vD, kD), ej(DD, ED + nD, aD + mD, cD, kD, kD, vD)
    }

    function Bj(DD) {
      return ED => DD.isBlockInLoadedChunk(ED[0], ED[1], ED[2]) && 0 === DD.getBlockId(ED[0], ED[1], ED[2])
    }

    function Jj(DD) {
      return DD.map((DD => {
        let {
          free: ED,
          blocked: aD,
          gaps: cD,
          supports: mD
        } = DD;
        return `${ED.join(";")}|${aD.join(";")}|${cD.join(";")}|${mD.join(";")}`
      })).join("/")
    }

    function Rj(DD, ED, aD) {
      let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
        mD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
      const kD = ED[0],
        TD = {
          positions: [],
          indices: []
        };
      for (const [vD, nD, sD] of ED) qj(TD, vD - kD[0] + .5, nD - kD[1] + .5, sD - kD[2] + .5, cD, mD);
      return DD.createGameMesh(TD, aD, kD)
    }
    class Xj {
      constructor(DD) {
        this.store = DD, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(DD, ED, aD) {
        var cD;
        const mD = null === (cD = DD.gJ(ED)) || void 0 === cD ? void 0 : cD.name;
        if (mD !== Oa && mD !== Za) return void("" !== this.shownKey && this.show(DD, "", []));
        const kD = performance.now();
        if (kD - this.lastCheckMs >= 200 && (this.lastCheckMs = kD, mD === Oa ? this.check(DD, aD) : this.preview(DD, aD)), this.pulses.length > 0) {
          const ED = 1 + .12 * Math.sin(kD / 1e3 * 1.25 * Math.PI * 2),
            aD = [ED, ED, ED];
          for (const cD of this.pulses) DD.setGameMesh(cD, {
            scale: aD
          })
        }
      }
      dispose(DD) {
        this.clear(DD), this.shownKey = ""
      }
      check(DD, ED) {
        const aD = Bj(DD),
          cD = [];
        for (const {
            entry: kD
          }
          of this.store.colliders()) {
          kD.focus.every(((DD, aD) => Math.abs(DD + .5 - ED[aD]) <= ga.GHOST_REACH)) && cD.push(Gn(kD, aD))
        }
        const mD = Jj(cD);
        mD !== this.shownKey && this.show(DD, mD, cD)
      }
      preview(DD, ED) {
        const aD = DD.getTargetedBlock(),
          cD = aD ? [aD.NK[0], aD.NK[1], aD.NK[2]] : null,
          mD = null !== cD && cD.every(((DD, aD) => Math.abs(DD + .5 - ED[aD]) <= 8)),
          kD = this.store.site(),
          TD = mD && kD ? function(DD, ED, aD) {
            const cD = mc(DD);
            if (!cD.every(ED)) return null;
            const mD = sc(DD, aD);
            return {
              column: cD,
              spots: Gn({
                focus: cD[1],
                lasers: [!1, !1, !1, !1],
                open: mD,
                live: [!1, !1, !1, !1],
                on: !1,
                state: "noLasers",
                blockers: []
              }, ED),
              fits: mD.filter(Boolean).length >= ga.MIN_SPOTS
            }
          }(cD, Bj(DD), kD) : null,
          vD = TD ? [TD.spots] : [],
          nD = TD ? `preview ${cD.join(",")}|${TD.fits}|${Jj(vD)}` : "";
        var sD, ID;
        nD !== this.shownKey && this.show(DD, nD, vD, null !== (sD = null === TD || void 0 === TD ? void 0 : TD.column) && void 0 !== sD ? sD : [], null === (ID = null === TD || void 0 === TD ? void 0 : TD.fits) || void 0 === ID || ID)
      }
      show(DD, ED, aD) {
        let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          mD = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        this.clear(DD), this.shownKey = ED, cD.length > 0 && this.meshes.push(Rj(DD, cD, bj(mD ? Qj : Hj)));
        for (const {
            free: kD,
            blocked: TD,
            gaps: vD,
            supports: nD
          }
          of aD) {
          for (const [ED, aD, cD] of kD) {
            const mD = {
              positions: [],
              indices: []
            };
            qj(mD, 0, 0, 0);
            const kD = DD.createGameMesh(mD, bj(tj), [ED + .5, aD + .5, cD + .5]);
            this.meshes.push(kD), this.pulses.push(kD)
          }
          TD.length > 0 && this.meshes.push(Rj(DD, TD, bj(Kj))), vD.length > 0 && this.meshes.push(Rj(DD, vD, bj(Hj), 1.06, .07)), nD.length > 0 && this.meshes.push(Rj(DD, nD, bj(rj)))
        }
      }
      clear(DD) {
        for (const ED of this.meshes) DD.disposeGameMesh(ED);
        this.meshes = [], this.pulses = []
      }
    }
    class oj {
      constructor() {
        this.stored = new Map, this.held = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
      }
      apply(DD) {
        if (!DD.baf2TermOpen) return !1;
        DD.baf2TermReset && (this.stored.clear(), this.pending = []);
        for (const [ED, aD] of DD.baf2TermItems) aD > 0 ? this.stored.set(ED, aD) : this.stored.delete(ED);
        if (DD.baf2TermHeld && (this.held = new Map(DD.baf2TermHeld)), this.pending = this.pending.filter((ED => ED.seq > DD.baf2TermAcked)), this.silos = DD.baf2TermSilos, this.readOnly = DD.baf2TermReadOnly, this.pocket = !0 === DD.baf2TermPocket, DD.baf2TermReset) this.resort();
        else {
          const DD = new Set(this.order);
          for (const ED of this.stored.keys()) DD.has(ED) || this.order.push(ED)
        }
        return this.changed(), !0
      }
      resort() {
        this.order = [...this.stored.keys()].sort(((DD, ED) => this.amount(ED) - this.amount(DD) || DD.localeCompare(ED))), this.changed()
      }
      take(DD, ED) {
        const aD = vE(DD, this.amount(ED));
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: ED,
          amount: aD,
          put: !1
        }), this.recents = [ED, ...this.recents.filter((DD => DD !== ED))].slice(0, 6), this.changed(), {
          baf2TerminalAction: "takeOut",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: DD,
          baf2TerminalItem: ED
        }
      }
      put(DD, ED) {
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: ED,
          amount: vE(DD, this.heldAmount(ED)),
          put: !0
        }), this.changed(), {
          baf2TerminalAction: "put",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: DD,
          baf2TerminalItem: ED
        }
      }
      putAll() {
        this.seq++;
        for (const DD of this.heldItems()) this.pending.push({
          seq: this.seq,
          item: DD,
          amount: this.heldAmount(DD),
          put: !0
        });
        return this.changed(), {
          baf2TerminalAction: "putAll",
          baf2TerminalSeq: this.seq
        }
      }
      amount(DD) {
        var ED;
        let aD = null !== (ED = this.stored.get(DD)) && void 0 !== ED ? ED : 0;
        for (const cD of this.pending) cD.item === DD && (aD += cD.put ? cD.amount : -cD.amount);
        return Math.max(0, aD)
      }
      heldAmount(DD) {
        var ED;
        let aD = null !== (ED = this.held.get(DD)) && void 0 !== ED ? ED : 0;
        for (const cD of this.pending) cD.put && cD.item === DD && (aD -= cD.amount);
        return Math.max(0, aD)
      }
      heldItems() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this.order.filter((ED => ED === DD || this.heldAmount(ED) > 0))
      }
      items() {
        return this.order.filter((DD => this.amount(DD) > 0))
      }
      recent() {
        return this.recents.filter((DD => this.amount(DD) > 0))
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
      subscribe(DD) {
        return this.listeners.add(DD), () => {
          this.listeners.delete(DD)
        }
      }
      changed() {
        this.version++;
        for (const DD of this.listeners) DD()
      }
    }
    var Lj = aD(66434);
    const xj = {
      isBlock: DD => void 0 !== tD.m[DD],
      harvestType: DD => {
        var ED;
        return null === (ED = tD.m[DD]) || void 0 === ED ? void 0 : ED.harvestType
      },
      harvestLevel: DD => {
        var ED;
        return null === (ED = tD.m[DD]) || void 0 === ED ? void 0 : ED.harvestLevel
      },
      dropsNothing: DD => {
        var ED;
        return null === (null === (ED = tD.m[DD]) || void 0 === ED ? void 0 : ED.drops)
      },
      displayName: DD => {
        var ED;
        return null === (ED = QT.i[DD]) || void 0 === ED ? void 0 : ED.displayName
      },
      description: DD => {
        var ED;
        return null === (ED = QT.i[DD]) || void 0 === ED ? void 0 : ED.description
      },
      harvests: DD => {
        var ED;
        return null === (ED = QT.i[DD]) || void 0 === ED ? void 0 : ED.harvests
      },
      level: DD => {
        var ED;
        return null === (ED = QT.i[DD]) || void 0 === ED ? void 0 : ED.level
      }
    };

    function ij(DD, ED, aD) {
      return function(DD, ED, aD, cD) {
        var mD, kD;
        const TD = ED.split("|")[0],
          vD = DD.isBlock(ED) ? ED : DD.isBlock(TD) ? TD : null;
        if (null === vD || "rock" !== DD.harvestType(vD) || DD.dropsNothing(vD) && !Nc.has(TD)) return null;
        const nD = aD && "rock" === DD.harvests(aD) ? null !== (mD = DD.level(aD)) && void 0 !== mD ? mD : 0 : null,
          sD = null !== (kD = null !== cD && void 0 !== cD ? cD : DD.harvestLevel(vD)) && void 0 !== kD ? kD : 0;
        return (null !== nD ? sD <= nD : 0 === DD.harvestLevel(vD)) ? null : jc(DD, sD)
      }(xj, DD, ED, aD)
    }

    function zj(DD, ED) {
      return function(DD, ED, aD) {
        if (ED === Fc[0]) return [(0, zD.ad)({
          translationKey: "buildAFactory2Game:toolNeededAny"
        }, zD.w.whiteUiText)];
        const cD = aD.split("|")[0],
          mD = DD.isBlock(cD) ? DD.displayName(cD) : void 0,
          kD = "string" === typeof mD ? mD : mD && "translationKey" in mD ? `$t(${mD.translationKey})` : cD;
        return [(0, zD.ad)({
          translationKey: "buildAFactory2Game:toolNeeded",
          params: {
            block: kD
          }
        }, zD.w.whiteUiText), (0, zD.ad)({
          translationKey: `item:${(0,zD.nd)(ED)}`
        }, zD.w.yellowUiText)]
      }(xj, DD, ED)
    }
    const fj = "buildAFactory2Game:";
    const lj = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function hj(DD) {
      return DD.endsWith(" Ore")
    }
    const Yj = {
        mode: null,
        detail: null,
        next: null,
        nextState: null
      },
      Uj = [],
      pj = {
        info: null,
        visible: !1,
        tool: null,
        live: null,
        wrench: Yj,
        plan: null,
        atomic: Uj
      },
      gj = "buildAFactory2Game:",
      Zj = new Set(["Splitter", "Sorting Gate"]),
      Oj = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
    class dj {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
          aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
        this.live = DD, this.planAt = ED, this.tierOf = aD, this.Ln = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.held = null, this.express = !1, this.crouching = !1, this.tier = null, this.snapshot = pj, this.rowsByKey = new Map, this.byRootId = new Map, this.listeners = new Set, this.livePos = [NaN, NaN, NaN], this.liveVersion = -1, this.targetsLive = !1, this.planPos = "", this.planMs = -1 / 0, this.plan = null
      }
      onAfterRender(DD, ED, aD) {
        var cD, mD, kD;
        let TD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const vD = null !== (cD = null === (mD = DD.gJ(ED)) || void 0 === mD ? void 0 : mD.name) && void 0 !== cD ? cD : null,
          nD = DD.isPlayerCrouching(ED),
          sD = 0 === aD ? null : this.resolve(DD, aD),
          ID = null !== sD && null !== TD && Zj.has(sD.rootName) && function(DD, ED) {
            return Oj.some((aD => {
              let [cD, mD] = aD;
              const kD = DD.getBlockId(ED[0] + cD, ED[1], ED[2] + mD);
              return 0 !== kD && "Express Belt" === DD.getMetaInfo(kD).rootName
            }))
          }(DD, TD),
          uD = this.updatePlan(0 === aD ? null : TD),
          yD = this.tierOf(),
          SD = null === TD ? null : (0, Lj.e)(aD),
          CD = null !== SD && null !== TD && (0, Lj.g)(function(DD) {
            return (ED, aD, cD) => DD.getBlockId(ED, aD, cD)
          }(DD), TD[0], TD[1], TD[2], SD),
          FD = this.readAfloat(DD, aD, TD);
        if (aD === this.Ln && CD === this.missesMaker && FD === this.afloat && vD === this.held && nD === this.crouching && ID === this.express && yD === this.tier && !uD && (!this.targetsLive || !this.liveMoved(TD))) return;
        this.Ln = aD, this.missesMaker = CD, this.afloat = FD, this.held = vD, this.crouching = nD, this.express = ID;
        const jD = ID && sD ? function(DD) {
          if (null === DD.info) return null;
          return DD.express ??= {
            ...DD.info,
            detail: `${gj}lookKeepsUpExpress`,
            detailItem: null
          }, DD.express
        }(sD) : null !== sD && CD && null !== SD ? this.besideMaker(sD, aD, SD) : null !== sD && FD ? this.hanging(sD) : null !== (kD = null === sD || void 0 === sD ? void 0 : sD.info) && void 0 !== kD ? kD : null;
        this.tier = yD;
        const VD = sD && jD ? function(DD, ED) {
          var aD, cD;
          const mD = tD.m[DD];
          if (!DD.endsWith(" Ore") || "rock" !== (null === mD || void 0 === mD ? void 0 : mD.harvestType) || 0 === mD.harvestLevel) return null;
          const kD = null !== (aD = mD.harvestLevel) && void 0 !== aD ? aD : 0,
            TD = ED ? QT.i[ED] : void 0;
          if ("rock" === (null === TD || void 0 === TD ? void 0 : TD.harvests) && (null !== (cD = TD.level) && void 0 !== cD ? cD : 0) >= kD) return null;
          const vD = (nD = kD, jc(xj, nD));
          var nD;
          if (null === vD) return null;
          const sD = (0, fm.e)(vD),
            ID = /^[AEIOU]/.test(vD) ? "An" : "";
          if ("rock" === (null === TD || void 0 === TD ? void 0 : TD.harvests) && ED) return {
            key: `${gj}lookToolTooWeak${ID}`,
            held: (0, fm.e)(ED),
            needed: sD
          };
          return {
            key: vD === Fc[0] ? `${gj}lookNeedAnyPickaxe` : `${gj}lookNeedPickaxe${ID}`,
            held: null,
            needed: sD
          }
        }(sD.rootName, vD) : null;
        this.targetsLive = !0 === (null === sD || void 0 === sD ? void 0 : sD.live) && null !== TD;
        let eD = null;
        this.targetsLive && sD && TD && this.live && (this.livePos[0] = TD[0], this.livePos[1] = TD[1], this.livePos[2] = TD[2], this.liveVersion = this.live.version(), eD = this.live.line(sD.rootName, TD));
        const bD = null === jD ? Yj : function(DD, ED, aD) {
            const cD = function(DD, ED, aD) {
              const cD = Ma(DD);
              if (null === cD) return null;
              const mD = `${fj}lookPortMode_${cD}`,
                kD = Kc(ED);
              if (kD && aD) return {
                mode: null,
                detail: mD,
                next: `${fj}lookWrenchPickUp`,
                nextState: null
              };
              const TD = Aa(DD),
                vD = null === TD ? null : Ma(TD);
              return null === vD ? {
                mode: null,
                detail: mD,
                next: null,
                nextState: null
              } : {
                mode: null,
                detail: mD,
                next: kD ? `${fj}lookWrenchNext` : `${fj}lookPortWrench`,
                nextState: `${fj}lookPortState_${vD}`
              }
            }(DD, ED, aD);
            if (null !== cD) return cD;
            const mD = fc(DD, ED, aD);
            return null === mD.mode && null === mD.next ? Yj : mD
          }(DD.blockIdToBlockName(aD), vD, nD),
          WD = this.plan,
          wD = sD && jD ? this.rowsOf(sD.rootName, yD) : Uj,
          MD = this.snapshot;
        if (!(null === jD ? !MD.visible : MD.visible && jD === MD.info && (AD = VD, PD = MD.tool, AD === PD || null !== AD && null !== PD && AD.key === PD.key && AD.held === PD.held && AD.needed === PD.needed) && function(DD, ED) {
            return DD === ED || null !== DD && null !== ED && DD.key === ED.key && JSON.stringify([DD.params, DD.keys]) === JSON.stringify([ED.params, ED.keys])
          }(eD, MD.live) && function(DD, ED) {
            return DD.mode === ED.mode && DD.detail === ED.detail && DD.next === ED.next && DD.nextState === ED.nextState
          }(bD, MD.wrench) && QC(WD, MD.plan) && wD === MD.atomic)) {
          var AD, PD;
          this.snapshot = null === jD ? {
            ...MD,
            visible: !1
          } : {
            info: jD,
            visible: !0,
            tool: VD,
            live: eD,
            wrench: bD,
            plan: WD,
            atomic: wD
          };
          for (const DD of this.listeners) DD()
        }
      }
      get() {
        return this.snapshot
      }
      subscribe(DD) {
        return this.listeners.add(DD), () => {
          this.listeners.delete(DD)
        }
      }
      dispose() {
        this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = pj, this.Ln = 0, this.held = null, this.express = !1, this.crouching = !1, this.targetsLive = !1, this.plan = null, this.planPos = ""
      }
      readAfloat(DD, ED, aD) {
        if (null === aD || 0 === ED || !vD() || !hj(this.resolve(DD, ED).rootName)) return !1;
        const cD = `${aD[0]},${aD[1]},${aD[2]},${ED}`,
          mD = performance.now();
        return cD === this.afloatKey && mD - this.afloatAt < DV ? this.afloat : (this.afloatKey = cD, this.afloatAt = mD, function(DD, ED) {
          for (const [aD, cD, mD] of lj) {
            const kD = ED(DD[0] + aD, DD[1] + cD, DD[2] + mD);
            if (void 0 === kD || null !== kD && !hj(kD)) return !1
          }
          return !0
        }(aD, ((ED, aD, cD) => function(DD, ED, aD, cD) {
          if (!DD.isBlockInLoadedChunk(ED, aD, cD)) return;
          const mD = DD.getBlockId(ED, aD, cD);
          return 0 === mD ? null : DD.getMetaInfo(mD).rootName
        }(DD, ED, aD, cD))))
      }
      liveMoved(DD) {
        var ED;
        const {
          livePos: aD
        } = this;
        return null === DD || DD[0] !== aD[0] || DD[1] !== aD[1] || DD[2] !== aD[2] || (null === (ED = this.live) || void 0 === ED ? void 0 : ED.version()) !== this.liveVersion
      }
      updatePlan(DD) {
        const ED = null === DD ? "" : DD.join(","),
          aD = performance.now();
        if (ED === this.planPos && aD - this.planMs < 250) return !1;
        this.planPos = ED, this.planMs = aD;
        const cD = null === DD ? null : this.planAt([DD[0], DD[1], DD[2]]),
          mD = !QC(cD, this.plan);
        return this.plan = cD, mD
      }
      besideMaker(DD, ED, aD) {
        let {
          info: cD
        } = DD;
        if (null === cD) return null;
        let mD = this.besideMakerById.get(ED);
        if (void 0 === mD) {
          const DD = "cryo" === aD ? "lookPipeMixerSide" : "lookPipeCondenserSide";
          mD = {
            ...cD,
            detail: `${gj}${DD}`,
            detailItem: null
          }, this.besideMakerById.set(ED, mD)
        }
        return mD
      }
      hanging(DD) {
        let {
          info: ED,
          rootName: aD
        } = DD;
        if (null === ED) return null;
        let cD = this.afloatByRoot.get(aD);
        return void 0 === cD && (cD = {
          ...ED,
          detail: `${gj}lookOreAfloat`,
          detailItem: null
        }, this.afloatByRoot.set(aD, cD)), cD
      }
      rowsOf(DD, ED) {
        if (null === ED) return Uj;
        const aD = `${DD}|${ED}`;
        let cD = this.rowsByKey.get(aD);
        if (void 0 === cD) {
          const mD = function(DD, ED) {
            var aD;
            if (!(DD in AE)) return [];
            const cD = null !== (aD = PE[DD]) && void 0 !== aD ? aD : [],
              mD = new Map;
            for (const TD of Nk(DD, ED))
              if ((cD.includes(TD) || Pk(TD.output) && Mk(TD.output) > cE(DD)) && Mk(TD.output) <= ED) {
                var kD;
                const DD = null !== (kD = mD.get(TD.output)) && void 0 !== kD ? kD : [];
                DD.push(TD.input), mD.set(TD.output, DD)
              } return tk([...mD], (DD => {
              let [ED] = DD;
              return -Mk(ED)
            })).map((DD => {
              let [ED, aD] = DD;
              return {
                output: ED,
                inputs: aD
              }
            }))
          }(DD, ED);
          cD = mD.length > 0 ? mD : Uj, this.rowsByKey.set(aD, cD)
        }
        return cD
      }
      resolve(DD, ED) {
        const {
          rootId: aD,
          rootName: cD
        } = DD.getMetaInfo(ED), mD = (0, ma.i)(cD) ? ED : aD;
        let kD = this.byRootId.get(mD);
        const TD = vD();
        if (void 0 === kD || kD.nuclear !== TD) {
          var nD;
          const aD = function(DD) {
            return Ac(xj, DD, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD)
          }(cD, DD.blockIdToBlockName(ED));
          kD = {
            info: aD,
            rootName: cD,
            live: null !== aD && !0 === (null === (nD = this.live) || void 0 === nD ? void 0 : nD.handles(cD)),
            nuclear: TD
          }, this.byRootId.set(mD, kD)
        }
        return kD
      }
    }
    const DV = 500;
    var EV = aD(7400);
    const aV = (0, cD.memo)((function(DD) {
        var ED, aD;
        let {
          store: mD
        } = DD;
        const {
          t: kD
        } = (0, Cm.H)(), [TD, vD] = (0, cD.useState)(null), {
          top: nD
        } = (0, EV.Q)(TD), [sD, ID] = (0, cD.useState)((() => mD.get()));
        (0, cD.useEffect)((() => (ID(mD.get()), mD.subscribe((() => {
          ID(mD.get())
        })))), [mD]);
        const uD = null !== sD.info;
        (0, cD.useEffect)((() => {
          if (null === nD || !uD) return;
          const DD = document.documentElement;
          return DD.style.setProperty("--baf2-look-target-top", `${nD}px`), () => {
            DD.style.removeProperty("--baf2-look-target-top")
          }
        }), [nD, uD]);
        const {
          isTouchScreen: yD
        } = (0, mm.n)(["isTouchScreen"]), SD = (0, Tm.p)().length > 0, {
          info: CD,
          tool: FD,
          live: jD,
          wrench: VD,
          atomic: eD
        } = sD, bD = sD.visible && !SD;
        if (null === CD) return null;
        const WD = null !== VD.detail ? kD(VD.detail) : null !== (ED = sD.plan) && void 0 !== ED && ED.ctrl ? kD("buildAFactory2Game:lookPlanCtrl") : null !== CD.detail ? kD(CD.detail, null === CD.detailItem ? void 0 : {
          item: kD(CD.detailItem)
        }) : null;
        return (0, sk.jsxs)("div", {
          ref: vD,
          className: Im()("Baf2LookTarget", {
            Visible: bD
          }),
          style: null === nD ? void 0 : {
            top: nD
          },
          "aria-hidden": !bD,
          children: [(0, sk.jsx)("div", {
            className: "Baf2LookTargetName SmallTextBold",
            children: kD(CD.name)
          }), null !== sD.plan && (0, sk.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: kD(sD.plan.key, {
              kind: kD(sD.plan.kindKey),
              w: String(sD.plan.w),
              h: String(sD.plan.h),
              d: String(sD.plan.d),
              count: String(sD.plan.count)
            })
          }), void 0 !== (null === (aD = sD.plan) || void 0 === aD ? void 0 : aD.why) && (0, sk.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: kD(sD.plan.why)
          }), null !== VD.mode && (0, sk.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: kD(VD.mode)
          }), null !== FD ? (0, sk.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: kD(FD.key, {
              item: kD(FD.needed),
              held: null === FD.held ? "" : kD(FD.held)
            })
          }) : null !== jD ? (0, sk.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: kD(jD.key, Bn(kD, jD))
          }) : null !== WD && (0, sk.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: WD
          }), eD.length > 0 && (0, sk.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: kD("buildAFactory2Game:lookAtomicRecipes", {
              list: eD.map((DD => {
                let {
                  output: ED,
                  inputs: aD
                } = DD;
                const cD = aD.length > 1 ? ` ${kD("buildAFactory2Game:recipeMore",{count:String(aD.length-1)})}` : "";
                return `${kD((0,fm.e)(aD[0]))}${cD} \u2192 ${kD((0,fm.e)(ED))}`
              })).join(", ")
            })
          }), null !== VD.next && (0, sk.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: kD(VD.next, {
              state: null === VD.nextState ? "" : kD(VD.nextState),
              use: kD(yD ? "buildAFactory2Game:lookUse_touch" : "buildAFactory2Game:lookUse_mouse")
            })
          })]
        })
      })),
      cV = [],
      mV = [
        [0, -1, 0]
      ];

    function kV(DD) {
      const ED = [DD];
      for (let aD = 1; aD <= 4; aD++) aD > 1 && ED.push(`${DD}|meta|rot${aD}`), ED.push(`${DD}|meta|rot${aD}|Running`);
      return ED
    }

    function TV(DD, ED) {
      return [Math.floor(DD[0] / ED), Math.floor(DD[1] / ED), Math.floor(DD[2] / ED)]
    }

    function vV(DD, ED, aD) {
      return `${DD},${ED},${aD}`
    }

    function nV(DD) {
      const ED = DD.split("|")[0];
      if (!dE(ED)) return cV;
      const aD = AE[ED];
      if (lE(aD)) return mV;
      const cD = Tj(DD);
      return hE(aD) ? [
        [-cD[0], -cD[1], -cD[2]]
      ] : um(aD) ? function(DD, ED) {
        const aD = DD[0] - 2 * ED[0],
          cD = DD[2] - 2 * ED[2],
          mD = [];
        for (let kD = -1; kD <= 1; kD++)
          for (let ED = -1; ED <= 1; ED++) mD.push([aD + kD, DD[1], cD + ED]);
        return mD
      }([0, 0, 0], cD) : cV
    }
    const sV = [.5, .5, .5],
      IV = [.2, .8, .3],
      uV = [.45, 1, .5];
    class yV {
      constructor() {
        this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
      }
      index(DD) {
        this.indexed = !0;
        for (const ED of VE)
          for (const aD of kV(ED)) {
            const ED = DD.blockNameToBlockId(aD, !0),
              cD = nV(aD);
            null !== ED && cD.length > 0 && (this.offsetsList.push(cD), this.offsetsIndexById[ED] = this.offsetsList.length)
          }
      }
      onAfterRender(DD, ED) {
        this.indexed || this.index(DD);
        const aD = performance.now();
        if (aD - this.lastCheckMs < 100) return;
        this.lastCheckMs = aD, this.checks++;
        const cD = EC.f.Sy,
          [mD, kD, TD] = TV(ED, cD);
        let vD = !1;
        const nD = [];
        let sD = 0;
        for (let ID = mD - 2; ID <= mD + 2; ID++)
          for (let ED = kD - 1; ED <= kD + 1; ED++)
            for (let mD = TD - 2; mD <= TD + 2; mD++) {
              const kD = sD++,
                TD = vV(ID, ED, mD),
                uD = DD.getChunkVersion(ID, ED, mD);
              let yD = this.chunks.get(TD);
              null !== uD ? (yD || (yD = {
                checkedVersion: -1,
                scannedVersion: -1,
                scannedAt: -1 / 0,
                machines: [],
                cellChunks: [],
                seenAt: 0
              }, this.chunks.set(TD, yD)), yD.seenAt = this.checks, yD.checkedVersion !== uD && (yD.checkedVersion = uD, vD = !0), yD.scannedVersion !== uD && aD - yD.scannedAt >= 500 && nD.push({
                slot: kD,
                entry: yD,
                origin: [ID * cD, ED * cD, mD * cD]
              })) : (vD ||= void 0 !== yD, this.chunks.delete(TD))
            }
        this.scanDue(DD, nD) && (vD = !0);
        for (const [ID, uD] of this.chunks) uD.seenAt !== this.checks && (vD ||= uD.machines.length > 0, this.chunks.delete(ID));
        for (const ID of this.chunks.values())
          for (const [ED, aD, cD] of ID.cellChunks)(Math.abs(ED - mD) > 2 || Math.abs(aD - kD) > 1 || Math.abs(cD - TD) > 2) && this.watchCellChunk(DD, ED, aD, cD) && (vD = !0);
        for (const [ID, uD] of this.cellChunks) uD.seenAt !== this.checks && this.cellChunks.delete(ID);
        vD && this.refresh(DD)
      }
      dispose(DD) {
        this.clearMeshes(DD), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
      }
      scanDue(DD, ED) {
        const aD = Math.max(ED.findIndex((DD => {
          let {
            slot: ED
          } = DD;
          return ED >= this.scanFrom
        })), 0);
        let cD = 96;
        for (let mD = 0; mD < ED.length; mD++) {
          const {
            slot: kD,
            entry: TD,
            origin: vD
          } = ED[(aD + mD) % ED.length];
          if (cD -= this.scan(DD, TD, vD), cD <= 0) {
            this.scanFrom = kD + 1;
            break
          }
        }
        return ED.length > 0
      }
      scan(DD, ED, aD) {
        let [cD, mD, kD] = aD;
        const TD = EC.f.Sy,
          vD = this.hits;
        vD.length = 0;
        const nD = DD.scanBlocks(cD, mD, kD, cD + TD, mD + TD, kD + TD, this.offsetsIndexById, vD),
          sD = [];
        for (let ID = 0; ID < vD.length; ID += 4) sD.push({
          pos: [vD[ID], vD[ID + 1], vD[ID + 2]],
          offsets: this.offsetsList[this.offsetsIndexById[vD[ID + 3]] - 1]
        });
        return ED.machines = sD, ED.cellChunks = function(DD, ED) {
          const aD = new Set,
            cD = [];
          for (const {
              pos: mD,
              offsets: kD
            }
            of DD)
            for (const [DD, TD, vD] of kD) {
              const kD = TV([mD[0] + DD, mD[1] + TD, mD[2] + vD], ED),
                nD = vV(...kD);
              aD.has(nD) || (aD.add(nD), cD.push(kD))
            }
          return cD
        }(sD, TD), ED.scannedVersion = ED.checkedVersion, ED.scannedAt = performance.now(), Math.max(nD, 1)
      }
      watchCellChunk(DD, ED, aD, cD) {
        const mD = vV(ED, aD, cD),
          kD = DD.getChunkVersion(ED, aD, cD),
          TD = this.cellChunks.get(mD);
        return null === kD ? this.cellChunks.delete(mD) : (null === TD || void 0 === TD ? void 0 : TD.version) === kD ? (TD.seenAt = this.checks, !1) : (this.cellChunks.set(mD, {
          version: kD,
          seenAt: this.checks
        }), !0)
      }
      refresh(DD) {
        const ED = function(DD, ED) {
            const aD = new Set,
              cD = [];
            for (const {
                pos: mD,
                offsets: kD
              }
              of DD)
              for (const [DD, TD, vD] of kD) {
                const kD = mD[0] + DD,
                  nD = mD[1] + TD,
                  sD = mD[2] + vD,
                  ID = `${kD},${nD},${sD}`;
                aD.has(ID) || (aD.add(ID), ED(kD, nD, sD) && cD.push([kD, nD, sD]))
              }
            return cD
          }([...this.chunks.values()].flatMap((DD => DD.machines)), ((ED, aD, cD) => DD.isBlockInLoadedChunk(ED, aD, cD) && 0 === DD.getBlockId(ED, aD, cD))),
          aD = ED.join(";");
        aD !== this.shownKey && (this.shownKey = aD, this.clearMeshes(DD), ED.length > 0 && (this.meshes = [this.build(DD, ED, !1), this.build(DD, ED, !0)]))
      }
      build(DD, ED, aD) {
        const cD = ED[0],
          mD = [],
          kD = [];
        for (const [TD, vD, nD] of ED)(0, aC.g)(mD, kD, [TD - cD[0] + .5, vD - cD[1] + .5, nD - cD[2] + .5], sV, aD);
        return DD.createGameMesh({
          positions: mD,
          indices: kD
        }, {
          rgb: aD ? uV : IV,
          alpha: .4
        }, cD)
      }
      clearMeshes(DD) {
        for (const ED of this.meshes) DD.disposeGameMesh(ED);
        this.meshes = []
      }
    }
    const SV = 1 / .6,
      CV = 200,
      FV = {
        colours: [
          [127, 233, 255],
          [180, 140, 255]
        ],
        life: [.12, .22],
        size: [.12, .2],
        perBlock: 3
      },
      jV = {
        colours: [
          [120, 255, 150],
          [200, 255, 120]
        ],
        life: [.3, .5],
        size: [.25, .4],
        perBlock: 6
      },
      VV = 2 * Math.PI / 3;
    class eV {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : FV;
        this.style = DD, this.particles = null, this.points = new Float32Array(800), this.budget = CV, this.lastMs = 0
      }
      static blade() {
        return new eV(jV)
      }
      iy(DD, ED) {
        const aD = Math.min(ED.arcStruck, ED.arcPoints.length);
        this.draw(DD, [ED.arcFrom, ...ED.arcPoints], ED.arcPoints.slice(0, aD))
      }
      onBlade(DD, ED) {
        const [aD, cD, mD] = ED.bladeCentre, [kD, TD] = ED.bladeFacing, vD = aD - 1.5 * kD, nD = mD - 1.5 * TD, sD = Math.atan2(TD, kD), ID = [];
        for (let uD = 0; uD <= 8; uD++) {
          const DD = sD - VV / 2 + VV * uD / 8;
          ID.push([vD + 2.5 * Math.cos(DD), cD, nD + 2.5 * Math.sin(DD)])
        }
        this.draw(DD, ID, ED.bladeStruck)
      }
      dispose() {
        var DD;
        null === (DD = this.particles) || void 0 === DD || DD.stop(), this.particles = null
      }
      draw(DD, ED, aD) {
        if (!DD.particlesEnabled() || ED.length < 2) return;
        const cD = performance.now();
        this.budget = Math.min(CV, this.budget + (cD - this.lastMs) / 1e3 * CV), this.lastMs = cD;
        const mD = [];
        let kD = 0,
          TD = ED[0];
        for (const VD of ED.slice(1)) {
          const DD = Math.min(48, Math.round(Math.hypot(VD[0] - TD[0], VD[1] - TD[1], VD[2] - TD[2]) * this.style.perBlock));
          mD.push([TD, VD, DD]), kD += DD, TD = VD
        }
        const vD = aD.length;
        kD += 10 * vD;
        const nD = kD > this.budget ? this.budget / kD : 1;
        if (0 === kD || nD * kD < 1) return;
        const sD = ED[0],
          [ID, uD, yD] = sD,
          SD = this.points;
        let CD = 0;
        const FD = (DD, ED, aD, cD) => {
          const mD = 4 * CD;
          SD[mD] = DD - ID, SD[mD + 1] = ED - uD, SD[mD + 2] = aD - yD, SD[mD + 3] = cD, CD++
        };
        mD.forEach(((DD, ED) => {
          let [aD, cD, mD] = DD;
          const kD = Math.min(Math.floor(mD * nD), CV - CD),
            TD = Math.hypot(cD[0] - aD[0], cD[1] - aD[1], cD[2] - aD[2]),
            vD = 0 === ED && TD > 0 ? Math.min(.5, .1 * TD) / TD : 0;
          for (let nD = 0; nD < kD; nD++) {
            const DD = vD + (nD + .5) / kD * (1 - vD);
            FD(aD[0] + (cD[0] - aD[0]) * DD, aD[1] + (cD[1] - aD[1]) * DD, aD[2] + (cD[2] - aD[2]) * DD, .15)
          }
        }));
        const jD = Math.floor(10 * nD);
        for (let VD = 0; VD < vD; VD++) {
          const [DD, ED, cD] = aD[VD];
          for (let aD = 0; aD < jD && CD < CV; aD++) FD(DD, ED, cD, 2.5)
        }
        this.budget -= CD, this.particles ??= DD.createParticles(function(DD) {
          const [ED, aD] = DD.colours;
          return {
            texture: "square_particle",
            capacity: 400,
            minLifeTime: DD.life[0] / SV,
            maxLifeTime: DD.life[1] / SV,
            minSize: DD.size[0],
            maxSize: DD.size[1],
            minEmitPower: 1,
            maxEmitPower: 1,
            emitRate: 0,
            colorGradients: [{
              timeFraction: 0,
              minColor: [ED[0], ED[1], ED[2], 1],
              maxColor: [aD[0], aD[1], aD[2], 1]
            }, {
              timeFraction: 1,
              minColor: [ED[0], ED[1], ED[2], 0],
              maxColor: [aD[0], aD[1], aD[2], 0]
            }],
            blendMode: Cv.d.Add
          }
        }(this.style), {
          pos: sD
        }), this.particles.emitPoints(sD, SD, CD)
      }
    }
    const bV = new Set(["Sky Spring"]);

    function WV(DD, ED, aD) {
      const cD = DD.split("|")[0];
      return "Air" !== ED || aD || ! function(DD) {
        const ED = DD.split("|")[0];
        return void 0 !== gE[ED] || bV.has(ED)
      }(cD) ? null : DD
    }
    class wV {
      constructor() {
        this.lastTapAt = -1 / 0
      }
      isNewPress(DD) {
        const ED = DD - this.lastTapAt >= 300;
        return this.lastTapAt = DD, ED
      }
    }
    class MV {
      constructor() {
        this.presses = new wV, this.predicted = null
      }
      tap(DD, ED) {
        const aD = this.presses.isNewPress(ED);
        return aD && (this.predicted = {
          station: DD,
          at: ED
        }), aD
      }
      consumeServerOpen(DD, ED) {
        const aD = this.predicted;
        return !(null === aD || aD.station !== DD || ED - aD.at > 2e3) && (this.predicted = null, !0)
      }
    }
    class AV {
      constructor() {
        this.thrustAt = -1 / 0
      }
      lit(DD, ED) {
        return DD && (this.thrustAt = ED), ED - this.thrustAt < 200
      }
    }
    const PV = [.1, .05, .1],
      NV = {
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
        blendMode: Cv.d.OneOne
      };
    class GV {
      constructor() {
        this.flames = new Map, this.lit = new Set, this.hold = new AV, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
      }
      iy(DD, ED) {
        for (const [aD, cD] of ED.baf2JetFlames) DD.isLocalPlayer(aD) || (cD ? this.lit.add(aD) : this.lit.delete(aD))
      }
      onAfterRender(DD, ED) {
        const aD = performance.now(),
          cD = this.hold.lit(this.selfThrusting(DD, ED), aD);
        for (const [mD, kD] of this.flames)(mD === ED ? cD : this.lit.has(mD)) || this.setEmitting(kD, !1), mD === ED || DD.getPositionView(mD) ? !kD.emitting && aD - kD.offAt >= 1300 && (kD.particles.stop(), this.flames.delete(mD)) : (kD.particles.dispose(), this.flames.delete(mD), this.lit.delete(mD));
        cD && this.draw(DD, ED, ED);
        for (const mD of this.lit) this.draw(DD, ED, mD)
      }
      dispose() {
        for (const DD of this.flames.values()) DD.particles.dispose();
        this.flames.clear(), this.lit.clear()
      }
      selfThrusting(DD, ED) {
        var aD;
        const cD = DD.getLocalPlayerMovement();
        return !!cD && (null !== (mD = {
          option: null !== (aD = DD.getClientOption(ED, "jumpHoldThrust")) && void 0 !== aD ? aD : null,
          jumping: cD.jumpHeld,
          onGround: cD.onGround,
          alive: DD.isAlive(ED)
        }).option && mD.option.maxUpSpeed >= 0 && mD.jumping && !mD.onGround && mD.alive);
        var mD
      }
      draw(DD, ED, aD) {
        var cD, mD;
        const kD = this.pos;
        if (!DD.readDrawnPosition(aD, kD)) return;
        const TD = DD.readDrawnPosition(ED, this.camera) ? this.camera : kD;
        if (!((kD[0] - TD[0]) ** 2 + (kD[1] - TD[1]) ** 2 + (kD[2] - TD[2]) ** 2 < 1600) || !DD.particlesEnabled()) {
          const DD = this.flames.get(aD);
          return void(DD && this.setEmitting(DD, !1))
        }
        const vD = null !== (cD = this.flames.get(aD)) && void 0 !== cD ? cD : this.create(DD, aD, kD),
          nD = null !== (mD = DD.getDrawnHeading(aD)) && void 0 !== mD ? mD : 0,
          sD = this.at;
        sD[0] = kD[0] - .35 * Math.sin(nD), sD[1] = kD[1] + 1.05, sD[2] = kD[2] - .35 * Math.cos(nD), vD.particles.moveTo(sD), this.setEmitting(vD, !0)
      }
      setEmitting(DD, ED) {
        DD.emitting !== ED && (DD.emitting = ED, ED || (DD.offAt = performance.now()), DD.particles.setEmitRate(ED ? 60 : 0))
      }
      create(DD, ED, aD) {
        const cD = {
          particles: DD.createParticles(NV, {
            pos: aD,
            half: PV
          }),
          emitting: !1,
          offAt: performance.now()
        };
        return this.flames.set(ED, cD), cD
      }
    }

    function tV(DD) {
      return "Reactor Frame" === Ya("reactor", DD)
    }

    function KV(DD) {
      return ta("reactor", DD) && !tV(DD) && (DD.startsWith("Reactor Glass") || DD.startsWith("Reactor Port"))
    }
    const HV = "baf2Goal";
    class QV {
      constructor() {
        this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [Wm.l.subscribe("setDirectionArrow", (DD => {
          let {
            id: ED,
            position: aD
          } = DD;
          ED === HV && (this.goal = aD, this.checkedAt = -1 / 0)
        })), Wm.l.subscribe("clearDirectionArrow", (DD => {
          let {
            id: ED
          } = DD;
          null !== ED && ED !== HV || (this.goal = null, this.open = null)
        }))]
      }
      dispose() {
        for (const DD of this.subs) Wm.l.unsubscribe(DD)
      }
      sideOf(DD, ED, aD, cD) {
        const mD = this.goal;
        if (!mD) return 0;
        aD - this.checkedAt > 1e3 && (this.checkedAt = aD, this.open = function(DD, ED) {
          const [aD, cD, mD] = DD.map(Math.floor);
          if (!KV(ED(aD, cD, mD))) return null;
          for (const [kD, TD] of [
              [1, 0],
              [0, 1]
            ]) {
            const DD = ED(aD + kD, cD, mD + TD),
              vD = ED(aD - kD, cD, mD - TD);
            if (tV(vD) && KV(DD)) return [kD, 0, TD];
            if (tV(DD) && KV(vD)) return [0 - kD, 0, 0 - TD]
          }
          return null
        }(mD, ((ED, aD, cD) => DD.blockIdToBlockName(DD.getBlockId(ED, aD, cD)))));
        const kD = this.open;
        if (!kD) return 0;
        const TD = cD(mD);
        if (Math.abs(TD.x - ED.x) > .05 || Math.abs(TD.y - ED.y) > .05) return 0;
        const vD = cD([mD[0] + kD[0], mD[1], mD[2] + kD[2]]).x - TD.x;
        return Math.abs(vD) < .3 ? 0 : vD > 0 ? 1 : -1
      }
    }
    class rV {
      constructor() {
        this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), this.moved = new Map, this.sideLabels = new Map, this.labelOffsets = new WeakMap, this.side = new QV, this.project = null, this.api = null, this.anchors = new WeakMap, this.halfWidths = new WeakMap, this.labels = new Set, this.queued = !1, this.ZC = !1, this.em = 12, this.refreshedAt = -1 / 0, this.tracker = null, this.hud = null, this.box = null, this.boxStale = !0, this.bars = null, this.barsStale = !0, this.toastEl = null, this.toast = null, this.onChange = () => {
          this.boxStale = !0
        }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.cW = () => {
          this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
        }, this.sizes = new ResizeObserver((DD => {
          for (const ED of DD) ED.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(ED.target, ED.borderBoxSize[0].inlineSize / 2)
        })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
          this.queued = !1, this.ZC || this.clear()
        }, window.addEventListener("resize", this.cW)
      }
      onAfterRender(DD, ED) {
        var aD;
        this.api = DD, this.project = null !== (aD = null === ED || void 0 === ED ? void 0 : ED.projectWorldPosToScreenPos) && void 0 !== aD ? aD : null, this.queued || this.ZC || (this.queued = !0, queueMicrotask(this.run))
      }
      dispose() {
        this.ZC = !0;
        for (const DD of this.moved.keys()) DD.style.transform = "";
        this.moved.clear();
        for (const DD of this.sideLabels.keys()) DD.style.transform = "";
        this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.cW)
      }
      clear() {
        for (const kD of this.moved.keys()) kD.isConnected || this.moved.delete(kD);
        for (const kD of this.sideLabels.keys()) kD.isConnected || this.sideLabels.delete(kD);
        if (0 === this.arrows.length) return;
        const DD = performance.now(),
          ED = DD - this.refreshedAt > 1e3;
        ED && (this.refreshedAt = DD, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
        const aD = this.trackerBox(),
          cD = this.barsBox(),
          mD = this.toastBox(ED);
        (aD || cD || mD) && ED && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
        for (let kD = 0; kD < this.arrows.length; kD++) {
          const ED = this.arrows[kD];
          this.labelOffsets.set(ED, this.runLabelAside(ED, DD));
          const TD = (aD ? this.shiftLeftOf(ED, aD) : 0) || this.shiftOnScreen(ED),
            vD = Math.min(cD ? this.liftAbove(ED, cD, TD) : 0, mD ? this.liftAbove(ED, mD, TD) : 0),
            nD = this.moved.get(ED);
          if (0 !== TD || 0 !== vD) {
            const DD = 0 === vD ? `translateX(${TD}px)` : `translate(${TD}px, ${vD}px)`;
            nD !== DD && (ED.style.transform = DD, this.moved.set(ED, DD))
          } else void 0 !== nD && (ED.style.transform = "", this.moved.delete(ED))
        }
      }
      trackerBox() {
        var DD, ED;
        const aD = null !== (DD = this.tracker) && void 0 !== DD && DD.isConnected ? this.tracker : null !== (ED = this.trackers[0]) && void 0 !== ED ? ED : null;
        if (aD !== this.tracker && this.watch(aD), this.boxStale && aD) {
          var cD, mD, kD;
          this.boxStale = !1;
          const DD = aD.closest(".NoRoom") ? null : aD.getBoundingClientRect(),
            ED = DD && DD.width > 0 ? null === (cD = this.hud) || void 0 === cD ? void 0 : cD.getBoundingClientRect() : void 0,
            TD = DD && ED ? Math.max(DD.top, ED.top) : null !== (mD = null === DD || void 0 === DD ? void 0 : DD.top) && void 0 !== mD ? mD : 0,
            vD = DD && ED ? Math.min(DD.bottom, ED.bottom) : null !== (kD = null === DD || void 0 === DD ? void 0 : DD.bottom) && void 0 !== kD ? kD : 0;
          this.box = DD && DD.width > 0 && vD > TD ? {
            left: DD.left,
            top: TD,
            right: DD.right,
            bottom: vD
          } : null
        }
        return aD ? this.box : null
      }
      barsBox() {
        if (this.barsStale) {
          var DD;
          this.barsStale = !1;
          const ED = null === (DD = this.statBars[0]) || void 0 === DD ? void 0 : DD.getBoundingClientRect();
          this.bars = ED && ED.width > 0 && ED.height > 0 ? {
            left: ED.left,
            top: ED.top,
            right: ED.right,
            bottom: ED.bottom
          } : null
        }
        return this.bars
      }
      toastBox(DD) {
        var ED;
        const aD = null !== (ED = this.toasts[0]) && void 0 !== ED ? ED : null;
        if (aD !== this.toastEl || DD && aD) {
          this.toastEl = aD;
          const DD = null === aD || void 0 === aD ? void 0 : aD.getBoundingClientRect();
          this.toast = DD && DD.width > 0 && DD.height > 0 ? {
            left: DD.left,
            top: DD.top,
            right: DD.right,
            bottom: DD.bottom
          } : null
        }
        return this.toast
      }
      liftAbove(DD, ED, aD) {
        var cD;
        const mD = this.anchorOf(DD);
        if (!mD) return 0;
        const kD = mD.x + aD + (null !== (cD = this.labelOffsets.get(DD)) && void 0 !== cD ? cD : 0),
          {
            halfWidth: TD,
            labelled: vD
          } = this.extentOf(DD),
          nD = mD.y + this.em * (vD ? 6.2 : 3);
        return nD < ED.top - 6 || kD + TD < ED.left - 6 || kD - TD > ED.right + 6 ? 0 : ED.top - 6 - nD
      }
      watch(DD) {
        var ED, aD;
        this.tracker && this.sizes.unobserve(this.tracker), null === (ED = this.hud) || void 0 === ED || ED.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = DD, this.hud = null !== (aD = null === DD || void 0 === DD ? void 0 : DD.closest(".Baf2QuestHud")) && void 0 !== aD ? aD : null, this.box = null, this.boxStale = !0, DD && this.sizes.observe(DD), this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }))
      }
      shiftLeftOf(DD, ED) {
        var aD;
        const cD = this.anchorOf(DD);
        if (!cD) return 0;
        const {
          y: mD
        } = cD, kD = cD.x + (null !== (aD = this.labelOffsets.get(DD)) && void 0 !== aD ? aD : 0), TD = this.em, {
          halfWidth: vD,
          labelled: nD
        } = this.extentOf(DD), sD = mD - TD, ID = kD + vD;
        return mD + TD * (nD ? 6.2 : 3) < ED.top || sD > ED.bottom || ID < ED.left - 6 || kD - vD > ED.right ? 0 : Math.max(ED.left - 6 - ID, 6 - (kD - vD))
      }
      shiftOnScreen(DD) {
        var ED;
        const aD = this.anchorOf(DD);
        if (!aD) return 0;
        const {
          halfWidth: cD
        } = this.extentOf(DD), mD = aD.x + (null !== (ED = this.labelOffsets.get(DD)) && void 0 !== ED ? ED : 0), kD = mD + cD - (this.innerWidth - 6);
        return kD > 0 ? -kD : Math.max(0, 6 - (mD - cD))
      }
      runLabelAside(DD, ED) {
        var aD;
        let cD = null;
        for (let TD = 0; TD < DD.children.length; TD++) DD.children[TD].classList.contains("DirectionArrowLabel") && (cD = DD.children[TD]);
        if (!cD) return 0;
        const mD = DD.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(DD) : null,
          kD = (mD && this.api ? this.side.sideOf(this.api, {
            x: mD.x / this.innerWidth * 100,
            y: mD.y / this.innerHeight * 100
          }, ED, this.project) : 0) * this.halfWidthOf(cD);
        return kD !== (null !== (aD = this.sideLabels.get(cD)) && void 0 !== aD ? aD : 0) && (cD.style.transform = 0 === kD ? "" : `translateX(-50%) translateX(${kD}px)`, 0 === kD ? this.sideLabels.delete(cD) : this.sideLabels.set(cD, kD)), kD
      }
      extentOf(DD) {
        let ED = this.em,
          aD = !1;
        for (let cD = 0; cD < DD.children.length; cD++) {
          const mD = DD.children[cD],
            kD = mD.classList.contains("DirectionArrowLabel");
          aD ||= kD, (kD || mD.classList.contains("DirectionArrowDistance")) && (ED = Math.max(ED, this.halfWidthOf(mD)))
        }
        return {
          halfWidth: ED,
          labelled: aD
        }
      }
      halfWidthOf(DD) {
        let ED = this.halfWidths.get(DD);
        return void 0 === ED && (ED = DD.offsetWidth / 2, this.halfWidths.set(DD, ED), this.sizes.observe(DD), this.labels.add(DD)), ED
      }
      forgetGoneLabels() {
        for (const DD of this.labels) DD.isConnected || (this.sizes.unobserve(DD), this.halfWidths.delete(DD), this.labels.delete(DD))
      }
      anchorOf(DD) {
        const ED = DD.style.translate,
          aD = this.anchors.get(DD);
        if (aD && aD.translate === ED && aD.innerWidth === this.innerWidth && aD.innerHeight === this.innerHeight) return aD;
        const cD = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(ED);
        if (!cD) return null;
        const mD = {
          translate: ED,
          x: parseFloat(cD[1]) / 100 * this.innerWidth,
          y: parseFloat(cD[2]) / 100 * this.innerHeight,
          innerWidth: this.innerWidth,
          innerHeight: this.innerHeight
        };
        return this.anchors.set(DD, mD), mD
      }
    }
    const qV = "Baf2ArrowText";

    function BV(DD, ED) {
      const aD = DD.rows.find((DD => DD.current));
      return HD(DD.tutorial) && null !== aD && void 0 !== aD && aD.item && rm(aD) && ND(aD.item).includes(ED) ? aD.item : null
    }
    const JV = new class {
      constructor(DD) {
        this.select = DD, this.picks = new Map
      }
      open(DD, ED, aD) {
        const cD = BV(ED, DD);
        null !== cD && this.OC(DD, cD, aD)
      }
      follow(DD, ED) {
        if (vD())
          for (const [aD, {
              item: cD,
              had: mD
            }] of this.picks) {
            const kD = BV(DD, aD);
            kD !== cD && (null !== kD && ED(cD) > mD ? this.OC(aD, kD, ED) : this.picks.delete(aD))
          } else this.picks.clear()
      }
      clear() {
        this.picks.clear()
      }
      OC(DD, ED, aD) {
        this.picks.set(DD, {
          item: ED,
          had: aD(ED)
        }), this.select(DD, ED)
      }
    }(wm.q);

    function RV(DD) {
      return ED => {
        let aD = 0;
        for (const cD of DD.getInventoryItems())(null === cD || void 0 === cD ? void 0 : cD.name) === ED && (aD += null === cD.amount ? 1 : Math.max(cD.amount, 0));
        return aD
      }
    }

    function XV(DD, ED, aD, cD) {
      var mD;
      DD.getClientOption(ED, "canCraft") && "inventory" !== (null === (mD = Tm.f.topDialog()) || void 0 === mD ? void 0 : mD.menu) && (JV.open(aD, cD.get(), RV(DD)), Tm.f.toggleDialog("inventory", aD))
    }
    let oV = null,
      LV = !1;

    function xV(DD) {
      const ED = (0, nk.d)();
      DD === oV && ED === LV || (oV = DD, LV = ED, (0, wm.t)(function(DD, ED) {
        const aD = new Map;
        for (let cD = DD + 1; cD <= mD.length; cD++) {
          const mD = Kk(cD, DD, ED);
          if (mD)
            for (const ED of VD(cD).unlocks) aD.set(ED, {
              ...mD,
              stepsAway: cD - DD
            })
        }
        return aD
      }(DD, ED)))
    }

    function iV() {
      return (0, wm.A)(tk(Object.keys(PD), Mk)), () => {
        (0, wm.A)([])
      }
    }

    function zV(DD, ED, aD) {
      var cD, mD;
      const kD = DD.getTargetedBlock();
      if (!kD || ! function(DD, ED, aD) {
          if ("Chest" !== ED) return !1;
          const cD = DD.split("|")[0];
          if (!dE(cD) || 0 === AE[cD].outputSlots.length) return !1;
          const mD = Tj(DD);
          return aD[0] === mD[0] && aD[1] === mD[1] && aD[2] === mD[2]
        }(aD, null === (cD = DD.gJ(ED)) || void 0 === cD ? void 0 : cD.name, kD.normal)) return !1;
      const [TD, vD, nD] = kD.NK, sD = DD.getBlockId(TD, vD, nD);
      return 0 === sD || !0 === (null === (mD = tD.m[sD]) || void 0 === mD ? void 0 : mD.canBePlacedOver)
    }
    var fV = aD(14255);
    const lV = new Set(ka.b);
    class hV {
      constructor(DD) {
        this.toasts = DD, this.lastAt = -1 / 0
      }
      onAltAction(DD, ED, aD) {
        const cD = DD.getTargetedBlock();
        if (!cD || function(DD) {
            const ED = DD.split("|")[0];
            return dE(ED) || null !== Sc(ED) || MD(ED) || ka.b.includes(ED)
          }(aD) && !lV.has(aD.split("|")[0])) return;
        const mD = DD.gJ(ED);
        if (!mD || !lV.has(mD.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
        const kD = mD.typeObj.id,
          [TD, vD, nD] = cD.NK,
          sD = DD.getBlockId(TD, vD, nD),
          ID = tD.m[sD];
        (0 === sD || null !== ID && void 0 !== ID && ID.xy || null !== ID && void 0 !== ID && ID.canBePlacedOver) && DD.isSolidToPlayerBlockId(kD) && DD.canModifyBlockAt(TD, vD, nD) && DD.cED(TD, vD, nD, kD) && !DD.cED(TD, vD, nD, kD, ED) && (this.lastAt = Date.now(), this.toasts.show({
          baf2ToastText: [(0, zD.ad)({
            translationKey: "buildAFactory2Game:beltStepBack"
          }, zD.w.whiteUiText)],
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastInfo"
        }))
      }
    }
    class YV {
      constructor(DD) {
        this.show = DD, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
      }
      onMining(DD, ED, aD) {
        var cD;
        if (!ED) return this.started = null, void this.gatedThisHold.clear();
        if (!DD) return void(this.started = null);
        const mD = `${DD.x},${DD.y},${DD.z},${DD.held}`;
        if (mD === this.started) return;
        this.started = mD;
        const kD = Pc(DD.y) ? ij(DD.block, DD.held, DD.level) : null;
        if (null === kD || this.gatedThisHold.has(mD)) return;
        this.gatedThisHold.add(mD);
        const TD = DD.block.split("|")[0];
        aD - (null !== (cD = this.hintedAt.get(TD)) && void 0 !== cD ? cD : -1 / 0) < 5e3 || (this.hintedAt.set(TD, aD), this.show({
          baf2ToastText: zj(kD, DD.block),
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastWarn"
        }))
      }
    }
    var UV = aD(44);

    function pV(DD, ED) {
      const aD = [...DD.baf2CoreBankPaused];
      for (const [mD] of DD.baf2CoreBanked) aD.push(mD);
      for (const TD of mD) {
        for (const {
            item: DD
          }
          of TD.cost) aD.push(DD);
        for (const DD of TD.newDeposits) aD.push(DD.block);
        for (const DD of TD.unlocks) aD.push(DD, GD(DD));
        TD.reward && aD.push(TD.reward);
        for (const {
            item: DD
          }
          of null !== (cD = null === (kD = TD.charge) || void 0 === kD ? void 0 : kD.items) && void 0 !== cD ? cD : []) {
          var cD, kD;
          aD.push(DD)
        }
      }
      return {
        message: DD,
        itemNames: ED([...new Set(aD)])
      }
    }
    const gV = "baf2MultiblockGuide";
    const ZV = new Map;
    const OV = function(DD, ED, aD, mD) {
      let {
        localPlayerId: kD
      } = mD;
      const TD = new gT,
        vD = new xy,
        sD = new Uy,
        ID = new hy(sD),
        uD = (DD, ED) => {
          ED ? ID.observe(DD) : ID.unobserve(DD)
        },
        yD = new ly,
        SD = new gy(uD),
        CD = DD => SD.covers(DD),
        FD = new FS;
      let jD;
      const VD = new VT(((DD, ED) => {
          jD.sendMessageToServer(DD, ED)
        })),
        eD = () => {
          VD.send("baf2QuestBookRequest", null)
        },
        WD = DD => {
          VD.send(QD, DD)
        },
        wD = DD => function(DD, ED, aD) {
          const cD = {};
          for (const mD of aD) {
            let aD = ZV.get(mD);
            void 0 === aD && (aD = DD.getItemStat(ED, mD, "displayName"), ZV.set(mD, aD)), cD[mD] = aD
          }
          return cD
        }(jD, kD, DD),
        AD = new Gm(eD),
        PD = new QS((() => mm.d.get("loadingOverlayVisible") || null !== document.querySelector(".ControlsTutorialDiv:not(.Covered)"))),
        ND = new sI(VD, AD, PD),
        GD = new XS,
        KD = new hV(PD),
        HD = new YV((DD => {
          PD.show(DD, DD.baf2ToastMs)
        })),
        qD = new YS(uD),
        BD = new Fj(qD),
        JD = new sT,
        RD = new oj,
        XD = new BT,
        oD = new DC({
          read: () => !1 !== UV.h.getItem(gV),
          write: DD => {
            UV.h.setItem(gV, DD)
          }
        }),
        LD = new PC(oD),
        xD = new tC(oD),
        iD = new pC(oD, (DD => function(DD, ED) {
          const aD = rv(ED.w, ED.h, ED.d),
            cD = new Uint8Array(aD);
          for (let mD = 0; mD < aD; mD++) {
            const aD = bC(DD, ia(ED, ha(ED, mD)));
            cD[mD] = null === aD ? 0 : tv(aD)
          }
          return cD
        }(jD, DD)), WD),
        lD = new gC(oD, WD),
        hD = new YC,
        YD = (DD, ED) => {
          let [aD, cD, mD] = DD;
          hD.answered(ED) || PD.show({
            baf2ToastText: [(0, zD.ad)({
              translationKey: "buildAFactory2Game:rxSizeNotTaken",
              params: {
                w: aD,
                h: cD,
                d: mD
              }
            }, zD.w.whiteUiText)],
            baf2ToastMs: 4e3,
            baf2ToastStyle: "baf2ToastWarn"
          })
        };
      iD.onSizeNotTaken(YD), lD.onSizeNotTaken(YD);
      const UD = new DF,
        pD = new qF(oD),
        OD = new JF,
        dD = new YF(OD),
        DE = new mj,
        aE = new jj,
        cE = new Gj(aE),
        mE = new Xj(aE),
        vE = aE.lookSource(),
        nE = new dj({
          handles: DD => vE.handles(DD) || DD === fD,
          line: (DD, ED) => DD === fD ? function(DD, ED, aD) {
            var cD;
            const mD = ZD(null === (cD = ED.at(aD)) || void 0 === cD ? void 0 : cD.item);
            return null === mD ? {
              key: `${gj}lookFarmEmpty`
            } : {
              key: DD.blockIdToBlockName(DD.getBlockId(aD[0], aD[1], aD[2])).endsWith("|Running") ? `${gj}lookFarmRunning` : `${gj}lookFarmWaiting`,
              keys: {
                mob: gD(mD)
              }
            }
          }(jD, qD, ED) : vE.line(DD, ED),
          version: () => vE.version() + qD.version()
        }, (DD => HC(oD.all(), DD, (DD => bC(jD, DD)))), (() => AD.get().tier)),
        sE = new VF,
        IE = new yV,
        yE = new eV,
        SE = eV.blade(),
        CE = new GV,
        FE = new xS,
        jE = new rV,
        eE = new MV,
        bE = new wV;
      let WE = -1 / 0,
        wE = -1 / 0,
        ME = -1 / 0;
      const PE = () => {
          VD.send(EE, {
            baf2IslandsAction: "close"
          }), ME = Date.now()
        },
        NE = [];

      function GE(DD) {
        var ED, aD, cD, mD, kD, TD, nD;
        "core" === (null === (ED = vD.get()) || void 0 === ED ? void 0 : ED.kind) && "core" !== (null === DD || void 0 === DD ? void 0 : DD.kind) && VD.send(bD, {
          baf2CoreAction: "close"
        }), "power" === (null === (aD = vD.get()) || void 0 === aD ? void 0 : aD.kind) && "power" !== (null === DD || void 0 === DD ? void 0 : DD.kind) && VD.send("baf2PowerClose", null), "water" === (null === (cD = vD.get()) || void 0 === cD ? void 0 : cD.kind) && "water" !== (null === DD || void 0 === DD ? void 0 : DD.kind) && VD.send(kE.C, {
          baf2WaterAction: "close"
        }), "terminal" === (null === (mD = vD.get()) || void 0 === mD ? void 0 : mD.kind) && "terminal" !== (null === DD || void 0 === DD ? void 0 : DD.kind) && VD.send(TE, {
          baf2TerminalAction: "close"
        }), "islands" === (null === (kD = vD.get()) || void 0 === kD ? void 0 : kD.kind) && "islands" !== (null === DD || void 0 === DD ? void 0 : DD.kind) && PE();
        const sD = aE.getStatus();
        "collider" === (null === (TD = vD.get()) || void 0 === TD ? void 0 : TD.kind) && "collider" !== (null === DD || void 0 === DD ? void 0 : DD.kind) && sD && VD.send(uE, {
          baf2ColAt: sD.baf2ColAt,
          baf2ColAction: "close"
        });
        const ID = DD => "reactor" === DD || "battery" === DD;
        if (ID(null === (nD = vD.get()) || void 0 === nD ? void 0 : nD.kind) && !ID(null === DD || void 0 === DD ? void 0 : DD.kind)) {
          var uD, yD, SD;
          const DD = "reactor" === (null === (uD = vD.get()) || void 0 === uD ? void 0 : uD.kind) ? null === (yD = iD.get()) || void 0 === yD ? void 0 : yD.status.baf2RxAt : null === (SD = lD.get()) || void 0 === SD ? void 0 : SD.status.baf2BatAt;
          DD && WD(rD(DD, "close"))
        }
        "quests" === (null === DD || void 0 === DD ? void 0 : DD.kind) && eD(), vD.set(DD), null === DD && GD.release()
      }

      function tE() {
        (0, cm.n)(), GE(null)
      }
      let KE = new Set,
        HE = !1;
      const QE = {
        onCreate: DD => {
          jD = DD, jD.setGroundArrowStyle({
            width: .6,
            alpha: .5,
            endAtSolidFace: !0
          });
          for (const ED of VE) {
            const DD = AE[ED].inputSlots ? uv(TD) : nv(ED, TD, JD, VD);
            NE.push((0, Em.e)(ED, DD))
          }
          NE.push((0, cm.S)((0, cD.createElement)(cD.Fragment, null, (0, cD.createElement)(dy, {
            controller: SD
          }), (0, cD.createElement)(gS, {
            store: qD
          }), (0, cD.createElement)(aV, {
            store: nE
          }), (0, cD.createElement)(KS, {
            store: AD
          }), (0, cD.createElement)(JS, {
            store: PD
          }), (0, cD.createElement)(oS, {
            store: GD
          }), (0, cD.createElement)(zS, {
            store: FE
          }), (0, cD.createElement)(dC, {
            store: UD
          }), (0, cD.createElement)(RF, {
            store: OD
          })), {
            content: (0, cD.createElement)(iy, {
              requests: VD,
              store: vD,
              power: JD,
              water: XD,
              reactor: iD,
              battery: lD,
              collider: aE,
              terminal: RD,
              quests: AD,
              tutorial: ND,
              close: cm.r,
              leave: () => {
                GD.dropHeld(), (0, cm.n)()
              },
              askIslands: () => {
                ME = -1 / 0, WE = Date.now(), VD.send(EE, {
                  baf2IslandsAction: "open"
                })
              },
              openSocial: () => {
                (0, cm.n)(), Tm.f.openPage(Ea.p.SOCIAL)
              },
              showCore: DD => {
                GE({
                  kind: "core",
                  core: DD
                }), VD.send(bD, {
                  baf2CoreAction: "reopen"
                })
              }
            }),
            onClose: () => {
              GE(null)
            }
          })), NE.push((0, am.u)({
            id: "baf2Quests",
            labelKey: "buildAFactory2Game:questBookTitle",
            icon: {
              kind: "item",
              name: "Book"
            },
            className: "Baf2QuestsButton",
            onClick: () => {
              GE({
                kind: "quests"
              }), (0, cm.F)()
            }
          })), NE.push(function(DD, ED) {
            let aD = null,
              cD = () => {};
            const mD = ED => {
              var mD;
              let {
                tutorial: kD,
                tutorialKnown: TD
              } = ED;
              (null === (mD = aD) || void 0 === mD ? void 0 : mD.tutorial) === kD && aD.tutorialKnown === TD || (aD = {
                tutorial: kD,
                tutorialKnown: TD
              }, cD = (0, am.u)({
                id: "baf2Tutorial",
                order: -1,
                labelKey: vI[kD],
                icon: {
                  kind: "icon",
                  name: TI[kD]
                },
                iconOnly: !0,
                disabled: !TD,
                className: "Baf2TutorialButton",
                onClick: () => {
                  DD.next()
                }
              }))
            };
            mD(ED.get());
            const kD = Wm.l.subscribe(Am, mD);
            return () => {
              Wm.l.unsubscribe(kD), cD()
            }
          }(ND, AD)), HE = !1, NE.push((0, nk.i)((() => {
            null !== oV && xV(oV)
          }))), NE.push(iV()), NE.push(im()), NE.push(function(DD) {
            const ED = RV(DD),
              aD = Wm.l.subscribe(Am, (DD => {
                JV.follow(DD, ED)
              }));
            return () => {
              Wm.l.unsubscribe(aD), JV.clear()
            }
          }(jD)), NE.push(function() {
            const DD = document.documentElement,
              ED = (0, VS.b)(".InvenBodyRight", [], (() => {
                const ED = document.querySelector(".InvenBodyRight");
                ED && DD.style.setProperty("--baf2-backpack-width", `${ED.offsetWidth}px`)
              }));
            return () => {
              ED(), DD.style.removeProperty("--baf2-backpack-width")
            }
          }()), NE.push(function() {
            const DD = document.documentElement;
            return DD.classList.add(qV), () => {
              DD.classList.remove(qV)
            }
          }()), NE.push((() => {
            ID.dispose(), sD.dispose()
          })), FD.start(jD), NE.push((() => {
            FD.dispose(), CE.dispose(), BD.dispose()
          }))
        },
        onClose: () => {
          (0, wm.x)([]), Lm = null, om = new Set, oV = null, (0, wm.t)(new Map), ZV.clear();
          for (const DD of NE) DD();
          AD.dispose(), nE.dispose(), PD.dispose(), GD.dispose(), sE.dispose(), IE.dispose(jD), LD.dispose(jD), xD.dispose(jD), pD.dispose(jD), dD.dispose(jD), OD.dispose(), DE.dispose(), oD.dispose(), iD.dispose(), lD.dispose(), UD.dispose(), yE.dispose(), SE.dispose(), FE.dispose(), cE.dispose(jD), mE.dispose(jD), aE.dispose(), jE.dispose()
        },
        onAfterRender: (DD, ED) => {
          var aD, cD, mD;
          try {
            FD.onAfterRender(ED)
          } catch (sD) {
            console.error("Error drawing BAF2 belt items", sD)
          }
          try {
            CE.onAfterRender(jD, kD)
          } catch (sD) {
            console.error("Error drawing BAF2 jet flames", sD)
          }
          HE || (HE = !0, VD.send("baf2ClientReady", null));
          const TD = jD.getPositionView(kD);
          SD.onAfterRender(ED, TD, yD), qD.onAfterRender(ED, TD, yD, CD), ID.run(yD), sE.onAfterRender(jD, TD), IE.onAfterRender(jD, TD), BD.onAfterRender(jD, TD), LD.onAfterRender(jD, TD), xD.onAfterRender(jD, kD, TD), pD.onAfterRender(jD, kD, TD), dD.onAfterRender(jD, kD), DE.onAfterRender(jD, TD), AD.onPlayerY(TD[1]), cE.onAfterRender(jD), mE.onAfterRender(jD, kD, TD);
          const nD = jD.getTargetedBlock();
          nE.onAfterRender(jD, kD, null !== (aD = null === nD || void 0 === nD ? void 0 : nD.rR) && void 0 !== aD ? aD : 0, null !== (cD = null === nD || void 0 === nD ? void 0 : nD.position) && void 0 !== cD ? cD : null), jE.onAfterRender(jD, ED), HD.onMining(function(DD, ED) {
            var aD, cD;
            const mD = DD.getMiningBlock();
            if (!mD) return null;
            const kD = (0, tD.i)(DD.getBlockId(mD[0], mD[1], mD[2])),
              TD = null !== (aD = null === (cD = DD.gJ(ED)) || void 0 === cD ? void 0 : cD.name) && void 0 !== aD ? aD : null,
              vD = DD.getItemStat(ED, kD.split("|")[0], "harvestLevel");
            return {
              block: kD,
              x: mD[0],
              y: mD[1],
              z: mD[2],
              held: TD,
              level: vD
            }
          }(jD, kD), jD.isMining(), performance.now()), "dropMap" === (null === (mD = vD.get()) || void 0 === mD ? void 0 : mD.kind) && Pc(TD[1]) && tE()
        },
        onPlayerChangeBlock: (DD, ED, aD, cD, mD, TD) => {
          DD === kD && function(DD, ED, aD, cD, mD, kD, TD) {
            const vD = WV(kD, TD, DD.isPlayerCrouching(ED));
            if (null === vD) return;
            if (DD.Uy(aD, cD, mD, vD), !DD.getClientOption(ED, "canPickUpItems")) return;
            const nD = gE[vD.split("|")[0]];
            var sD, ID, uD;
            void 0 !== nD && (sD = DD.getInventoryItems(), ID = nD, uD = EC.f.maxItemStackSize, DD.getInventoryFreeSlotCount(ED) > 0 || sD.some((DD => null !== DD && DD.name === ID && null !== DD.amount && DD.amount < uD))) && DD.playSound(ED, (0, fV.h)("pickUp"), .5, 1)
          }(jD, DD, ED, aD, cD, mD, TD)
        },
        onPlayerAltAction: (DD, ED, aD, cD, mD) => {
          var TD, vD;
          if (!jD.getClientOption(kD, "canPickUpItems")) return;
          const nD = null !== (TD = null === (vD = jD.gJ(kD)) || void 0 === vD ? void 0 : vD.name) && void 0 !== TD ? TD : null,
            sD = function(DD, ED) {
              const aD = DD.split("|")[0];
              return MD(aD) && ED !== hc && "Sky Pack" !== ED ? aD : null
            }(mD, nD);
          if (null !== sD) return void(eE.tap(sD, performance.now()) && XV(jD, kD, sD, AD));
          if (!Kc(nD)) return;
          const ID = bE.isNewPress(performance.now()),
            uD = function(DD, ED, aD) {
              return !Kc(ED) || aD ? null : oc(DD)
            }(mD, nD, jD.isPlayerCrouching(kD));
          null !== uD && ID && jD.Uy(ED, aD, cD, uD)
        },
        onPlayerAttemptAltAction: (DD, ED, aD, cD, mD) => {
          if (function(DD, ED, aD, cD, mD) {
              "Workbench" === cD.split("|")[0] && DD.getClientOption(aD, "canCraft") && (JV.open("Workbench", mD.get(), RV(DD)), ED.send("baf2WorkbenchOpened", null))
            }(jD, VD, kD, mD, AD), zV(jD, kD, mD)) return "preventAction";
          KD.onAltAction(jD, kD, mD)
        },
        onReceivedMessageFromServer: (DD, ED) => {
          if ("baf2MachineStatus" === DD) {
            var aD, cD, mD, sD, ID, uD, yD, CD, eD, bD, WD, MD, ND, tD, KD, HD;
            const DD = ED,
              kD = DD.baf2MachineTaught;
            TD.set(DD.baf2MachinePos, {
              status: DD.baf2MachineStatus,
              power: null !== (aD = DD.baf2MachinePower) && void 0 !== aD ? aD : null,
              opLeftMs: null !== (cD = DD.baf2MachineOpLeftMs) && void 0 !== cD ? cD : null,
              dug: DD.baf2MachineYield ? {
                item: DD.baf2MachineYield,
                name: wD([DD.baf2MachineYield])[DD.baf2MachineYield]
              } : null,
              powerCap: null !== (mD = DD.baf2MachinePowerCap) && void 0 !== mD ? mD : null,
              powerRates: null !== (sD = DD.baf2MachinePowerRates) && void 0 !== sD ? sD : null,
              coupled: !0 === DD.baf2MachineCoupled,
              couplerLevel: null !== (ID = DD.baf2MachineCoupler) && void 0 !== ID ? ID : 1,
              taught: kD,
              taughtName: kD ? wD([kD])[kD] : null,
              tier: null !== (uD = DD.baf2MachineTier) && void 0 !== uD ? uD : null,
              input: null !== (yD = DD.baf2MachineInput) && void 0 !== yD ? yD : null,
              inertCoupler: null !== (CD = DD.baf2MachineInertCoupler) && void 0 !== CD ? CD : null,
              inputShort: null !== (eD = DD.baf2MachineInputShort) && void 0 !== eD ? eD : null,
              field: null !== (bD = DD.baf2MachineField) && void 0 !== bD ? bD : null,
              noSeeds: !0 === DD.baf2MachineNoSeeds,
              fuelFed: !0 === DD.baf2MachineFuelFed,
              fuelFeeds: !0 === DD.baf2MachineFuelFeeds,
              coreFull: !0 === DD.baf2MachineCoreFull,
              waterUnpowered: !0 === DD.baf2MachineWaterUnpowered,
              powerShort: !0 === DD.baf2MachinePowerShort,
              powerWait: !0 === DD.baf2MachinePowerWait,
              reactorPowered: !0 === DD.baf2MachineReactorPowered,
              fuelLeftMs: null !== (WD = DD.baf2MachineFuelLeftMs) && void 0 !== WD ? WD : null,
              burning: null !== (MD = DD.baf2MachineBurning) && void 0 !== MD ? MD : null,
              fuelKeep: null !== (ND = DD.baf2MachineFuelKeep) && void 0 !== ND ? ND : null,
              water: null !== (tD = DD.baf2MachineWater) && void 0 !== tD ? tD : null,
              farm: null !== (KD = DD.baf2MachineFarm) && void 0 !== KD ? KD : null,
              cryo: null !== (HD = DD.baf2MachineCryo) && void 0 !== HD ? HD : null
            })
          } else if ("baf2StationOpen" === DD) {
            const DD = ED.baf2Station;
            eE.consumeServerOpen(DD, performance.now()) || XV(jD, kD, DD, AD)
          } else if ("baf2Power" === DD) {
            const DD = ED;
            JD.set(DD), DD.baf2PowerOpen && (GE({
              kind: "power"
            }), (0, cm.F)())
          } else if (DD === kE.z) {
            const DD = ED;
            XD.set(DD), DD.baf2WaterOpen && (GE({
              kind: "water"
            }), (0, cm.F)())
          } else if ("baf2RxPlans" === DD) {
            var QD, rD, BD;
            const DD = ED;
            oD.iy(DD);
            const aD = new Set(DD.baf2RxPlanList.map((DD => {
              let [ED, aD, cD] = DD;
              return `${ED},${aD},${cD}`
            })));
            UD.retain(aD);
            const cD = null === (QD = vD.get()) || void 0 === QD ? void 0 : QD.kind,
              mD = "reactor" === cD ? null === (rD = iD.get()) || void 0 === rD ? void 0 : rD.status.baf2RxAt : "battery" === cD ? null === (BD = lD.get()) || void 0 === BD ? void 0 : BD.status.baf2BatAt : void 0;
            mD && KE.has(mD.join(",")) && !aD.has(mD.join(",")) && tE(), KE = aD
          } else if ("baf2RxStatus" === DD) {
            const DD = ED;
            iD.set(DD), DD.baf2RxOpen && (GE({
              kind: "reactor"
            }), (0, cm.F)())
          } else if ("baf2BatStatus" === DD) {
            const DD = ED;
            lD.set(DD), DD.baf2BatOpen && (GE({
              kind: "battery"
            }), (0, cm.F)())
          } else if ("baf2RxAlarm" === DD) UD.iy(ED);
          else if ("baf2Bomb" === DD) OD.iy(ED, jD.getPositionView(kD));
          else if ("baf2Fallout" === DD) DE.iy(ED);
          else if ("baf2ColBeams" === DD) aE.onBeams(ED);
          else if ("baf2ColStatus" === DD) {
            const DD = ED;
            var LD, xD;
            if (aE.onStatus(DD), DD.baf2ColOpen) aE.onOpen(null !== (LD = null === (xD = jD.gJ(kD)) || void 0 === xD ? void 0 : xD.name) && void 0 !== LD ? LD : null), GE({
              kind: "collider"
            }), (0, cm.F)()
          } else if ("baf2Terminal" === DD) {
            const DD = ED;
            var zD;
            if (RD.apply(DD)) DD.baf2TermReset && (GE({
              kind: "terminal"
            }), (0, cm.F)());
            else "terminal" === (null === (zD = vD.get()) || void 0 === zD ? void 0 : zD.kind) && (vD.set(null), (0, cm.n)())
          } else if ("baf2Core" === DD) {
            var fD;
            const DD = ED;
            if (nD(!0 === DD.baf2CoreNuclear), function(DD, ED) {
                return "core" === (null === DD || void 0 === DD ? void 0 : DD.kind) && ED.baf2CoreTier > DD.core.message.baf2CoreTier
              }(vD.get(), DD)) return void(0, cm.n)();
            if (DD.baf2CoreRefresh && "core" !== (null === (fD = vD.get()) || void 0 === fD ? void 0 : fD.kind)) return;
            GE({
              kind: "core",
              core: pV(DD, wD)
            }), DD.baf2CoreRefresh || (0, cm.F)()
          } else if ("baf2WrenchUndo" === DD) {
            const {
              baf2WrenchPos: DD,
              baf2WrenchBlock: aD
            } = ED;
            jD.Uy(DD[0], DD[1], DD[2], aD)
          } else if ("baf2Toast" === DD) {
            const DD = ED;
            hD.heard(performance.now(), DD.baf2ToastMs), PD.show(DD)
          } else if ("baf2Area" === DD) GD.arrive(ED, null !== vD.get());
          else if ("baf2Quest" === DD) {
            const DD = ED;
            nD(!0 === DD.baf2QuestNuclear), AD.set(DD, function(DD, ED) {
              var aD, cD, mD, kD, TD;
              const vD = [];
              for (const [, , ID, , , , , , uD, yD] of DD.baf2QuestSteps) null !== ID && vD.push(ID), vD.push(...null !== uD && void 0 !== uD ? uD : [], ...null !== yD && void 0 !== yD ? yD : []);
              DD.baf2QuestReward && vD.push(DD.baf2QuestReward);
              const nD = null === (aD = DD.baf2QuestSide) || void 0 === aD ? void 0 : aD[2][2];
              nD && vD.push(nD), vD.push(...null !== (cD = null === (mD = DD.baf2QuestSide) || void 0 === mD ? void 0 : mD[2][8]) && void 0 !== cD ? cD : [], ...null !== (kD = null === (TD = DD.baf2QuestSide) || void 0 === TD ? void 0 : TD[2][9]) && void 0 !== kD ? kD : []);
              for (const [ID] of null !== (sD = DD.baf2QuestAlso) && void 0 !== sD ? sD : []) {
                var sD;
                vD.push(ID)
              }
              return ED(vD)
            }(DD, wD)), xV(DD.baf2QuestTier)
          } else if ("baf2Route" === DD) ! function(DD, ED) {
            let {
              baf2RouteCells: aD,
              baf2RouteInto: cD
            } = ED;
            0 !== aD.length && cD ? DD.setRouteChevrons({
              cells: aD.map(((DD, ED) => {
                const [mD, , kD] = function(DD, ED, aD) {
                  const cD = aD + 1 < DD.length ? DD[aD + 1] : ED;
                  return [cD[0] - DD[aD][0], 0, cD[2] - DD[aD][2]]
                }(aD, cD, ED);
                return {
                  pos: DD,
                  way: [mD, kD]
                }
              })),
              colour: "#ffd640",
              alpha: .8
            }) : DD.setRouteChevrons(null)
          }(jD, ED);
          else if ("baf2QuestBook" === DD) AD.setBook(ED);
          else if ("baf2Stalls" === DD) SD.set(ED.baf2StallCells);
          else if (DD === ka.p) FD.onMoves(ED);
          else if (DD === ka.j) FD.onLines(ED);
          else if ("baf2Labels" === DD) qD.iy(ED);
          else if ("baf2DropMap" === DD) GE({
            kind: "dropMap",
            dropMap: ED
          }), (0, cm.F)();
          else if ("baf2Islands" === DD) {
            var YD, pD;
            const DD = ED;
            if (VD.syncIslandEdits(DD.baf2IslandsAnswered), !DD.baf2IslandsOpen && "islands" !== (null === (YD = vD.get()) || void 0 === YD ? void 0 : YD.kind)) return;
            if (DD.baf2IslandsOpen) {
              var gD, ZD;
              const ED = Tm.f.stack(),
                aD = "other" !== (IE = {
                  askedAtMs: WE,
                  reaskedAtMs: wE,
                  nowMs: Date.now(),
                  panel: null !== (gD = null === (ZD = vD.get()) || void 0 === ZD ? void 0 : ZD.kind) && void 0 !== gD ? gD : null,
                  inGameMenu: (0, nm.u)(ED),
                  everythingMenu: (0, nm.g)(ED, Ea.p.SHOP) ? "shop" : (0, nm.d)(ED) ? "other" : null,
                  focusInvite: void 0 !== DD.baf2IslandsFocusInvite
                }).everythingMenu && (!!IE.focusInvite || "islands" === IE.panel && "clientGame" === IE.inGameMenu || !(IE.nowMs - IE.reaskedAtMs < Mm.b) && (IE.nowMs - IE.askedAtMs < Mm.b ? "core" === IE.panel && "clientGame" === IE.inGameMenu && null === IE.everythingMenu : "shop" === IE.everythingMenu || null === IE.inGameMenu));
              if (WE = -1 / 0, wE = -1 / 0, !aD) return void PE()
            }
            const aD = (TE = DD.baf2IslandsOpen, vE = "islands" === (null === (pD = vD.get()) || void 0 === pD ? void 0 : pD.kind), nE = ME, sE = Date.now(), TE && !vE && sE - nE < Mm.b);
            var dD;
            if (GE({
                kind: "islands",
                islands: DD,
                arrivedAtMs: Date.now(),
                backToCore: ys(vD.get())
              }), aD && (ME = -1 / 0, wE = Date.now(), VD.send(EE, {
                baf2IslandsAction: "open"
              })), DD.baf2IslandsOpen) "clientGame" !== (null === (dD = Tm.f.topDialog()) || void 0 === dD ? void 0 : dD.menu) && (0, km.k)(), (0, cm.F)()
          } else if ("baf2CoopTransfer" === DD) {
            var cE;
            const DD = ED;
            DD.baf2TransferOn ? (GE({
              kind: "transfer",
              transfer: DD,
              arrivedAtMs: Date.now()
            }), (0, cm.F)()) : "transfer" === (null === (cE = vD.get()) || void 0 === cE ? void 0 : cE.kind) && (0, cm.n)()
          } else if ("baf2IslandLeft" === DD) {
            var mE;
            GD.dropHeld(), null !== vD.get() && tE(), "inventory" === (null === (mE = Tm.f.topDialog()) || void 0 === mE ? void 0 : mE.menu) && (0, km.k)()
          } else "baf2Arc" === DD ? yE.iy(jD, ED) : "baf2Blade" === DD ? SE.onBlade(jD, ED) : "baf2JetFlame" === DD ? CE.iy(jD, ED) : "baf2GearPower" === DD && FE.iy(ED);
          var TE, vE, nE, sE, IE
        }
      };
      return QE
    }
  },
  66380: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => TD,
      g: () => vD
    });
    var cD = aD(148),
      mD = aD(40103),
      kD = aD(6974);

    function TD(DD) {
      const ED = (0, kD.d)(DD);
      return (0, cD.Jb)(DD, void 0 === ED ? void 0 : (0, mD.displayNameOf)(ED))
    }

    function vD(DD, ED) {
      return DD(TD(ED))
    }
  },
  66421: (DD, ED, aD) => {
    function cD(DD, ED, aD) {
      const cD = new Set,
        mD = new ResizeObserver(aD),
        kD = () => {
          const ED = new Set(document.querySelectorAll(DD));
          let kD = !1;
          for (const DD of cD) ED.has(DD) || (mD.unobserve(DD), cD.delete(DD), kD = !0);
          for (const DD of ED) cD.has(DD) || (mD.observe(DD), TD.observe(DD, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), cD.add(DD));
          kD && aD()
        },
        TD = new MutationObserver((ED => {
          ED.some((DD => "attributes" === DD.type)) && aD(), ED.some((ED => function(DD, ED, aD) {
            if ("childList" !== DD.type) return !1;
            for (const cD of DD.addedNodes)
              if (cD instanceof Element && (cD.matches(ED) || cD.querySelector(ED))) return !0;
            for (const cD of DD.removedNodes)
              if (cD instanceof Element)
                for (const DD of aD)
                  if (cD.contains(DD)) return !0;
            return !1
          }(ED, DD, cD))) && kD()
        }));
      TD.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const vD of ED) mD.observe(vD);
      return window.addEventListener("resize", aD), kD(), aD(), () => {
        mD.disconnect(), TD.disconnect(), window.removeEventListener("resize", aD)
      }
    }
    aD.d(ED, {
      b: () => cD
    })
  },
  66386: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => kD,
      e: () => vD,
      i: () => TD
    });
    var cD = aD(1187);
    const mD = "(max-height: 420px), (max-width: 650px)";

    function kD() {
      return (0, cD.c)(mD)
    }

    function TD(DD) {
      return (0, cD.g)(mD, DD)
    }

    function vD() {
      return (0, cD.e)(mD)
    }
  },
  66428: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => CD
    });
    var cD = aD(879),
      mD = aD(55086);
    const kD = 1.2,
      TD = {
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
        Rn: .5,
        aaD: !1
      },
      vD = {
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
        Rn: .5,
        aaD: !1
      },
      nD = {
        physicsBodyDimensions: {
          width: cD.f.lC,
          height: cD.f.hC
        },
        hitBoxDimensions: {
          width: cD.f.lC + .4,
          height: cD.f.hC + .6
        },
        eyeHeight: cD.f.hC * cD.f.playerEyeToHeightRatio,
        rideHeight: cD.f.hC - .3,
        Rn: .5,
        aaD: !1
      },
      sD = {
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
        Rn: .5,
        aaD: !1
      },
      ID = {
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
        Rn: .5,
        aaD: !1
      },
      uD = {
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
        Rn: .5,
        aaD: !1
      },
      yD = {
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
        Rn: .5,
        aaD: !1
      },
      SD = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: cD.f.lC,
            height: cD.f.hC
          },
          hitBoxDimensions: {
            width: cD.f.lC + .4,
            height: cD.f.hC + .6
          },
          eyeHeight: cD.f.hC * cD.f.playerEyeToHeightRatio,
          rideHeight: cD.f.hC - .1,
          Rn: mD.d.Rn,
          aaD: !0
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
          Rn: .5,
          aaD: !1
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
          Rn: .5,
          aaD: !1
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
          Rn: .5,
          aaD: !1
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
          Rn: .5,
          aaD: !1
        },
        Camel: {
          modelScale: kD,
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
          Rn: .5,
          aaD: !1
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
          Rn: .5,
          aaD: !1
        },
        "Cave Golem": TD,
        "Draugr Zombie": {
          ...nD,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": nD,
        "Frost Golem": TD,
        "Frost Zombie": {
          ...nD,
          defaultPose: "zombie"
        },
        "Frost Skeleton": nD,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: cD.f.lC,
            height: cD.f.hC
          },
          hitBoxDimensions: {
            width: cD.f.lC + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          Rn: .5,
          aaD: !1
        },
        Wolf: sD,
        Bear: ID,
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
          Rn: .5,
          aaD: !1
        },
        Stag: uD,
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
          Rn: .5,
          aaD: !1
        },
        Gorilla: yD,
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
          Rn: .5,
          aaD: !1
        },
        "Draugr Huntress": nD,
        "Magma Golem": TD,
        "Spirit Golem": TD,
        "Spirit Wolf": sD,
        "Spirit Bear": ID,
        "Spirit Stag": uD,
        "Spirit Gorilla": yD,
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
          Rn: .5,
          aaD: !1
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
          Rn: .5,
          aaD: !1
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
          Rn: .5,
          aaD: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: cD.f.lC,
            height: cD.f.hC
          },
          hitBoxDimensions: {
            width: cD.f.lC + .4,
            height: cD.f.hC + .6
          },
          eyeHeight: cD.f.hC * cD.f.playerEyeToHeightRatio,
          rideHeight: cD.f.hC - .1,
          Rn: .5,
          aaD: !1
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
          Rn: .5,
          aaD: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: cD.f.lC,
            height: cD.f.hC
          },
          hitBoxDimensions: {
            width: cD.f.lC + .4,
            height: cD.f.hC + .6
          },
          eyeHeight: cD.f.hC * cD.f.playerEyeToHeightRatio,
          rideHeight: cD.f.hC - .1,
          Rn: .5,
          aaD: !1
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
          Rn: .5,
          aaD: !1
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
          Rn: .5,
          aaD: !1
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
          Rn: .5,
          aaD: !1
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
          Rn: .5,
          aaD: !1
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
          Rn: .5,
          aaD: !1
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
          Rn: .5,
          aaD: !1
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
          Rn: .5,
          aaD: !1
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
          Rn: .5,
          aaD: !1
        },
        Zombie: {
          ...nD,
          defaultPose: "zombie"
        },
        Skeleton: nD,
        Mummy: {
          ...nD,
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
          Rn: .5,
          aaD: !1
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
          Rn: .5,
          aaD: !1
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
          Rn: .5,
          aaD: !1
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
          Rn: .5,
          aaD: !1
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
          Rn: .5,
          aaD: !1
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
          Rn: .5,
          aaD: !1
        },
        "Iron Guardian": vD,
        "Gold Guardian": vD,
        "Diamond Guardian": vD,
        "Moonstone Guardian": vD,
        "Iron Goofy Golem": vD,
        "Gold Goofy Golem": vD,
        "Diamond Goofy Golem": vD,
        "Moonstone Goofy Golem": vD,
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
          Rn: .5,
          aaD: !1
        }
      };

    function CD(DD) {
      return SD[DD]
    }
  },
  10649: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => cD
    });
    const cD = {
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
for (const DD in modules) Object.freeze(modules[DD]);